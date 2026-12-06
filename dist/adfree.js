"use strict";
// 広告非表示（HisatorNotebook の利用者 ID）
// 雑学Webアプリ（https://trivia.hisator-notebook.com/）の license.js と同じ判定・同じ保存キーを使う。
// どちらのページで登録しても同じブラウザなら両方の広告が消える（同じオリジンのため保存領域を共有）。
//   GET https://api.hisator-notebook.com/adfree?uid=… → { adFree, plan }（広告非表示にできるかとプラン名のみ）
//   ・Pro / Max、または Free でもログイン済みのアカウントなら広告（ヘッダーの広告アイコン・30分ごとの広告）を非表示
//   ・結果はブラウザに保存（オフラインでも有効）し、12時間ごとに再確認
//   ・アカウントの削除などで確認できなくなると広告表示に戻る。14日間確認できない場合も広告表示に戻る
{
  const ADFREE_ENDPOINT = "https://api.hisator-notebook.com/adfree";
  const ADFREE_STORAGE_KEY = "trivia-lab.adfree-uid.v1";
  const REVERIFY_INTERVAL_MS = 12 * 60 * 60 * 1000;
  const OFFLINE_GRACE_MS = 14 * 24 * 60 * 60 * 1000;
  const REQUEST_TIMEOUT_MS = 15000;
  const UID_PATTERN = /^[A-Za-z0-9._-]{1,128}$/;
  // Any plan can be ad-free: since 2026-12 a signed-in (non-anonymous) Free account counts too.
  const AD_FREE_PLANS = new Set(["free", "pro", "max"]);

  let currentStatus = createFreeStatus(null, null);
  let verifying = null;
  const changeListeners = new Set();

  function createFreeStatus(uid, reason) {
    return Object.freeze({ plan: "free", isAdFree: false, uid: uid || null, verifiedAt: null, checkedAt: null, reason: reason || null });
  }

  function safeGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function safeSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
      return true;
    } catch {
      return false;
    }
  }

  function safeRemove(key) {
    try {
      window.localStorage.removeItem(key);
      return true;
    } catch {
      return false;
    }
  }

  function normalizeUid(raw) {
    return String(raw || "").replace(/\s+/g, "");
  }

  function readRecord() {
    const raw = safeGet(ADFREE_STORAGE_KEY);
    if (!raw) return null;
    try {
      const rec = JSON.parse(raw);
      if (!rec || typeof rec.uid !== "string" || !UID_PATTERN.test(rec.uid)) return null;
      return {
        uid: rec.uid,
        plan: AD_FREE_PLANS.has(rec.plan) ? rec.plan : null,
        verifiedAt: Number.isFinite(rec.verifiedAt) ? rec.verifiedAt : null,
        checkedAt: Number.isFinite(rec.checkedAt) ? rec.checkedAt : null,
        lapsed: rec.lapsed === true
      };
    } catch {
      return null;
    }
  }

  function writeRecord(rec) {
    return safeSet(ADFREE_STORAGE_KEY, JSON.stringify(rec));
  }

  function statusFromRecord(rec) {
    if (!rec) return createFreeStatus(null, null);
    if (rec.lapsed || !rec.plan) return Object.freeze({ ...createFreeStatus(rec.uid, "lapsed"), checkedAt: rec.checkedAt });
    if (!rec.verifiedAt || Date.now() - rec.verifiedAt > OFFLINE_GRACE_MS) {
      return Object.freeze({ ...createFreeStatus(rec.uid, "unverified"), checkedAt: rec.checkedAt });
    }
    return Object.freeze({ plan: rec.plan, isAdFree: true, uid: rec.uid, verifiedAt: rec.verifiedAt, checkedAt: rec.checkedAt, reason: null });
  }

  // HisatorNotebook のサーバーに問い合わせる。{ok:true, adFree, plan} または {ok:false, reason}
  async function lookupUid(uid) {
    const controller = typeof AbortController === "function" ? new AbortController() : null;
    const timer = controller ? window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS) : null;
    try {
      const res = await fetch(`${ADFREE_ENDPOINT}?uid=${encodeURIComponent(uid)}`, {
        method: "GET",
        headers: { Accept: "application/json" },
        cache: "no-store",
        signal: controller ? controller.signal : undefined
      });
      if (res.status === 400) return { ok: false, reason: "format" };
      if (res.status === 429) return { ok: false, reason: "rate-limit" };
      if (!res.ok) return { ok: false, reason: "network" };
      const data = await res.json().catch(() => null);
      if (!data || typeof data.adFree !== "boolean") return { ok: false, reason: "network" };
      const plan = AD_FREE_PLANS.has(data.plan) ? data.plan : "free";
      return { ok: true, adFree: data.adFree === true, plan };
    } catch {
      return { ok: false, reason: "network" };
    } finally {
      if (timer !== null) window.clearTimeout(timer);
    }
  }

  function applyToPage() {
    if (document.body) {
      document.body.classList.toggle("hide-promo-ads", currentStatus.isAdFree);
    }
  }

  function setStatus(next) {
    const changed =
      next.plan !== currentStatus.plan ||
      next.isAdFree !== currentStatus.isAdFree ||
      next.uid !== currentStatus.uid ||
      next.reason !== currentStatus.reason ||
      next.verifiedAt !== currentStatus.verifiedAt ||
      next.checkedAt !== currentStatus.checkedAt;
    currentStatus = next;
    applyToPage();
    if (changed) {
      for (const fn of changeListeners) {
        try {
          fn(currentStatus);
        } catch {
          // 個々のリスナーのエラーは無視
        }
      }
    }
  }

  // 入力された利用者 ID を確認して登録する
  async function applyUid(rawUid) {
    const uid = normalizeUid(rawUid);
    if (!uid) return { ok: false, reason: "empty" };
    if (!UID_PATTERN.test(uid)) return { ok: false, reason: "format" };
    const result = await lookupUid(uid);
    if (!result.ok) return result;
    if (!result.adFree) return { ok: false, reason: "not-pro" /* not a signed-in account */ };
    const now = Date.now();
    if (!writeRecord({ uid, plan: result.plan, verifiedAt: now, checkedAt: now, lapsed: false })) {
      return { ok: false, reason: "storage" };
    }
    setStatus(statusFromRecord(readRecord()));
    return { ok: true, status: currentStatus };
  }

  function clearUid() {
    safeRemove(ADFREE_STORAGE_KEY);
    setStatus(createFreeStatus(null, null));
    return currentStatus;
  }

  // 登録済み ID の定期確認（解約されたら広告表示に戻す）
  function reverify(force) {
    const rec = readRecord();
    if (!rec) return Promise.resolve(currentStatus);
    if (!force && rec.checkedAt && Date.now() - rec.checkedAt < REVERIFY_INTERVAL_MS) {
      return Promise.resolve(currentStatus);
    }
    if (verifying) return verifying;
    verifying = lookupUid(rec.uid)
      .then((result) => {
        const latest = readRecord();
        if (!latest || latest.uid !== rec.uid) return currentStatus; // その間に変更された
        const now = Date.now();
        if (result.ok) {
          writeRecord(
            result.adFree
              ? { uid: rec.uid, plan: result.plan, verifiedAt: now, checkedAt: now, lapsed: false }
              : { uid: rec.uid, plan: null, verifiedAt: latest.verifiedAt, checkedAt: now, lapsed: true }
          );
        } else {
          // オフライン・サーバー不調：前回の結果を維持（14日の猶予は statusFromRecord が判定）
          writeRecord({ ...latest, checkedAt: now });
        }
        setStatus(statusFromRecord(readRecord()));
        return currentStatus;
      })
      .finally(() => {
        verifying = null;
      });
    return verifying;
  }

  function onChange(fn) {
    if (typeof fn === "function") changeListeners.add(fn);
    return () => changeListeners.delete(fn);
  }

  // 別タブ（雑学ページを含む）で登録・解除されたら即反映
  window.addEventListener("storage", (event) => {
    if (event.key === ADFREE_STORAGE_KEY || event.key === null) {
      setStatus(statusFromRecord(readRecord()));
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      setStatus(statusFromRecord(readRecord()));
      reverify(false);
    }
  });

  // 起動時：保存済みの結果をすぐ適用（オフラインでも有効）し、裏で再確認
  currentStatus = statusFromRecord(readRecord());
  if (document.body) {
    applyToPage();
  } else {
    document.addEventListener("DOMContentLoaded", applyToPage, { once: true });
  }
  reverify(false);

  globalThis.AdFree = {
    UID_PATTERN,
    getStatus: () => currentStatus,
    applyUid,
    clearUid,
    reverify,
    onChange
  };
}

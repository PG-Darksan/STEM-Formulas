"use strict";
{
  const FIREBASE_CONFIG = {
    apiKey: "AIzaSyByUKPxpQiU0AQey_Dl38QOH6FBtKhqDoA",
    authDomain: "mindmap-b6115.firebaseapp.com",
    projectId: "mindmap-b6115",
    storageBucket: "mindmap-b6115.firebasestorage.app",
    messagingSenderId: "767346963841",
    appId: "1:767346963841:web:02b0ef66da0ef5329de480"
  };

  const ENTITLEMENT_API_BASE = "https://api.hisator-notebook.com";
  const FIREBASE_SDK_VERSION = "10.14.1";
  const FIREBASE_SDK_URLS = [
    `https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}/firebase-app-compat.js`,
    `https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}/firebase-auth-compat.js`,
    `https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}/firebase-firestore-compat.js`
  ];

  const LOCAL_META_KEY = "formula-atlas.sync-meta.v1";
  const ACCOUNT_CACHE_KEY = "formula-atlas.account-cache.v1";
  const ENGLISH_STUDY_KEY = "eijuku-study-v1";
  const ENGLISH_QUIZ_KEY = "eijuku-quiz-v1";
  const CACHE_TTL_MS = 24 * 60 * 60 * 1000;
  const AUTO_SYNC_DEBOUNCE_MS = 1500;

  const state = {
    sdkState: "idle", // "idle" | "loading" | "ready" | "error"
    sdkError: null,
    authReady: false,
    user: null, // { uid, email, displayName, photoURL }
    license: {
      plan: "free",
      paidPlan: "free",
      isProOrHigher: false,
      isAdmin: false,
      source: "none",
      checkedAt: 0
    },
    hideAdsForPro: true,
    syncStatus: "idle", // "idle" | "syncing" | "synced" | "pending" | "error"
    syncError: null,
    authError: null,
    lastSyncedAt: 0,
    busy: false
  };

  let firebaseApp = null;
  let auth = null;
  let db = null;
  let sdkLoadPromise = null;
  let syncTimer = null;
  let isApplyingRemote = false;

  // ==================== Helpers ====================
  function isBrowserEnv() {
    return typeof window !== "undefined" && typeof document !== "undefined";
  }

  function isWebOriginSupported() {
    if (!isBrowserEnv()) return false;
    const proto = window.location.protocol;
    return proto === "https:" || proto === "http:";
  }

  function safeReadJson(key, fallback) {
    if (!isBrowserEnv()) return fallback;
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function safeWriteJson(key, val) {
    if (!isBrowserEnv()) return false;
    try {
      window.localStorage.setItem(key, JSON.stringify(val));
      return true;
    } catch {
      return false;
    }
  }

  function safeRemoveStorage(key) {
    if (!isBrowserEnv()) return;
    try {
      window.localStorage.removeItem(key);
    } catch {
      // ignore
    }
  }

  function escapeHtml(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function readLocalMeta() {
    const raw = safeReadJson(LOCAL_META_KEY, null);
    if (!raw || typeof raw !== "object") {
      return { localUpdatedAt: 0, hideAdsForPro: true };
    }
    return {
      localUpdatedAt: Number(raw.localUpdatedAt) || 0,
      hideAdsForPro: raw.hideAdsForPro !== false
    };
  }

  function writeLocalMeta(patch) {
    const cur = readLocalMeta();
    const next = { ...cur, ...patch };
    safeWriteJson(LOCAL_META_KEY, next);
    return next;
  }

  function formatDateTime(ts) {
    if (!ts) return "未同期";
    try {
      const d = new Date(ts);
      const y = d.getFullYear();
      const mo = String(d.getMonth() + 1).padStart(2, "0");
      const da = String(d.getDate()).padStart(2, "0");
      const h = String(d.getHours()).padStart(2, "0");
      const mi = String(d.getMinutes()).padStart(2, "0");
      return `${y}/${mo}/${da} ${h}:${mi}`;
    } catch {
      return "同期済み";
    }
  }

  function getPlanDisplayInfo(lic) {
    const plan = String((lic && lic.plan) || "free").toLowerCase();
    const paid = String((lic && lic.paidPlan) || "free").toLowerCase();
    if (paid === "max" || plan === "max") {
      return { label: "HisatorNotebook Max", short: "Max", tier: "max", isProOrHigher: true };
    }
    if (paid === "pro" || plan === "pro") {
      return { label: "HisatorNotebook Pro", short: "Pro", tier: "pro", isProOrHigher: true };
    }
    if (plan === "dev" || (lic && lic.isAdmin)) {
      return { label: "HisatorNotebook Pro+（開発者）", short: "Pro+", tier: "dev", isProOrHigher: true };
    }
    return { label: "無料プラン（Free）", short: "Free", tier: "free", isProOrHigher: false };
  }

  // ==================== 広告表示制御 ====================
  function applyAdVisibility() {
    if (!isBrowserEnv() || !document.body) return;
    let shouldHide = false;

    if (state.user) {
      shouldHide = Boolean(state.license.isProOrHigher && state.hideAdsForPro);
    } else if (!state.authReady) {
      // Firebase 初期化前のちらつき防止：直近24時間以内の検証済み Pro キャッシュのみ適用
      const cached = safeReadJson(ACCOUNT_CACHE_KEY, null);
      if (
        cached &&
        cached.uid &&
        cached.isProOrHigher === true &&
        cached.hideAdsForPro !== false &&
        Date.now() - (Number(cached.cachedAt) || 0) < CACHE_TTL_MS
      ) {
        shouldHide = true;
      }
    }

    document.body.classList.toggle("hide-promo-ads", shouldHide);
  }

  function saveAccountCache() {
    if (!state.user) {
      safeRemoveStorage(ACCOUNT_CACHE_KEY);
      return;
    }
    safeWriteJson(ACCOUNT_CACHE_KEY, {
      uid: state.user.uid,
      displayName: state.user.displayName || "",
      isProOrHigher: Boolean(state.license.isProOrHigher),
      plan: state.license.plan,
      paidPlan: state.license.paidPlan,
      hideAdsForPro: Boolean(state.hideAdsForPro),
      cachedAt: Date.now()
    });
  }

  // ==================== Firebase SDK 動的ロード ====================
  function loadScript(url) {
    return new Promise((resolve, reject) => {
      if (!isBrowserEnv()) {
        reject(new Error("Browser environment required"));
        return;
      }
      const existing = document.querySelector(`script[src="${url}"]`);
      if (existing) {
        if (existing.dataset.loaded === "true") {
          resolve();
          return;
        }
        existing.addEventListener("load", () => resolve(), { once: true });
        existing.addEventListener("error", () => reject(new Error(`Failed to load ${url}`)), { once: true });
        return;
      }
      const s = document.createElement("script");
      s.src = url;
      s.async = false;
      const timer = setTimeout(() => reject(new Error("Firebase SDK の読み込みがタイムアウトしました")), 12000);
      s.onload = () => {
        clearTimeout(timer);
        s.dataset.loaded = "true";
        resolve();
      };
      s.onerror = () => {
        clearTimeout(timer);
        reject(new Error("Firebase SDK を読み込めませんでした（オフラインまたは通信エラー）"));
      };
      document.head.appendChild(s);
    });
  }

  async function ensureFirebaseReady() {
    if (firebaseApp && auth && db) return true;
    if (!isWebOriginSupported()) {
      state.sdkState = "error";
      state.sdkError = "ログイン機能はWeb公開版（HTTPS）またはローカルサーバー起動時（http://127.0.0.1:4174）で利用できます。";
      return false;
    }
    if (sdkLoadPromise) return sdkLoadPromise;

    state.sdkState = "loading";
    sdkLoadPromise = (async () => {
      try {
        for (const url of FIREBASE_SDK_URLS) {
          await loadScript(url);
        }
        const fb = window.firebase;
        if (!fb || !fb.auth || !fb.firestore) {
          throw new Error("Firebase SDK の初期化に失敗しました");
        }
        firebaseApp = fb.apps && fb.apps.length > 0 ? fb.app() : fb.initializeApp(FIREBASE_CONFIG);
        auth = fb.auth();
        db = fb.firestore();
        try {
          await auth.setPersistence(fb.auth.Auth.Persistence.LOCAL);
        } catch {
          // Safari private mode 等では既定 persistence にフォールバック
        }
        state.sdkState = "ready";
        state.sdkError = null;
        attachAuthListener();
        return true;
      } catch (err) {
        state.sdkState = "error";
        state.sdkError = (err && err.message) || "認証サービスの読み込みに失敗しました。";
        sdkLoadPromise = null;
        renderAccountUI();
        return false;
      }
    })();

    return sdkLoadPromise;
  }

  let authListenerAttached = false;
  function attachAuthListener() {
    if (authListenerAttached || !auth) return;
    authListenerAttached = true;

    // Redirect ログイン結果があれば回収
    auth.getRedirectResult().catch((err) => {
      if (err && err.code) {
        state.authError = formatAuthError(err);
        renderAccountUI();
      }
    });

    auth.onAuthStateChanged(async (fbUser) => {
      state.authReady = true;
      state.authError = null;

      if (!fbUser || fbUser.isAnonymous) {
        state.user = null;
        state.license = {
          plan: "free",
          paidPlan: "free",
          isProOrHigher: false,
          isAdmin: false,
          source: "none",
          checkedAt: 0
        };
        state.syncStatus = "idle";
        state.syncError = null;
        state.lastSyncedAt = 0;
        safeRemoveStorage(ACCOUNT_CACHE_KEY);
        applyAdVisibility();
        renderAccountUI();
        return;
      }

      state.user = {
        uid: fbUser.uid,
        email: fbUser.email || "",
        displayName: fbUser.displayName || fbUser.email || "ログイン済みユーザー",
        photoURL: fbUser.photoURL || ""
      };
      state.hideAdsForPro = readLocalMeta().hideAdsForPro;
      renderAccountUI();

      // ライセンス確認とクラウド進捗同期を並列実行
      await Promise.all([
        refreshLicenseStatus(fbUser),
        syncWithCloud({ merge: true })
      ]);
      saveAccountCache();
      applyAdVisibility();
      renderAccountUI();
    });
  }

  // ==================== HisatorNotebook ライセンス検証 ====================
  function parseTimestampMs(val) {
    if (val == null) return null;
    if (typeof val === "number" && Number.isFinite(val)) {
      return val > 100000000000 ? val : val * 1000;
    }
    if (val && typeof val.toMillis === "function") {
      return val.toMillis();
    }
    if (typeof val === "string") {
      const parsed = Date.parse(val);
      return Number.isFinite(parsed) ? parsed : null;
    }
    return null;
  }

  function evaluateFirestoreLicense(userDocData, isAdminDoc) {
    if (isAdminDoc) {
      return { plan: "dev", paidPlan: "free", isProOrHigher: true, isAdmin: true };
    }
    if (!userDocData || typeof userDocData !== "object") {
      return { plan: "free", paidPlan: "free", isProOrHigher: false, isAdmin: false };
    }

    const devAuth = userDocData.developerAuthorized === true && !userDocData.developerRevokedAt;
    if (devAuth) {
      return { plan: "dev", paidPlan: String(userDocData.paidPlan || "free").toLowerCase(), isProOrHigher: true, isAdmin: true };
    }

    const rawPlan = String(userDocData.plan || "free").trim().toLowerCase();
    const rawPaid = String(userDocData.paidPlan || "").trim().toLowerCase();
    const subStatus = String(userDocData.subscriptionStatus || "").trim().toLowerCase();
    const billingSource = String(userDocData.billingSource || "").trim().toLowerCase();
    const expiresMs = parseTimestampMs(userDocData.planExpiresAt);
    const notExpired = expiresMs == null || expiresMs > Date.now();

    const activeStatus =
      !subStatus ||
      subStatus === "active" ||
      subStatus === "trialing" ||
      subStatus === "past_due" ||
      (billingSource === "revenuecat" &&
        (subStatus === "canceled" || subStatus === "billing_issue" || subStatus === "paused") &&
        expiresMs != null &&
        expiresMs > Date.now());

    const effectivePaid =
      (rawPaid === "pro" || rawPaid === "max") && notExpired && activeStatus
        ? rawPaid
        : (rawPlan === "pro" || rawPlan === "max") && notExpired && activeStatus
          ? rawPlan
          : "free";

    const effectivePlan =
      rawPlan === "dev"
        ? "dev"
        : effectivePaid !== "free"
          ? effectivePaid
          : "free";

    const isProOrHigher =
      effectivePaid === "pro" || effectivePaid === "max" || effectivePlan === "dev";

    return {
      plan: effectivePlan,
      paidPlan: effectivePaid,
      isProOrHigher,
      isAdmin: false
    };
  }

  async function fetchWorkerEntitlement(uid, idToken) {
    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), 8000) : null;
    try {
      const res = await fetch(
        `${ENTITLEMENT_API_BASE}/entitlement?uid=${encodeURIComponent(uid)}`,
        {
          method: "GET",
          headers: { Authorization: `Bearer ${idToken}` },
          signal: controller ? controller.signal : undefined
        }
      );
      if (!res.ok) return null;
      const data = await res.json();
      if (!data || typeof data !== "object") return null;
      const plan = String(data.plan || "free").trim().toLowerCase();
      const paidPlan = String(data.paidPlan || "free").trim().toLowerCase();
      const devAdmin = data.devAdmin === true;
      const isProOrHigher =
        paidPlan === "pro" ||
        paidPlan === "max" ||
        plan === "pro" ||
        plan === "max" ||
        plan === "dev" ||
        devAdmin;
      return {
        plan: ["free", "pro", "max", "dev"].includes(plan) ? plan : "free",
        paidPlan: ["free", "pro", "max"].includes(paidPlan) ? paidPlan : "free",
        isProOrHigher,
        isAdmin: devAdmin,
        source: "hisator-api"
      };
    } catch {
      return null;
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  async function refreshLicenseStatus(fbUser) {
    const targetUser = fbUser || (auth && auth.currentUser);
    if (!targetUser) return state.license;

    let workerLic = null;
    let firestoreLic = null;

    try {
      const idToken = await targetUser.getIdToken(false);
      workerLic = await fetchWorkerEntitlement(targetUser.uid, idToken);
    } catch {
      // ignore and fall back to Firestore
    }

    try {
      const [userSnap, adminSnap] = await Promise.all([
        db.collection("users").doc(targetUser.uid).get(),
        db.collection("admins").doc(targetUser.uid).get().catch(() => null)
      ]);
      const userData = userSnap && userSnap.exists ? userSnap.data() : null;
      const isAdminDoc = Boolean(adminSnap && adminSnap.exists);
      firestoreLic = evaluateFirestoreLicense(userData, isAdminDoc);
    } catch {
      // ignore
    }

    const rank = (p) => (p === "dev" ? 3 : p === "max" ? 2 : p === "pro" ? 1 : 0);
    let chosen = {
      plan: "free",
      paidPlan: "free",
      isProOrHigher: false,
      isAdmin: false,
      source: "none",
      checkedAt: Date.now()
    };

    if (workerLic && firestoreLic) {
      // 両方取れた場合は上位の有効プラン（例：Firestore側Admin・Worker側Pro）を反映
      const bestPaid = rank(workerLic.paidPlan) >= rank(firestoreLic.paidPlan) ? workerLic.paidPlan : firestoreLic.paidPlan;
      const bestPlan = rank(workerLic.plan) >= rank(firestoreLic.plan) ? workerLic.plan : firestoreLic.plan;
      chosen = {
        plan: bestPlan,
        paidPlan: bestPaid,
        isProOrHigher: Boolean(workerLic.isProOrHigher || firestoreLic.isProOrHigher),
        isAdmin: Boolean(workerLic.isAdmin || firestoreLic.isAdmin),
        source: "hisator-api+firestore",
        checkedAt: Date.now()
      };
    } else if (workerLic) {
      chosen = { ...workerLic, checkedAt: Date.now() };
    } else if (firestoreLic) {
      chosen = { ...firestoreLic, source: "firestore", checkedAt: Date.now() };
    }

    state.license = chosen;
    saveAccountCache();
    applyAdVisibility();
    return chosen;
  }

  // ==================== 進捗スナップショット & マージ ====================
  function collectLocalProgress() {
    const VS = globalThis.VisibilitySettings;
    const stem = VS && typeof VS.exportProgressState === "function"
      ? VS.exportProgressState()
      : {};
    const engStudy = safeReadJson(ENGLISH_STUDY_KEY, null);
    const engQuiz = safeReadJson(ENGLISH_QUIZ_KEY, null);
    const meta = readLocalMeta();

    return {
      version: 1,
      updatedAt: meta.localUpdatedAt || 0,
      stem,
      english: {
        study: engStudy && typeof engStudy === "object" ? engStudy : null,
        quiz: engQuiz && typeof engQuiz === "object" ? engQuiz : null
      },
      preferences: {
        hideAdsForPro: meta.hideAdsForPro !== false
      }
    };
  }

  function unionStrings(a, b) {
    const set = new Set();
    for (const v of Array.isArray(a) ? a : []) {
      if (typeof v === "string" && v) set.add(v);
    }
    for (const v of Array.isArray(b) ? b : []) {
      if (typeof v === "string" && v) set.add(v);
    }
    return [...set];
  }

  function mergeMissedPairs(localList, remoteList, preferRemote) {
    const primary = preferRemote ? remoteList : localList;
    const secondary = preferRemote ? localList : remoteList;
    const map = new Map();
    const order = [];

    for (const src of [primary, secondary]) {
      if (!Array.isArray(src)) continue;
      for (const pair of src) {
        if (!Array.isArray(pair) || typeof pair[0] !== "string") continue;
        const key = pair[0].trim().toLowerCase();
        const cnt = Math.max(1, parseInt(pair[1], 10) || 1);
        if (!key) continue;
        if (!map.has(key)) {
          map.set(key, cnt);
          order.push(key);
        } else {
          map.set(key, Math.max(map.get(key), cnt));
        }
      }
    }
    return order.map((k) => [k, map.get(k)]);
  }

  function mergeProgress(local, remote) {
    if (!remote || typeof remote !== "object") {
      return {
        ...local,
        updatedAt: Math.max(local.updatedAt || 0, Date.now())
      };
    }

    const localTs = Number(local.updatedAt) || 0;
    const remoteTs = Number(remote.updatedAt) || 0;
    const preferRemote = remoteTs >= localTs;

    const lStem = (local.stem && typeof local.stem === "object") ? local.stem : {};
    const rStem = (remote.stem && typeof remote.stem === "object") ? remote.stem : {};

    const mergedColorRecall = preferRemote
      ? { ...(lStem.colorRecall || {}), ...(rStem.colorRecall || {}) }
      : { ...(rStem.colorRecall || {}), ...(lStem.colorRecall || {}) };

    const mergedStem = {
      saved: unionStrings(lStem.saved, rStem.saved),
      practiceSolved: unionStrings(lStem.practiceSolved, rStem.practiceSolved),
      colorRecall: mergedColorRecall,
      visibleGrades: preferRemote
        ? (Array.isArray(rStem.visibleGrades) ? rStem.visibleGrades : lStem.visibleGrades)
        : (Array.isArray(lStem.visibleGrades) ? lStem.visibleGrades : rStem.visibleGrades),
      visibleMathCourses: preferRemote
        ? (Array.isArray(rStem.visibleMathCourses) ? rStem.visibleMathCourses : lStem.visibleMathCourses)
        : (Array.isArray(lStem.visibleMathCourses) ? lStem.visibleMathCourses : rStem.visibleMathCourses),
      hiddenCourses: preferRemote
        ? (Array.isArray(rStem.hiddenCourses) ? rStem.hiddenCourses : lStem.hiddenCourses)
        : (Array.isArray(lStem.hiddenCourses) ? lStem.hiddenCourses : rStem.hiddenCourses),
      stageChosen: Boolean(lStem.stageChosen || rStem.stageChosen),
      hidden: preferRemote
        ? (rStem.hidden || lStem.hidden || { taxonomy: 2, fields: [], items: [] })
        : (lStem.hidden || rStem.hidden || { taxonomy: 2, fields: [], items: [] }),
      grouping: preferRemote ? (rStem.grouping ?? lStem.grouping ?? null) : (lStem.grouping ?? rStem.grouping ?? null),
      plainMath: preferRemote
        ? (typeof rStem.plainMath === "boolean" ? rStem.plainMath : lStem.plainMath)
        : (typeof lStem.plainMath === "boolean" ? lStem.plainMath : rStem.plainMath)
    };

    const lEngStudy = (local.english && local.english.study) || {};
    const rEngStudy = (remote.english && remote.english.study) || {};
    const hasEngStudy = Object.keys(lEngStudy).length > 0 || Object.keys(rEngStudy).length > 0;
    const mergedEngStudy = hasEngStudy
      ? {
          known: unionStrings(lEngStudy.known, rEngStudy.known),
          favorites: unionStrings(lEngStudy.favorites, rEngStudy.favorites),
          lastWord: preferRemote ? (rEngStudy.lastWord ?? lEngStudy.lastWord ?? null) : (lEngStudy.lastWord ?? rEngStudy.lastWord ?? null),
          lastByKind: preferRemote
            ? { ...(lEngStudy.lastByKind || {}), ...(rEngStudy.lastByKind || {}) }
            : { ...(rEngStudy.lastByKind || {}), ...(lEngStudy.lastByKind || {}) },
          autoSpeakDisabled: preferRemote
            ? Boolean(rEngStudy.autoSpeakDisabled ?? lEngStudy.autoSpeakDisabled)
            : Boolean(lEngStudy.autoSpeakDisabled ?? rEngStudy.autoSpeakDisabled)
        }
      : null;

    const lEngQuiz = (local.english && local.english.quiz) || {};
    const rEngQuiz = (remote.english && remote.english.quiz) || {};
    const hasEngQuiz = Object.keys(lEngQuiz).length > 0 || Object.keys(rEngQuiz).length > 0;
    const mergedEngQuiz = hasEngQuiz
      ? {
          settings: preferRemote
            ? (rEngQuiz.settings || lEngQuiz.settings || { kind: "all", level: "all", count: 10 })
            : (lEngQuiz.settings || rEngQuiz.settings || { kind: "all", level: "all", count: 10 }),
          missed: mergeMissedPairs(lEngQuiz.missed, rEngQuiz.missed, preferRemote)
        }
      : null;

    const lPref = local.preferences || {};
    const rPref = remote.preferences || {};
    const hideAdsForPro = preferRemote
      ? (rPref.hideAdsForPro !== undefined ? Boolean(rPref.hideAdsForPro) : lPref.hideAdsForPro !== false)
      : (lPref.hideAdsForPro !== undefined ? Boolean(lPref.hideAdsForPro) : rPref.hideAdsForPro !== false);

    return {
      version: 1,
      updatedAt: Math.max(localTs, remoteTs, Date.now()),
      stem: mergedStem,
      english: {
        study: mergedEngStudy,
        quiz: mergedEngQuiz
      },
      preferences: {
        hideAdsForPro
      }
    };
  }

  function applyProgressToLocal(progress) {
    if (!progress || typeof progress !== "object") return;
    isApplyingRemote = true;
    try {
      const VS = globalThis.VisibilitySettings;
      if (VS && typeof VS.importProgressState === "function" && progress.stem) {
        VS.importProgressState(progress.stem);
      }

      if (progress.english && progress.english.study) {
        safeWriteJson(ENGLISH_STUDY_KEY, progress.english.study);
      }
      if (progress.english && progress.english.quiz) {
        safeWriteJson(ENGLISH_QUIZ_KEY, progress.english.quiz);
      }

      const hideAdsPref = progress.preferences && typeof progress.preferences.hideAdsForPro === "boolean"
        ? progress.preferences.hideAdsForPro
        : true;
      state.hideAdsForPro = hideAdsPref;
      writeLocalMeta({
        localUpdatedAt: Number(progress.updatedAt) || Date.now(),
        hideAdsForPro: hideAdsPref
      });

      // 画面へ反映
      if (globalThis.FormulaAtlasApp && typeof globalThis.FormulaAtlasApp.renderAll === "function") {
        globalThis.FormulaAtlasApp.renderAll();
      }
      const frame = document.getElementById("english-frame");
      if (frame && frame.contentWindow) {
        try {
          frame.contentWindow.postMessage({ type: "eijuku-reload-storage" }, "*");
        } catch {
          // ignore
        }
      }
    } finally {
      isApplyingRemote = false;
    }
  }

  // ==================== クラウド同期処理 ====================
  async function syncWithCloud(options) {
    if (!state.user || !db) return false;
    const shouldMerge = Boolean(options && options.merge);
    state.syncStatus = "syncing";
    state.syncError = null;
    renderAccountUI();

    try {
      const docRef = db.collection("users").doc(state.user.uid);
      let payload = collectLocalProgress();
      payload.updatedAt = Math.max(payload.updatedAt || 0, Date.now());

      if (shouldMerge) {
        const snap = await docRef.get();
        const remoteData = snap.exists ? snap.data() : null;
        const remoteProgress = remoteData && remoteData.stemFormulasProgress;
        if (remoteProgress && typeof remoteProgress === "object") {
          payload = mergeProgress(payload, remoteProgress);
          applyProgressToLocal(payload);
        } else {
          // 初回クラウド保存
          writeLocalMeta({ localUpdatedAt: payload.updatedAt, hideAdsForPro: state.hideAdsForPro });
        }
      } else {
        writeLocalMeta({ localUpdatedAt: payload.updatedAt, hideAdsForPro: state.hideAdsForPro });
      }

      // Firestore 1 MiB 上限への安全ガード（JSON文字列で850KB以内を確認）
      const serializedSize = JSON.stringify(payload).length;
      if (serializedSize > 850000) {
        throw new Error("同期データ容量が上限を超えたためクラウド保存を中断しました。");
      }

      // serverOwnedUserKeys に一切触れず stemFormulasProgress のみマージ更新
      await docRef.set(
        { stemFormulasProgress: payload },
        { merge: true }
      );

      state.lastSyncedAt = payload.updatedAt;
      state.syncStatus = "synced";
      state.syncError = null;
      saveAccountCache();
      applyAdVisibility();
      renderAccountUI();
      return true;
    } catch (err) {
      state.syncStatus = "error";
      state.syncError = (err && err.message) || "クラウド同期に失敗しました。";
      renderAccountUI();
      return false;
    }
  }

  function notifyLocalChange() {
    if (isApplyingRemote) return;
    writeLocalMeta({ localUpdatedAt: Date.now() });
    if (!state.user || !db) return;

    state.syncStatus = "pending";
    if (syncTimer) clearTimeout(syncTimer);
    syncTimer = setTimeout(() => {
      syncTimer = null;
      syncWithCloud({ merge: false });
    }, AUTO_SYNC_DEBOUNCE_MS);
  }

  function setHideAdsForPro(enabled) {
    state.hideAdsForPro = Boolean(enabled);
    writeLocalMeta({ hideAdsForPro: state.hideAdsForPro, localUpdatedAt: Date.now() });
    saveAccountCache();
    applyAdVisibility();
    renderAccountUI();
    notifyLocalChange();
  }

  // ==================== ログイン / ログアウト ====================
  function formatAuthError(err) {
    const code = (err && err.code) || "";
    const host = isBrowserEnv() ? window.location.hostname : "";
    if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") {
      return "ログイン画面が閉じられました。もう一度お試しください。";
    }
    if (code === "auth/unauthorized-domain") {
      return `このドメイン（${host}）は Firebase Authentication の承認済みドメインに未登録です。Firebase コンソール（mindmap-b6115 → Authentication → Settings → 承認済みドメイン）に「${host}」を追加してください。`;
    }
    if (code === "auth/network-request-failed") {
      return "ネットワークに接続できませんでした。インターネット接続を確認してください。";
    }
    if (code === "auth/popup-blocked") {
      return "ポップアップがブロックされました。ブラウザーでポップアップを許可するか、再度お試しください。";
    }
    return `ログインに失敗しました（${code || (err && err.message) || "不明なエラー"}）`;
  }

  async function signInWithGoogle() {
    if (state.busy) return;
    state.busy = true;
    state.authError = null;
    renderAccountUI();

    try {
      const ok = await ensureFirebaseReady();
      if (!ok || !auth) {
        state.authError = state.sdkError || "認証サービスを初期化できませんでした。";
        return;
      }
      const provider = new window.firebase.auth.GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });
      try {
        await auth.signInWithPopup(provider);
      } catch (err) {
        if (err && err.code === "auth/popup-blocked") {
          await auth.signInWithRedirect(provider);
          return;
        }
        throw err;
      }
    } catch (err) {
      state.authError = formatAuthError(err);
    } finally {
      state.busy = false;
      renderAccountUI();
    }
  }

  async function signOut() {
    if (state.busy) return;
    state.busy = true;
    renderAccountUI();
    try {
      if (syncTimer) {
        clearTimeout(syncTimer);
        syncTimer = null;
        if (state.user && db) {
          await syncWithCloud({ merge: false });
        }
      }
      if (auth) {
        await auth.signOut();
      }
      safeRemoveStorage(ACCOUNT_CACHE_KEY);
    } catch (err) {
      state.authError = (err && err.message) || "ログアウトに失敗しました。";
    } finally {
      state.busy = false;
      applyAdVisibility();
      renderAccountUI();
    }
  }

  // ==================== UI レンダリング ====================
  function getProgressSummary() {
    const snap = collectLocalProgress();
    const stem = snap.stem || {};
    const engStudy = (snap.english && snap.english.study) || {};
    const engQuiz = (snap.english && snap.english.quiz) || {};
    return {
      savedFormulas: Array.isArray(stem.saved) ? stem.saved.length : 0,
      solvedExams: Array.isArray(stem.practiceSolved) ? stem.practiceSolved.length : 0,
      colorMarks: stem.colorRecall ? Object.keys(stem.colorRecall).length : 0,
      engKnown: Array.isArray(engStudy.known) ? engStudy.known.length : 0,
      engFavorites: Array.isArray(engStudy.favorites) ? engStudy.favorites.length : 0,
      engMissed: Array.isArray(engQuiz.missed) ? engQuiz.missed.length : 0
    };
  }

  function updateTriggerButton() {
    if (!isBrowserEnv()) return;
    const btn = document.getElementById("side-account-btn");
    if (!btn) return;

    const iconEl = btn.querySelector(".account-btn-avatar");
    const labelEl = btn.querySelector(".account-btn-label");
    const badgeEl = btn.querySelector(".account-btn-badge");

    if (state.user) {
      const planInfo = getPlanDisplayInfo(state.license);
      btn.classList.add("is-signed-in");
      btn.classList.toggle("is-pro", planInfo.isProOrHigher);
      btn.setAttribute("aria-label", `アカウント設定（${state.user.displayName}・${planInfo.short}）`);

      if (iconEl) {
        if (state.user.photoURL) {
          iconEl.innerHTML = `<img src="${escapeHtml(state.user.photoURL)}" alt="" class="account-avatar-img" referrerpolicy="no-referrer">`;
        } else {
          const initial = (state.user.displayName || "U").trim().charAt(0).toUpperCase();
          iconEl.textContent = initial;
        }
      }
      if (labelEl) {
        labelEl.textContent = state.user.displayName;
      }
      if (badgeEl) {
        badgeEl.hidden = false;
        badgeEl.textContent = planInfo.isProOrHigher ? planInfo.short : (state.syncStatus === "syncing" ? "同期中" : "同期");
        badgeEl.className = "account-btn-badge" + (planInfo.isProOrHigher ? " is-pro" : "");
      }
    } else {
      btn.classList.remove("is-signed-in", "is-pro");
      btn.setAttribute("aria-label", "Googleでログインして進行状況を保存");
      if (iconEl) {
        iconEl.textContent = "👤";
      }
      if (labelEl) {
        labelEl.textContent = "ログイン";
      }
      if (badgeEl) {
        badgeEl.hidden = true;
      }
    }
  }

  function renderAccountDialogBody() {
    if (!isBrowserEnv()) return;
    const body = document.getElementById("account-dialog-body");
    if (!body) return;

    const summary = getProgressSummary();
    const webOk = isWebOriginSupported();

    if (!state.user) {
      body.innerHTML = `
        <div class="account-hero-card">
          <h3 class="account-section-heading">Google アカウントで学習進捗をクラウド保存</h3>
          <p class="account-lead">
            ログインすると、保存した公式・要点・入試演習の進捗・無機の色暗記・英単語（11,009語）の習得済みや復習リストを、PC とスマホの間で自動同期できます。
          </p>
          <ul class="account-benefits">
            <li><strong>クラウド同期：</strong>全10教科の学習記録と英単語進捗を自動バックアップ</li>
            <li><strong>HisatorNotebook 連携：</strong>Pro / Max ライセンスをお持ちの同じ Google アカウントでログインすると、<strong>アプリ内の広告を自動で非表示</strong>にできます</li>
          </ul>
          ${!webOk ? `
            <div class="account-alert is-warn">
              ローカルファイル直開き（<code>file://</code>）では Google ログインを実行できません。公開サイト（GitHub Pages）または <code>open-local.cmd</code>（ローカルサーバー）から開いてご利用ください。
            </div>
          ` : ""}
          ${state.sdkError ? `<div class="account-alert is-error">${escapeHtml(state.sdkError)}</div>` : ""}
          ${state.authError ? `
            <div class="account-alert is-error">
              ${escapeHtml(state.authError)}
              ${state.authError.includes("承認済みドメイン") ? `
                <div style="margin-top:8px">
                  <a href="https://console.firebase.google.com/project/mindmap-b6115/authentication/settings" target="_blank" rel="noopener noreferrer">Firebase 承認済みドメイン設定を開く ↗</a>
                </div>
              ` : ""}
            </div>
          ` : ""}
          <div class="account-cta-row">
            <button type="button" class="btn btn-google" id="account-google-signin-btn" ${(!webOk || state.busy) ? "disabled" : ""}>
              <span class="google-g-mark" aria-hidden="true">G</span>
              <span>${state.busy ? "ログイン処理中…" : "Google アカウントでログイン"}</span>
            </button>
          </div>
          <p class="account-footnote">
            ※ HisatorNotebook と同じ Firebase プロジェクト（<code>mindmap-b6115</code>）の認証を使用します。ログイン前でもこの端末内に学習記録は保存されます。
          </p>
        </div>

        <section class="detail-section">
          <h3 class="detail-section-title">現在の端末の学習記録（ログイン時に自動統合されます）</h3>
          <div class="account-stats-grid">
            <div class="account-stat-box"><span>保存した公式</span><strong>${summary.savedFormulas} 件</strong></div>
            <div class="account-stat-box"><span>入試演習クリア</span><strong>${summary.solvedExams} 問</strong></div>
            <div class="account-stat-box"><span>無機の色マーク</span><strong>${summary.colorMarks} 枚</strong></div>
            <div class="account-stat-box"><span>英単語 習得済み</span><strong>${summary.engKnown} 語</strong></div>
            <div class="account-stat-box"><span>英単語 お気に入り</span><strong>${summary.engFavorites} 語</strong></div>
            <div class="account-stat-box"><span>英単語 復習待ち</span><strong>${summary.engMissed} 語</strong></div>
          </div>
        </section>
      `;

      const signInBtn = document.getElementById("account-google-signin-btn");
      if (signInBtn) {
        signInBtn.addEventListener("click", () => signInWithGoogle());
      }
      return;
    }

    const planInfo = getPlanDisplayInfo(state.license);
    const syncText =
      state.syncStatus === "syncing"
        ? "クラウドと同期中…"
        : state.syncStatus === "pending"
          ? "変更を保存待機中…"
          : state.syncStatus === "error"
            ? "同期エラー"
            : `最終同期：${formatDateTime(state.lastSyncedAt)}`;

    body.innerHTML = `
      <div class="account-profile-card">
        <div class="account-profile-left">
          <div class="account-profile-avatar">
            ${state.user.photoURL
              ? `<img src="${escapeHtml(state.user.photoURL)}" alt="" referrerpolicy="no-referrer">`
              : `<span>${escapeHtml((state.user.displayName || "U").trim().charAt(0).toUpperCase())}</span>`}
          </div>
          <div class="account-profile-meta">
            <strong class="account-profile-name">${escapeHtml(state.user.displayName)}</strong>
            <span class="account-profile-email">${escapeHtml(state.user.email)}</span>
            <div class="account-plan-row">
              <span class="account-plan-pill tier-${escapeHtml(planInfo.tier)}">${escapeHtml(planInfo.label)}</span>
              <button type="button" class="btn btn-ghost btn-sm" id="account-refresh-license-btn" ${state.busy ? "disabled" : ""}>ライセンス再確認</button>
            </div>
          </div>
        </div>
      </div>

      ${state.authError ? `<div class="account-alert is-error">${escapeHtml(state.authError)}</div>` : ""}
      ${state.syncError ? `<div class="account-alert is-error">${escapeHtml(state.syncError)}</div>` : ""}

      <section class="detail-section">
        <h3 class="detail-section-title">広告表示の設定（HisatorNotebook Pro 以上特典）</h3>
        ${planInfo.isProOrHigher ? `
          <label class="account-toggle-row">
            <input type="checkbox" id="account-hide-ads-checkbox" ${state.hideAdsForPro ? "checked" : ""}>
            <span>
              <strong>広告（PRカード）を非表示にする</strong>
              <small>HisatorNotebook ${escapeHtml(planInfo.short)} ライセンスを確認済みのため、左サイドバー・フッターの広告を非表示にできます。</small>
            </span>
          </label>
        ` : `
          <p class="detail-summary" style="margin:0 0 10px">
            現在のアカウントは <strong>無料プラン（Free）</strong> として判定されています。HisatorNotebook の <strong>Pro 版以上（Pro / Max）</strong> のライセンスをお持ちの Google アカウントでログインすると、このアプリ内の広告を非表示にできます。
          </p>
          <a class="btn btn-ghost btn-sm" href="https://hisator-notebook.com/pricing.html" target="_blank" rel="noopener noreferrer">
            HisatorNotebook Pro / Max プランを見る ↗
          </a>
        `}
      </section>

      <section class="detail-section">
        <h3 class="detail-section-title">
          <span>クラウド同期</span>
          <span class="group-count-badge">${escapeHtml(syncText)}</span>
        </h3>
        <div class="account-stats-grid">
          <div class="account-stat-box"><span>保存した公式</span><strong>${summary.savedFormulas} 件</strong></div>
          <div class="account-stat-box"><span>入試演習クリア</span><strong>${summary.solvedExams} 問</strong></div>
          <div class="account-stat-box"><span>無機の色マーク</span><strong>${summary.colorMarks} 枚</strong></div>
          <div class="account-stat-box"><span>英単語 習得済み</span><strong>${summary.engKnown} 語</strong></div>
          <div class="account-stat-box"><span>英単語 お気に入り</span><strong>${summary.engFavorites} 語</strong></div>
          <div class="account-stat-box"><span>英単語 復習待ち</span><strong>${summary.engMissed} 語</strong></div>
        </div>
        <div class="account-actions-row">
          <button type="button" class="btn btn-accent btn-sm" id="account-sync-now-btn" ${state.syncStatus === "syncing" ? "disabled" : ""}>
            ${state.syncStatus === "syncing" ? "同期中…" : "今すぐ同期する"}
          </button>
          <button type="button" class="btn btn-ghost btn-sm" id="account-signout-btn" ${state.busy ? "disabled" : ""}>
            ログアウト
          </button>
        </div>
      </section>
    `;

    const refreshBtn = document.getElementById("account-refresh-license-btn");
    if (refreshBtn) {
      refreshBtn.addEventListener("click", async () => {
        state.busy = true;
        renderAccountUI();
        try {
          await refreshLicenseStatus();
        } finally {
          state.busy = false;
          renderAccountUI();
        }
      });
    }

    const hideAdsCb = document.getElementById("account-hide-ads-checkbox");
    if (hideAdsCb) {
      hideAdsCb.addEventListener("change", () => {
        setHideAdsForPro(hideAdsCb.checked);
      });
    }

    const syncNowBtn = document.getElementById("account-sync-now-btn");
    if (syncNowBtn) {
      syncNowBtn.addEventListener("click", () => {
        syncWithCloud({ merge: true });
      });
    }

    const signOutBtn = document.getElementById("account-signout-btn");
    if (signOutBtn) {
      signOutBtn.addEventListener("click", () => signOut());
    }
  }

  function renderAccountUI() {
    updateTriggerButton();
    const dlg = document.getElementById("account-dialog");
    if (dlg && dlg.open) {
      renderAccountDialogBody();
    }
  }

  function openAccountDialog() {
    if (!isBrowserEnv()) return;
    const dlg = document.getElementById("account-dialog");
    if (!dlg) return;
    state.authError = null;
    renderAccountDialogBody();
    if (!dlg.open) dlg.showModal();
    if (isWebOriginSupported() && state.sdkState === "idle") {
      ensureFirebaseReady();
    }
  }

  function init() {
    if (!isBrowserEnv()) return;
    state.hideAdsForPro = readLocalMeta().hideAdsForPro;
    applyAdVisibility();

    const triggerBtn = document.getElementById("side-account-btn");
    if (triggerBtn) {
      triggerBtn.addEventListener("click", openAccountDialog);
    }

    const dlg = document.getElementById("account-dialog");
    if (dlg) {
      dlg.addEventListener("click", (e) => {
        if (e.target === dlg) dlg.close();
      });
    }

    // タブが非表示になる前に未送信の変更があれば同期
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden" && syncTimer && state.user && db) {
        clearTimeout(syncTimer);
        syncTimer = null;
        syncWithCloud({ merge: false });
      }
    });

    updateTriggerButton();

    // Web 環境ではバックグラウンドで Firebase Auth セッションを復元（オフライン時は静かに無視）
    if (isWebOriginSupported()) {
      ensureFirebaseReady();
    }
  }

  globalThis.CloudAccount = {
    init,
    openAccountDialog,
    notifyLocalChange,
    syncWithCloud,
    refreshLicenseStatus,
    signInWithGoogle,
    signOut,
    setHideAdsForPro,
    getState: () => ({
      authReady: state.authReady,
      user: state.user ? { ...state.user } : null,
      license: { ...state.license },
      hideAdsForPro: state.hideAdsForPro,
      syncStatus: state.syncStatus,
      lastSyncedAt: state.lastSyncedAt
    })
  };
}

"use strict";
// 30分に1回、画面中央に HisatorNotebook の広告を表示する
// 雑学Webアプリ（https://trivia.hisator-notebook.com/）の license.js・app.js と同じ動き：
//   ・広告が画面に出た時刻から数えて 30 分ごとに表示（閉じた時刻ではなく表示した時刻から数える）
//   ・この 30 分以内に一度も表示していなければ（初回訪問を含む）、ページを開いて 5 秒後に表示
//   ・タブが裏にある間は出さず、表に戻ったときに表示
//   ・学習モード（英単語・古文単語4択・色カード・問題演習・暗記シート）の間は出さず、学習を終えた直後に表示
//   ・ほかのダイアログを開いている間や文字を入力している間は待ち、閉じた／入力欄を離れた直後に表示
//   ・複数のタブで開いていても、どれか 1 つで表示すれば他のタブの次回表示も 30 分後へ進む
//   ・HisatorNotebook の利用者 ID（ログイン済みなら Free でも可）を登録している場合（AdFree）は表示しない
//   ・URL に ?previewAd=1 を付けると確認用に表示（表示回数・スケジュールには数えない）
{
  // 引き継ぎ・バックアップ（"formula-atlas." で始まるキー）の対象にしないため別の接頭辞にする
  const AD_SCHEDULE_KEY = "study-atlas.ad-schedule.v1";
  const AD_INTERVAL_MS = 30 * 60 * 1000;
  const AD_INITIAL_DELAY_MS = 5 * 1000;

  const dialog = document.getElementById("ad-popup-dialog");
  let adTimerId = null;
  let memoryNextAdAt = null;
  let pendingAd = false;
  let currentIsPreview = false;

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
    } catch {
      // 保存できない環境では memoryNextAdAt だけで動かす
    }
  }

  function isAdFree() {
    const AF = globalThis.AdFree;
    return Boolean(AF && AF.getStatus().isAdFree);
  }

  // ==================== スケジュール ====================
  function clearAdTimer() {
    if (adTimerId !== null) {
      window.clearTimeout(adTimerId);
      adTimerId = null;
    }
  }

  function readNextAdAt() {
    const raw = safeGet(AD_SCHEDULE_KEY);
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.nextShowAt === "number" && Number.isFinite(parsed.nextShowAt) && parsed.nextShowAt > 0) {
        // 端末の時計が戻った場合などで 30 分より先になっていたら、30 分後に詰める
        const cap = Date.now() + AD_INTERVAL_MS;
        if (parsed.nextShowAt > cap) {
          safeSet(AD_SCHEDULE_KEY, JSON.stringify({ nextShowAt: cap }));
          return cap;
        }
        return parsed.nextShowAt;
      }
    } catch {
      // 壊れた値は無視
    }
    return null;
  }

  function writeNextAdAt(timestampMs) {
    memoryNextAdAt = timestampMs;
    safeSet(AD_SCHEDULE_KEY, JSON.stringify({ nextShowAt: timestampMs }));
  }

  function ensureNextAdAt() {
    const existing = readNextAdAt();
    if (existing !== null) {
      memoryNextAdAt = existing;
      return existing;
    }
    if (memoryNextAdAt !== null) return memoryNextAdAt;
    // このブラウザでまだ表示したことがない：開いて少ししてから最初の 1 回を表示
    const next = Date.now() + AD_INITIAL_DELAY_MS;
    writeNextAdAt(next);
    return next;
  }

  function scheduleAdCheck() {
    clearAdTimer();
    if (isAdFree()) return;
    const delay = ensureNextAdAt() - Date.now();
    if (delay <= 0) {
      fireAdIfEligible();
      return;
    }
    // 長いタイマーはスリープ復帰などでずれるので、最長 30 分で区切って確認し直す
    adTimerId = window.setTimeout(() => {
      adTimerId = null;
      scheduleAdCheck();
    }, Math.min(delay, AD_INTERVAL_MS));
  }

  function fireAdIfEligible() {
    if (isAdFree()) return;
    // 別のタブが表示した直後なら、そのタブが決めた次回まで待つ
    const stored = readNextAdAt();
    if (stored !== null && stored > Date.now()) {
      memoryNextAdAt = stored;
      scheduleAdCheck();
      return;
    }
    // タブが裏にある間は表示しない（表に戻ったときに visibilitychange で確認し直す）
    if (document.visibilityState === "hidden") return;
    showAd({ preview: false });
  }

  // 広告が実際に画面に出たとき：次回は 30 分後
  function recordAdShown() {
    writeNextAdAt(Date.now() + AD_INTERVAL_MS);
    scheduleAdCheck();
  }

  // 閉じても次回の時刻は動かさない（表示した時刻から数える）。次の確認だけ確実に仕掛ける
  function recordAdDismissed() {
    if (isAdFree()) {
      clearAdTimer();
      return;
    }
    const nextAt = readNextAdAt();
    if (nextAt === null || nextAt <= Date.now()) {
      writeNextAdAt(Date.now() + AD_INTERVAL_MS);
    }
    scheduleAdCheck();
  }

  // ==================== 表示 ====================
  function isEditableElement(el) {
    if (!el || !(el instanceof Element)) return false;
    const tag = el.tagName;
    if (tag === "TEXTAREA" || tag === "SELECT") return true;
    if (tag === "INPUT") {
      const type = (el.getAttribute("type") || "text").toLowerCase();
      return !["button", "checkbox", "radio", "range", "color", "file", "submit", "reset", "image"].includes(type);
    }
    return Boolean(el.closest('[contenteditable=""], [contenteditable="true"]'));
  }

  function otherDialogOpen() {
    return [...document.querySelectorAll("dialog[open]")].some((d) => d !== dialog);
  }

  // 学習モード（is-focus-mode）や教材詳細ページ（is-detail-page）の間は広告で学習を遮らない
  function inFocusOrDetailMode() {
    if (!document.body) return false;
    return document.body.classList.contains("is-focus-mode") || document.body.classList.contains("is-detail-page");
  }

  function mustWait() {
    return inFocusOrDetailMode() || otherDialogOpen() || isEditableElement(document.activeElement);
  }

  function showAd(options) {
    if (!dialog) return;
    const preview = Boolean(options && options.preview);
    const manual = Boolean(options && options.manual);
    if (!preview && !manual && isAdFree()) return;
    if (dialog.open) return;

    // 学習モード中・教材詳細ページ表示中・設定などのダイアログを開いている間・入力中は割り込まず、終わった直後に表示する
    if (!preview && !manual && mustWait()) {
      pendingAd = true;
      return;
    }

    // ヘッダーの広告アイコンから手動で開いたときは、ほかのダイアログが開いていれば閉じてから表示する
    if (preview || manual) {
      document.querySelectorAll("dialog[open]").forEach((d) => {
        if (d !== dialog) d.close();
      });
    }

    pendingAd = false;
    currentIsPreview = preview;
    const dismissBtn = document.getElementById("ad-popup-dismiss-btn");
    if (dismissBtn) dismissBtn.textContent = preview ? "閉じる（プレビュー）" : "閉じる（次は30分後）";

    try {
      dialog.showModal();
    } catch {
      return;
    }
    dialog.scrollTop = 0;
    // 最初のボタンにフォーカスが乗って Enter で誤って押されないよう、見出しへ移す
    const title = document.getElementById("ad-popup-title");
    if (title) title.focus({ preventScroll: true });

    // 30 分の間隔は、広告が実際に画面に出た時刻から数える
    if (!preview && !isAdFree()) recordAdShown();
  }

  function showPendingAdIfAny() {
    if (!pendingAd) return;
    window.setTimeout(() => {
      if (!pendingAd || isAdFree()) return;
      if (mustWait()) return;
      if (document.visibilityState === "hidden") return; // 表に戻ったときに確認し直す
      pendingAd = false;
      fireAdIfEligible();
    }, 120);
  }

  function closeAd() {
    if (dialog && dialog.open) dialog.close();
  }

  function bind() {
    if (!dialog) return;

    document.querySelectorAll("[data-open-ad]").forEach((btn) => {
      btn.addEventListener("click", () => {
        showAd({ manual: true });
      });
    });

    dialog.querySelectorAll("[data-ad-close]").forEach((btn) => btn.addEventListener("click", closeAd));

    // 背景（ダイアログの外側）を押したときだけ閉じる。中で始めた文字選択のドラッグでは閉じない
    let pressStartedOnBackdrop = false;
    dialog.addEventListener("pointerdown", (e) => {
      pressStartedOnBackdrop = e.target === dialog;
    });
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog && pressStartedOnBackdrop) closeAd();
      pressStartedOnBackdrop = false;
    });

    dialog.addEventListener("close", () => {
      const wasPreview = currentIsPreview;
      currentIsPreview = false;
      if (!wasPreview) recordAdDismissed();
    });

    const adFreeBtn = document.getElementById("ad-popup-adfree-btn");
    if (adFreeBtn) {
      adFreeBtn.addEventListener("click", () => {
        closeAd();
        if (globalThis.AppSettings) globalThis.AppSettings.openSettings({ focus: "adfree" });
      });
    }

    // ほかのダイアログを閉じたとき・入力欄を離れたときに、待たせていた広告を表示
    document.querySelectorAll("dialog").forEach((d) => {
      if (d !== dialog) d.addEventListener("close", showPendingAdIfAny);
    });
    document.addEventListener("focusout", (e) => {
      if (isEditableElement(e.target)) showPendingAdIfAny();
    });
    // 「学習を終える」や詳細ページから一覧へ戻ったら、待たせていた広告を表示
    let wasFocusOrDetail = inFocusOrDetailMode();
    new MutationObserver(() => {
      const nowFocusOrDetail = inFocusOrDetailMode();
      if (wasFocusOrDetail && !nowFocusOrDetail) showPendingAdIfAny();
      wasFocusOrDetail = nowFocusOrDetail;
    }).observe(document.body, { attributes: true, attributeFilter: ["class"] });

    // 別のタブで表示・登録されたら合わせる
    window.addEventListener("storage", (event) => {
      if (event.storageArea !== window.localStorage) return;
      if (event.key === AD_SCHEDULE_KEY || event.key === null) scheduleAdCheck();
    });

    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") {
        scheduleAdCheck();
        showPendingAdIfAny();
      }
    });

    // 広告非表示（HisatorNotebook の利用者 ID）の登録・解除に合わせる
    if (globalThis.AdFree) {
      globalThis.AdFree.onChange((status) => {
        if (status.isAdFree) {
          clearAdTimer();
          pendingAd = false;
          if (dialog.open && !currentIsPreview) {
            currentIsPreview = true; // 登録で閉じる場合は「閉じた」記録をしない
            dialog.close();
          }
        } else {
          scheduleAdCheck();
        }
      });
    }
  }

  // 画面（app.js）の初期表示が終わってから動かし始める（URL で開いた詳細ダイアログより先に出さない）
  let started = false;
  function start() {
    if (started) return;
    started = true;
    bind();
    scheduleAdCheck();
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get("previewAd") === "1" && !isAdFree()) {
        window.setTimeout(() => showAd({ preview: true }), 150);
      }
    } catch {
      // URL を読めない場合は無視
    }
  }

  if (document.readyState === "complete") {
    start();
  } else {
    document.addEventListener("DOMContentLoaded", start, { once: true });
    window.addEventListener("load", start, { once: true });
  }

  globalThis.AdPopup = {
    AD_INTERVAL_MS,
    getNextAdAt: () => (isAdFree() ? null : ensureNextAdAt()),
    openManual: () => showAd({ manual: true }),
    preview: () => showAd({ preview: true })
  };
}

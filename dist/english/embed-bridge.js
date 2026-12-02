"use strict";
// 表示テーマ：StudyLabに合わせてライトモードのみ（ダークモードは廃止）
(function () {
  document.documentElement.classList.add("theme-light");
})();

(function () {
  const params = new URLSearchParams(window.location.search || "");
  const isEmbedded = params.get("embedded") === "1" || window.self !== window.top;
  if (!isEmbedded) return;

  document.documentElement.classList.add("is-embedded");
  // 親アプリが枠を画面の高さに合わせるとき（学習モード）は枠内をスクロールし、操作ボタンを画面下に固定する
  if (params.get("layout") === "viewport") {
    document.documentElement.classList.add("is-viewport-layout");
  }

  // 埋め込み時は出典リンクを別タブで開く
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll('a[href="about.html"]').forEach((a) => {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    });
  });

  // 親フレームへ実高さを通知して二重スクロールをなくす
  let lastSentHeight = 0;
  let rafId = 0;

  function postHeightNow() {
    rafId = 0;
    const shell = document.querySelector(".app-shell") || document.body;
    const h = Math.max(
      520,
      Math.ceil(shell ? shell.getBoundingClientRect().height + 16 : document.documentElement.scrollHeight)
    );
    if (Math.abs(h - lastSentHeight) > 2) {
      lastSentHeight = h;
      try {
        window.parent.postMessage({ type: "eijuku-height", height: h }, "*");
      } catch {
        // ignore
      }
    }
  }

  function scheduleHeightSync() {
    if (!rafId) {
      rafId = window.requestAnimationFrame(postHeightNow);
    }
  }

  window.addEventListener("load", scheduleHeightSync);
  window.addEventListener("resize", scheduleHeightSync);

  document.addEventListener("DOMContentLoaded", () => {
    scheduleHeightSync();
    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(scheduleHeightSync);
      const target = document.querySelector(".app-shell") || document.body;
      if (target) ro.observe(target);
    }
    if (typeof MutationObserver !== "undefined") {
      const mo = new MutationObserver(scheduleHeightSync);
      mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden", "class"] });
    }
    // データ読み込み直後の高さ反映を保証
    setTimeout(scheduleHeightSync, 300);
    setTimeout(scheduleHeightSync, 1000);
  });

  // 親アプリが他教科へ切り替えた際に音声再生・聞き流しを停止
  window.addEventListener("message", (event) => {
    const data = event && event.data;
    if (!data || typeof data !== "object") return;
    if (data.type === "eijuku-pause") {
      try {
        if (window.EijukuListening && typeof window.EijukuListening.onLeaveView === "function") {
          window.EijukuListening.onLeaveView();
        }
        if (window.EijukuApp && typeof window.EijukuApp.stopSharedSpeech === "function") {
          window.EijukuApp.stopSharedSpeech(true);
        }
        if (window.speechSynthesis && typeof window.speechSynthesis.cancel === "function") {
          window.speechSynthesis.cancel();
        }
      } catch {
        // ignore
      }
    } else if (data.type === "eijuku-ping-height") {
      lastSentHeight = 0;
      scheduleHeightSync();
    } else if (data.type === "eijuku-reload-storage") {
      try {
        if (window.EijukuApp && typeof window.EijukuApp.reloadFromStorage === "function") {
          window.EijukuApp.reloadFromStorage();
        }
        lastSentHeight = 0;
        scheduleHeightSync();
      } catch {
        // ignore
      }
    }
  });
})();

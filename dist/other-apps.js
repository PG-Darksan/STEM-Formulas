"use strict";
{
  const MICROSOFT_LOGO_SVG = `
    <svg class="ms-store-mark" viewBox="0 0 21 21" width="16" height="16" aria-hidden="true">
      <rect x="1" y="1" width="9" height="9" fill="#f25022"/>
      <rect x="11" y="1" width="9" height="9" fill="#7fba00"/>
      <rect x="1" y="11" width="9" height="9" fill="#00a4ef"/>
      <rect x="11" y="11" width="9" height="9" fill="#ffb900"/>
    </svg>
  `;

  const FEATURED_APPS = [
    {
      id: "hisator-notebook",
      name: "HisatorNotebook",
      subtitle: "学習ノート・マインドマップ・PDF・暗記アプリ",
      badge: "Windows / Android",
      accent: "amber",
      icon: "./assets/hisator-icon.png",
      iconAlt: "HisatorNotebook アプリアイコン",
      description:
        "マインドマップ・フリーノート・PDF書き込み・暗記カード・動画編集を1つにまとめたAI搭載の学習ノートアプリです。Windows版はMicrosoft Storeからすぐに入手できます。アプリにログインしていれば Free プランでも、利用者 ID（UID）を登録するとStudyLabと雑学Webアプリの広告が非表示になります。",
      highlights: [
        "マインドマップと自由ノートをシームレスに統合",
        "PDF注釈・暗記学習・検索を1アプリで完結",
        "Windows（Microsoft Store）および Android 対応"
      ],
      primaryAction: {
        label: "Microsoft Store で開く",
        url: "https://apps.microsoft.com/detail/9N1TW1JD747L?referrer=appbadge&mode=direct",
        isMicrosoftStore: true
      },
      secondaryAction: {
        label: "公式サイトを見る",
        url: "https://hisator-notebook.com/"
      }
    },
    {
      id: "trivia-web",
      name: "ひらめきラボ — 雑学チャレンジ",
      subtitle: "全1,000問・10ジャンルの雑学クイズ Webアプリ",
      badge: "Webアプリ · 無料",
      accent: "gold",
      icon: "./assets/trivia-icon.svg",
      iconAlt: "ひらめきラボ 雑学Webアプリ アイコン",
      description:
        "生きもの・天文・地理・植物・音楽・歴史・科学・食と生活・言葉と文化・からだの10ジャンル×各100問＝全1,000問を収録した日本語4択雑学クイズWebアプリです。勉強の息抜きや教養づくりにブラウザですぐ遊べます。",
      highlights: [
        "全1,000問・10ジャンル（専用挿絵＆詳しい解説付き）",
        "間違えた問題の復習モード＆全問カタログ検索に対応",
        "記録はブラウザに自動保存・引き継ぎコード対応＆インストール不要"
      ],
      primaryAction: {
        label: "雑学Webアプリを開く",
        url: "https://pg-darksan.github.io/Trivia/",
        isMicrosoftStore: false
      },
      secondaryAction: null
    }
  ];

  const MORE_TOOLS = [
    {
      name: "入試英単語アプリ（単体Web版）",
      tag: "Webアプリ",
      desc: "大学入試向けの英単語・熟語・群動詞 11,009語を学習カード・聞き流し・4択テストで反復学習できる単体ページ版。",
      url: "https://pg-darksan.github.io/English-words/",
      cta: "単体版を開く"
    },
    {
      name: "ブラウザ拡張機能コレクション",
      tag: "Chrome / Edge / Firefox",
      desc: "マウスジェスチャー・タブ操作、動画再生速度変更（Tempo）、Side Memoなど、学習とブラウジングを快適にする軽量拡張機能一覧。",
      url: "https://hisator-notebook.com/extensions.html",
      cta: "拡張機能一覧を見る"
    }
  ];

  function escapeHtml(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function render(container, ctx) {
    container.innerHTML = "";

    const page = document.createElement("div");
    page.className = "other-apps-page";

    // Header
    const head = document.createElement("section");
    head.className = "other-apps-hero";
    head.innerHTML = `
      <div class="other-apps-hero-text">
        <span class="other-apps-eyebrow">関連アプリ・制作物</span>
        <h2 class="other-apps-title">その他のアプリ</h2>
        <p class="other-apps-lead">
          StudyLabと同じ開発者が公開している学習ノートアプリ（Microsoft Store）・雑学クイズWebアプリ・便利ツールへすぐアクセスできます。
        </p>
      </div>
    `;

    if (ctx && typeof ctx.onBack === "function") {
      const backBtn = document.createElement("button");
      backBtn.type = "button";
      backBtn.className = "btn btn-ghost btn-sm other-apps-back-btn";
      backBtn.textContent = "← 学習画面に戻る";
      backBtn.addEventListener("click", () => ctx.onBack());
      head.appendChild(backBtn);
    }

    page.appendChild(head);

    // Featured Apps Grid
    const featuredGrid = document.createElement("div");
    featuredGrid.className = "other-apps-grid";

    for (const app of FEATURED_APPS) {
      const card = document.createElement("article");
      card.className = `other-app-card is-${app.accent}`;
      card.dataset.appId = app.id;

      const primaryIcon = app.primaryAction.isMicrosoftStore ? MICROSOFT_LOGO_SVG : "";
      const primaryClass = app.primaryAction.isMicrosoftStore
        ? "btn other-app-btn-store"
        : "btn other-app-btn-primary";

      card.innerHTML = `
        <div class="other-app-card-head">
          <img
            class="other-app-icon"
            src="${escapeHtml(app.icon)}"
            alt="${escapeHtml(app.iconAlt)}"
            width="56"
            height="56"
            loading="lazy"
          >
          <div class="other-app-title-group">
            <span class="other-app-badge">${escapeHtml(app.badge)}</span>
            <h3 class="other-app-name">${escapeHtml(app.name)}</h3>
            <p class="other-app-subtitle">${escapeHtml(app.subtitle)}</p>
          </div>
        </div>

        <p class="other-app-desc">${escapeHtml(app.description)}</p>

        <ul class="other-app-highlights">
          ${app.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
        </ul>

        <div class="other-app-actions">
          <a
            class="${primaryClass}"
            href="${escapeHtml(app.primaryAction.url)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            ${primaryIcon}
            <span>${escapeHtml(app.primaryAction.label)}</span>
            <span class="other-app-ext" aria-hidden="true">↗</span>
          </a>
          ${
            app.secondaryAction
              ? `<a
                  class="btn btn-ghost other-app-btn-secondary"
                  href="${escapeHtml(app.secondaryAction.url)}"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>${escapeHtml(app.secondaryAction.label)}</span>
                  <span class="other-app-ext" aria-hidden="true">↗</span>
                </a>`
              : ""
          }
        </div>
      `;

      featuredGrid.appendChild(card);
    }

    page.appendChild(featuredGrid);

    // Secondary Tools Section
    const moreSec = document.createElement("section");
    moreSec.className = "other-apps-more";
    moreSec.innerHTML = `
      <h3 class="other-apps-section-heading">その他のWebツール・ブラウザ拡張機能</h3>
      <div class="other-tools-grid">
        ${MORE_TOOLS.map(
          (tool) => `
          <a
            class="other-tool-card"
            href="${escapeHtml(tool.url)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div class="other-tool-top">
              <strong class="other-tool-name">${escapeHtml(tool.name)}</strong>
              <span class="other-tool-tag">${escapeHtml(tool.tag)}</span>
            </div>
            <p class="other-tool-desc">${escapeHtml(tool.desc)}</p>
            <span class="other-tool-cta">${escapeHtml(tool.cta)} <span aria-hidden="true">↗</span></span>
          </a>
        `
        ).join("")}
      </div>
    `;

    page.appendChild(moreSec);
    container.appendChild(page);
  }

  globalThis.OtherAppsView = {
    FEATURED_APPS,
    MORE_TOOLS,
    render
  };
}

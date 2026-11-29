"use strict";
{
  const ERA_META = [
    {
      id: "nara",
      label: "奈良時代（上代）",
      short: "奈良（上代）",
      period: "〜794年",
      aesthetic: "ますらをぶり・素朴と力強さ",
      color: "#ffd27d",
      summary: "口承の神話や歴史が漢字・万葉仮名で文字化され、天皇から防人まで幅広い層が率直な感情を詠んだ時代。"
    },
    {
      id: "heian",
      label: "平安時代（中古）",
      short: "平安（中古）",
      period: "794〜1185年",
      aesthetic: "もののあはれ・をかし・たをやめぶり",
      color: "#fda4af",
      summary: "かな文字の成立により宮廷貴族・女房文学が開花。物語・日記・随筆・勅撰和歌集という日本文学の骨格が完成。"
    },
    {
      id: "kamakura",
      label: "鎌倉時代（中世前期）",
      short: "鎌倉",
      period: "1185〜1333年",
      aesthetic: "幽玄・無常観・和漢混交文",
      color: "#93c5fd",
      summary: "源平の争乱と武家政権の誕生を背景に、仏教的な無常観・軍記物語・隠者による随筆が生まれた時代。"
    },
    {
      id: "muromachi",
      label: "室町時代（中世後期）",
      short: "室町",
      period: "1336〜1573年",
      aesthetic: "幽玄・わび・庶民への広がり",
      color: "#e7aaf5",
      summary: "能・狂言などの舞台芸能や連歌が洗練される一方、御伽草子など武士・庶民へ文学の担い手が広がった時代。"
    },
    {
      id: "edo",
      label: "江戸時代（近世）",
      short: "江戸（近世）",
      period: "1603〜1867年",
      aesthetic: "わびさび・粋・町人文化と出版",
      color: "#5eead4",
      summary: "木版印刷と出版文化の発達により、俳諧・浮世草子・浄瑠璃・歌舞伎・読本など町人中心の多彩な文芸が花開いた。"
    }
  ];

  const ERA_BY_ID = new Map(ERA_META.map((e) => [e.id, e]));

  const uiState = {
    era: "all",
    genre: "all",
    query: ""
  };

  function escapeHtml(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function matchGenreGroup(genreText, filterVal) {
    if (filterVal === "all") return true;
    const g = String(genreText || "");
    if (filterVal === "waka-haiku") return /和歌|連歌|俳諧|俳句|歌/.test(g);
    if (filterVal === "story") return /物語|小説|草子|読本|軍記/.test(g);
    if (filterVal === "diary-essay") return /日記|随筆|紀行/.test(g);
    if (filterVal === "myth-setsuwa") return /神話|歴史|地誌|説話/.test(g);
    if (filterVal === "stage-thought") return /能|狂言|芸能|浄瑠璃|歌舞伎|国学|評論/.test(g);
    return true;
  }

  function render(container, ctx) {
    const { catalog, appState, normalizeSearch, openDetail } = ctx;
    container.innerHTML = "";

    const panel = document.createElement("div");
    panel.className = "tool-panel classics-timeline-panel";

    // 全古典作品エントリを時系列順に収集
    const allClassicEntries = catalog.formulas
      .filter((f) => f.subject === "japanese" && f.classicMeta)
      .sort((a, b) => (a.classicMeta.order || 999) - (b.classicMeta.order || 999));

    // 美意識・時代変遷ストリップ
    const flowCard = document.createElement("section");
    flowCard.className = "timeline-overview-card";
    flowCard.innerHTML = `
      <div class="timeline-overview-head">
        <h2 class="timeline-overview-title">古典文学史の大きな流れ（上代 → 近世）</h2>
        <span class="group-count-badge">全 ${allClassicEntries.length} 時代区分・代表作まとめ</span>
      </div>
      <div class="timeline-era-flow">
        ${ERA_META.map((e) => `
          <button type="button" class="era-flow-chip ${uiState.era === e.id ? "is-active" : ""}" data-era-chip="${e.id}" style="--era-color:${e.color}">
            <span class="era-flow-name">${escapeHtml(e.short)}</span>
            <span class="era-flow-period">${escapeHtml(e.period)}</span>
            <span class="era-flow-aesthetic">${escapeHtml(e.aesthetic)}</span>
          </button>
        `).join("")}
      </div>
    `;
    flowCard.querySelectorAll("[data-era-chip]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = btn.dataset.eraChip;
        uiState.era = uiState.era === next ? "all" : next;
        render(container, ctx);
      });
    });
    panel.appendChild(flowCard);

    // フィルターバー
    const toolbar = document.createElement("div");
    toolbar.className = "tool-toolbar";

    const eraSeg = document.createElement("div");
    eraSeg.className = "segmented timeline-era-tabs";
    eraSeg.setAttribute("role", "group");
    eraSeg.setAttribute("aria-label", "時代で絞り込み");

    const eraOpts = [{ id: "all", short: "全時代" }, ...ERA_META];
    for (const eo of eraOpts) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "seg-btn";
      b.textContent = eo.short;
      b.setAttribute("aria-pressed", String(uiState.era === eo.id));
      b.addEventListener("click", () => {
        uiState.era = eo.id;
        render(container, ctx);
      });
      eraSeg.appendChild(b);
    }

    const genreSel = document.createElement("select");
    genreSel.className = "select-input";
    genreSel.style.maxWidth = "210px";
    genreSel.setAttribute("aria-label", "ジャンルで絞り込み");
    const genres = [
      ["all", "すべてのジャンル"],
      ["waka-haiku", "和歌・連歌・俳諧"],
      ["story", "物語・軍記・浮世草子・読本"],
      ["diary-essay", "日記・随筆・紀行"],
      ["myth-setsuwa", "神話・歴史・説話"],
      ["stage-thought", "能・狂言・浄瑠璃・国学"]
    ];
    for (const [val, lbl] of genres) {
      const opt = document.createElement("option");
      opt.value = val;
      opt.textContent = lbl;
      opt.selected = uiState.genre === val;
      genreSel.appendChild(opt);
    }
    genreSel.addEventListener("change", () => {
      uiState.genre = genreSel.value;
      render(container, ctx);
    });

    const searchInput = document.createElement("input");
    searchInput.type = "search";
    searchInput.className = "text-input";
    searchInput.style.maxWidth = "260px";
    searchInput.placeholder = "作品名・作者・美意識で検索…";
    searchInput.value = uiState.query;
    searchInput.addEventListener("input", () => {
      uiState.query = searchInput.value;
      renderTimelineItems();
    });

    toolbar.append(eraSeg, genreSel, searchInput);
    panel.appendChild(toolbar);

    const listHost = document.createElement("div");
    listHost.className = "timeline-list-host";
    panel.appendChild(listHost);

    function renderTimelineItems() {
      listHost.innerHTML = "";
      const combinedQuery = [appState.search || "", uiState.query || ""].join(" ").trim();
      const tokens = normalizeSearch(combinedQuery).split(/\s+/).filter(Boolean);

      const filtered = allClassicEntries.filter((entry) => {
        const cm = entry.classicMeta;
        if (uiState.era !== "all" && cm.eraId !== uiState.era) return false;
        if (!matchGenreGroup(cm.genre, uiState.genre)) return false;
        if (tokens.length > 0) {
          const hay = normalizeSearch([
            entry.title,
            entry.summary,
            entry.keywords || "",
            cm.eraLabel,
            cm.approxYear,
            cm.author,
            cm.genre,
            cm.aesthetic,
            cm.famousLine || "",
            ...(cm.works || []),
            ...(cm.features || [])
          ].join(" "));
          for (const tk of tokens) {
            if (!hay.includes(tk)) return false;
          }
        }
        return true;
      });

      if (filtered.length === 0) {
        const empty = document.createElement("div");
        empty.className = "empty-state";
        empty.textContent = "条件に一致する古典作品がありません。時代・ジャンル・検索語を変えてみてください。";
        listHost.appendChild(empty);
        return;
      }

      // 選択中の時代解説を表示
      if (uiState.era !== "all" && ERA_BY_ID.has(uiState.era)) {
        const em = ERA_BY_ID.get(uiState.era);
        const eraBanner = document.createElement("div");
        eraBanner.className = "timeline-era-banner";
        eraBanner.style.setProperty("--era-color", em.color);
        eraBanner.innerHTML = `
          <div class="timeline-era-banner-top">
            <strong>${escapeHtml(em.label)}（${escapeHtml(em.period)}）</strong>
            <span class="timeline-aesthetic-badge">${escapeHtml(em.aesthetic)}</span>
          </div>
          <p>${escapeHtml(em.summary)}</p>
        `;
        listHost.appendChild(eraBanner);
      }

      const ol = document.createElement("ol");
      ol.className = "timeline-list";

      let lastEraId = null;
      for (const entry of filtered) {
        const cm = entry.classicMeta;
        const eraInfo = ERA_BY_ID.get(cm.eraId) || ERA_META[0];

        if (uiState.era === "all" && cm.eraId !== lastEraId) {
          lastEraId = cm.eraId;
          const divider = document.createElement("li");
          divider.className = "timeline-era-divider";
          divider.style.setProperty("--era-color", eraInfo.color);
          divider.innerHTML = `
            <span class="timeline-era-dot"></span>
            <div class="timeline-era-divider-body">
              <strong>${escapeHtml(eraInfo.label)}（${escapeHtml(eraInfo.period)}）</strong>
              <span class="timeline-era-divider-sub">${escapeHtml(eraInfo.aesthetic)} — ${escapeHtml(eraInfo.summary)}</span>
            </div>
          `;
          ol.appendChild(divider);
        }

        const li = document.createElement("li");
        li.className = "timeline-item";
        li.style.setProperty("--era-color", eraInfo.color);

        const card = document.createElement("article");
        card.className = "timeline-card";

        const worksHtml = (cm.works || []).map((w) => `<span class="timeline-work-chip">『${escapeHtml(w.replace(/[『』]/g, ""))}』</span>`).join("");
        const featuresHtml = (cm.features || []).map((ft) => `<li>${escapeHtml(ft)}</li>`).join("");

        card.innerHTML = `
          <div class="timeline-card-head">
            <div class="timeline-card-badges">
              <span class="timeline-year-badge">${escapeHtml(cm.approxYear)}</span>
              <span class="badge">${escapeHtml(cm.genre)}</span>
              <span class="timeline-aesthetic-badge">${escapeHtml(cm.aesthetic)}</span>
            </div>
            <span class="timeline-author">作者・編者：${escapeHtml(cm.author)}</span>
          </div>
          <h3 class="timeline-card-title">${escapeHtml(entry.title)}</h3>
          ${worksHtml ? `<div class="timeline-works-row">${worksHtml}</div>` : ""}
          <p class="timeline-card-summary">${escapeHtml(entry.summary)}</p>
          ${cm.famousLine ? `<blockquote class="timeline-quote">${escapeHtml(cm.famousLine)}</blockquote>` : ""}
          ${featuresHtml ? `<ul class="timeline-features">${featuresHtml}</ul>` : ""}
        `;

        const diag = catalog.diagrams[entry.id];
        if (diag && globalThis.FormulaDiagramRenderer) {
          const fig = globalThis.FormulaDiagramRenderer.createFigure(diag, "card-preview-figure timeline-diagram-figure");
          card.appendChild(fig);
        }

        const actions = document.createElement("div");
        actions.className = "timeline-card-actions";
        const detailBtn = document.createElement("button");
        detailBtn.type = "button";
        detailBtn.className = "btn btn-sm btn-accent";
        detailBtn.textContent = "詳しい要点・解説・例題を見る →";
        detailBtn.addEventListener("click", () => openDetail(entry.id));
        actions.appendChild(detailBtn);
        card.appendChild(actions);

        li.appendChild(card);
        ol.appendChild(li);
      }

      listHost.appendChild(ol);
    }

    renderTimelineItems();
    container.appendChild(panel);
  }

  globalThis.ClassicsTimeline = {
    ERA_META,
    render
  };
}

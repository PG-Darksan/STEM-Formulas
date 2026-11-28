"use strict";
{
  // 各行: [物質名, 条件, ASCII半反応式, 説明, 検索別名?]
  // 酸化還元の基本 15 + 無機化学・滴定への応用 8 + 電池・電気分解の電極反応 15 = 38式
  // 酸化剤（左辺に e^-）20式・還元剤（右辺に e^-）18式
  const sections = [
    {
      name: "酸化還元の基本",
      rows: [
        ["過マンガン酸イオン", "十分な酸性（希硫酸酸性）", "MnO4^- + 8 H^+ + 5 e^- -> Mn^2+ + 4 H2O", "赤紫色の MnO4⁻ がほぼ無色の Mn²⁺ に還元される。酸化数 +7 → +2。", "過マンガン酸カリウム KMnO4"],
        ["過マンガン酸イオン", "中性・弱塩基性", "MnO4^- + 2 H2O + 3 e^- -> MnO2 + 4 OH^-", "中性〜塩基性では黒褐色の MnO2 沈殿が生じる。酸化数 +7 → +4。", "過マンガン酸カリウム KMnO4"],
        ["二クロム酸イオン", "十分な酸性（希硫酸酸性）", "Cr2O7^2- + 14 H^+ + 6 e^- -> 2 Cr^3+ + 7 H2O", "橙赤色の Cr2O7²⁻ が緑色の Cr³⁺ に還元される。Cr 1原子あたり +6 → +3。", "二クロム酸カリウム K2Cr2O7"],
        ["過酸化水素（酸化剤）", "酸性条件", "H2O2 + 2 H^+ + 2 e^- -> 2 H2O", "通常は酸化剤としてはたらき H2O になる。O の酸化数 -1 → -2。", "オキシドール"],
        ["塩素（単体）", "水溶液中", "Cl2 + 2 e^- -> 2 Cl^-", "強い酸化力をもち塩化物イオン Cl⁻ に還元される。酸化数 0 → -1。", "ハロゲン"],
        ["ヨウ素（単体）", "水溶液中", "I2 + 2 e^- -> 2 I^-", "酸化剤としてヨウ化物イオン I⁻ になる。酸化数 0 → -1。", "ヨウ素滴定"],
        ["希硝酸", "希硝酸の酸化作用", "NO3^- + 4 H^+ + 3 e^- -> NO + 2 H2O", "銅などと反応し無色の気体 NO を生じる。N の酸化数 +5 → +2。", "HNO3 一酸化窒素"],
        ["濃硝酸", "濃硝酸の酸化作用", "NO3^- + 2 H^+ + e^- -> NO2 + H2O", "銅などと反応し赤褐色の気体 NO2 を生じる。N の酸化数 +5 → +4。", "HNO3 二酸化窒素"],
        ["熱濃硫酸", "加熱した濃硫酸", "H2SO4 + 2 H^+ + 2 e^- -> SO2 + 2 H2O", "銅や銀と加熱すると刺激臭の SO2 を発生する。S の酸化数 +6 → +4。", "濃硫酸 酸化剤"],
        ["過酸化水素（還元剤）", "KMnO4など強い酸化剤との反応", "H2O2 -> O2 + 2 H^+ + 2 e^-", "相手がより強い酸化剤のとき酸素 O2 を発生して還元剤になる。O の酸化数 -1 → 0。", "オキシドール"],
        ["シュウ酸", "酸性（酸化還元滴定の標準物質）", "H2C2O4 -> 2 CO2 + 2 H^+ + 2 e^-", "二酸化炭素 CO2 に酸化される。C の酸化数 +3 → +4。", "蓚酸 標準溶液"],
        ["硫化水素", "水溶液中", "H2S -> S + 2 H^+ + 2 e^-", "単体の硫黄 S（黄白色濁り）に酸化される。S の酸化数 -2 → 0。", "還元剤 硫黄"],
        ["二酸化硫黄（還元剤）", "通常の酸化剤との反応", "SO2 + 2 H2O -> SO4^2- + 4 H^+ + 2 e^-", "硫酸イオン SO4²⁻ に酸化される。S の酸化数 +4 → +6。", "亜硫酸ガス"],
        ["ヨウ化物イオン", "ヨウ化カリウム水溶液など", "2 I^- -> I2 + 2 e^-", "酸化されるとヨウ素 I2（褐色・デンプンで青紫色）を生じる。酸化数 -1 → 0。", "KI ヨウ素デンプン反応"],
        ["鉄(Ⅱ)イオン", "水溶液中", "Fe^2+ -> Fe^3+ + e^-", "淡緑色の Fe²⁺ が黄褐色の Fe³⁺ に酸化される。酸化数 +2 → +3。", "モール塩 硫酸鉄"]
      ]
    },
    {
      name: "無機化学・滴定への応用",
      rows: [
        ["オゾン", "酸性条件", "O3 + 2 H^+ + 2 e^- -> O2 + H2O", "酸素分子と水を生じる強い酸化剤。", "酸化剤"],
        ["オゾン", "中性・塩基性（ヨウ化カリウムデンプン紙）", "O3 + H2O + 2 e^- -> O2 + 2 OH^-", "湿らせた KI デンプン紙を青紫色に変える反応の酸化剤側。", "KIデンプン紙"],
        ["二酸化硫黄（酸化剤）", "H2Sなど強い還元剤との反応（酸性）", "SO2 + 4 H^+ + 4 e^- -> S + 2 H2O", "H2S と反応するときは SO2 が酸化剤となり単体の S が析出する。酸化数 +4 → 0。", "硫化水素との反応"],
        ["酸化マンガン(Ⅳ)", "濃塩酸との加熱（塩素の発生）", "MnO2 + 4 H^+ + 2 e^- -> Mn^2+ + 2 H2O", "実験室で濃塩酸から塩素 Cl2 を発生させるときの酸化剤。酸化数 +4 → +2。", "二酸化マンガン 塩素製法"],
        ["次亜塩素酸イオン", "酸性条件（漂白・殺菌）", "ClO^- + 2 H^+ + 2 e^- -> Cl^- + H2O", "塩素系漂白剤の主成分。Cl の酸化数 +1 → -1。", "さらし粉 漂白剤"],
        ["チオ硫酸イオン", "ヨウ素滴定（ヨードメトリー）", "2 S2O3^2- -> S4O6^2- + 2 e^-", "ヨウ素 I2 を還元して四チオン酸イオン S4O6²⁻ になる。", "Na2S2O3 チオ硫酸ナトリウム"],
        ["スズ(Ⅱ)イオン", "酸性水溶液", "Sn^2+ -> Sn^4+ + 2 e^-", "スズ(Ⅳ)イオンへ酸化される強い還元剤。酸化数 +2 → +4。", "塩化スズ"],
        ["塩化物イオン", "濃塩酸とMnO2の加熱など", "2 Cl^- -> Cl2 + 2 e^-", "強い酸化剤で酸化され塩素ガス Cl2 を発生する。酸化数 -1 → 0。", "塩酸 塩素発生"]
      ]
    },
    {
      name: "電池・電気分解の電極反応",
      rows: [
        ["ダニエル電池・正極", "銅板・硫酸銅(Ⅱ)水溶液", "Cu^2+ + 2 e^- -> Cu", "溶液中の Cu²⁺ が電子を受け取り銅板に析出する。", "銅電極 ボルタ"],
        ["鉛蓄電池・正極", "放電時（希硫酸中・PbO2極）", "PbO2 + 4 H^+ + SO4^2- + 2 e^- -> PbSO4 + 2 H2O", "酸化鉛(Ⅳ)が還元され硫酸鉛(Ⅱ)になる。充電時は逆反応。", "蓄電池 鉛電池"],
        ["燃料電池・正極", "リン酸型・固体高分子形（酸性）", "O2 + 4 H^+ + 4 e^- -> 2 H2O", "酸素が H⁺ と電子を受け取り水を生成する。", "水素燃料電池"],
        ["燃料電池・正極", "アルカリ型（KOH水溶液・塩基性）", "O2 + 2 H2O + 4 e^- -> 4 OH^-", "酸素と水から水酸化物イオンが生じる。", "アルカリ燃料電池"],
        ["水の電気分解・陰極", "酸性水溶液（希硫酸など）", "2 H^+ + 2 e^- -> H2", "陰極で水素イオンが還元され水素ガスが発生する。", "電気分解 水素"],
        ["水の電気分解・陰極", "中性・塩基性水溶液（NaOHなど）", "2 H2O + 2 e^- -> H2 + 2 OH^-", "H⁺ 濃度が小さいため水分子が還元され H2 と OH⁻ を生じる。", "食塩水 電気分解"],
        ["ダニエル電池・負極", "亜鉛板・硫酸亜鉛水溶液", "Zn -> Zn^2+ + 2 e^-", "亜鉛が電子を放出して Zn²⁺ として溶け出す。", "亜鉛電極"],
        ["鉛蓄電池・負極", "放電時（希硫酸中・Pb極）", "Pb + SO4^2- -> PbSO4 + 2 e^-", "鉛が酸化され硫酸イオンと結合して白色の PbSO4 になる。", "鉛電池"],
        ["燃料電池・負極", "リン酸型・固体高分子形（酸性）", "H2 -> 2 H^+ + 2 e^-", "水素分子が電子を放出して水素イオンになる。", "水素電極"],
        ["燃料電池・負極", "アルカリ型（KOH水溶液・塩基性）", "H2 + 2 OH^- -> 2 H2O + 2 e^-", "水素が OH⁻ と反応して水と電子を生じる。", "アルカリ燃料電池"],
        ["水の電気分解・陽極", "酸性・中性水溶液（不活性電極）", "2 H2O -> O2 + 4 H^+ + 4 e^-", "水分子が酸化されて酸素ガスと水素イオンが生じる。", "白金電極 炭素電極"],
        ["水の電気分解・陽極", "塩基性水溶液（NaOHなど・不活性電極）", "4 OH^- -> O2 + 2 H2O + 4 e^-", "水酸化物イオンが酸化されて酸素ガスと水が生じる。", "アルカリ電解"],
        ["銅の電解精錬・陽極", "粗銅板・硫酸銅(Ⅱ)酸性水溶液", "Cu -> Cu^2+ + 2 e^-", "粗銅から銅とイオン化傾向の大きい金属が溶け出し、金銀は陽極泥となる。", "粗銅 精錬"],
        ["銀の電気めっき・陽極", "銀板・硝酸銀水溶液", "Ag -> Ag^+ + e^-", "銀電極自身が酸化されて Ag⁺ として溶け出す。", "めっき 銀電極"],
        ["リチウムイオン電池・負極", "放電時（黒鉛層間リチウムの簡略式）", "Li -> Li^+ + e^-", "負極から Li⁺ と電子が放出され正極側へ移動する。充電時は逆反応。", "二次電池 リチウム"]
      ]
    }
  ];

  // 半反応式を役割（酸化剤/還元剤）付きで平坦化
  const allRows = [];
  let rowIndex = 0;
  for (const sec of sections) {
    for (const [name, condition, equation, note, alias] of sec.rows) {
      const [lhs, rhs] = equation.split("->").map((s) => s.trim());
      const lhsHasE = /(?:^|\s)(?:\d+\s+)?e\^-/.test(lhs);
      const role = lhsHasE ? "oxidizer" : "reducer";
      allRows.push({
        id: `hr-${++rowIndex}`,
        section: sec.name,
        name,
        condition,
        equation,
        lhs,
        rhs,
        role,
        roleLabel: role === "oxidizer" ? "還元される（酸化剤）" : "酸化される（還元剤）",
        note,
        alias: alias || ""
      });
    }
  }

  // 同一ページ内状態
  const viewState = {
    sectionFilter: "all",
    roleFilter: "all", // "all" | "oxidizer" | "reducer"
    search: "",
    hideAll: false,
    rowOverrides: new Map() // id -> boolean (true=表示, false=隠す)
  };

  function normalizeHrText(str) {
    let s = String(str || "").normalize("NFKC").toLowerCase();
    s = s.replace(/[\u30a1-\u30f6]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60));
    s = s.replace(/[\^−ー‐‑–—-]/g, "");
    return s;
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  // 化学種トークンを係数・元素・下付き原子数・上付き電荷に組版
  function compound(token) {
    if (token === "+") return " + ";
    if (token === "->") return " → ";
    if (/^\d+$/.test(token)) return `<span class="hr-coeff">${escapeHtml(token)}</span>`;
    if (token === "e^-") return "e<sup>−</sup>";

    const caretIdx = token.indexOf("^");
    const basePart = caretIdx >= 0 ? token.slice(0, caretIdx) : token;
    const chargePart = caretIdx >= 0 ? token.slice(caretIdx + 1) : "";

    const m = basePart.match(/^(\d+)?([A-Za-z0-9]+)$/);
    if (!m) return escapeHtml(token);
    const coeff = m[1] || "";
    const formula = m[2];
    const formattedFormula = formula.replace(/(\d+)/g, "<sub>$1</sub>");
    const formattedCharge = chargePart
      ? `<sup>${escapeHtml(chargePart.replace(/-/g, "−"))}</sup>`
      : "";
    return `${coeff ? `<span class="hr-coeff">${escapeHtml(coeff)}</span>` : ""}${formattedFormula}${formattedCharge}`;
  }

  function formatEquationHtml(equation) {
    const tokens = equation.trim().split(/\s+/);
    const out = [];
    for (let i = 0; i < tokens.length; i++) {
      const tok = tokens[i];
      if (tok === "+" || tok === "->") {
        out.push(compound(tok));
      } else if (/^\d+$/.test(tok) && i + 1 < tokens.length) {
        out.push(compound(tok) + compound(tokens[i + 1]));
        i++;
      } else {
        out.push(compound(tok));
      }
    }
    return out.join("");
  }

  function isRowShown(id) {
    if (viewState.rowOverrides.has(id)) return viewState.rowOverrides.get(id);
    return !viewState.hideAll;
  }

  function getFilteredRows() {
    const tokens = normalizeHrText(viewState.search).trim().split(/\s+/).filter(Boolean);
    return allRows.filter((row) => {
      if (viewState.sectionFilter !== "all" && row.section !== viewState.sectionFilter) return false;
      if (viewState.roleFilter !== "all" && row.role !== viewState.roleFilter) return false;
      if (tokens.length > 0) {
        const hay = normalizeHrText(`${row.name} ${row.condition} ${row.equation} ${row.note} ${row.alias} ${row.roleLabel} ${row.section}`);
        for (const t of tokens) {
          if (!hay.includes(t)) return false;
        }
      }
      return true;
    });
  }

  function render(container) {
    const filtered = getFilteredRows();
    container.innerHTML = "";

    const panel = document.createElement("div");
    panel.className = "tool-panel";

    // 冒頭の作り方ガイド
    const guide = document.createElement("details");
    guide.className = "chapter-details";
    guide.innerHTML = `
      <summary class="chapter-summary"><span>半反応式の作り方と、2つの式の合わせ方</span></summary>
      <div class="chapter-body">
        <ol class="step-list">
          <li class="step-item"><strong>変化前後の物質を書く</strong>：例）過マンガン酸イオン（酸性）は MnO<sub>4</sub><sup>−</sup> → Mn<sup>2+</sup>。</li>
          <li class="step-item"><strong>O の数を H<sub>2</sub>O で合わせる</strong>：右辺に 4H<sub>2</sub>O を加える。</li>
          <li class="step-item"><strong>H の数を H<sup>+</sup> で合わせる</strong>：左辺に 8H<sup>+</sup> を加える。</li>
          <li class="step-item"><strong>両辺の電荷を e<sup>−</sup> で合わせる</strong>：左辺 (+7) と右辺 (+2) をそろえるため左辺に 5e<sup>−</sup> を加える。<br>
            → MnO<sub>4</sub><sup>−</sup> + 8H<sup>+</sup> + 5e<sup>−</sup> → Mn<sup>2+</sup> + 4H<sub>2</sub>O</li>
          <li class="step-item"><strong>塩基性条件への調整</strong>：両辺に H<sup>+</sup> と同数の OH<sup>−</sup> を加え、H<sup>+</sup> + OH<sup>−</sup> → H<sub>2</sub>O として両辺の H<sub>2</sub>O を消去する。</li>
          <li class="step-item"><strong>2つの半反応式の合わせ方</strong>：酸化剤側（5e<sup>−</sup>）と還元剤側（例：Fe<sup>2+</sup> → Fe<sup>3+</sup> + e<sup>−</sup> の 1e<sup>−</sup>）の電子数を最小公倍数（5e<sup>−</sup>）にそろえて辺々足し合わせ、e<sup>−</sup> を消去する。</li>
        </ol>
        <p class="detail-summary" style="margin-top:8px">
          参考資料：<a href="https://www.mext.go.jp/a_menu/shotou/new-cs/1407074.htm" target="_blank" rel="noopener noreferrer">文部科学省『高等学校学習指導要領解説 理科編』 ↗</a>
        </p>
      </div>
    `;
    panel.appendChild(guide);

    // 絞り込み＆一括隠しツールバー
    const toolbar = document.createElement("div");
    toolbar.className = "tool-toolbar";

    const secSel = document.createElement("select");
    secSel.className = "select-input";
    secSel.style.maxWidth = "220px";
    secSel.setAttribute("aria-label", "学ぶ範囲");
    const secOpts = [["all", "学ぶ範囲：すべて（38式）"]].concat(
      sections.map((s) => [s.name, `${s.name}（${s.rows.length}式）`])
    );
    for (const [val, label] of secOpts) {
      const o = document.createElement("option");
      o.value = val;
      o.textContent = label;
      o.selected = viewState.sectionFilter === val;
      secSel.appendChild(o);
    }
    secSel.addEventListener("change", () => {
      viewState.sectionFilter = secSel.value;
      render(container);
    });

    const roleSel = document.createElement("select");
    roleSel.className = "select-input";
    roleSel.style.maxWidth = "220px";
    roleSel.setAttribute("aria-label", "電子の授受");
    for (const [val, label] of [
      ["all", "電子の授受：両方（38）"],
      ["oxidizer", "還元される・酸化剤（20）"],
      ["reducer", "酸化される・還元剤（18）"]
    ]) {
      const o = document.createElement("option");
      o.value = val;
      o.textContent = label;
      o.selected = viewState.roleFilter === val;
      roleSel.appendChild(o);
    }
    roleSel.addEventListener("change", () => {
      viewState.roleFilter = roleSel.value;
      render(container);
    });

    const searchInput = document.createElement("input");
    searchInput.type = "search";
    searchInput.id = "hr-search-input";
    searchInput.className = "text-input";
    searchInput.style.flex = "1 1 200px";
    searchInput.placeholder = "物質名・化学式・条件で検索（例：MnO4、酸性、電池）";
    searchInput.value = viewState.search;
    searchInput.addEventListener("input", () => {
      viewState.search = searchInput.value;
      render(container);
      const inp = document.getElementById("hr-search-input");
      if (inp) {
        inp.focus();
        inp.setSelectionRange(inp.value.length, inp.value.length);
      }
    });

    const hideToggle = document.createElement("button");
    hideToggle.type = "button";
    hideToggle.id = "hr-hide-all-btn";
    hideToggle.className = "btn btn-toggle";
    hideToggle.textContent = "式を隠して練習";
    hideToggle.setAttribute("aria-pressed", String(viewState.hideAll));
    hideToggle.addEventListener("click", () => {
      viewState.hideAll = !viewState.hideAll;
      viewState.rowOverrides.clear();
      render(container);
    });

    const countEl = document.createElement("span");
    countEl.className = "stat-chip";
    countEl.setAttribute("role", "status");
    countEl.innerHTML = `<strong>${filtered.length}</strong> / ${allRows.length} 式`;

    toolbar.append(secSel, roleSel, searchInput, hideToggle, countEl);
    panel.appendChild(toolbar);

    if (filtered.length === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      const p = document.createElement("p");
      p.style.margin = "0";
      p.textContent = "条件に一致する半反応式がありません。";
      const resetBtn = document.createElement("button");
      resetBtn.type = "button";
      resetBtn.className = "btn btn-accent";
      resetBtn.textContent = "絞り込みを解除";
      resetBtn.addEventListener("click", () => {
        viewState.sectionFilter = "all";
        viewState.roleFilter = "all";
        viewState.search = "";
        render(container);
      });
      empty.append(p, resetBtn);
      panel.appendChild(empty);
      container.appendChild(panel);
      return;
    }

    const list = document.createElement("div");
    list.className = "hr-list";

    for (const row of filtered) {
      const shown = isRowShown(row.id);
      const card = document.createElement("article");
      card.className = "hr-row";
      card.dataset.hrId = row.id;

      const top = document.createElement("div");
      top.className = "hr-row-top";

      const titleWrap = document.createElement("div");
      titleWrap.innerHTML = `
        <strong>${escapeHtml(row.name)}</strong>
        <span class="badge" style="margin-left:6px">${escapeHtml(row.condition)}</span>
        <span class="badge badge-chemistry" style="margin-left:4px">${escapeHtml(row.roleLabel)}</span>
        <span class="badge" style="margin-left:4px">${escapeHtml(row.section)}</span>
      `;

      const rowToggle = document.createElement("button");
      rowToggle.type = "button";
      rowToggle.className = "btn btn-sm btn-ghost";
      rowToggle.textContent = shown ? "式を隠す" : "式を見る";
      rowToggle.setAttribute("aria-expanded", String(shown));
      rowToggle.addEventListener("click", () => {
        viewState.rowOverrides.set(row.id, !shown);
        render(container);
      });

      top.append(titleWrap, rowToggle);
      card.appendChild(top);

      if (shown) {
        const eq = document.createElement("div");
        eq.className = "hr-equation";
        eq.innerHTML = formatEquationHtml(row.equation);
        const note = document.createElement("p");
        note.className = "card-summary";
        note.textContent = row.note;
        card.append(eq, note);
      } else {
        const ph = document.createElement("div");
        ph.className = "hr-hidden-placeholder";
        ph.textContent = "式は隠されています。頭の中で組み立ててから「式を見る」で確認しましょう。";
        card.appendChild(ph);
      }

      list.appendChild(card);
    }

    panel.appendChild(list);
    container.appendChild(panel);
  }

  function focusSearch() {
    const inp = document.getElementById("hr-search-input");
    if (inp) {
      inp.focus();
      inp.select();
    }
  }

  globalThis.HalfReactions = {
    sections,
    allRows,
    compound,
    formatEquationHtml,
    render,
    focusSearch
  };
}

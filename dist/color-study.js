"use strict";
{
  const GROUP_LABELS = {
    precipitate: "沈殿",
    solution: "水溶液",
    complex: "錯イオン",
    solid: "固体・結晶"
  };

  const PALETTE = {
    "無色": null,
    "白色": "#f4f6fb",
    "淡黄色": "#f7ec99",
    "黄色": "#f4d03f",
    "黄褐色": "#c9922c",
    "黄緑色": "#9ad94b",
    "緑色": "#41a862",
    "淡緑色": "#9de0ad",
    "緑白色": "#c9e5d1",
    "灰緑色": "#6e8f7b",
    "青白色": "#9cd3f5",
    "青色": "#3b82f6",
    "深青色": "#1d3a8a",
    "赤褐色": "#a8442a",
    "褐色": "#7c4a2d",
    "赤色": "#d93b3b",
    "血赤色": "#991b1b",
    "橙赤色": "#e86426",
    "赤紫色": "#9b2c8b",
    "淡桃色": "#f5b8c8",
    "黒紫色": "#3b1d47",
    "黒色": "#23262f"
  };

  // [安定ID, 物質名, 表示用化学式, 観察条件, 色名, 比較・解説]
  // 沈殿28 + 水溶液9 + 錯イオン7 + 固体・結晶9 = 53枚
  const records = {
    precipitate: [
      ["ppt-agcl", "塩化銀", "AgCl", "水溶液中で Ag⁺ と Cl⁻ を混ぜた直後の沈殿", "白色", "AgCl（白）→ AgBr（淡黄）→ AgI（黄）と原子番号が増えるほど色が濃くなる。アンモニア水に溶ける。"],
      ["ppt-agbr", "臭化銀", "AgBr", "水溶液中で Ag⁺ と Br⁻ を混ぜた沈殿", "淡黄色", "感光性が強く写真フィルムに利用される。濃アンモニア水やチオ硫酸ナトリウム水溶液に溶ける。"],
      ["ppt-agi", "ヨウ化銀", "AgI", "水溶液中で Ag⁺ と I⁻ を混ぜた沈殿", "黄色", "ハロゲン化銀の中で最も水に溶けにくく、アンモニア水にも溶けない。"],
      ["ppt-ag2o", "酸化銀(Ⅰ)", "Ag₂O", "Ag⁺ 水溶液に NaOH 水溶液または少量アンモニア水を加えた沈殿", "褐色", "AgOH は不安定なため直ちに脱水して褐色の Ag₂O になる。過剰のアンモニア水で無色の錯イオンとなる。"],
      ["ppt-pbcl2", "塩化鉛(Ⅱ)", "PbCl₂", "冷たい水溶液中で Pb²⁺ と Cl⁻ を混ぜた沈殿", "白色", "冷水には難溶だが熱水にはよく溶ける点で AgCl と区別できる。"],
      ["ppt-pbi2", "ヨウ化鉛(Ⅱ)", "PbI₂", "水溶液中で Pb²⁺ と I⁻ を混ぜた沈殿", "黄色", "熱水に溶かしてゆっくり冷やすと金色に輝く板状結晶が析出する。"],
      ["ppt-pbso4", "硫酸鉛(Ⅱ)", "PbSO₄", "水溶液中で Pb²⁺ と SO₄²⁻ を混ぜた沈殿", "白色", "鉛蓄電池の放電時に正極・負極の両極板表面に生成する白色沈殿。"],
      ["ppt-pbcro4", "クロム酸鉛(Ⅱ)", "PbCrO₄", "Pb²⁺ 水溶液に K₂CrO₄ 水溶液を加えた沈殿", "黄色", "BaCrO₄ と同じく黄色沈殿。絵具の顔料（黄鉛）として知られる。"],
      ["ppt-baso4", "硫酸バリウム", "BaSO₄", "Ba²⁺ 水溶液に SO₄²⁻ を加えた沈殿", "白色", "水だけでなく希塩酸・希硝酸にも溶けない。胃のX線造影剤として用いられる。"],
      ["ppt-bacro4", "クロム酸バリウム", "BaCrO₄", "Ba²⁺ 水溶液に CrO₄²⁻ を加えた沈殿（中性〜酢酸酸性）", "黄色", "希塩酸には溶けるが酢酸には溶けにくい。Ca²⁺ は沈殿しにくいので分離に使える。"],
      ["ppt-baco3", "炭酸バリウム", "BaCO₃", "Ba²⁺ 水溶液に CO₃²⁻ を加えた沈殿", "白色", "BaSO₄ と異なり、希塩酸や希硝酸を加えると CO₂ を発生して溶ける。"],
      ["ppt-caco3", "炭酸カルシウム", "CaCO₃", "石灰水に CO₂ を通じたときの沈殿", "白色", "さらに CO₂ を過剰に通じると炭酸水素カルシウム Ca(HCO₃)₂ となって再び無色透明に溶ける。"],
      ["ppt-caso4", "硫酸カルシウム", "CaSO₄", "高濃度の Ca²⁺ と SO₄²⁻ を混ぜた沈殿", "白色", "BaSO₄ よりやや水に溶けやすいため、希薄溶液では沈殿しないことがある。"],
      ["ppt-cus", "硫化銅(Ⅱ)", "CuS", "酸性・塩基性を問わず Cu²⁺ 水溶液に H₂S を通じた沈殿", "黒色", "イオン化傾向が小さい金属の硫化物は酸性条件でも黒色沈殿を生じる。"],
      ["ppt-ag2s", "硫化銀", "Ag₂S", "酸性・塩基性を問わず Ag⁺ 水溶液に H₂S を通じた沈殿", "黒色", "銀製品が温泉などの硫化水素で黒ずむ原因となる物質。"],
      ["ppt-pbs", "硫化鉛(Ⅱ)", "PbS", "酸性・塩基性を問わず Pb²⁺ 水溶液に H₂S を通じた沈殿", "黒色", "酢酸鉛紙に H₂S を当てると PbS が生じて黒変するため H₂S の検出に使う。"],
      ["ppt-hgs", "硫化水銀(Ⅱ)", "HgS", "Hg²⁺ 水溶液に H₂S を通じた沈殿", "黒色", "沈殿は黒色だが、天然の結晶（辰砂）は赤色（朱色）を示す。"],
      ["ppt-fes", "硫化鉄(Ⅱ)", "FeS", "中性〜塩基性の Fe²⁺ 水溶液に H₂S を通じた沈殿", "黒色", "酸性条件では溶けるため沈殿しない。希酸を加えると H₂S を発生して溶ける。"],
      ["ppt-zns", "硫化亜鉛", "ZnS", "中性〜塩基性の Zn²⁺ 水溶液に H₂S を通じた沈殿", "白色", "硫化物の多くは黒色だが、ZnS は白色・CdS は黄色・MnS は淡桃色と例外的に覚えやすい。"],
      ["ppt-mns", "硫化マンガン(Ⅱ)", "MnS", "塩基性の Mn²⁺ 水溶液に H₂S を通じた沈殿", "淡桃色", "Mn²⁺ の硫化物沈殿は淡い桃色（肉色）で、酸性では沈殿しない。"],
      ["ppt-cds", "硫化カドミウム", "CdS", "酸性条件でも Cd²⁺ 水溶液に H₂S を通じた沈殿", "黄色", "酸性で沈殿する硫化物の中で代表的な黄色沈殿（カドミウムイエロー）。"],
      ["ppt-cuoh2", "水酸化銅(Ⅱ)", "Cu(OH)₂", "Cu²⁺ 水溶液に NaOH 水溶液または少量アンモニア水を加えた沈殿", "青白色", "加熱すると脱水して黒色の CuO になる。過剰のアンモニア水で深青色の錯イオンに溶ける。"],
      ["ppt-feoh2", "水酸化鉄(Ⅱ)", "Fe(OH)₂", "空気を断った Fe²⁺ 水溶液に NaOH 水溶液を加えた沈殿", "緑白色", "空気中で直ちに酸化され、赤褐色の Fe(OH)₃ へと色が変化する。"],
      ["ppt-feoh3", "水酸化鉄(Ⅲ)", "Fe(OH)₃", "Fe³⁺ 水溶液に NaOH 水溶液またはアンモニア水を加えた沈殿", "赤褐色", "過剰の NaOH にも過剰のアンモニア水にも溶けない。"],
      ["ppt-aloh3", "水酸化アルミニウム", "Al(OH)₃", "Al³⁺ 水溶液に少量 NaOH またはアンモニア水を加えたゲル状沈殿", "白色", "両性水酸化物であり、過剰の NaOH 水溶液には溶けるが過剰のアンモニア水には溶けない。"],
      ["ppt-znoh2", "水酸化亜鉛", "Zn(OH)₂", "Zn²⁺ 水溶液に少量 NaOH または少量アンモニア水を加えた沈殿", "白色", "過剰の NaOH 水溶液にも過剰のアンモニア水にも錯イオンをつくって溶ける。"],
      ["ppt-croh3", "水酸化クロム(Ⅲ)", "Cr(OH)₃", "Cr³⁺ 水溶液に少量 NaOH またはアンモニア水を加えた沈殿", "灰緑色", "両性水酸化物で過剰の NaOH に濃緑色溶液として溶ける。"],
      ["ppt-mgoh2", "水酸化マグネシウム", "Mg(OH)₂", "Mg²⁺ 水溶液に NaOH 水溶液を加えた沈殿", "白色", "両性ではないため過剰の NaOH には溶けないが、塩化アンモニウム水溶液には溶ける。"]
    ],
    solution: [
      ["sol-cu2", "銅(Ⅱ)イオン", "Cu²⁺(aq)", "硫酸銅(Ⅱ)などを水に溶かした希薄水溶液", "青色", "水和イオン [Cu(H₂O)₆]²⁺ の色。アンモニア水過剰でさらに濃い深青色になる。"],
      ["sol-fe2", "鉄(Ⅱ)イオン", "Fe²⁺(aq)", "硫酸鉄(Ⅱ)などを水に溶かした水溶液", "淡緑色", "空気中で徐々に酸化されて黄褐色の Fe³⁺ に変わりやすい。"],
      ["sol-fe3", "鉄(Ⅲ)イオン", "Fe³⁺(aq)", "塩化鉄(Ⅲ)などを水に溶かした水溶液", "黄褐色", "KSCN 水溶液を加えると血赤色に変わり、Fe²⁺ と明確に区別できる。"],
      ["sol-mno4", "過マンガン酸イオン", "MnO₄⁻(aq)", "過マンガン酸カリウム水溶液", "赤紫色", "非常に濃い赤紫色。酸性条件で還元されるとほぼ無色の Mn²⁺ になり、滴定の終点がわかる。"],
      ["sol-cro4", "クロム酸イオン", "CrO₄²⁻(aq)", "中性〜塩基性のクロム酸カリウム水溶液", "黄色", "酸を加えると平衡が移動し、橙赤色の二クロム酸イオン Cr₂O₇²⁻ に変わる。"],
      ["sol-cr2o7", "二クロム酸イオン", "Cr₂O₇²⁻(aq)", "酸性の二クロム酸カリウム水溶液", "橙赤色", "酸化剤として還元されると緑色の Cr³⁺ 水溶液へ変化する。"],
      ["sol-ni2", "ニッケル(Ⅱ)イオン", "Ni²⁺(aq)", "硫酸ニッケル(Ⅱ)などを水に溶かした水溶液", "緑色", "Fe²⁺ の淡緑色よりも鮮やかな緑色を示す遷移金属イオンの水溶液。"],
      ["sol-co2", "コバルト(Ⅱ)イオン", "Co²⁺(aq)", "塩化コバルト(Ⅱ)の希薄水溶液", "淡桃色", "塩化コバルト紙は乾燥時（青色）から水を吸うと淡桃色へ変化する。"],
      ["sol-zn2", "亜鉛イオン（典型金属・d¹⁰イオン）", "Zn²⁺(aq)", "硫酸亜鉛などを水に溶かした水溶液", "無色", "Zn²⁺・Al³⁺・Ca²⁺・Ag⁺ などの水溶液は無色透明。遷移元素でも d 軌道が満たされた Zn²⁺ は無色。"]
    ],
    complex: [
      ["cpx-cu-nh3", "テトラアンミン銅(Ⅱ)イオン", "[Cu(NH₃)₄]²⁺", "Cu²⁺ 水溶液に過剰のアンモニア水を加えた溶液", "深青色", "最初に生じた青白色の Cu(OH)₂ 沈殿が溶けて、鮮やかな深青色（濃い青色）の溶液になる。"],
      ["cpx-fe-scn", "チオシアナト鉄(Ⅲ)錯イオン", "[Fe(SCN)(H₂O)₅]²⁺", "Fe³⁺ 水溶液に KSCN 水溶液を加えた溶液", "血赤色", "Fe³⁺ の極めて高感度な検出反応。Fe²⁺ では呈色しない。"],
      ["cpx-ag-nh3", "ジアンミン銀(Ⅰ)イオン", "[Ag(NH₃)₂]⁺", "Ag₂O または AgCl 沈殿に過剰のアンモニア水を加えた溶液", "無色", "直線形（配位数2）の錯イオン。アンモニア性硝酸銀水溶液として銀鏡反応に用いる。"],
      ["cpx-zn-nh3", "テトラアンミン亜鉛(Ⅱ)イオン", "[Zn(NH₃)₄]²⁺", "Zn(OH)₂ 沈殿に過剰のアンモニア水を加えた溶液", "無色", "正四面体形（配位数4）の錯イオン。Al(OH)₃ はアンモニア水過剰で溶けないので分離に使う。"],
      ["cpx-al-oh", "テトラヒドロキシドアルミン酸イオン", "[Al(OH)₄]⁻", "Al(OH)₃ 沈殿に過剰の NaOH 水溶液を加えた溶液", "無色", "両性金属アルミニウムの代表錯イオン。Fe(OH)₃ 沈殿と分離するバイヤー法にも関わる。"],
      ["cpx-cucl4", "テトラクロリド銅(Ⅱ)酸イオン", "[CuCl₄]²⁻", "Cu²⁺ 水溶液に濃塩酸を多量に加えた溶液", "黄緑色", "配位子が H₂O から Cl⁻ に置き換わると青色から黄緑色へ色が変化する。"],
      ["cpx-fecn6-3", "ヘキサシアニド鉄(Ⅲ)酸イオン", "[Fe(CN)₆]³⁻", "ヘキサシアニド鉄(Ⅲ)酸カリウムの希薄水溶液", "黄色", "Fe²⁺ を加えると濃青色沈殿（ターンブル青／プルシアンブルー）を生じる。"]
    ],
    solid: [
      ["sol-zno-rt", "酸化亜鉛（室温）", "ZnO", "室温における酸化亜鉛の粉末", "白色", "室温では白色（亜鉛華）。加熱すると結晶格子の酸素欠陥により黄色に変わる。"],
      ["sol-zno-hot", "酸化亜鉛（加熱時）", "ZnO", "強く加熱した状態の酸化亜鉛", "黄色", "冷やすと再び室温の白色へ戻る（可逆的なサーモクロミズム）。"],
      ["sol-cuso4-anh", "無水硫酸銅(Ⅱ)", "CuSO₄", "結晶水を完全に取り除いた無水物の粉末", "白色", "少量の水に触れると青色の五水和物へ変わるため、水の検出試薬として使われる。"],
      ["sol-cuso4-5h2o", "硫酸銅(Ⅱ)五水和物", "CuSO₄・5H₂O", "室温で結晶水を含む硫酸銅(Ⅱ)の結晶", "青色", "4分子の H₂O が Cu²⁺ に配位し、1分子が SO₄²⁻ 側と水素結合している。"],
      ["sol-fe2o3", "酸化鉄(Ⅲ)", "Fe₂O₃", "赤鉄鉱や赤さびの主成分となる固体", "赤褐色", "Fe(OH)₃ を強熱しても得られる。顔料（ベンガラ）として使われる。"],
      ["sol-fe3o4", "四酸化三鉄", "Fe₃O₄", "磁鉄鉱や黒さびとなる鉄の酸化物", "黒色", "Fe²⁺ と Fe³⁺ を 1:2 の比で含み、強い磁性を示す。"],
      ["sol-cuo", "酸化銅(Ⅱ)", "CuO", "銅を空気中で十分に加熱した固体", "黒色", "Cu(OH)₂ を加熱して脱水したときにも黒色の CuO が得られる。"],
      ["sol-cu2o", "酸化銅(Ⅰ)", "Cu₂O", "フェーリング液の還元反応などで生じる固体", "赤色", "CuO（黒色）と混同しやすい。アルデヒドなどの還元性糖の検出で赤色沈殿として現れる。"],
      ["sol-i2", "ヨウ素（単体結晶）", "I₂", "室温におけるヨウ素の分子結晶", "黒紫色", "金属光沢のある黒紫色の固体で、加熱すると昇華して紫色の気体になる。"]
    ]
  };

  // 全カードを平坦化（収録順）
  const allCards = [];
  for (const [group, rows] of Object.entries(records)) {
    for (const [id, name, formula, condition, colorName, note] of rows) {
      allCards.push({
        id,
        group,
        groupLabel: GROUP_LABELS[group],
        name,
        formula,
        condition,
        colorName,
        swatchHex: Object.prototype.hasOwnProperty.call(PALETTE, colorName) ? PALETTE[colorName] : "#8892b0",
        note
      });
    }
  }

  // 同一ページ内の画面状態（リロードで初期化）
  const viewState = {
    mode: "card", // "card" | "list"
    groupFilter: "all",
    statusFilter: "all", // "all" | "unseen" | "again" | "known"
    search: "",
    order: allCards.map((c) => c.id),
    currentCardId: allCards[0].id,
    revealed: false
  };

  const SUB_SUP_MAP = {
    "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4", "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9",
    "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9",
    "⁺": "+", "⁻": "-"
  };

  function normalizeColorQuery(str) {
    let s = String(str || "").normalize("NFKC");
    s = s.replace(/[₀₁₂₃₄₅₆₇₈₉⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]/g, (ch) => SUB_SUP_MAP[ch] || ch);
    s = s.toLowerCase();
    // カタカナ→ひらがな
    s = s.replace(/[\u30a1-\u30f6]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60));
    // 空白・中点・キャレット・マイナス記号の揺れを吸収
    s = s.replace(/[\s・･·^−ー‐‑–—-]+/g, "");
    return s;
  }

  const cardById = new Map(allCards.map((c) => [c.id, c]));

  function getFilteredCards(recallMap) {
    const q = normalizeColorQuery(viewState.search);
    const out = [];
    for (const id of viewState.order) {
      const card = cardById.get(id);
      if (!card) continue;
      if (viewState.groupFilter !== "all" && card.group !== viewState.groupFilter) continue;
      const st = recallMap[card.id] || "unseen";
      if (viewState.statusFilter !== "all" && st !== viewState.statusFilter) continue;
      if (q) {
        const hay = normalizeColorQuery(
          `${card.name} ${card.formula} ${card.groupLabel} ${card.condition} ${card.colorName} ${card.note}`
        );
        if (!hay.includes(q)) continue;
      }
      out.push(card);
    }
    return out;
  }

  function render(container, callbacks) {
    const VS = globalThis.VisibilitySettings;
    const recallMap = VS.readColorRecall();
    const filtered = getFilteredCards(recallMap);

    // 全体の覚えた・要復習は全53枚を母数
    let totalKnown = 0;
    let totalAgain = 0;
    for (const c of allCards) {
      if (recallMap[c.id] === "known") totalKnown++;
      else if (recallMap[c.id] === "again") totalAgain++;
    }

    // 選択中カードが対象外なら先頭に合わせる
    if (filtered.length > 0 && !filtered.some((c) => c.id === viewState.currentCardId)) {
      viewState.currentCardId = filtered[0].id;
      viewState.revealed = false;
    }

    container.innerHTML = "";
    const panel = document.createElement("div");
    panel.className = "tool-panel";

    // 上部ツールバー
    const toolbar = document.createElement("div");
    toolbar.className = "tool-toolbar";

    const modeSeg = document.createElement("div");
    modeSeg.className = "segmented";
    modeSeg.setAttribute("role", "group");
    modeSeg.setAttribute("aria-label", "表示切替");

    const cardModeBtn = document.createElement("button");
    cardModeBtn.type = "button";
    cardModeBtn.className = "seg-btn";
    cardModeBtn.textContent = "暗記カード";
    cardModeBtn.setAttribute("aria-pressed", String(viewState.mode === "card"));
    cardModeBtn.addEventListener("click", () => {
      viewState.mode = "card";
      render(container, callbacks);
    });

    const listModeBtn = document.createElement("button");
    listModeBtn.type = "button";
    listModeBtn.className = "seg-btn";
    listModeBtn.textContent = "色一覧";
    listModeBtn.setAttribute("aria-pressed", String(viewState.mode === "list"));
    listModeBtn.addEventListener("click", () => {
      viewState.mode = "list";
      render(container, callbacks);
    });
    modeSeg.append(cardModeBtn, listModeBtn);

    const stats = document.createElement("div");
    stats.className = "color-stats";
    stats.setAttribute("role", "status");
    stats.innerHTML = `
      <span class="stat-chip">対象 <strong>${filtered.length}</strong> / ${allCards.length}枚</span>
      <span class="stat-chip">覚えた <strong>${totalKnown}</strong> / ${allCards.length}</span>
      <span class="stat-chip">要復習 <strong>${totalAgain}</strong> / ${allCards.length}</span>
    `;

    toolbar.append(modeSeg, stats);
    panel.appendChild(toolbar);

    // フィルターバー
    const filterRow = document.createElement("div");
    filterRow.className = "tool-toolbar";

    const grpSel = document.createElement("select");
    grpSel.className = "select-input";
    grpSel.style.maxWidth = "180px";
    grpSel.setAttribute("aria-label", "分類で絞り込み");
    const grpOpts = [
      ["all", `すべての分類（${allCards.length}）`],
      ["precipitate", `沈殿（${records.precipitate.length}）`],
      ["solution", `水溶液（${records.solution.length}）`],
      ["complex", `錯イオン（${records.complex.length}）`],
      ["solid", `固体・結晶（${records.solid.length}）`]
    ];
    for (const [val, label] of grpOpts) {
      const o = document.createElement("option");
      o.value = val;
      o.textContent = label;
      o.selected = viewState.groupFilter === val;
      grpSel.appendChild(o);
    }
    grpSel.addEventListener("change", () => {
      viewState.groupFilter = grpSel.value;
      viewState.revealed = false;
      render(container, callbacks);
    });

    const stSel = document.createElement("select");
    stSel.className = "select-input";
    stSel.style.maxWidth = "170px";
    stSel.setAttribute("aria-label", "学習記録で絞り込み");
    for (const [val, label] of [
      ["all", "すべての記録"],
      ["unseen", "未学習"],
      ["again", "要復習"],
      ["known", "覚えた"]
    ]) {
      const o = document.createElement("option");
      o.value = val;
      o.textContent = label;
      o.selected = viewState.statusFilter === val;
      stSel.appendChild(o);
    }
    stSel.addEventListener("change", () => {
      viewState.statusFilter = stSel.value;
      viewState.revealed = false;
      render(container, callbacks);
    });

    const searchInput = document.createElement("input");
    searchInput.type = "search";
    searchInput.id = "color-search-input";
    searchInput.className = "text-input";
    searchInput.style.flex = "1 1 220px";
    searchInput.placeholder = "物質名・化学式・条件・色で検索（例：AgCl、青、加熱）";
    searchInput.value = viewState.search;
    searchInput.addEventListener("input", () => {
      viewState.search = searchInput.value;
      if (viewState.mode === "list") {
        render(container, callbacks);
        const inp = document.getElementById("color-search-input");
        if (inp) {
          inp.focus();
          inp.setSelectionRange(inp.value.length, inp.value.length);
        }
      } else {
        render(container, callbacks);
        const inp = document.getElementById("color-search-input");
        if (inp) {
          inp.focus();
          inp.setSelectionRange(inp.value.length, inp.value.length);
        }
      }
    });

    filterRow.append(grpSel, stSel, searchInput);
    panel.appendChild(filterRow);

    if (VS.isStorageRestricted()) {
      const warn = document.createElement("div");
      warn.className = "storage-banner";
      warn.textContent = "ブラウザーの保存制限により、色の学習記録はこの画面を開いている間のみ保持されます。";
      panel.appendChild(warn);
    }

    if (filtered.length === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      const p = document.createElement("p");
      p.style.margin = "0";
      p.textContent = "条件に一致するカードがありません。";
      const resetBtn = document.createElement("button");
      resetBtn.type = "button";
      resetBtn.className = "btn btn-accent";
      resetBtn.textContent = "すべてのカードを表示";
      resetBtn.addEventListener("click", () => {
        viewState.groupFilter = "all";
        viewState.statusFilter = "all";
        viewState.search = "";
        viewState.revealed = false;
        render(container, callbacks);
      });
      empty.append(p, resetBtn);
      panel.appendChild(empty);
      container.appendChild(panel);
      notifyStudyActivityChange();
      return;
    }

    if (viewState.mode === "card") {
      const idx = Math.max(0, filtered.findIndex((c) => c.id === viewState.currentCardId));
      const card = filtered[idx];
      const cardStatus = recallMap[card.id] || "unseen";

      const fc = document.createElement("article");
      fc.className = "flashcard";

      const topMeta = document.createElement("div");
      topMeta.className = "card-top";
      const badges = document.createElement("div");
      badges.className = "card-badges";
      const b1 = document.createElement("span");
      b1.className = "badge badge-chemistry";
      b1.textContent = card.groupLabel;
      const b2 = document.createElement("span");
      b2.className = "badge";
      b2.textContent = `${idx + 1} / ${filtered.length}`;
      const b3 = document.createElement("span");
      b3.className = "badge";
      b3.textContent = cardStatus === "known" ? "覚えた" : cardStatus === "again" ? "要復習" : "未学習";
      badges.append(b1, b2, b3);
      topMeta.appendChild(badges);
      fc.appendChild(topMeta);

      const fEl = document.createElement("div");
      fEl.className = "flashcard-formula";
      fEl.textContent = card.formula;
      const nEl = document.createElement("h2");
      nEl.className = "flashcard-name";
      nEl.textContent = card.name;
      const cEl = document.createElement("p");
      cEl.className = "flashcard-cond";
      cEl.textContent = `観察条件：${card.condition}`;
      fc.append(fEl, nEl, cEl);

      // 操作ボタンはカードの内容に関係なく画面下の同じ位置に固定（答えを見る → 要復習／覚えた が同じ場所に出る）
      const bar = document.createElement("div");
      bar.className = "study-action-bar";
      const barMain = [];

      if (!viewState.revealed) {
        const revealBtn = document.createElement("button");
        revealBtn.type = "button";
        revealBtn.className = "btn btn-accent study-action-main";
        revealBtn.id = "color-reveal-btn";
        revealBtn.textContent = "答えを見る";
        revealBtn.addEventListener("click", () => {
          viewState.revealed = true;
          render(container, callbacks);
        });
        barMain.push(revealBtn);
      } else {
        const ans = document.createElement("div");
        ans.className = "color-answer-box";

        const swRow = document.createElement("div");
        swRow.className = "color-swatch-row";
        const sw = document.createElement("span");
        sw.className = "color-swatch" + (card.swatchHex === null ? " is-colorless" : "");
        if (card.swatchHex !== null) {
          sw.style.backgroundColor = card.swatchHex;
        }
        sw.setAttribute("aria-hidden", "true");

        const colorText = document.createElement("div");
        const colorNameEl = document.createElement("div");
        colorNameEl.style.fontSize = "18px";
        colorNameEl.style.fontWeight = "700";
        colorNameEl.textContent = card.colorName;
        const noteEl = document.createElement("p");
        noteEl.className = "detail-summary";
        noteEl.style.marginTop = "4px";
        noteEl.textContent = card.note;
        colorText.append(colorNameEl, noteEl);
        swRow.append(sw, colorText);
        ans.appendChild(swRow);

        function rateCard(newStatus) {
          const updatedMap = VS.setColorRecall(card.id, newStatus);
          const nextList = getFilteredCards(updatedMap);
          if (nextList.length > 0) {
            const curPos = nextList.findIndex((c) => c.id === card.id);
            if (curPos >= 0) {
              viewState.currentCardId = nextList[(curPos + 1) % nextList.length].id;
            } else {
              viewState.currentCardId = nextList[Math.min(idx, nextList.length - 1)].id;
            }
          }
          viewState.revealed = false;
          render(container, callbacks);
          scrollCardIntoViewIfAbove(container);
        }

        const againBtn = document.createElement("button");
        againBtn.type = "button";
        againBtn.className = "btn study-action-main";
        againBtn.id = "color-rate-again";
        againBtn.textContent = "要復習にする";
        againBtn.addEventListener("click", () => rateCard("again"));

        const knownBtn = document.createElement("button");
        knownBtn.type = "button";
        knownBtn.className = "btn btn-accent study-action-main";
        knownBtn.id = "color-rate-known";
        knownBtn.textContent = "覚えた";
        knownBtn.addEventListener("click", () => rateCard("known"));

        barMain.push(againBtn, knownBtn);
        fc.appendChild(ans);
      }

      const navRow = document.createElement("div");
      navRow.className = "practice-footer";

      const goToOffset = (delta) => {
        if (filtered.length <= 1) return;
        viewState.currentCardId = filtered[(idx + delta + filtered.length) % filtered.length].id;
        viewState.revealed = false;
        render(container, callbacks);
        scrollCardIntoViewIfAbove(container);
      };

      const prevBtn = document.createElement("button");
      prevBtn.type = "button";
      prevBtn.className = "btn study-action-side";
      prevBtn.id = "color-prev-btn";
      prevBtn.textContent = "← 前";
      prevBtn.setAttribute("aria-label", "前のカード");
      prevBtn.disabled = filtered.length <= 1;
      prevBtn.addEventListener("click", () => goToOffset(-1));

      const shufBtn = document.createElement("button");
      shufBtn.type = "button";
      shufBtn.className = "btn btn-sm btn-ghost";
      shufBtn.textContent = "順番をシャッフル";
      shufBtn.disabled = filtered.length <= 1;
      shufBtn.addEventListener("click", () => {
        // 全カード順をシャッフルしてから条件を適用し、別候補があれば直前と異なるカードを選ぶ
        const arr = viewState.order.slice();
        for (let i = arr.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          const tmp = arr[i];
          arr[i] = arr[j];
          arr[j] = tmp;
        }
        viewState.order = arr;
        const nextFiltered = getFilteredCards(VS.readColorRecall());
        if (nextFiltered.length > 1 && nextFiltered[0].id === card.id) {
          viewState.currentCardId = nextFiltered[1].id;
        } else if (nextFiltered.length > 0) {
          viewState.currentCardId = nextFiltered[0].id;
        }
        viewState.revealed = false;
        render(container, callbacks);
      });

      const nextBtn = document.createElement("button");
      nextBtn.type = "button";
      nextBtn.className = "btn study-action-side";
      nextBtn.id = "color-next-btn";
      nextBtn.textContent = "次 →";
      nextBtn.setAttribute("aria-label", "次のカード");
      nextBtn.disabled = filtered.length <= 1;
      nextBtn.addEventListener("click", () => goToOffset(1));

      navRow.classList.add("is-centered");
      navRow.append(shufBtn);
      fc.appendChild(navRow);

      const mainGroup = document.createElement("div");
      mainGroup.className = "study-action-group";
      mainGroup.append(...barMain);
      bar.append(prevBtn, mainGroup, nextBtn);
      fc.appendChild(bar);

      // カードを左右にスワイプして前後のカードへ（縦スクロールとは区別する）
      let swipeStart = null;
      fc.addEventListener("touchstart", (e) => {
        if (e.touches.length !== 1 || e.target.closest(".study-action-bar")) {
          swipeStart = null;
          return;
        }
        swipeStart = { x: e.touches[0].clientX, y: e.touches[0].clientY, time: Date.now() };
      }, { passive: true });
      fc.addEventListener("touchend", (e) => {
        if (!swipeStart || !e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - swipeStart.x;
        const dy = e.changedTouches[0].clientY - swipeStart.y;
        const dt = Date.now() - swipeStart.time;
        swipeStart = null;
        if (dt > 800 || Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.6) return;
        goToOffset(dx < 0 ? 1 : -1);
      }, { passive: true });

      panel.appendChild(fc);
    } else {
      // 色一覧モード
      const grid = document.createElement("div");
      grid.className = "color-list-grid";
      for (const card of filtered) {
        const item = document.createElement("article");
        item.className = "color-list-card";

        const st = recallMap[card.id];
        const head = document.createElement("div");
        head.className = "card-top";
        const b = document.createElement("div");
        b.className = "card-badges";
        b.innerHTML = `<span class="badge badge-chemistry">${card.groupLabel}</span>` +
          (st ? `<span class="badge">${st === "known" ? "覚えた" : "要復習"}</span>` : "");
        head.appendChild(b);

        const swRow = document.createElement("div");
        swRow.className = "color-swatch-row";
        const sw = document.createElement("span");
        sw.className = "color-swatch" + (card.swatchHex === null ? " is-colorless" : "");
        if (card.swatchHex !== null) sw.style.backgroundColor = card.swatchHex;
        sw.setAttribute("aria-hidden", "true");

        const info = document.createElement("div");
        const title = document.createElement("div");
        title.style.fontWeight = "700";
        title.textContent = `${card.name}（${card.formula}）`;
        const cname = document.createElement("div");
        cname.style.color = "var(--chemistry)";
        cname.style.fontWeight = "700";
        cname.style.fontSize = "13.5px";
        cname.textContent = card.colorName;
        info.append(title, cname);
        swRow.append(sw, info);

        const cond = document.createElement("p");
        cond.className = "card-summary";
        cond.textContent = card.condition;

        const note = document.createElement("p");
        note.className = "card-summary";
        note.style.color = "var(--text)";
        note.textContent = card.note;

        const practiceBtn = document.createElement("button");
        practiceBtn.type = "button";
        practiceBtn.className = "btn btn-sm btn-ghost";
        practiceBtn.textContent = "このカードを練習";
        practiceBtn.addEventListener("click", () => {
          viewState.currentCardId = card.id;
          viewState.revealed = false;
          viewState.mode = "card";
          render(container, callbacks);
        });

        item.append(head, swRow, cond, note, practiceBtn);
        grid.appendChild(item);
      }
      panel.appendChild(grid);
    }

    container.appendChild(panel);
    notifyStudyActivityChange();
  }

  // 学習モード（集中表示）の切替判定のため、表示モードが変わったことを本体へ知らせる
  function notifyStudyActivityChange() {
    try {
      document.dispatchEvent(new CustomEvent("study-activity-change"));
    } catch {
      // ignore
    }
  }

  // 下へスクロールしていても、次のカードはカードの先頭から表示する
  function scrollCardIntoViewIfAbove(container) {
    const el = container && container.querySelector(".flashcard");
    if (el && el.getBoundingClientRect().top < 64) {
      el.scrollIntoView({ block: "start" });
    }
  }

  window.addEventListener("keydown", (e) => {
    if (viewState.mode !== "card" || e.metaKey || e.ctrlKey || e.altKey) return;
    if (document.querySelector("dialog[open]")) return;
    const tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || tag === "BUTTON") return;
    const main = document.getElementById("main-content");
    if (!main || main.hidden || !main.querySelector(".flashcard")) return;
    let target = null;
    if (e.key === "ArrowLeft") target = main.querySelector("#color-prev-btn");
    else if (e.key === "ArrowRight") target = main.querySelector("#color-next-btn");
    else if (e.key === " " || e.key === "Enter") target = main.querySelector("#color-reveal-btn");
    if (target && !target.disabled) {
      e.preventDefault();
      target.click();
    }
  });

  function focusSearchInList(container, callbacks) {
    viewState.mode = "list";
    render(container, callbacks);
    const inp = document.getElementById("color-search-input");
    if (inp) {
      inp.focus();
      inp.select();
    }
  }

  globalThis.ColorStudy = {
    GROUP_LABELS,
    PALETTE,
    records,
    allCards,
    render,
    focusSearchInList,
    getMode: () => viewState.mode,
    setMode: (mode) => {
      if (mode === "card" || mode === "list") viewState.mode = mode;
    }
  };
}

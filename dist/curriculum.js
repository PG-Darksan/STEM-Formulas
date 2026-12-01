"use strict";
{
  const subjects = {
    math: { id: "math", label: "数学", accent: "#d4f989", defaultGrouping: "grade" },
    physics: { id: "physics", label: "物理", accent: "#a3baff", defaultGrouping: "field" },
    chemistry: { id: "chemistry", label: "化学", accent: "#e7aaf5", defaultGrouping: "field" },
    biology: { id: "biology", label: "生物", accent: "#7ce3a1", defaultGrouping: "field" },
    earth: { id: "earth", label: "地学", accent: "#ffd27d", defaultGrouping: "field" },
    english: { id: "english", label: "英語", accent: "#5eead4", defaultGrouping: "field" },
    japanese: { id: "japanese", label: "国語", accent: "#fda4af", defaultGrouping: "field" },
    "social-middle": { id: "social-middle", label: "中学社会", accent: "#67e8f9", defaultGrouping: "grade" },
    "japanese-history": { id: "japanese-history", label: "日本史", accent: "#fdba74", defaultGrouping: "field" },
    "world-history": { id: "world-history", label: "世界史", accent: "#93c5fd", defaultGrouping: "field" },
    geography: { id: "geography", label: "地理", accent: "#bef264", defaultGrouping: "field" },
    civics: { id: "civics", label: "公民", accent: "#ff9e80", defaultGrouping: "field" },
    info: { id: "info", label: "情報", accent: "#a78bfa", defaultGrouping: "field" }
  };

  const courses = {
    "middle-1": { id: "middle-1", label: "中1", level: "middle", order: 1, gradeId: "middle-1" },
    "middle-2": { id: "middle-2", label: "中2", level: "middle", order: 2, gradeId: "middle-2" },
    "middle-3": { id: "middle-3", label: "中3", level: "middle", order: 3, gradeId: "middle-3" },
    "msocial-geo": { id: "msocial-geo", label: "中学地理", level: "middle", subject: "social-middle", order: 1 },
    "msocial-hist": { id: "msocial-hist", label: "中学歴史", level: "middle", subject: "social-middle", order: 2 },
    "msocial-civics": { id: "msocial-civics", label: "中学公民", level: "middle", subject: "social-middle", order: 3, gradeId: "middle-3" },
    "math-1": { id: "math-1", label: "数学Ⅰ", level: "high", subject: "math", order: 4 },
    "math-a": { id: "math-a", label: "数学A", level: "high", subject: "math", order: 5 },
    "math-2": { id: "math-2", label: "数学Ⅱ", level: "high", subject: "math", order: 6 },
    "math-b": { id: "math-b", label: "数学B", level: "high", subject: "math", order: 7 },
    "math-3": { id: "math-3", label: "数学Ⅲ", level: "high", subject: "math", order: 8 },
    "math-c": { id: "math-c", label: "数学C", level: "high", subject: "math", order: 9 },
    "physics-basic": { id: "physics-basic", label: "物理基礎", level: "high", subject: "physics", order: 4 },
    "physics-course": { id: "physics-course", label: "物理", level: "high", subject: "physics", order: 5 },
    "chemistry-basic": { id: "chemistry-basic", label: "化学基礎", level: "high", subject: "chemistry", order: 4 },
    "chemistry-course": { id: "chemistry-course", label: "化学", level: "high", subject: "chemistry", order: 5 },
    "biology-basic": { id: "biology-basic", label: "生物基礎", level: "high", subject: "biology", order: 4 },
    "biology-course": { id: "biology-course", label: "生物", level: "high", subject: "biology", order: 5 },
    "earth-basic": { id: "earth-basic", label: "地学基礎", level: "high", subject: "earth", order: 4 },
    "english-basic": { id: "english-basic", label: "高校英語（基礎・文法）", level: "high", subject: "english", order: 4 },
    "english-advanced": { id: "english-advanced", label: "高校英語（発展・構文）", level: "high", subject: "english", order: 5 },
    "japanese-modern": { id: "japanese-modern", label: "現代文", level: "high", subject: "japanese", order: 4 },
    "japanese-classic": { id: "japanese-classic", label: "古文・文学史", level: "high", subject: "japanese", order: 5 },
    "japanese-kanbun": { id: "japanese-kanbun", label: "漢文", level: "high", subject: "japanese", order: 6 },
    "jhistory-modern": { id: "jhistory-modern", label: "歴史総合（日本）", level: "high", subject: "japanese-history", order: 4 },
    "jhistory-inquiry": { id: "jhistory-inquiry", label: "日本史探究", level: "high", subject: "japanese-history", order: 5 },
    "whistory-modern": { id: "whistory-modern", label: "歴史総合（世界）", level: "high", subject: "world-history", order: 4 },
    "whistory-inquiry": { id: "whistory-inquiry", label: "世界史探究", level: "high", subject: "world-history", order: 5 },
    "geo-basic": { id: "geo-basic", label: "地理総合", level: "high", subject: "geography", order: 4 },
    "geo-inquiry": { id: "geo-inquiry", label: "地理探究", level: "high", subject: "geography", order: 5 },
    "civics-public": { id: "civics-public", label: "公共", level: "high", subject: "civics", order: 4 },
    "civics-seikei": { id: "civics-seikei", label: "政治・経済", level: "high", subject: "civics", order: 5 },
    "civics-ethics": { id: "civics-ethics", label: "倫理", level: "high", subject: "civics", order: 6 },
    "info-1": { id: "info-1", label: "情報Ⅰ", level: "high", subject: "info", order: 4 }
  };

  const coursePairs = {
    "pair-1a": { id: "pair-1a", label: "Ⅰ・A", subject: "math", courses: ["math-1", "math-a"] },
    "pair-2b": { id: "pair-2b", label: "Ⅱ・B", subject: "math", courses: ["math-2", "math-b"] },
    "pair-3c": { id: "pair-3c", label: "Ⅲ・C", subject: "math", courses: ["math-3", "math-c"] }
  };

  const subjectCourseButtons = {
    math: [
      { id: "all", label: "すべて" },
      { id: "middle-1", label: "中1" },
      { id: "middle-2", label: "中2" },
      { id: "middle-3", label: "中3" },
      { id: "pair-1a", label: "Ⅰ・A", isPair: true },
      { id: "math-1", label: "数学Ⅰ" },
      { id: "math-a", label: "数学A" },
      { id: "pair-2b", label: "Ⅱ・B", isPair: true },
      { id: "math-2", label: "数学Ⅱ" },
      { id: "math-b", label: "数学B" },
      { id: "pair-3c", label: "Ⅲ・C", isPair: true },
      { id: "math-3", label: "数学Ⅲ" },
      { id: "math-c", label: "数学C" }
    ],
    physics: [
      { id: "all", label: "すべて" },
      { id: "middle-1", label: "中1" },
      { id: "middle-2", label: "中2" },
      { id: "middle-3", label: "中3" },
      { id: "physics-basic", label: "物理基礎" },
      { id: "physics-course", label: "物理" }
    ],
    chemistry: [
      { id: "all", label: "すべて" },
      { id: "middle-1", label: "中1" },
      { id: "middle-2", label: "中2" },
      { id: "middle-3", label: "中3" },
      { id: "chemistry-basic", label: "化学基礎" },
      { id: "chemistry-course", label: "化学" }
    ],
    biology: [
      { id: "all", label: "すべて" },
      { id: "middle-1", label: "中1" },
      { id: "middle-2", label: "中2" },
      { id: "middle-3", label: "中3" },
      { id: "biology-basic", label: "生物基礎" },
      { id: "biology-course", label: "生物" }
    ],
    earth: [
      { id: "all", label: "すべて" },
      { id: "middle-1", label: "中1" },
      { id: "middle-2", label: "中2" },
      { id: "middle-3", label: "中3" },
      { id: "earth-basic", label: "地学基礎" }
    ],
    english: [
      { id: "all", label: "すべて" },
      { id: "middle-1", label: "中1" },
      { id: "middle-2", label: "中2" },
      { id: "middle-3", label: "中3" },
      { id: "english-basic", label: "高校基礎・文法" },
      { id: "english-advanced", label: "高校発展・構文" }
    ],
    japanese: [
      { id: "all", label: "すべて" },
      { id: "middle-1", label: "中1" },
      { id: "middle-2", label: "中2" },
      { id: "middle-3", label: "中3" },
      { id: "japanese-modern", label: "現代文" },
      { id: "japanese-classic", label: "古文・文学史" },
      { id: "japanese-kanbun", label: "漢文" }
    ],
    "social-middle": [
      { id: "all", label: "すべて" },
      { id: "msocial-geo", label: "中学地理" },
      { id: "msocial-hist", label: "中学歴史" },
      { id: "msocial-civics", label: "中学公民" }
    ],
    "japanese-history": [
      { id: "all", label: "すべて" },
      { id: "jhistory-modern", label: "歴史総合（日本）" },
      { id: "jhistory-inquiry", label: "日本史探究" }
    ],
    "world-history": [
      { id: "all", label: "すべて" },
      { id: "whistory-modern", label: "歴史総合（世界）" },
      { id: "whistory-inquiry", label: "世界史探究" }
    ],
    geography: [
      { id: "all", label: "すべて" },
      { id: "geo-basic", label: "地理総合" },
      { id: "geo-inquiry", label: "地理探究" }
    ],
    civics: [
      { id: "all", label: "すべて" },
      { id: "civics-public", label: "公共" },
      { id: "civics-seikei", label: "政治・経済" },
      { id: "civics-ethics", label: "倫理" }
    ],
    info: [
      { id: "all", label: "すべて" },
      { id: "info-1", label: "情報Ⅰ" }
    ]
  };

  const allGradeIds = ["middle-1", "middle-2", "middle-3", "high-1", "high-2", "high-3"];
  const allMathCourseIds = ["math-1", "math-a", "math-2", "math-b", "math-3", "math-c"];

  const gradeLabels = {
    "middle-1": "中1",
    "middle-2": "中2",
    "middle-3": "中3",
    "high-1": "高1",
    "high-2": "高2",
    "high-3": "高3"
  };

  // 高校科目の履修学年の目安（表示する学年「高1〜高3」の判定に使用。数学は科目単位で判定）
  const courseYears = {
    "math-1": "high-1",
    "math-a": "high-1",
    "math-2": "high-2",
    "math-b": "high-2",
    "math-3": "high-3",
    "math-c": "high-2",
    "physics-basic": "high-1",
    "physics-course": "high-2",
    "chemistry-basic": "high-1",
    "chemistry-course": "high-2",
    "biology-basic": "high-1",
    "biology-course": "high-2",
    "earth-basic": "high-1",
    "english-basic": "high-1",
    "english-advanced": "high-2",
    "japanese-modern": "high-1",
    "japanese-classic": "high-1",
    "japanese-kanbun": "high-2",
    "jhistory-modern": "high-1",
    "jhistory-inquiry": "high-2",
    "whistory-modern": "high-1",
    "whistory-inquiry": "high-2",
    "geo-basic": "high-1",
    "geo-inquiry": "high-2",
    "civics-public": "high-1",
    "civics-seikei": "high-2",
    "civics-ethics": "high-2",
    "info-1": "high-1"
  };

  const courseYearOverrides = {
    "math-c": {
      "複素数平面": "high-3",
      "平面上の曲線": "high-3"
    },
    "physics-course": {
      "磁場・電磁誘導・交流": "high-3",
      "光と電子・X線": "high-3",
      "原子構造・原子核・素粒子": "high-3",
      "物理学と未来": "high-3"
    },
    "chemistry-course": {
      "脂肪族炭化水素・酸素化合物": "high-3",
      "芳香族化合物": "high-3",
      "高分子・糖・タンパク質・繊維": "high-3",
      "化学と人間生活": "high-3"
    },
    "biology-course": {
      "複製・転写翻訳・バイオ技術": "high-3",
      "神経・受容器・筋収縮・植物応答": "high-3",
      "個体群・進化と系統": "high-3"
    },
    "civics-seikei": {
      "国際政治・安全保障と国際連合": "high-3",
      "国際経済・為替相場・貿易と地球課題": "high-3"
    },
    "civics-ethics": {
      "日本の思想と現代の倫理課題（生命・環境・情報）": "high-3"
    }
  };

  // 「表示する学年・科目」ダイアログで並べる高校の科目（教科ごと）
  const highCourseGroups = [
    { id: "math", label: "数学", courses: ["math-1", "math-a", "math-2", "math-b", "math-3", "math-c"] },
    { id: "science", label: "理科", courses: ["physics-basic", "physics-course", "chemistry-basic", "chemistry-course", "biology-basic", "biology-course", "earth-basic"] },
    { id: "english", label: "英語", courses: ["english-basic", "english-advanced"] },
    { id: "japanese", label: "国語", courses: ["japanese-modern", "japanese-classic", "japanese-kanbun"] },
    { id: "geohist", label: "地理歴史", courses: ["jhistory-modern", "jhistory-inquiry", "whistory-modern", "whistory-inquiry", "geo-basic", "geo-inquiry"] },
    { id: "civics", label: "公民", courses: ["civics-public", "civics-seikei", "civics-ethics"] },
    { id: "info", label: "情報", courses: ["info-1"] }
  ];
  const allHighCourseIds = highCourseGroups.flatMap((g) => g.courses);
  const courseShortLabels = {
    "english-basic": "基礎・文法",
    "english-advanced": "発展・構文"
  };

  // [分野ID, 教科ID, 分野名, 単元名の配列]
  const fields = [
    ["math-field-algebra", "math", "数と式・方程式・不等式", [
      "正の数・負の数", "文字の式", "方程式", "式の計算", "連立方程式",
      "展開と因数分解", "平方根", "二次方程式", "数と集合", "数と式",
      "集合と論証", "式と証明・複素数"
    ]],
    ["math-field-integers", "math", "整数の性質・整数を使う問題", [
      "整数の性質", "約数・倍数・互除法", "記数法・合同式"
    ]],
    ["math-field-functions", "math", "関数・三角比・指数対数", [
      "比例・反比例", "一次関数", "二次関数", "三角比", "三角関数",
      "指数・対数関数", "関数と極限"
    ]],
    ["math-field-geometry", "math", "平面・空間図形・図形と方程式", [
      "平面図形", "空間図形", "図形の合同・証明", "相似・円・三平方",
      "図形の計量", "図形の性質", "図形と方程式", "平面上の曲線"
    ]],
    ["math-field-calculus", "math", "微分・積分", [
      "微分法（数Ⅱ）", "積分法・面積（数Ⅱ）", "微分法（数Ⅲ）", "積分法・体積（数Ⅲ）"
    ]],
    ["math-field-sequences-vectors", "math", "数列・ベクトル・複素数平面・表現", [
      "数列", "数学と社会生活", "ベクトル", "複素数平面", "数学的な表現の工夫"
    ]],
    ["math-field-probability-data", "math", "場合の数・確率・データの分析", [
      "データの活用", "場合の数・確率", "データの分析", "統計的な推測"
    ]],

    ["physics-field-mechanics", "physics", "力学・運動とエネルギー", [
      "力とばね", "圧力・浮力", "運動と力学的エネルギー", "運動の表し方と法則",
      "仕事とエネルギー", "平面運動・剛体・運動量", "円運動・単振動・万有引力"
    ]],
    ["physics-field-thermo", "physics", "熱力学", [
      "熱と温度・比熱", "気体の分子運動・内部エネルギー", "熱力学第一法則・熱機関"
    ]],
    ["physics-field-waves", "physics", "波動・光・音", [
      "光と音（中学）", "波の性質と音", "正弦波・ドップラー効果", "光の屈折・レンズ・干渉"
    ]],
    ["physics-field-em", "physics", "電磁気", [
      "電流と回路・磁界（中学）", "電気・磁気とエネルギー（基礎）",
      "電場・電位・コンデンサー", "直流回路・半導体", "磁場・電磁誘導・交流"
    ]],
    ["physics-field-atomic", "physics", "原子・原子核・物理学と社会", [
      "エネルギー資源・放射線（中学）", "光と電子・X線",
      "原子構造・原子核・素粒子", "物理学と未来"
    ]],

    ["chemistry-field-structure", "chemistry", "物質の構成・化学結合", [
      "身のまわりの物質（中学）", "原子・分子・イオン（中学）",
      "物質の構成・周期律", "化学結合と結晶"
    ]],
    ["chemistry-field-quantitative", "chemistry", "物質量・酸塩基・酸化還元", [
      "化学変化と質量（中学）", "物質量と溶液・量的関係",
      "酸と塩基・中和", "酸化還元・電池（基礎）"
    ]],
    ["chemistry-field-states", "chemistry", "物質の状態・溶液・気体", [
      "状態変化・結晶格子", "気体の法則・混合気体", "溶解度・希薄溶液・コロイド"
    ]],
    ["chemistry-field-equilibrium", "chemistry", "熱化学・電気化学・反応速度・平衡", [
      "反応エンタルピー・光化学", "電池と電気分解",
      "反応速度・化学平衡", "電離平衡・溶解度積"
    ]],
    ["chemistry-field-inorganic", "chemistry", "無機物質", [
      "非金属元素", "典型金属元素", "遷移金属・錯イオン・イオン分離"
    ]],
    ["chemistry-field-organic", "chemistry", "有機化合物・高分子・生活", [
      "脂肪族炭化水素・酸素化合物", "芳香族化合物",
      "高分子・糖・タンパク質・繊維", "化学と人間生活"
    ]],

    ["biology-field-cells-metabolism", "biology", "細胞・代謝・エネルギー", [
      "植物のつくりと光合成（中学）", "細胞とエネルギー・ATP", "酵素・呼吸・光合成"
    ]],
    ["biology-field-genetics-dev", "biology", "遺伝情報・細胞分裂・発生", [
      "生殖と遺伝（中学）", "DNAと遺伝子発現", "複製・転写翻訳・バイオ技術", "生殖・発生と形態形成"
    ]],
    ["biology-field-homeostasis-response", "biology", "動物のつくり・恒常性・反応", [
      "動物のつくりとはたらき（中学）", "体内環境・恒常性・免疫", "神経・受容器・筋収縮・植物応答"
    ]],
    ["biology-field-ecology-evolution", "biology", "生態系・バイオーム・進化", [
      "生物の分類と生態系（中学）", "植生・バイオーム・生態系", "個体群・進化と系統"
    ]],

    ["earth-field-geology", "earth", "大地・火山・地震・地層", [
      "火山・地震・地層（中学）", "地球の内部・プレート・地震と火山", "地層の歴史と古生物"
    ]],
    ["earth-field-weather", "earth", "気象・大気・海洋", [
      "天気・湿度・前線（中学）", "大気の熱収支・気象・海洋"
    ]],
    ["earth-field-astronomy", "earth", "地球・太陽系・宇宙", [
      "天体・太陽・月・惑星（中学）", "太陽・恒星・宇宙の構造"
    ]],

    ["english-field-patterns", "english", "文型・品詞・語順（5文型）", [
      "5文型（SV〜SVOC）", "品詞・句と節・文の種類（中学基礎）"
    ]],
    ["english-field-verbs", "english", "時制・受動態・助動詞・仮定法", [
      "時制と完了形", "受動態・助動詞", "仮定法"
    ]],
    ["english-field-verbals", "english", "準動詞（不定詞・動名詞・分詞）", [
      "不定詞と動名詞", "分詞と分詞構文"
    ]],
    ["english-field-clauses", "english", "関係詞・接続詞・比較・特殊構文", [
      "関係代名詞・関係副詞", "比較・最上級", "接続詞・前置詞・特殊構文"
    ]],

    ["japanese-field-works", "japanese", "教科書定番作品（小説・随筆・評論）", [
      "中学定番の小説・随筆", "高校現代文の定番小説", "現代文評論の読解と定番論考"
    ]],
    ["japanese-field-grammar-mod", "japanese", "現代語文法・表現技法", [
      "口語文法・品詞と文の成分", "詩・短歌・俳句と表現技法"
    ]],
    ["japanese-field-classic-history", "japanese", "古典文学史（上代〜近世・時系列）", [
      "奈良・平安の古典作品", "鎌倉・室町の古典作品", "江戸の古典作品"
    ]],
    ["japanese-field-classic-grammar", "japanese", "古文文法・和歌の修辞", [
      "用言の活用・助動詞", "敬語・和歌の修辞法"
    ]],
    ["japanese-field-kanbun", "japanese", "漢文（返り点・句法・漢詩）", [
      "返り点・再読文字・基本句法", "漢詩の形式と代表作"
    ]],

    ["jhistory-field-ancient", "japanese-history", "原始・古代（旧石器〜平安）", [
      "旧石器・縄文・弥生・古墳", "飛鳥・奈良の律令国家", "平安の摂関政治・院政と国風文化"
    ]],
    ["jhistory-field-medieval", "japanese-history", "中世（鎌倉・室町・安土桃山）", [
      "鎌倉幕府と武家社会", "室町幕府・戦国と東山文化", "織豊政権と桃山文化"
    ]],
    ["jhistory-field-early-modern", "japanese-history", "近世（江戸時代）", [
      "幕藩体制・鎖国と三大改革", "江戸の産業・元禄文化と化政文化", "開国と幕末・明治維新"
    ]],
    ["jhistory-field-modern", "japanese-history", "近現代（明治〜現代）", [
      "立憲国家の形成と日清・日露戦争", "大正デモクラシーと戦時体制", "戦後改革・高度経済成長と現代"
    ]],

    ["whistory-field-ancient", "world-history", "古代文明と古典世界", [
      "四大文明・オリエント・地中海世界", "古代インド・中国王朝とシルクロード"
    ]],
    ["whistory-field-medieval", "world-history", "中世ヨーロッパ・イスラーム・アジア帝国", [
      "イスラーム世界と東西交流", "中世ヨーロッパと十字軍", "モンゴル帝国・明清・オスマン帝国"
    ]],
    ["whistory-field-early-modern", "world-history", "大航海時代・市民革命・産業革命", [
      "大航海時代・ルネサンス・宗教改革", "絶対王政と欧米の市民革命", "産業革命と国民国家・帝国主義"
    ]],
    ["whistory-field-modern", "world-history", "両世界大戦・冷戦・現代世界", [
      "第一次世界大戦と世界恐慌", "第二次世界大戦と国際連合", "冷戦・脱植民地化と現代の国際社会"
    ]],

    ["geo-field-nature", "geography", "地図・時差・地形・気候", [
      "地図・時差・GISと防災", "世界の地形（プレート・大地形・小地形）", "世界の気候（ケッペン気候区分）"
    ]],
    ["geo-field-industry", "geography", "農林水産業・資源エネルギー・工業", [
      "世界の農林水産業（ホイットルセー）", "資源・エネルギーと世界の工業立地"
    ]],
    ["geo-field-human", "geography", "人口・都市・生活文化・貿易", [
      "人口・都市・村落と生活文化", "貿易・交通・地球環境問題"
    ]],
    ["geo-field-regional", "geography", "世界地誌・日本地誌", [
      "アジア・ヨーロッパ・アメリカの地誌", "アフリカ・オセアニアの地誌", "日本の自然と各地域の特色"
    ]],

    ["msocial-field-geo", "social-middle", "中学地理（世界と日本の姿・産業・地形図）", [
      "世界の姿・気候と生活文化", "世界の諸地域（アジア・アフリカなど）", "日本の自然・地形図と産業・食料"
    ]],
    ["msocial-field-hist-early", "social-middle", "中学歴史（古代〜近世の日本と世界）", [
      "古代文明と日本の古代（旧石器〜平安）", "中世の日本とアジア・ヨーロッパ（鎌倉〜安土桃山）", "近世の日本と欧米の革命（江戸時代〜産業革命）"
    ]],
    ["msocial-field-hist-modern", "social-middle", "中学歴史（近現代の日本と世界）", [
      "明治維新・立憲国家と二度の世界大戦", "戦後改革・冷戦と現代の国際社会"
    ]],
    ["msocial-field-civics-politics", "social-middle", "中学公民（現代社会・憲法・人権・民主政治）", [
      "現代社会と文化・日本国憲法と人権", "民主政治と三権分立・選挙・地方自治"
    ]],
    ["msocial-field-civics-economy", "social-middle", "中学公民（経済・労働・社会保障・国際社会）", [
      "消費生活・市場経済・金融と財政", "労働・社会保障と国際社会・SDGs"
    ]],

    ["civics-field-public", "civics", "公共（自立した主体・法と政治・経済の基礎）", [
      "公共の扉・倫理的思考と青年期", "立憲主義・日本国憲法と基本的人権",
      "民主政治・選挙制度と司法参加", "市場経済・金融財政と社会保障（公共）"
    ]],
    ["civics-field-politics", "civics", "政治・経済（政治機構・民主制・国際政治）", [
      "世界の政治体制と日本の統治機構", "選挙・政党政治・地方自治と現代政治",
      "国際政治・安全保障と国際連合"
    ]],
    ["civics-field-economy", "civics", "政治・経済（経済理論・金融財政・国際経済）", [
      "資本主義の変遷・市場機構と国民所得", "金融政策・財政政策と日本経済の課題",
      "労働問題・社会保障と消費者保護", "国際経済・為替相場・貿易と地球課題"
    ]],
    ["civics-field-ethics", "civics", "倫理（青年期・源流思想・西洋/日本思想・現代倫理）", [
      "青年期の課題と自己形成・心理学", "源流思想（ギリシア哲学・四大宗教・中国思想）",
      "西洋近現代思想（社会契約・カント・功利主義・実存）", "日本の思想と現代の倫理課題（生命・環境・情報）"
    ]],

    ["info-field-society", "info", "情報Ⅰ：情報社会の問題解決", [
      "情報社会の問題解決"
    ]],
    ["info-field-design", "info", "情報Ⅰ：コミュニケーションと情報デザイン", [
      "コミュニケーションと情報デザイン"
    ]],
    ["info-field-programming", "info", "情報Ⅰ：コンピュータとプログラミング", [
      "コンピュータとプログラミング"
    ]],
    ["info-field-network-data", "info", "情報Ⅰ：情報通信ネットワークとデータの活用", [
      "情報通信ネットワークとデータの活用"
    ]]
  ];

  // 旧版分野IDからの移行表（taxonomy < 2 用）
  const legacyFieldMap = {
    "統計": "math-field-probability-data",
    "math-statistics": "math-field-probability-data",
    "statistics": "math-field-probability-data",
    "数と式": "math-field-integers",
    "math-numbers": "math-field-integers",
    "図形": "math-field-geometry",
    "math-shapes": "math-field-geometry",
    "geometry": "math-field-geometry"
  };

  const unitOverrides = {};
  const fieldOverrides = {};
  const stages = {};

  // 入試対策・単元表の構成（高校科目＋中学社会）
  const examSyllabus = [
    {
      subject: "math", course: "math-1",
      units: ["数と式", "数と集合", "集合と論証", "二次関数", "三角比", "図形の計量", "データの分析"]
    },
    {
      subject: "math", course: "math-a",
      units: ["場合の数・確率", "図形の性質", "整数の性質", "約数・倍数・互除法", "記数法・合同式"]
    },
    {
      subject: "math", course: "math-2",
      units: ["式と証明・複素数", "図形と方程式", "三角関数", "指数・対数関数", "微分法（数Ⅱ）", "積分法・面積（数Ⅱ）"]
    },
    {
      subject: "math", course: "math-b",
      units: ["数列", "統計的な推測", "数学と社会生活"]
    },
    {
      subject: "math", course: "math-c",
      units: ["ベクトル", "複素数平面", "平面上の曲線", "数学的な表現の工夫"]
    },
    {
      subject: "math", course: "math-3",
      units: ["関数と極限", "微分法（数Ⅲ）", "積分法・体積（数Ⅲ）"]
    },
    {
      subject: "physics", course: "physics-basic",
      units: ["運動の表し方と法則", "仕事とエネルギー", "熱と温度・比熱", "波の性質と音", "電気・磁気とエネルギー（基礎）"]
    },
    {
      subject: "physics", course: "physics-course",
      units: [
        "平面運動・剛体・運動量", "円運動・単振動・万有引力",
        "気体の分子運動・内部エネルギー", "熱力学第一法則・熱機関",
        "正弦波・ドップラー効果", "光の屈折・レンズ・干渉",
        "電場・電位・コンデンサー", "直流回路・半導体", "磁場・電磁誘導・交流",
        "光と電子・X線", "原子構造・原子核・素粒子", "物理学と未来"
      ]
    },
    {
      subject: "chemistry", course: "chemistry-basic",
      units: ["物質の構成・周期律", "化学結合と結晶", "物質量と溶液・量的関係", "酸と塩基・中和", "酸化還元・電池（基礎）"]
    },
    {
      subject: "chemistry", course: "chemistry-course",
      units: [
        "状態変化・結晶格子", "気体の法則・混合気体", "溶解度・希薄溶液・コロイド",
        "反応エンタルピー・光化学", "電池と電気分解", "反応速度・化学平衡", "電離平衡・溶解度積",
        "非金属元素", "典型金属元素", "遷移金属・錯イオン・イオン分離",
        "脂肪族炭化水素・酸素化合物", "芳香族化合物", "高分子・糖・タンパク質・繊維", "化学と人間生活"
      ]
    },
    {
      subject: "biology", course: "biology-basic",
      units: ["細胞とエネルギー・ATP", "DNAと遺伝子発現", "体内環境・恒常性・免疫", "植生・バイオーム・生態系"]
    },
    {
      subject: "biology", course: "biology-course",
      units: ["酵素・呼吸・光合成", "複製・転写翻訳・バイオ技術", "生殖・発生と形態形成", "神経・受容器・筋収縮・植物応答", "個体群・進化と系統"]
    },
    {
      subject: "earth", course: "earth-basic",
      units: ["地球の内部・プレート・地震と火山", "地層の歴史と古生物", "大気の熱収支・気象・海洋", "太陽・恒星・宇宙の構造"]
    },
    {
      subject: "english", course: "english-basic",
      units: ["5文型（SV〜SVOC）", "時制と完了形", "受動態・助動詞", "不定詞と動名詞", "比較・最上級"]
    },
    {
      subject: "english", course: "english-advanced",
      units: ["分詞と分詞構文", "関係代名詞・関係副詞", "仮定法", "接続詞・前置詞・特殊構文"]
    },
    {
      subject: "japanese", course: "japanese-modern",
      units: ["高校現代文の定番小説", "現代文評論の読解と定番論考", "詩・短歌・俳句と表現技法"]
    },
    {
      subject: "japanese", course: "japanese-classic",
      units: ["用言の活用・助動詞", "敬語・和歌の修辞法", "奈良・平安の古典作品", "鎌倉・室町の古典作品", "江戸の古典作品"]
    },
    {
      subject: "japanese", course: "japanese-kanbun",
      units: ["返り点・再読文字・基本句法", "漢詩の形式と代表作"]
    },
    {
      subject: "social-middle", course: "msocial-geo",
      units: ["世界の姿・気候と生活文化", "世界の諸地域（アジア・アフリカなど）", "日本の自然・地形図と産業・食料"]
    },
    {
      subject: "social-middle", course: "msocial-hist",
      units: ["古代文明と日本の古代（旧石器〜平安）", "中世の日本とアジア・ヨーロッパ（鎌倉〜安土桃山）", "近世の日本と欧米の革命（江戸時代〜産業革命）", "明治維新・立憲国家と二度の世界大戦", "戦後改革・冷戦と現代の国際社会"]
    },
    {
      subject: "social-middle", course: "msocial-civics",
      units: ["現代社会と文化・日本国憲法と人権", "民主政治と三権分立・選挙・地方自治", "消費生活・市場経済・金融と財政", "労働・社会保障と国際社会・SDGs"]
    },
    {
      subject: "japanese-history", course: "jhistory-modern",
      units: ["開国と幕末・明治維新", "立憲国家の形成と日清・日露戦争", "大正デモクラシーと戦時体制", "戦後改革・高度経済成長と現代"]
    },
    {
      subject: "japanese-history", course: "jhistory-inquiry",
      units: ["旧石器・縄文・弥生・古墳", "飛鳥・奈良の律令国家", "平安の摂関政治・院政と国風文化", "鎌倉幕府と武家社会", "室町幕府・戦国と東山文化", "織豊政権と桃山文化", "幕藩体制・鎖国と三大改革", "江戸の産業・元禄文化と化政文化"]
    },
    {
      subject: "world-history", course: "whistory-modern",
      units: ["絶対王政と欧米の市民革命", "産業革命と国民国家・帝国主義", "第一次世界大戦と世界恐慌", "第二次世界大戦と国際連合", "冷戦・脱植民地化と現代の国際社会"]
    },
    {
      subject: "world-history", course: "whistory-inquiry",
      units: ["四大文明・オリエント・地中海世界", "古代インド・中国王朝とシルクロード", "イスラーム世界と東西交流", "中世ヨーロッパと十字軍", "モンゴル帝国・明清・オスマン帝国", "大航海時代・ルネサンス・宗教改革"]
    },
    {
      subject: "geography", course: "geo-basic",
      units: ["地図・時差・GISと防災", "世界の地形（プレート・大地形・小地形）", "世界の気候（ケッペン気候区分）", "人口・都市・村落と生活文化", "貿易・交通・地球環境問題"]
    },
    {
      subject: "geography", course: "geo-inquiry",
      units: ["世界の農林水産業（ホイットルセー）", "資源・エネルギーと世界の工業立地", "アジア・ヨーロッパ・アメリカの地誌", "アフリカ・オセアニアの地誌", "日本の自然と各地域の特色"]
    },
    {
      subject: "civics", course: "civics-public",
      units: ["公共の扉・倫理的思考と青年期", "立憲主義・日本国憲法と基本的人権", "民主政治・選挙制度と司法参加", "市場経済・金融財政と社会保障（公共）"]
    },
    {
      subject: "civics", course: "civics-seikei",
      units: [
        "世界の政治体制と日本の統治機構", "選挙・政党政治・地方自治と現代政治", "国際政治・安全保障と国際連合",
        "資本主義の変遷・市場機構と国民所得", "金融政策・財政政策と日本経済の課題", "労働問題・社会保障と消費者保護", "国際経済・為替相場・貿易と地球課題"
      ]
    },
    {
      subject: "civics", course: "civics-ethics",
      units: ["青年期の課題と自己形成・心理学", "源流思想（ギリシア哲学・四大宗教・中国思想）", "西洋近現代思想（社会契約・カント・功利主義・実存）", "日本の思想と現代の倫理課題（生命・環境・情報）"]
    },
    {
      subject: "info", course: "info-1",
      units: [
        "情報社会の問題解決",
        "コミュニケーションと情報デザイン",
        "コンピュータとプログラミング",
        "情報通信ネットワークとデータの活用"
      ]
    }
  ];

  const mextSources = {
    math: {
      middle: { title: "文部科学省『中学校学習指導要領解説 数学編』", url: "https://www.mext.go.jp/a_menu/shotou/new-cs/1387016.htm" },
      high: { title: "文部科学省『高等学校学習指導要領解説 数学編』", url: "https://www.mext.go.jp/content/20260115-mxt_kyoiku02-100002620_04.pdf" }
    },
    physics: {
      middle: { title: "文部科学省『中学校学習指導要領解説 理科編』", url: "https://www.mext.go.jp/a_menu/shotou/new-cs/1387016.htm" },
      high: { title: "文部科学省『高等学校学習指導要領解説 理科編・理数編』", url: "https://www.mext.go.jp/a_menu/shotou/new-cs/1407074.htm" }
    },
    chemistry: {
      middle: { title: "文部科学省『中学校学習指導要領解説 理科編』", url: "https://www.mext.go.jp/a_menu/shotou/new-cs/1387016.htm" },
      high: { title: "文部科学省『高等学校学習指導要領解説 理科編・理数編』", url: "https://www.mext.go.jp/a_menu/shotou/new-cs/1407074.htm" }
    },
    biology: {
      middle: { title: "文部科学省『中学校学習指導要領解説 理科編』", url: "https://www.mext.go.jp/a_menu/shotou/new-cs/1387016.htm" },
      high: { title: "文部科学省『高等学校学習指導要領解説 理科編・理数編』", url: "https://www.mext.go.jp/a_menu/shotou/new-cs/1407074.htm" }
    },
    earth: {
      middle: { title: "文部科学省『中学校学習指導要領解説 理科編』", url: "https://www.mext.go.jp/a_menu/shotou/new-cs/1387016.htm" },
      high: { title: "文部科学省『高等学校学習指導要領解説 理科編・理数編』", url: "https://www.mext.go.jp/a_menu/shotou/new-cs/1407074.htm" }
    },
    english: {
      middle: { title: "文部科学省『中学校学習指導要領解説 外国語編』", url: "https://www.mext.go.jp/a_menu/shotou/new-cs/1387016.htm" },
      high: { title: "文部科学省『高等学校学習指導要領解説 外国語編・英語編』", url: "https://www.mext.go.jp/a_menu/shotou/new-cs/1407074.htm" }
    },
    japanese: {
      middle: { title: "文部科学省『中学校学習指導要領解説 国語編』", url: "https://www.mext.go.jp/a_menu/shotou/new-cs/1387016.htm" },
      high: { title: "文部科学省『高等学校学習指導要領解説 国語編』", url: "https://www.mext.go.jp/a_menu/shotou/new-cs/1407074.htm" }
    },
    "social-middle": {
      middle: { title: "文部科学省『中学校学習指導要領解説 社会編』", url: "https://www.mext.go.jp/a_menu/shotou/new-cs/1387016.htm" },
      high: { title: "文部科学省『中学校学習指導要領解説 社会編』", url: "https://www.mext.go.jp/a_menu/shotou/new-cs/1387016.htm" }
    },
    "japanese-history": {
      middle: { title: "文部科学省『中学校学習指導要領解説 社会編』", url: "https://www.mext.go.jp/a_menu/shotou/new-cs/1387016.htm" },
      high: { title: "文部科学省『高等学校学習指導要領解説 地理歴史編』", url: "https://www.mext.go.jp/a_menu/shotou/new-cs/1407074.htm" }
    },
    "world-history": {
      middle: { title: "文部科学省『中学校学習指導要領解説 社会編』", url: "https://www.mext.go.jp/a_menu/shotou/new-cs/1387016.htm" },
      high: { title: "文部科学省『高等学校学習指導要領解説 地理歴史編』", url: "https://www.mext.go.jp/a_menu/shotou/new-cs/1407074.htm" }
    },
    geography: {
      middle: { title: "文部科学省『中学校学習指導要領解説 社会編』", url: "https://www.mext.go.jp/a_menu/shotou/new-cs/1387016.htm" },
      high: { title: "文部科学省『高等学校学習指導要領解説 地理歴史編』", url: "https://www.mext.go.jp/a_menu/shotou/new-cs/1407074.htm" }
    },
    civics: {
      middle: { title: "文部科学省『中学校学習指導要領解説 社会編』", url: "https://www.mext.go.jp/a_menu/shotou/new-cs/1387016.htm" },
      high: { title: "文部科学省『高等学校学習指導要領解説 公民編』", url: "https://www.mext.go.jp/a_menu/shotou/new-cs/1407074.htm" }
    },
    info: {
      middle: { title: "文部科学省『高等学校学習指導要領解説 情報編』", url: "https://www.mext.go.jp/a_menu/shotou/zyouhou/detail/mext_01831.html" },
      high: { title: "文部科学省『高等学校学習指導要領解説 情報編』", url: "https://www.mext.go.jp/a_menu/shotou/zyouhou/detail/mext_01831.html" }
    }
  };

  // 高速索引
  const fieldById = new Map();
  const unitToField = new Map();
  for (const [id, subject, name, units] of fields) {
    const obj = { id, subject, name, units };
    fieldById.set(id, obj);
    for (const u of units) {
      unitToField.set(`${subject}::${u}`, obj);
    }
  }

  function resolveCourse(entry) {
    if (entry.course) return entry.course;
    if (stages[entry.id]) return stages[entry.id];
    if (entry.subject === "social-middle") return "msocial-hist";
    if (entry.level === "middle") return "middle-1";
    if (entry.subject === "physics") return "physics-course";
    if (entry.subject === "chemistry") return "chemistry-course";
    if (entry.subject === "biology") return "biology-course";
    if (entry.subject === "earth") return "earth-basic";
    if (entry.subject === "english") return "english-basic";
    if (entry.subject === "japanese") return "japanese-modern";
    if (entry.subject === "japanese-history") return "jhistory-inquiry";
    if (entry.subject === "world-history") return "whistory-inquiry";
    if (entry.subject === "geography") return "geo-basic";
    if (entry.subject === "civics") return "civics-public";
    if (entry.subject === "info") return "info-1";
    return "math-1";
  }

  function resolveUnit(entry) {
    return unitOverrides[entry.id] || entry.unit || "";
  }

  function resolveField(entry) {
    if (fieldOverrides[entry.id] && fieldById.has(fieldOverrides[entry.id])) {
      return fieldById.get(fieldOverrides[entry.id]);
    }
    const unit = resolveUnit(entry);
    const key = `${entry.subject}::${unit}`;
    if (unitToField.has(key)) return unitToField.get(key);
    return null;
  }

  function resolveScienceYear(entry) {
    const course = resolveCourse(entry);
    const meta = courses[course];
    if (!meta || meta.level === "middle") return null;
    if (entry.subject === "math") return null;
    if (entry.year) return entry.year;
    const unit = resolveUnit(entry);
    if (courseYearOverrides[course] && courseYearOverrides[course][unit]) {
      return courseYearOverrides[course][unit];
    }
    return courseYears[course] || "high-1";
  }

  // 項目の学年（中1〜中3・高1〜高3）。数学を含む全教科で共通の「表示する学年」判定に使う
  function resolveGradeId(entry) {
    const course = resolveCourse(entry);
    const meta = courses[course];
    if (!meta) return null;
    if (meta.level === "middle") return entry.grade || meta.gradeId || course;
    if (entry.year) return entry.year;
    const unit = resolveUnit(entry);
    if (courseYearOverrides[course] && courseYearOverrides[course][unit]) {
      return courseYearOverrides[course][unit];
    }
    return courseYears[course] || "high-1";
  }

  function getCourseLabel(courseId) {
    if (coursePairs[courseId]) return coursePairs[courseId].label;
    if (courses[courseId]) return courses[courseId].label;
    return courseId;
  }

  function expandCourseFilter(courseFilter) {
    if (!courseFilter || courseFilter === "all") return null;
    if (coursePairs[courseFilter]) return coursePairs[courseFilter].courses;
    return [courseFilter];
  }

  function getCourseOrder(courseId) {
    return courses[courseId] ? courses[courseId].order : 99;
  }

  function getDisplayGradeNote(entry) {
    if (entry.subject === "social-middle" && entry.grade) {
      return gradeLabels[entry.grade] || "";
    }
    const year = resolveScienceYear(entry);
    if (!year) return "";
    return `${gradeLabels[year] || year}目安`;
  }

  globalThis.FormulaCurriculum = {
    subjects,
    courses,
    coursePairs,
    subjectCourseButtons,
    allGradeIds,
    allMathCourseIds,
    highCourseGroups,
    allHighCourseIds,
    courseShortLabels,
    gradeLabels,
    courseYears,
    courseYearOverrides,
    fields,
    fieldById,
    legacyFieldMap,
    unitOverrides,
    fieldOverrides,
    stages,
    examSyllabus,
    mextSources,
    resolveCourse,
    resolveUnit,
    resolveField,
    resolveScienceYear,
    resolveGradeId,
    getCourseLabel,
    expandCourseFilter,
    getCourseOrder,
    getDisplayGradeNote
  };
}

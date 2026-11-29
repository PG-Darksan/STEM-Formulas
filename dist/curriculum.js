"use strict";
{
  const subjects = {
    math: { id: "math", label: "数学", accent: "#d4f989", defaultGrouping: "grade" },
    physics: { id: "physics", label: "物理", accent: "#a3baff", defaultGrouping: "field" },
    chemistry: { id: "chemistry", label: "化学", accent: "#e7aaf5", defaultGrouping: "field" },
    biology: { id: "biology", label: "生物", accent: "#7ce3a1", defaultGrouping: "field" },
    earth: { id: "earth", label: "地学", accent: "#ffd27d", defaultGrouping: "field" }
  };

  const courses = {
    "middle-1": { id: "middle-1", label: "中1", level: "middle", order: 1, gradeId: "middle-1" },
    "middle-2": { id: "middle-2", label: "中2", level: "middle", order: 2, gradeId: "middle-2" },
    "middle-3": { id: "middle-3", label: "中3", level: "middle", order: 3, gradeId: "middle-3" },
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
    "earth-basic": { id: "earth-basic", label: "地学基礎", level: "high", subject: "earth", order: 4 }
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

  const courseYears = {
    "physics-basic": "high-1",
    "physics-course": "high-2",
    "chemistry-basic": "high-1",
    "chemistry-course": "high-2",
    "biology-basic": "high-1",
    "biology-course": "high-2",
    "earth-basic": "high-1"
  };

  const courseYearOverrides = {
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
    }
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

  // 入試対策・単元表の構成（高校科目）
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
    if (entry.level === "middle") return "middle-1";
    if (entry.subject === "physics") return "physics-course";
    if (entry.subject === "chemistry") return "chemistry-course";
    if (entry.subject === "biology") return "biology-course";
    if (entry.subject === "earth") return "earth-basic";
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
    getCourseLabel,
    expandCourseFilter,
    getCourseOrder,
    getDisplayGradeNote
  };
}

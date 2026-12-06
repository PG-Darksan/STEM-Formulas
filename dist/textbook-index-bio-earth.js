"use strict";
{
  const topics = [
    // ==================== 生物：中1（2章・7小単元） ====================
    ["middle-1", "植物の生活と種類", [
      ["花のつくりと受粉・種子のでき方", ["bio-mid-flower-seed"]],
      ["光合成と呼吸の働き", ["bio-mid-photosynthesis", "bio-mid-plant-respiration"]],
      ["葉のつくり・気孔と蒸散", ["bio-mid-transpiration", "term-bio-mid-stomata"]],
      ["種子植物（単子葉類・双子葉類）とシダ・コケ植物", ["bio-mid-monocot-dicot", "bio-mid-seedless-plants"]]
    ], "biology"],
    ["middle-1", "生物の観察と分類", [
      ["顕微鏡・ルーペの使い方と倍率", ["bio-mid-microscope"]],
      ["動物細胞と植物細胞のつくり", ["bio-mid-cell-structure"]],
      ["特徴に注目した植物のなかま分け", ["bio-mid-monocot-dicot", "bio-mid-seedless-plants"]]
    ], "biology"],

    // ==================== 生物：中2（2章・8小単元） ====================
    ["middle-2", "動物の体のつくりとはたらき", [
      ["消化と消化酵素の働き", ["bio-mid-digestion-enzymes"]],
      ["小腸の柔毛と養分の吸収", ["bio-mid-villi-absorption"]],
      ["肺胞でのガス交換と呼吸の仕組み", ["bio-mid-lungs-breathing"]],
      ["血液の成分と心臓・血管の循環", ["bio-mid-blood-components", "bio-mid-blood-circulation"]],
      ["肝臓・腎臓による不要物の排出", ["bio-mid-excretion-kidney"]]
    ], "biology"],
    ["middle-2", "刺激と反応・動物の分類", [
      ["感覚器官・神経系と反射の経路", ["bio-mid-nervous-reflex"]],
      ["骨格・筋肉のつくりと運動", ["bio-mid-skeleton-muscle"]],
      ["セキツイ動物・無セキツイ動物の分類と恒温・変温", ["bio-mid-vertebrates-evolution", "term-bio-mid-homeotherm"]]
    ], "biology"],

    // ==================== 生物：中3（2章・8小単元） ====================
    ["middle-3", "生命の連続性（生殖と遺伝）", [
      ["体細胞分裂と生物の成長", ["bio-mid-mitosis"]],
      ["無性生殖・有性生殖と減数分裂", ["bio-mid-reproduction"]],
      ["遺伝の規則性と顕性・潜性の法則", ["term-bio-mid-allele-trait", "bio-mid-mendel-dominance"]],
      ["分離の法則と遺伝子の組み合わせ", ["bio-mid-mendel-segregation", "term-bio-mid-allele-trait"]]
    ], "biology"],
    ["middle-3", "自然と人間・生物の進化", [
      ["食物連鎖・食物網と生態系ピラミッド", ["bio-mid-food-chain"]],
      ["分解者の働きと炭素の循環", ["bio-mid-decomposers-carbon"]],
      ["自然界のつり合いと環境保全", ["bio-mid-natural-balance"]],
      ["相同器官・化石からみる生物の進化", ["bio-mid-fossils-evolution"]]
    ], "biology"],

    // ==================== 生物：生物基礎（3章・13小単元） ====================
    ["biology-basic", "生物の特徴と遺伝子", [
      ["原核細胞・真核細胞と共生説・ミクロメーター", ["bio-basic-cell-types", "bio-basic-endosymbiosis", "bio-basic-microscope-micrometer"]],
      ["代謝とエネルギーの通貨 ATP", ["term-bio-basic-atp", "bio-basic-atp-energy", "bio-basic-metabolism-pathways"]],
      ["DNAの構造・塩基の相補性とゲノム", ["bio-basic-dna-base-pairing", "term-bio-basic-genome", "bio-basic-genome-gene-count"]],
      ["細胞周期とDNA量の変化", ["bio-basic-cell-cycle-dna"]],
      ["遺伝情報の発現（セントラルドグマ）と分化", ["bio-basic-central-dogma", "bio-basic-tissue-gene-expression"]]
    ], "biology"],
    ["biology-basic", "生物の体内環境の維持", [
      ["恒常性（ホメオスタシス）と酸素解離曲線", ["term-bio-basic-homeostasis", "bio-basic-oxygen-dissociation"]],
      ["腎臓でのろ過・再吸収と濃縮率", ["bio-basic-kidney-reabsorption"]],
      ["自律神経・ホルモンと血糖濃度の調節", ["bio-basic-blood-sugar-hormone", "term-bio-basic-homeostasis"]],
      ["自然免疫・適応免疫と抗原抗体反応", ["bio-basic-immunity-response", "term-bio-basic-antigen-antibody"]]
    ], "biology"],
    ["biology-basic", "生物の多様性と生態系", [
      ["光合成速度・光補償点と光飽和点", ["bio-basic-light-compensation"]],
      ["植生の遷移と極相", ["bio-basic-succession"]],
      ["気温・降水量と世界のバイオーム", ["bio-basic-biome-climate"]],
      ["生態系の物質循環とキーストーン種", ["bio-basic-nitrogen-carbon-cycle", "term-bio-basic-keystone"]]
    ], "biology"],

    // ==================== 生物：生物（5章・21小単元） ====================
    ["biology-course", "生命現象と物質", [
      ["酵素の反応速度・阻害とアロステリック調節", ["bio-enzyme-kinetics", "term-bio-allosteric"]],
      ["細胞呼吸（解糖系・クエン酸回路・電子伝達系）", ["bio-cellular-respiration"]],
      ["発酵・解糖と呼吸商（RQ）", ["bio-fermentation-rq"]],
      ["光合成の明反応とカルビン・ベンソン回路", ["bio-photosynthesis-light-calvin"]],
      ["C₄植物・CAM植物と化学合成細菌", ["bio-c4-cam-plants", "bio-bacterial-chemosynthesis"]],
      ["DNAの半保存的複製と突然変異", ["bio-dna-semiconservative", "bio-mutation-frameshift"]],
      ["転写・スプライシングと遺伝子発現の調節", ["bio-transcription-splicing", "term-bio-intron-exon", "bio-lac-operon"]],
      ["PCR法・電気泳動と遺伝子組換え技術", ["bio-pcr-electrophoresis", "bio-restriction-recombination"]]
    ], "biology"],
    ["biology-course", "生殖と発生", [
      ["減数分裂・連鎖と組換え価の計算", ["bio-meiosis-recombination"]],
      ["三点交雑による染色体地図の作成", ["bio-three-point-cross"]],
      ["動物の発生と誘導・オーガナイザー", ["bio-embryonic-induction"]],
      ["モルフォゲン・ホメオボックスと花のABCモデル", ["bio-abc-morphogen-homeobox", "term-bio-morphogen"]]
    ], "biology"],
    ["biology-course", "生物の環境応答", [
      ["活動電位・全か無かの法則と興奮の伝導", ["bio-action-potential-conduction", "term-bio-all-or-none"]],
      ["シナプス伝達と神経伝達物質", ["bio-synapse-transmission"]],
      ["目・耳などの受容器と刺激の受容", ["bio-eye-ear-receptors"]],
      ["骨格筋の収縮（滑り説）と効果器", ["bio-muscle-sliding-filament"]],
      ["植物ホルモン・屈性と光周性（花芽形成）", ["bio-plant-hormones-photoperiod"]]
    ], "biology"],
    ["biology-course", "生態と環境", [
      ["個体群の成長曲線と標識再捕法", ["bio-population-growth-mark"]],
      ["生態系の生産構造・純生産量とエネルギー効率", ["bio-ecosystem-productivity"]]
    ], "biology"],
    ["biology-course", "生物の進化と系統", [
      ["集団遺伝学とハーディ・ワインベルグの法則", ["bio-hardy-weinberg"]],
      ["分子時計・中立説と分子系統樹の推定", ["bio-molecular-clock-phylogeny"]]
    ], "biology"],

    // ==================== 地学：中1（1章・6小単元） ====================
    ["middle-1", "大地の変化（火山・地震・地層）", [
      ["火山の形とマグマの粘り気", ["earth-mid-volcano-magma"]],
      ["火山岩・深成岩の組織と鉱物の色", ["earth-mid-igneous-rocks"]],
      ["地震の伝わり方（P波・S波）と初期微動継続時間", ["earth-mid-earthquake-ps", "term-earth-mid-ps-lag"]],
      ["震度とマグニチュードの違い", ["earth-mid-magnitude-intensity"]],
      ["流水の働きと堆積岩・不整合", ["earth-mid-sedimentary-layers", "term-earth-mid-unconformity"]],
      ["示準化石・示相化石と柱状図の対比", ["earth-mid-index-facies-fossil", "earth-mid-columnar-strata"]]
    ], "earth"],

    // ==================== 地学：中2（1章・6小単元） ====================
    ["middle-2", "気象とその変化", [
      ["飽和水蒸気量・露点と湿度の計算", ["earth-mid-humidity-dewpoint", "term-earth-mid-dewpoint"]],
      ["上昇気流・断熱膨張と雲のでき方", ["earth-mid-cloud-adiabatic"]],
      ["気圧と風向き・高気圧と低気圧", ["earth-mid-pressure-wind"]],
      ["前線と温帯低気圧に伴う天気の変化", ["earth-mid-fronts-cyclone"]],
      ["日本の四季の天気と4つの気団", ["earth-mid-japan-seasons-airmass"]],
      ["天気図記号（天気・風向・風力）の読み取り", ["earth-mid-weather-symbols"]]
    ], "earth"],

    // ==================== 地学：中3（1章・5小単元） ====================
    ["middle-3", "地球と宇宙", [
      ["地球の自転と天体の日周運動", ["earth-mid-diurnal-motion"]],
      ["地球の公転・年周運動と黄道", ["earth-mid-annual-motion", "term-earth-mid-ecliptic"]],
      ["地軸の傾きと季節・太陽の南中高度", ["earth-mid-sun-altitude-seasons"]],
      ["月の満ち欠けと日食・月食の仕組み", ["earth-mid-moon-phases", "earth-mid-solar-lunar-eclipse"]],
      ["金星の見え方と太陽系の惑星", ["earth-mid-venus-phases", "earth-mid-solar-system"]]
    ], "earth"],

    // ==================== 地学：地学基礎（4章・12小単元） ====================
    ["earth-basic", "固体地球と変動", [
      ["地球の層構造とアイソスタシー", ["earth-basic-earth-layers", "term-earth-basic-isostasy"]],
      ["プレートテクトニクスとプレート境界の変動", ["earth-basic-plate-tectonics", "term-earth-basic-plate-boundary"]],
      ["大森公式とマグニチュード・地震エネルギー", ["earth-basic-omori-magnitude"]],
      ["マグマの化学組成・分化作用と火成岩の多様性", ["earth-basic-magma-series"]]
    ], "earth"],
    ["earth-basic", "移り変わる地球（地史）", [
      ["放射性同位体の半減期と絶対年代測定", ["earth-basic-radiometric-dating"]],
      ["地質時代区分と大気・生命の進化史", ["earth-basic-geologic-time"]]
    ], "earth"],
    ["earth-basic", "大気と海洋", [
      ["大気の鉛直構造とオゾン層", ["earth-basic-atmosphere-layers"]],
      ["地球の熱収支・太陽定数と温室効果", ["earth-basic-solar-constant", "term-earth-basic-greenhouse"]],
      ["コリオリの力と大気の大循環", ["earth-basic-coriolis-circulation"]],
      ["海洋の表層循環・日本近海の海流と深層循環", ["earth-basic-ocean-currents"]]
    ], "earth"],
    ["earth-basic", "宇宙の構成", [
      ["恒星の明るさ・表面温度とHR図・恒星進化", ["earth-basic-hr-diagram"]],
      ["赤方偏移・ハッブル＝ルメートルの法則とビッグバン", ["earth-basic-hubble-bigbang", "term-earth-basic-redshift"]]
    ], "earth"]
  ];

  (globalThis.TextbookTopics ??= []).push(...topics);

  globalThis.TextbookSources = globalThis.TextbookSources || {};
  globalThis.TextbookSources.biology = [
    { title: "啓林館『未来へひろがるサイエンス』", url: "https://www.shinko-keirin.co.jp/keirinkan/chu_r7/science/feature/qr.html" },
    { title: "東京書籍『新編 新しい科学』年間指導計画", url: "https://ten.tokyo-shoseki.co.jp/text/chu/rika/download/" },
    { title: "数研出版『生物基礎』『生物』教科書のご案内", url: "https://www.chart.co.jp/kyokasho/22kou/seibutsu/" },
    { title: "文部科学省『中学校学習指導要領解説 理科編』", url: "https://www.mext.go.jp/a_menu/shotou/new-cs/1387016.htm" },
    { title: "文部科学省『高等学校学習指導要領解説 理科編・理数編』", url: "https://www.mext.go.jp/a_menu/shotou/new-cs/1407074.htm" }
  ];
  globalThis.TextbookSources.earth = [
    { title: "啓林館『未来へひろがるサイエンス』", url: "https://www.shinko-keirin.co.jp/keirinkan/chu_r7/science/feature/qr.html" },
    { title: "東京書籍『新編 新しい科学』年間指導計画", url: "https://ten.tokyo-shoseki.co.jp/text/chu/rika/download/" },
    { title: "数研出版『地学基礎』教科書のご案内", url: "https://www.chart.co.jp/kyokasho/22kou/chigaku/" },
    { title: "文部科学省『中学校学習指導要領解説 理科編』", url: "https://www.mext.go.jp/a_menu/shotou/new-cs/1387016.htm" },
    { title: "文部科学省『高等学校学習指導要領解説 理科編・理数編』", url: "https://www.mext.go.jp/a_menu/shotou/new-cs/1407074.htm" }
  ];
}

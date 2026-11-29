"use strict";
{
  const topics = [
    // ==================== 世界史：中1（1章・4小単元） ====================
    ["middle-1", "古代文明と東アジア・イスラーム世界の広がり", [
      ["四大文明の誕生と古代文字", ["wh-mid1-four-civilizations", "term-wh-cuneiform-hieroglyph"]],
      ["春秋戦国・諸子百家と秦・漢の帝国", ["wh-mid1-qin-han-dynasty", "term-wh-tribute-ritsuryo"]],
      ["魏晋南北朝〜隋・唐の律令と東アジア文化圏", ["wh-mid1-sui-tang-east-asia", "term-wh-tribute-ritsuryo"]],
      ["イスラーム教の成立とウマイヤ朝・アッバース朝", ["wh-mid1-islam-caliphates", "term-wh-five-pillars-jizya"]]
    ], "world-history"],

    // ==================== 世界史：中2（1章・4小単元） ====================
    ["middle-2", "ユーラシアの結びつきと欧米の市民革命・産業革命", [
      ["モンゴル帝国とパクス・モンゴリカ", ["wh-mid2-mongol-pax-mongolica", "term-wh-jamchi-pax-mongolica"]],
      ["大航海時代と価格革命・大西洋三角貿易", ["wh-mid2-age-of-discovery", "term-wh-price-revolution-triangular"]],
      ["フランス革命・人権宣言とナポレオン帝国", ["wh-mid2-french-revolution-napoleon", "term-wh-declaration-of-rights"]],
      ["イギリス産業革命と資本主義・社会主義の誕生", ["wh-mid2-industrial-revolution", "term-wh-enclosure-capitalism"]]
    ], "world-history"],

    // ==================== 世界史：中3（1章・4小単元） ====================
    ["middle-3", "二度の世界大戦・冷戦と現代の国際社会", [
      ["第一次世界大戦・総力戦と国際連盟", ["wh-mid3-world-war-1", "term-wh-total-war-self-determination"]],
      ["第二次世界大戦の勃発と枢軸国・連合国の攻防", ["wh-mid3-world-war-2"]],
      ["東西冷戦の展開と朝鮮戦争・ベトナム戦争", ["wh-mid3-cold-war-conflicts"]],
      ["EU統合・グローバル化と21世紀の国際課題", ["wh-mid3-eu-globalization-21c", "term-wh-non-aligned-maastricht"]]
    ], "world-history"],

    // ==================== 世界史：世界史探究（5章・16小単元） ====================
    ["whistory-inquiry", "古代オリエントと地中海世界", [
      ["古代オリエントの諸民族とアケメネス朝ペルシア", ["wh-inq-ancient-orient-persia"]],
      ["ギリシアのポリス民主政とヘレニズム世界", ["wh-inq-greece-hellenism", "term-wh-polis-democracy"]],
      ["ローマ共和政〜帝政とキリスト教の成立", ["wh-inq-rome-christianity", "term-wh-pax-romana"]]
    ], "world-history"],
    ["whistory-inquiry", "古代インドとシルクロードの東西交流", [
      ["古代インドのカースト・仏教とマウリヤ朝・グプタ朝", ["wh-inq-ancient-india", "term-wh-varna-caste"]],
      ["シルクロードの3大ルートと東西文明の交流", ["wh-inq-silk-road-exchange", "term-wh-silk-road-oasis"]]
    ], "world-history"],
    ["whistory-inquiry", "イスラーム世界と中世ヨーロッパの形成", [
      ["イスラームの商業ネットワーク・科学と知恵の館", ["wh-inq-islam-commerce-science", "term-wh-dhow-karimi"]],
      ["トルコ系イスラーム王朝（セルジューク朝・ティムール朝）", ["wh-inq-turkic-islamic-dynasties"]],
      ["ゲルマン民族移動・フランク王国と封建社会・荘園制", ["wh-inq-medieval-feudal-manor", "term-wh-feudalism-manor"]],
      ["ローマ教皇権の伸長・聖職叙任権闘争と十字軍", ["wh-inq-papacy-crusades", "term-wh-investiture-canossa"]],
      ["中世都市・ギルド・商業ルネサンスと百年戦争", ["wh-inq-medieval-cities-hundred-years", "term-wh-hanseatic-guild"]]
    ], "world-history"],
    ["whistory-inquiry", "ユーラシアの大帝国（明清・オスマン・ムガル）", [
      ["明朝と清朝の統治・海禁政策と銀本位税制", ["wh-inq-ming-qing-empires", "term-wh-haijin-single-whip"]],
      ["オスマン帝国の多民族統治とサファヴィー朝", ["wh-inq-ottoman-safavid", "term-wh-millet-devshirme"]],
      ["ムガル帝国とインド洋海域世界", ["wh-inq-mughal-indian-ocean"]]
    ], "world-history"],
    ["whistory-inquiry", "ルネサンス・宗教改革と主権国家体制", [
      ["イタリア・北方ルネサンスと三大発明", ["wh-inq-renaissance-inventions", "term-wh-humanism-printing"]],
      ["宗教改革（ルター・カルヴァン・イギリス国教会）と三十年戦争", ["wh-inq-reformation-thirty-years", "term-wh-predestination-westphalia"]],
      ["主権国家体制（ウェストファリア条約）と科学革命", ["wh-inq-westphalia-scientific-rev", "term-wh-predestination-westphalia"]]
    ], "world-history"],

    // ==================== 世界史：歴史総合（4章・12小単元） ====================
    ["whistory-modern", "絶対王政と欧米の市民革命", [
      ["ヨーロッパ絶対王政・重商主義と啓蒙専制君主", ["wh-mod-absolutism-mercantilism", "term-wh-mercantilism-divine-right"]],
      ["イギリス革命（清教徒革命・名誉革命・権利の章典）", ["wh-mod-english-revolutions", "term-wh-social-contract-bill-of-rights"]],
      ["アメリカ独立革命と合衆国憲法・三権分立", ["wh-mod-american-revolution", "term-wh-social-contract-bill-of-rights"]]
    ], "world-history"],
    ["whistory-modern", "国民国家の形成と帝国主義・アジアの変容", [
      ["ウィーン体制の崩壊とイタリア・ドイツ統一・アメリカ南北戦争", ["wh-mod-vienna-unification-civil-war"]],
      ["帝国主義とアフリカ分割・アジアの植民地化", ["wh-mod-imperialism-scramble", "term-wh-imperialism-3c-3b"]],
      ["清の動揺（アヘン戦争〜辛亥革命）とアジアの民族運動", ["wh-mod-qing-decline-asia-nationalism"]]
    ], "world-history"],
    ["whistory-modern", "ロシア革命とヴェルサイユ体制・世界恐慌", [
      ["ロシア革命（1917年）とソ連の成立・スターリン体制", ["wh-mod-russian-revolution-ussr"]],
      ["ヴェルサイユ体制・世界恐慌（1929年）とファシズムの台頭", ["wh-mod-versailles-depression-fascism", "term-wh-new-deal-bloc-economy"]]
    ], "world-history"],
    ["whistory-modern", "第二次世界大戦の終結・戦後国際秩序と冷戦の変容", [
      ["ホロコースト・原爆投下と大戦の終結・戦後裁判", ["wh-mod-holocaust-atomic-end-ww2"]],
      ["国際連合・ブレトンウッズ体制と戦後国際秩序", ["wh-mod-un-bretton-woods", "term-wh-bretton-woods-veto"]],
      ["アジア・アフリカの脱植民地化と第三世界（バンドン会議）", ["wh-mod-decolonization-bandung"]],
      ["石油危機・デタント・東欧革命と冷戦終結（1989〜1991）", ["wh-mod-oil-crisis-detente-end-cold-war"]]
    ], "world-history"]
  ];

  (globalThis.TextbookTopics ??= []).push(...topics);

  globalThis.TextbookSources = globalThis.TextbookSources || {};
  globalThis.TextbookSources["world-history"] = [
    { title: "山川出版社『詳説世界史』『歴史総合 近代から現代へ』教科書のご案内", url: "https://www.yamakawa.co.jp/textbook/" },
    { title: "東京書籍『新編 新しい社会 歴史』『世界史探究』『歴史総合』", url: "https://www.tokyo-shoseki.co.jp/textbook/" },
    { title: "帝国書院『社会科 中学生の歴史』『明解 歴史総合』『新詳 世界史探究』", url: "https://www.teikokushoin.co.jp/textbook/" },
    { title: "文部科学省『中学校学習指導要領解説 社会編』", url: "https://www.mext.go.jp/a_menu/shotou/new-cs/1387016.htm" },
    { title: "文部科学省『高等学校学習指導要領解説 地理歴史編』", url: "https://www.mext.go.jp/a_menu/shotou/new-cs/1407074.htm" }
  ];
}

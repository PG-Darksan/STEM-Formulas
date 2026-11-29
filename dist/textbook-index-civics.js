"use strict";
{
  const topics = [
    // ==================== 公共（civics-public：4章・12小単元） ====================
    ["civics-public", "公共の扉・倫理的思考と青年期", [
      ["公共の扉と自立した主体・合意形成", ["civ-pub-public-door", "term-civ-public-sphere"]],
      ["倫理的思考の枠組み（功利主義・義務論・徳倫理・正義論）", ["civ-pub-ethical-frameworks"]],
      ["青年期の課題と自己形成・社会的役割", ["civ-pub-adolescence-identity"]]
    ], "civics"],
    ["civics-public", "立憲主義・日本国憲法と基本的人権", [
      ["立憲主義・法の支配と日本国憲法の三大原則", ["civ-pub-constitutionalism", "term-civ-rule-of-law"]],
      ["平等権・自由権と公共の福祉・違憲審査基準", ["civ-pub-equality-freedom", "term-civ-public-welfare"]],
      ["社会権・参政権・請求権と新しい人権", ["civ-pub-social-new-rights", "term-civ-new-human-rights"]]
    ], "civics"],
    ["civics-public", "民主政治・選挙制度と司法参加", [
      ["国民主権・議院内閣制と三権分立", ["civ-pub-democracy-separation", "term-civ-parliamentary-cabinet"]],
      ["選挙制度（小選挙区比例代表並立制）・政党政治と世論", ["civ-pub-election-parties"]],
      ["司法制度改革・裁判員制度と地方自治の課題", ["civ-pub-justice-local-autonomy", "term-civ-lay-judge-system"]]
    ], "civics"],
    ["civics-public", "市場経済・金融財政と社会保障（公共）", [
      ["市場機構（需要・供給と均衡価格）と市場の失敗", ["civ-pub-market-failure", "term-civ-market-failure"]],
      ["金融の仕組み（日本銀行の金融政策）と財政の3機能", ["civ-pub-finance-fiscal"]],
      ["雇用・労働法制と日本の社会保障制度・少子高齢化", ["civ-pub-labor-welfare", "term-civ-social-security-pillars"]]
    ], "civics"],

    // ==================== 政治・経済（civics-seikei：7章・14小単元） ====================
    ["civics-seikei", "世界の政治体制と日本の統治機構", [
      ["世界の政治制度比較（議院内閣制・大統領制・半大統領制）", ["civ-sk-world-regimes"]],
      ["日本の統治機構（国会・内閣・裁判所と違憲法令審査権）", ["civ-sk-japan-governance", "term-civ-judicial-review"]]
    ], "civics"],
    ["civics-seikei", "選挙・政党政治・地方自治と現代政治", [
      ["選挙制度と一票の格差・政治資金と政党政治", ["civ-sk-election-politics", "term-civ-vote-disparity"]],
      ["地方自治の二元代表制・地方財政と住民直接請求権", ["civ-sk-local-autonomy", "term-civ-direct-demand"]]
    ], "civics"],
    ["civics-seikei", "国際政治・安全保障と国際連合", [
      ["国際法・国際連合（安保理・拒否権・PKO）と集団安全保障", ["civ-sk-un-collective-security", "term-civ-veto-pko"]],
      ["冷戦構造の変遷・核軍縮と現代の地域紛争・安全保障", ["civ-sk-coldwar-disarmament", "term-civ-nuclear-treaties"]]
    ], "civics"],
    ["civics-seikei", "資本主義の変遷・市場機構と国民所得", [
      ["経済学説と資本主義の変遷（スミス・マルクス・ケインズ・新自由主義）", ["civ-sk-capitalism-theories"]],
      ["GDP・国民所得の三面等価と景気循環・物価指数", ["civ-sk-gdp-business-cycle", "term-civ-gdp-three-aspects"]]
    ], "civics"],
    ["civics-seikei", "金融政策・財政政策と日本経済の課題", [
      ["日本銀行の金融政策（公開市場操作・マイナス金利・量的緩和）と信用創造", ["civ-sk-monetary-policy", "term-civ-open-market-credit"]],
      ["財政政策（フィスカルポリシー・ビルトインスタビライザー）・租税と国債", ["civ-sk-fiscal-policy-tax", "term-civ-fiscal-stabilizer"]]
    ], "civics"],
    ["civics-seikei", "労働問題・社会保障と消費者保護", [
      ["労働三法・労働三権と非正規雇用・働き方改革", ["civ-sk-labor-rights-reform", "term-civ-three-labor-laws"]],
      ["社会保障の4本柱（社会保険・公的扶助等）と消費者契約法・PL法", ["civ-sk-welfare-consumer"]]
    ], "civics"],
    ["civics-seikei", "国際経済・為替相場・貿易と地球課題", [
      ["国際収支・変動為替相場制（円高・円安の影響）とブレトンウッズ体制", ["civ-sk-exchange-bop", "term-civ-yen-appreciation-bop"]],
      ["自由貿易（GATT/WTO・EPA/FTA）と南北問題・環境経済", ["civ-sk-free-trade-global"]]
    ], "civics"],

    // ==================== 倫理（civics-ethics：4章・10小単元） ====================
    ["civics-ethics", "青年期の課題と自己形成・心理学", [
      ["エリクソンの発達課題・アイデンティティとモラトリアム", ["civ-eth-erikson-identity", "term-civ-identity-moratorium"]],
      ["フロイトの精神分析・防衛機制とユング・マズロー", ["civ-eth-freud-maslow"]]
    ], "civics"],
    ["civics-ethics", "源流思想（ギリシア哲学・四大宗教・中国思想）", [
      ["古代ギリシア哲学（ソクラテス・プラトン・アリストテレス・ヘレニズム）", ["civ-eth-greek-philosophy", "term-civ-maieutics-idea"]],
      ["仏教・キリスト教・イスラームの根本思想と人間観", ["civ-eth-world-religions", "term-civ-four-noble-truths"]],
      ["中国の諸子百家（儒家・道家・墨家・法家）と朱子学・陽明学", ["civ-eth-chinese-thought", "term-civ-ren-wuwei"]]
    ], "civics"],
    ["civics-ethics", "西洋近現代思想（社会契約・カント・功利主義・実存）", [
      ["近代認識論（経験論・合理論）と社会契約説（ホッブズ・ロック・ルソー）", ["civ-eth-modern-contract", "term-civ-social-contract"]],
      ["カントの義務論・ヘーゲルの弁証法と功利主義（ベンサム・ミル）", ["civ-eth-kant-hegel-util", "term-civ-categorical-imperative"]],
      ["実存主義（キルケゴール・ニーチェ・サルトル）・プラグマティズムと現代正義論（ロールズ・セン）", ["civ-eth-existential-justice", "term-civ-veil-of-ignorance"]]
    ], "civics"],
    ["civics-ethics", "日本の思想と現代の倫理課題（生命・環境・情報）", [
      ["日本の思想史（神道・鎌倉仏教・江戸の儒学/国学・近代思想家）", ["civ-eth-japanese-thought"]],
      ["生命倫理（インフォームドコンセント・脳死）・環境倫理・情報倫理と多文化共生", ["civ-eth-bio-env-info-ethics", "term-civ-informed-consent"]]
    ], "civics"]
  ];

  (globalThis.TextbookTopics = globalThis.TextbookTopics || []).push(...topics);

  globalThis.TextbookSources = globalThis.TextbookSources || {};
  globalThis.TextbookSources["civics"] = [
    { title: "文部科学省『高等学校学習指導要領解説 公民編』", url: "https://www.mext.go.jp/a_menu/shotou/new-cs/1407074.htm" },
    { title: "東京書籍『公共』『政治・経済』『倫理』教科書のご案内", url: "https://ten.tokyo-shoseki.co.jp/text/hs/komin/" },
    { title: "実教出版『公共』『政治・経済』『倫理』教科書のご案内", url: "https://www.jikkyo.co.jp/book/textbook/civics/" },
    { title: "清水書院『高等学校 公共』『政治・経済』『倫理』教科書のご案内", url: "https://www.shimizushoin.co.jp/textbook/" },
    { title: "第一学習社『高等学校 公共』『政治・経済』『倫理』教科書のご案内", url: "https://www.daiichi-g.co.jp/textbook/koumin/" },
    { title: "山川出版社『詳説公共』『詳説政治・経済』『倫理』教科書のご案内", url: "https://www.yamakawa.co.jp/textbook/" },
    { title: "数研出版『新編 公共』『政治・経済』『倫理』教科書のご案内", url: "https://www.chart.co.jp/goods/kyokasho/komin.html" }
  ];
}

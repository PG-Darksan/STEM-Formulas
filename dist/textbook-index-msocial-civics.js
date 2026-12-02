"use strict";
{
  const topics = [
    // ==================== 中学社会（公民）：中3（4章・14小単元） ====================
    ["msocial-civics", "現代社会と文化・日本国憲法と人権", [
      ["現代社会の特色（少子高齢化・情報化・グローバル化）と伝統文化", ["ms-civ-modern-society", "term-ms-civ-aging-globalization"]],
      ["人間の尊重と日本国憲法の三大原則・憲法改正", ["ms-civ-constitution-principles", "term-ms-civ-pacifism-sovereignty"]],
      ["基本的人権（平等権・自由権・社会権）と公共の福祉", ["ms-civ-human-rights", "term-ms-civ-public-welfare"]],
      ["新しい人権（プライバシー権・環境権・知る権利）と参政権・請求権", ["ms-civ-new-rights", "term-ms-civ-new-human-rights"]]
    ], "social-middle"],

    ["msocial-civics", "民主政治と三権分立・選挙・地方自治", [
      ["国会の仕組み（二院制・衆議院の優越）と法律ができるまで", ["ms-civ-diet-lawmaking", "term-ms-civ-house-supremacy"]],
      ["内閣の仕組み（議院内閣制）と行政の役割・行政改革", ["ms-civ-cabinet-parliamentary", "term-ms-civ-parliamentary-cabinet"]],
      ["裁判所の仕組み（三審制・裁判員制度・違憲審査権）と三権分立", ["ms-civ-courts-separation", "term-ms-civ-judicial-review-layjudge"]],
      ["選挙の4原則・小選挙区比例代表並立制と地方自治（直接請求権）", ["ms-civ-election-local", "term-ms-civ-election-direct-demand"]]
    ], "social-middle"],

    ["msocial-civics", "消費生活・市場経済・金融と財政", [
      ["消費生活と契約・消費者保護・流通と企業（株式会社）", ["ms-civ-consumer-enterprise", "term-ms-civ-cooling-off-pl"]],
      ["市場経済の仕組み（需要と供給・均衡価格）と独占禁止法", ["ms-civ-market-price", "term-ms-civ-equilibrium-antitrust"]],
      ["金融と日本銀行の役割・財政と租税（直接税・間接税・累進課税）", ["ms-civ-finance-fiscal", "term-ms-civ-boj-progressive-tax"]]
    ], "social-middle"],

    ["msocial-civics", "労働・社会保障と国際社会・SDGs", [
      ["労働者の権利（労働三権・労働基準法）と社会保障の4本柱", ["ms-civ-labor-welfare", "term-ms-civ-labor-rights-welfare"]],
      ["国際社会と主権国家・国際連合（総会・安全保障理事会・拒否権）", ["ms-civ-intl-un", "term-ms-civ-un-security-council"]],
      ["地球規模の課題（地球環境・南北問題・核兵器・SDGs）と国際協力", ["ms-civ-global-sdgs", "term-ms-civ-sdgs-oda-ngo"]]
    ], "social-middle"]
  ];

  (globalThis.TextbookTopics = globalThis.TextbookTopics || []).push(...topics);

  globalThis.TextbookSources = globalThis.TextbookSources || {};
  const existing = globalThis.TextbookSources["social-middle"] || [];
  const candidates = [
    { title: "東京書籍『新編 新しい社会 地理・歴史・公民』教科書のご案内", url: "https://ten.tokyo-shoseki.co.jp/text/chu/shakai/" },
    { title: "帝国書院『社会科 中学生の公民』教科書のご案内", url: "https://www.teikokushoin.co.jp/textbook/junior_civics/" },
    { title: "教育出版『中学社会 公民』教科書のご案内", url: "https://www.kyoiku-shuppan.co.jp/textbook/chuu/shakai/" },
    { title: "文部科学省『中学校学習指導要領解説 社会編』", url: "https://www.mext.go.jp/a_menu/shotou/new-cs/1387016.htm" }
  ];
  const seenUrls = new Set(existing.map((s) => s.url));
  globalThis.TextbookSources["social-middle"] = existing.concat(
    candidates.filter((s) => !seenUrls.has(s.url))
  );
}

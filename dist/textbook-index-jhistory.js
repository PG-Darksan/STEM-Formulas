"use strict";
{
  const topics = [
    // ==================== 日本史：中1（2章・5小単元） ====================
    ["middle-1", "古代までの日本（旧石器・縄文〜平安）", [
      ["旧石器時代と縄文時代のくらし", ["jh-mid-jomon"]],
      ["飛鳥時代・聖徳太子の政治と大化の改新", ["jh-mid-asuka-taika"]],
      ["平安遷都と藤原氏の摂関政治", ["jh-mid-heian-sekkan", "term-jh-sekkan-seiji"]]
    ], "japanese-history"],
    ["middle-1", "中世の日本（鎌倉幕府と武家社会）", [
      ["鎌倉幕府の成立と御恩・奉公の封建制度", ["jh-mid-kamakura-bakufu", "term-jh-goon-hoko"]],
      ["守護・地頭の設置と武家政権のしくみ", ["jh-mid-kamakura-bakufu", "term-jh-shugo-jito"]]
    ], "japanese-history"],

    // ==================== 日本史：中2（2章・5小単元） ====================
    ["middle-2", "室町幕府と全国統一（室町〜安土桃山）", [
      ["建武の新政・南北朝動乱と室町幕府の成立", ["jh-mid-muromachi-bakufu"]],
      ["織田信長の統一事業と楽市・楽座", ["jh-mid-oda-nobunaga", "term-jh-rakuichi-rakuza"]]
    ], "japanese-history"],
    ["middle-2", "近世の日本（江戸幕府・鎖国・産業経済）", [
      ["江戸幕府の成立と幕藩体制・参勤交代", ["jh-mid-edo-bakuhan", "term-jh-bakuhan-sankin"]],
      ["鎖国体制の完成と四つの口", ["jh-mid-sakoku-ports", "term-jh-sakoku-four-ports"]],
      ["江戸時代の農業革新・五街道と三都の経済", ["jh-mid-edo-industry", "term-jh-santo-kurayashiki"]]
    ], "japanese-history"],

    // ==================== 日本史：中3（2章・5小単元） ====================
    ["middle-3", "近代の日本と世界（明治維新・憲法・戦争）", [
      ["明治維新の五大改革（廃藩置県・学制・徴兵令・地租改正）", ["jh-mid-meiji-reforms", "term-jh-haihan-chiso"]],
      ["自由民権運動と大日本帝国憲法・帝国議会", ["jh-mid-constitution-diet", "term-jh-meiji-constitution"]],
      ["日中戦争・国家総動員法・太平洋戦争と敗戦", ["jh-mid-ww2-japan", "term-jh-kokka-sodoin"]]
    ], "japanese-history"],
    ["middle-3", "現代の日本と世界（戦後改革と日本国憲法）", [
      ["GHQの戦後五大改革と日本国憲法の三大原則", ["jh-mid-postwar-reforms"]],
      ["財閥解体・農地改革と労働三法", ["jh-mid-postwar-reforms", "term-jh-zaibatsu-nochi"]]
    ], "japanese-history"],

    // ==================== 日本史探究（4章・13小単元） ====================
    ["jhistory-inquiry", "原始・古代の国家形成（弥生〜平安）", [
      ["弥生時代・稲作の始まりと邪馬台国", ["jh-yayoi-yamatai"]],
      ["古墳時代・ヤマト政権と氏姓制度", ["jh-kofun-yamato", "term-jh-kofun-shisei"]],
      ["大宝律令と律令国家の機構・税制（租庸調）", ["jh-taiho-ritsuryo", "term-jh-handen-soyocho"]],
      ["奈良時代の政治と土地制度の変遷（墾田永年私財法）", ["jh-nara-land-system", "term-jh-konden-shoen"]],
      ["飛鳥文化・白鳳文化・天平文化の特色", ["jh-asuka-hakuho-tenpyo"]],
      ["院政・寄進地系荘園と武士の台頭", ["jh-insei-shoen-bushi", "term-jh-kishin-shoen"]],
      ["国風文化（かな文字・寝殿造・浄土教）", ["jh-kokufu-culture"]]
    ], "japanese-history"],
    ["jhistory-inquiry", "中世社会の展開（鎌倉・室町・戦国）", [
      ["承久の乱と執権政治・御成敗式目", ["jh-jokyu-shikken", "term-jh-goseibai-shikimoku"]],
      ["元寇（文永・弘安の役）と鎌倉幕府の衰退", ["jh-genko-decline"]],
      ["鎌倉新仏教6宗派と鎌倉文化", ["jh-kamakura-buddhism"]],
      ["日明貿易（勘合貿易）・惣村の一揆と応仁の乱", ["jh-kango-ikki-onin", "term-jh-kango-boeki", "term-jh-ikki-soson"]],
      ["北山文化・東山文化と戦国大名の分国法", ["jh-kitayama-higashiyama"]]
    ], "japanese-history"],
    ["jhistory-inquiry", "織豊政権と近世幕藩体制の展開", [
      ["豊臣秀吉の全国統一（太閤検地・刀狩・朝鮮出兵）", ["jh-toyotomi-hideyoshi", "term-jh-taiko-kenchi"]],
      ["南蛮貿易と安土桃山文化の特色", ["jh-nanban-momoyama"]],
      ["享保・寛政・天保の三大改革と田沼時代", ["jh-three-reforms", "term-jh-kabunakama-tenpo"]]
    ], "japanese-history"],
    ["jhistory-inquiry", "近世の文化と学問（元禄・化政・国学・蘭学）", [
      ["元禄文化（上方・町人文化）と儒学の展開", ["jh-genroku-culture"]],
      ["化政文化（江戸中心）と国学・蘭学の発達", ["jh-kasei-culture", "term-jh-kokugaku-rangaku"]]
    ], "japanese-history"],

    // ==================== 歴史総合（日本）（2章・10小単元） ====================
    ["jhistory-modern", "近代化と国際秩序の変化（幕末・明治）", [
      ["幕府の外交・財政危機と異国船打払令・アヘン戦争", ["jh-bakufu-diplomatic-crisis"]],
      ["ペリー来航・日米和親/修好通商条約と不平等条約", ["jh-perry-treaties", "term-jh-unequal-treaties"]],
      ["薩長同盟・大政奉還・王政復古と戊辰戦争", ["jh-satcho-boshin", "term-jh-taisei-hokan"]],
      ["条約改正と富国強兵・殖産興業", ["jh-treaty-revision-industry"]],
      ["日清戦争・三国干渉と韓国併合", ["jh-sino-japanese-war", "term-jh-sangoku-kansho"]],
      ["日露戦争・ポーツマス条約と日本の産業革命", ["jh-russo-japanese-war"]]
    ], "japanese-history"],
    ["jhistory-modern", "大衆化・総力戦と戦後現代の日本", [
      ["第一次世界大戦と大正デモクラシー・普通選挙法と治安維持法", ["jh-taisho-democracy", "term-jh-minponshugi"]],
      ["昭和恐慌・満州事変と政党政治の終焉", ["jh-showa-manchuria"]],
      ["サンフランシスコ平和条約・55年体制と高度経済成長", ["jh-sf-treaty-growth", "term-jh-55-system"]],
      ["石油危機・バブル経済・冷戦後の日本と現代課題", ["jh-oil-shock-modern"]]
    ], "japanese-history"]
  ];

  (globalThis.TextbookTopics = globalThis.TextbookTopics || []).push(...topics);

  globalThis.TextbookSources = globalThis.TextbookSources || {};
  globalThis.TextbookSources["japanese-history"] = [
    { title: "東京書籍『新編 新しい社会 歴史』教科書のご案内", url: "https://ten.tokyo-shoseki.co.jp/text/chu/shakai/" },
    { title: "帝国書院『社会科 中学生の歴史』教科書のご案内", url: "https://www.teikokushoin.co.jp/textbook/junior_history/" },
    { title: "山川出版社『詳説日本史（日本史探究）』『歴史総合 近代から現代へ』", url: "https://www.yamakawa.co.jp/textbook/" },
    { title: "文部科学省『中学校学習指導要領解説 社会編』", url: "https://www.mext.go.jp/a_menu/shotou/new-cs/1387016.htm" },
    { title: "文部科学省『高等学校学習指導要領解説 地理歴史編』", url: "https://www.mext.go.jp/a_menu/shotou/new-cs/1407074.htm" }
  ];
}

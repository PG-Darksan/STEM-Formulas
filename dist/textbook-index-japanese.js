"use strict";
{
  const topics = [
    // ==================== 国語：中1（2章・4小単元） ====================
    ["middle-1", "中1 定番小説・随筆を読む", [
      ["『少年の日の思い出』（ヘルマン・ヘッセ）", ["jp-work-shounen"]],
      ["『字のない葉書』（向田邦子）", ["jp-work-hagaki"]]
    ], "japanese"],
    ["middle-1", "中1 言葉の単位と10品詞", [
      ["文節・単語の区切りと文の成分", ["jp-gram-bunsetsu"]],
      ["現代語10品詞の分類（自立語・付属語）", ["jp-gram-hinshi"]]
    ], "japanese"],

    // ==================== 国語：中2（2章・5小単元） ====================
    ["middle-2", "中2 定番小説・表現技法を味わう", [
      ["『走れメロス』（太宰治）", ["jp-work-melos"]],
      ["『盆土産』（三浦哲郎）", ["jp-work-bonmiyage"]],
      ["表現技法まとめ（比喩・擬人法・倒置・対句など）", ["jp-expr-rhetoric"]]
    ], "japanese"],
    ["middle-2", "中2 動詞の活用と識別攻略", [
      ["口語動詞の活用5種類と活用形6つ", ["jp-gram-verb"]],
      ["識別が狙われる語（ない・れる/られる・そうだ等）", ["jp-gram-jodoushi"]]
    ], "japanese"],

    // ==================== 国語：中3（1章・3小単元） ====================
    ["middle-3", "中3 定番小説と現代詩の鑑賞", [
      ["『故郷』（魯迅）", ["jp-work-kokyo", "term-jp-symbol"]],
      ["『握手』（井上ひさし）と『夏の葬列』（山川方夫）", ["jp-work-akushu", "jp-work-natsu", "term-jp-narrator"]],
      ["現代詩の分類と象徴・リズムの鑑賞", ["jp-expr-poetry", "term-jp-symbol"]]
    ], "japanese"],

    // ==================== 国語：高校 現代文（2章・6小単元） ====================
    ["japanese-modern", "現代文：定番近代小説を読む", [
      ["『羅生門』（芥川龍之介）と『檸檬』（梶井基次郎）", ["jp-work-rashomon", "jp-work-lemon", "term-jp-modern-ego"]],
      ["『こころ』（夏目漱石）と『舞姫』（森鷗外）", ["jp-work-kokoro", "jp-work-maihime", "term-jp-modern-ego"]],
      ["『山月記』（中島敦）", ["jp-work-sangetsuki", "term-jp-modern-ego"]]
    ], "japanese"],
    ["japanese-modern", "現代文：評論読解と近代短歌・俳句", [
      ["『水の東西』（山崎正和）と二項対立の読解", ["jp-work-mizu", "jp-mod-binary", "term-jp-binary"]],
      ["評論の抽象と具体・接続語・指示語と頻出テーマ", ["jp-mod-logic", "jp-mod-themes", "term-jp-bunsatsu"]],
      ["短歌の形式・近代歌人と俳句・季語・切れ字", ["jp-expr-tanka", "jp-expr-haiku", "term-jp-kireji-kigo"]]
    ], "japanese"],

    // ==================== 国語：高校 古文・文学史（4章・14小単元） ====================
    ["japanese-classic", "古典文学史①：奈良・平安の古典作品", [
      ["上代文学：『古事記』『日本書紀』『風土記』と『万葉集』", ["jp-cls-01-kojiki", "jp-cls-02-manyoshu", "term-jp-masurao-taoyame"]],
      ["平安前期：『竹取物語』『伊勢物語』と『古今和歌集』『土佐日記』", ["jp-cls-03-taketori-ise", "jp-cls-04-kokin-tosa", "term-jp-utamonogatari"]],
      ["平安中期：女流日記・『枕草子』・『源氏物語』", ["jp-cls-05-kagero-sarashina", "jp-cls-06-makura", "jp-cls-07-genji", "term-jp-jisho", "term-jp-okashi", "term-jp-mono-no-aware"]],
      ["平安後期：『大鏡』と『今昔物語集』", ["jp-cls-08-okagami-konjaku", "term-jp-kidentai", "term-jp-setsuwa"]]
    ], "japanese"],
    ["japanese-classic", "古典文学史②：鎌倉・室町・江戸の古典作品", [
      ["鎌倉前期：『新古今和歌集』と『方丈記』", ["jp-cls-09-shinkokin-hojoki", "term-jp-yugen", "term-jp-mujo", "term-jp-zuihitsu"]],
      ["鎌倉中〜末期：『平家物語』と『徒然草』", ["jp-cls-10-heike-tsurezure", "term-jp-gunki", "term-jp-mujo"]],
      ["室町時代：能・狂言（『風姿花伝』）・御伽草子・連歌", ["jp-cls-11-noh-otogi", "term-jp-mugen-noh"]],
      ["江戸時代：元禄の三巨匠と江戸後期の小説・国学", ["jp-cls-12-edo-classics", "term-jp-wabisabi", "term-jp-ukiyozoshi"]]
    ], "japanese"],
    ["japanese-classic", "古文文法：仮名遣い・用言・助動詞と識別", [
      ["歴史的仮名遣いと古文用言（動詞9種・形容詞・形容動詞）", ["jp-cgram-kana", "jp-cgram-yogen"]],
      ["重要古文助動詞①（過去・完了・推量）と②（打消・る/らる・す/さす・なり）", ["jp-cgram-aux1", "jp-cgram-aux2"]],
      ["頻出の識別（ぬ・ね・に・なり・る・なむ）完全攻略", ["jp-cgram-shikibetsu"]]
    ], "japanese"],
    ["japanese-classic", "古文文法：係り結び・敬語・和歌の修辞", [
      ["係り結びの法則と結びの省略・結びの流れ", ["jp-cgram-kakarimusubi", "term-jp-kakarimusubi"]],
      ["古文の敬語（尊敬・謙譲・丁寧）と二方面敬語", ["jp-cgram-keigo"]],
      ["和歌の修辞法（枕詞・序詞・掛詞・縁語・本歌取り）", ["jp-cgram-waka", "term-jp-kakekotoba", "term-jp-honkadori"]]
    ], "japanese"],

    // ==================== 国語：高校 漢文（1章・3小単元） ====================
    ["japanese-kanbun", "漢文：訓読・重要句法と漢詩の名作", [
      ["返り点・書き下し文と再読文字・置字", ["jp-kan-kaeriten", "jp-kan-saidoku", "term-jp-saidokumoji"]],
      ["否定・疑問・反語と6大重要句法（使役・受身・比較・抑揚・限定・仮定）", ["jp-kan-neg-q", "jp-kan-syntax"]],
      ["漢詩の形式（絶句・律詩・押韻・対句）と盛唐の代表作", ["jp-kan-kanshi-form", "jp-kan-kanshi-works", "term-jp-oiin", "term-jp-tsuiku"]]
    ], "japanese"]
  ];

  (globalThis.TextbookTopics ??= []).push(...topics);

  globalThis.TextbookSources = globalThis.TextbookSources || {};
  globalThis.TextbookSources.japanese = [
    { title: "光村図書『国語』中学校教科書のご案内", url: "https://www.mitsumura-tosho.co.jp/kyokasho/c-kokugo" },
    { title: "東京書籍『新しい国語』中学校教科書", url: "https://ten.tokyo-shoseki.co.jp/text/chu/kokugo/" },
    { title: "筑摩書房『現代の国語』『言語文化』『文学国語』教科書", url: "https://www.chikumashobo.co.jp/kyoukasho/" },
    { title: "明治書院『精選 言語文化』『精選 古典探究』教科書", url: "https://www.meijishoin.co.jp/textbook/" },
    { title: "文部科学省『中学校学習指導要領解説 国語編』", url: "https://www.mext.go.jp/a_menu/shotou/new-cs/1387016.htm" },
    { title: "文部科学省『高等学校学習指導要領解説 国語編』", url: "https://www.mext.go.jp/a_menu/shotou/new-cs/1407074.htm" }
  ];
}

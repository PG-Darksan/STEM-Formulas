"use strict";
{
  const topics = [
    // ==================== 中1（1章・5小単元） ====================
    ["middle-1", "英語の基本語順・品詞と基本時制", [
      ["be動詞・一般動詞と英語の基本語順", ["eng-mid1-be-verb-order", "term-eng-svocm"]],
      ["否定文・疑問文・命令文・感嘆文の作り方", ["eng-mid1-sentence-types"]],
      ["名詞（可算・不可算）・代名詞・冠詞のルール", ["eng-mid1-nouns-pronouns-articles", "term-eng-countable"]],
      ["形容詞・副詞の働きと修飾の語順", ["eng-mid1-adj-adv-mod", "term-eng-parts-of-speech"]],
      ["現在形・過去形・未来表現・進行形", ["eng-mid1-tenses-basic"]]
    ], "english"],

    // ==================== 中2（2章・5小単元） ====================
    ["middle-2", "助動詞・不定詞・動名詞（中2文法）", [
      ["基本助動詞（can / may / must / should）と推量", ["eng-mid2-modals-basic", "term-eng-modal-nuance"]],
      ["to不定詞の3用法（名詞・形容詞・副詞的用法）", ["eng-mid2-infinitive-3uses"]],
      ["動名詞の基本とto不定詞との使い分け", ["eng-mid2-gerund-vs-inf"]]
    ], "english"],
    ["middle-2", "比較表現と接続詞（中2文法）", [
      ["原級比較（as 〜 as）と倍数表現", ["eng-mid2-comparison-as", "term-eng-comparative-target"]],
      ["等位接続詞・従位接続詞と前置詞との対比", ["eng-mid2-conjunctions", "term-eng-conjunction-vs-prep"]]
    ], "english"],

    // ==================== 中3（1章・4小単元） ====================
    ["middle-3", "現在完了・分詞・関係代名詞・仮定法（中3文法）", [
      ["現在完了の3用法と完了相のコアイメージ", ["eng-mid3-present-perfect", "term-eng-aspect-perfect"]],
      ["現在分詞・過去分詞の名詞修飾と感情動詞", ["eng-mid3-participle-mod", "term-eng-participle-emotion"]],
      ["関係代名詞（who / which / that）の主格・目的格・所有格", ["eng-mid3-relative-basic", "term-eng-antecedent", "term-eng-relative-omission"]],
      ["仮定法過去（現在の事実に反する仮定）", ["eng-mid3-subjunctive-past"]]
    ], "english"],

    // ==================== 高校英語（基礎・文法）（4章・16小単元） ====================
    ["english-basic", "文の要素と5文型（SV〜SVOC）", [
      ["句と節の違い・文の5要素（S/V/O/C/M）", ["eng-basic-phrases-clauses", "term-eng-phrase-clause"]],
      ["5文型の全体像と見分け方・自動詞と他動詞", ["eng-basic-5patterns-overview", "term-eng-vi-vt"]],
      ["第1文型（SV）と There is 構文", ["eng-basic-sv"]],
      ["第2文型（SVC）と連結動詞（S = C）", ["eng-basic-svc"]],
      ["第3文型（SVO）と紛らわしい他動詞", ["eng-basic-svo"]],
      ["第4文型（SVOO）と第3文型への書き換え", ["eng-basic-svoo"]],
      ["第5文型（SVOC）と使役動詞・知覚動詞", ["eng-basic-svoc", "term-eng-causative-perception"]]
    ], "english"],
    ["english-basic", "時制の体系と完了形・時制の一致", [
      ["過去完了・未来完了・完了進行形と状態動詞", ["eng-basic-perfect-adv", "term-eng-stative-verb"]],
      ["時制の一致と時・条件の副詞節（現在形で未来）", ["eng-basic-tense-agreement"]]
    ], "english"],
    ["english-basic", "受動態と助動詞の発展表現", [
      ["受動態の基本・群動詞・第4/5文型の受動態", ["eng-basic-passive", "term-eng-phrasal-verb"]],
      ["助動詞 + have + 過去分詞（推量・後悔）", ["eng-basic-modal-have-pp"]],
      ["重要助動詞表現（used to / had better / would rather）", ["eng-basic-modal-idioms"]]
    ], "english"],
    ["english-basic", "準動詞の発展と比較構文の総整理", [
      ["不定詞の意味上の主語・疑問詞+to・too〜to / enough to", ["eng-basic-inf-subject-too", "term-eng-logical-subject", "term-eng-bare-infinitive"]],
      ["不定詞・動名詞の完了形・受動態と慣用表現", ["eng-basic-verbal-tense-voice", "term-eng-verbal"]],
      ["比較級・最上級と than any other / no other 書き換え", ["eng-basic-comp-super", "term-eng-latin-comparative"]],
      ["比較の重要構文（the 比較級 / no more than / not more than）", ["eng-basic-comp-idioms"]]
    ], "english"],

    // ==================== 高校英語（発展・構文）（4章・12小単元） ====================
    ["english-advanced", "分詞の構文と分詞構文", [
      ["知覚動詞・使役動詞の分詞と付帯状況の with + O + 分詞", ["eng-adv-participle-svoc-with"]],
      ["分詞構文の作り方と5つの意味", ["eng-adv-participle-clause"]],
      ["完了・受動・独立分詞構文と懸垂分詞の回避", ["eng-adv-participle-advanced", "term-eng-dangling-participle"]]
    ], "english"],
    ["english-advanced", "関係代名詞の発展・複合関係詞・関係副詞", [
      ["関係代名詞 what と前置詞 + 関係代名詞", ["eng-adv-rel-what-prep"]],
      ["非制限用法（カンマ付き）と複合関係詞（-ever）", ["eng-adv-rel-nonrestrictive", "term-eng-compound-relative"]],
      ["関係副詞（where / when / why / how）と関係代名詞の見分け", ["eng-adv-rel-adverb"]]
    ], "english"],
    ["english-advanced", "仮定法の発展と倒置・慣用表現", [
      ["仮定法過去完了と混合仮定法（過去→現在）", ["eng-adv-subjunctive-past-perf", "term-eng-subjunctive-mood"]],
      ["I wish / as if / It is time の仮定法", ["eng-adv-subjunctive-wish-asif"]],
      ["if の省略（倒置）と without / but for / if it were not for", ["eng-adv-subjunctive-inversion"]]
    ], "english"],
    ["english-advanced", "前置詞のコアと強調・倒置・話法・特殊構文", [
      ["主要前置詞のコアイメージ（at / on / in / by / for / with / to）", ["eng-adv-prepositions-core"]],
      ["強調構文（It is 〜 that）と否定語の倒置", ["eng-adv-cleft-inversion", "term-eng-dummy-it", "term-eng-inversion-types"]],
      ["無生物主語・話法（直接・間接話法）・省略", ["eng-adv-inanimate-narration"]]
    ], "english"]
  ];

  (globalThis.TextbookTopics = globalThis.TextbookTopics || []).push(...topics);

  globalThis.TextbookSources = globalThis.TextbookSources || {};
  globalThis.TextbookSources.english = [
    { title: "東京書籍『NEW HORIZON English Course』年間指導計画", url: "https://ten.tokyo-shoseki.co.jp/text/chu/eigo/" },
    { title: "三省堂『NEW CROWN English Series』中学校英語", url: "https://tb.sanseido-publ.co.jp/j-school/js-english/" },
    { title: "啓林館『Vision Quest / LANDMARK』高等学校英語", url: "https://www.shinko-keirin.co.jp/keirinkan/kou/english/" },
    { title: "数研出版『BIG DIPPER / EARTHRISE』高等学校英語", url: "https://www.chart.co.jp/kyokasho/22kou/eigo/" },
    { title: "文部科学省『中学校学習指導要領解説 外国語編』", url: "https://www.mext.go.jp/a_menu/shotou/new-cs/1387016.htm" },
    { title: "文部科学省『高等学校学習指導要領解説 外国語編・英語編』", url: "https://www.mext.go.jp/a_menu/shotou/new-cs/1407074.htm" }
  ];
}

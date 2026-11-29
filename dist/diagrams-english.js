"use strict";
{
  globalThis.FormulaDiagrams = globalThis.FormulaDiagrams || {};

  Object.assign(globalThis.FormulaDiagrams, {
    // ==================== 中1（5図） ====================

    // 1. be動詞と一般動詞・英語の基本語順
    "eng-mid1-be-verb-order": {
      caption: "英語は「主語 → 動詞 → 相手・状態 → 場所 → 時」の順。動詞は be動詞（＝）と一般動詞（動作）の2系統。",
      shapes: [
        ["text", 240, 20, "英語の基本語順（左から右へ並べる）", "muted", 13, "center"],
        ["rect", 18, 38, 76, 46, "blue", "blue-fill"],
        ["text", 56, 54, "S 主語", "blue", 13, "center"],
        ["text", 56, 72, "Ken", "text", 12, "center"],

        ["arrow", 98, 61, 112, 61, "muted"],

        ["rect", 116, 38, 84, 46, "amber", "amber-fill"],
        ["text", 158, 54, "V 動詞", "amber", 13, "center"],
        ["text", 158, 72, "plays", "text", 12, "center"],

        ["arrow", 204, 61, 218, 61, "muted"],

        ["rect", 222, 38, 82, 46, "teal", "teal-fill"],
        ["text", 263, 54, "相手・モノ", "teal", 12, "center"],
        ["text", 263, 72, "soccer", "text", 12, "center"],

        ["arrow", 308, 61, 322, 61, "muted"],

        ["rect", 326, 38, 64, 46, "purple", "purple-fill"],
        ["text", 358, 54, "場所", "purple", 12, "center"],
        ["text", 358, 72, "in park", "text", 12, "center"],

        ["arrow", 394, 61, 404, 61, "muted"],

        ["rect", 408, 38, 56, 46, "green", "green-fill"],
        ["text", 436, 54, "時", "green", 12, "center"],
        ["text", 436, 72, "daily", "text", 12, "center"],

        // 下段：be動詞 vs 一般動詞
        ["rect", 24, 110, 204, 86, "blue", "blue-fill"],
        ["text", 126, 128, "be動詞（＝・存在）", "blue", 13, "center"],
        ["text", 126, 152, "I am / You are / He is", "text", 12, "center"],
        ["text", 126, 176, "He is a student.（彼＝生徒）", "muted", 12, "center"],

        ["rect", 252, 110, 204, 86, "amber", "amber-fill"],
        ["text", 354, 128, "一般動詞（動作・状態）", "amber", 13, "center"],
        ["text", 354, 152, "play / study / like / have", "text", 12, "center"],
        ["text", 354, 176, "三単現なら -s / -es！", "rose", 12, "center"]
      ]
    },

    // 2. 否定文・疑問文・命令文・感嘆文
    "eng-mid1-sentence-types": {
      caption: "否定・疑問は「be動詞・助動詞」か「一般動詞（do/does/did）」かで作り方が分かれる。感嘆文は名詞の有無で What / How。",
      shapes: [
        // 上段：否定・疑問の分岐
        ["rect", 20, 18, 212, 92, "blue", "blue-fill"],
        ["text", 126, 36, "be動詞・助動詞グループ", "blue", 13, "center"],
        ["text", 126, 60, "否定：be / can + not", "text", 12, "center"],
        ["text", 126, 82, "疑問：Be / Can を先頭へ", "text", 12, "center"],
        ["text", 126, 100, "Is he busy? / Can you swim?", "muted", 12, "center"],

        ["rect", 248, 18, 212, 92, "amber", "amber-fill"],
        ["text", 354, 36, "一般動詞グループ", "amber", 13, "center"],
        ["text", 354, 60, "否定：do/does/did not + 原形", "text", 12, "center"],
        ["text", 354, 82, "疑問：Do/Does/Did + S + 原形?", "text", 12, "center"],
        ["text", 354, 100, "Did she visit Kyoto?", "rose", 12, "center"],

        // 下段：命令文と感嘆文
        ["rect", 20, 126, 196, 76, "teal", "teal-fill"],
        ["text", 118, 144, "命令文（You を省略）", "teal", 13, "center"],
        ["text", 118, 166, "肯定：動詞の原形〜!", "text", 12, "center"],
        ["text", 118, 188, "禁止：Don't + 原形!", "rose", 12, "center"],

        ["rect", 232, 126, 228, 76, "purple", "purple-fill"],
        ["text", 346, 144, "感嘆文（名詞の有無で決める）", "purple", 13, "center"],
        ["text", 346, 166, "名詞あり → What (a) 形 + 名!", "green", 12, "center"],
        ["text", 346, 188, "名詞なし → How 形 / 副!", "amber", 12, "center"]
      ]
    },

    // 3. 名詞（可算・不可算）・代名詞・冠詞
    "eng-mid1-nouns-pronouns-articles": {
      caption: "名詞は可算（数えられる）と不可算（形が決まらない）に二分。冠詞 a/an は不特定の1つ、the は特定。",
      shapes: [
        // 上段：可算 vs 不可算
        ["rect", 20, 18, 210, 82, "teal", "teal-fill"],
        ["text", 125, 36, "可算名詞（1, 2, 3...）", "teal", 13, "center"],
        ["text", 125, 58, "単数：a / an / the が必須", "text", 12, "center"],
        ["text", 125, 78, "複数：books / apples (-s)", "muted", 12, "center"],

        ["rect", 250, 18, 210, 82, "rose", "rose-fill"],
        ["text", 355, 36, "不可算名詞（a/an・-s不可）", "rose", 13, "center"],
        ["text", 355, 58, "water / advice / information", "text", 12, "center"],
        ["text", 355, 78, "単位：a glass of water", "muted", 12, "center"],

        // 下段：冠詞と代名詞格変化
        ["rect", 20, 114, 210, 90, "blue", "blue-fill"],
        ["text", 125, 132, "冠詞 a / an と the", "blue", 13, "center"],
        ["circle", 62, 164, 14, "amber", "amber-fill"],
        ["text", 62, 164, "a", "amber", 13, "center"],
        ["text", 144, 158, "どれでも1つ（母音音はan）", "text", 12, "center"],
        ["circle", 62, 190, 11, "green", "green-fill"],
        ["text", 62, 190, "the", "green", 12, "center"],
        ["text", 144, 188, "特定できるもの（共通認識）", "text", 12, "center"],

        ["rect", 250, 114, 210, 90, "purple", "purple-fill"],
        ["text", 355, 132, "代名詞の4変化（格）", "purple", 13, "center"],
        ["text", 355, 154, "主格(S)  所有格  目的格(O) 所有代", "muted", 12, "center"],
        ["text", 355, 174, "I → my → me → mine", "text", 12, "center"],
        ["text", 355, 192, "he → his → him → his", "text", 12, "center"]
      ]
    },

    // 4. 形容詞・副詞のはたらきと修飾の語順
    "eng-mid1-adj-adv-mod": {
      caption: "形容詞は「名詞だけ」を修飾または補語Cに。副詞は「名詞以外（動詞・形容詞・副詞・文）」を修飾する。",
      shapes: [
        // 左：形容詞
        ["rect", 20, 18, 210, 112, "green", "green-fill"],
        ["text", 125, 36, "形容詞（Adjective）", "green", 14, "center"],
        ["rect", 34, 52, 68, 28, "green", "transparent"],
        ["text", 68, 66, "tall", "green", 13, "center"],
        ["arrow", 104, 66, 134, 66, "green"],
        ["rect", 138, 52, 78, 28, "blue", "blue-fill"],
        ["text", 177, 66, "名詞 boy", "blue", 12, "center"],
        ["text", 125, 96, "①名詞を修飾（-thing は後ろ）", "text", 12, "center"],
        ["text", 125, 116, "②補語 C：He is tall.", "muted", 12, "center"],

        // 右：副詞
        ["rect", 250, 18, 210, 112, "purple", "purple-fill"],
        ["text", 355, 36, "副詞（Adverb）", "purple", 14, "center"],
        ["rect", 264, 52, 68, 28, "purple", "transparent"],
        ["text", 298, 66, "very", "purple", 13, "center"],
        ["arrow", 334, 66, 362, 66, "purple"],
        ["rect", 366, 52, 82, 28, "amber", "amber-fill"],
        ["text", 407, 66, "動詞/形/副", "amber", 12, "center"],
        ["text", 355, 96, "名詞以外はぜんぶ副詞！", "text", 12, "center"],
        ["text", 355, 116, "run fast / very tall", "muted", 12, "center"],

        // 下段：頻度副詞の位置
        ["rect", 20, 144, 440, 60, "amber", "amber-fill"],
        ["text", 240, 162, "頻度副詞の位置（always / often / never）", "amber", 13, "center"],
        ["text", 135, 186, "be・助動詞 の後ろ：is always", "blue", 12, "center"],
        ["line", 244, 174, 244, 198, "dim"],
        ["text", 355, 186, "一般動詞 の前：always plays", "teal", 12, "center"]
      ]
    },

    // 5. 現在形・過去形・未来表現・進行形
    "eng-mid1-tenses-basic": {
      caption: "現在形は「過去〜現在〜未来の習慣・真理」、進行形は「その瞬間の途中」を表す。",
      shapes: [
        // 時間軸
        ["arrow", 36, 98, 446, 98, "muted"],
        ["text", 454, 98, "時", "muted", 12, "center"],
        ["line", 110, 88, 110, 108, "dim"],
        ["line", 240, 84, 240, 112, "teal"],
        ["line", 370, 88, 370, 108, "dim"],
        ["text", 110, 122, "過去", "muted", 13, "center"],
        ["text", 240, 124, "現在 (Now)", "teal", 13, "center"],
        ["text", 370, 122, "未来", "muted", 13, "center"],

        // 過去形（点）
        ["circle", 110, 98, 7, "amber", "amber"],
        ["text", 110, 68, "過去形 (-ed)", "amber", 13, "center"],
        ["text", 110, 50, "過去の一時点", "muted", 12, "center"],

        // 現在形（広い帯）
        ["rect", 156, 20, 168, 26, "blue", "blue-fill"],
        ["text", 240, 33, "現在形：習慣・状態・真理", "blue", 12, "center"],
        ["dash", 156, 48, 156, 94, "blue"],
        ["dash", 324, 48, 324, 94, "blue"],

        // 現在進行形（今の一点の波）
        ["circle", 240, 98, 11, "teal", "teal-fill"],
        ["text", 240, 72, "進行形 (be+-ing)", "teal", 12, "center"],

        // 未来表現
        ["circle", 370, 98, 7, "purple", "purple"],
        ["text", 370, 68, "will / be going to", "purple", 12, "center"],
        ["text", 370, 50, "意志・予定・予測", "muted", 12, "center"],

        // 下段の注意点
        ["rect", 34, 146, 412, 54, "rose", "rose-fill"],
        ["text", 240, 164, "will ＝ その場の意志・予測 ／ be going to ＝ 前からの予定・兆候", "text", 12, "center"],
        ["text", 240, 186, "注意：状態動詞（know / like / belong）は原則進行形にしない！", "rose", 12, "center"]
      ]
    },

    // ==================== 中2（5図） ====================

    // 6. 基本助動詞（can / may / must / should）
    "eng-mid2-modals-basic": {
      caption: "助動詞＋動詞の原形。特に must not（禁止）と don't have to（不必要）、推量 must と cannot の対比が最重要。",
      shapes: [
        // 上部骨格
        ["rect", 46, 16, 70, 32, "blue", "blue-fill"],
        ["text", 81, 32, "S 主語", "blue", 13, "center"],
        ["text", 130, 32, "+", "muted", 14, "center"],
        ["rect", 146, 16, 130, 32, "purple", "purple-fill"],
        ["text", 211, 32, "助動詞 (can/must)", "purple", 12, "center"],
        ["text", 290, 32, "+", "muted", 14, "center"],
        ["rect", 306, 16, 128, 32, "amber", "amber-fill"],
        ["text", 370, 32, "動詞の原形！", "amber", 13, "center"],

        // 中段：義務のズレ
        ["rect", 20, 64, 212, 66, "rose", "rose-fill"],
        ["text", 126, 82, "must not ＝ 禁止", "rose", 13, "center"],
        ["text", 126, 102, "「〜してはいけない」", "text", 12, "center"],
        ["text", 126, 118, "You must not smoke.", "muted", 12, "center"],

        ["rect", 248, 64, 212, 66, "teal", "teal-fill"],
        ["text", 354, 82, "don't have to ＝ 不必要", "teal", 13, "center"],
        ["text", 354, 102, "「〜する必要はない」", "text", 12, "center"],
        ["text", 354, 118, "You don't have to hurry.", "muted", 12, "center"],

        // 下段：推量の確信度バー
        ["text", 240, 148, "推量の確信度スケール", "amber", 13, "center"],
        ["arrow", 50, 174, 430, 174, "amber"],
        ["circle", 90, 174, 6, "rose", "rose"],
        ["circle", 240, 174, 6, "amber", "amber"],
        ["circle", 390, 174, 6, "green", "green"],
        ["text", 90, 196, "cannot (0%:はずがない)", "rose", 12, "center"],
        ["text", 240, 196, "may (50%:かも)", "amber", 12, "center"],
        ["text", 390, 196, "must (95%:にちがいない)", "green", 12, "center"]
      ]
    },

    // 7. to不定詞の3用法
    "eng-mid2-infinitive-3uses": {
      caption: "「to + 動詞の原形」は文中の位置によって名詞・形容詞・副詞の3つの品詞に変身する。",
      shapes: [
        // 中心ハブ
        ["rect", 156, 14, 168, 38, "amber", "amber-fill"],
        ["text", 240, 33, "to + 動詞の原形", "amber", 15, "center"],

        // 3方向矢印
        ["arrow", 190, 54, 88, 86, "blue"],
        ["arrow", 240, 54, 240, 86, "green"],
        ["arrow", 290, 54, 392, 86, "purple"],

        // ①名詞的用法
        ["rect", 16, 90, 140, 114, "blue", "blue-fill"],
        ["text", 86, 108, "①名詞的用法", "blue", 13, "center"],
        ["text", 86, 130, "「〜すること」", "text", 13, "center"],
        ["text", 86, 154, "S・O・C になる", "muted", 12, "center"],
        ["text", 86, 176, "want to go", "teal", 12, "center"],
        ["text", 86, 194, "It is fun to ~", "teal", 12, "center"],

        // ②形容詞的用法
        ["rect", 170, 90, 140, 114, "green", "green-fill"],
        ["text", 240, 108, "②形容詞的用法", "green", 13, "center"],
        ["text", 240, 130, "「〜するための」", "text", 13, "center"],
        ["text", 240, 154, "前の名詞を修飾", "muted", 12, "center"],
        ["text", 240, 176, "water to drink", "teal", 12, "center"],
        ["text", 240, 194, "a chair to sit on", "rose", 12, "center"],

        // ③副詞的用法
        ["rect", 324, 90, 140, 114, "purple", "purple-fill"],
        ["text", 394, 108, "③副詞的用法", "purple", 13, "center"],
        ["text", 394, 130, "目的・原因・結果", "text", 12, "center"],
        ["text", 394, 154, "文に意味を足す", "muted", 12, "center"],
        ["text", 394, 176, "to see him(目的)", "teal", 12, "center"],
        ["text", 394, 194, "glad to ~ (原因)", "teal", 12, "center"]
      ]
    },

    // 8. 動名詞の基本とto不定詞との使い分け
    "eng-mid2-gerund-vs-inf": {
      caption: "to不定詞は「これから（未来志向）」、動名詞は「反復・過去の経験・中断」。前置詞の直後は常に動名詞！",
      shapes: [
        // 左：動名詞
        ["rect", 18, 16, 212, 118, "teal", "teal-fill"],
        ["text", 124, 34, "動名詞 (-ing) のみ O にとる", "teal", 13, "center"],
        ["text", 124, 54, "イメージ：反復・過去・中断", "muted", 12, "center"],
        ["text", 124, 76, "enjoy / finish / avoid", "text", 12, "center"],
        ["text", 124, 96, "mind / give up / practice", "text", 12, "center"],
        ["text", 124, 118, "前置詞 + V-ing（絶対！）", "rose", 12, "center"],

        // 右：to不定詞
        ["rect", 250, 16, 212, 118, "blue", "blue-fill"],
        ["text", 356, 34, "to不定詞のみ O にとる", "blue", 13, "center"],
        ["text", 356, 54, "イメージ：これから（未来）", "muted", 12, "center"],
        ["text", 356, 76, "want / hope / wish", "text", 12, "center"],
        ["text", 356, 96, "decide / plan / promise", "text", 12, "center"],
        ["text", 356, 118, "expect / refuse / manage", "text", 12, "center"],

        // 下段：意味が変わる動詞
        ["rect", 18, 146, 444, 58, "amber", "amber-fill"],
        ["text", 240, 162, "両方とるが意味が変わる要注意動詞", "amber", 13, "center"],
        ["text", 240, 182, "remember/forget：-ing（過去にした） vs to（これからする）", "text", 12, "center"],
        ["text", 240, 198, "stop：-ing（〜をやめる） vs to（〜するために立ち止まる）", "muted", 12, "center"]
      ]
    },

    // 9. 原級比較（as 〜 as）と倍数表現
    "eng-mid2-comparison-as": {
      caption: "as 原級 as で同じ高さを比べ、先頭に twice / three times を置くと倍数表現になる。",
      shapes: [
        // 左：as ~ as（同じ高さの棒）
        ["rect", 20, 18, 208, 112, "teal", "teal-fill"],
        ["text", 124, 34, "A is as 原級 as B", "teal", 13, "center"],
        ["rect", 56, 62, 44, 54, "blue", "blue-fill"],
        ["text", 78, 90, "A", "blue", 14, "center"],
        ["rect", 144, 62, 44, 54, "green", "green-fill"],
        ["text", 166, 90, "B", "green", 14, "center"],
        ["dash", 42, 62, 202, 62, "amber"],
        ["text", 122, 54, "同じ高さ (＝)", "amber", 12, "center"],

        // 右：倍数表現（2倍の高さ）
        ["rect", 246, 18, 214, 112, "purple", "purple-fill"],
        ["text", 353, 34, "倍数 + as 原級 as B", "purple", 13, "center"],
        ["rect", 280, 50, 44, 66, "blue", "blue-fill"],
        ["text", 302, 84, "A", "blue", 14, "center"],
        ["rect", 374, 83, 44, 33, "green", "green-fill"],
        ["text", 396, 100, "B", "green", 14, "center"],
        ["dash", 326, 83, 372, 83, "muted"],
        ["text", 352, 66, "twice (2倍)", "amber", 12, "center"],

        // 下段：not as ~ as と書き換え
        ["rect", 20, 144, 440, 60, "blue", "blue-fill"],
        ["text", 240, 164, "A is not as (so) 原級 as B（A は B ほど〜ではない）", "text", 12, "center"],
        ["text", 240, 186, "＝ B is 比較級 than A ／ as 〜 as possible（できるだけ〜）", "amber", 12, "center"]
      ]
    },

    // 10. 等位接続詞と従位接続詞
    "eng-mid2-conjunctions": {
      caption: "等位接続詞は対等な並列、従位接続詞は「接続詞＋S＋V」の節を主節にぶら下げる。前置詞（＋名詞）との区別に注意。",
      shapes: [
        // 上段：等位接続詞
        ["rect", 20, 16, 440, 56, "teal", "teal-fill"],
        ["text", 84, 44, "等位接続詞", "teal", 13, "center"],
        ["rect", 144, 28, 86, 32, "blue", "blue-fill"],
        ["text", 187, 44, "語・句・節 A", "text", 12, "center"],
        ["rect", 240, 28, 100, 32, "amber", "amber-fill"],
        ["text", 290, 44, "and / but / or", "amber", 12, "center"],
        ["rect", 348, 28, 96, 32, "blue", "blue-fill"],
        ["text", 396, 44, "対等な構造 B", "text", 12, "center"],

        // 中段：従位接続詞
        ["rect", 20, 86, 232, 54, "purple", "purple-fill"],
        ["text", 136, 104, "従位接続詞 + S + V（節）", "purple", 13, "center"],
        ["text", 136, 126, "when / because / although / if", "text", 12, "center"],
        ["arrow", 254, 113, 286, 113, "purple"],
        ["rect", 290, 86, 170, 54, "blue", "blue-fill"],
        ["text", 375, 104, "主節（S + V）", "blue", 13, "center"],
        ["text", 375, 126, "時・理由・譲歩・条件を修飾", "muted", 12, "center"],

        // 下段：接続詞 vs 前置詞
        ["rect", 20, 152, 440, 54, "rose", "rose-fill"],
        ["text", 240, 170, "接続詞（+ S + V） vs 前置詞（+ 名詞のみ）", "rose", 13, "center"],
        ["text", 240, 192, "because / because of ｜ although / despite ｜ while / during", "text", 12, "center"]
      ]
    },

    // ==================== 中3（4図） ====================

    // 11. 現在完了の3用法と過去形との違い
    "eng-mid3-present-perfect": {
      caption: "過去形は「過去の一点」、現在完了（have + p.p.）は「過去から現在までつながる矢印」。",
      shapes: [
        // タイムライン
        ["arrow", 34, 72, 446, 72, "muted"],
        ["line", 120, 62, 120, 82, "dim"],
        ["line", 336, 56, 336, 88, "teal"],
        ["text", 120, 96, "過去", "muted", 12, "center"],
        ["text", 336, 100, "現在 (Now)", "teal", 13, "center"],

        // 過去形（点）
        ["circle", 120, 72, 6, "rose", "rose"],
        ["text", 120, 44, "過去形（点：yesterday）", "rose", 12, "center"],

        // 現在完了（線・帯）
        ["rect", 120, 64, 216, 16, "teal", "teal-fill"],
        ["arrow", 126, 54, 332, 54, "teal"],
        ["text", 228, 30, "現在完了：have / has + p.p.（過去→現在）", "teal", 13, "center"],

        // 3用法カード
        ["rect", 16, 118, 140, 86, "blue", "blue-fill"],
        ["text", 86, 136, "①継続", "blue", 13, "center"],
        ["text", 86, 156, "ずっと〜している", "text", 12, "center"],
        ["text", 86, 178, "for + 期間", "muted", 12, "center"],
        ["text", 86, 194, "since + 起点", "muted", 12, "center"],

        ["rect", 170, 118, 140, 86, "amber", "amber-fill"],
        ["text", 240, 136, "②経験", "amber", 13, "center"],
        ["text", 240, 156, "〜したことがある", "text", 12, "center"],
        ["text", 240, 178, "ever / never / once", "muted", 12, "center"],
        ["text", 240, 194, "have been to", "teal", 12, "center"],

        ["rect", 324, 118, 140, 86, "green", "green-fill"],
        ["text", 394, 136, "③完了・結果", "green", 13, "center"],
        ["text", 394, 156, "もう〜した/〜した", "text", 12, "center"],
        ["text", 394, 178, "just / already / yet", "muted", 12, "center"],
        ["text", 394, 194, "have gone to", "rose", 12, "center"]
      ]
    },

    // 12. 現在分詞と過去分詞の名詞修飾・感情動詞の分詞
    "eng-mid3-participle-mod": {
      caption: "分詞1語は前から、2語以上のかたまりは後ろから名詞を修飾。感情動詞は「原因＝-ing」「感じる人＝-ed」。",
      shapes: [
        // 上段：前置修飾 vs 後置修飾
        ["rect", 18, 16, 204, 84, "teal", "teal-fill"],
        ["text", 120, 34, "1語だけ → 前から修飾", "teal", 13, "center"],
        ["text", 82, 62, "a sleeping", "amber", 13, "center"],
        ["arrow", 122, 62, 142, 62, "amber"],
        ["text", 168, 62, "baby", "blue", 13, "center"],
        ["text", 120, 86, "a broken window（割れた窓）", "muted", 12, "center"],

        ["rect", 238, 16, 224, 84, "purple", "purple-fill"],
        ["text", 350, 34, "2語以上 → 後ろから修飾", "purple", 13, "center"],
        ["text", 274, 62, "a baby", "blue", 13, "center"],
        ["arrow", 322, 62, 304, 62, "amber"],
        ["text", 386, 62, "sleeping on bed", "amber", 12, "center"],
        ["text", 350, 86, "a letter written in English", "muted", 12, "center"],

        // 下段：感情動詞の -ing と -ed
        ["rect", 18, 114, 444, 90, "blue", "blue-fill"],
        ["text", 240, 132, "感情動詞のコアイメージ（excite / surprise / interest）", "blue", 13, "center"],
        ["rect", 28, 148, 180, 44, "amber", "amber-fill"],
        ["text", 118, 163, "原因・モノ：-ing", "amber", 13, "center"],
        ["text", 118, 181, "exciting news（興奮させる）", "text", 12, "center"],

        ["arrow", 214, 170, 266, 170, "teal"],
        ["text", 240, 158, "与える", "teal", 12, "center"],

        ["rect", 272, 148, 180, 44, "green", "green-fill"],
        ["text", 362, 163, "感じる人：-ed", "green", 13, "center"],
        ["text", 362, 181, "excited fans（興奮した）", "text", 12, "center"]
      ]
    },

    // 13. 関係代名詞（who / which / that）の主格・目的格・所有格
    "eng-mid3-relative-basic": {
      caption: "関係代名詞節は後ろから先行詞を修飾し、節の中に必ず主語か目的語の「穴（□）」が1つある。",
      shapes: [
        // 構造図
        ["rect", 24, 24, 108, 48, "blue", "blue-fill"],
        ["text", 78, 42, "先行詞（名詞）", "blue", 13, "center"],
        ["text", 78, 60, "the boy / book", "text", 12, "center"],

        ["rect", 142, 24, 128, 48, "amber", "amber-fill"],
        ["text", 206, 42, "関係代名詞", "amber", 13, "center"],
        ["text", 206, 60, "who / which / that", "text", 12, "center"],

        ["rect", 280, 24, 180, 48, "purple", "purple-fill"],
        ["text", 370, 42, "不完全な文（穴 □ あり）", "purple", 12, "center"],
        ["text", 370, 60, "□ won / I bought □", "rose", 12, "center"],

        // 後置修飾の大きな矢印
        ["path", "M 320 76 Q 210 104 92 76", "teal", "transparent"],
        ["arrow", 104, 79, 90, 75, "teal"],
        ["text", 240, 102, "まるごと形容詞節として先行詞を修飾！", "teal", 12, "center"],

        // 下段：格の対応表
        ["rect", 20, 120, 440, 84, "teal", "teal-fill"],
        ["text", 86, 138, "先行詞", "muted", 12, "center"],
        ["text", 188, 138, "主格 (直後V)", "blue", 12, "center"],
        ["text", 300, 138, "目的格 (省略可)", "amber", 12, "center"],
        ["text", 412, 138, "所有格 (+名詞)", "green", 12, "center"],
        ["line", 30, 150, 450, 150, "dim"],
        ["text", 86, 168, "人", "text", 13, "center"],
        ["text", 188, 168, "who (that)", "text", 12, "center"],
        ["text", 300, 168, "whom / who (that)", "text", 12, "center"],
        ["text", 412, 168, "whose", "green", 13, "center"],
        ["text", 86, 192, "モノ・動物", "text", 13, "center"],
        ["text", 188, 192, "which (that)", "text", 12, "center"],
        ["text", 300, 192, "which (that)", "text", 12, "center"],
        ["text", 412, 192, "whose", "green", 13, "center"]
      ]
    },

    // 14. 仮定法過去（現在の事実に反する仮定）
    "eng-mid3-subjunctive-past": {
      caption: "仮定法過去は「現在」の反事実を表すために、動詞をあえて「過去形」へ1つずらして現実との距離を作る。",
      shapes: [
        // 現実レイヤー
        ["rect", 24, 20, 432, 48, "blue", "blue-fill"],
        ["text", 86, 44, "現実（現在）", "blue", 13, "center"],
        ["text", 294, 44, "I am not a bird, so I can't fly.", "text", 13, "center"],

        // 時制を1つ過去へずらす矢印
        ["arrow", 240, 72, 240, 102, "rose"],
        ["text", 342, 87, "時制を1つ過去へずらす！", "rose", 12, "center"],

        // 仮定法過去レイヤー
        ["rect", 24, 106, 208, 60, "purple", "purple-fill"],
        ["text", 128, 124, "条件節：If + S + 過去形", "purple", 13, "center"],
        ["text", 128, 148, "If I were a bird,", "amber", 13, "center"],

        ["arrow", 236, 136, 252, 136, "muted"],

        ["rect", 256, 106, 200, 60, "teal", "teal-fill"],
        ["text", 356, 124, "主節：S + 助動詞過去 + 原形", "teal", 12, "center"],
        ["text", 356, 148, "I could fly to you.", "green", 13, "center"],

        // 注記
        ["text", 240, 190, "be動詞は主語に関わらず were が標準（would / could / might + 原形）", "muted", 12, "center"]
      ]
    },

    // ==================== 高校基礎（16図） ====================

    // 15. 句と節の違い・文の5要素（S/V/O/C/M）
    "eng-basic-phrases-clauses": {
      caption: "2語以上のかたまりは S+V の有無で「句」と「節」に分かれ、品詞（名・形・副）ごとに S/O/C/M の役割が決まる。",
      shapes: [
        // 上段：句 vs 節
        ["rect", 20, 16, 210, 74, "teal", "teal-fill"],
        ["text", 125, 34, "句（Phrase）：S+V なし", "teal", 13, "center"],
        ["text", 125, 56, "in the park / to read books", "text", 12, "center"],
        ["text", 125, 76, "名詞句・形容詞句・副詞句", "muted", 12, "center"],

        ["rect", 250, 16, 210, 74, "purple", "purple-fill"],
        ["text", 355, 34, "節（Clause）：S+V あり", "purple", 13, "center"],
        ["text", 355, 56, "that he is kind / when I came", "text", 12, "center"],
        ["text", 355, 76, "名詞節・形容詞節・副詞節", "muted", 12, "center"],

        // 下段：品詞とSVOCMの対応
        ["rect", 20, 106, 440, 98, "blue", "blue-fill"],
        ["text", 240, 124, "品詞 と 文の要素（S・O・C・M）の対応ルール", "blue", 13, "center"],

        ["rect", 34, 140, 128, 52, "teal", "teal-fill"],
        ["text", 98, 158, "名詞（句・節）", "teal", 13, "center"],
        ["text", 98, 178, "→ S・O・C になる", "text", 12, "center"],

        ["rect", 176, 140, 128, 52, "green", "green-fill"],
        ["text", 240, 158, "形容詞（句・節）", "green", 13, "center"],
        ["text", 240, 178, "→ C / 名詞修飾M", "text", 12, "center"],

        ["rect", 318, 140, 128, 52, "amber", "amber-fill"],
        ["text", 382, 158, "副詞・前置詞句", "amber", 13, "center"],
        ["text", 382, 178, "→ M のみ(骨格外)", "rose", 12, "center"]
      ]
    },

    // 16. 5文型の全体像と見分け方
    "eng-basic-5patterns-overview": {
      caption: "修飾語(M)を除いたあと、Vの後ろの要素数とイコール関係（S=C / O=C）だけで全5文型が1発判定できる。",
      shapes: [
        ["text", 240, 18, "5文型マトリクス（まず M＝副詞・前置詞句 を除外！）", "muted", 13, "center"],

        // 第1〜5文型の5行バー
        ["rect", 22, 34, 68, 28, "blue", "blue-fill"],
        ["text", 56, 48, "第1 SV", "blue", 12, "center"],
        ["rect", 100, 34, 92, 28, "amber", "amber-fill"],
        ["text", 146, 48, "S + V", "text", 12, "center"],
        ["text", 332, 48, "完全自動詞（後ろに要素 0 個）", "muted", 12, "center"],

        ["rect", 22, 68, 68, 28, "green", "green-fill"],
        ["text", 56, 82, "第2 SVC", "green", 12, "center"],
        ["rect", 100, 68, 126, 28, "green", "transparent"],
        ["text", 163, 82, "S + V + C", "text", 12, "center"],
        ["text", 346, 82, "S ＝ C が成立（Cは名詞・形容詞）", "green", 12, "center"],

        ["rect", 22, 102, 68, 28, "teal", "teal-fill"],
        ["text", 56, 116, "第3 SVO", "teal", 12, "center"],
        ["rect", 100, 102, 126, 28, "teal", "transparent"],
        ["text", 163, 116, "S + V + O", "text", 12, "center"],
        ["text", 346, 116, "S ≠ O（他動詞が対象に働きかけ）", "teal", 12, "center"],

        ["rect", 22, 136, 68, 28, "purple", "purple-fill"],
        ["text", 56, 150, "第4 SVOO", "purple", 12, "center"],
        ["rect", 100, 136, 162, 28, "purple", "transparent"],
        ["text", 181, 150, "S + V + O₁ + O₂", "text", 12, "center"],
        ["text", 364, 150, "O₁ ≠ O₂（人にモノを与える）", "purple", 12, "center"],

        ["rect", 22, 170, 68, 28, "rose", "rose-fill"],
        ["text", 56, 184, "第5 SVOC", "rose", 12, "center"],
        ["rect", 100, 170, 162, 28, "rose", "transparent"],
        ["text", 181, 184, "S + V + O + C", "text", 12, "center"],
        ["text", 364, 184, "O ＝ C（主語・述語の関係！）", "rose", 12, "center"]
      ]
    },

    // 17. 第1文型（SV）と There is 構文
    "eng-basic-sv": {
      caption: "第1文型は S + V だけで文の骨格が完結。前置詞句・副詞はすべて修飾語(M)。There is S は倒置形の第1文型。",
      shapes: [
        // 上段：S + V + (M)
        ["rect", 28, 24, 96, 52, "blue", "blue-fill"],
        ["text", 76, 42, "S（主語）", "blue", 13, "center"],
        ["text", 76, 62, "The sun", "text", 13, "center"],

        ["arrow", 128, 50, 146, 50, "muted"],

        ["rect", 150, 24, 108, 52, "amber", "amber-fill"],
        ["text", 204, 42, "V（完全自動詞）", "amber", 12, "center"],
        ["text", 204, 62, "rises", "text", 13, "center"],

        ["dash", 264, 50, 286, 50, "dim"],

        ["rect", 290, 24, 162, 52, "purple", "purple-fill"],
        ["text", 371, 42, "(M) 修飾語・骨格外", "purple", 12, "center"],
        ["text", 371, 62, "(in the east).", "muted", 13, "center"],

        // 下段：There is 構文（倒置）
        ["rect", 24, 102, 432, 98, "teal", "teal-fill"],
        ["text", 240, 120, "There is / are 構文 ＝ 第1文型（V + S の倒置）", "teal", 13, "center"],

        ["rect", 42, 136, 76, 36, "purple", "purple-fill"],
        ["text", 80, 154, "There (M)", "purple", 12, "center"],

        ["rect", 136, 136, 86, 36, "amber", "amber-fill"],
        ["text", 179, 154, "are (V)", "amber", 13, "center"],

        ["rect", 240, 136, 114, 36, "blue", "blue-fill"],
        ["text", 297, 154, "two books (S)", "blue", 12, "center"],

        ["rect", 368, 136, 74, 36, "dim", "transparent"],
        ["text", 405, 154, "(on desk)", "muted", 12, "center"],

        // 単複一致矢印
        ["path", "M 297 174 Q 238 196 179 174", "rose", "transparent"],
        ["arrow", 188, 178, 179, 174, "rose"],
        ["text", 240, 194, "動詞の単複は後ろの S に合わせる！", "rose", 12, "center"]
      ]
    },

    // 18. 第2文型（SVC）と連結動詞
    "eng-basic-svc": {
      caption: "第2文型（SVC）は動詞 V が「＝」の橋渡しをして S = C を結ぶ。C になれるのは名詞・形容詞のみ（副詞不可）。",
      shapes: [
        // S = C ブロック図
        ["rect", 34, 34, 112, 52, "blue", "blue-fill"],
        ["text", 90, 52, "S（主語）", "blue", 13, "center"],
        ["text", 90, 72, "The soup", "text", 13, "center"],

        ["rect", 178, 34, 116, 52, "amber", "amber-fill"],
        ["text", 236, 52, "V（連結動詞）", "amber", 12, "center"],
        ["text", 236, 72, "smells", "text", 13, "center"],

        ["rect", 326, 34, 120, 52, "green", "green-fill"],
        ["text", 386, 52, "C（名詞・形容詞）", "green", 12, "center"],
        ["text", 386, 72, "delicious", "text", 13, "center"],

        // S = C アーク
        ["path", "M 90 32 Q 238 14 386 32", "green", "transparent"],
        ["text", 238, 18, "S ＝ C が成立！（副詞 ×）", "green", 13, "center"],

        // 4大連結動詞グループ
        ["rect", 20, 104, 212, 44, "blue", "blue-fill"],
        ["text", 126, 120, "①存在・維持", "blue", 12, "center"],
        ["text", 126, 138, "be / keep / remain / stay", "text", 12, "center"],

        ["rect", 248, 104, 212, 44, "amber", "amber-fill"],
        ["text", 354, 120, "②変化（〜になる）", "amber", 12, "center"],
        ["text", 354, 138, "become / get / grow / turn", "text", 12, "center"],

        ["rect", 20, 158, 212, 44, "teal", "teal-fill"],
        ["text", 126, 174, "③知覚（〜に思える）", "teal", 12, "center"],
        ["text", 126, 192, "look / sound / smell / feel", "text", 12, "center"],

        ["rect", 248, 158, 212, 44, "purple", "purple-fill"],
        ["text", 354, 174, "④外見・判明", "purple", 12, "center"],
        ["text", 354, 192, "seem / appear / prove", "text", 12, "center"]
      ]
    },

    // 19. 第3文型（SVO）と紛らわしい他動詞
    "eng-basic-svo": {
      caption: "第3文型（SVO）の他動詞は前置詞なしで直接 O に働きかける。discuss / marry / reach / enter などに前置詞は不要！",
      shapes: [
        // SVO 直接矢印
        ["rect", 26, 26, 100, 52, "blue", "blue-fill"],
        ["text", 76, 44, "S（主語）", "blue", 13, "center"],
        ["text", 76, 64, "We", "text", 13, "center"],

        ["rect", 150, 26, 118, 52, "amber", "amber-fill"],
        ["text", 209, 44, "V（他動詞）", "amber", 13, "center"],
        ["text", 209, 64, "discussed", "text", 13, "center"],

        ["arrow", 272, 52, 318, 52, "teal"],
        ["text", 295, 36, "直結！", "teal", 12, "center"],
        ["text", 295, 68, "about ×", "rose", 12, "center"],

        ["rect", 322, 26, 132, 52, "teal", "teal-fill"],
        ["text", 388, 44, "O（目的語：S≠O）", "teal", 12, "center"],
        ["text", 388, 64, "the plan.", "text", 13, "center"],

        // 下段：前置詞不要の8大他動詞
        ["rect", 20, 98, 440, 106, "rose", "rose-fill"],
        ["text", 240, 116, "自動詞と紛らわしい要注意他動詞（前置詞を入れない！）", "rose", 13, "center"],
        ["text", 130, 142, "marry O（with ×）", "text", 12, "center"],
        ["text", 350, 142, "discuss O（about ×）", "text", 12, "center"],
        ["text", 130, 166, "enter O（into ×）", "text", 12, "center"],
        ["text", 350, 166, "reach O（at / to ×）", "text", 12, "center"],
        ["text", 130, 190, "attend O（to ×）", "text", 12, "center"],
        ["text", 350, 190, "resemble O（to ×）", "text", 12, "center"]
      ]
    },

    // 20. 第4文型（SVOO）と第3文型への書き換え
    "eng-basic-svoo": {
      caption: "第4文型（S+V+人+モノ）は語順を入れ替えて第3文型（S+V+モノ+to/for+人）へ書き換え可能。",
      shapes: [
        // 上段：SVOO
        ["text", 50, 42, "第4文型", "purple", 13, "center"],
        ["rect", 92, 22, 60, 40, "blue", "blue-fill"],
        ["text", 122, 42, "S", "blue", 14, "center"],
        ["rect", 162, 22, 68, 40, "amber", "amber-fill"],
        ["text", 196, 42, "V", "amber", 14, "center"],
        ["rect", 240, 22, 92, 40, "teal", "teal-fill"],
        ["text", 286, 42, "O₁ (人)", "teal", 13, "center"],
        ["rect", 342, 22, 106, 40, "green", "green-fill"],
        ["text", 395, 42, "O₂ (モノ)", "green", 13, "center"],

        // クロス書き換え矢印
        ["arrow", 395, 64, 286, 98, "green"],
        ["arrow", 286, 64, 402, 98, "teal"],

        // 中段：SVO + 前置詞 + 人
        ["text", 50, 122, "第3文型", "teal", 13, "center"],
        ["rect", 92, 102, 60, 40, "blue", "blue-fill"],
        ["text", 122, 122, "S", "blue", 14, "center"],
        ["rect", 162, 102, 68, 40, "amber", "amber-fill"],
        ["text", 196, 122, "V", "amber", 14, "center"],
        ["rect", 240, 102, 92, 40, "green", "green-fill"],
        ["text", 286, 122, "O (モノ)", "green", 13, "center"],
        ["rect", 342, 102, 118, 40, "purple", "purple-fill"],
        ["text", 401, 122, "to / for + 人", "purple", 12, "center"],

        // 下段：to型 vs for型 vs 不可動詞
        ["rect", 20, 154, 146, 52, "blue", "blue-fill"],
        ["text", 93, 170, "to型（相手必須）", "blue", 12, "center"],
        ["text", 93, 190, "give / show / teach", "text", 12, "center"],

        ["rect", 174, 154, 146, 52, "green", "green-fill"],
        ["text", 247, 170, "for型（1人で可）", "green", 12, "center"],
        ["text", 247, 190, "buy / make / cook", "text", 12, "center"],

        ["rect", 328, 154, 134, 52, "rose", "rose-fill"],
        ["text", 395, 170, "SVOO不可！", "rose", 12, "center"],
        ["text", 395, 190, "explain / suggest", "text", 12, "center"]
      ]
    },

    // 21. 第5文型（SVOC）と知覚動詞・使役動詞
    "eng-basic-svoc": {
      caption: "第5文型（SVOC）の核心は O と C の「主語＝述語（O = C）」関係。動詞によって C の形（形/名/to/原形/分詞）が決まる。",
      shapes: [
        // SVOCブロック
        ["rect", 24, 38, 72, 46, "blue", "blue-fill"],
        ["text", 60, 54, "S", "blue", 14, "center"],
        ["text", 60, 72, "She", "text", 12, "center"],

        ["rect", 108, 38, 86, 46, "amber", "amber-fill"],
        ["text", 151, 54, "V", "amber", 14, "center"],
        ["text", 151, 72, "made", "text", 12, "center"],

        ["rect", 208, 38, 108, 46, "teal", "teal-fill"],
        ["text", 262, 54, "O（意味上のS）", "teal", 12, "center"],
        ["text", 262, 72, "him", "text", 13, "center"],

        ["rect", 332, 38, 124, 46, "green", "green-fill"],
        ["text", 394, 54, "C（状態・動作）", "green", 12, "center"],
        ["text", 394, 72, "happy / cry", "text", 13, "center"],

        // O = C アーク
        ["path", "M 262 36 Q 328 14 394 36", "rose", "transparent"],
        ["text", 328, 18, "O ＝ C（主語・述語関係）", "rose", 12, "center"],

        // C の3パターン
        ["rect", 18, 102, 140, 102, "green", "green-fill"],
        ["text", 88, 120, "①名詞・形容詞", "green", 13, "center"],
        ["text", 88, 144, "make / keep / leave", "text", 12, "center"],
        ["text", 88, 166, "call / find / think", "text", 12, "center"],
        ["text", 88, 188, "find it easy to ~", "muted", 12, "center"],

        ["rect", 170, 102, 140, 102, "blue", "blue-fill"],
        ["text", 240, 120, "②to不定詞", "blue", 13, "center"],
        ["text", 240, 144, "want / ask / tell", "text", 12, "center"],
        ["text", 240, 166, "allow / enable", "text", 12, "center"],
        ["text", 240, 188, "× hope O to do", "rose", 12, "center"],

        ["rect", 322, 102, 140, 102, "amber", "amber-fill"],
        ["text", 392, 120, "③原形・分詞", "amber", 13, "center"],
        ["text", 392, 144, "使役：make/have/let", "text", 12, "center"],
        ["text", 392, 166, "知覚：see/hear/feel", "text", 12, "center"],
        ["text", 392, 188, "受動なら p.p.！", "rose", 12, "center"]
      ]
    },

    // 22. 過去完了・未来完了・完了進行形
    "eng-basic-perfect-adv": {
      caption: "完了形は基準点（過去・現在・未来）に向かって伸びる線。動作の連続を強調するときは完了進行形（been -ing）。",
      shapes: [
        // 基準時間軸
        ["arrow", 28, 114, 452, 114, "muted"],
        ["line", 82, 104, 82, 124, "dim"],
        ["line", 180, 100, 180, 128, "amber"],
        ["line", 290, 100, 290, 128, "teal"],
        ["line", 408, 100, 408, 128, "purple"],
        ["text", 82, 138, "大過去", "muted", 12, "center"],
        ["text", 180, 138, "過去", "amber", 12, "center"],
        ["text", 290, 138, "現在", "teal", 12, "center"],
        ["text", 408, 138, "未来", "purple", 12, "center"],

        // 過去完了バー
        ["rect", 82, 46, 98, 18, "amber", "amber-fill"],
        ["arrow", 86, 55, 178, 55, "amber"],
        ["text", 131, 30, "過去完了 had+p.p.", "amber", 12, "center"],

        // 現在完了バー
        ["rect", 180, 74, 110, 18, "teal", "teal-fill"],
        ["arrow", 184, 83, 288, 83, "teal"],
        ["text", 235, 64, "現在完了 have+p.p.", "teal", 12, "center"],

        // 未来完了バー
        ["rect", 290, 46, 118, 18, "purple", "purple-fill"],
        ["arrow", 294, 55, 406, 55, "purple"],
        ["text", 349, 30, "未来完了 will have+p.p.", "purple", 12, "center"],

        // 下段：完了進行形
        ["rect", 24, 156, 432, 48, "blue", "blue-fill"],
        ["text", 240, 172, "完了進行形：have / had / will have + been + V-ing", "blue", 13, "center"],
        ["text", 240, 192, "基準時まで「ずっと動作をやり続けている」継続を強調！", "text", 12, "center"]
      ]
    },

    // 23. 時制の一致と時・条件の副詞節
    "eng-basic-tense-agreement": {
      caption: "時・条件の「副詞節」では未来も現在形にするが、know 等の目的語になる「名詞節」の when / if では will が使える！",
      shapes: [
        // 上段：時制の一致
        ["rect", 20, 16, 440, 70, "blue", "blue-fill"],
        ["text", 240, 32, "① 時制の一致（主節が過去 → 従属節も1つ過去へ）", "blue", 13, "center"],
        ["text", 140, 56, "He said [that he was busy].", "text", 12, "center"],
        ["arrow", 252, 56, 276, 56, "amber"],
        ["text", 364, 56, "例外：不変の真理・歴史", "amber", 12, "center"],
        ["text", 240, 74, "例：The teacher told us that the earth goes around the sun.", "muted", 12, "center"],

        // 下段：副詞節 vs 名詞節（超重要対比）
        ["rect", 20, 100, 212, 104, "rose", "rose-fill"],
        ["text", 126, 118, "② 時・条件の『副詞節』", "rose", 13, "center"],
        ["text", 126, 140, "will 不可 → 現在形！", "rose", 13, "center"],
        ["text", 126, 164, "If it rains tomorrow,", "text", 12, "center"],
        ["text", 126, 184, "「もし〜なら／〜するとき」", "muted", 12, "center"],

        ["rect", 248, 100, 212, 104, "teal", "teal-fill"],
        ["text", 354, 118, "③ 目的語になる『名詞節』", "teal", 13, "center"],
        ["text", 354, 140, "未来は will OK！", "teal", 13, "center"],
        ["text", 354, 164, "I don't know if it will rain.", "text", 12, "center"],
        ["text", 354, 184, "「〜かどうか／いつ〜するか」", "muted", 12, "center"]
      ]
    },

    // 24. 受動態の基本と群動詞・第4/5文型の受動態
    "eng-basic-passive": {
      caption: "能動態の目的語 O が主語へ移動し V → be+p.p. になる。群動詞は前置詞を残し、make/see の受動態は to が復活！",
      shapes: [
        // 変換矢印図
        ["text", 56, 34, "能動態", "muted", 12, "center"],
        ["rect", 98, 18, 80, 32, "blue", "blue-fill"],
        ["text", 138, 34, "S (行為者)", "blue", 12, "center"],
        ["rect", 190, 18, 96, 32, "amber", "amber-fill"],
        ["text", 238, 34, "V (他動詞)", "amber", 12, "center"],
        ["rect", 298, 18, 96, 32, "teal", "teal-fill"],
        ["text", 346, 34, "O (対象)", "teal", 12, "center"],

        ["arrow", 346, 52, 146, 86, "teal"],
        ["arrow", 238, 52, 244, 86, "amber"],
        ["arrow", 138, 52, 372, 86, "blue"],

        ["text", 56, 104, "受動態", "teal", 12, "center"],
        ["rect", 98, 88, 90, 32, "teal", "teal-fill"],
        ["text", 143, 104, "S (元のO)", "teal", 12, "center"],
        ["rect", 198, 88, 114, 32, "amber", "amber-fill"],
        ["text", 255, 104, "be + p.p.", "amber", 13, "center"],
        ["rect", 322, 88, 110, 32, "blue", "blue-fill"],
        ["text", 377, 104, "(by + 行為者)", "blue", 12, "center"],

        // 下段：3つの発展ポイント
        ["rect", 18, 134, 142, 70, "purple", "purple-fill"],
        ["text", 89, 150, "群動詞は1かたまり", "purple", 12, "center"],
        ["text", 89, 172, "be laughed at", "text", 12, "center"],
        ["text", 89, 192, "前置詞を落とさない", "rose", 12, "center"],

        ["rect", 169, 134, 142, 70, "rose", "rose-fill"],
        ["text", 240, 150, "SVOC(使役/知覚)", "rose", 12, "center"],
        ["text", 240, 172, "be made to do", "text", 12, "center"],
        ["text", 240, 192, "消えた to が復活！", "amber", 12, "center"],

        ["rect", 320, 134, 142, 70, "green", "green-fill"],
        ["text", 391, 150, "進行・完了受動態", "green", 12, "center"],
        ["text", 391, 172, "is being p.p.", "text", 12, "center"],
        ["text", 391, 192, "has been p.p.", "text", 12, "center"]
      ]
    },

    // 25. 助動詞 + have + 過去分詞
    "eng-basic-modal-have-pp": {
      caption: "「助動詞 + have + p.p.」は過去の出来事に対する今の推量（確信度）または過去への後悔を表す。",
      shapes: [
        // 公式ヘッダ
        ["rect", 60, 14, 360, 34, "purple", "purple-fill"],
        ["text", 240, 31, "助動詞  +  have  +  過去分詞（過去への判断）", "purple", 13, "center"],

        // 左：過去への推量（3段階）
        ["rect", 18, 62, 214, 142, "blue", "blue-fill"],
        ["text", 125, 80, "① 過去への推量（根拠あり）", "blue", 13, "center"],
        ["rect", 26, 94, 198, 28, "green", "green-fill"],
        ["text", 125, 108, "must have p.p.(にちがいない)", "green", 12, "center"],
        ["rect", 26, 128, 198, 28, "amber", "amber-fill"],
        ["text", 125, 142, "may have p.p.(かもしれない)", "amber", 12, "center"],
        ["rect", 26, 162, 198, 28, "rose", "rose-fill"],
        ["text", 125, 176, "cannot have p.p.(はずがない)", "rose", 12, "center"],

        // 右：過去への後悔・非難
        ["rect", 248, 62, 214, 142, "amber", "amber-fill"],
        ["text", 355, 80, "② 過去への後悔（事実と逆）", "amber", 13, "center"],
        ["rect", 256, 94, 198, 32, "teal", "teal-fill"],
        ["text", 355, 110, "should have p.p.", "teal", 12, "center"],
        ["text", 355, 136, "「〜すべきだったのに」", "text", 12, "center"],
        ["rect", 256, 150, 198, 26, "rose", "rose-fill"],
        ["text", 355, 163, "shouldn't / needn't have", "rose", 12, "center"],
        ["text", 355, 190, "「すべきでなかった／不要だった」", "muted", 12, "center"]
      ]
    },

    // 26. 重要助動詞表現（used to / would rather / had better / ought to）
    "eng-basic-modal-idioms": {
      caption: "used to（過去の状態・習慣）と be used to -ing（慣れている）の区別、had better not の語順が頻出。",
      shapes: [
        // 4象限カード
        ["rect", 18, 16, 214, 88, "blue", "blue-fill"],
        ["text", 125, 34, "used to + 原形 vs would", "blue", 13, "center"],
        ["text", 125, 56, "used to：過去の状態・習慣", "text", 12, "center"],
        ["text", 125, 76, "would：過去の動作習慣のみ", "muted", 12, "center"],
        ["text", 125, 94, "※be used to -ing＝慣れている", "rose", 12, "center"],

        ["rect", 248, 16, 214, 88, "rose", "rose-fill"],
        ["text", 355, 34, "had better (not) + 原形", "rose", 13, "center"],
        ["text", 355, 56, "「〜したほうがよい（忠告）」", "text", 12, "center"],
        ["text", 355, 76, "否定：had better not 原形", "amber", 12, "center"],
        ["text", 355, 94, "（× hadn't better）", "muted", 12, "center"],

        ["rect", 18, 116, 214, 88, "teal", "teal-fill"],
        ["text", 125, 134, "would rather A than B", "teal", 13, "center"],
        ["text", 125, 156, "「B よりむしろ A したい」", "text", 12, "center"],
        ["text", 125, 176, "否定：would rather not 原形", "muted", 12, "center"],
        ["text", 125, 194, "ought (not) to ≒ should", "green", 12, "center"],

        ["rect", 248, 116, 214, 88, "purple", "purple-fill"],
        ["text", 355, 134, "重要慣用・提案の should", "purple", 13, "center"],
        ["text", 355, 156, "may well（もっともだ）", "text", 12, "center"],
        ["text", 355, 176, "cannot help -ing(せざる得ない)", "text", 12, "center"],
        ["text", 355, 194, "suggest that S (should) 原形", "amber", 12, "center"]
      ]
    },

    // 27. 不定詞の意味上の主語・疑問詞+to・too~to/enough to
    "eng-basic-inf-subject-too": {
      caption: "不定詞の意味上の主語は基本 for（人の性質形容詞のみ of）。too ~ to と ~ enough to は so ~ that に書き換え可能。",
      shapes: [
        // 上段：for vs of
        ["rect", 18, 16, 444, 62, "blue", "blue-fill"],
        ["text", 240, 32, "不定詞の意味上の主語（It is + 形容詞 + for / of + 人 + to do）", "blue", 12, "center"],
        ["rect", 26, 44, 210, 26, "teal", "teal-fill"],
        ["text", 131, 57, "for + 人 (easy / hard)", "teal", 12, "center"],
        ["rect", 244, 44, 210, 26, "rose", "rose-fill"],
        ["text", 349, 57, "of + 人 (kind / careless)", "rose", 12, "center"],

        // 中段：too ~ to / ~ enough to
        ["rect", 18, 90, 214, 60, "amber", "amber-fill"],
        ["text", 125, 108, "too + 形/副 + to do", "amber", 13, "center"],
        ["text", 125, 132, "＝ so 〜 that S can't ...", "text", 12, "center"],

        ["rect", 248, 90, 214, 60, "green", "green-fill"],
        ["text", 355, 108, "形/副 + enough + to do", "green", 13, "center"],
        ["text", 355, 132, "＝ so 〜 that S can ...（後置）", "text", 12, "center"],

        // 下段：疑問詞 + to do
        ["rect", 18, 162, 444, 44, "purple", "purple-fill"],
        ["text", 240, 178, "疑問詞（what / how / where / when）+ to 原形 ＝ 名詞句", "purple", 12, "center"],
        ["text", 240, 196, "what to do ＝ what S should do（何をすべきか） ※why to は不可", "text", 12, "center"]
      ]
    },

    // 28. 不定詞・動名詞の完了形・受動態・慣用表現
    "eng-basic-verbal-tense-voice": {
      caption: "準動詞は「主節との時間差（同じ＝単純形／より前＝完了形）」と「能動／受動」の2×2マトリクスで決まる。",
      shapes: [
        // 2×2 マトリクス
        ["text", 240, 18, "準動詞（不定詞・動名詞）の時制 × 態 2×2 マトリクス", "muted", 13, "center"],

        ["text", 164, 40, "能動（〜する）", "teal", 13, "center"],
        ["text", 356, 40, "受動（〜される）", "rose", 13, "center"],

        ["text", 50, 74, "同時・後", "blue", 12, "center"],
        ["text", 50, 92, "（単純形）", "muted", 12, "center"],
        ["rect", 94, 54, 152, 54, "teal", "teal-fill"],
        ["text", 170, 72, "to do", "text", 13, "center"],
        ["text", 170, 92, "doing", "teal", 13, "center"],

        ["rect", 262, 54, 196, 54, "rose", "rose-fill"],
        ["text", 360, 72, "to be + p.p.", "text", 13, "center"],
        ["text", 360, 92, "being + p.p.", "rose", 13, "center"],

        ["text", 50, 134, "主節より前", "amber", 12, "center"],
        ["text", 50, 152, "（完了形）", "muted", 12, "center"],
        ["rect", 94, 118, 152, 54, "amber", "amber-fill"],
        ["text", 170, 136, "to have + p.p.", "text", 13, "center"],
        ["text", 170, 156, "having + p.p.", "amber", 13, "center"],

        ["rect", 262, 118, 196, 54, "purple", "purple-fill"],
        ["text", 360, 136, "to have been + p.p.", "text", 12, "center"],
        ["text", 360, 156, "having been + p.p.", "purple", 12, "center"],

        // 下部ノート
        ["text", 240, 194, "否定は直前に not（not to do / not doing）｜It is no use -ing", "muted", 12, "center"]
      ]
    },

    // 29. 比較級・最上級と than any other / no other 書き換え
    "eng-basic-comp-super": {
      caption: "頂点（最上級）は「比較級 + than any other 単数名詞」や「No other 単数名詞 ...」で自在に書き換えられる。",
      shapes: [
        // 棒グラフ（頂点 Mt. Fuji）
        ["rect", 26, 34, 52, 128, "amber", "amber-fill"],
        ["text", 52, 24, "最上級", "amber", 12, "center"],
        ["text", 52, 96, "富士", "text", 13, "center"],
        ["rect", 88, 86, 36, 76, "blue", "blue-fill"],
        ["text", 106, 124, "B", "blue", 12, "center"],
        ["rect", 134, 110, 36, 52, "blue", "blue-fill"],
        ["text", 152, 136, "C", "blue", 12, "center"],
        ["line", 20, 162, 182, 162, "muted"],

        // 右側：4通り書き換えカード
        ["rect", 196, 18, 266, 144, "teal", "teal-fill"],
        ["text", 329, 36, "最上級の4通り書き換え", "teal", 13, "center"],
        ["text", 329, 60, "① is the highest mountain in Japan", "text", 12, "center"],
        ["text", 329, 84, "② is higher than any other mountain", "amber", 12, "center"],
        ["text", 329, 108, "③ No other mountain is higher than ~", "green", 12, "center"],
        ["text", 329, 132, "④ No other mountain is as high as ~", "blue", 12, "center"],
        ["text", 329, 152, "※any other の後ろは必ず『単数名詞』！", "rose", 12, "center"],

        // 下段：強調と平行比較
        ["rect", 20, 174, 442, 32, "purple", "purple-fill"],
        ["text", 241, 190, "比較級の強調：much / far / even（very×）｜反復代用：that / those", "text", 12, "center"]
      ]
    },

    // 30. 比較の重要構文（the 比較級, the 比較級 / no more than / not more than）
    "eng-basic-comp-idioms": {
      caption: "「no＋比較級」は話し手の感情的驚き（＝）、「not＋比較級」は数学的不等号の否定（≦・≧）で4象限を整理。",
      shapes: [
        // 上段：The 比較級, the 比較級
        ["rect", 20, 14, 440, 42, "blue", "blue-fill"],
        ["text", 240, 28, "The 比較級 (+ S + V),  the 比較級 (+ S + V)", "blue", 13, "center"],
        ["text", 240, 46, "「〜すればするほど、ますます…」（比例関係）", "text", 12, "center"],

        // 中〜下段：no / not 4象限マトリクス
        ["text", 130, 74, "no ＋ 比較級（感情的＝）", "amber", 13, "center"],
        ["text", 350, 74, "not ＋ 比較級（数学的不等号）", "teal", 13, "center"],

        ["rect", 20, 86, 210, 52, "amber", "amber-fill"],
        ["text", 125, 104, "no more than ＝ only", "amber", 13, "center"],
        ["text", 125, 124, "「たった〜しか」（少なさの驚き）", "text", 12, "center"],

        ["rect", 250, 86, 210, 52, "teal", "teal-fill"],
        ["text", 355, 104, "not more than ＝ at most", "teal", 13, "center"],
        ["text", 355, 124, "「せいぜい〜」（＞の否定＝≦）", "text", 12, "center"],

        ["rect", 20, 148, 210, 52, "green", "green-fill"],
        ["text", 125, 166, "no less than ＝ as many as", "green", 12, "center"],
        ["text", 125, 186, "「〜もの」（多さの驚き）", "text", 12, "center"],

        ["rect", 250, 148, 210, 52, "purple", "purple-fill"],
        ["text", 355, 166, "not less than ＝ at least", "purple", 12, "center"],
        ["text", 355, 186, "「少なくとも〜」（＜の否定＝≧）", "text", 12, "center"]
      ]
    },

    // ==================== 高校発展（12図） ====================

    // 31. 知覚動詞・使役動詞の分詞と付帯状況の with + O + 分詞
    "eng-adv-participle-svoc-with": {
      caption: "with + O + C でも O と C の間に主語・述語関係が成立。O がする側なら -ing、される側（腕を組む等）なら p.p.。",
      shapes: [
        // 上段：with + O + C
        ["rect", 24, 18, 86, 46, "purple", "purple-fill"],
        ["text", 67, 41, "with", "purple", 15, "center"],

        ["rect", 128, 18, 134, 46, "teal", "teal-fill"],
        ["text", 195, 34, "O（名詞・代名詞）", "teal", 12, "center"],
        ["text", 195, 52, "her eyes / a dog", "text", 12, "center"],

        ["arrow", 266, 41, 294, 41, "amber"],
        ["text", 280, 26, "関係", "amber", 12, "center"],

        ["rect", 298, 18, 158, 46, "green", "green-fill"],
        ["text", 377, 34, "C（-ing / p.p. / 副）", "green", 12, "center"],
        ["text", 377, 52, "closed / running / on", "text", 12, "center"],

        // 中段：能動 vs 受動の対比
        ["rect", 20, 80, 212, 62, "teal", "teal-fill"],
        ["text", 126, 98, "O が『する』側 → -ing", "teal", 13, "center"],
        ["text", 126, 120, "with tears running down", "text", 12, "center"],
        ["text", 126, 136, "（涙が流れ落ちて）", "muted", 12, "center"],

        ["rect", 248, 80, 212, 62, "rose", "rose-fill"],
        ["text", 354, 98, "O が『される』側 → p.p.", "rose", 13, "center"],
        ["text", 354, 120, "with her arms folded", "text", 12, "center"],
        ["text", 354, 136, "（腕を組んで／目を閉じて）", "muted", 12, "center"],

        // 下段：have / get + O + p.p.
        ["rect", 20, 154, 440, 50, "amber", "amber-fill"],
        ["text", 240, 170, "have / get + O + p.p. の2つの意味", "amber", 13, "center"],
        ["text", 240, 190, "①依頼：have my hair cut ｜ ②被害：have my bag stolen", "text", 12, "center"]
      ]
    },

    // 32. 分詞構文の作り方と5つの意味
    "eng-adv-participle-clause": {
      caption: "接続詞＋同じ主語を削って動詞を -ing に圧縮するのが分詞構文。文脈から5つの意味を読み分ける。",
      shapes: [
        // 変換ステップ
        ["rect", 18, 16, 444, 42, "blue", "blue-fill"],
        ["text", 240, 30, "元の副詞節：Because   he   felt   tired,   he went to bed.", "text", 12, "center"],
        ["line", 118, 30, 162, 30, "rose"],
        ["line", 174, 30, 194, 30, "rose"],
        ["text", 240, 48, "①接続詞を消す → ②同じ主語を消す → ③動詞を -ing へ！", "rose", 12, "center"],

        ["arrow", 240, 60, 240, 82, "teal"],

        ["rect", 30, 84, 420, 34, "teal", "teal-fill"],
        ["text", 240, 101, "分詞構文：Feeling tired, he went to bed.（否定は Not V-ing）", "teal", 12, "center"],

        // 5つの意味カード
        ["text", 240, 134, "文脈から読み分ける5つの意味", "amber", 13, "center"],

        ["rect", 14, 148, 84, 54, "blue", "blue-fill"],
        ["text", 56, 166, "①時", "blue", 13, "center"],
        ["text", 56, 188, "〜するとき", "text", 12, "center"],

        ["rect", 106, 148, 84, 54, "amber", "amber-fill"],
        ["text", 148, 166, "②理由", "amber", 13, "center"],
        ["text", 148, 188, "〜なので", "text", 12, "center"],

        ["rect", 198, 148, 86, 54, "teal", "teal-fill"],
        ["text", 241, 166, "③付帯", "teal", 13, "center"],
        ["text", 241, 188, "〜しながら", "text", 12, "center"],

        ["rect", 292, 148, 82, 54, "green", "green-fill"],
        ["text", 333, 166, "④条件", "green", 13, "center"],
        ["text", 333, 188, "もし〜なら", "text", 12, "center"],

        ["rect", 382, 148, 84, 54, "purple", "purple-fill"],
        ["text", 424, 166, "⑤譲歩", "purple", 13, "center"],
        ["text", 424, 188, "〜けれど", "text", 12, "center"]
      ]
    },

    // 33. 完了形・受動態・独立分詞構文・慣用分詞構文
    "eng-adv-participle-advanced": {
      caption: "文頭が p.p. なら主節主語との受動関係、Having p.p. なら主節より前の時制、S₁ が残れば独立分詞構文。",
      shapes: [
        // 4つの発展パターン
        ["rect", 18, 16, 214, 88, "rose", "rose-fill"],
        ["text", 125, 34, "①受動分詞構文（p.p. 始まり）", "rose", 12, "center"],
        ["text", 125, 58, "(Being) Written in English,", "text", 12, "center"],
        ["text", 125, 76, "the book is easy to read.", "muted", 12, "center"],
        ["text", 125, 94, "Being を省略 → 過去分詞が文頭！", "amber", 12, "center"],

        ["rect", 248, 16, 214, 88, "amber", "amber-fill"],
        ["text", 355, 34, "②完了分詞構文（時制のズレ）", "amber", 12, "center"],
        ["text", 355, 58, "Having finished his work,", "text", 12, "center"],
        ["text", 355, 76, "he went home.", "muted", 12, "center"],
        ["text", 355, 94, "主節より前の出来事を表す", "teal", 12, "center"],

        ["rect", 18, 116, 214, 88, "blue", "blue-fill"],
        ["text", 125, 134, "③独立分詞構文（主語が違う）", "blue", 12, "center"],
        ["text", 125, 158, "Weather permitting, we'll go.", "text", 12, "center"],
        ["text", 125, 178, "S₁ ≠ S₂ → S₁ を消さずに残す", "green", 12, "center"],

        ["rect", 248, 116, 214, 88, "purple", "purple-fill"],
        ["text", 355, 134, "④慣用分詞構文（主語は一般）", "purple", 12, "center"],
        ["text", 355, 158, "generally / frankly speaking", "text", 12, "center"],
        ["text", 355, 178, "judging from / considering", "text", 12, "center"]
      ]
    },

    // 34. 関係代名詞 what と前置詞 + 関係代名詞
    "eng-adv-rel-what-prep": {
      caption: "what は先行詞を内蔵した名詞節（後ろは不完全）。前置詞+関係代名詞は後ろが完全で that・省略は不可！",
      shapes: [
        // 上段：what の構造 vs 接続詞 that
        ["rect", 18, 16, 214, 96, "teal", "teal-fill"],
        ["text", 125, 34, "関係代名詞 what（名詞節）", "teal", 13, "center"],
        ["rect", 34, 48, 182, 26, "blue", "blue-fill"],
        ["text", 125, 61, "what ＝ [先行詞 + which]", "blue", 12, "center"],
        ["text", 125, 86, "後ろは『不完全な文（穴あり）』", "rose", 12, "center"],
        ["text", 125, 102, "Tell me what happened.", "muted", 12, "center"],

        ["rect", 248, 16, 214, 96, "purple", "purple-fill"],
        ["text", 355, 34, "接続詞 that（名詞節）", "purple", 13, "center"],
        ["rect", 264, 48, 182, 26, "green", "green-fill"],
        ["text", 355, 61, "that ＋『完全な文（穴なし）』", "green", 12, "center"],
        ["text", 355, 86, "「〜ということ」", "text", 12, "center"],
        ["text", 355, 102, "I know that he is honest.", "muted", 12, "center"],

        // 下段：前置詞 + 関係代名詞
        ["rect", 18, 124, 444, 80, "amber", "amber-fill"],
        ["text", 240, 142, "前置詞 + 関係代名詞（which / whom）の移動", "amber", 13, "center"],
        ["text", 138, 166, "the house which he lives in", "text", 12, "center"],
        ["arrow", 232, 166, 266, 166, "amber"],
        ["text", 362, 166, "the house in which he lives", "green", 12, "center"],
        ["text", 240, 190, "前置詞の直後は that ×・who ×・省略 ×（必ず which / whom）", "rose", 12, "center"]
      ]
    },

    // 35. 非制限用法と複合関係詞
    "eng-adv-rel-nonrestrictive": {
      caption: "カンマ付き非制限用法は前から順に補足説明（that不可）。複合関係詞 -ever は名詞節と譲歩の副詞節の2用法。",
      shapes: [
        // 上段：非制限用法
        ["rect", 18, 16, 444, 78, "blue", "blue-fill"],
        ["text", 240, 34, "非制限用法（カンマ付き）：前から順に訳す（that 不可！）", "blue", 13, "center"],
        ["rect", 34, 48, 150, 34, "teal", "teal-fill"],
        ["text", 109, 65, "先行詞 / 前の文全体", "text", 12, "center"],
        ["text", 198, 68, ",", "rose", 18, "center"],
        ["arrow", 210, 65, 238, 65, "amber"],
        ["rect", 244, 48, 202, 34, "amber", "amber-fill"],
        ["text", 345, 65, "who / which（そしてそれは）", "text", 12, "center"],

        // 下段：複合関係詞の2用法
        ["text", 240, 110, "複合関係詞（whoever / whatever / whichever / however）", "purple", 13, "center"],

        ["rect", 18, 124, 212, 80, "green", "green-fill"],
        ["text", 124, 142, "①名詞節（S・O になる）", "green", 13, "center"],
        ["text", 124, 164, "「〜する人はだれでも／何でも」", "text", 12, "center"],
        ["text", 124, 186, "Whoever comes is welcome.", "muted", 12, "center"],

        ["rect", 250, 124, 212, 80, "rose", "rose-fill"],
        ["text", 356, 142, "②譲歩の副詞節（＝no matter）", "rose", 12, "center"],
        ["text", 356, 164, "「たとえだれが／何が〜しても」", "text", 12, "center"],
        ["text", 356, 186, "However hard he tries, ...", "amber", 12, "center"]
      ]
    },

    // 36. 関係副詞（where / when / why / how）と関係代名詞との見分け方
    "eng-adv-rel-adverb": {
      caption: "場所・時の先行詞を見ても即決せず、後ろの節が「完全なら関係副詞」「穴があれば関係代名詞」と判定する。",
      shapes: [
        // 判定フローチャート
        ["rect", 112, 14, 256, 34, "blue", "blue-fill"],
        ["text", 240, 31, "先行詞（the town / the day）+ ( ? )", "blue", 12, "center"],

        ["arrow", 190, 50, 125, 76, "rose"],
        ["arrow", 290, 50, 355, 76, "green"],

        // 左分岐：不完全 → 関係代名詞
        ["rect", 18, 80, 212, 74, "rose", "rose-fill"],
        ["text", 124, 98, "後ろが『不完全（S/O 欠落）』", "rose", 12, "center"],
        ["text", 124, 120, "→ 関係代名詞 which / that", "amber", 13, "center"],
        ["text", 124, 140, "the town which I visited □", "text", 12, "center"],

        // 右分岐：完全 → 関係副詞
        ["rect", 250, 80, 212, 74, "green", "green-fill"],
        ["text", 356, 98, "後ろが『完全（S/V/O 揃う）』", "green", 12, "center"],
        ["text", 356, 120, "→ 関係副詞 where / when", "teal", 13, "center"],
        ["text", 356, 140, "the town where I lived (in it)", "text", 12, "center"],

        // 下段：4種の関係副詞
        ["rect", 18, 166, 444, 40, "purple", "purple-fill"],
        ["text", 240, 180, "where(場所) ／ when(時) ／ reason why(理由) ／ the way or how", "text", 12, "center"],
        ["text", 240, 198, "鉄則：the way how は併用不可！どちらか一方だけを使う", "rose", 12, "center"]
      ]
    },

    // 37. 仮定法過去完了と混合仮定法
    "eng-adv-subjunctive-past-perf": {
      caption: "仮定法過去完了は「過去→過去」の反事実。混合仮定法は「過去の原因（had p.p.）→ 現在の結果（would 原形 + now）」。",
      shapes: [
        // タイムライン軸
        ["arrow", 36, 40, 444, 40, "muted"],
        ["circle", 130, 40, 6, "amber", "amber"],
        ["circle", 340, 40, 6, "teal", "teal"],
        ["text", 130, 22, "過去（あのとき）", "amber", 12, "center"],
        ["text", 340, 22, "現在（今 now）", "teal", 12, "center"],

        // 上段：仮定法過去完了
        ["rect", 20, 60, 440, 60, "amber", "amber-fill"],
        ["text", 240, 76, "① 仮定法過去完了（過去の反事実 → 過去の結果）", "amber", 13, "center"],
        ["text", 130, 102, "If S had + p.p.,", "text", 12, "center"],
        ["arrow", 200, 102, 236, 102, "amber"],
        ["text", 342, 102, "S would / could have + p.p.", "text", 12, "center"],

        // 下段：混合仮定法
        ["rect", 20, 134, 440, 68, "teal", "teal-fill"],
        ["text", 240, 152, "② 混合仮定法（過去の原因 → 現在の結果：now が目印！）", "teal", 12, "center"],
        ["rect", 34, 166, 168, 28, "amber", "amber-fill"],
        ["text", 118, 180, "If S had + p.p. (過去)", "amber", 12, "center"],
        ["arrow", 208, 180, 238, 180, "rose"],
        ["rect", 244, 166, 202, 28, "blue", "blue-fill"],
        ["text", 345, 180, "S would + 原形 + now (現在)", "blue", 12, "center"]
      ]
    },

    // 38. I wish / as if / It is time の仮定法
    "eng-adv-subjunctive-wish-asif": {
      caption: "I wish と as if は主節と同じ時なら過去形、主節より前なら過去完了。It is time は後ろに過去形。",
      shapes: [
        // 3段カード
        ["rect", 18, 16, 444, 58, "blue", "blue-fill"],
        ["text", 84, 45, "I wish +", "blue", 14, "center"],
        ["text", 288, 34, "S + 過去形（今〜ならいいのに）", "text", 12, "center"],
        ["text", 288, 56, "S + had p.p.（あのとき〜だったら） ※hopeは直説法!", "amber", 12, "center"],

        ["rect", 18, 84, 444, 58, "purple", "purple-fill"],
        ["text", 84, 113, "as if +", "purple", 14, "center"],
        ["text", 288, 102, "S + 過去形（主節と同じ時：まるで〜のように）", "text", 12, "center"],
        ["text", 288, 124, "S + had p.p.（主節より前：まるで〜だったかのように）", "teal", 12, "center"],

        ["rect", 18, 152, 444, 52, "rose", "rose-fill"],
        ["text", 104, 178, "It is (high) time", "rose", 13, "center"],
        ["text", 316, 170, "+ S + 動詞の過去形（または should 原形）", "text", 12, "center"],
        ["text", 316, 190, "「もう〜してもよいころだ（まだしていない）」", "muted", 12, "center"]
      ]
    },

    // 39. if の省略（倒置）と without / but for / if it were not for
    "eng-adv-subjunctive-inversion": {
      caption: "If 節に were / had / should があるときは If を消して疑問文語順へ倒置。without / but for は現在・過去両用。",
      shapes: [
        // 上段：If 省略の倒置アニメーション図
        ["rect", 18, 16, 444, 86, "purple", "purple-fill"],
        ["text", 240, 32, "① If の省略による倒置（were / had / should の3種のみ！）", "purple", 12, "center"],

        ["rect", 34, 46, 178, 44, "blue", "blue-fill"],
        ["text", 123, 60, "If I were / If I had p.p.", "text", 12, "center"],
        ["text", 123, 78, "If it should rain", "muted", 12, "center"],

        ["arrow", 218, 68, 260, 68, "rose"],
        ["text", 239, 54, "If消去", "rose", 12, "center"],

        ["rect", 266, 46, 180, 44, "amber", "amber-fill"],
        ["text", 356, 60, "Were I / Had I p.p.", "amber", 12, "center"],
        ["text", 356, 78, "Should it rain (文末は .)", "text", 12, "center"],

        // 下段：without / but for の書き換え
        ["rect", 18, 114, 444, 90, "teal", "teal-fill"],
        ["text", 240, 132, "② 「〜がなければ／なかったら」の完全対応", "teal", 13, "center"],
        ["rect", 28, 148, 120, 44, "green", "green-fill"],
        ["text", 88, 164, "Without A", "green", 13, "center"],
        ["text", 88, 182, "But for A", "text", 12, "center"],

        ["arrow", 154, 162, 184, 156, "blue"],
        ["arrow", 154, 178, 184, 184, "amber"],

        ["text", 316, 156, "現在：If it were not for A (Were it...)", "blue", 12, "center"],
        ["text", 316, 184, "過去：If it had not been for A (Had it..)", "amber", 12, "center"]
      ]
    },

    // 40. 主要前置詞のコアイメージ
    "eng-adv-prepositions-core": {
      caption: "前置詞は空間のコアイメージ（点 at・面 on・枠内 in・そば/期限 by・方向 for・到達 to・同伴 with）で一気に理解する。",
      shapes: [
        // 上段：at / on / in 空間アイコン
        ["rect", 18, 14, 140, 84, "amber", "amber-fill"],
        ["circle", 88, 44, 5, "amber", "amber"],
        ["text", 88, 68, "at（1点）", "amber", 13, "center"],
        ["text", 88, 86, "at 7:00 / at station", "muted", 12, "center"],

        ["rect", 170, 14, 140, 84, "teal", "teal-fill"],
        ["line", 206, 52, 274, 52, "teal"],
        ["circle", 240, 44, 7, "teal", "teal-fill"],
        ["text", 240, 68, "on（面に接触）", "teal", 13, "center"],
        ["text", 240, 86, "on Sun / depend on", "muted", 12, "center"],

        ["rect", 322, 14, 140, 84, "blue", "blue-fill"],
        ["rect", 366, 28, 52, 26, "blue", "transparent"],
        ["circle", 392, 41, 5, "blue", "blue"],
        ["text", 392, 68, "in（枠の内部）", "blue", 13, "center"],
        ["text", 392, 86, "in Tokyo / in 2h", "muted", 12, "center"],

        // 下段：to / for / by / with
        ["rect", 18, 110, 104, 94, "green", "green-fill"],
        ["arrow", 36, 138, 94, 138, "green"],
        ["circle", 102, 138, 5, "green", "green"],
        ["text", 70, 162, "to（到達点）", "green", 12, "center"],
        ["text", 70, 184, "go to Paris", "muted", 12, "center"],

        ["rect", 130, 110, 104, 94, "purple", "purple-fill"],
        ["arrow", 148, 138, 212, 138, "purple"],
        ["text", 182, 162, "for（向かう）", "purple", 12, "center"],
        ["text", 182, 184, "leave for 〜", "muted", 12, "center"],

        ["rect", 242, 110, 106, 94, "rose", "rose-fill"],
        ["line", 324, 126, 324, 148, "rose"],
        ["arrow", 258, 137, 320, 137, "rose"],
        ["text", 295, 162, "by（期限・そば）", "rose", 12, "center"],
        ["text", 295, 184, "by Fri ≠ until", "muted", 12, "center"],

        ["rect", 356, 110, 106, 94, "blue", "blue-fill"],
        ["circle", 396, 138, 7, "blue", "blue-fill"],
        ["circle", 422, 138, 7, "teal", "teal-fill"],
        ["text", 409, 162, "with（同伴）", "blue", 12, "center"],
        ["text", 409, 184, "道具・付帯状況", "muted", 12, "center"]
      ]
    },

    // 41. 強調構文（It is 〜 that ...）と否定語の倒置
    "eng-adv-cleft-inversion": {
      caption: "強調構文は It is と that を消すと元の文に戻る。否定語・Only 副詞が文頭に出ると疑問文語順（部分倒置）になる。",
      shapes: [
        // 上段：強調構文スポットライト
        ["rect", 18, 16, 444, 86, "amber", "amber-fill"],
        ["text", 240, 32, "① 強調構文（It is と that を消せば元の文に戻る！）", "amber", 12, "center"],

        ["rect", 32, 48, 70, 36, "muted", "transparent"],
        ["text", 67, 66, "It was", "muted", 13, "center"],

        ["rect", 112, 48, 126, 36, "amber", "amber-fill"],
        ["text", 175, 66, "in the park", "amber", 13, "center"],

        ["rect", 248, 48, 54, 36, "muted", "transparent"],
        ["text", 275, 66, "that", "muted", 13, "center"],

        ["rect", 312, 48, 136, 36, "blue", "blue-fill"],
        ["text", 380, 66, "Tom met Mary.", "text", 12, "center"],

        // 下段：否定語の倒置
        ["rect", 18, 114, 444, 90, "rose", "rose-fill"],
        ["text", 240, 132, "② 否定語・Only 副詞が文頭 → 疑問文語順（部分倒置）", "rose", 12, "center"],

        ["rect", 32, 148, 118, 38, "rose", "rose-fill"],
        ["text", 91, 167, "Never / Little", "rose", 12, "center"],

        ["arrow", 156, 167, 178, 167, "amber"],

        ["rect", 184, 148, 92, 38, "amber", "amber-fill"],
        ["text", 230, 167, "have / did", "amber", 13, "center"],

        ["rect", 286, 148, 56, 38, "blue", "blue-fill"],
        ["text", 314, 167, "S (I)", "blue", 13, "center"],

        ["rect", 352, 148, 96, 38, "teal", "teal-fill"],
        ["text", 400, 167, "seen / know", "teal", 12, "center"]
      ]
    },

    // 42. 無生物主語・話法（直接・間接）・省略
    "eng-adv-inanimate-narration": {
      caption: "無生物主語は「モノ(S)を副詞的に、人(O)を主語に」訳すと自然。間接話法では伝達動詞・人称・時制・副詞の4点を転換。",
      shapes: [
        // 上段：無生物主語の和訳クロス
        ["rect", 18, 16, 444, 88, "teal", "teal-fill"],
        ["text", 240, 32, "① 無生物主語の和訳ワザ（S を原因・手段、O の人を主語に！）", "teal", 12, "center"],

        ["rect", 32, 46, 134, 44, "purple", "purple-fill"],
        ["text", 99, 60, "The heavy rain (S)", "purple", 12, "center"],
        ["text", 99, 78, "→ 大雨のせいで", "amber", 12, "center"],

        ["rect", 176, 46, 112, 44, "amber", "amber-fill"],
        ["text", 232, 60, "prevented (V)", "amber", 12, "center"],
        ["text", 232, 78, "enable / remind", "muted", 12, "center"],

        ["rect", 298, 46, 150, 44, "blue", "blue-fill"],
        ["text", 373, 60, "us from going (O)", "blue", 12, "center"],
        ["text", 373, 78, "→ 私たちは行けなかった", "green", 12, "center"],

        // 下段：直接話法 → 間接話法 と 省略
        ["rect", 18, 116, 276, 88, "blue", "blue-fill"],
        ["text", 156, 134, "② 間接話法 4点チェック", "blue", 13, "center"],
        ["text", 156, 156, "said to → told ／ 人称を統一", "text", 12, "center"],
        ["text", 156, 176, "時制を1つ過去（will → would）", "text", 12, "center"],
        ["text", 156, 194, "tomorrow → the next day", "amber", 12, "center"],

        ["rect", 306, 116, 156, 88, "purple", "purple-fill"],
        ["text", 384, 134, "③ 頻出の省略", "purple", 13, "center"],
        ["text", 384, 158, "when (you are) young", "text", 12, "center"],
        ["text", 384, 178, "if (it is) possible", "text", 12, "center"],
        ["text", 384, 196, "代不定詞：want to", "muted", 12, "center"]
      ]
    }
  });
}

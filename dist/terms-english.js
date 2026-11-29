"use strict";
{
  globalThis.FormulaTerms = globalThis.FormulaTerms || [];
  globalThis.FormulaTerms.push(
    // ==================== 中学基礎〜5文型・品詞（6件） ====================
    {
      id: "term-eng-svocm",
      subject: "english",
      level: "middle",
      course: "middle-1",
      unit: "品詞・句と節・文の種類（中学基礎）",
      title: "文の5要素（S・V・O・C・M）",
      summary: "英文の骨格を組み立てる主語(S)・述語動詞(V)・目的語(O)・補語(C)の4主要素と、装飾パーツである修飾語(M)の役割分担。",
      definition: "英文の成分を機能ごとに分類した記号で、S（Subject＝主語）、V（Verb＝述語動詞）、O（Object＝目的語）、C（Complement＝補語）の4つを主要素、M（Modifier＝修飾語）を付加要素と呼ぶ。",
      points: [
        { text: "S（主語）は「〜は・〜が」、V（述語動詞）は「〜する・〜である」、O（目的語）は動作の対象「〜を・〜に」、C（補語）は S や O の正体・状態をイコールで補う語。" },
        { text: "M（修飾語）は副詞や「前置詞＋名詞（in Tokyo / after school など）」であり、文型の判定ではカッコでくくって外して考える。" },
        { text: "S・O になれるのは名詞（名詞句・名詞節）だけ、C になれるのは名詞または形容詞だけという品詞の制約を押さえることが最重要。" }
      ],
      example: {
        question: "「My brother reads English books in his room every night.」を S・V・O・M に分けなさい。",
        answer: "S：My brother ／ V：reads ／ O：English books ／ M：(in his room) (every night) → 第3文型（SVO）。"
      },
      related: ["eng-mid1-be-verb-order", "eng-basic-phrases-clauses", "eng-basic-5patterns-overview"],
      keywords: "文の要素 S V O C M 主語 述語動詞 目的語 補語 修飾語 SVOCM"
    },
    {
      id: "term-eng-parts-of-speech",
      subject: "english",
      level: "middle",
      course: "middle-1",
      unit: "品詞・句と節・文の種類（中学基礎）",
      title: "英語の8品詞（名詞・動詞・形容詞・副詞など）",
      summary: "すべての英単語を文法上の性質で分類した8つのグループ。特に「名詞・動詞・形容詞・副詞」の4大品詞が文構造の核となる。",
      definition: "英単語を働きによって分類した『名詞・代名詞・動詞・形容詞・副詞・前置詞・接続詞・間投詞』の8種類を指す（冠詞 a/an/the は形容詞の一種として扱うことが多い）。",
      points: [
        { text: "4大品詞の役割：名詞＝モノ・コトの名前、動詞＝動き・状態、形容詞＝名詞を飾る・C になる、副詞＝名詞以外（動詞・形容詞・副詞・文全体）を飾る。" },
        { text: "つなぎ役の 2 品詞：前置詞（in / on / for 等）は後ろに『名詞』だけを置き、接続詞（when / because / and 等）は語句や『S+V』どうしをつなぐ。" },
        { text: "同じスペルでも複数の品詞をもつ語が多い（例：water は名詞「水」かつ動詞「水をやる」、fast は形容詞「速い」かつ副詞「速く」）。文中の位置で品詞を見抜く。" }
      ],
      example: {
        question: "次の下線部の fast の品詞をそれぞれ答えなさい。(1) He is a fast runner. (2) He runs very fast.",
        answer: "(1) 形容詞（名詞 runner を修飾） (2) 副詞（動詞 runs を修飾）"
      },
      related: ["eng-mid1-adj-adv-mod", "eng-mid1-nouns-pronouns-articles", "eng-basic-phrases-clauses"],
      keywords: "品詞 8品詞 名詞 代名詞 動詞 形容詞 副詞 前置詞 接続詞 間投詞"
    },
    {
      id: "term-eng-countable",
      subject: "english",
      level: "middle",
      course: "middle-1",
      unit: "品詞・句と節・文の種類（中学基礎）",
      title: "可算名詞と不可算名詞",
      summary: "1つ・2つと輪郭で数えられる『可算名詞』と、液体・抽象概念・集合的総称などで数えられない『不可算名詞』の文法上の違い。",
      definition: "冠詞 a/an をつけたり複数形（-s）にしたりできる名詞を『可算名詞』、原則として a/an や複数形をとらず単数扱いになる名詞を『不可算名詞』という。",
      points: [
        { text: "入試で最頻出の不可算名詞：information（情報）、advice（助言）、furniture（家具）、luggage / baggage（手荷物）、news（ニュース）、homework（宿題）、equipment（設備）。" },
        { text: "不可算名詞の数を数えたいときは a piece of advice / two pieces of information / three cups of coffee のように単位を表す名詞を前に置く。" },
        { text: "数量形容詞の使い分け：可算名詞の複数には many / (a) few、不可算名詞には much / (a) little を使う（a lot of / some / any は両方 OK）。" }
      ],
      example: {
        question: "「たくさんの有益な情報」を英語にするとき、many useful informations が誤りである理由を説明し、正しく直しなさい。",
        answer: "information は不可算名詞なので複数形 -s も可算用の many も使えない。正しくは much useful information（または a lot of useful information）。"
      },
      related: ["eng-mid1-nouns-pronouns-articles"],
      keywords: "可算名詞 不可算名詞 advice information furniture luggage news many much few little a piece of"
    },
    {
      id: "term-eng-phrase-clause",
      subject: "english",
      level: "high",
      course: "english-basic",
      unit: "品詞・句と節・文の種類（中学基礎）",
      title: "句（Phrase）と節（Clause）の違い",
      summary: "2語以上の単語のかたまりのうち、内部に『主語＋述語動詞（S+V）』を含まないものを『句』、含むものを『節』と呼ぶ。",
      definition: "複数の語が集まって1つの品詞（名詞・形容詞・副詞）のように働くまとまりのうち、S+V の関係をもたないものが『句（Phrase）』、S+V の関係をもつものが『節（Clause）』である。",
      points: [
        { text: "句の例：to study math（不定詞句）、in the library（前置詞句）、playing the piano（動名詞句・分詞句）。いずれも主語＋述語動詞をもたない。" },
        { text: "節の例：that he is honest（名詞節）、who lives next door（形容詞節）、if it rains tomorrow（副詞節）。接続詞や関係詞に S+V が続く。" },
        { text: "文の中心となる節を『主節』、接続詞・関係詞に導かれて主節の一部になる節を『従属節』と呼ぶ。長文読解ではまず主節の S と V を見つけるのが基本。" }
      ],
      example: {
        question: "次のカッコ内は『句』と『節』のどちらか答えなさい。(1) The boy [running in the park] is Ken. (2) The boy [who is running in the park] is Ken.",
        answer: "(1) 句（S+V を含まない分詞の形容詞句） (2) 節（who が S、is running が V なので関係代名詞の形容詞節）"
      },
      related: ["eng-basic-phrases-clauses", "eng-mid2-conjunctions", "eng-mid3-relative-basic"],
      keywords: "句 節 Phrase Clause 主節 従属節 名詞句 名詞節 形容詞句 形容詞節 副詞句 副詞節"
    },
    {
      id: "term-eng-vi-vt",
      subject: "english",
      level: "high",
      course: "english-basic",
      unit: "5文型（SV〜SVOC）",
      title: "自動詞（Vi）と他動詞（Vt）",
      summary: "目的語 O を直接とらない『自動詞』と、直後に目的語 O（名詞）を必須とする『他動詞』の区別。受動態の可否もこれで決まる。",
      definition: "動作が主語自身の中で完結し目的語をとらない動詞を『自動詞（Intransitive Verb：Vi）』、動作が他の対象に及ぶため直後に目的語をとる動詞を『他動詞（Transitive Verb：Vt）』という。",
      points: [
        { text: "自動詞は後ろに名詞を置きたいとき必ず前置詞が必要（arrive at the station / listen to music）。他動詞は前置詞なしで直接名詞を置く（reach the station / discuss the plan）。" },
        { text: "自動詞と他動詞で形が紛らわしい 3 大ペア：rise（自動：上がる）vs raise（他動：〜を上げる）、lie - lay - lain（自動：横たわる）vs lay - laid - laid（他動：〜を置く）、sit（自動：座る）vs seat（他動：〜を座らせる）。" },
        { text: "受動態にできるのは原則として『他動詞（または群動詞）』だけ。自動詞の happen / occur / disappear / belong to は絶対に受動態にできない。" }
      ],
      example: {
        question: "括弧内から正しい動詞を選びなさい。(1) The sun ( rises / raises ) in the east. (2) Please ( rise / raise ) your hand if you have a question.",
        answer: "(1) rises（後ろに目的語 O がないので自動詞） (2) raise（後ろに目的語 your hand があるので他動詞）"
      },
      related: ["eng-basic-5patterns-overview", "eng-basic-sv", "eng-basic-svo", "eng-basic-passive"],
      keywords: "自動詞 他動詞 Vi Vt rise raise lie lay sit seat 前置詞 受動態不可"
    },
    {
      id: "term-eng-causative-perception",
      subject: "english",
      level: "high",
      course: "english-basic",
      unit: "5文型（SV〜SVOC）",
      title: "使役動詞（make / have / let）と知覚動詞（see / hear / feel）",
      summary: "第5文型（SVOC）の補語 C に to のない『原形不定詞』をとることができる特別な2大動詞グループ。",
      definition: "「O に〜させる」という意味を表す使役動詞（make・have・let）と、五感で捉える知覚動詞（see・watch・look at・hear・listen to・feel・notice）は、O と C が能動関係のとき C に原形不定詞をとる。",
      points: [
        { text: "使役動詞 3 兄弟のニュアンス差：make（強制して〜させる）、have（当然の依頼・手配で〜してもらう）、let（相手が望むことを許して〜させてやる）。※get は使役の意味でも『get + O + to 原形』！" },
        { text: "知覚動詞は C に『原形（動作の一部始終）』だけでなく『現在分詞 -ing（ちょうど〜している最中）』もとれる。" },
        { text: "使役動詞・知覚動詞ともに、O と C が受動関係（〜される）のときは C に『過去分詞（p.p.）』を置く（例：have my bike repaired / hear my name called）。" }
      ],
      example: {
        question: "make / have / let と get の文型上の決定的な違いを例文で示しなさい。",
        answer: "make / have / let は能動の C に原形不定詞をとる（I had him fix my PC.）が、get は必ず to不定詞をとる（I got him to fix my PC.）。"
      },
      related: ["eng-basic-svoc", "eng-adv-participle-svoc-with", "eng-basic-passive"],
      keywords: "使役動詞 make have let get 知覚動詞 see watch hear feel notice 原形不定詞 SVOC"
    },

    // ==================== 時制・受動態・助動詞（4件） ====================
    {
      id: "term-eng-stative-verb",
      subject: "english",
      level: "high",
      course: "english-basic",
      unit: "時制と完了形",
      title: "状態動詞と動作動詞",
      summary: "途中でやめたり再開したりできる『動作動詞』と、すでに続いていて原則進行形にできない『状態動詞』の区別。",
      definition: "eat / run / study のように意志で開始・中断できる動作を表す動詞を『動作動詞』、know / belong / resemble / love のように一定期間変わらない状態を表す動詞を『状態動詞』という。",
      points: [
        { text: "状態動詞の代表例：所有（have / belong to / own）、認識（know / believe / understand / remember）、感情（like / love / hate）、知覚・外見（resemble / consist of / seem）。" },
        { text: "状態動詞は『今すでにその状態にある』ため原則として進行形（be + -ing）にしない（× I am knowing the answer. → ○ I know the answer.）。" },
        { text: "同じ動詞でも『動作』の意味で使うときは進行形にできる（例：I have a car.［所有＝進行形不可］ vs I am having lunch.［食べる動作＝進行形 OK］）。" }
      ],
      example: {
        question: "次のうち進行形にできる文はどれか。(a) This book belongs to me. (b) She has two brothers. (c) She has breakfast at seven.",
        answer: "(c) のみ可能（She is having breakfast now.＝朝食を食べている最中という動作）。(a)(b) は所有・所属の状態動詞なので進行形不可。"
      },
      related: ["eng-mid1-tenses-basic", "eng-basic-perfect-adv"],
      keywords: "状態動詞 動作動詞 進行形不可 know belong resemble have consist of"
    },
    {
      id: "term-eng-aspect-perfect",
      subject: "english",
      level: "middle",
      course: "middle-3",
      unit: "時制と完了形",
      title: "完了相（have + 過去分詞）のコアイメージ",
      summary: "完了形を「継続・経験・完了」の3つにバラバラに暗記せず、「基準時点に過去の出来事を『今手元に持っている（have）』」と1つに統合する視点。",
      definition: "『have（持っている）＋ 過去分詞（〜し終えた状態）』という成り立ちから、ある基準時（現在・過去・未来）までに積み上がった経験・継続・結果を手元に保持していることを表す文法形式。",
      points: [
        { text: "have を現在形（have/has）にすれば『現在に持っている（現在完了）』、過去形（had）にすれば『過去の一点に持っていた（過去完了）』、will have にすれば『未来の一点に持っている（未来完了）』になる。" },
        { text: "現在完了は焦点が『現在』にあるため、yesterday や last week のような『現在と切り離された過去の時刻』とは両立できない。" },
        { text: "この「基準時点より前の出来事を抱えている」という感覚は、完了不定詞（to have p.p.）や助動詞+have+p.p. にもそのまま共通している。" }
      ],
      example: {
        question: "「I lost my key.」と「I have lost my key.」のニュアンスの違いを説明しなさい。",
        answer: "I lost my key. は過去に失くした事実だけを述べている（今は見つかっているかもしれない）。I have lost my key. は「失くしてしまって今も手元にない」という現在の結果を含意する。"
      },
      related: ["eng-mid3-present-perfect", "eng-basic-perfect-adv", "eng-basic-modal-have-pp"],
      keywords: "完了相 完了形 コアイメージ have 過去分詞 基準時 現在完了 過去完了 未来完了"
    },
    {
      id: "term-eng-phrasal-verb",
      subject: "english",
      level: "high",
      course: "english-basic",
      unit: "受動態・助動詞",
      title: "群動詞（句動詞）と受動態・代名詞の語順",
      summary: "動詞＋副詞／前置詞が結びついて1つの他動詞のように働く表現。受動態で末尾の語を残す点と、目的語が代名詞のときの語順が重要。",
      definition: "laugh at（〜を笑う）、take care of（〜の世話をする）、put off（〜を延期する）のように、2〜3語が一体となって1つの動詞の役割を果たす表現を『群動詞（句動詞：Phrasal Verb）』という。",
      points: [
        { text: "受動態にするときは群動詞を 1 かたまりとして扱い、後ろの前置詞・副詞を必ず残す（例：The meeting was put off. / The baby was taken care of by her.）。" },
        { text: "『動詞 + 副詞』型の群動詞（turn on / put off / give up / look up）では、目的語が it / them などの『代名詞』のとき必ず間に挟む！（○ turn it on ／ × turn on it）。" },
        { text: "一方『動詞 + 前置詞』型（look at / listen to / look after）では代名詞でも必ず前置詞の後ろに置く（○ look after him ／ × look him after）。" }
      ],
      example: {
        question: "次のうち正しい語順を選びなさい。(1) ( pick up it / pick it up ) (2) ( look after her / look her after )",
        answer: "(1) pick it up（動詞+副詞型なので代名詞 it は間に挟む） (2) look after her（動詞+前置詞型なので代名詞は前置詞の後ろ）"
      },
      related: ["eng-basic-passive", "eng-adv-prepositions-core"],
      keywords: "群動詞 句動詞 phrasal verb 受動態 前置詞の残留 代名詞の語順 turn it on take care of look up to"
    },
    {
      id: "term-eng-modal-nuance",
      subject: "english",
      level: "middle",
      course: "middle-2",
      unit: "受動態・助動詞",
      title: "助動詞の2大機能（根源的意味と推量）",
      summary: "すべての基本助動詞（can / may / must / should / will）は、「許可・義務・能力」などの現実的意味と「確信度の推量」の2つの顔をもつ。",
      definition: "助動詞が表す意味の2大軸で、義務・許可・能力・意志など行為への働きかけを表す『根源的用法』と、話し手の確信度合い（〜にちがいない／〜かもしれない）を表す『認識的（推量）用法』に大別される。",
      points: [
        { text: "must：根源的「〜しなければならない（義務）」／ 推量「〜にちがいない（高確信）」。" },
        { text: "may：根源的「〜してもよい（許可）」／ 推量「〜かもしれない（中確信）」。" },
        { text: "can：根源的「〜できる（能力）・〜してもよい（許可）」／ 推量「〜のはずがない（cannot）・〜であり得るか（疑問文）」。※肯定文の単なる推量にはふつう may / might を使う。" }
      ],
      example: {
        question: "「He must be tired.」と「He must finish this work today.」の must の意味の違いを答えなさい。",
        answer: "前者は後ろが状態（be tired）なので推量「彼は疲れているにちがいない」。後者は動作（finish）なので義務「彼は今日この仕事を終えなければならない」。"
      },
      related: ["eng-mid2-modals-basic", "eng-basic-modal-have-pp", "eng-basic-modal-idioms"],
      keywords: "助動詞 2大機能 義務 許可 能力 推量 must may can should 確信度"
    },

    // ==================== 準動詞：不定詞・動名詞・分詞（5件） ====================
    {
      id: "term-eng-verbal",
      subject: "english",
      level: "high",
      course: "english-basic",
      unit: "不定詞と動名詞",
      title: "準動詞（不定詞・動名詞・分詞）の共通性質",
      summary: "動詞の顔と別の品詞の顔を併せもつ3兄弟（不定詞・動名詞・分詞）。「否定・意味上の主語・時制・態」の4ルールがすべて共通している。",
      definition: "動詞を元にして名詞・形容詞・副詞の働きをさせる『不定詞（to do）・動名詞（doing）・分詞（doing / p.p.）』の総称を『準動詞（Verbals）』という。",
      points: [
        { text: "共通点①（動詞の性質を保持）：後ろに目的語 O・補語 C・修飾語 M を従えて長い句を作れる（to read English books quickly）。" },
        { text: "共通点②（否定の位置）：3つとも否定語 not / never は必ず『準動詞の直前』に置く（not to go / not knowing / never having seen）。" },
        { text: "共通点③（時制と態）：主節より前の時間なら完了形（to have p.p. / having p.p.）、受動関係なら受動態（to be p.p. / being p.p. / p.p.）になる。" }
      ],
      example: {
        question: "準動詞 3 つ（不定詞・動名詞・分詞）はそれぞれどの品詞の働きができるか答えなさい。",
        answer: "to不定詞＝名詞・形容詞・副詞、動名詞＝名詞のみ、分詞＝形容詞（および分詞構文で副詞）。"
      },
      related: ["eng-mid2-infinitive-3uses", "eng-mid2-gerund-vs-inf", "eng-basic-verbal-tense-voice", "eng-mid3-participle-mod"],
      keywords: "準動詞 不定詞 動名詞 分詞 Verbals 否定の位置 完了形 受動態 意味上の主語"
    },
    {
      id: "term-eng-bare-infinitive",
      subject: "english",
      level: "high",
      course: "english-basic",
      unit: "不定詞と動名詞",
      title: "原形不定詞と代不定詞",
      summary: "to をつけずに動詞の原形だけで使う『原形不定詞』と、直前の動詞句の反復を避けて to だけを残す『代不定詞』の仕組み。",
      definition: "不定詞から to を省いた形を『原形不定詞（Bare Infinitive）』といい、逆に前に出た動詞句の繰り返しを省いて to だけを残したものを『代不定詞（Pro-infinitive）』という。",
      points: [
        { text: "原形不定詞を使う主な場面：①助動詞の後ろ（can swim）、②使役動詞 make/have/let + O + 原形、③知覚動詞 see/hear/feel + O + 原形、④had better / would rather / cannot but + 原形。" },
        { text: "help は『help + O + (to) 原形』のように to をつけても原形不定詞にしても両方正しい。" },
        { text: "代不定詞の例：\"Will you come with us?\" \"I'd love to [come with you].\"（to だけ残して繰り返しを省略する。ただし be動詞のときは to be まで残すことが多い）。" }
      ],
      example: {
        question: "「行きたくなければ行かなくていいよ」を代不定詞を使って英語にしなさい。",
        answer: "You don't have to go if you don't want to.（want to の後ろの go を省略した代不定詞）"
      },
      related: ["eng-basic-svoc", "eng-basic-modal-idioms", "eng-adv-inanimate-narration"],
      keywords: "原形不定詞 代不定詞 Bare Infinitive toの省略 help 使役動詞 知覚動詞"
    },
    {
      id: "term-eng-logical-subject",
      subject: "english",
      level: "high",
      course: "english-basic",
      unit: "不定詞と動名詞",
      title: "意味上の主語（不定詞・動名詞・分詞構文）",
      summary: "文全体の主語とは別に、準動詞の動作を「だれが行うか」を明示するための形式。3つの準動詞で書き方が少しずつ異なる。",
      definition: "不定詞・動名詞・分詞構文の動作主が文の主語や一般の人々と異なるとき、準動詞の直前に添えて動作主を示す語句を『意味上の主語』という。",
      points: [
        { text: "to不定詞の意味上の主語：『for + 目的格』（例：for him to solve）。ただし kind / wise / foolish / careless など人の性質を評価する形容詞の後ろは『of + 目的格』。" },
        { text: "動名詞の意味上の主語：『所有格』または『目的格』（例：Do you mind my / me opening the window?）。文頭（主語位置）では所有格がフォーマル。" },
        { text: "分詞構文の意味上の主語：主節の主語と異なるとき、そのまま『主格（名詞・代名詞）』を分詞の前に残す＝独立分詞構文（例：It being fine, we went out.）。" }
      ],
      example: {
        question: "次の下線部に適切な語を入れなさい。(1) It is impossible (  ) me to finish it today. (2) I am sure of (  ) passing the exam.（he を使って）",
        answer: "(1) for（impossible は事柄の性質なので for） (2) his（または him：動名詞 passing の意味上の主語）"
      },
      related: ["eng-basic-inf-subject-too", "eng-basic-verbal-tense-voice", "eng-adv-participle-advanced"],
      keywords: "意味上の主語 for of 所有格 目的格 独立分詞構文 準動詞"
    },
    {
      id: "term-eng-participle-emotion",
      subject: "english",
      level: "middle",
      course: "middle-3",
      unit: "分詞と分詞構文",
      title: "感情動詞の現在分詞（-ing）と過去分詞（-ed）",
      summary: "surprise・excite・bore・tire・interest など「（人）を〜させる」という他動詞から作られる分詞の能動・受動の原理。",
      definition: "感情を引き起こす他動詞（感情動詞）の現在分詞（-ing）は「感情を与える・引き起こす」、過去分詞（-ed）は「感情を引き起こされた（＝感じている）」という意味になる。",
      points: [
        { text: "代表的な感情動詞：surprise（驚かせる）、excite（興奮させる）、interest（興味をもたせる）、bore（退屈させる）、tire（疲れさせる）、disappoint（がっかりさせる）、satisfy（満足させる）、amaze（驚嘆させる）。" },
        { text: "「人がモノについて語るとき」は人が感情を受け取っているので -ed（I was bored with the lecture.）、モノや出来事の側が感情を与えているので -ing（The lecture was boring.）。" },
        { text: "『人』であっても周囲を退屈させる人なら a boring person、面白い人なら an interesting person のように -ing を使う！" }
      ],
      example: {
        question: "「その試合はとても白熱して（興奮させて）おり、観客全員が興奮していた」を excite の分詞 2 つを使って英語にしなさい。",
        answer: "The game was very exciting, and all the spectators were excited."
      },
      related: ["eng-mid3-participle-mod", "eng-adv-participle-svoc-with"],
      keywords: "感情動詞 現在分詞 過去分詞 exciting excited boring bored surprising surprised interesting interested"
    },
    {
      id: "term-eng-dangling-participle",
      subject: "english",
      level: "high",
      course: "english-advanced",
      unit: "分詞と分詞構文",
      title: "懸垂分詞と独立分詞構文（主語一致のルール）",
      summary: "通常の分詞構文では分詞の動作主が「必ず主節の主語と一致しなければならない」という鉄則と、一致しないときの解決法。",
      definition: "分詞構文の意味上の主語が主節の主語と噛み合っていない誤った文を『懸垂分詞（Dangling Participle）』といい、主語が異なるときは分詞の前に独自の主語を残す『独立分詞構文』にする必要がある。",
      points: [
        { text: "誤文の例：× Walking along the street, a dog bit me.（これだと「犬が道を歩いていた」ことになってしまう！）→ 正しくは While I was walking along the street, a dog bit me. または Walking along the street, I was bitten by a dog." },
        { text: "独立分詞構文の正解例：Weather permitting, we will hold the event outdoors.（主節の主語 we と異なる Weather を残す）。" },
        { text: "例外として、generally speaking / frankly speaking / judging from / considering などの『慣用分詞構文』は主語が一般の人々（we）として定着しているため、主節の主語と一致しなくても正しい。" }
      ],
      example: {
        question: "次の誤文を正しく直しなさい：Looking out of the window, Mt. Fuji was seen clearly.",
        answer: "Looking out of the window, I (we) saw Mt. Fuji clearly.（窓の外を見たのは富士山ではなく「私」なので、主節の主語を I / we にそろえる）"
      },
      related: ["eng-adv-participle-clause", "eng-adv-participle-advanced"],
      keywords: "懸垂分詞 独立分詞構文 主語の一致 慣用分詞構文 Dangling Participle generally speaking"
    },

    // ==================== 関係詞・仮定法・比較・特殊構文（9件） ====================
    {
      id: "term-eng-antecedent",
      subject: "english",
      level: "middle",
      course: "middle-3",
      unit: "関係代名詞・関係副詞",
      title: "先行詞と制限用法・非制限用法",
      summary: "関係詞節によって修飾される名詞『先行詞』と、範囲を絞り込む『制限用法（カンマなし）』・補足説明する『非制限用法（カンマあり）』の違い。",
      definition: "関係代名詞や関係副詞の直前に置かれ、関係詞節の内容によって説明される名詞（または前の文全体）を『先行詞』という。カンマを置かない『制限用法』と、カンマを置く『非制限用法』で意味が大きく変わる。",
      points: [
        { text: "先行詞と関係詞節が離れて置かれることもある（例：A man came into the room who looked like my uncle.）。意味のつながりで真の先行詞を見抜く。" },
        { text: "制限用法は「〜するところの…」と後ろから先行詞を限定する。非制限用法（カンマ付き）は「そしてそれは〜／だが彼は〜」と前から順に補足する。" },
        { text: "固有名詞（Tokyo, Ken）や my mother のようにすでに 1 つに特定されている名詞を先行詞にするときは、原則としてカンマ付きの非制限用法にする。" }
      ],
      example: {
        question: "「I met my uncle, who lives in Sapporo.」でカンマを省くとどのような不自然さが生じるか説明しなさい。",
        answer: "カンマがない制限用法だと「（他にも何人か叔父がいる中で）札幌に住んでいるほうの叔父」と限定する意味になる。特定の 1 人を補足説明するならカンマ付き非制限用法が自然。"
      },
      related: ["eng-mid3-relative-basic", "eng-adv-rel-nonrestrictive", "eng-adv-rel-adverb"],
      keywords: "先行詞 制限用法 非制限用法 継続用法 カンマ 関係詞"
    },
    {
      id: "term-eng-relative-omission",
      subject: "english",
      level: "middle",
      course: "middle-3",
      unit: "関係代名詞・関係副詞",
      title: "関係代名詞の省略（接触節）と連鎖関係代名詞節",
      summary: "目的格の関係代名詞が省略された『名詞 + S + V』の見抜き方と、I think / he believes などが途中に挟まる『連鎖関係代名詞』の構造。",
      definition: "制限用法の目的格関係代名詞（および主格＋be動詞）を省略して先行詞と S+V が直接並ぶ形を『接触節』といい、関係詞の直後に S+V（think/say/believe 等）が挿入される構造を『連鎖関係代名詞節』という。",
      points: [
        { text: "接触節の見抜き方：『名詞① + 名詞② + 動詞』と名詞が 2 つ続いたら、間に目的格の関係代名詞（that/which/who）が隠れているサイン！（例：the book [I bought yesterday]）。" },
        { text: "主格の省略は原則不可だが、『関係代名詞（主格）＋ be動詞』をセットで省略すると分詞の後置修飾になる（the girl [who is] playing the piano）。" },
        { text: "連鎖関係代名詞節の例：She is the woman who [I think] is the best teacher.（I think をカッコで外すと who is ... となるため主格の who！目的格 whom にしないよう超注意！）。" }
      ],
      example: {
        question: "空所に who / whom のどちらが入るか答えなさい：He is a man (  ) everyone believes is completely honest.",
        answer: "who（挿入の everyone believes を外すと『who is completely honest』で主格になるため）"
      },
      related: ["eng-mid3-relative-basic", "eng-adv-rel-what-prep"],
      keywords: "接触節 関係代名詞の省略 連鎖関係代名詞 挿入 I think 主格 目的格"
    },
    {
      id: "term-eng-compound-relative",
      subject: "english",
      level: "high",
      course: "english-advanced",
      unit: "関係代名詞・関係副詞",
      title: "複合関係詞（-ever）の2用法",
      summary: "関係詞に -ever が付いた whoever / whatever / whichever / however などの総称。名詞節（〜は誰でも/何でも）と譲歩の副詞節（たとえ〜でも）を見分ける。",
      definition: "関係代名詞・関係副詞の末尾に -ever を結合させた語群で、先行詞を含んで『〜する人/ものは誰でも・何でも』を表す名詞節用法と、『no matter + 疑問詞』と同じ『たとえ〜しようとも』を表す譲歩の副詞節用法がある。",
      points: [
        { text: "複合関係代名詞（後ろは不完全な文）：whoever（誰でも）、whichever（どちらでも）、whatever（何でも）。名詞節にも譲歩の副詞節にもなる。" },
        { text: "複合関係副詞（後ろは完全な文）：whenever（〜するときはいつでも／たとえいつ〜でも）、wherever（どこでも）、however（どんなに〜でも：譲歩の副詞節のみ！）。" },
        { text: "however の語順に要注意：必ず『however + 形容詞 / 副詞 + S + V』と直後に形容詞・副詞を引き寄せる（例：However rich you may be, ...）。" }
      ],
      example: {
        question: "「Whatever you do, do it with all your heart.」の Whatever は名詞節・副詞節のどちらか。また no matter を使って書きかえなさい。",
        answer: "カンマで切れて主節全体にかかる譲歩の副詞節。書き換え：No matter what you do, do it with all your heart."
      },
      related: ["eng-adv-rel-nonrestrictive", "eng-adv-rel-what-prep"],
      keywords: "複合関係詞 whoever whatever whichever whenever wherever however no matter 譲歩 名詞節 副詞節"
    },
    {
      id: "term-eng-subjunctive-mood",
      subject: "english",
      level: "high",
      course: "english-advanced",
      unit: "仮定法",
      title: "法（直説法・命令法・仮定法）と時制のズレ",
      summary: "動詞の形で「事実として語るか（直説法）」「現実と切り離した仮定として語るか（仮定法）」を区別する英語のムード（法）の仕組み。",
      definition: "話し手が文の内容を事実・現実として述べる『直説法』、相手への指示を表す『命令法』に対し、事実に反する仮定・願望・想像を『時制を1つ過去へずらす』ことで表す文法カテゴリーを『仮定法（Subjunctive Mood）』という。",
      points: [
        { text: "英語の過去形には『時間の距離（過去の出来事）』だけでなく『現実との心理的距離（仮定法・丁寧表現 Could you 〜?）』を表す働きがある。" },
        { text: "現在の反事実 → 1 つずらして過去形（仮定法過去）、過去の反事実 → さらに 1 つずらして過去完了 had + p.p.（仮定法過去完了）。" },
        { text: "提案・要求の動詞（suggest / demand / insist）の後ろの that 節に現れる動詞の原形（I suggest that he go there.）は『仮定法現在』と呼ばれる古来の用法の名残である。" }
      ],
      example: {
        question: "「If it rains tomorrow, I will stay home.」と「If it rained now, I would stay home.」の法の違いを説明しなさい。",
        answer: "前者は起こり得る現実条件を述べる『直説法』、後者は今実際には雨が降っていないという反事実を仮定する『仮定法過去』。"
      },
      related: ["eng-mid3-subjunctive-past", "eng-adv-subjunctive-past-perf", "eng-adv-subjunctive-wish-asif", "eng-adv-subjunctive-inversion"],
      keywords: "法 ムード 直説法 仮定法 命令法 仮定法現在 時制のズレ 心理的距離"
    },
    {
      id: "term-eng-comparative-target",
      subject: "english",
      level: "middle",
      course: "middle-2",
      unit: "比較・最上級",
      title: "比較対象の平行構造と that / those による代用",
      summary: "比較構文では必ず『同種のものどうし（気候と気候、人口と人口など）』を比べる原則と、重複名詞を that / those で受けるルール。",
      definition: "as 〜 as や 比較級 + than で 2 つの対象を比べるとき、比較する 2 項目を文法上・意味上で対等にそろえ、前に出た名詞の繰り返しを単数なら that、複数なら those で代用する規則。",
      points: [
        { text: "誤文例：× The climate of Osaka is warmer than Sapporo.（大阪の「気候」と札幌という「都市」を比べてしまっている！）→ 正：... than that of Sapporo." },
        { text: "複数名詞の繰り返しは those で受ける（例：The ears of a rabbit are longer than those of a cat.）。" },
        { text: "所有格で比べるときは mine / yours / Tom's のように独立所有格を使う（My bag is heavier than yours [＝ your bag].）。" }
      ],
      example: {
        question: "空所に that または those を入れなさい：The streets of Kyoto are cleaner than (  ) of many big cities.",
        answer: "those（複数名詞 The streets の反復を受けるため）"
      },
      related: ["eng-mid2-comparison-as", "eng-basic-comp-super"],
      keywords: "比較対象 平行構造 that those 反復の代用 比較級 原級"
    },
    {
      id: "term-eng-latin-comparative",
      subject: "english",
      level: "high",
      course: "english-basic",
      unit: "比較・最上級",
      title: "ラテン語由来の比較表現（prefer A to B / superior to）",
      summary: "ラテン語の比較級に由来するため than ではなく必ず前置詞 to を使う形容詞・動詞のグループ。",
      definition: "語尾が -ior で終わる形容詞（superior / inferior / senior / junior / prior）や動詞 prefer のように、比較の相手を than ではなく前置詞『to』で導く比較表現群。",
      points: [
        { text: "5 大ラテン比較形容詞：superior to（〜より優れている）、inferior to（〜より劣っている）、senior to（〜より年上・先輩）、junior to（〜より年下・後輩）、prior to（〜より前に）。" },
        { text: "語自体がすでに比較級の意味を含むため、more を前につけたり than を後ろに置いたりしない（× more superior than → ○ much superior to）。" },
        { text: "prefer の 2 つの型：prefer A to B（B より A を好む：A・B は名詞または動名詞 -ing）、prefer to do A rather than (to) do B（B するよりむしろ A することを好む）。" }
      ],
      example: {
        question: "誤りを正しなさい：She is three years senior than me, and she prefers walking than driving.",
        answer: "2 か所の than をすべて to に直す → She is three years senior to me, and she prefers walking to driving."
      },
      related: ["eng-basic-comp-super", "eng-basic-comp-idioms"],
      keywords: "ラテン比較 superior inferior senior junior prior prefer A to B than不可 to"
    },
    {
      id: "term-eng-conjunction-vs-prep",
      subject: "english",
      level: "middle",
      course: "middle-2",
      unit: "接続詞・前置詞・特殊構文",
      title: "接続詞（+ S + V）と前置詞（+ 名詞）の対比",
      summary: "日本語訳はそっくりでも、後ろに『節（S+V）』をとる接続詞と『名詞（句）』だけをとる前置詞を見分ける大学入試最頻出の軸。",
      definition: "同じ論理関係（時・理由・譲歩）を表しながら、後ろに『S+V』を続ける『接続詞』と、後ろに『名詞・動名詞』だけを置く『前置詞』の使い分けルール。",
      points: [
        { text: "時（〜の間）：接続詞 while（while I was staying） vs 前置詞 during（during my stay） / for（for three days）。" },
        { text: "理由（〜なので）：接続詞 because（because it rained） vs 前置詞 because of / due to / owing to（because of the rain）。" },
        { text: "譲歩（〜にもかかわらず）：接続詞 although / though / even though（although he was sick） vs 前置詞 despite / in spite of（despite his illness）。" }
      ],
      example: {
        question: "空所に適切な語を入れなさい：(1) (  ) his great effort, he failed the test. (2) (  ) he made a great effort, he failed the test.",
        answer: "(1) Despite（または In spite of：後ろが名詞句 his great effort なので前置詞） (2) Although（または Though：後ろが S+V なので接続詞）"
      },
      related: ["eng-mid2-conjunctions", "eng-adv-prepositions-core"],
      keywords: "接続詞 前置詞 while during because because of although despite in spite of 対比"
    },
    {
      id: "term-eng-dummy-it",
      subject: "english",
      level: "high",
      course: "english-advanced",
      unit: "接続詞・前置詞・特殊構文",
      title: "形式主語・形式目的語の it と強調構文の it",
      summary: "訳さない特別な it の3つの正体（形式主語・形式目的語・強調構文）を1秒で見分けるチェック法。",
      definition: "長い不定詞句や that 節を後ろへ逃がすために仮置きする『形式主語・形式目的語の it』と、特定の語句を焦点化する『強調構文（It is 〜 that ...）の it』の総称。",
      points: [
        { text: "形式主語の it：It is important [to study / that you study].（it ＝ 後ろの to不定詞・that節・動名詞）。" },
        { text: "形式目的語の it（SVOC）：I found it difficult [to solve the puzzle].（make / find / think / consider / believe + it + C + to do / that節）。" },
        { text: "形式主語 vs 強調構文の見分け：It is と that を消して残りの語だけで完全な 1 文になれば『強調構文』（It was Ken that broke it → Ken broke it.）、形容詞などが残って文にならなければ『形式主語』（It is true that he won.）。" }
      ],
      example: {
        question: "次の 2 文の It is 〜 that が強調構文・形式主語のどちらか答えなさい。(1) It is certain that he will win. (2) It is this book that I want to read.",
        answer: "(1) 形式主語（certain が形容詞で残りを並べても文にならない） (2) 強調構文（It is と that を消すと I want to read this book. と完全な 1 文に戻る）"
      },
      related: ["eng-adv-cleft-inversion", "eng-basic-svoc", "eng-mid2-infinitive-3uses"],
      keywords: "形式主語 形式目的語 仮主語 仮目的語 強調構文 itの見分け方 It is that"
    },
    {
      id: "term-eng-inversion-types",
      subject: "english",
      level: "high",
      course: "english-advanced",
      unit: "接続詞・前置詞・特殊構文",
      title: "倒置の2タイプ（部分倒置と完全倒置）",
      summary: "語順がひっくり返る倒置には、疑問文語順になる『部分倒置』と V+S が丸ごと入れ替わる『完全倒置』の2種類がある。",
      definition: "通常の S+V の語順を意図的に入れ替える構文で、『助動詞/be + S + V』になる部分倒置と、『M/C + 自動詞 V + S』になる完全倒置に大別される。",
      points: [
        { text: "部分倒置（疑問文語順）：①否定語・Only 副詞が文頭（Never have I seen 〜 / Little did he know 〜）、②仮定法 if の省略（Were I 〜 / Had I 〜）、③So do I / Neither do I。" },
        { text: "完全倒置（V + S）：場所・方向の副詞句が文頭に出て自動詞が続くとき（On the hill stood an old castle. / Here comes the bus.）。ただし主語が『代名詞』のときは倒置しない！（○ Here it comes. ／ × Here comes it.）。" },
        { text: "補語 C の強調による倒置（Happy are those who ...）や、譲歩の as 倒置（Young as he is, ...＝彼は若いが）も完全・特殊倒置の代表例。" }
      ],
      example: {
        question: "次のうち正しい語順を選びなさい。(1) Here ( comes he / he comes )! (2) Seldom ( I have / have I ) seen such a huge crowd.",
        answer: "(1) he comes（主語が代名詞 he なので完全倒置しない） (2) have I（否定語 Seldom が文頭なので疑問文語順の部分倒置）"
      },
      related: ["eng-adv-cleft-inversion", "eng-adv-subjunctive-inversion", "eng-basic-sv"],
      keywords: "倒置 部分倒置 完全倒置 Never Little Seldom Only Here comes So do I 仮定法倒置"
    }
  );
}

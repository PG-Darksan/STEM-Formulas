"use strict";
{
  (globalThis.FormulaData = globalThis.FormulaData || []).push(
    // ==================== 中1：品詞・文の種類・基本時制（5件） ====================
    {
      id: "eng-mid1-be-verb-order",
      subject: "english",
      level: "middle",
      course: "middle-1",
      unit: "品詞・句と節・文の種類（中学基礎）",
      title: "be動詞と一般動詞・英語の基本語順",
      formula: "【基本語順】主語（だれが） + 動詞（どうする／〜である） + 相手・状態 + 場所 + 時 ／ 【be動詞】I am / You・複数 are / He・She・単数 is（過去：was / were） ／ 【一般動詞】主語が三単現（He/She/Itなど）の現在形だけ動詞に -s / -es",
      formulaMode: "text",
      summary: "英語は日本語とちがい、『だれが（主語）』のすぐ次に『どうする／〜である（動詞）』を置く語順で意味が決まります。動詞は『イコール・存在を表す be動詞』と『動作・状態を表す一般動詞』の 2 種類に大きく分かれます。",
      conditions: "1 つの文に be動詞と一般動詞の原形をそのまま並べることはできません（× I am play tennis.）。場所と時を両方言うときは、原則『場所 → 時』の順に後ろへ置きます。",
      steps: [
        {
          text: "まず主語（S）の直後に置く動詞を選ぶ。「〜です・〜にいる（＝）」なら be動詞（am / are / is）、食べる・遊ぶ・好きだなどの動作・気持ちなら一般動詞（eat / play / like）を使う。"
        },
        {
          text: "一般動詞の現在形で主語が『3人称・単数（I・you 以外の 1 人・1 つ）』のときは、動詞の末尾に -s / -es（語尾が子音字+y なら -ies、have は has）をつける。"
        },
        {
          text: "後ろに「何を（目的語）」「どこで（場所）」「いつ（時）」の順に並べる。例：Ken plays soccer in the park every Sunday.（ケンは毎週日曜日に公園でサッカーをします）"
        }
      ],
      example: {
        question: "次の日本語を英語にしなさい。(1) 私の姉は毎日ピアノをひきます。(2) 彼らは今、図書館にいます。",
        answer: "(1) My sister plays the piano every day.（主語 My sister が三単現なので play に -s をつけ、時 every day を文末に置く） (2) They are in the library now.（「いる」は be動詞 are を使い、場所→時の順に並べる）"
      },
      keywords: "be動詞 一般動詞 基本語順 主語 動詞 三単現 am is are was were 場所 時 語順",
      curriculumNote: "中1英語の最初の土台。be動詞と一般動詞の区別が曖昧なままだと否定文・疑問文・進行形・受動態すべてでつまずくため、最初に確実に定着させたい単元です。"
    },
    {
      id: "eng-mid1-sentence-types",
      subject: "english",
      level: "middle",
      course: "middle-1",
      unit: "品詞・句と節・文の種類（中学基礎）",
      title: "否定文・疑問文・命令文・感嘆文",
      formula: "【be動詞】否定：be + not ／ 疑問：Be + S ~? ／ 【一般動詞】否定：do / does / did + not + 原形 ／ 疑問：Do / Does / Did + S + 原形? ／ 【命令文】動詞の原形〜!（禁止：Don't + 原形!） ／ 【感嘆文】What (a/an) + 形容詞 + 名詞 (+ S + V)! ／ How + 形容詞/副詞 (+ S + V)!",
      formulaMode: "text",
      summary: "英語の文は働きによって平叙文・疑問文・命令文・感嘆文の 4 種類に分かれます。否定文・疑問文の作り方は『be動詞・助動詞のグループ』と『一般動詞のグループ』でルールがきれいに分かれます。",
      conditions: "一般動詞の疑問文・否定文で does や did を使ったら、後ろの一般動詞は必ず『原形』に戻します（× Does he plays ~? → ○ Does he play ~?）。疑問詞（who / what / where / when / why / how）は文頭に置きます。",
      steps: [
        {
          text: "否定文・疑問文はまず動詞の種類を見る。be動詞や can などの助動詞があれば「直後に not / 主語の前に移動」、一般動詞だけなら「do / does / did を借りてきて本動詞を原形にする」。"
        },
        {
          text: "命令文は主語の You を省き、いきなり動詞の原形で始める（be動詞なら Be quiet!）。「〜するな」は Don't + 原形、「〜しましょう」は Let's + 原形。"
        },
        {
          text: "感嘆文は強調したいかたまりに名詞が含まれるかどうかで選ぶ。名詞があれば What（What a nice day it is!）、形容詞・副詞だけなら How（How fast he runs!）。"
        }
      ],
      example: {
        question: "次の文を指示どおりに書きかえなさい。(1) She visited Kyoto last week.（疑問文に） (2) This is a very interesting book.（感嘆文に）",
        answer: "(1) Did she visit Kyoto last week?（一般動詞の過去形なので文頭に Did を置き、visited を原形 visit に戻す） (2) What an interesting book this is!（名詞 book を含むので What を使い、interesting が母音音で始まるため an に変える）"
      },
      keywords: "否定文 疑問文 命令文 感嘆文 疑問詞 do does did Don't Let's What How 4種類の文",
      curriculumNote: "中1〜中2で学ぶ文の変換ルールの総整理。感嘆文の What / How の使い分けは高校入試の定番問題であり、高校の語順倒置の理解にもつながります。"
    },
    {
      id: "eng-mid1-nouns-pronouns-articles",
      subject: "english",
      level: "middle",
      course: "middle-1",
      unit: "品詞・句と節・文の種類（中学基礎）",
      title: "名詞（可算・不可算）・代名詞・冠詞",
      formula: "【可算名詞】単数は a / an / the / 所有格などが必要 ／ 複数は -s / -es ／ 【不可算名詞】a / an・複数形は不可（a glass of water などの単位を使う） ／ 【冠詞】a / an（不特定の1つ） vs the（互いに特定できるもの） ／ 【代名詞】主格（I）→ 所有格（my）→ 目的格（me）→ 所有代名詞（mine）",
      formulaMode: "text",
      summary: "英語の名詞は『1つ・2つと数えられる可算名詞』と『水・情報のように形が決まらず数えられない不可算名詞』を厳格に区別します。また人称代名詞は文中の役割（主語・所有・目的語）によって形が変わります。",
      conditions: "可算名詞の単数形は、原則として『裸のまま（冠詞や所有格なし）』で使うことができません（× I have pen. → ○ I have a pen.）。a と an はスペルではなく『直後の発音が母音（ア・イ・ウ・エ・オの音）かどうか』で決まります（an hour, a university）。",
      steps: [
        {
          text: "名詞が可算か不可算かを判断する。book・apple のような可算名詞は単数なら a/an/the 等をつけ、2 つ以上なら複数形にする。water・music・advice・information・furniture などの不可算名詞は常に単数扱い。"
        },
        {
          text: "冠詞の選択：聞き手にとって初めて出る不特定の 1 つには a / an、すでに話題に出たもの・その場で 1 つに特定できるもの（the sun, the door）・楽器名（play the guitar）には the をつける。"
        },
        {
          text: "代名詞の格変化を使い分ける。主語なら主格（he / they）、名詞の前なら所有格（his / their）、動詞や前置詞の後ろなら目的格（him / them）、「〜のもの」なら所有代名詞（his / theirs）を使う。"
        }
      ],
      example: {
        question: "空所に適切な語を入れなさい（不要なら×）。(1) He gave me (  ) useful advice. (2) She waited for (  ) hour at (  ) station we met yesterday.",
        answer: "(1) ×（または some：advice は不可算名詞なので a / an はつけられない） (2) an, the（hour は h を発音せず母音始まりなので an、昨日会った駅と特定されているので the）"
      },
      keywords: "名詞 可算名詞 不可算名詞 複数形 代名詞 格変化 主格 所有格 目的格 所有代名詞 冠詞 a an the",
      curriculumNote: "中1で学ぶ名詞・代名詞・冠詞の基礎に、高校でも頻出の不可算名詞（advice, information, news, luggage）や発音基準の a / an を整理した最重要チェック項目です。"
    },
    {
      id: "eng-mid1-adj-adv-mod",
      subject: "english",
      level: "middle",
      course: "middle-1",
      unit: "品詞・句と節・文の種類（中学基礎）",
      title: "形容詞・副詞のはたらきと修飾の語順",
      formula: "【形容詞】名詞を修飾（限定用法：a tall boy） ／ 補語Cになる（叙述用法：He is tall.） ／ 【副詞】名詞以外（動詞・形容詞・他の副詞・文全体）を修飾 ／ 【頻度副詞の位置】be動詞・助動詞の後ろ ／ 一般動詞の前（always / usually / often / sometimes / never）",
      formulaMode: "text",
      summary: "修飾語には『名詞だけを飾る形容詞』と『動詞・形容詞・副詞・文全体（＝名詞以外ぜんぶ）を飾る副詞』の 2 つがあります。この品詞の役割分担を見抜くことが、5文型や長文読解の最大の武器になります。",
      conditions: "something / anything / nothing のように -thing で終わる代名詞を形容詞が修飾するときは、例外的に『後ろから』修飾します（○ something cold ／ × cold something）。また friendly・lovely のように -ly で終わっても『名詞 + ly』は形容詞である点に注意しましょう。",
      steps: [
        {
          text: "形容詞の 2 つの働きを覚える：①名詞の前（または -thing の後ろ）から説明する（a happy dog）、②be動詞や look / become などの後ろで補語 C になり主語の状態を説明する（The dog looks happy.）。"
        },
        {
          text: "副詞は名詞を直接飾らない。動詞のやり方（run fast / speak clearly）、形容詞や副詞の程度（very tall / too fast）、時・場所・頻度（yesterday / here / often）を表す。"
        },
        {
          text: "頻度を表す副詞（always, usually, often, sometimes, never）の位置は「ビ（be）じょ（助動詞）の後ろ、一般（一般動詞）の前」と覚える。例：He is always busy. / He always gets up early."
        }
      ],
      example: {
        question: "括弧内から適切な語（語順）を選びなさい。(1) Please give me ( cold something / something cold ) to drink. (2) Ken ( always is / is always ) late for school, and he ( never studies / studies never ) hard.",
        answer: "(1) something cold（-thing の語は形容詞が後ろから修飾する） (2) is always / never studies（頻度副詞は be動詞の後ろ、一般動詞の前）"
      },
      keywords: "形容詞 副詞 修飾語 限定用法 叙述用法 頻度副詞 always often never something 後置修飾 ly",
      curriculumNote: "中1〜中2で登場する形容詞と副詞の区別は、高校の SVC（補語は形容詞・副詞は不可）や分詞・関係詞の後置修飾を正確に理解する土台となります。"
    },
    {
      id: "eng-mid1-tenses-basic",
      subject: "english",
      level: "middle",
      course: "middle-1",
      unit: "時制と完了形",
      title: "現在形・過去形・未来表現・進行形",
      formula: "【現在形】普段の習慣・現在の状態・不変の真理 ／ 【過去形】過去の一時点の出来事（動詞 -ed / 不規則変化） ／ 【未来表現】will + 原形（その場の意志・予測） ／ be going to + 原形（前からの予定・兆候） ／ 【進行形】be（am/are/is/was/were）+ 動詞-ing（その瞬間〜している途中）",
      formulaMode: "text",
      summary: "英語の時制は『いつ（現在・過去・未来）』だけでなく『今まさに進行中か、ふだんの習慣か』を動詞の形で厳密に表し分けます。現在形は『今この瞬間』よりも『ふだん・いつも』を表すのがポイントです。",
      conditions: "know（知っている）・like（好きだ）・have（所有している）・belong（属している）などの『状態動詞』は原則として進行形にできません（× I am knowing him. → ○ I know him.）。",
      steps: [
        {
          text: "「今ちょうど〜している最中」は現在進行形（be + -ing）、「ふだん〜する・一般的な事実」は現在形を使う。例：I play tennis every day.（習慣） vs I am playing tennis now.（今の動作）"
        },
        {
          text: "過去形は yesterday / last night / two days ago など過去を特定する語と一緒に使い、現在とは切り離された過去の出来事を表す。"
        },
        {
          text: "未来を表す will と be going to を使い分ける。will はその場で決めた意志（I'll help you!）や単純未来、be going to は以前から決めていた予定（I'm going to visit Osaka.）や今にも起きそうな兆候（It's going to rain.）に使う。"
        }
      ],
      example: {
        question: "括弧内の動詞を適切な形にしなさい。(1) Look! It ( snow ) outside now. (2) Water ( boil ) at 100 degrees Celsius. (3) I ( study ) English when he called me last night.",
        answer: "(1) is snowing（Look! や now があり今まさに進行中なので現在進行形） (2) boils（不変の真理・科学的事実は常に現在形） (3) was studying（過去の一時点「彼が電話したとき」に進行中だったので過去進行形）"
      },
      keywords: "時制 現在形 過去形 未来形 will be going to 現在進行形 過去進行形 習慣 不変の真理 状態動詞",
      curriculumNote: "中1（現在・進行・過去）から中2（過去進行・未来）にかけて学ぶ基本時制のまとめ。高校の完了形・完了進行形や状態動詞の制限につながる出発点です。"
    },

    // ==================== 中2：助動詞・不定詞・動名詞・比較・接続詞（5件） ====================
    {
      id: "eng-mid2-modals-basic",
      subject: "english",
      level: "middle",
      course: "middle-2",
      unit: "受動態・助動詞",
      title: "基本助動詞（can / may / must / should）",
      formula: "【語順ルール】S + 助動詞 + 動詞の原形（三単現の-sは不要・助動詞の連続も不可） ／ can（可能・許可・〜のはずがない）≒ be able to ／ may（許可・推量「かもしれない」） ／ must（義務「〜ねばならない」≒ have to ／ 強い推量「〜にちがいない」） ／ should（助言・義務「〜すべきだ」）",
      formulaMode: "text",
      summary: "助動詞は動詞の原形の前に置いて、『できる・かもしれない・しなければならない・すべきだ』という話し手の判断や気持ちを添える語です。否定文では意味が大きくズレる組み合わせ（must not vs don't have to）が最頻出です。",
      conditions: "助動詞を 2 つ連続させることはできないため、will と can を合わせるときは will be able to、will と must は will have to に言い換えます。また must not は『〜してはいけない（禁止）』、don't have to は『〜する必要はない（不必要）』と意味がまったく異なります！",
      steps: [
        {
          text: "助動詞の基本 3 ルールを守る：①直後は必ず動詞の原形、②主語が he / she でも助動詞に -s をつけない、③否定は助動詞の後ろに not、疑問は助動詞を主語の前へ出す。"
        },
        {
          text: "must の 2 つの意味と否定のズレを整理する：義務の must（≒ have to）の否定は禁止の must not（〜してはいけない）、不必要は don't have to（〜しなくてよい）。一方、強い推量の must（〜にちがいない）の反対は cannot（〜のはずがない）になる。"
        },
        {
          text: "丁寧な依頼・許可の表現もセットで覚える：Can / Could / Will / Would you ~?（〜していただけますか）、May / Can / Could I ~?（〜してもよいですか）。過去形（Could / Would）にするとより丁寧になる。"
        }
      ],
      example: {
        question: "次の 2 文の意味の違いを説明し、空所に適切な語を入れなさい。(1) You (  ) (  ) eat in this museum.（ここで食べてはいけません） (2) You (  ) (  ) (  ) hurry; we have plenty of time.（急ぐ必要はありません）",
        answer: "(1) must not（禁止：〜してはいけない） (2) don't have to（または needn't。不必要：〜する必要はない）"
      },
      keywords: "助動詞 can could may might must have to should will would be able to 禁止 不必要 推量 許可",
      curriculumNote: "中2で学ぶ基本助動詞に、高校で必須となる推量用法（must＝〜にちがいない／cannot＝〜のはずがない）と書き換え（be able to / have to）を統合しています。"
    },
    {
      id: "eng-mid2-infinitive-3uses",
      subject: "english",
      level: "middle",
      course: "middle-2",
      unit: "不定詞と動名詞",
      title: "to不定詞の3用法（名詞・形容詞・副詞的用法）",
      formula: "【形】to + 動詞の原形 ／ ①名詞的用法：「〜すること」（主語S・目的語O・補語Cになる） ／ ②形容詞的用法：「〜するための／〜すべき」（直前の名詞を後ろから修飾） ／ ③副詞的用法：「〜するために（目的）」「〜して（感情の原因）」「〜するとは（判断の根拠）」「（結果）〜した」",
      formulaMode: "text",
      summary: "動詞の前に to をつけた『to + 動詞の原形（to不定詞）』は、動詞の意味を保ったまま『名詞・形容詞・副詞』の 3 つの品詞に変身できる万能パーツです。文中のどの位置に置かれているかで見分けます。",
      conditions: "名詞的用法で主語が長くなるときは、文頭に形式主語 It を置いて『It is + 形容詞 + to + 原形』とするのが自然です。形容詞的用法では元の動詞に前置詞が必要なら忘れずに残します（a chair to sit on / a pen to write with）。",
      steps: [
        {
          text: "名詞的用法（〜すること）を見分ける：want / hope / decide / try などの後ろ（目的語 O）、be動詞の後ろ（補語 C）、あるいは文頭や It is ~ to ...（主語 S）に入っていれば名詞的用法。"
        },
        {
          text: "形容詞的用法（〜するための／〜すべき）を見分ける：something / water / time / a lot of homework などの『名詞・代名詞のすぐ後ろ』からそれを説明していれば形容詞的用法。"
        },
        {
          text: "副詞的用法を見分ける：文の要素（SVやSVC）が完成したあとに付いて「〜するために（目的）」「glad / surprised / sorry + to 〜（感情の原因）」「grow up to be 〜（結果）」などの意味を補う。"
        }
      ],
      example: {
        question: "次の下線部の to不定詞が名詞・形容詞・副詞のどの用法か答え、日本語に訳しなさい。(1) I have no time to watch TV. (2) He got up early to catch the first train. (3) My dream is to become a doctor.",
        answer: "(1) 形容詞的用法（time を後ろから修飾）：私にはテレビを見る時間がない。 (2) 副詞的用法（目的）：彼は始発電車に乗るために早起きした。 (3) 名詞的用法（補語 C）：私の夢は医者になることだ。"
      },
      keywords: "不定詞 to不定詞 名詞的用法 形容詞的用法 副詞的用法 形式主語 It is to 目的 感情の原因 結果",
      curriculumNote: "中2英語の最重要単元であり、高校では形容詞的用法の前置詞残留（a house to live in）や副詞的用法の「判断の根拠・結果（only to 〜）」へと発展します。"
    },
    {
      id: "eng-mid2-gerund-vs-inf",
      subject: "english",
      level: "middle",
      course: "middle-2",
      unit: "不定詞と動名詞",
      title: "動名詞の基本とto不定詞との使い分け",
      formula: "【動名詞】動詞-ing ＝「〜すること」（名詞と同じく S / O / C / 前置詞の目的語になる） ／ 【動名詞だけ O にとる動詞（メガフェプス）】mind / enjoy / give up / avoid / finish / escape / put off / stop（+ practice, quit, admit, deny） ／ 【to不定詞だけ O にとる動詞】want / hope / wish / decide / plan / promise / expect / refuse",
      formulaMode: "text",
      summary: "動詞に -ing をつけて『〜すること』と名詞の働きをさせるのが動名詞です。同じ『〜すること』を表す to不定詞と違い、動詞の目的語にとれるかどうかは『未来志向（to不定詞）』か『反復・過去の経験・中断（動名詞）』かのコアイメージで整理できます。",
      conditions: "前置詞（in / at / of / for / without / look forward to の to など）の後ろに動詞を置くときは、to不定詞は使えず必ず『動名詞（-ing）』にします！また remember / forget / try / stop は後ろに -ing が来るか to〜 が来るかで意味が大きく変わります。",
      steps: [
        {
          text: "前置詞の直後は無条件で動名詞（-ing）：Thank you for helping me. / I am looking forward to seeing you.（この to は前置詞なので seeing！）。"
        },
        {
          text: "動詞の後ろに -ing だけをとる動詞は「今やっている動作の反復・終了・回避（enjoy / finish / practice / avoid / mind / give up）」、to不定詞だけをとる動詞は「これから先の未来・目標（want / hope / decide / promise / plan / expect）」とイメージで分類する。"
        },
        {
          text: "両方をとるが意味が変わる 4 大動詞を必ず区別する：remember/forget + -ing（過去にしたことを〜する） vs + to〜（これからすることを〜する）、stop + -ing（〜するのをやめる） vs + to〜（〜するために立ち止まる）、try + -ing（試しに〜してみる） vs + to〜（〜しようと努力する）。"
        }
      ],
      example: {
        question: "括弧内の動詞を to不定詞または動名詞の適切な形にしなさい。(1) Would you mind ( open ) the window? (2) Don't forget ( lock ) the door before leaving. (3) I remember ( meet ) her in London two years ago.",
        answer: "(1) opening（mind は動名詞のみを目的語にとる） (2) to lock（これから鍵をかけることを忘れるな、なので to不定詞） (3) meeting（2 年前に会った過去の記憶なので動名詞）"
      },
      keywords: "動名詞 不定詞 使い分け メガフェプス enjoy finish avoid mind want hope decide remember forget stop try 前置詞の目的語",
      curriculumNote: "中2で導入され、高校入試・大学入試ともに空所補充で最も差がつく頻出文法項目です。前置詞 to + -ing（look forward to -ing / be used to -ing）もあわせて押さえます。"
    },
    {
      id: "eng-mid2-comparison-as",
      subject: "english",
      level: "middle",
      course: "middle-2",
      unit: "比較・最上級",
      title: "原級比較（as 〜 as）と倍数表現",
      formula: "【同等比較】as + 形容詞/副詞の原級 + as 〜（〜と同じくらい…） ／ 【劣等比較】not as (so) + 原級 + as 〜（〜ほど…ではない） ／ 【倍数表現】倍数（twice / three times / half）+ as + 原級 + as 〜 ／ 【慣用】as 〜 as possible（＝ as 〜 as S can：できるだけ〜）",
      formulaMode: "text",
      summary: "2 つのものが『同じくらい〜だ』と比べるときは、形容詞・副詞の元の形（原級）を 2 つの as ではさむ『as 〜 as』を使います。前に twice や three times を置くだけで『〜の 2 倍・3 倍…だ』という倍数表現にもなります。",
      conditions: "not as 〜 as は『〜と同じくらいではない＝〜より劣っている』という意味なので、比較級の『less 原級 than 〜』や主語を入れ替えた比較級に書き換えられます。また名詞を含む場合は『as many/much + 名詞 + as 〜』の語順にします。",
      steps: [
        {
          text: "最初の as は副詞（「同じくらい」）、後ろの as は接続詞（「〜と比べて」）。はさむ語が動詞を修飾するなら副詞の原級（run as fast as him）、補語や名詞修飾なら形容詞の原級（is as tall as him）を入れる。"
        },
        {
          text: "not as (so) A as B は「B ほど A ではない」＝「B のほうがより A だ」と書き換えられる。例：This river is not as long as that one. ＝ That river is longer than this one."
        },
        {
          text: "倍数表現は必ず『最初の as の前』に倍数詞（half / twice / three times）を置く。例：This room is twice as large as mine.（この部屋は私の部屋の 2 倍の広さだ）"
        }
      ],
      example: {
        question: "次の日本語を英語にしなさい。(1) できるだけ早く私に連絡してください。(2) この橋はあの橋の 3 倍の長さです。",
        answer: "(1) Please contact me as soon as possible.（または as soon as you can） (2) This bridge is three times as long as that one.（倍数 three times を最初の as の直前に置く）"
      },
      keywords: "原級比較 as as not as as 倍数表現 twice three times as soon as possible 比較 同等比較",
      curriculumNote: "中2の比較導入で学ぶ as 〜 as に、高校必須の倍数表現（倍数 + as 原級 as ＝ 倍数 + the 名詞 of）と数量形容詞の語順（as many books as）までを一気通貫で整理しています。"
    },
    {
      id: "eng-mid2-conjunctions",
      subject: "english",
      level: "middle",
      course: "middle-2",
      unit: "接続詞・前置詞・特殊構文",
      title: "等位接続詞と従位接続詞（時・理由・譲歩・条件）",
      formula: "【等位接続詞】and / but / or / so / for（対等な語・句・節を結ぶ） ／ 【名詞節を導く】that（〜ということ） ／ if・whether（〜かどうか） ／ 【副詞節を導く】時：when / while / before / after / until / as soon as ／ 理由：because / since / as ／ 条件：if / unless ／ 譲歩：although / though / even though",
      formulaMode: "text",
      summary: "接続詞は語と語、あるいは『主語＋動詞（節）』どうしをつなぐ接着剤です。対等に並べる『等位接続詞』と、主節に「時・理由・条件・譲歩」などの意味をぶら下げる『従位接続詞』の 2 グループに整理すると長文の構造が一気に見抜けます。",
      conditions: "日本語では『〜けれども、しかし…』『〜なので、だから…』と両方言えますが、英語では 1 組の 2 節に Although と but、Because と so を同時に入れることはできません（どちらか一方だけを使います！）。",
      steps: [
        {
          text: "等位接続詞（and / but / or）は左右に『同じ文法構造（名詞と名詞、VとV、SVとSV）』を並べる（平行構造）。命令文 + and 〜 は「〜しなさい、そうすれば…」、命令文 + or 〜 は「〜しなさい、さもないと…」。"
        },
        {
          text: "従位接続詞の後ろは必ず『S + V（節）』が続く。because（〜なので）vs because of（+名詞）、while（〜する間に）vs during（+名詞）、although（〜だけれども）vs despite / in spite of（+名詞）のように、接続詞と前置詞を混同しない。"
        },
        {
          text: "相関接続詞のペアもセットで覚える：both A and B（AもBも）、either A or B（AかBか）、neither A nor B（AもBも〜ない）、not only A but also B（AだけでなくBも）。"
        }
      ],
      example: {
        question: "括弧内から正しい語を選びなさい。(1) ( Although / Despite ) it was raining heavily, they went hiking. (2) Hurry up, ( and / or ) you will miss the bus. (3) We stayed home ( because / because of ) the typhoon.",
        answer: "(1) Although（後ろに it was raining という S+V があるので接続詞） (2) or（「急ぎなさい、さもないとバスに乗り遅れるよ」） (3) because of（後ろが the typhoon という名詞だけなので前置詞句）"
      },
      keywords: "接続詞 等位接続詞 従位接続詞 and but or so when while because although though if unless whether 相関接続詞 平行構造",
      curriculumNote: "中2の接続詞（when / if / because / that）を土台に、高校入試・共通テストで頻出の「接続詞 vs 前置詞」「Although と but の併用禁止」「相関接続詞」までを一括整理します。"
    },

    // ==================== 中3：現在完了・分詞修飾・関係代名詞・仮定法過去（4件） ====================
    {
      id: "eng-mid3-present-perfect",
      subject: "english",
      level: "middle",
      course: "middle-3",
      unit: "時制と完了形",
      title: "現在完了の3用法（継続・経験・完了）と過去形との違い",
      formula: "【形】have / has + 過去分詞（p.p.） ＝ 過去と『現在』をつなぐ線 ／ ①継続：「ずっと〜している」（for + 期間 / since + 起点 / How long ~?） ／ ②経験：「〜したことがある」（ever / never / once / before / have been to） ／ ③完了・結果：「ちょうど〜した／〜してしまった」（already / just / yet / have gone to）",
      formulaMode: "text",
      summary: "過去形が『過去のある一点』だけを切り取るのに対し、現在完了（have + 過去分詞）は『過去の出来事が今この現在までつながっている』ことを表します。文脈や目印の副詞によって継続・経験・完了（結果）の 3 用法に読み分けます。",
      conditions: "現在完了は『現在』に焦点があるため、yesterday / last year / two days ago / When ~? のような『明確な過去の一時点を表す語句』とは一緒に使えません！（× I have seen him yesterday. → ○ I saw him yesterday.）",
      steps: [
        {
          text: "3 用法の目印（シグナル語）で素早く判断する：継続は for（〜の間）・since（〜以来）、経験は ever・never・〜 times・before、完了は just・already（肯定文）・yet（否定文「まだ」・疑問文「もう」）。"
        },
        {
          text: "have been to 〜 と have gone to 〜 の違いに注意する：have been to 〜 は「〜へ行ったことがある（経験）／〜へ行ってきたところだ（完了）」で今は戻っている。have gone to 〜 は「〜へ行ってしまって今ここにいない（結果）」なので主語に I / you は使わない。"
        },
        {
          text: "「〜年前に死んだ（died）」のような瞬間動作は for 10 years とそのまま継続にできないため、He has been dead for ten years. のように状態を表す表現にする。"
        }
      ],
      example: {
        question: "誤りがあれば正しく直し、正しい文は日本語に訳しなさい。(1) When have you visited Kyoto? (2) She has gone to Hawaii, so she isn't in Japan now.",
        answer: "(1) 誤り → When did you visit Kyoto?（When は明確な過去の一点を尋ねるため現在完了とは使えない） (2) 正しい文：彼女はハワイへ行ってしまったので、今日本にいない。"
      },
      keywords: "現在完了 have has 過去分詞 継続 経験 完了 結果 for since already just yet ever never have been to have gone to 過去形との違い",
      curriculumNote: "中3で学ぶ現在完了の 3 用法と、高校で必ず問われる「過去を表す語句との共起禁止」「have been to / have gone to の区別」をまとめて習得できます。"
    },
    {
      id: "eng-mid3-participle-mod",
      subject: "english",
      level: "middle",
      course: "middle-3",
      unit: "分詞と分詞構文",
      title: "現在分詞と過去分詞の名詞修飾・感情動詞の分詞",
      formula: "【現在分詞（V-ing）】能動・進行：「〜している…」 ／ 【過去分詞（p.p.）】受動・完了：「〜された…／〜してしまった…」 ／ 【語順】1語なら名詞の前（a sleeping baby） ／ 2語以上のかたまりなら名詞の後ろ（a baby sleeping on the bed） ／ 【感情動詞】原因・モノは -ing（exciting）／ 感じるヒトは -ed（excited）",
      formulaMode: "text",
      summary: "分詞は動詞を『形容詞（名詞を説明する語）』として使う形です。修飾される名詞との間に『〜する（能動）』関係があれば現在分詞（-ing）、『〜される（受動）』関係があれば過去分詞（-ed / p.p.）を選びます。",
      conditions: "excite / surprise / interest / bore / tire / satisfy などの『感情動詞』は本来「（人）を〜させる」という他動詞です。したがって、モノや出来事が「人をワクワクさせる」なら exciting、人が「ワクワクさせられた（感じる）」なら excited になります。",
      steps: [
        {
          text: "名詞と分詞のあいだに「主語＋動詞」の関係を当てはめてみる。「赤ちゃんが眠っている（能動）」なら sleeping baby、「手紙が英語で書かれている（受動）」なら a letter written in English。"
        },
        {
          text: "修飾語の長さを確認する。分詞 1 語だけなら原則名詞の前（a broken window / fallen leaves）、後ろに前置詞句や目的語が付いて 2 語以上になったら必ず名詞の後ろから修飾する（the boy playing soccer over there）。"
        },
        {
          text: "感情動詞の分詞は「モノ＝ -ing、ヒト＝ -ed」と単純暗記するだけでなく、「その名詞が感情を『与える側（-ing）』か『受ける側（-ed）』か」で判断すると、an interesting person（面白い人）のような問題でも迷わない。"
        }
      ],
      example: {
        question: "括弧内の動詞を現在分詞または過去分詞にしなさい。(1) The language ( speak ) in Brazil is Portuguese. (2) Everyone was ( surprise ) at the ( surprise ) news.",
        answer: "(1) spoken（言語は「話される」側＝受動なので過去分詞。後ろに in Brazil があるため後置修飾） (2) surprised / surprising（Everyone は驚きを感じる側なので -ed、news は驚きを与える側なので -ing）"
      },
      keywords: "分詞 現在分詞 過去分詞 後置修飾 前置修飾 能動 受動 感情動詞 exciting excited surprising surprised interesting interested",
      curriculumNote: "中3で初めて習う後置修飾の代表格であり、高校の長文読解で「長い主語（S）」を見抜く鍵となります。感情動詞の -ing / -ed の識別は入試超頻出です。"
    },
    {
      id: "eng-mid3-relative-basic",
      subject: "english",
      level: "middle",
      course: "middle-3",
      unit: "関係代名詞・関係副詞",
      title: "関係代名詞（who / which / that）の主格・目的格・所有格",
      formula: "【構造】先行詞（名詞） + 関係代名詞 + 不完全な文（主語または目的語が 1 つ欠けている） ／ 【先行詞＝人】主格 who (that) ／ 目的格 whom・who (that・省略可) ／ 所有格 whose ／ 【先行詞＝モノ・動物】主格 which (that) ／ 目的格 which (that・省略可) ／ 所有格 whose",
      formulaMode: "text",
      summary: "関係代名詞は『接続詞＋代名詞』の 2 役を兼ね、後ろの文をまるごと大きな形容詞にして直前の名詞（先行詞）を詳しく説明します。関係代名詞節の中には、先行詞が抜けた『穴（主語または目的語の欠落）』が必ず 1 つあります。",
      conditions: "目的格の関係代名詞は省略できるため、『名詞 + S + V』が突然並んだら間に目的格の that / which / who が省略されている（接触節）と見抜くのが読解のコツです！ただし主格の関係代名詞は原則省略できません。",
      steps: [
        {
          text: "ステップ 1（先行詞を確認）：直前の名詞が「人」か「人以外（モノ・動物）」かを見る。所有格（〜の）は人でもモノでも whose を使う（whose + 名詞の形）。"
        },
        {
          text: "ステップ 2（後ろの文の『穴』を探す）：関係代名詞の直後にいきなり動詞（V）が来れば主語が欠けているので『主格』、直後に S + V が続いて目的語（または前置詞の目的語）が欠けていれば『目的格』。"
        },
        {
          text: "ステップ 3（that が好まれる場合）：先行詞に最上級・序数（the first）・all / every / no / only / the same や「人とモノの両方」が含まれるときは、ふつう関係代名詞 that を選ぶ。"
        }
      ],
      example: {
        question: "空所に適切な関係代名詞を入れなさい（省略できるものは括弧書きも示す）。(1) I know a girl (  ) father is a famous pianist. (2) This is the book (  ) I bought yesterday. (3) He is the boy (  ) won the gold medal.",
        answer: "(1) whose（「彼女の父が…」＝所有格） (2) which / that（省略可：bought の目的語が欠けている目的格） (3) who / that（省略不可：直後に動詞 won が来ている主格）"
      },
      keywords: "関係代名詞 先行詞 who which that whom whose 主格 目的格 所有格 省略 接触節 形容詞節",
      curriculumNote: "中3で主格・目的格（接触節）を学び、高校で所有格 whose や連鎖関係代名詞へと拡張されます。「関係代名詞の後ろは不完全な文」という原則が、後の関係副詞との見分けの決め手になります。"
    },
    {
      id: "eng-mid3-subjunctive-past",
      subject: "english",
      level: "middle",
      course: "middle-3",
      unit: "仮定法",
      title: "仮定法過去（現在の事実に反する仮定）",
      formula: "【形】If + S + 動詞の過去形（be動詞は were / was）, S + would / could / might + 動詞の原形 ／ 【意味】もし（今）〜なら、…するのに（実際には今は〜ではない） ／ 【ポイント】『現在の話』をわざと『過去形』に 1 つずらして「現実ではない距離感」を出す！",
      formulaMode: "text",
      summary: "『もし今お金がたくさんあったらなあ』『もし鳥だったら飛べるのに』のように、現在の事実とは反対のことや実現しそうにない妄想を語るときに使うのが仮定法過去です。動詞は過去形でも、表す時間はあくまで『現在』です。",
      conditions: "条件節（If 節）の be動詞は、主語が I や he であっても伝統的・テスト標準では『were』を使います（If I were you, ...）。口語では was も使われますが、入試の空所補充や英作文では were を選ぶのが安全です。",
      steps: [
        {
          text: "まず「直説法の if（現実の条件）」と区別する。「明日晴れたら行くよ（あり得る）」は If it is sunny tomorrow, I will go.。「今もし時間があれば行けるのに（実際は時間がない）」は仮定法過去 If I had time now, I could go."
        },
        {
          text: "仮定法過去の公式に当てはめる：If 節は『動詞の過去形（be動詞は were）』、帰結節（主節）は必ず『助動詞の過去形（would / could / might）+ 動詞の原形』をセットにする。"
        },
        {
          text: "「実際には〜ではないので、…できない」という直説法の現在形とセットで理解する。例：If I knew his number, I would call him. ＝ As I don't know his number, I won't call him."
        }
      ],
      example: {
        question: "次の日本語を仮定法過去を使って英語にしなさい。(1) もし私があなたなら、その仕事を引き受けるのに。(2) もし私に翼があれば、あなたのところへ飛んでいけるのに。",
        answer: "(1) If I were you, I would take the job. (2) If I had wings, I could fly to you."
      },
      keywords: "仮定法 仮定法過去 If I were you would could might 現在の事実に反する仮定 現実との距離",
      curriculumNote: "2021年度からの新学習指導要領で中3英語に正式導入された最重要表現。高校の仮定法過去完了・混合仮定法・I wish・倒置構文すべての土台になります。"
    },

    // ==================== 高校英語（基礎・文法）：文の要素・5文型・時制・受動態・助動詞・準動詞・比較（16件） ====================
    {
      id: "eng-basic-phrases-clauses",
      subject: "english",
      level: "high",
      course: "english-basic",
      unit: "品詞・句と節・文の種類（中学基礎）",
      title: "句と節の違い・文の5要素（S / V / O / C / M）",
      formula: "【句（Phrase）】2語以上で『S+V を含まない』かたまり（名詞句・形容詞句・副詞句） ／ 【節（Clause）】2語以上で『S+V を含む』かたまり（名詞節・形容詞節・副詞節） ／ 【主要素】S（主語）・V（述語動詞）・O（目的語）・C（補語） ／ 【修飾語】M（Modifier：文型カウントから外す）",
      formulaMode: "text",
      summary: "長い英文をスッキリ読み解く秘訣は、2 語以上のかたまりを『句（S+Vなし）』と『節（S+Vあり）』に分け、それぞれが文の中で『名詞・形容詞・副詞』のどれとして働いているかを捉えることです。前置詞+名詞などの修飾語（M）をカッコで括ると文の骨格（SVOC）が浮かび上がります。",
      conditions: "S・O になれる品詞は『名詞（名詞句・名詞節）』だけ！C（補語）になれるのは『名詞または形容詞』だけ！副詞や前置詞句（in the park など）は原則 M（修飾語）であり、O や S にはなれません。",
      steps: [
        {
          text: "品詞と文の要素の対応表を頭に入れる：名詞 → S / O / C になれる、形容詞 → C または名詞を修飾する M、副詞 → 動詞や文を修飾する M（S/O/C にはならない）。"
        },
        {
          text: "句（Phrase）と節（Clause）を見分ける：to study English / in the morning（S+V がないので『句』）、that he is honest / when she arrived（S+V があるので『節』）。"
        },
        {
          text: "長い文では『前置詞＋名詞』や副詞節を (M) として括弧でくくり、残った骨格 S・V・O・C を確認する習慣をつけると、複雑な構文でも正確に訳せるようになる。"
        }
      ],
      example: {
        question: "次の文の下線部が『名詞節・形容詞節・副詞節』のどれか答えなさい。(1) I know [that he is kind]. (2) This is the house [where he lives]. (3) Call me [when you arrive at the station].",
        answer: "(1) 名詞節（know の目的語 O になっている） (2) 形容詞節（直前の名詞 the house を修飾している） (3) 副詞節（主節の動詞 Call の時を修飾する M）"
      },
      keywords: "句 節 Phrase Clause 文の要素 S V O C M 修飾語 名詞句 形容詞句 副詞句 名詞節 形容詞節 副詞節",
      curriculumNote: "高校英語の最初に必ず押さえる英文解釈の設計図。品詞（名詞・形容詞・副詞）と文の要素（SVOCM）の対応がわかると、5文型・不定詞・関係詞・接続詞がすべて 1 本の線でつながります。"
    },
    {
      id: "eng-basic-5patterns-overview",
      subject: "english",
      level: "high",
      course: "english-basic",
      unit: "5文型（SV〜SVOC）",
      title: "5文型の全体像と見分け方（自動詞・他動詞と M の除外）",
      formula: "第1文型：S + V（自動詞・完了） ／ 第2文型：S + V + C（S = C が成立） ／ 第3文型：S + V + O（S ≠ O、動作の対象） ／ 第4文型：S + V + O₁ + O₂（O₁ ≠ O₂、「O₁ に O₂ を」） ／ 第5文型：S + V + O + C（O = C の主語・述語関係）",
      formulaMode: "text",
      summary: "英語のあらゆる文は、修飾語（M）を取り除くと必ず『第1〜第5文型』の 5 パターンのいずれかに分類できます。動詞の意味は文型によって決まるため、見慣れない動詞でも文型がわかれば大まかな意味を推測できます。",
      conditions: "文型を判定する大前提は『前置詞＋名詞（例：to school, in Tokyo）や副詞（例：fast, yesterday）をすべて M として外す』ことです。その後、V の後ろに名詞・形容詞が何個残るか、さらにイコール（＝）関係が成り立つかで 1 発で判別できます。",
      steps: [
        {
          text: "手順①（M を消す）：副詞や「前置詞＋名詞」をカッコでくくって除外し、動詞 V の後ろに残った『名詞・形容詞』の個数を数える。"
        },
        {
          text: "手順②（V の後ろが 0 個 → 第1文型 SV ／ 1 個 → 第2文型 SVC か 第3文型 SVO）：後ろが形容詞なら即 SVC。名詞なら『S ＝ その名詞』が成り立つか確認し、成り立てば第2文型（He became a doctor.）、成り立たなければ第3文型（He met a doctor.）。"
        },
        {
          text: "手順③（V の後ろが 2 個 → 第4文型 SVOO か 第5文型 SVOC）：2 つ目が形容詞なら即 SVOC。名詞が 2 つ並んだら『前の名詞 ＝ 後ろの名詞』を検証し、成り立てば第5文型（call him Ken：彼＝ケン）、成り立たなければ第4文型（give him a book：彼≠本）。"
        }
      ],
      example: {
        question: "次の 2 文の文型（第1〜第5文型）をそれぞれ判定し、理由を説明しなさい。(1) He made her a nice doll. (2) He made her a famous singer.",
        answer: "(1) 第4文型（SVOO）：her ≠ a nice doll なので「彼女にすてきな人形を作ってあげた」。 (2) 第5文型（SVOC）：her ＝ a famous singer が成り立つので「彼女を有名な歌手にした」。"
      },
      keywords: "5文型 文型 SV SVC SVO SVOO SVOC 自動詞 他動詞 補語 目的語 修飾語 見分け方 イコール関係",
      curriculumNote: "高校英語の最重要フレームワーク。同じ動詞 make や find でも第3・4・5文型で意味が劇的に変わるため、英文解釈・英作文の両面で最優先に身につけるべき思考法です。"
    },
    {
      id: "eng-basic-sv",
      subject: "english",
      level: "high",
      course: "english-basic",
      unit: "5文型（SV〜SVOC）",
      title: "第1文型（SV）と There is 構文・存在・移動の自動詞",
      formula: "【第1文型】S + V (+ M) ／ 動詞 V は『完全自動詞』（目的語 O も補語 C もとらない） ／ 【倒置形】There + be動詞 + S + M（S が存在する：動詞の単複は後ろの S に合わせる） ／ 【重要自動詞の訳し方】be（存在する・いる）／ go・come（移動）／ live（住む）／ work（機能する・効果がある）／ matter（重要だ）／ pay（割に合う）",
      formulaMode: "text",
      summary: "第1文型（SV）は『主語が動く・存在する・起こる』という最もシンプルな骨格です。後ろに前置詞句や副詞（M）が長く続いても、文型としては SV になります。『There is / are + 主語』も第1文型の倒置パターンです。",
      conditions: "第1文型の動詞は目的語を直接とれない『自動詞』なので、後ろに名詞をつなぐときは必ず前置詞（look at / listen to / arrive at / wait for / graduate from）を挟みます。また There is 構文の S には原則『不特定の名詞（a / some / many など）』を置きます。",
      steps: [
        {
          text: "S + V だけで文が完結し、後ろの「前置詞＋名詞」や副詞はすべて M（修飾語）として扱う。例：The sun rises (in the east). / She lives (in Kyoto)."
        },
        {
          text: "There is / are 構文では There は副詞（M）であり主語ではない。動詞の後ろに来る名詞が本当の主語 S なので、S が単数なら is、複数なら are を使う（There are two books on the desk.）。"
        },
        {
          text: "第1文型で使われると特別な意味になる重要自動詞を覚える：do（間に合う：This will do.）、matter / count（重要である：Time matters.）、pay（割に合う・利益になる：Honesty pays.）、work（うまくいく・効く：The medicine worked.）。"
        }
      ],
      example: {
        question: "次の文の文型を確認し、下線部の動詞の意味に注意して日本語に訳しなさい。(1) There were many people at the concert. (2) What you say does not matter at all.",
        answer: "(1) 第1文型（SV）：そのコンサートにはたくさんの人々がいた。（主語は many people なので were） (2) 第1文型（SV）：あなたの言うことはまったく重要ではない。（matter＝重要である）"
      },
      keywords: "第1文型 SV 完全自動詞 There is There are 存在 移動 matter count pay work do 自動詞",
      curriculumNote: "第1文型は一見単純に見えますが、There is 構文の単複一致や「matter / count / pay / do」のような重要自動詞の意味は共通テスト・私大入試の頻出ポイントです。"
    },
    {
      id: "eng-basic-svc",
      subject: "english",
      level: "high",
      course: "english-basic",
      unit: "5文型（SV〜SVOC）",
      title: "第2文型（SVC）と連結動詞（S = C の関係）",
      formula: "【第2文型】S + V + C ／ S = C（主語＝補語）の関係が成立 ／ 【補語 C になれる品詞】名詞・形容詞（副詞は不可！） ／ 【4大連結動詞グループ】①存在・維持：be / keep / remain / stay ／ ②変化：become / get / grow / turn / go / fall ／ ③知覚：look / sound / smell / taste / feel ／ ④判明・外見：seem / appear / prove / turn out",
      formulaMode: "text",
      summary: "第2文型（SVC）の動詞 V は、主語 S と補語 C を『＝（イコール）』で結ぶつなぎ役（連結動詞）です。be動詞だけでなく『〜に見える（look）』『〜になる（become / get / turn）』『〜のままでいる（remain / stay）』など、4 グループの動詞をまとめて覚えると読解精度が跳ね上がります。",
      conditions: "日本語では『おいしそうに（副詞っぽい）見える』『静かに（副詞っぽい）している』と訳すため、うっかり副詞を選びがちですが、補語 C になれるのは必ず『形容詞（または名詞）』です！（× look happily → ○ look happy ／ × remain silently → ○ remain silent）",
      steps: [
        {
          text: "S と V の後ろの語を be動詞でつないで意味が通れば第2文型（SVC）。例：The milk went bad.（The milk ＝ bad：牛乳が腐った）、The rumor proved true.（The rumor ＝ true：うわさは本当だとわかった）。"
        },
        {
          text: "知覚の連結動詞（look / sound / smell / taste / feel）の後ろは『直接形容詞』または『like + 名詞』をとる。例：That sounds great.（形容詞） / That sounds like a good idea.（like + 名詞）。"
        },
        {
          text: "「〜になる」系動詞のニュアンス差も押さえる：get（日常的変化：get dark）、grow（徐々の変化：grow old）、turn（色・性質の変化：turn red）、go（悪い方向への変化：go bad / go mad）、fall（ある状態に陥る：fall asleep / fall ill）。"
        }
      ],
      example: {
        question: "括弧内から適切な語を選びなさい。(1) The soup smells ( delicious / deliciously ). (2) Please remain ( calm / calmly ) during the emergency. (3) That idea sounds ( good / like good ).",
        answer: "(1) delicious（smell の補語 C なので形容詞） (2) calm（remain の補語 C なので形容詞） (3) good（形容詞だけなら like は不要。like の後ろには名詞を置く）"
      },
      keywords: "第2文型 SVC 補語 連結動詞 不完全自動詞 S=C look sound smell taste feel remain stay become turn prove",
      curriculumNote: "SVC で「形容詞 vs 副詞」を問う問題は大学入試の文法問題の大定番。さらに remain / prove / turn out + 形容詞の用法は英文読解で極めてよく登場します。"
    },
    {
      id: "eng-basic-svo",
      subject: "english",
      level: "high",
      course: "english-basic",
      unit: "5文型（SV〜SVOC）",
      title: "第3文型（SVO）と自動詞と紛らわしい他動詞",
      formula: "【第3文型】S + V + O ／ V は『完全他動詞』（前置詞なしで直接名詞 O をとる） ／ 【前置詞が不要な要注意他動詞】marry（〜と結婚する）／ discuss（〜について議論する）／ enter（〜に入る）／ reach（〜に着く）／ attend（〜に出席する）／ resemble（〜に似ている）／ approach（〜に近づく）／ mention（〜に言及する）",
      formulaMode: "text",
      summary: "第3文型（SVO）は英語で最も使用頻度が高く、『主語が対象（目的語 O）に働きかける』文型です。最大の攻略ポイントは、日本語の『〜と・〜について・〜に』につられて不要な前置詞をつけてしまいがちな『自動詞と紛らわしい他動詞』を完全マスターすることです。",
      conditions: "他動詞の後ろには前置詞を入れず直接目的語を置きます（× discuss about the problem → ○ discuss the problem）。逆に explain / suggest / say / apologize / complain などは「〜に（人）」を直接 O にとれず『to + 人』が必要な第3文型（SVO + to 人）である点も超重要です。",
      steps: [
        {
          text: "日本語訳に「に・と・について」が付くのに前置詞不要の他動詞 8 選をセットで暗記する：marry O（with不要）、discuss O（about不要）、enter O（into不要）、reach O（at/to不要）、attend O（to不要）、resemble O（to/with不要）、approach O（to不要）、answer O（to不要）。"
        },
        {
          text: "逆に「第3文型でよく使う『動詞 + O + 前置詞 + 名詞』の型」もまとめる：rob A of B / deprive A of B（AからBを奪う）、prevent A from -ing（Aが〜するのを妨げる）、provide A with B（AにBを供給する）、inform A of B（AにBを知らせる）。"
        },
        {
          text: "名詞節（that節・whether節・疑問詞節）や to不定詞・動名詞がまるごと 1 つの長い O になっても文型は第3文型（SVO）である。"
        }
      ],
      example: {
        question: "次の文の誤りを正しく直しなさい。(1) We discussed about the plan for two hours. (2) He married with a famous actress last year. (3) The train reached at Tokyo Station on time.",
        answer: "(1) about を削除 → We discussed the plan for two hours. (2) with を削除 → He married a famous actress last year. (3) at を削除 → The train reached Tokyo Station on time."
      },
      keywords: "第3文型 SVO 他動詞 完全他動詞 紛らわしい他動詞 discuss marry enter reach attend resemble approach rob provide prevent",
      curriculumNote: "discuss / marry / enter / reach / attend / resemble は大学入試の正誤・空所補充で最もよく狙われる語法群。SVO + 前置詞の型（provide A with B 等）もここで整理します。"
    },
    {
      id: "eng-basic-svoo",
      subject: "english",
      level: "high",
      course: "english-basic",
      unit: "5文型（SV〜SVOC）",
      title: "第4文型（SVOO）と第3文型（to / for）への書き換え",
      formula: "【第4文型】S + V + O₁（人） + O₂（モノ） ＝「O₁ に O₂ を与える／してあげる」 ／ 【第3文型への書き換え】S + V + O₂（モノ） + to / for / of + O₁（人） ／ to型（相手が必須）：give / send / show / teach / tell / lend / pass / hand ／ for型（相手がいなくても動作可能）：buy / make / cook / get / find / choose ／ of型：ask",
      formulaMode: "text",
      summary: "第4文型（SVOO）は『（人）に（モノ）を与える・伝える・買ってあげる』と目的語を 2 つ並べる文型です。目的語の順序を入れ替えて第3文型（SVO + 前置詞 + 人）に書き換えるときの『to と for の見分け』が核心です。",
      conditions: "explain（説明する）・suggest（提案する）・introduce（紹介する）・say（言う）は日本語では「人に〜を説明する」と言えますが、英語では第4文型（SVOO）をとれません！必ず『explain + モノ + to + 人』の第3文型で書きます（× explain me the rule → ○ explain the rule to me）。",
      steps: [
        {
          text: "to型と for型の見分け方（丸暗記不要！）：相手がいないと成立しない動作（渡す give・見せる show・教える teach・送る send・貸す lend）は『到達点の to』。相手がいなくても 1 人でできる動作（買う buy・作る make・料理する cook・見つける find）は『〜のためにの for』。"
        },
        {
          text: "例外の of型は ask（尋ねる・頼む）が代表：ask him a question ＝ ask a question of him。また cost / envy / save などは原則 SVOO のまま使う（It cost me ten dollars.）。"
        },
        {
          text: "SVOO をとれない 4 大要注意動詞（explain / suggest / introduce / say）は必ず第3文型『V + モノ + to + 人』または『V + to + 人 + that節』にする。例：He explained to me why he was late."
        }
      ],
      example: {
        question: "次の文を指示どおりに書きかえ、誤文は正しく直しなさい。(1) My father bought me a new bicycle.（第3文型に） (2) Please explain me how to use this machine.（誤り訂正）",
        answer: "(1) My father bought a new bicycle for me.（buy は 1 人でもできる動作なので for） (2) Please explain to me how to use this machine.（または explain how to use this machine to me。explain は SVOO 不可）"
      },
      keywords: "第4文型 SVOO 第3文型 書き換え to型 for型 of型 give buy make explain suggest introduce say 授与動詞",
      curriculumNote: "中2で登場する SVOO を高校レベルまで引き上げる単元。to と for の理由づけと「explain / suggest / say は SVOO 不可」のルールは英作文・正誤問題の最重要得点源です。"
    },
    {
      id: "eng-basic-svoc",
      subject: "english",
      level: "high",
      course: "english-basic",
      unit: "5文型（SV〜SVOC）",
      title: "第5文型（SVOC）と知覚動詞・使役動詞（O = C の関係）",
      formula: "【第5文型】S + V + O + C ／ O = C（O が C である／O が C する）という主語・述語関係が成立 ／ 【C の種類】①名詞・形容詞（make / keep / leave / call / name / find / think） ／ ②to不定詞（want / ask / tell / allow / force / enable / expect + O + to do） ／ ③原形不定詞：使役（make / have / let）＋ 知覚（see / hear / feel / watch）+ O + 原形",
      formulaMode: "text",
      summary: "第5文型（SVOC）は『O が C の状態になるように V する』『O が C であると V する』という英語の超重要構造です。C の位置には名詞・形容詞だけでなく、to不定詞・原形不定詞・分詞（-ing / p.p.）が入るため、動詞ごとにどの C をとるかを体系立てて押さえます。",
      conditions: "hope / suggest / propose / demand は『V + O + to do』の形をとれません！（× I hope you to succeed. → ○ I hope that you will succeed.）。また、使役動詞・知覚動詞で O と動作の関係が『受動（〜される）』のときは原形ではなく『過去分詞（p.p.）』を使います（have my hair cut）。",
      steps: [
        {
          text: "基本の SVOC（C＝名詞・形容詞）：call O C（OをCと呼ぶ）、keep/leave O C（OをCのままにしておく）、make O C（OをCにする）、find/think/believe O C（OがCだとわかる・思う）。O が長くなると形式目的語 it を使う（I found it difficult to solve the problem.）。"
        },
        {
          text: "V + O + to do 型（未来志向の働きかけ）：want / tell / ask / advise / allow / force / cause / enable / encourage + O + to do はすべて「O が〜するように仕向ける・許す・可能にする」という意味になる。"
        },
        {
          text: "使役動詞（make＝強制 / have＝依頼・手配 / let＝許可）と知覚動詞（see / watch / hear / feel）は『O が能動的に〜する』なら原形不定詞（知覚動詞は進行中なら -ing）、『O が〜される』なら過去分詞（p.p.）を C に置く。なお help は O の後ろに原形・to不定詞の両方OK。"
        }
      ],
      example: {
        question: "括弧内の動詞を適切な形にしなさい。(1) The sad movie made everyone ( cry ). (2) My parents allowed me ( go ) abroad alone. (3) I couldn't make myself ( understand ) in French.",
        answer: "(1) cry（使役動詞 make + O + 原形不定詞） (2) to go（allow + O + to do 型） (3) understood（自分自身はフランス語で「理解される」受動側なので過去分詞：make oneself understood）"
      },
      keywords: "第5文型 SVOC 補語 O=C 使役動詞 make have let 知覚動詞 see hear feel watch 原形不定詞 want O to do 形式目的語 it",
      curriculumNote: "高校英語文法の王様ともいえる単元。SVOC の見抜き方は長文読解・和訳・自由英作文・受動態（知覚・使役の受動態で to が復活）のすべてに直結します。"
    },
    {
      id: "eng-basic-perfect-adv",
      subject: "english",
      level: "high",
      course: "english-basic",
      unit: "時制と完了形",
      title: "過去完了・未来完了・完了進行形",
      formula: "【過去完了】had + 過去分詞（過去のある時点までの継続・経験・完了／大過去） ／ 【未来完了】will have + 過去分詞（未来のある時点までの継続・経験・完了） ／ 【完了進行形】have / has / had / will have + been + 動詞-ing（ある基準時までずっと動作が継続中）",
      formulaMode: "text",
      summary: "現在完了の基準点（現在）を『過去の一点』にずらしたのが過去完了、『未来の一点』にずらしたのが未来完了です。さらに『状態ではなく動作をずっとやり続けている』ことを強調するときに完了進行形（have been -ing）を使います。",
      conditions: "過去完了の『大過去』は「過去の出来事よりさらに前の出来事」を表しますが、before や after のように前後関係が接続詞から明らかな場合は普通の過去形でも表せます。また状態動詞（know / live 以外の know / belong / have など）は完了進行形にはしません。",
      steps: [
        {
          text: "過去完了（had + p.p.）は『基準となる過去』が文脈に必ず存在する。例：When I arrived at the station, the train had already left.（駅に着いた過去より『さらに前』に電車が出てしまった＝完了・大過去）。"
        },
        {
          text: "未来完了（will have + p.p.）は by next month / by the time S + 現在形 などの『未来の基準点』と一緒に使う。例：By next April, I will have lived in Tokyo for five years."
        },
        {
          text: "完了形と完了進行形を使い分ける：「今ちょうど終えた（完了）」や回数（three times）を言うときは完了形（I have read this book twice.）、「ずっと降り続けている・勉強し続けている（動作の継続）」は完了進行形（It has been raining since morning.）。"
        }
      ],
      example: {
        question: "括弧内の動詞を適切な形にしなさい。(1) He lost the watch that his father ( give ) him. (2) She ( study ) English for three hours now. (3) By the time you get back, I ( finish ) this report.",
        answer: "(1) had given（失くした過去より前に父がくれた＝大過去なので過去完了） (2) has been studying（3 時間ずっと勉強し続けている動作の継続なので現在完了進行形） (3) will have finished（君が戻る未来の時点までに終わっている＝未来完了）"
      },
      keywords: "過去完了 大過去 had 過去分詞 未来完了 will have 過去分詞 完了進行形 have been ing 基準点 by the time",
      curriculumNote: "高校英語基礎で学ぶ完了形の完全版。基準点（過去・現在・未来）を時間軸上にプロットして判断する習慣をつけると、時制問題での失点がゼロになります。"
    },
    {
      id: "eng-basic-tense-agreement",
      subject: "english",
      level: "high",
      course: "english-basic",
      unit: "時制と完了形",
      title: "時制の一致と時・条件の副詞節（現在形で未来を表す）",
      formula: "【時制の一致】主節が過去形 → 従属節も過去・過去完了へ 1 つずらす（例外：不変の真理・現在の習慣・歴史的事実・仮定法） ／ 【時・条件の副詞節】when / if / until / before / as soon as などの副詞節では『未来のことも現在形（未来完了は現在完了）』 ／ 【名詞節の when / if は未来形 will OK！】",
      formulaMode: "text",
      summary: "英文の時制で最大のひっかけが 2 つあります。1 つは主節が過去のときに that節内も過去へずらす『時制の一致』、もう 1 つは『時・条件を表す副詞節の中では will を使わず現在形で代用する』という大原則です。",
      conditions: "『if＝もし〜なら（副詞節）』は will 不可ですが、『if＝〜かどうか（名詞節：know / ask / wonder の目的語）』では普通に will を使います！同様に『when＝〜するとき（副詞節）』は will 不可、『when＝いつ〜するか（名詞節）』は will OK です。ここが高校入試・大学入試の最頻出ポイントです！",
      steps: [
        {
          text: "時制の一致：He says that he is busy. → 主節を過去にすると He said that he was busy.。元が過去形・現在完了なら過去完了（had + p.p.）、will / can / may は would / could / might に変える。"
        },
        {
          text: "時制の一致を受けない 4 例外を覚える：①不変の真理（The teacher told us that the earth goes around the sun.）、②歴史的事実（World War II ended in 1945.）、③現在も続く習慣、④仮定法。"
        },
        {
          text: "when / if を見たら『名詞節か副詞節か』を判定する：動詞の目的語 O になっていて「いつ〜するか／〜かどうか」と訳せれば名詞節なので will を使う。文全体にかかる「〜するとき／もし〜なら」なら副詞節なので現在形（または現在完了）を使う！"
        }
      ],
      example: {
        question: "括弧内の動詞を適切な形にしなさい。(1) I don't know if it ( rain ) tomorrow. (2) If it ( rain ) tomorrow, we will cancel the picnic. (3) She told me that light ( travel ) faster than sound.",
        answer: "(1) will rain（know の目的語＝「雨が降るかどうか」の名詞節なので will をそのまま使う） (2) rains（「もし明日雨なら」＝条件の副詞節なので現在形） (3) travels（不変の真理なので時制の一致を受けず現在形）"
      },
      keywords: "時制の一致 時 条件 副詞節 名詞節 when if will 現在形 不変の真理 歴史的事実 例外",
      curriculumNote: "共通テスト・難関大文法問題の鉄板テーマ。「副詞節の when / if は現在形、名詞節の when / if は will 可」の対比は必ず図解と例文ごと定着させます。"
    },
    {
      id: "eng-basic-passive",
      subject: "english",
      level: "high",
      course: "english-basic",
      unit: "受動態・助動詞",
      title: "受動態の基本と群動詞・第4/5文型の受動態",
      formula: "【基本】S + be動詞 + 過去分詞（+ by 行為者） ／ 【進行・完了・助動詞】be being p.p. ／ have been p.p. ／ 助動詞 + be + p.p. ／ 【群動詞】1 語の他動詞とみなし前置詞を落とさない（be laughed at / be taken care of） ／ 【第5文型（知覚・使役）】能動で消えていた to が受動態で復活！（be made to do / be seen to do）",
      formulaMode: "text",
      summary: "受動態（be + 過去分詞）は『〜される』と動作を受ける側を主語にする表現です。基本形だけでなく、高校では『群動詞の受動態』『第4文型（SVOO）・第5文型（SVOC）の受動態』『by 以外の前置詞を使う重要受動態』までを一気に押さえます。",
      conditions: "自動詞（happen / occur / appear / disappear / consist of / belong to など）は目的語をもたないため、絶対に受動態にできません！（× An accident was happened. → ○ An accident happened.）。また『by 以外』をとる表現（be interested in / be surprised at / be covered with / be known to・for・as）も必須です。",
      steps: [
        {
          text: "能動態の目的語 O を主語に出し、動詞を be + 過去分詞に変える。進行形の受動態は is being built（建設されているところ）、完了形の受動態は has been used（ずっと使われている）のように be の形を変化させる。"
        },
        {
          text: "群動詞（laugh at / look up to / take care of / speak to）は 1 かたまりの動詞として扱い、受動態にしても末尾の前置詞・副詞を絶対に落とさない（He was laughed at by everyone.）。"
        },
        {
          text: "第4文型（SVOO）は O₁（人）・O₂（モノ）のどちらも主語にできる（モノを主語にすると人の前に to / for が現れる：A watch was given to me.）。第5文型（SVOC）の使役動詞 make と知覚動詞 see / hear は、受動態にすると原形不定詞の前に必ず to が復活する（He was made to wait.）。"
        }
      ],
      example: {
        question: "次の能動態の文を受動態に書きかえなさい。(1) Everyone looked up to her. (2) The teacher made us clean the classroom. (3) They are repairing the bridge now.",
        answer: "(1) She was looked up to by everyone.（群動詞 look up to の up to を落とさない） (2) We were made to clean the classroom by the teacher.（使役 make の受動態では to が復活！） (3) The bridge is being repaired now.（現在進行形の受動態：is being + p.p.）"
      },
      keywords: "受動態 受け身 be 過去分詞 群動詞 句動詞 第4文型 第5文型 使役動詞 知覚動詞 toの復活 進行形の受動態 完了形の受動態 自動詞",
      curriculumNote: "中2・中3の受動態から高校の群動詞・SVOO・SVOC（make/see の to 復活）・進行/完了の受動態までを網羅。受動態にできない自動詞（happen / consist of）も入試頻出です。"
    },
    {
      id: "eng-basic-modal-have-pp",
      subject: "english",
      level: "high",
      course: "english-basic",
      unit: "受動態・助動詞",
      title: "助動詞 + have + 過去分詞（過去への推量・後悔）",
      formula: "【過去の推量】must have p.p.（〜したにちがいない） ／ cannot have p.p.（〜したはずがない） ／ may [might] have p.p.（〜したかもしれない） ／ 【過去への後悔・非難】should [ought to] have p.p.（〜すべきだったのに［しなかった］） ／ should not have p.p.（〜すべきではなかったのに［してしまった］） ／ needn't have p.p.（〜する必要はなかったのに［してしまった］）",
      formulaMode: "text",
      summary: "助動詞の後ろは原形しか置けないため、『過去の出来事に対する今の推量・後悔』を表すときは『助動詞 + have + 過去分詞』の形を使います。確信度の高低（must ＞ may ＞ cannot）と『後悔（should have p.p.）』の 2 軸で整理しましょう。",
      conditions: "must have p.p.（〜したにちがいない）の反対は must not have p.p. ではなく『cannot [couldn't] have p.p.（〜したはずがない）』です！また didn't need to do（〜する必要がなく、実際しなかった）と needn't have p.p.（〜する必要はなかったのに、わざわざしてしまった）の違いにも要注意です。",
      steps: [
        {
          text: "過去への推量 3 段階をセットで覚える：確信（〜したにちがいない）＝ must have p.p.、可能性（〜したかもしれない）＝ may / might / could have p.p.、強い否定（〜したはずがない）＝ cannot / couldn't have p.p.。"
        },
        {
          text: "過去への後悔・非難（事実と逆＝仮定法的なニュアンス）：should have p.p.（〜すべきだったのにしなかった）、shouldn't have p.p.（〜すべきではなかったのにやってしまった）、could have p.p.（〜できたのにしなかった）。"
        },
        {
          text: "文脈から『推量（根拠がある）』か『後悔（実際に起きなかったことへの反省）』かを見抜く。例：The ground is wet. It must have rained last night.（根拠あり＝推量）／ I failed the exam. I should have studied harder.（反省＝後悔）。"
        }
      ],
      example: {
        question: "文脈に合うように空所に適切な語句を入れなさい。(1) The streets are wet. It (  ) (  ) (  ) last night.（昨夜雨が降ったにちがいない） (2) I'm sorry I broke your cup. I (  ) (  ) (  ) more careful.（もっと注意すべきだった）",
        answer: "(1) must have rained（濡れている根拠から過去を強く推量） (2) should have been（または ought to have been：過去の後悔）"
      },
      keywords: "助動詞 have 過去分詞 must have cannot have may have should have needn't have 推量 後悔 非難 確信度",
      curriculumNote: "高校英語の助動詞単元で最頻出の公式群。must have p.p. と should have p.p. の意味の混同や、cannot have p.p. との対比は共通テスト・私大・国公立すべてで繰り返し出題されます。"
    },
    {
      id: "eng-basic-modal-idioms",
      subject: "english",
      level: "high",
      course: "english-basic",
      unit: "受動態・助動詞",
      title: "重要助動詞表現（used to / would rather / had better / ought to）",
      formula: "used to + 原形（以前は〜したものだ／以前は〜だった［今は違う］） ／ would (often) + 原形（よく〜したものだ［過去の反復習慣のみ］） ／ had better (not) + 原形（〜したほうがよい［忠告・警告］） ／ would rather A than B（B するよりむしろ A したい） ／ ought (not) to + 原形（〜すべきだ ≒ should）",
      formulaMode: "text",
      summary: "単一の助動詞だけでなく、2〜3 語で 1 つの助動詞のように働く重要慣用表現です。特に『used to do』と『be used to -ing』の混同や、忠告のニュアンスが強い『had better』の否定の位置（had better not）が頻出ポイントです。",
      conditions: "used to do（以前は〜だった）と be used to 名詞/-ing（〜に慣れている）は形がそっくりですが意味も後ろの形もまったく別物です！また『提案・要求・主張・決定』の動詞（suggest / insist / demand / propose / order）に続く that 節では『(should) + 動詞の原形』を使う点もあわせて押さえます。",
      steps: [
        {
          text: "used to と would の違い：used to + 原形は過去の『状態（There used to be a park here.）』にも『習慣』にも使え、「今はもう違う」という対比を含む。would + 原形は過去の不規則な『動作の習慣』にしか使えない（状態動詞は不可）。"
        },
        {
          text: "had better + 原形は「〜したほうがよい（さもないと悪い結果になる）」という強い忠告。否定は必ず『had better not + 原形』（× hadn't better）。would rather A (than B) の否定は『would rather not + 原形』。"
        },
        {
          text: "may well + 原形（〜するのももっともだ／たぶん〜だろう）、may as well + 原形（〜したほうがましだ／〜してもよい）、cannot help -ing ＝ cannot but + 原形（〜せざるを得ない）も助動詞の定番慣用表現としてセットで覚える。"
        }
      ],
      example: {
        question: "括弧内から適切な表現を選びなさい。(1) There ( used to / would ) be an old theater on this corner. (2) You ( had better not / hadn't better ) go out in this storm. (3) I am used to ( get / getting ) up early.",
        answer: "(1) used to（存在という過去の状態を表すため would は使えない） (2) had better not（had better の否定は後ろに not を置く） (3) getting（be used to の to は前置詞なので動名詞 -ing）"
      },
      keywords: "used to would had better would rather ought to may well may as well cannot help be used to 提案要求のshould",
      curriculumNote: "高校英語の助動詞慣用表現の総まとめ。used to do / be used to -ing の識別と、suggest/insist that S (should) 原形は難関大入試でも定番です。"
    },
    {
      id: "eng-basic-inf-subject-too",
      subject: "english",
      level: "high",
      course: "english-basic",
      unit: "不定詞と動名詞",
      title: "不定詞の意味上の主語・疑問詞+to・too〜to / enough to",
      formula: "【意味上の主語】for + 目的格 + to do（基本） ／ of + 目的格 + to do（人の性質を表す形容詞：kind / nice / wise / foolish / careless / polite） ／ 【疑問詞 + to do】what / how / where / when / which + to 原形（名詞句） ／ 【程度・結果】too + 形容詞/副詞 + to do（〜すぎて…できない） ／ 形容詞/副詞 + enough + to do（…するほど十分〜だ）",
      formulaMode: "text",
      summary: "to不定詞の動作主を明示したいときは直前に『for + 人』を置きます。また『疑問詞 + to do』や『too 〜 to do』『〜 enough to do』は、so 〜 that ... の文と自在に書き換えられる頻出構文です。",
      conditions: "enough の語順は超頻出！形容詞・副詞を修飾するときは『形容詞/副詞 + enough（後ろ）』、名詞を修飾するときは『enough + 名詞（前）』に置きます（○ old enough / ○ enough money ／ × enough old）。また why to do という形は存在しません。",
      steps: [
        {
          text: "意味上の主語の for vs of：It is easy for me to solve it.（easy は問題の性質なので for）。It is kind of you to help me.（kind は「あなたが親切だ」と人の性質を評価するので of）。"
        },
        {
          text: "疑問詞 + to do は「疑問詞 + S + should + 原形」の名詞句に言い換えられる。例：I don't know what to do.（何をすべきか＝what I should do）、how to swim（泳ぎ方）、where to go（どこへ行くべきか）。"
        },
        {
          text: "too 〜 to do と 〜 enough to do の書き換え：The box was too heavy for me to lift. ＝ The box was so heavy that I couldn't lift it.（主語と同じ目的語 it が that 節では復活する点に注意！）。He is old enough to drive. ＝ He is so old that he can drive."
        }
      ],
      example: {
        question: "空所に適切な語を入れなさい。(1) It was careless (  ) him to make such a mistake. (2) This coffee is (  ) hot (  ) me to drink.（熱すぎて私には飲めない） (3) She is (  ) (  ) to reach the shelf.（棚に手が届くほど十分背が高い）",
        answer: "(1) of（careless は人の性質を表す形容詞なので of） (2) too, for（too 〜 for 人 to do 構文） (3) tall enough（形容詞 tall の後ろに enough を置く）"
      },
      keywords: "意味上の主語 for of 人の性質 疑問詞 to 不定詞 too to enough to so that 書き換え 語順",
      curriculumNote: "中3〜高1で学ぶ不定詞の最重要構文群。特に too 〜 to do を so 〜 that ... に書き換える際の目的語（it / them）の復活と、of + 人の識別はテストの定番です。"
    },
    {
      id: "eng-basic-verbal-tense-voice",
      subject: "english",
      level: "high",
      course: "english-basic",
      unit: "不定詞と動名詞",
      title: "不定詞・動名詞の完了形・受動態と重要慣用表現",
      formula: "【不定詞】完了形：to have + p.p.（主節より前の時制） ／ 受動態：to be + p.p. ／ 否定：not / never + to do ／ 【動名詞】完了形：having + p.p. ／ 受動態：being + p.p. ／ 意味上の主語：所有格・目的格 + V-ing ／ 否定：not / never + V-ing",
      formulaMode: "text",
      summary: "準動詞（不定詞・動名詞）はそれ自体では現在・過去を持ちませんが、主節の動詞より『1 つ前の時間』を表したいときは完了形（to have p.p. / having p.p.）、動作を『受ける』ときは受動態（to be p.p. / being p.p.）を使います。",
      conditions: "不定詞・動名詞を否定するときは、必ず『直前』に not / never を置きます（○ not to forget / ○ not knowing ／ × to not forget は原則避ける）。また動名詞の意味上の主語は、文頭（主語位置）では所有格（His being late...）が正式です。",
      steps: [
        {
          text: "完了不定詞・完了動名詞の判定：主節の動詞と比べて『同じ時（または未来）』なら単純形（to do / -ing）、『より前の時』なら完了形（to have p.p. / having p.p.）。例：He seems to have been rich.（彼は以前金持ちだったようだ＝It seems that he was rich.）。"
        },
        {
          text: "受動態の不定詞・動名詞：意味上の主語が動作を受けるなら to be p.p. / being p.p.。例：She doesn't like being treated like a child.（子ども扱いされるのが嫌いだ）。ただし need / want / require + -ing（＝ to be p.p.）は能動形で受動の意味を表す（My car needs washing.）。"
        },
        {
          text: "頻出の動名詞・不定詞慣用表現を固める：There is no -ing（〜することはできない）、It is no use -ing（〜しても無駄だ）、be worth -ing（〜する価値がある）、feel like -ing（〜したい気分だ）、on -ing（〜するとすぐに）、to tell the truth / needless to say（独立不定詞）。"
        }
      ],
      example: {
        question: "次の文をほぼ同じ意味になるように書きかえなさい。(1) It seems that she lived in Paris when she was young. → She seems (  ) (  ) (  ) in Paris when she was young. (2) He is proud that he won the prize. → He is proud of (  ) (  ) the prize.",
        answer: "(1) to have lived（主節 seems［現在］より前の過去 lived なので完了不定詞） (2) having won（is proud［現在］より前の過去 won なので完了動名詞）"
      },
      keywords: "完了不定詞 to have 過去分詞 完了動名詞 having 過去分詞 受動不定詞 受動動名詞 否定の位置 独立不定詞 慣用表現 It is no use be worth",
      curriculumNote: "高校英語の準動詞を仕上げる重要単元。seem to have p.p. の書き換えと、動名詞の意味上の主語（Do you mind my opening ~?）・慣用表現は大学入試の定番です。"
    },
    {
      id: "eng-basic-comp-super",
      subject: "english",
      level: "high",
      course: "english-basic",
      unit: "比較・最上級",
      title: "比較級・最上級と than any other / no other 書き換え",
      formula: "【比較級】-er / more 〜 + than ...（強調：much / far / even / a lot / by far） ／ 【最上級】the + -est / most 〜 + in（場所・範囲）/ of（複数名詞・all） ／ 【最上級の4通り書き換え】①S is the 最上級 (+ 名詞) in 〜 ／ ②S is 比較級 than any other 単数名詞 ／ ③No (other) 単数名詞 is 比較級 than S ／ ④No (other) 単数名詞 is as 原級 as S",
      formulaMode: "text",
      summary: "2 つの比較には『比較級 + than』、3 つ以上の頂点には『the + 最上級』を使います。最上級の意味は、原級（No other ... as 〜 as）や比較級（〜 than any other 単数名詞）を使って自在に書き換えられることが高校英文法の超定番です。",
      conditions: "比較級の強調に『very』は絶対に使えません！（× very taller → ○ much / far / even / a lot taller）。また『than any other』の後ろは必ず『単数名詞』にするのが鉄則です（× than any other mountains → ○ than any other mountain）。",
      steps: [
        {
          text: "比較対象は必ず文法的に対等にする（平行比較）：× The climate of Japan is milder than England. → ○ The climate of Japan is milder than that of England.（単数名詞の反復は that、複数名詞の反復は those で受ける）。"
        },
        {
          text: "最上級の 4 通り書き換えを 1 つの例文で完全マスターする：Mt. Fuji is the highest mountain in Japan. ＝ Mt. Fuji is higher than any other mountain in Japan. ＝ No (other) mountain in Japan is higher than Mt. Fuji. ＝ No (other) mountain in Japan is as high as Mt. Fuji."
        },
        {
          text: "the がつく比較級・つかない最上級に注意する：2 者限定なら『the + 比較級 of the two』（He is the taller of the two.）。同一人物・同一物内での比較や副詞の最上級では the をつけないことが多い（This lake is deepest here.）。"
        }
      ],
      example: {
        question: "空所に適切な語を入れなさい。(1) Tokyo is larger than any (  ) (  ) in Japan.（city を使って） (2) The population of China is much larger than (  ) of Japan. (3) Which is (  ) (  ) of the two bags?（heavy を使って）",
        answer: "(1) other city（than any other + 単数名詞） (2) that（単数名詞 the population の反復を受ける） (3) the heavier（of the two で 2 者限定なので the + 比較級）"
      },
      keywords: "比較級 最上級 than any other 単数名詞 no other 比較級強調 much far even the 比較級 of the two that those 平行比較",
      curriculumNote: "中2の比較級・最上級を高校入試・大学入試レベルへ引き上げる核心単元。比較対象の that / those 代用、much による強調、最上級の書き換えは毎年必ず問われます。"
    },
    {
      id: "eng-basic-comp-idioms",
      subject: "english",
      level: "high",
      course: "english-basic",
      unit: "比較・最上級",
      title: "比較の重要構文（the 比較級, the 比較級 / no more than / not more than）",
      formula: "【比例】The 比較級 (+ S + V), the 比較級 (+ S + V)（〜すればするほど、ますます…） ／ 【数量の制限】no more than ＝ only（たった〜しか） ／ not more than ＝ at most（せいぜい〜） ／ no less than ＝ as many/much as（〜もの） ／ not less than ＝ at least（少なくとも〜） ／ 【クジラ構文】A is no more B than C is D（C が D でないのと同じく A も B でない）",
      formulaMode: "text",
      summary: "比較級を使った重要慣用構文は、そのまま直訳すると意味が取りにくいため、構造の仕組みごと押さえる必要があります。特に『no + 比較級 + than（感情的な驚き：たった／〜もの）』と『not + 比較級 + than（客観的な上限・下限：せいぜい／少なくとも）』の対比は入試最頻出です。",
      conditions: "The 比較級, the 比較級 構文では、比較級を含む語句（名詞や形容詞のかたまり）を丸ごと前へ出します（The more books you read, the wiser you become.）。またラテン語由来の比較語（senior / junior / superior / inferior / prefer A to B）は than ではなく『to』を使います。",
      steps: [
        {
          text: "比例構文（The 比較級, the 比較級）：前半が条件節、後半が主節。「〜すればするほど、ますます…」と訳す。例：The higher we climb, the colder it gets.。また『比較級 and 比較級』は「ますます〜（darker and darker）」。"
        },
        {
          text: "no / not + more / less + than の 4 象限をスッキリ整理する：no ＝『話し手の気持ち（＝）』→ no more than（たった〜＝only）、no less than（〜もの多さ＝as many/much as）。not ＝『数学的不等号の否定』→ not more than（＞の否定＝≦＝せいぜい at most）、not less than（＜の否定＝≧＝少なくとも at least）。"
        },
        {
          text: "クジラ構文（no more 〜 than ...）は『両辺マイナス（どちらも〜ない）』と捉える。例：A whale is no more a fish than a horse is.（馬が魚でないのと同様に、クジラも魚ではない）。また know better than to do（〜するほど愚かではない）や all the 比較級 for 〜（〜のせいでいっそう…）も重要。"
        }
      ],
      example: {
        question: "次の英文を日本語に訳しなさい。(1) The more you practice, the better you will play. (2) He had no more than 500 yen in his pocket. (3) She prefers tea to coffee.",
        answer: "(1) 練習すればするほど、上手に演奏できるようになるだろう。 (2) 彼はポケットにたった 500 円しか持っていなかった。 (3) 彼女はコーヒーより紅茶を好む。（prefer A to B：than は使わない）"
      },
      keywords: "the 比較級 the 比較級 no more than not more than no less than not less than クジラ構文 比較級 and 比較級 prefer superior to",
      curriculumNote: "高校英語の比較単元のハイライト。no more than vs not more than の 4 象限は、数学的不等号（not）と心理的強調（no）の対比で覚えると二度と迷いません。"
    },

    // ==================== 高校英語（発展・構文）：分詞構文・関係詞発展・仮定法発展・前置詞・特殊構文（12件） ====================
    {
      id: "eng-adv-participle-svoc-with",
      subject: "english",
      level: "high",
      course: "english-advanced",
      unit: "分詞と分詞構文",
      title: "知覚動詞・使役動詞の分詞と付帯状況の with + O + 分詞",
      formula: "【知覚動詞 + O + 分詞】see / hear / feel / watch + O + -ing（O が〜しているのを見る）／ p.p.（O が〜されるのを見る） ／ 【使役動詞 + O + p.p.】have / get + O + p.p.（O を〜してもらう／O を〜される［被害］） ／ 【付帯状況の with】with + O + C（-ing / p.p. / 形容詞 / 副詞 / 前置詞句）＝「O が C した状態で・O を C しながら」",
      formulaMode: "text",
      summary: "第5文型（SVOC）の補語 C や『with + O + C』の C に分詞を置くと、O と C のあいだに『主語＋述語』のような関係が生まれます。O が動作をする側なら『-ing』、O が動作を受ける側なら『過去分詞（p.p.）』を選ぶのが一貫したルールです。",
      conditions: "体の部位（arms / legs / eyes / mouth）を with の後ろに置く定番表現に要注意！『目を閉じて（with his eyes closed）』『腕を組んで（with her arms folded / crossed）』は、目や腕が『閉じられる・組まれる（受動）』側なので必ず過去分詞になります！",
      steps: [
        {
          text: "知覚動詞（see / hear / watch / feel）の C は 3 択で区別する：原形不定詞（一部始終）、現在分詞 -ing（その瞬間〜している途中）、過去分詞 p.p.（O が〜される側）。例：I heard my name called.（名前が『呼ばれる』のを聞いた）。"
        },
        {
          text: "have / get + O + 過去分詞の 2 つの意味を見分ける：①依頼・使役「O を〜してもらう」（I had my hair cut. / I got my car repaired.）、②被害・経験「O を〜される」（I had my wallet stolen on the train.）。"
        },
        {
          text: "付帯状況の with + O + C：O を主語にして「O が〜している状態で」と訳す。例：with tears running down her cheeks（涙が頬を伝って＝能動 -ing）、with the door locked（ドアに鍵がかかった状態で＝受動 p.p.）、with the light on（電気をつけたまま＝副詞）。"
        }
      ],
      example: {
        question: "括弧内の動詞を適切な形にしなさい。(1) She sat on the sofa with her legs ( cross ). (2) I had my smartphone ( steal ) at the airport. (3) Look at the boy with a dog ( run ) after him.",
        answer: "(1) crossed（脚は「組まれる」側なので過去分詞） (2) stolen（スマホが「盗まれる」という被害の have + O + p.p.） (3) running（犬が「追いかけている」能動側なので現在分詞）"
      },
      keywords: "付帯状況 with O 分詞 知覚動詞 使役動詞 have O 過去分詞 get O 過去分詞 被害 with eyes closed with arms folded",
      curriculumNote: "高校発展の分詞構文へ進む前の要所。with + O + 分詞の能動/受動の判定と、have + O + p.p. の「依頼 vs 被害」は入試長文・文法問題ともに超頻出です。"
    },
    {
      id: "eng-adv-participle-clause",
      subject: "english",
      level: "high",
      course: "english-advanced",
      unit: "分詞と分詞構文",
      title: "分詞構文の作り方と5つの意味（時・理由・付帯状況・条件・譲歩）",
      formula: "【作り方】接続詞を消す → 主節と同じ主語を消す → 動詞を V-ing にする（否定は Not / Never を直前に置く） ／ 【5つの意味】①時（〜するとき） ②理由（〜なので） ③付帯状況・連続動作（〜しながら／そして〜する） ④条件（もし〜なら） ⑤譲歩（〜だけれども）",
      formulaMode: "text",
      summary: "分詞構文は、接続詞＋S＋V でできた『副詞節』をスッキリ圧縮して『V-ing 〜, S + V ...』にした表現です。書き言葉や小説・評論文で非常に多く使われ、文脈から『時・理由・付帯状況・条件・譲歩』の 5 つの意味を読み分けます。",
      conditions: "分詞構文の否定は『Not / Never + V-ing 〜』と必ず分詞の直前に置きます（例：Not knowing what to say, he kept silent.）。また意味を明確にするため、When / While / Though / If などの接続詞を消さずに残すこともよくあります（While walking in the park, ...）。",
      steps: [
        {
          text: "作り方 3 ステップを確認する：Because he felt tired, he went to bed early. → ①Because 削除 → ②主節と同じ主語 he 削除 → ③felt を feeling に変える → Feeling tired, he went to bed early."
        },
        {
          text: "位置による意味の傾向をつかむ：文頭に来る『V-ing 〜, S + V』は「時・理由・条件・譲歩」が多く、文末に来る『S + V ..., V-ing 〜』は「〜しながら（付帯状況）」または「そして〜した（連続動作・結果）」になりやすい。"
        },
        {
          text: "訳し方のコツ：まずは「〜して」「〜しながら」と素直につないでみて、前後の論理関係が因果なら「〜なので」、逆接なら「〜だが」、仮定なら「もし〜なら」と自然な日本語に整える。"
        }
      ],
      example: {
        question: "次の副詞節を分詞構文に書きかえなさい。(1) As I didn't know her address, I couldn't write to her. (2) If you turn to the right, you will find the post office.",
        answer: "(1) Not knowing her address, I couldn't write to her.（否定の Not を現在分詞の直前に置く） (2) Turning to the right, you will find the post office.（条件の分詞構文）"
      },
      keywords: "分詞構文 副詞節 時 理由 付帯状況 条件 譲歩 連続動作 Not 分詞 接続詞の残留",
      curriculumNote: "高校英語発展の読解スピードを大きく左右する重要構文。カンマの前後で主節と分詞のかたまりを切り分け、5 つの意味を文脈から瞬時に判断する力を養います。"
    },
    {
      id: "eng-adv-participle-advanced",
      subject: "english",
      level: "high",
      course: "english-advanced",
      unit: "分詞と分詞構文",
      title: "完了形・受動態・独立分詞構文と慣用分詞構文",
      formula: "【受動分詞構文】(Being) + 過去分詞 〜, S + V（主語 S が〜される側：Being は普通省略！） ／ 【完了分詞構文】Having + 過去分詞 〜, S + V（主節より前の時制） ／ 【独立分詞構文】意味上の主語 S₁ + V-ing / p.p., S₂ + V（主節と主語が異なるので S₁ を残す） ／ 【慣用】generally speaking / judging from / considering / frankly speaking",
      formulaMode: "text",
      summary: "分詞構文には『受動態（過去分詞始まり）』『主節より前の時制（Having + p.p.）』『主語が違う場合（独立分詞構文）』の 3 つの発展形があります。特に文頭がいきなり『過去分詞』で始まる受動分詞構文は入試長文の超頻出パターンです。",
      conditions: "文頭が『V-ing』か『過去分詞（p.p.）』かで迷ったら、必ず『カンマの後ろにある主節の主語 S』を持ってきて、S が「する（能動）」なら V-ing、S が「される（受動）」なら過去分詞（Being 省略）を選びます！",
      steps: [
        {
          text: "受動分詞構文：As it is seen from the hill, the town looks beautiful. → Being seen from the hill, ... → Being を省略して『Seen from the hill, the town looks beautiful.』（丘から見られると＝丘から見ると）。"
        },
        {
          text: "完了分詞構文（Having + p.p.）：主節の動作より前に起きた出来事を表す。例：Having finished his homework, he went out to play.（宿題を終えてから遊びに出かけた）。完了＋受動は『(Having been) + p.p.』。"
        },
        {
          text: "独立分詞構文と慣用表現：主語が主節と異なるときは消さずに前に残す（Weather permitting, we will go on a picnic.＝天候が許せば）。また主語が一般の人々（we）で固定化された慣用表現（generally speaking 一般的に言うと、judging from 〜から判断すると、strictly speaking 厳密に言うと、considering 〜を考慮すると）は丸ごと覚える。"
        }
      ],
      example: {
        question: "括弧内の動詞を適切な形にしなさい。(1) ( Write ) in simple English, this book is easy for beginners to read. (2) ( Live ) in London for ten years, he knows the city very well. (3) Night ( come ) on, we started for home.",
        answer: "(1) Written（主節の主語 this book は「書かれる」受動側なので過去分詞） (2) Having lived（主節 knows［現在］より前に 10 年住んでいた＝完了分詞構文） (3) coming（主節の主語 we と異なる Night を残した独立分詞構文）"
      },
      keywords: "受動分詞構文 完了分詞構文 Having 過去分詞 Beingの省略 独立分詞構文 慣用分詞構文 generally speaking judging from Weather permitting",
      curriculumNote: "難関大の和訳・文法問題で最も差がつく分詞構文の発展形。「文頭が過去分詞ならカンマ後の主語 S との受動関係を確認する」という鉄則を徹底します。"
    },
    {
      id: "eng-adv-rel-what-prep",
      subject: "english",
      level: "high",
      course: "english-advanced",
      unit: "関係代名詞・関係副詞",
      title: "関係代名詞 what と前置詞 + 関係代名詞",
      formula: "【関係代名詞 what】＝ the thing(s) which / that（先行詞を内部に含み『名詞節』をつくる：「〜すること・〜するもの」） ／ 【前置詞 + 関係代名詞】in / on / at / for / with + whom（人）/ which（モノ）＋ 完全な文（前置詞の直後に that は不可！省略も不可！）",
      formulaMode: "text",
      summary: "関係代名詞 what は先行詞を自分の中に飲み込んでいるため、前に名詞を置かず『what + 不完全な文』全体が名詞節（S / O / C）として働きます。一方『前置詞 + which / whom』は前置詞を関係代名詞の前へ移動させた形で、後ろに完全な文が続きます。",
      conditions: "that と what の見分けは大学入試の最頻出！名詞節をつくる接続詞 that の後ろは『完全な文』、関係代名詞 what の後ろは『主語か目的語が 1 つ欠けた不完全な文』です。また『前置詞 + that』は原則不可（in that「〜という点において」のみ例外的な接続詞）なので必ず which / whom にします。",
      steps: [
        {
          text: "関係代名詞 what の見分け方：①直前に先行詞となる名詞がない、②後ろの文に主語または目的語の『穴』がある、③全体が「〜すること・〜するもの」という名詞のかたまり（S/O/C/前置詞の目的語）になっている。"
        },
        {
          text: "what の重要慣用表現をセットで覚える：what is called / what we call（いわゆる）、what S is（現在の S の姿・人柄）vs what S used to be（かつての S）、what is more（さらにその上）、what is worse（さらに悪いことに）、A is to B what C is to D（A の B に対する関係は C の D に対する関係と同じだ）。"
        },
        {
          text: "前置詞 + 関係代名詞（which / whom）：This is the house which he lives in. → 前置詞 in を前へ移すと This is the house in which he lives.（＝ where he lives）。前置詞を選ぶときは、後ろの動詞や名詞と元のペア（live in the house / depend on him / the reason for 〜）を復元して決める。"
        }
      ],
      example: {
        question: "空所に what / that / which / whom のいずれかを入れなさい。(1) This is the town in (  ) I was born. (2) Tell me (  ) happened to you yesterday. (3) The problem is (  ) we don't have enough money.",
        answer: "(1) which（前置詞 in の直後なので that は不可、先行詞がモノなので which） (2) what（先行詞がなく、後ろに主語が欠けた不完全な文） (3) that（後ろが we don't have enough money と完全な文なので接続詞 that）"
      },
      keywords: "関係代名詞 what 先行詞を含む 名詞節 前置詞 関係代名詞 in which whom what is called what is more thatとの違い",
      curriculumNote: "入試英文法で毎年最頻出の 2 大テーマ「what vs 接続詞 that」と「前置詞 + which / whom（前置詞の選択）」を 1 つのフレームで攻略します。"
    },
    {
      id: "eng-adv-rel-nonrestrictive",
      subject: "english",
      level: "high",
      course: "english-advanced",
      unit: "関係代名詞・関係副詞",
      title: "関係代名詞の非制限用法（カンマ付き）と複合関係詞",
      formula: "【非制限用法】先行詞, who / which / whose ...（前から順に「そしてそれは／ところが彼は」と補足説明：カンマの直後に that は不可！） ／ 【文全体が先行詞】..., which + V（前の節の内容全体を受ける） ／ 【複合関係詞】whoever / whichever / whatever（①名詞節「〜する人はだれでも／〜するものは何でも」 ②譲歩の副詞節「たとえだれが／何が〜しようとも」＝ no matter who/which/what）",
      formulaMode: "text",
      summary: "関係代名詞の前にカンマ（,）がつく『非制限用法』は、後ろから訳し上げず『そしてそれは〜』『しかし彼は〜』と前から順に補足情報を付け足します。さらに -ever がついた『複合関係詞』は名詞節と譲歩の副詞節の 2 用法を持ちます。",
      conditions: "非制限用法（カンマの直後）では『that』と『目的格の省略』は絶対に使えません！また『数量表現 + of + whom / which（例：two of whom / most of which）』は 2 文を接続詞なしでつなぐ定番パターンです（接続詞 and があれば two of them）。",
      steps: [
        {
          text: "制限用法（カンマなし）と非制限用法（カンマあり）の違い：He has two sons who became doctors.（医者になった息子が 2 人［他に息子がいるかも］） vs He has two sons, who became doctors.（息子は 2 人いて、その 2 人は医者になった）。"
        },
        {
          text: "『, which』が前の文全体（または一部）を先行詞にとる用法に慣れる：He passed the exam, which surprised us all.（彼はその試験に合格したが、そのことは私たち全員を驚かせた）。動詞は単数扱いになる。"
        },
        {
          text: "複合関係詞（whoever / whatever / whichever / whenever / wherever / however）の 2 用法を見分ける：主節の S・O に入っていれば『名詞節』（Whoever comes is welcome.＝来る人はだれでも）、カンマで切れて主節全体にかかれば『譲歩の副詞節』（Whatever happens, don't give up.＝何が起ころうとも）。ただし however は『however + 形容詞/副詞 + S + V』の語順に注意！"
        }
      ],
      example: {
        question: "空所に適切な語を入れなさい。(1) She lied to me, (  ) made me very angry. (2) He has three sisters, all of (  ) live in Osaka. (3) (  ) hard he may try, he cannot lift the stone.",
        answer: "(1) which（前の文全体を受ける非制限用法なので which。that は不可） (2) whom（接続詞 and がなくカンマで 2 節をつなぐので関係代名詞 whom。and があれば them） (3) However（直後に副詞 hard が来ているので譲歩の複合関係副詞 However）"
      },
      keywords: "非制限用法 継続用法 カンマ which who 文全体が先行詞 all of whom 複合関係詞 whoever whatever whichever however 譲歩 no matter",
      curriculumNote: "高校発展の英文読解に不可欠な非制限用法と複合関係詞。特に「and + them vs カンマ + whom」と「However + 形容詞/副詞 + S + V」の語順は入試で最頻出です。"
    },
    {
      id: "eng-adv-rel-adverb",
      subject: "english",
      level: "high",
      course: "english-advanced",
      unit: "関係代名詞・関係副詞",
      title: "関係副詞（where / when / why / how）と関係代名詞との見分け方",
      formula: "【構造】先行詞 + 関係副詞（＝ 前置詞 + which）+ 『完全な文』 ／ where（場所＝in/at/on which） ／ when（時＝on/in/at which） ／ why（理由：the reason why ＝ for which） ／ how（方法：the way と how は同時に使えない！the way または how のどちらか一方）",
      formulaMode: "text",
      summary: "関係副詞は『前置詞＋関係代名詞』を 1 語にまとめたもので、後ろには主語も目的語も欠けていない『完全な文』が続きます。場所の先行詞を見たら反射的に where にするのではなく、必ず『後ろの文が完全か不完全か』で関係代名詞（which）と判別するのが鉄則です。",
      conditions: "『the way how』という表現は現代標準英語では誤り！必ず『the way (that / in which) S + V』か『how S + V』のどちらか一方にします。また先行詞が場所でも後ろの動詞（visit / see / like など）の目的語が欠けていれば where ではなく『which / that』を選びます！",
      steps: [
        {
          text: "関係代名詞 vs 関係副詞の決定的な見分け方：先行詞を後ろの節に戻してみる。そのまま名詞として入る（visit the town → 目的語が欠けている＝不完全）なら『関係代名詞 which』。前置詞をつけて副詞句として入る（live in the town → 文はすでに完全）なら『関係副詞 where』。"
        },
        {
          text: "4 つの関係副詞と先行詞の省略：where（場所）、when（時）、the reason why（理由）、the way / how（方法）。先行詞が一般的な the place / the time / the reason のときは、先行詞または関係副詞のどちらかを省略できる（This is where I was born.）。"
        },
        {
          text: "非制限用法の , where（＝ and there）と , when（＝ and then）も押さえる。例：We went to Kyoto, where we stayed for three days.（京都へ行き、そこで 3 日間滞在した）。また『case / situation / point + where』のような抽象的な場所も頻出。"
        }
      ],
      example: {
        question: "空所に which または where を入れ、理由を答えなさい。(1) This is the town (  ) I visited last summer. (2) This is the town (  ) I lived for ten years. (3) That is (  ) he solved the puzzle.（方法）",
        answer: "(1) which（visited の目的語が欠けた不完全な文なので関係代名詞） (2) where（I lived で自動詞の文が完成しており、in the town が必要なので関係副詞） (3) how（または the way：the way how は不可）"
      },
      keywords: "関係副詞 where when why how the way 関係代名詞との見分け方 完全な文 不完全な文 前置詞 which 抽象的な場所",
      curriculumNote: "大学入試の最重要識別問題「which vs where / when」。「場所だから where」という早とちりを防ぐ『後ろの文の完全性チェック』は全受験生必須のスキルです。"
    },
    {
      id: "eng-adv-subjunctive-past-perf",
      subject: "english",
      level: "high",
      course: "english-advanced",
      unit: "仮定法",
      title: "仮定法過去完了と混合仮定法（過去→現在）",
      formula: "【仮定法過去完了（過去の事実に反する）】If + S + had + p.p., S + would / could / might + have + p.p. ／ 【混合仮定法（過去の原因 → 現在の結果）】If + S + had + p.p., S + would / could / might + 原形 (+ now / today)",
      formulaMode: "text",
      summary: "『あのとき〜していれば、…したのに』と過去の事実と反対のことを仮定するときは、過去からさらに 1 つ時制をずらした『仮定法過去完了（had + p.p.）』を使います。また『あのとき〜していれば、今ごろ…なのに』と現在に結果が及ぶときは『混合仮定法』になります。",
      conditions: "混合仮定法を見抜く最大の目印は、主節の文末につく『now / today / at present』などの現在を表す副詞です！If 節が had + p.p. だからといって機械的に主節を would have p.p. にしないよう、必ず時間のズレを確認しましょう。",
      steps: [
        {
          text: "仮定法過去完了の公式：If 節は『had + 過去分詞』、主節は『would / could / might + have + 過去分詞』。例：If I had known the truth, I would have told you.（事実を知っていたら［実際は知らなかった］、君に話したのに）。"
        },
        {
          text: "混合仮定法（過去 → 現在）の組み立て：条件（If 節）は過去の話なので『had + 過去分詞』、結果（主節）は今の話なので『would / could + 原形（+ now）』と前後で時制を組み合わせる。例：If I had taken your advice then, I would be happy now."
        },
        {
          text: "仮定法未来の 2 パターンも整理する：①万一（should）：If S should + 原形, S will/would + 原形（または命令文）、②あり得ない未来（were to）：If S were to + 原形, S would/could + 原形（例：If the sun were to rise in the west, ...）。"
        }
      ],
      example: {
        question: "括弧内の動詞を適切な形にしなさい。(1) If he ( leave ) ten minutes earlier, he would have caught the train. (2) If I ( study ) harder in high school, I ( be ) a doctor now.",
        answer: "(1) had left（主節が would have caught なので仮定法過去完了） (2) had studied / would be（条件は過去、結果に now があるので混合仮定法）"
      },
      keywords: "仮定法過去完了 had 過去分詞 would have 過去分詞 混合仮定法 now today 仮定法未来 should were to",
      curriculumNote: "高校発展の仮定法の中核。仮定法過去・過去完了・混合仮定法の 3 パターンを時間軸（過去／現在）と対応づけて理解すると、英作文でも自在に使いこなせます。"
    },
    {
      id: "eng-adv-subjunctive-wish-asif",
      subject: "english",
      level: "high",
      course: "english-advanced",
      unit: "仮定法",
      title: "I wish / as if / It is time の仮定法",
      formula: "【I wish + 仮定法】I wish + S + 過去形（今〜ならいいのに）／ had + p.p.（あのとき〜だったらよかったのに） ／ 【as if / as though】S + V + as if + S' + 過去形（主節と同じ時の反事実）／ had + p.p.（主節より前の反事実） ／ 【It is (high / about) time】It is time + S + 動詞の過去形（もう〜してもよいころだ［まだしていない］）",
      formulaMode: "text",
      summary: "If を使わなくても、願望（I wish）、比喩（as if）、催促（It is time）の後ろに仮定法の過去形・過去完了を続けることで『現実とのギャップ』を豊かに表現できます。",
      conditions: "『I wish』は実現困難・反事実の願望なので後ろに仮定法（過去形・had p.p.）をとりますが、『I hope』は実現可能な希望なので直説法（現在形・will）をとる点が重要な違いです！（× I wish it will be sunny. → ○ I hope it will be sunny.）",
      steps: [
        {
          text: "I wish の後ろの 2 パターン：主節と同じ時（今）の叶わぬ願いは過去形（I wish I could speak French.＝話せたらいいのに）、主節より前（過去）の後悔は過去完了（I wish I had not said that.＝あんなこと言わなければよかった）。"
        },
        {
          text: "as if（まるで〜であるかのように）：主節の動詞と『同じ時』の仮定なら過去形（He talks as if he knew everything.＝何でも知っているかのように話す）、主節より『前』の仮定なら過去完了（He talks as if he had been there.＝そこに行ったことがあるかのように話す）。"
        },
        {
          text: "It is (high / about) time (that) S + 過去形（または should + 原形）：「もうとっくに〜する時間なのに（まだしていない）」というニュアンス。例：It is high time you went to bed.（もう寝る時間だよ）。"
        }
      ],
      example: {
        question: "括弧内の動詞を適切な形にしなさい。(1) I wish I ( be ) taller. (2) She talks as if she ( see ) the movie before, though she hasn't. (3) It is high time we ( leave ) for the station.",
        answer: "(1) were（今もっと背が高ければいいのに＝仮定法過去） (2) had seen（現在の話 talks より前の経験なので仮定法過去完了） (3) left（または should leave：It is time + S + 過去形）"
      },
      keywords: "I wish hopeとの違い as if as though It is time It is high time 仮定法過去 仮定法過去完了 反事実",
      curriculumNote: "if なしの仮定法 3 大構文。I wish vs I hope の使い分けと、as if 節の基準時（主節と同じ＝過去形、主節より前＝過去完了）は入試頻出です。"
    },
    {
      id: "eng-adv-subjunctive-inversion",
      subject: "english",
      level: "high",
      course: "english-advanced",
      unit: "仮定法",
      title: "if の省略（倒置）と without / but for / if it were not for",
      formula: "【if の省略＝倒置】Were S 〜 / Had S + p.p. / Should S + 原形（If 節に were / had / should があるとき、If を消して疑問文語順に！） ／ 【「〜がなければ／なかったら」】Without 〜 ＝ But for 〜 ／ 現在：If it were not for 〜（＝ Were it not for 〜） ／ 過去：If it had not been for 〜（＝ Had it not been for 〜）",
      formulaMode: "text",
      summary: "仮定法の If 節に『were / had / should』が含まれるとき、If を省略して『Were S 〜』『Had S p.p.』『Should S 原形』と倒置する格調高い表現がよく使われます。また『〜がなければ（without / but for）』や『otherwise』も仮定法を含む重要表現です。",
      conditions: "倒置できるのは If 節に『were / had（完了の助動詞）/ should』があるときだけです！一般動詞の過去形（If I knew 〜）を『Did I know 〜』と倒置することはできません。また Without / But for は現在・過去どちらにも使えるため、主節の形（would 原形 vs would have p.p.）で時制を判断します。",
      steps: [
        {
          text: "If の省略による倒置 3 パターン：If I were in your place → Were I in your place, ... ／ If I had known it → Had I known it, ... ／ If anything should happen → Should anything happen, ...。文頭が Had S p.p. や Were S で始まり、文末に『?』がなければ仮定法の倒置と即座に見抜く！"
        },
        {
          text: "「〜がなければ／なかったら」の書き換えを完全対応させる：現在の反事実なら Without A ＝ But for A ＝ If it were not for A ＝ Were it not for A（主節は would/could + 原形）。過去の反事実なら Without A ＝ But for A ＝ If it had not been for A ＝ Had it not been for A（主節は would/could have + p.p.）。"
        },
        {
          text: "その他の「if なしの仮定法」表現もチェックする：otherwise（そうでなければ：I was busy; otherwise I would have gone.）、主語や不定詞句に仮定が隠れるパターン（To hear him speak, you would take him for an American. / A true friend would never do such a thing.）。"
        }
      ],
      example: {
        question: "次の文をほぼ同じ意味に書きかえなさい。(1) If I had had enough money, I would have bought it.（if を省略して） (2) Without your help, I could not have succeeded.（If it ... で始めて）",
        answer: "(1) Had I had enough money, I would have bought it.（助動詞の had だけ主語の前へ出す） (2) If it had not been for your help, I could not have succeeded.（主節が could not have succeeded［過去］なので仮定法過去完了）"
      },
      keywords: "仮定法 倒置 ifの省略 Were I Had I Should I without but for If it were not for If it had not been for otherwise",
      curriculumNote: "難関大の長文読解・和訳・書き換えの超頻出テーマ。『文頭に Had / Were / Should ＋ 文末にピリオド』を見たら即座に「もし〜なら」と反応できる反射神経を養います。"
    },
    {
      id: "eng-adv-prepositions-core",
      subject: "english",
      level: "high",
      course: "english-advanced",
      unit: "接続詞・前置詞・特殊構文",
      title: "主要前置詞のコアイメージ（at / on / in / by / for / with / to）",
      formula: "at（一点の狙い：場所・時刻・目標） ／ on（面への接触・継続・依存） ／ in（空間・期間の内部） ／ by（そば・期限「〜までに」・手段・差） ／ for（対象へ向かう意識・期間・交換・理由） ／ to（到達点・方向） ／ with（同伴・道具・付帯状況）",
      formulaMode: "text",
      summary: "前置詞は熟語をバラバラに丸暗記するのではなく、それぞれが持つ『たった 1 つの空間的なコアイメージ』を掴むことで、時・原因・抽象表現まで一気に理解・応用できます。",
      conditions: "テストで最頻出の混同ペア 3 組を押さえましょう：①『by（〜までに：期限の完了）』vs『until（〜までずっと：状態の継続）』、②『for + 具体的な長さ（for three days）』vs『during + 特定の期間名（during the summer vacation）』、③『in + 経過時間（in two hours＝2時間後に）』vs『after（過去・起点の後）』。",
      steps: [
        {
          text: "点・面・空間の 3 兄弟（at / on / in）：at は地図上の「1 点」（at the station / at 7:00 / laugh at）、on は「表面にペタッと接触」（on the wall / on Sunday / depend on＝寄りかかる）、in は「枠の中」（in Tokyo / in 2026 / in English＝英語という枠の中で）。"
        },
        {
          text: "方向と到達の対比（to vs for）：to は「矢印が目的地にピタッと到着」（go to Paris / listen to）、for は「目的地や対象に気持ちを向ける・引き換え」（leave for Paris＝パリへ向けて出発 / thank A for B / pay 500 yen for the book）。"
        },
        {
          text: "期限・継続・期間の超頻出識別：期限「〜までに終える」は by（Finish this by Friday.）、継続「〜までずっと続ける」は until / till（Stay here until Friday.）。特定の出来事の間は during（during the meeting）、数値つきの長さは for（for two hours）。"
        }
      ],
      example: {
        question: "括弧内から正しい前置詞を選びなさい。(1) You must return this book ( by / until ) next Monday. (2) He stayed in Paris ( for / during ) the winter vacation. (3) The bus will arrive ( in / after ) ten minutes.",
        answer: "(1) by（返却という完了の期限「〜までに」なので by） (2) during（the winter vacation という特定の期間名なので during） (3) in（今から「10 分後に」は in + 時間）"
      },
      keywords: "前置詞 コアイメージ at on in by until for during to with 期限 継続 期間 熟語",
      curriculumNote: "前置詞のコアイメージは、熟語暗記の負担を劇的に減らし、未知の句動詞（phrasal verbs）の意味を文脈から推測する力につながります。"
    },
    {
      id: "eng-adv-cleft-inversion",
      subject: "english",
      level: "high",
      course: "english-advanced",
      unit: "接続詞・前置詞・特殊構文",
      title: "強調構文（It is 〜 that ...）と否定語の倒置",
      formula: "【強調構文】It is [was] + [強調したい語句（S / O / 副詞・副詞節）] + that [who / which] + 残りの文 ／ 【not until 強調】It was not until A that B（A して初めて B した） ／ 【否定語の倒置】否定語（Never / Seldom / Little / Rarely / Not only / Not until 〜 / Only + 副詞）+ 助動詞/be + S + V（疑問文の語順！）",
      formulaMode: "text",
      summary: "文中の特定の語句にスポットライトを当てるのが『強調構文（It is 〜 that ...）』と『否定語の倒置』です。強調構文は『It is と that を取り除いても元の 1 文に戻る』ことで形式主語構文と簡単に見分けられます。",
      conditions: "強調構文で強調できるのは『名詞（主語・目的語）』『副詞・前置詞句・副詞節』であり、動詞や形容詞（補語）をそのまま強調することはできません（動詞の強調は do / does / did + 原形を使います：I did lock the door!）。",
      steps: [
        {
          text: "強調構文 vs 形式主語 It の確実な見分け方：『It is [was] 〜 that ...』から It is [was] と that を消して、残りの語を並べ替えて完全な 1 文になれば『強調構文』、ならなければ（特に間に形容詞が入っていれば）『形式主語 It』！例：It was Ken that broke the vase. → Ken broke the vase.（成立＝強調構文）。"
        },
        {
          text: "否定語・Only 副詞句が文頭に出たら『部分倒置（疑問文語順）』を起こす！例：Never have I seen such a beautiful sunset. / Little did she know that he was famous. / Only then did I realize my mistake."
        },
        {
          text: "Not until 構文の 3 変化をセットで覚える：①通常：I didn't know the truth until then. → ②強調構文：It was not until then that I knew the truth. → ③文頭倒置：Not until then did I know the truth.（すべて「そのときになって初めて真実を知った」）。"
        }
      ],
      example: {
        question: "次の文を指示どおりに書きかえなさい。(1) Tom met Mary in the park yesterday.（in the park を強調する構文に） (2) I have never heard such a funny story.（Never を文頭に出して倒置文に）",
        answer: "(1) It was in the park that Tom met Mary yesterday.（過去なので It was） (2) Never have I heard such a funny story.（否定語 Never が文頭なので have I と疑問文語順に倒置）"
      },
      keywords: "強調構文 It is that 形式主語との見分け方 not until 倒置 否定語の倒置 Never Little Seldom Not only Only 部分倒置 動詞の強調",
      curriculumNote: "難関大学入試の和訳・整序英作文で頻出の特殊構文。強調構文の削除テストと、否定語文頭の疑問文語順（部分倒置）を反射的に使いこなせるようにします。"
    },
    {
      id: "eng-adv-inanimate-narration",
      subject: "english",
      level: "high",
      course: "english-advanced",
      unit: "接続詞・前置詞・特殊構文",
      title: "無生物主語・話法（直接話法と間接話法）・省略",
      formula: "【無生物主語】モノ・事柄（S）+ make / enable / allow / prevent / remind / bring / take + 人（O）+ ... → 「S のおかげで／S のせいで、人 O は〜する」 ／ 【間接話法】引用符を外し、人称・時制（1つ過去へ）・副詞（now→then / today→that day / here→there）を転換 ／ 【省略】接続詞 + (S + be) + 分詞/形容詞（when young / if necessary）",
      formulaMode: "text",
      summary: "英語は『モノや出来事』を主語に据える無生物主語構文を非常に好みます。また他人の言葉をそのまま引用する『直接話法』から報告文の『間接話法』への転換、および反復を避ける『省略・共通関係』を押さえることで、洗練された英文読解力が完成します。",
      conditions: "間接話法では『say to 人』は必ず『tell 人』に言い換えます。また疑問文の間接話法は『疑問詞 + S + V（または if / whether + S + V）』の『平叙文の語順（間接疑問文）』になり、命令文は『tell / ask + 人 + (not) to 原形』に変換します。",
      steps: [
        {
          text: "無生物主語の自然な和訳ワザ：無生物の主語 S を「〜のために・〜によって・〜すれば」と副詞的に訳し、後ろの『人（O）』を日本語の主語にして訳す。例：The heavy rain prevented us from going out.（大雨のせいで、私たちは外出できなかった）。What brought you here?（どうしてここに来たのですか）。"
        },
        {
          text: "間接話法への 4 点チェック：①伝達動詞（said to → told / asked）、②人称代名詞を話し手視点に合わせる、③時制の一致（現在→過去、過去・現在完了→過去完了）、④時・場所の副詞（here→there, yesterday→the day before, tomorrow→the next day）。"
        },
        {
          text: "よく起きる省略パターンを見抜く：①時・条件・譲歩の副詞節内の『主語 + be動詞』の省略（When [you are] in Rome, do as the Romans do. / If [it is] possible）、②to不定詞の動詞以下の省略＝代不定詞（You may go if you want to [go].）。"
        }
      ],
      example: {
        question: "次の文を指示どおりに答えなさい。(1) This map enabled me to find the hotel easily.（自然な日本語に訳せ） (2) He said to me, \"I will visit you tomorrow.\"（間接話法に書きかえよ）",
        answer: "(1) この地図のおかげで、私は簡単にそのホテルを見つけることができた。（無生物主語 enable O to do） (2) He told me (that) he would visit me the next day.（said to → told、I→he、will→would、you→me、tomorrow→the next day）"
      },
      keywords: "無生物主語 enable prevent remind bring take 話法 直接話法 間接話法 伝達動詞 省略 代不定詞 if possible when young",
      curriculumNote: "高校英語発展の総仕上げとなる構文群。無生物主語の自然な和訳は国公立二次試験の英文和訳で最も差がつくポイントであり、間接話法は時制の一致と疑問文語順の総復習になります。"
    }
  );
}

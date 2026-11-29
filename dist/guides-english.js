"use strict";
{
  globalThis.FormulaGuides = globalThis.FormulaGuides || {};

  Object.assign(globalThis.FormulaGuides, {
    // ==================== 中学英語ガイド（5件） ====================
    "eng-mid1-be-verb-order": {
      primaryTitle: "be動詞と一般動詞を迷わず選ぶ3秒チェック法",
      methods: [
        {
          title: "日本文の述語を「＝（イコール）」テストで二分する方法",
          steps: [
            { text: "日本文の最後の言い切りを見て「A＝B（状態・身分・場所）」で書き換えられるなら be動詞（am / are / is）を選ぶ。例：「彼は忙しい」→「彼＝忙しい」なので He is busy.。" },
            { text: "「〜をする・食べる・行く・好む」のように動きや働きかけがあれば一般動詞を選ぶ。be動詞と一般動詞の原形は絶対に同じ文へ並べない。" },
            { text: "一般動詞の現在形を選んだら、最後に主語が「I・you 以外の 1 人・1 つ（三単現）」かどうかだけ確認して -s / -es をつける。" }
          ]
        }
      ],
      tips: [
        {
          title: "英作文で語順が崩れたら「だれが → どうする → 相手 → 場所 → 時」の枠に当てはめる",
          text: "日本語は「昨日、公園で、友達と、サッカーを、した」と動詞が最後に来るため直訳すると崩れる。英語は必ず主語＋動詞を先頭に決め、残りを「相手 → 場所 → 時」の順で並べる習慣をつける。"
        },
        {
          title: "形容詞の前の be動詞忘れに要注意",
          text: "日本語では「彼女は親切だ」に動詞が見えないため She kind. と書きがち。英語は 1 文に必ず動詞が必要なので、形容詞（kind / happy / tired）を述語にするときは必ず be動詞を置く。"
        }
      ]
    },

    "eng-mid2-infinitive-3uses": {
      primaryTitle: "to不定詞の3用法を「置かれた場所」から1秒で見抜く方法",
      methods: [
        {
          title: "直前の語と文の骨格から3用法を自動判定する手順",
          steps: [
            { text: "ステップ1（名詞的用法）：to不定詞を「それ（it）」に置き換えて文が成立するなら名詞的用法（〜すること）。want / decide / hope の後ろや be動詞の後ろ、It is ~ to ... が定番。" },
            { text: "ステップ2（形容詞的用法）：直前に名詞・代名詞（something / time / water / a book）があり、後ろからそれを説明していれば形容詞的用法（〜するための／〜すべき）。" },
            { text: "ステップ3（副詞的用法）：それ以外、つまり文の骨格（SV や SVC）が完成した後ろに付いて「なぜ？何のために？」を補っていれば副詞的用法（目的・感情の原因・判断の根拠・結果）。" }
          ]
        }
      ],
      tips: [
        {
          title: "形容詞的用法の「前置詞のつけ忘れ」チェック",
          text: "a pen to write with / a house to live in / a friend to talk with のように、元の名詞を後ろに戻して自動詞とつなぐとき前置詞が必要なら、to不定詞の末尾に必ず残す。"
        },
        {
          title: "「〜するために」をはっきり言いたいときは in order to / so as to",
          text: "単なる to do より目的の意味を明確にしたいときや、否定の目的「〜しないように」にしたいときは in order not to do / so as not to do を使うと長文でも誤解されない。"
        }
      ]
    },

    "eng-mid2-gerund-vs-inf": {
      primaryTitle: "to不定詞と動名詞の使い分けを「時間軸イメージ」で攻略する",
      methods: [
        {
          title: "未来志向の to vs 反復・過去・中断の -ing 判別法",
          steps: [
            { text: "まず直前が『前置詞（in / at / of / for / without / look forward to の to）』なら迷わず動名詞 -ing を選ぶ（前置詞＋to不定詞は不可）。" },
            { text: "動詞の目的語 O になるときは、動詞の意味が「これから先へ向かう（want / hope / decide / promise / plan / expect）」なら矢印イメージの to不定詞、「今やっていることを楽しむ・やめる・避ける（enjoy / finish / avoid / mind / give up / practice）」なら動名詞 -ing。" },
            { text: "remember / forget / regret の 3 つもまったく同じ時間軸で統一できる：+ to do は「これからすること」、+ -ing は「すでに過去にしたこと」。" }
          ]
        }
      ],
      tips: [
        {
          title: "「前置詞の to」を見抜く最重要熟語 6 選",
          text: "look forward to -ing（〜を楽しみに待つ）、be used to -ing（〜に慣れている）、object to -ing（〜に反対する）、devote oneself to -ing（〜に専念する）、when it comes to -ing（〜のこととなると）、lead to -ing（〜につながる）。これらは to の後ろに名詞を置ける＝前置詞なので必ず -ing！"
        },
        {
          title: "stop + -ing と stop + to do の違いは文型の違い",
          text: "stop smoking は smoking が目的語 O（タバコを吸うのをやめる）。stop to smoke は stop が自動詞（立ち止まる）で to smoke は副詞的用法（タバコを吸うために立ち止まる）。"
        }
      ]
    },

    "eng-mid3-present-perfect": {
      primaryTitle: "現在完了の3用法識別と「過去形 vs 現在完了」の即断ルール",
      methods: [
        {
          title: "過去を表す語句チェック → シグナル語判定の2段階法",
          steps: [
            { text: "まず文中に yesterday / last night / in 2020 / two days ago / When ~? などの『明確な過去の一点』があるか探す。1 つでもあれば現在完了は使えず、無条件で過去形！" },
            { text: "過去の一点がなく、現在とのつながりがあるならシグナル語で 3 用法を特定する：for / since / How long → 継続、ever / never / once / before → 経験、just / already / yet → 完了。" },
            { text: "「〜へ行った」の書き分け：『行ったことがある・行ってきた（今ここにいる）』なら have been to 〜、『行ってしまって今ここにいない』なら have gone to 〜。" }
          ]
        }
      ],
      tips: [
        {
          title: "for + 期間 vs since + 起点 の鉄壁ルール",
          text: "for の後ろには「時間の長さ（three years / two hours / a long time）」、since の後ろには「始まりの一点（2020 / last May / I was a child［過去形の節］）」を置く。"
        },
        {
          title: "瞬間動詞（die / arrive / buy）はそのまま継続（for 〜）にできない",
          text: "× He has died for five years. は誤り！「死んでしまった状態が続いている」は He has been dead for five years. または It has been five years since he died. と書く。"
        }
      ]
    },

    "eng-mid3-relative-basic": {
      primaryTitle: "関係代名詞の格（主格・目的格・所有格）と省略を見抜く手順",
      methods: [
        {
          title: "関係詞節の「欠けた穴（□）」を復元する分析法",
          steps: [
            { text: "直前の先行詞が「人」か「人以外（モノ・動物）」かを確認する。" },
            { text: "関係詞の後ろの節を読み、どこに穴（□）があるかを探す：①直後に動詞 V がある → 主語の穴＝主格（who / which / that）、②S + V の後ろに目的語がない → 目的語の穴＝目的格（whom / which / that・省略可）。" },
            { text: "関係詞の直後に『無冠詞の名詞 + V ...』が続き、「先行詞の＋その名詞」とつながるなら所有格（whose）。例：a house whose roof is red（その屋根が赤い家）。" }
          ]
        }
      ],
      tips: [
        {
          title: "接触節（目的格の省略）は「名詞＋名詞＋動詞」の並びで発見する",
          text: "The book I bought yesterday was interesting. のように The book の直後に I bought と S+V が現れたら、即座に The book [that I bought yesterday] とカッコでくくる癖をつける。"
        },
        {
          title: "連鎖関係代名詞（who I think is 〜）の罠に注意",
          text: "関係詞の直後に I think / we believe / he says が挟まることがある。これをカッコで外してから残りの文の穴を確認すると、主格の who を誤って whom にするミスが完全に防げる。"
        }
      ]
    },

    // ==================== 高校基礎ガイド（8件） ====================
    "eng-basic-5patterns-overview": {
      primaryTitle: "どんな英文でも5文型を迷わず判定する3ステップ・アルゴリズム",
      methods: [
        {
          title: "M 除外 → 要素カウント → イコール検証法",
          steps: [
            { text: "ステップ1（M をすべてカッコで外す）：副詞（very / fast / yesterday / here 等）と「前置詞＋名詞（in the room / with my friend / to school 等）」を丸ごと (M) として取り除く。" },
            { text: "ステップ2（V の後ろに残った名詞・形容詞の個数を数える）：0 個なら第1文型（SV）。1 個なら第2文型（SVC）か第3文型（SVO）。2 個なら第4文型（SVOO）か第5文型（SVOC）。" },
            { text: "ステップ3（イコール検証）：1 個残ったとき形容詞なら即 SVC、名詞なら『S ＝ その名詞』が成立するか見て成立なら SVC・不成立なら SVO。2 個残ったとき 2 つ目が形容詞なら即 SVOC、名詞 2 つなら『O₁ ＝ O₂』が成立すれば SVOC・不成立なら SVOO。" }
          ]
        }
      ],
      tips: [
        {
          title: "同じ動詞でも文型が変わると意味がシステマチックに変わる",
          text: "たとえば find：第3文型（見つける：find a key）、第4文型（O₁にO₂を見つけてあげる：find him a job）、第5文型（OがCだとわかる：find the book easy）。文型から意味を逆算するクセをつけよう。"
        },
        {
          title: "前置詞付きの『look at O / listen to O』は形式上 SV+M、実質 SVO 相当",
          text: "厳密な文型分類では look (V) + at him (M) だが、群動詞（句動詞）として 1 語の他動詞のように受動態（be looked at）を作れる点をセットで理解しておくと矛盾なく整理できる。"
        }
      ]
    },

    "eng-basic-svoo": {
      primaryTitle: "第4文型（SVOO）の to / for 書き換えと SVOO 不可動詞の攻略法",
      methods: [
        {
          title: "「相手が必須か・1人でできるか」による to / for 判別法",
          steps: [
            { text: "動作そのものに受け取る相手が必須なら『到達点の to』：give（渡す）・show（見せる）・teach（教える）・tell（伝える）・send（送る）・lend（貸す）・pass（手渡す）。" },
            { text: "相手がいなくても 1 人で完了できる動作を「相手のために」してあげるなら『利益の for』：buy（買う）・make（作る）・cook（料理する）・get（手に入れる）・find（見つける）・choose（選ぶ）。" },
            { text: "例外は ask（尋ねる）の『of』だけ：ask him a favor ＝ ask a favor of him。" }
          ]
        }
      ],
      tips: [
        {
          title: "SVOO を絶対にとれない 4 大動詞（explain / suggest / introduce / say）",
          text: "× He explained me the reason. / × She suggested me a good idea. は典型的な減点ミス！必ず『explain the reason to me』『explain to me that 〜』のように第3文型＋to 人で書く。"
        },
        {
          title: "O₂（モノ）が長い that 節・疑問詞節のときは『V + to 人 + モノ』の語順",
          text: "目的語が長いときは後ろへ回す（エンドウェイトの原則）ため、He explained to me why he couldn't attend the meeting. のように to me を前に置くと非常に自然な英語になる。"
        }
      ]
    },

    "eng-basic-svoc": {
      primaryTitle: "第5文型（SVOC）の動詞タイプ別整理と使役・知覚動詞の完全攻略",
      methods: [
        {
          title: "補語 C の4タイプ別マッピング法",
          steps: [
            { text: "①名詞・形容詞型（状態変化・維持・認識）：make / keep / leave / call / name / find / think / consider + O + C。例：Keep the room clean. / We elected him captain." },
            { text: "②to不定詞型（未来の働きかけ）：want / ask / tell / advise / allow / enable / force / encourage / persuade + O + to do。「O が〜するように仕向ける・可能にする」。" },
            { text: "③原形不定詞・分詞型（使役・知覚）：make / have / let + O + 原形、see / watch / hear / feel + O + 原形 / -ing。O と C が受動関係ならすべて過去分詞（p.p.）に変える！" }
          ]
        }
      ],
      tips: [
        {
          title: "形式目的語 it の SVOC（make / find / think + it + C + to do / that節）",
          text: "O の位置に長い to不定詞や that 節は直接置けないため、it を仮置きする。例：I think it important to read every day.／The Internet made it possible for us to work anywhere."
        },
        {
          title: "SVOC で「O + to do」をとれない罠動詞に注意",
          text: "hope / suggest / propose / demand / say は『V + O + to do』の形をとれない！want him to go は OK だが hope him to go は誤り（○ hope that he will go）。"
        }
      ]
    },

    "eng-basic-tense-agreement": {
      primaryTitle: "when / if 節の「現在形 vs will」を100%的中させる識別手順",
      methods: [
        {
          title: "節の働き（名詞節か副詞節か）の2秒チェック法",
          steps: [
            { text: "ステップ1：when / if のかたまりを取り除いたとき、残りの主節が文として成立するか見る。残りが I don't know [  ]. のように目的語 O が欠けて不完全なら、そのかたまりは『名詞節』！" },
            { text: "ステップ2：名詞節（「〜かどうか」「いつ〜するか」）なら、未来の出来事は素直に『will + 原形』を使う。例：Ask him when he will arrive." },
            { text: "ステップ3：かたまりを消しても主節が完全（We will start ...）なら、そのかたまりは『時・条件の副詞節』（〜するとき／もし〜なら）。未来のことでも絶対に will を入れず『現在形（完了なら現在完了）』にする！" }
          ]
        }
      ],
      tips: [
        {
          title: "条件の if 節でも例外的に will が入る2つのケース",
          text: "①相手の「意志」を尋ねるとき（If you will wait here, I'll call him.＝もしここで待ってくださるなら）、②「〜するつもりなら」。ただし入試の 95% 以上は通常の現在形（If it rains tomorrow）が問われる。"
        },
        {
          title: "時制の一致の例外4点セット",
          text: "主節が過去でも従属節を現在形のままにする例外：①不変の真理・科学法則（water freezes at 0°C）、②現在の習慣、③歴史的事実（常に過去形のまま：Columbus reached America in 1492.）、④仮定法。"
        }
      ]
    },

    "eng-basic-passive": {
      primaryTitle: "受動態の変換パターン完全チェック（群動詞・SVOO・SVOC・by以外）",
      methods: [
        {
          title: "文型・時制別の受動態変換マニュアル",
          steps: [
            { text: "基本＋時制の融合：進行形は『be being p.p.』、完了形は『have/has/had been p.p.』、助動詞付きは『助動詞 + be + p.p.』。be動詞の形だけで時制とアスペクトを表現し、末尾は常に過去分詞。" },
            { text: "第4文型（SVOO）の受動態：人を主語にするのが最も自然（I was given a watch.）。モノを主語にするときは人の前に to / for を補う（A watch was given to me.）。ただし buy / write / read などは通常モノだけを主語にする。" },
            { text: "第5文型（SVOC）の受動態：能動態で to が消えていた使役動詞 make と知覚動詞 see / hear / watch を受動態にすると、必ず『be made to do / be seen to do』と to が復活する！（※let の受動態は通常 be allowed to do に言い換える）。" }
          ]
        }
      ],
      tips: [
        {
          title: "by 以外の前置詞をとる重要受動態（慣用表現）",
          text: "be surprised at（〜に驚く）、be interested in（〜に興味がある）、be covered with（〜で覆われている）、be filled with（〜で満たされている）、be satisfied with（〜に満足している）、be known to（〜に知られている）／for（〜で有名）／as（〜として知られる）、be made of（物理的変化の材料）／from（化学的変化の原料）。"
        },
        {
          title: "日本語の「〜される」に騙されて受動態にしてはいけない自動詞",
          text: "happen / occur / take place（起こる）、appear / disappear（現れる／消える）、consist of（〜から成る）、belong to（〜に属する）、resemble（〜に似ている）は受動態不可！"
        }
      ]
    },

    "eng-basic-modal-have-pp": {
      primaryTitle: "「助動詞 + have + 過去分詞」の意味を2軸で瞬時に判別する法",
      methods: [
        {
          title: "推量（根拠あり）vs 後悔（反事実）の対照表アプローチ",
          steps: [
            { text: "第1軸（過去への推量）：今の状況から過去を推測するときは、確信度順に『must have p.p.（〜したにちがいない）』『may/might have p.p.（〜したかもしれない）』『cannot/couldn't have p.p.（〜したはずがない）』を選ぶ。" },
            { text: "第2軸（過去への後悔・非難）：実際に起きなかった過去の行動を振り返るときは『should/ought to have p.p.（〜すべきだったのに）』『shouldn't have p.p.（〜すべきでなかったのに）』『needn't have p.p.（〜する必要はなかったのに）』を使う。" },
            { text: "文中の手がかり語（根拠の文があるか、sorry / regret / fail などの後悔サインがあるか）を見れば、must have と should have の二択で迷わない。" }
          ]
        }
      ],
      tips: [
        {
          title: "didn't need to do と needn't have p.p. の決定的な違い",
          text: "didn't need to buy は「買う必要がなかった（ので買わなかった）」。needn't have bought は「買う必要はなかったのに（わざわざ買ってしまった）」。過去の無駄足ニュアンスが needn't have p.p. の核心！"
        },
        {
          title: "must have p.p. の否定は絶対に must not have p.p. にしない！",
          text: "「〜したはずがない」は必ず cannot have p.p. または couldn't have p.p. を使う。英作文・選択問題ともに最頻出のひっかけポイント。"
        }
      ]
    },

    "eng-basic-comp-super": {
      primaryTitle: "最上級の4通り書き換えと平行比較（that / those）の確実な定着法",
      methods: [
        {
          title: "比較表現の誤答をゼロにする3チェック法",
          steps: [
            { text: "チェック①（最上級の書き換え）：「最も〜だ」＝「他のどの単数名詞よりも〜だ（比較級 + than any other 単数名詞）」＝「他のどの単数名詞もそれより〜でない／同じくらい〜でない（No other 単数名詞 ...）」。any other と No other の後ろは必ず『単数名詞』！" },
            { text: "チェック②（比較対象の対等性）：主語が The population of Japan のように『the A of B』なら、than の後ろも必ず『that of C（複数なら those of C）』と形をそろえる。" },
            { text: "チェック③（2者限定と強調）：of the two があれば比較級に the をつける（the taller of the two）。比較級を強めるときは much / far / even / a lot / by far を使い、very は絶対に使わない。" }
          ]
        }
      ],
      tips: [
        {
          title: "比較級 + than any other の「other」を忘れない理由",
          text: "東京は日本に含まれる都市なので、Tokyo is larger than any city in Japan. だと「東京は東京自身より大きい」という矛盾になる！同じグループ内での比較では必ず『other』を入れて自分自身を除外する。"
        },
        {
          title: "最上級につく in と of の使い分け",
          text: "in の後ろは『単数の場所・組織・範囲（in Japan / in my class / in the world）』、of の後ろは『複数名詞や all（of the three / of all the students）』。"
        }
      ]
    },

    "eng-basic-comp-idioms": {
      primaryTitle: "no more than / not more than の4象限とクジラ構文を理屈で理解する",
      methods: [
        {
          title: "no（感情の＝）vs not（数学の否定≦・≧）による完全分解法",
          steps: [
            { text: "まず not 系を数学的に処理する：more than 10 は「＞ 10」なので、その否定『not more than 10』は「≦ 10（せいぜい 10＝at most）」。less than 10 は「＜ 10」なので、その否定『not less than 10』は「≧ 10（少なくとも 10＝at least）」。" },
            { text: "次に no 系を感情の驚きとして整理する：no ＝『ゼロ差・＝』のニュアンス。no more than 10 は「10 より多くない、たった 10 ぽっち（＝only）」、no less than 10 は「10 を下回らない、10 もの多さ（＝as many as）」。" },
            { text: "クジラ構文『A is no more B than C is D』は、than の後ろに『誰もが明らかに NO とわかる事実（馬は魚ではない）』を置き、「C が D でない（0点）のと差がゼロ＝A も B でない（0点）」と理解する。" }
          ]
        }
      ],
      tips: [
        {
          title: "The 比較級, the 比較級 で語順ミスを防ぐコツ",
          text: "比較級が修飾する名詞や形容詞も一緒に前へ引きずり出す点に注意！例：「本をたくさん読めば読むほど」→ The more books you read, ...（books を後ろに残さない）。"
        },
        {
          title: "all the 比較級 for 〜 / none the 比較級 for 〜 の訳し方",
          text: "all the 比較級 for A は「A のおかげでいっそう〜だ」（I like him all the better for his faults.＝欠点があるからこそなおさら好きだ）、none the 比較級 for A は「A だからといって〜なわけではない」。"
        }
      ]
    },

    // ==================== 高校発展ガイド（5件） ====================
    "eng-adv-participle-clause": {
      primaryTitle: "分詞構文の読解・英作文を一撃でさばく「主語復元法」",
      methods: [
        {
          title: "カンマの後ろの主語 S を借りて態と意味を決める手順",
          steps: [
            { text: "手順①（能動 vs 受動の判定）：文頭の分詞が V-ing か過去分詞（p.p.）かで迷ったら、カンマの後ろにある『主節の主語 S』を文頭に置いてみる。S が「する」側なら V-ing、「される」側なら過去分詞（Being 省略）！" },
            { text: "手順②（時制のズレ判定）：分詞の出来事が主節の動詞より『前』に起きていれば完了分詞構文『Having + p.p.（受動なら Having been p.p.）』にする。" },
            { text: "手順③（自然な日本語への訳し分け）：まずは「〜して／〜しながら」でつなぎ、前後の関係が原因なら「〜なので」、逆接なら「〜だけれども」、条件なら「もし〜なら」と整える。" }
          ]
        }
      ],
      tips: [
        {
          title: "否定の Not / Never は分詞のすぐ左へ",
          text: "Knowing not 〜 は誤り！必ず Not knowing what to do, ... / Never having been to London, ... のように分詞（Having）の直前に置く。"
        },
        {
          title: "文末の『, V-ing』は「〜しながら」または「そしてその結果〜した」",
          text: "The train left Tokyo at 8:00, arriving in Osaka at 10:30. のように文末にカンマ＋V-ing が来たら、前から順に「8時に東京を出て、10時半に大阪に着いた」と連続動作で訳すとスッキリする。"
        }
      ]
    },

    "eng-adv-rel-adverb": {
      primaryTitle: "関係代名詞（which）vs 関係副詞（where / when）の100%識別法",
      methods: [
        {
          title: "「後ろの文の完全性チェック」1本勝負",
          steps: [
            { text: "先行詞が場所（the town / the hotel）や時（the day / the year）であっても、絶対に即決しない！" },
            { text: "関係詞の後ろの節だけを取り出し、文型（SV / SVC / SVO）が完成しているか確認する。目的語や主語が 1 つ欠けていれば『不完全な文』→ 関係代名詞（which / that）を選ぶ！" },
            { text: "主語も目的語もすべて揃っていて、先行詞を戻すのに前置詞（in / on / at / for）が必要なら『完全な文』→ 関係副詞（where / when / why）または『前置詞 + which』を選ぶ！" }
          ]
        }
      ],
      tips: [
        {
          title: "超頻出のひっかけ対比ペアを丸ごと暗記しよう",
          text: "the town which I visited（visit は他動詞なので目的語が欠け＝which） vs the town where I lived（live は自動詞なので完全＝where）。the day which I will never forget（forget の O 欠け＝which） vs the day when we first met（met で完結＝when）。"
        },
        {
          title: "「抽象的な場所」を表す名詞の後ろでも where を使う！",
          text: "situation（状況）、case（場合）、point（段階・点）、stage（段階）、society（社会）などの後ろに完全な文が続くときは関係副詞 where（＝ in which）を使うのが大学入試の大定番。"
        }
      ]
    },

    "eng-adv-subjunctive-past-perf": {
      primaryTitle: "仮定法3パターン（過去・過去完了・混合）を時間軸で自在に組み上げる",
      methods: [
        {
          title: "「いつの仮定か × いつの結果か」の2×2マトリクス法",
          steps: [
            { text: "ステップ1（条件節 If 節の時間を決める）：現在の反事実なら『過去形（were）』、過去の反事実なら『had + 過去分詞』。" },
            { text: "ステップ2（帰結節・主節の時間を決める）：現在の結果（now / today がある、または今の状態）なら『would / could / might + 原形』、過去の結果（then / yesterday 等）なら『would / could / might + have + 過去分詞』。" },
            { text: "ステップ3：条件＝過去（had p.p.）× 結果＝現在（would 原形 + now）の組み合わせがそのまま『混合仮定法』になる！公式を別々に暗記せず、節ごとの時間で組み合わせるだけで全パターンに対応できる。" }
          ]
        }
      ],
      tips: [
        {
          title: "主節の文末の「now / today / still」を見落とさない！",
          text: "入試の空所補充では If 節に had + p.p. を置いておいて、文末に小さく now を忍ばせる混合仮定法が超頻出。必ず文末まで読み切ってから主節の動詞の形を選ぶ。"
        },
        {
          title: "助動詞 would / could / might のニュアンス使い分け",
          text: "would＝「〜だろうに（意志・当然の結果）」、could＝「〜できるのに（能力・可能性）」、might＝「〜かもしれないのに（弱い推量）」。日本文に「できただろうに」があれば could を選ぶ。"
        }
      ]
    },

    "eng-adv-subjunctive-inversion": {
      primaryTitle: "if のない仮定法（倒置・without・otherwise）を見抜く読解アンテナ",
      methods: [
        {
          title: "文頭3ワードと主節の助動詞過去形を連動させる発見法",
          steps: [
            { text: "アンテナ①（倒置の発見）：文頭が『Were S 〜』『Had S p.p.』『Should S 原形』と疑問文語順なのに文末がピリオド（.）なら、即座に If を補って仮定法として訳す。" },
            { text: "アンテナ②（前置詞句の仮定）：Without A / But for A の後ろに主節の『would / could + 原形（現在）』または『would / could have p.p.（過去）』が続けば、「もし A がなければ／なかったら」の仮定法。" },
            { text: "アンテナ③（隠れ仮定法）：主節に『would / could + 原形・have p.p.』を見たら、直前の主語・不定詞句・分詞構文・otherwise に「もし〜すれば」という仮定条件が隠れていないか疑う。" }
          ]
        }
      ],
      tips: [
        {
          title: "Had it not been for 〜 の語順ミスに注意！",
          text: "否定の not を短縮して Hadn't it been for 〜 とするのは誤り（標準文法では非推奨）。必ず『Had it not been for 〜』『Were it not for 〜』と主語 it の後ろに not を置く！"
        },
        {
          title: "「otherwise ＝ もしそうでなければ」は直前の事実の反対を仮定する",
          text: "He ran all the way; otherwise he would have missed the train.（彼は全速力で走った。そうでなければ［＝もし走っていなければ］電車に乗り遅れていただろう）。"
        }
      ]
    },

    "eng-adv-cleft-inversion": {
      primaryTitle: "強調構文の「削除テスト」と否定語倒置の瞬間構築法",
      methods: [
        {
          title: "It is 〜 that 削除テスト＆否定語倒置3ステップ",
          steps: [
            { text: "強調構文チェック：『It is [was] X that Y』から It is [was] と that を消して、X を Y の中に戻したとき完全な 1 文になれば強調構文！「Y したのはほかならぬ X だ」と訳す。" },
            { text: "否定語倒置の作り方：①否定語・Only 副詞句（Never / Little / Seldom / Rarely / Not only / Not until 〜 / Only then）を文頭へ出す → ②残りの主節をそのまま『疑問文の語順（助動詞/be + S + V）』に変える！" },
            { text: "Not until 構文の連動：Not until A did S V（A して初めて S は V した）では、倒置を起こすのは until 節の中ではなく『後ろの主節』である点に細心の注意を払う！" }
          ]
        }
      ],
      tips: [
        {
          title: "Not only A but also B の倒置は A（前半）だけ！",
          text: "Not only did he speak English, but he also spoke French. のように、否定語 Not only が先頭にある前半の節だけが疑問文語順（did he speak）になり、後半の but 節は通常の語順のまま。"
        },
        {
          title: "強調構文の that が who / which / where / when に変わる場合",
          text: "強調される語 X が人なら who、モノなら which に書き換えられることもあるが、どんな場合でも万能に使えるのは『that』。なお強調構文で形容詞や動詞そのものを X に置くことはできない。"
        }
      ]
    }
  });
}

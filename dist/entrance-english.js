"use strict";
{
  globalThis.FormulaExamQuestions = globalThis.FormulaExamQuestions || [];

  // ==================== 高校英語 入試演習問題（8問：標準 5・発展 3） ====================
  globalThis.FormulaExamQuestions.push(
    {
      id: "exam-eng-01",
      subject: "english",
      course: "english-basic",
      unit: "5文型（SV〜SVOC）",
      difficulty: "standard",
      title: "第3・4・5文型の識別と自動詞・他動詞・使役動詞の語法総合",
      question: "次の (1)〜(3) の英文の誤りをそれぞれ 1 か所指摘して正しく直し、(4) の空所に適切な 1 語を入れなさい。(1) The professor explained us the theory in plain English. (2) We will discuss about the environmental issue at tomorrow's meeting. (3) Please remain calmly even if an earthquake occurs. (4) Because of the noise outside, I couldn't make myself (  ) at the back of the hall.（hear を適切な形に）",
      steps: [
        {
          text: "(1) explain は日本語では「人に〜を説明する」だが第4文型（SVOO）をとれない他動詞。第3文型＋to 人『explained the theory to us』または『explained to us the theory』に直す。"
        },
        {
          text: "(2) discuss は「〜について議論する」という完全他動詞（第3文型）であり、前置詞 about を入れず直接目的語 the environmental issue を続ける。"
        },
        {
          text: "(3) remain は「〜のままでいる」を表す第2文型（SVC）の連結動詞。補語 C になれるのは形容詞または名詞なので、副詞 calmly を形容詞 calm に直す。"
        },
        {
          text: "(4) 第5文型 make + O + C（使役動詞）で、目的語 myself（自分の声）と hear の関係は「聞かれる（＝声が届く）」という受動関係なので過去分詞 heard を選ぶ（make oneself heard）。"
        }
      ],
      answer: "(1) explained us the theory → explained the theory to us（または explained to us the theory） (2) about を削除（discuss the environmental issue） (3) calmly → calm (4) heard",
      related: ["eng-basic-5patterns-overview", "eng-basic-svc", "eng-basic-svo", "eng-basic-svoo", "eng-basic-svoc"]
    },
    {
      id: "exam-eng-02",
      subject: "english",
      course: "english-basic",
      unit: "時制と完了形",
      difficulty: "standard",
      title: "時・条件の副詞節 vs 名詞節の if / when と過去完了・未来完了",
      question: "次の (1)〜(4) の括弧内の動詞を、文脈と時制のルールに合う最も適切な形にしなさい。(1) Nobody knows when the next train ( arrive ) because of the heavy snow. (2) Please send me a message as soon as you ( arrive ) at the airport tomorrow. (3) When I got to the cinema, the movie ( already / start ) ten minutes earlier. (4) By the end of next month, my sister ( live ) in London for exactly five years.",
      steps: [
        {
          text: "(1) when 以下は他動詞 knows の目的語 O になる『名詞節（「いつ到着するか」）』。副詞節ではないため、未来の予定・予測はそのまま未来形 will arrive にする。"
        },
        {
          text: "(2) as soon as（〜するとすぐに）以下は『時の副詞節』。tomorrow があっても will は使えず、現在形 arrive（または現在完了 have arrived）で未来を表す。"
        },
        {
          text: "(3) 「映画館に着いた（過去形 got）」時点より 10 分も前に映画が始まっていた（大過去・過去完了）なので had already started にする。"
        },
        {
          text: "(4) By the end of next month（来月末までに）という未来の基準点までの 5 年間の継続を表すため、未来完了 will have lived にする。"
        }
      ],
      answer: "(1) will arrive (2) arrive（または have arrived） (3) had already started (4) will have lived",
      related: ["eng-basic-tense-agreement", "eng-basic-perfect-adv", "eng-mid3-present-perfect"]
    },
    {
      id: "exam-eng-03",
      subject: "english",
      course: "english-basic",
      unit: "受動態・助動詞",
      difficulty: "standard",
      title: "群動詞・使役動詞の受動態と「助動詞 + have + 過去分詞」の識別",
      question: "次の (1)(2) を受動態に書きかえ、(3)(4) の空所に最も適切な語句を入れなさい。(1) My father made me wash his car yesterday. (2) People all over the country still look up to Dr. Sato. (3) Ken looks very pale and tired; he (  ) (  ) (  ) up all night studying.（stay を使って「徹夜したにちがいない」） (4) You (  ) (  ) (  ) an umbrella; the weather forecast clearly said it wouldn't rain.（bring を使って「持ってくる必要はなかったのに［持ってきてしまった］」）",
      steps: [
        {
          text: "(1) 使役動詞 make + O + 原形不定詞を受動態にするときは、能動態で消えていた to が必ず復活する（be made to do）。したがって I was made to wash his car by my father yesterday.。"
        },
        {
          text: "(2) look up to（〜を尊敬する）は 3 語で 1 つの他動詞として働く群動詞。受動態でも末尾の up to を絶対に落とさず Dr. Sato is still looked up to by people all over the country. とする。"
        },
        {
          text: "(3) 「顔色が悪く疲れている」という現在の根拠から過去を強く推量する表現なので、must have + 過去分詞（must have stayed）を使う。"
        },
        {
          text: "(4) 「する必要はなかったのに実際にしてしまった」という過去への無駄足ニュアンスは、didn't need to ではなく needn't have + 過去分詞（needn't have brought）を使う。"
        }
      ],
      answer: "(1) I was made to wash his car by my father yesterday. (2) Dr. Sato is still looked up to by people all over the country. (3) must have stayed (4) needn't have brought",
      related: ["eng-basic-passive", "eng-basic-modal-have-pp", "eng-basic-modal-idioms"]
    },
    {
      id: "exam-eng-04",
      subject: "english",
      course: "english-basic",
      unit: "不定詞と動名詞",
      difficulty: "standard",
      title: "準動詞の目的語選択・意味上の主語・完了形と受動態の総合演習",
      question: "次の (1)〜(4) の括弧内の語を適切な形に変え（必要なら語を補い）、文を完成させなさい。(1) I am really looking forward to ( see ) you again at the conference. (2) It was very thoughtful (  ) you to send flowers to my grandmother. (3) The boy appears ( lose ) his passport on the way to the hotel yesterday.（主節より前の出来事として） (4) Nobody likes ( treat ) as if they were a small child.",
      steps: [
        {
          text: "(1) look forward to 〜 の to は不定詞ではなく『前置詞』なので、後ろには必ず動名詞 seeing を置く。"
        },
        {
          text: "(2) thoughtful（思いやりのある）は『人の性質・性格』を評価する形容詞なので、to不定詞の意味上の主語を導く前置詞は for ではなく of を選ぶ。"
        },
        {
          text: "(3) 主節の動詞 appears（現在）より前の出来事（yesterday）を表すため、完了不定詞 to have + 過去分詞（to have lost）を使う。"
        },
        {
          text: "(4) 「子ども扱いされる（受動）」ことなので、受動態の動名詞 being treated または受動態の不定詞 to be treated にする。"
        }
      ],
      answer: "(1) seeing (2) of (3) to have lost (4) being treated（または to be treated）",
      related: ["eng-mid2-gerund-vs-inf", "eng-basic-inf-subject-too", "eng-basic-verbal-tense-voice"]
    },
    {
      id: "exam-eng-05",
      subject: "english",
      course: "english-basic",
      unit: "比較・最上級",
      difficulty: "standard",
      title: "最上級の書き換え・平行比較（that / those）と no more than / not more than",
      question: "次の (1)(2) の文が元の文とほぼ同じ意味になるように空所を埋め、(3)(4) の下線部を正確に和訳しなさい。(1) The Amazon is the largest river in South America. ＝ No (  ) (  ) in South America is as (  ) as the Amazon. (2) The climate of Hokkaido is much cooler than (  ) of Kyushu. (3) He could afford no more than 1,000 yen for lunch, while his friend spent no less than 5,000 yen. (4) The higher you climb a mountain, the thinner the air becomes.",
      steps: [
        {
          text: "(1) 最上級の原級書き換え公式『No other + 単数名詞 ... is as 原級 as S』を適用する。単数名詞 river と原級 large を使って No other river ... as large as にする。"
        },
        {
          text: "(2) 比較対象は北海道の「気候（The climate：単数）」と九州の「気候」でそろえる必要があるため、単数名詞を受ける代名詞 that を補う。"
        },
        {
          text: "(3) no more than ＝ only（たった〜しか）、no less than ＝ as much as（〜もの大金を）という対照的な感情強調表現で訳し分ける。"
        },
        {
          text: "(4) 『The 比較級 (+ S + V), the 比較級 (+ S + V)』の比例構文。「山を高く登れば登るほど、空気はますます薄くなる」と訳す。"
        }
      ],
      answer: "(1) other, river, large (2) that (3) 彼は昼食にたった1,000円しか出せなかったのに対し、彼の友人は5,000円もの大金を使った。 (4) 山を高く登れば登るほど、空気はますます薄くなる。",
      related: ["eng-basic-comp-super", "eng-basic-comp-idioms", "eng-mid2-comparison-as"]
    },
    {
      id: "exam-eng-06",
      subject: "english",
      course: "english-advanced",
      unit: "分詞と分詞構文",
      difficulty: "advanced",
      title: "付帯状況の with・受動/完了/独立分詞構文の識別と和訳",
      question: "次の (1)〜(3) の括弧内の動詞を最も適切な分詞（句）の形にし、(4) の英文を自然な日本語に訳しなさい。(1) ( Compare ) with last year's sales, our profit has increased by twenty percent. (2) ( Not / receive ) any reply from him for two weeks, she decided to call him directly.（主節より前の理由） (3) She listened to the piano concert with her eyes ( close ) and a gentle smile on her face. (4) All things considered, this plan seems to be the most realistic solution to the problem.",
      steps: [
        {
          text: "(1) カンマの後ろの主節の主語 our profit（私たちの利益）は「昨年の売上と比較される（受動）」側なので、Being を省略した過去分詞 Compared で始める（受動分詞構文）。"
        },
        {
          text: "(2) 「返事を受け取らなかった」のは決断した過去（decided）より前の出来事であり、かつ否定なので、完了分詞構文の直前に Not を置いた『Not having received』にする。"
        },
        {
          text: "(3) 付帯状況の『with + O + C』。目的語 her eyes は「閉じられる（受動）」側なので過去分詞 closed を選ぶ。"
        },
        {
          text: "(4) All things considered は『独立分詞構文（All things [being] considered＝すべての事柄が考慮されると→すべてを考慮に入れると）』の定番慣用表現。これをもとに主節を自然に訳す。"
        }
      ],
      answer: "(1) Compared (2) Not having received (3) closed (4) すべてのことを考慮に入れると、この計画がその問題に対する最も現実的な解決策であるように思われる。",
      related: ["eng-adv-participle-svoc-with", "eng-adv-participle-clause", "eng-adv-participle-advanced"]
    },
    {
      id: "exam-eng-07",
      subject: "english",
      course: "english-advanced",
      unit: "関係代名詞・関係副詞",
      difficulty: "advanced",
      title: "関係代名詞 vs 関係副詞・前置詞+関係代名詞・複合関係詞の識別総合",
      question: "次の (1)〜(5) の空所に最も適切な 1 語を補いなさい。(1) This is the very café (  ) I first met my mentor ten years ago. (2) This is the café (  ) my mentor recommended to me last week. (3) The company has fifty employees, most of (  ) work remotely. (4) What matters is not (  ) you say, but how you act. (5) (  ) busy you may be, you should never neglect your health.",
      steps: [
        {
          text: "(1) 後ろの節「I first met my mentor ten years ago」は SVO が完全に揃っている（in the café が必要）ので、場所の関係副詞 where を入れる。"
        },
        {
          text: "(2) 後ろの節「my mentor recommended □ to me」は他動詞 recommended の目的語が欠けた不完全な文なので、関係代名詞 which（または that）を入れる。"
        },
        {
          text: "(3) カンマの前後を接続詞 and なしでつなぐ非制限用法であり、先行詞は人（fifty employees）かつ前置詞 of の直後なので目的格の whom を入れる（and があれば them）。"
        },
        {
          text: "(4) 直前に先行詞がなく、後ろの節「you say □」に目的語の穴があり、「あなたが言うこと」という名詞節をつくるので関係代名詞 what を入れる。"
        },
        {
          text: "(5) 直後に形容詞 busy が引き寄せられ「どんなに忙しくても」と譲歩の副詞節を導くため、複合関係副詞 However（＝ No matter how）を入れる。"
        }
      ],
      answer: "(1) where (2) which（または that） (3) whom (4) what (5) However",
      related: ["eng-mid3-relative-basic", "eng-adv-rel-what-prep", "eng-adv-rel-nonrestrictive", "eng-adv-rel-adverb"]
    },
    {
      id: "exam-eng-08",
      subject: "english",
      course: "english-advanced",
      unit: "仮定法",
      difficulty: "advanced",
      title: "混合仮定法・if の省略倒置・without / but for と否定語倒置の総合演習",
      question: "次の (1)〜(3) の指示にしたがって英文を書きかえ、(4) の括弧内の語を適切な形にしなさい。(1) If it had not been for your timely advice, I would have made a fatal mistake.（If を省略し 4 語以内の倒置表現に書きかえよ） (2) Without clean water, no living creature could survive on Earth.（If it ... で始まる文に書きかえよ） (3) I didn't realize how precious my family was until I started living alone.（Not until ... を文頭に出して倒置文に書きかえよ） (4) If she ( follow ) the doctor's advice last month, she ( be ) healthy enough to join the trip today.",
      steps: [
        {
          text: "(1) 仮定法過去完了の If 節に助動詞 had があるので、If を消して Had を文頭へ出す『Had it not been for』に倒置する（Hadn't it ... にしないこと！）。"
        },
        {
          text: "(2) 主節が could survive（助動詞過去＋原形）なので『現在の事実に反する仮定（仮定法過去）』。Without 〜 を『If it were not for clean water, ...』に書き換える。"
        },
        {
          text: "(3) Not until 節全体を文頭へ出し、後ろの主節（I didn't realize ...）を肯定の疑問文語順『did I realize ...』へ部分倒置する。"
        },
        {
          text: "(4) 条件節には last month（過去）、主節には today（現在）がある『混合仮定法』！条件節は過去完了 had followed、主節は助動詞過去＋原形 would be（または could be）を組み合わせる。"
        }
      ],
      answer: "(1) Had it not been for your timely advice, I would have made a fatal mistake. (2) If it were not for clean water, no living creature could survive on Earth. (3) Not until I started living alone did I realize how precious my family was. (4) had followed / would be（または could be）",
      related: ["eng-mid3-subjunctive-past", "eng-adv-subjunctive-past-perf", "eng-adv-subjunctive-inversion", "eng-adv-cleft-inversion"]
    }
  );
}

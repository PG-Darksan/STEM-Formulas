"use strict";
{
  // 中学数学（全65項目）向けの「やさしい表記」読み替え定義
  // Σ や難しい記号を避け、言葉と具体例、改行区切り「／」で読みやすくする
  const overrides = {
    // ==================== 中1（26項目） ====================
    "math-jh-signed-add": {
      title: "正の数・負の数のたし算・ひき算",
      plainFormula: "ひき算は「符号を変えてたし算」に直す ／ 例：5 − (−3) ＝ 5 ＋ 3 ＝ 8",
      summary: "ひき算をたし算に直してから計算する。同じ符号どうしは絶対値を足し、違う符号どうしは大きい方から小さい方を引く。",
      steps: [
        { text: "ひき算は後ろの数の「＋・−」を逆にしてたし算に直す。", plainMath: "(+5) − (−3) ＝ (+5) ＋ (+3) ＝ ＋8" },
        { text: "同じ符号は絶対値を足し、違う符号は絶対値の差に大きい方の符号をつける。", plainMath: "(−7) ＋ (+12) ＝ ＋(12 − 7) ＝ ＋5" },
        { text: "3つ以上のたし算は、プラスどうし・マイナスどうしを先にまとめる。" }
      ],
      example: {
        question: "(−7) − (−12) ＋ (−9) を計算しよう。",
        plainMath: "(−7) ＋ (+12) ＋ (−9) ＝ (−16) ＋ 12 ＝ −4",
        answer: "−4"
      }
    },
    "math-jh-signed-product": {
      title: "正の数・負のかけ算・わり算・累乗",
      plainFormula: "(−) × (−) ＝ (＋) ／ (−) × (＋) ＝ (−) ／ わり算は逆数のかけ算に直す",
      summary: "かけ算・わり算は、マイナスの数が偶数個ならプラス、奇数個ならマイナス。累乗はかっこの有無に気をつけよう。",
      steps: [
        { text: "わり算は逆数のかけ算に直し、式全体のマイナスの個数で符号を先に決める。", plainMath: "a ÷ b ＝ a × (1/b)" },
        { text: "かっこの外に2乗があるときだけマイナスも一緒に掛ける。", plainMath: "(−2)² ＝ (−2) × (−2) ＝ 4 ／ −2² ＝ −(2 × 2) ＝ −4" },
        { text: "計算の順番は「①かっこ・累乗 → ②かけ算・わり算 → ③たし算・ひき算」。" }
      ],
      example: {
        question: "(−2)³ × 3 ＋ (−18) ÷ (−6) を計算しよう。",
        plainMath: "(−8) × 3 ＋ 3 ＝ −24 ＋ 3 ＝ −21",
        answer: "−21"
      }
    },
    "math-jh-prime-tree": {
      title: "素数と素因数分解（素数のかけ算にバラす）",
      plainFormula: "自然数を素数のかけ算にバラす ／ 例：12 ＝ 2 × 2 × 3 ＝ 2² × 3",
      summary: "2以上の自然数を 2, 3, 5, 7, … のような素数だけのかけ算に分解する方法。同じ数は累乗でまとめる。",
      steps: [
        { text: "2, 3, 5, 7, … と小さい素数から順に割り切れなくなるまで割っていく。" },
        { text: "割った素数と最後の商を全部かけ算の形で並べる。", plainMath: "36 ＝ 2 × 2 × 3 × 3" },
        { text: "同じ素数は累乗でまとめる。", plainMath: "36 ＝ 2² × 3²" }
      ]
    },
    "math-jh-average-baseline": {
      title: "仮の平均（基準との差）で求める平均",
      plainFormula: "平均 ＝ 基準の値 ＋（基準との差の合計 ÷ 個数）",
      summary: "基準の値を決め、それぞれの値との差の平均を基準に足すと、大きな数の平均も暗算しやすい。",
      steps: [
        { text: "データの真ん中あたりを「基準の値（仮の平均）」に決める。" },
        { text: "各データから基準を引いた「差（＋・−）」を全部足し、個数で割る。", plainMath: "差の平均 ＝（1番目の差 ＋ 2番目の差 ＋ …）÷ 個数" },
        { text: "基準の値に「差の平均」を足す。", plainMath: "本当の平均 ＝ 基準の値 ＋ 差の平均" }
      ],
      example: {
        question: "5人の点数が 78, 84, 77, 86, 80 点のとき、80 点を基準にして平均点を求めよう。",
        plainMath: "差：−2, ＋4, −3, ＋6, 0 → 80 ＋ (5 ÷ 5) ＝ 81",
        answer: "81点"
      }
    },
    "math-jh-variables": {
      title: "文字式の書き方・代入と式の値",
      plainFormula: "かけ算の × は省く（a × b ＝ ab） ／ わり算は分数にする（a ÷ b ＝ a/b）",
      summary: "数は文字の前に書き、1×a の「1」は省く。負の数を代入するときは必ずかっこをつけて計算しよう。",
      steps: [
        { text: "× を省き、数を前・文字をアルファベット順に並べる。", plainMath: "b × (−1) × a × a ＝ −a²b" },
        { text: "÷ は使わず分数にする。", plainMath: "(x ＋ y) ÷ 3 ＝ (x ＋ y) / 3" },
        { text: "負の数を代入するときはかっこをつけて計算する。" }
      ]
    },
    "math-jh-linear-expressions": {
      title: "一次式の計算と分配法則",
      plainFormula: "同じ文字どうしは前の数をたし引き（3x ＋ 2x ＝ 5x） ／ かっこは外の数を中ぜんぶに掛ける",
      summary: "文字のついた項どうし、数だけの項どうしをそれぞれまとめる。かっこの前のマイナスは中の符号をぜんぶ逆にする。",
      steps: [
        { text: "かっこの外の数を、かっこ内のすべての項に掛ける（分配法則）。", plainMath: "−2(4x − 7) ＝ −8x ＋ 14" },
        { text: "文字の項どうし・数の項どうしをまとめる。", plainMath: "6x − 8x ＝ −2x" }
      ]
    },
    "math-jh-equations-context": {
      title: "等式・不等式で数量を表す",
      plainFormula: "等しい関係は「＝」（等式） ／ 大小関係は「＜・≦・＞・≧」（不等式）",
      summary: "単位をそろえて同じ種類の量どうしを比べる。「以上・以下」はその数を含み、「未満・より大きい」は含まない。"
    },
    "math-linear-equation": {
      title: "一次方程式の解き方（移項）",
      plainFormula: "項は符号を逆にして反対の辺へ移せる（移項） ／ ax ＝ b の両辺を a で割ると x ＝ b ÷ a",
      summary: "文字の項を左辺、数の項を右辺に集めて「x ＝ 答え」にする。小数や分数は最初に整数に直すとラク。",
      steps: [
        { text: "かっこを外し、小数・分数は両辺に同じ数を掛けて整数に直す。" },
        { text: "移項して文字を左辺、数を右辺に集める。", plainMath: "5x − 7 ＝ 2x ＋ 11 → 5x − 2x ＝ 11 ＋ 7" },
        { text: "x の前の数で両辺を割って答えを出す。", plainMath: "3x ＝ 18 → x ＝ 6" }
      ]
    },
    "math-proportional-equation": {
      title: "比例式（外側のかけ算 ＝ 内側のかけ算）",
      plainFormula: "a : b ＝ c : d なら、外側のかけ算 ＝ 内側のかけ算 ／ a × d ＝ b × c",
      summary: "比の等式は、外側の2つを掛けた答えと内側の2つを掛けた答えが等しいことを使って一次方程式に直す。",
      example: {
        question: "比例式 (x ＋ 2) : 9 ＝ 4 : 3 を解こう。",
        plainMath: "3(x ＋ 2) ＝ 9 × 4 ＝ 36 → x ＋ 2 ＝ 12 → x ＝ 10",
        answer: "x ＝ 10"
      }
    },
    "math-jh-proportion-graph": {
      title: "座標と変域（とりうる範囲）",
      plainFormula: "点の位置 ＝（横の目もり x, 縦の目もり y） ／ 変域 ＝ とりうる範囲を不等号で表したもの",
      summary: "原点 O(0, 0) から横と縦にいくつ進んだかで点の位置を表す。端を含むなら ●（≦, ≧）、含まないなら ○（＜, ＞）。"
    },
    "math-proportion": {
      title: "比例の式とグラフ",
      plainFormula: "比例の式：y ＝ 比例定数 × x ／ 比例定数 a ＝ y ÷ x（原点を通る直線）",
      summary: "x が 2 倍・3 倍になると y も 2 倍・3 倍になる関係。a がプラスなら右上がり、マイナスなら右下がりの直線。",
      steps: [
        { text: "比例と言われたら、まず y ＝ a × x と置く。" },
        { text: "わかっている 1 組の x, y から比例定数 a ＝ y ÷ x を求める。", plainMath: "a ＝ y ÷ x" },
        { text: "グラフは原点 (0, 0) と (1, a) を結ぶ直線になる。" }
      ]
    },
    "math-inverse-proportion": {
      title: "反比例の式とグラフ（双曲線）",
      plainFormula: "反比例の式：y ＝ 比例定数 ÷ x ／ x × y ＝ いつも一定（軸にぶつからない曲線）",
      summary: "x が 2 倍・3 倍になると y が 1/2 倍・1/3 倍になる関係。掛けて a になる整数の点をとってなめらかに結ぶ。",
      steps: [
        { text: "反比例と言われたら、y ＝ a ÷ x（つまり x × y ＝ a）と置く。" },
        { text: "わかっている 1 組の x と y を掛けると比例定数 a がすぐ出る。", plainMath: "比例定数 a ＝ x × y" },
        { text: "グラフは x 軸・y 軸にさわらない 2 本の曲線になる。" }
      ]
    },
    "math-jh-lines-planes": {
      title: "垂直・平行と空間のねじれの位置",
      plainFormula: "垂直は ⊥、平行は ∥ ／ 空間で「交わらず、平行でもない」2直線がねじれの位置",
      summary: "点と直線の距離は垂線の長さ。見取図でねじれの位置を探すときは「交わる辺」と「平行な辺」を先に消していこう。"
    },
    "math-jh-plane-transforms": {
      title: "図形の3つの移動（平行・回転・対称）",
      plainFormula: "平行移動：同じ向き・同じ距離すべらせる ／ 回転移動：中心 O のまわりに同じ角だけ回す ／ 対称移動：軸 l で折り返す",
      summary: "どの移動でも形と大きさは変わらず、対応する辺の長さや角の大きさはそのまま保たれる。"
    },
    "math-jh-basic-construction": {
      title: "基本の作図（垂直二等分線・角の二等分線）",
      plainFormula: "2点から等しい距離 → 垂直二等分線 ／ 2辺から等しい距離 → 角の二等分線",
      summary: "定規とコンパスだけを使う基本作図。「点と点」なら垂直二等分線、「辺と辺」なら角の二等分線と覚えよう。"
    },
    "math-sector": {
      title: "おうぎ形の弧の長さと面積",
      plainFormula: "弧の長さ ＝ 2 × π × 半径 × (中心角 ÷ 360°) ／ 面積 ＝ π × 半径² × (中心角 ÷ 360°) ＝ 弧 × 半径 ÷ 2",
      summary: "円全体に対する「中心角 ÷ 360°」の割合を掛けると弧の長さと面積が求まる。弧と半径だけでも面積が出せる。",
      steps: [
        { text: "円全体に対する割合「中心角 ÷ 360°」を求める。" },
        { text: "円周に割合を掛けると弧の長さ、円の面積に割合を掛けると面積になる。", plainMath: "弧 ＝ 2πr × (中心角 ÷ 360°) ／ 面積 ＝ πr² × (中心角 ÷ 360°)" },
        { text: "弧の長さと半径がわかっていれば、三角形と同じ形で面積が出る。", plainMath: "面積 ＝ 弧の長さ × 半径 ÷ 2" }
      ]
    },
    "math-jh-solid-types": {
      title: "立体の分類（柱・錐）と5つの正多面体",
      plainFormula: "底面が2つなら「柱」、1つでとがれば「錐」 ／ 正多面体は正四・正六・正八・正十二・正二十面体の5種類だけ",
      summary: "平面だけで囲まれた立体が多面体。すべての面が同じ正多角形でできた正多面体は、世界に 5 種類しかない。"
    },
    "math-jh-solid-views": {
      title: "投影図（立面図・平面図）と回転体",
      plainFormula: "立面図（正面）＋ 平面図（真上）で立体の形を読む ／ 回転体は平面図形を軸のまわりに1回転させた立体",
      summary: "正面から見た図と真上から見た図を組み合わせて形を見抜く。平面図の真ん中の点は、とがった頂点を表す。"
    },
    "math-prism-volume": {
      title: "角柱・円柱の体積と表面積",
      plainFormula: "柱の体積 ＝ 底面積 × 高さ ／ 表面積 ＝ 底面積 × 2 ＋ 側面積（底面の周 × 高さ）",
      summary: "底面と同じ形を高さぶん積み上げた立体。側面を開くと1枚の長方形になる。",
      steps: [
        { text: "体積は「底面積 × 高さ」で求める。", plainMath: "柱の体積 ＝ 底面積 × 高さ" },
        { text: "側面積は「底面の1周の長さ × 高さ」の長方形になる。", plainMath: "円柱の側面積 ＝ (2 × π × 半径) × 高さ" },
        { text: "上下2枚の底面積と側面積を足して表面積にする。", plainMath: "表面積 ＝ 底面積 × 2 ＋ 側面積" }
      ]
    },
    "math-cone-pyramid-volume": {
      title: "角錐・円錐の体積（柱の 1/3）",
      plainFormula: "錐の体積 ＝ 底面積 × 高さ ÷ 3 ／ 同じ底面・高さの「柱」のちょうど 1/3",
      summary: "とがった立体（角錐・円錐）の体積は、底面と高さが同じ角柱・円柱のちょうど 1/3 になる。",
      steps: [
        { text: "まず底面の形（三角形・正方形・円など）に合わせて底面積を求める。" },
        { text: "底面積に高さを掛けてから 3 で割る（1/3 を掛ける）。", plainMath: "体積 ＝ 底面積 × 高さ × 1/3" }
      ]
    },
    "math-sphere-volume-area": {
      title: "球の体積と表面積",
      plainFormula: "球の体積 ＝ (4/3) × π × 半径³ ／ 球の表面積 ＝ 4 × π × 半径²",
      summary: "語呂合わせ「身の上に心配ある参上（体積）」「心配ある事情（表面積）」でも確認できる。体積は半径の3乗、表面積は2乗。",
      steps: [
        { text: "体積は半径を 3 回掛ける（単位は cm³）。", plainMath: "体積 ＝ (4/3) × π × 半径 × 半径 × 半径" },
        { text: "表面積は同じ半径の円 4 枚分（単位は cm²）。", plainMath: "表面積 ＝ 4 × π × 半径 × 半径" }
      ]
    },
    "math-jh-cone-net": {
      title: "円錐の側面積と展開図（おうぎ形）",
      plainFormula: "側面積 ＝ 母線の長さ × 底面の半径 × π ／ 中心角 ＝ 360° × (底面の半径 ÷ 母線)",
      summary: "円錐の側面を開くとおうぎ形になり、その弧の長さは底面の円周とぴったり一致する。",
      steps: [
        { text: "展開したおうぎ形の半径は「母線の長さ」、弧の長さは「底面の円周（2 × 半径 × π）」と等しい。" },
        { text: "おうぎ形の中心角は、底面の円周が母線を半径とする円周の何割かで決まる。", plainMath: "中心角 ＝ 360° × (底面の半径 ÷ 母線の長さ)" },
        { text: "側面積は「母線 × 母線 × π × (底面の半径 ÷ 母線)」で約分でき、「母線 × 底面の半径 × π」になる。", plainMath: "側面積 ＝ 母線 × 底面の半径 × π" }
      ],
      diagramLabels: {
        "l": "母線 l",
        "r": "半径 r",
        "2πr": "弧の長さ = 底面の円周"
      }
    },
    "math-jh-histogram": {
      title: "度数分布表・相対度数と累積相対度数",
      plainFormula: "相対度数 ＝ その階級の度数 ÷ 度数の合計 ／ 累積相対度数 ＝ そこまでの度数の合計 ÷ 度数の合計",
      summary: "全体に対する割合（相対度数）に直すと、人数のちがう2つの集団どうしでも比べやすくなる。全部足すと 1 になる。"
    },
    "math-mean": {
      title: "平均値（データの合計 ÷ 個数）",
      plainFormula: "平均値 ＝（1番目の値 ＋ 2番目の値 ＋ …）÷ 個数",
      summary: "すべての値を足し合わせ、データの個数で割った値。資料全体のならした大きさを表す。",
      conditions: "データの個数は 1 以上の整数。極端に大きい値や小さい値があると引っ張られやすい。",
      steps: [
        { text: "すべてのデータ（1番目の値、2番目の値、…）を合計する。", plainMath: "合計 ＝ 1番目の値 ＋ 2番目の値 ＋ … ＋ 最後の値" },
        { text: "求めた合計をデータの個数で割る。", plainMath: "平均値 ＝ 合計 ÷ 個数" }
      ],
      example: {
        question: "5回の小テストの点数が 70, 75, 80, 85, 90 点のとき、平均点を求めよう。",
        plainMath: "(70 ＋ 75 ＋ 80 ＋ 85 ＋ 90) ÷ 5 ＝ 400 ÷ 5 ＝ 80",
        answer: "80点"
      }
    },
    "math-median": {
      title: "中央値（小さい順に並べた真ん中の値）",
      plainFormula: "データを小さい順に並べたときの真ん中の値 ／ 偶数個なら真ん中2つの平均",
      summary: "小さい順に並べて真ん中をとる代表値。極端に大きい値や小さい値が混じっても影響を受けにくい。",
      steps: [
        { text: "まずすべてのデータを小さい順に並べ替える。" },
        { text: "奇数個ならちょうど真ん中の 1 つが中央値。", plainMath: "10, 12, [15], 18, 20 → 中央値は 15" },
        { text: "偶数個なら真ん中 2 つの平均をとる。", plainMath: "12, 15, [18, 22], 25, 40 → (18 ＋ 22) ÷ 2 ＝ 20" }
      ]
    },
    "math-jh-empirical-frequency": {
      title: "たくさんの実験から見積もる確率",
      plainFormula: "確率の目安 ＝ 起こった回数 ÷ 実験の回数 ／ 回数を増やすほど一定の値に近づく",
      summary: "画びょうなど計算だけでは出せないことも、何百回も実験して相対度数が近づく値から確率を見積もれる。"
    },

    // ==================== 中2（19項目） ====================
    "math-jh-monomial": {
      title: "多項式の加減と単項式のかけ算・わり算",
      plainFormula: "多項式のたし引き：同じ文字どうし（同類項）をまとめる ／ 単項式の乗除：数どうし・文字どうしで計算し、わり算は分数で約分",
      summary: "x² と x は別ものなのでまとめられない。わり算が混じるときは割る式だけを分母にした1つの分数で処理しよう。"
    },
    "math-jh-algebra-reasons": {
      title: "文字式で数の性質を説明・等式の変形",
      plainFormula: "偶数 ＝ 2n、奇数 ＝ 2n ＋ 1、2けたの数 ＝ 10a ＋ b ／ 等式の変形は「指定の文字 ＝ …」の形に直す",
      summary: "数の性質は「整数 × (整数式)」の形をつくって説明する。等式の変形は移項や分母払いで目標の文字を左辺に集める。"
    },
    "math-simultaneous-equations": {
      title: "連立方程式の解き方（加減法・代入法）",
      plainFormula: "2つの式から文字を1つ消して解く ／ 係数をそろえて足し引きする「加減法」と、式を当てはめる「代入法」",
      summary: "x か y のどちらかを消して一次方程式に直すのが基本。答えが出たら必ず両方の式に代入して確かめよう。",
      example: {
        question: "連立方程式 2x ＋ 3y ＝ 13、x − y ＝ −1 を解こう。",
        plainMath: "y ＝ x ＋ 1 を代入 → 2x ＋ 3(x ＋ 1) ＝ 13 → 5x ＝ 10 → x ＝ 2, y ＝ 3",
        answer: "x ＝ 2, y ＝ 3"
      }
    },
    "math-jh-simultaneous-context": {
      title: "連立方程式の文章題",
      plainFormula: "知りたい2つの量を x, y と置く ／ 問題文から「2つの等しい関係」を見つけて式にする",
      summary: "「個数の合計」と「代金の合計」のように2本の式をつくる。出た答えが問題の意味に合うか最後に確かめよう。"
    },
    "math-line": {
      title: "一次関数の式（傾きと切片）",
      plainFormula: "y ＝ 傾き × x ＋ 切片 ／ 傾き（変化の割合）＝ yの増加量 ÷ xの増加量",
      summary: "x が 1 増えるごとに y が「傾き」だけ増え、y 軸とは「切片」で交わる直線。平行な直線は傾きが同じ。",
      steps: [
        { text: "2点から「yの増加量 ÷ xの増加量」で傾き a を求める。", plainMath: "傾き a ＝ (y₂ − y₁) ÷ (x₂ − x₁)" },
        { text: "傾き a と 1 点の座標を y ＝ ax ＋ b に代入して切片 b を求める。" }
      ]
    },
    "math-jh-linear-model": {
      title: "一次関数の利用（水槽・料金・移動の予測）",
      plainFormula: "y ＝（1単位あたりの変化量）× x ＋（はじめの量） ／ はじめの量が切片、1ごとの増減が傾き",
      summary: "一定の割合で増減する現象を一次関数で表す。2つのプランを比べるときはグラフの交点に注目しよう。"
    },
    "math-jh-line-system": {
      title: "ax ＋ by ＝ c のグラフと2直線の交点",
      plainFormula: "ax ＋ by ＝ c を「y ＝ …」に直すと直線が描ける ／ 2直線の交点の座標 ＝ 連立方程式の解",
      summary: "2本の直線が交わる点はどちらの式も満たすため、連立方程式を解くことで正確な交点の座標が求まる。"
    },
    "math-jh-parallel-angles": {
      title: "平行線と角・三角形の内角と外角",
      plainFormula: "平行なら同位角・錯角は等しい（対頂角はいつでも等しい） ／ 三角形の内角の和 ＝ 180°、外角 ＝ となり合わない2つの内角の和",
      summary: "平行線と折れ線が出てきたら、折れ目に平行な補助線を 1 本引くと錯角・同位角に分解して角度が出せる。"
    },
    "math-polygon-angles": {
      title: "多角形の内角の和と外角の和",
      plainFormula: "n角形の内角の和 ＝ 180° × (n − 2) ／ 多角形の外角の和 ＝ 何角形でも 360°",
      summary: "1つの頂点から対角線を引くと (n − 2) 個の三角形に分かれる。正多角形は 1 つの外角（360° ÷ n）から求めると速い。"
    },
    "math-jh-congruence-proof": {
      title: "三角形の合同条件（3つのパターン）",
      plainFormula: "①3組の辺がそれぞれ等しい ／ ②2組の辺とその間の角がそれぞれ等しい ／ ③1組の辺とその両端の角がそれぞれ等しい",
      summary: "この3つのどれか1つを示せば2つの三角形はぴったり重なる（合同 ≡）。対応する頂点の順番をそろえて書こう。"
    },
    "math-jh-isosceles-right": {
      title: "二等辺三角形と直角三角形の合同条件",
      plainFormula: "二等辺三角形は2つの底角が等しい ／ 直角三角形の合同：①斜辺と1つの鋭角 ②斜辺と他の1辺がそれぞれ等しい",
      summary: "二等辺三角形の頂角の二等分線は底辺を垂直に2等分する。直角三角形では斜辺を使った特別な2条件が使える。"
    },
    "math-jh-parallelogram": {
      title: "平行四辺形の性質と5つの成立条件",
      plainFormula: "性質：対辺が等しい・対角が等しい・対角線が中点で交わる ／ 成立条件：この性質と定義、さらに「1組の対辺が平行で等しい」の5つ",
      summary: "証明では与えられた条件から一番示しやすい5条件の1つを狙おう。とくに「1組の対辺が平行で長さが等しい」は頻出。"
    },
    "math-jh-special-quadrilaterals": {
      title: "長方形・ひし形・正方形と対角線",
      plainFormula: "長方形：対角線の長さが等しい ／ ひし形：対角線が垂直に交わる ／ 正方形：両方の性質をもつ",
      summary: "どれも平行四辺形の仲間。ひし形と正方形は対角線が直角に交わるので、面積＝対角線 × 対角線 ÷ 2 で求まる。"
    },
    "math-jh-equal-area": {
      title: "平行線と面積（等積変形）",
      plainFormula: "底辺が同じで、頂点が底辺と平行な直線上にあれば三角形の面積はいつも等しい",
      summary: "平行線の間は高さがどこでも同じ。形を変えても面積が保たれるので、四角形を面積の等しい三角形に直すこともできる。"
    },
    "math-jh-probability-tree": {
      title: "樹形図と表での数え上げ",
      plainFormula: "順番に並べる：樹形図や表で漏れなく数える ／ 同時に2個選ぶ：同じ組のダブり（2通りずつ）を除く",
      summary: "同じ色の玉も番号をつけて区別して数える。2つの試行は表、3つ以上や条件つきは樹形図がミスしにくい。"
    },
    "math-probability": {
      title: "確率の求め方",
      plainFormula: "確率 ＝ 起こってほしい場合の数 ÷ 起こりうるすべての場合の数 ／ 確率は 0 から 1 の間",
      summary: "どの結果も「同様に確からしい」ときに、樹形図や表ですべて数え上げて分数にし、最後に約分しよう。",
      steps: [
        { text: "どの結果も同じ起こりやすさになるよう区別して、全体の場合の数を数える。" },
        { text: "条件に当てはまる場合の数を数える。" },
        { text: "「当てはまる数 ÷ 全体の数」の分数をつくり、約分する。", plainMath: "確率 ＝ 当てはまる場合の数 ÷ すべての場合の数" }
      ]
    },
    "math-jh-probability-complement": {
      title: "起こらない確率と「少なくとも1つ」",
      plainFormula: "起こらない確率 ＝ 1 − 起こる確率 ／ 「少なくとも1つ」は反対の「1つも〜ない」を 1 から引く",
      summary: "直接数えると場合分けが多い「少なくとも1つ〜」は、反対の「すべて〜でない」確率を求めて 1 から引くと一瞬で解ける。"
    },
    "math-quartile-range": {
      title: "四分位数と四分位範囲",
      plainFormula: "範囲 ＝ 最大値 − 最小値 ／ 四分位範囲 ＝ 第3四分位数(Q₃) − 第1四分位数(Q₁)",
      summary: "小さい順に並べたデータを4等分する区切りが Q₁, Q₂(中央値), Q₃。四分位範囲は真ん中50%の散らばりを表す。"
    },
    "math-jh-boxplot-read": {
      title: "箱ひげ図の読み方",
      plainFormula: "5つの値：最小値・Q₁・Q₂(中央値)・Q₃・最大値 ／ データを大きさの順に並べ、順位を約4分の1ずつに区切る",
      summary: "箱の真ん中の線が中央値、箱の長さが四分位範囲。区間が短いほど、そこにデータがぎゅっと集まっている。"
    },

    // ==================== 中3（20項目） ====================
    "math-expansion": {
      title: "多項式の展開と乗法公式",
      plainFormula: "(x ＋ a)(x ＋ b) ＝ x² ＋ (a ＋ b)x ＋ ab ／ (x ± a)² ＝ x² ± 2ax ＋ a² ／ (x ＋ a)(x − a) ＝ x² − a²",
      summary: "かけ算のかっこを外して和の形に直す公式。102 × 98 ＝ (100 ＋ 2)(100 − 2) のような数の工夫計算にも使える。"
    },
    "math-jh-factorization": {
      title: "因数分解の手順と公式",
      plainFormula: "①まず共通因数でくくる：ma ＋ mb ＝ m(a ＋ b) ／ ②掛けて後ろ・足して真ん中になる2数を探す ／ ③2乗の差：x² − a² ＝ (x ＋ a)(x − a)",
      summary: "展開の逆でかっこのかけ算に直す操作。何より先に「全部の項に共通する数や文字」をくくり出すのがコツ。"
    },
    "math-square-root": {
      title: "平方根の意味と √ の大小",
      plainFormula: "2乗して a になる数が a の平方根（±√a） ／ √どうしの大小は √ の中身の大小と一致する",
      summary: "「a の平方根」は ±√a の 2 つ、「√a」はプラスの方だけを表す。整数は 2 乗して √ の中に入れると比べやすい。"
    },
    "math-jh-root-sum": {
      title: "√ のかけ算・わり算・たし引きと有理化",
      plainFormula: "かけ算・わり算は √ の中どうしで計算（√a × √b ＝ √ab） ／ たし引きは √ の中が同じ項どうしをまとめる ／ 分母に √ があれば有理化する",
      summary: "たし算・ひき算は先に a√b の形と分母の有理化をして、√ の中をそろえてから前の数を計算しよう。"
    },
    "math-jh-rational-irrational": {
      title: "有理数・無理数と √ の大きさの見積もり",
      plainFormula: "分数（整数/整数）で表せる数が有理数、表せない数が無理数（√2, πなど） ／ 2乗の数ではさむと √ のおよその大きさがわかる",
      summary: "√9 ＝ 3 のように √ が外れる数は有理数。√10 なら 3² ＜ 10 ＜ 4² より 3 と 4 の間にあるとわかる。"
    },
    "math-jh-significant-digits": {
      title: "近似値・誤差と有効数字",
      plainFormula: "誤差 ＝ 近似値 − 真の値 ／ 有効数字は「(整数が1けたの小数) × 10の累乗」で表す",
      summary: "どこまでのけたが確かかを示す表し方。たとえば有効数字3けたの 3400 は、最後の 0 も残して 3.40 × 10³ と書く。"
    },
    "math-jh-quadratic-solving": {
      title: "二次方程式の解き方（因数分解・平方根）",
      plainFormula: "因数分解：(x − a)(x − b) ＝ 0 → x ＝ a, b ／ 2乗の形：(x ＋ p)² ＝ q → x ＝ −p ± √q",
      summary: "式の形に合わせて一番ラクな方法を選ぶ。文章題では出た答えが問題の条件（正の数など）に合うか確かめよう。"
    },
    "math-quadratic-formula": {
      title: "二次方程式の解の公式",
      plainFormula: "ax² ＋ bx ＋ c ＝ 0 の解は、x ＝ (−b ± √(b² − 4ac)) ÷ (2a) ／ 因数分解できないときの万能公式",
      summary: "右辺を 0 にそろえて係数 a, b, c を当てはめるだけでどんな二次方程式も解ける。最後に約分できるか必ずチェックしよう。"
    },
    "math-quadratic-function": {
      title: "2乗に比例する関数 y ＝ ax²（放物線）",
      plainFormula: "y ＝ a × x²（x が 2倍・3倍になると y は 4倍・9倍） ／ グラフは原点を通る左右対称の放物線",
      summary: "a がプラスなら上に開き、マイナスなら下に開く。a の数字が大きいほどカーブが急でせまく開く。"
    },
    "math-jh-quadratic-model": {
      title: "y ＝ ax² の変化の割合と変域",
      plainFormula: "x が p から q まで増えるときの変化の割合 ＝ a × (p ＋ q) ／ 変域が 0 をまたぐときは必ず 0 が最小値または最大値",
      summary: "変化の割合は a(p ＋ q) で一発計算できる。y の変域は放物線の略図を描いて「0 を通るか」を確認するのが鉄則。"
    },
    "math-jh-other-functions": {
      title: "階段状のグラフと制動距離（いろいろな関数）",
      plainFormula: "料金などの階段状のグラフは、白丸○（含まない）・黒丸●（含む）で読む ／ 制動距離は速さの2乗に比例（速さ2倍で距離4倍）",
      summary: "駐車料金のように区間ごとに一定の関数や、速さの2乗で急激に伸びる制動距離などを表・グラフから読み取る。"
    },
    "math-similarity": {
      title: "図形の相似と相似比",
      plainFormula: "相似（∽）な図形は、対応する辺の長さの比（相似比）がすべて等しい ／ 対応する角の大きさもすべて等しい",
      summary: "形を変えずに拡大・縮小した関係。わかっている対応する辺から相似比を出し、比例式で残りの辺を求めよう。"
    },
    "math-jh-similarity-proof": {
      title: "三角形の相似条件（3つのパターン）",
      plainFormula: "①3組の辺の比がすべて等しい ／ ②2組の辺の比とその間の角が等しい ／ ③2組の角がそれぞれ等しい",
      summary: "証明では「③ 2組の角がそれぞれ等しい」が一番よく使われる。共通な角・対頂角・平行線の角をまず探そう。"
    },
    "math-jh-parallel-similarity": {
      title: "平行線と線分の比・中点連結定理",
      plainFormula: "DE ∥ BC なら、AD : AB ＝ AE : AC ＝ DE : BC ／ 2辺の中点を結ぶ線分 MN は BC と平行で長さはちょうど半分",
      summary: "底辺の比 DE : BC を使うときは、必ず頂点からの全体の比 AD : AB とセットにするのがミスを防ぐコツ。"
    },
    "math-jh-similar-solids": {
      title: "相似な図形の面積比と体積比",
      plainFormula: "相似比が m : n のとき ／ 面積比・表面積比 ＝ m² : n²（2乗） ／ 体積比 ＝ m³ : n³（3乗）",
      summary: "長さの比はそのまま、面積は2乗、体積は3乗になる。まず相似比を簡単な整数にしてから2乗・3乗しよう。"
    },
    "math-inscribed-angle": {
      title: "円周角の定理",
      plainFormula: "円周角 ＝ 中心角 ÷ 2（同じ弧ならどこでも等しい） ／ 直径に対する円周角 ＝ いつも 90°",
      summary: "同じ弧から円周上の点へ伸びる角はすべて等しく、中心角の半分。図に直径を見つけたら 90° の印をつけよう。"
    },
    "math-jh-circle-converse": {
      title: "円周角の定理の逆（4点が同じ円周上）",
      plainFormula: "直線 AB の同じ側で ∠APB ＝ ∠AQB なら、4点 A, B, P, Q は同じ円周上にある",
      summary: "隠れた円を見つけられると、別の弧に対する円周角どうしも等しいことがわかって角度が一気に求められる。"
    },
    "math-pythagoras": {
      title: "三平方の定理（直角三角形の3辺）",
      plainFormula: "直角をはさむ辺² ＋ もう一方の辺² ＝ 斜辺² ／ 逆に a² ＋ b² ＝ c² なら直角三角形",
      summary: "直角三角形では、一番長い斜辺の2乗が残り2辺の2乗の和に等しい。最初にどの辺が斜辺かを必ず確認しよう。",
      steps: [
        { text: "直角の向かいにある一番長い辺（斜辺 c）を確認する。" },
        { text: "斜辺は2乗の和のルート、短い辺は2乗の差のルートで求める。", plainMath: "斜辺 ＝ √(a² ＋ b²) ／ 短い辺 ＝ √(斜辺² − もう一方の辺²)" }
      ]
    },
    "math-jh-pythagorean-applications": {
      title: "三平方の定理の応用（距離・対角線・三角定規）",
      plainFormula: "2点間の距離 ＝ √((横の差)² ＋ (縦の差)²) ／ 直方体の対角線 ＝ √(たて² ＋ よこ² ＋ 高さ²) ／ 三角定規の比：1 : 1 : √2 と 1 : 2 : √3",
      summary: "座標の距離や立体の対角線も、直角三角形を切り出して三平方の定理を当てはめればすっきりと求められる。"
    },
    "math-jh-sampling": {
      title: "標本調査で全体の個数を推定する",
      plainFormula: "全体の推定数 x : 全体の数 N ＝ 標本で当てはまった数 r : 標本の数 n ／ x ＝ N × (r ÷ n)",
      summary: "偏りなく選んだ一部（標本）での割合が全体でもほぼ同じとみなして、比例式から全体の個数を推定する。"
    }
  };

  function isMiddleMath(entry) {
    return Boolean(entry && entry.subject === "math" && entry.level === "middle");
  }

  function applyLabelsToDiagram(diagram, labels) {
    if (!diagram || !labels || !Array.isArray(diagram.shapes)) return diagram;
    return {
      caption: diagram.caption,
      shapes: diagram.shapes.map((s) => {
        if (s[0] === "text" && Object.prototype.hasOwnProperty.call(labels, s[3])) {
          const copy = s.slice();
          copy[3] = labels[s[3]];
          return copy;
        }
        return s;
      })
    };
  }

  function present(entry, enabled) {
    if (!enabled || !isMiddleMath(entry)) {
      return {
        isPlain: false,
        title: entry.title,
        formula: entry.formula,
        plainFormula: null,
        summary: entry.summary,
        conditions: entry.conditions,
        steps: entry.steps,
        example: entry.example,
        diagramLabels: null
      };
    }

    const ov = overrides[entry.id];
    if (!ov) {
      return {
        isPlain: true,
        title: entry.title,
        formula: entry.formula,
        plainFormula: null,
        summary: entry.summary,
        conditions: entry.conditions,
        steps: entry.steps,
        example: entry.example,
        diagramLabels: null
      };
    }

    return {
      isPlain: true,
      title: ov.title || entry.title,
      formula: entry.formula,
      plainFormula: ov.plainFormula || null,
      summary: ov.summary || entry.summary,
      conditions: ov.conditions || entry.conditions,
      steps: ov.steps || entry.steps,
      example: ov.example || entry.example,
      diagramLabels: ov.diagramLabels || null
    };
  }

  globalThis.PlainMath = {
    overrides,
    isMiddleMath,
    present,
    applyLabelsToDiagram
  };
}

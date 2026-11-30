"use strict";
{
  const tex = String.raw;
  (globalThis.FormulaData ??= []).push(
    // ==================== 集合・場合の数（11件） ====================
    {
      id: "math-a-multiples-in-range",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "場合の数・確率",
      title: "倍数の個数と補集合の個数",
      formula: tex`n(A) = \left\lfloor \frac{N}{m} \right\rfloor,\qquad n(\overline{A}) = n(U) - n(A)`,
      summary: "1からNまでの自然数に含まれるmの倍数の個数はN÷mの商で求まり、区間の差や全体集合からの引き算で範囲内・否定条件の個数を数える。",
      conditions: "Uは有限の全体集合、A⊂U。N, mは正の整数で、⌊x⌋はxを超えない最大の整数（ガウス記号・商の整数部分）を表す。",
      steps: [
        {
          text: "1からNまでの自然数にあるmの倍数は m×1, m×2, …, m×q であり、mq ≦ N < m(q+1) を満たす商 q がそのまま個数になる。",
          math: tex`m \cdot 1,\ m \cdot 2,\ \dots,\ m \cdot q \leqq N \implies q = \left\lfloor \frac{N}{m} \right\rfloor`
        },
        {
          text: "a以上b以下の範囲にある倍数の個数は、1からbまでの個数から1からa−1までの個数を引いて求める（aを引かない点に注意）。",
          math: tex`n(\{k \mid a \leqq k \leqq b,\ m \mid k\}) = \left\lfloor \frac{b}{m} \right\rfloor - \left\lfloor \frac{a-1}{m} \right\rfloor`
        },
        {
          text: "全体集合UはAと補集合Āに重複なく分割されるので、n(U) = n(A) + n(Ā) から補集合の個数が得られる。",
          math: tex`n(\overline{A}) = n(U) - n(A)`
        }
      ],
      example: {
        question: "(1) 1から100までの自然数のうち3の倍数でない数の個数、(2) 20から100までの自然数のうち7の倍数の個数をそれぞれ求めよ。",
        math: tex`\begin{aligned}
(1)\ & n(A) = \left\lfloor \frac{100}{3} \right\rfloor = 33 \implies n(\overline{A}) = 100 - 33 = 67 \\
(2)\ & \left\lfloor \frac{100}{7} \right\rfloor - \left\lfloor \frac{19}{7} \right\rfloor = 14 - 2 = 12
\end{aligned}`,
        answer: "(1) 67個　(2) 12個"
      },
      keywords: "倍数の個数 補集合 集合の要素の個数 商 範囲 全体集合 ガウス記号"
    },
    {
      id: "math-event-inclusion-exclusion",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "場合の数・確率",
      title: "和集合の要素の個数と確率の加法定理",
      formula: tex`n(A \cup B) = n(A) + n(B) - n(A \cap B),\qquad P(A \cup B) = P(A) + P(B) - P(A \cap B)`,
      summary: "「AまたはB」の要素の個数や確率は、それぞれの和から重複部分「AかつB」を1回引いて求める。互いに排反なら単純な和になる。",
      conditions: "A, Bは有限集合（または事象）。A∩B = ∅（互いに排反）のときは n(A∪B) = n(A) + n(B)、P(A∪B) = P(A) + P(B)。",
      steps: [
        {
          text: "ベン図でAとBの要素を足し合わせると、共通部分A∩Bの要素が2回数えられる。",
          math: tex`n(A) + n(B) = n(A \cup B) + n(A \cap B)`
        },
        {
          text: "重複して数えた n(A∩B) を1回分差し引くと和集合の要素の個数が得られる。",
          math: tex`n(A \cup B) = n(A) + n(B) - n(A \cap B)`
        },
        {
          text: "両辺を全事象の根元事象の個数 n(U)（> 0）で割ると、確率の一般加法定理になる。",
          math: tex`P(A \cup B) = \frac{n(A \cup B)}{n(U)} = P(A) + P(B) - P(A \cap B)`
        }
      ],
      example: {
        question: "1から100までの自然数から1つ選ぶとき、4の倍数または6の倍数である数の個数とその確率を求めよ。",
        math: tex`\begin{aligned}
& n(A) = \left\lfloor \frac{100}{4} \right\rfloor = 25,\quad n(B) = \left\lfloor \frac{100}{6} \right\rfloor = 16,\quad n(A \cap B) = \left\lfloor \frac{100}{12} \right\rfloor = 8 \\
& n(A \cup B) = 25 + 16 - 8 = 33,\qquad P(A \cup B) = \frac{33}{100}
\end{aligned}`,
        answer: "個数は33個、確率は 33/100"
      },
      keywords: "和集合 共通部分 包除原理 確率の加法定理 排反事象 または かつ ベン図"
    },
    {
      id: "math-a-three-set-overlaps",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "場合の数・確率",
      title: "3つの集合の和集合の要素の個数（包除原理）",
      formula: tex`n(A \cup B \cup C) = n(A) + n(B) + n(C) - n(A \cap B) - n(B \cap C) - n(C \cap A) + n(A \cap B \cap C)`,
      summary: "3つの集合の和集合の要素数は、1つずつの和から2つの共通部分をすべて引き、引きすぎた3つの共通部分を足し戻して求める。",
      conditions: "A, B, Cは有限集合。確率でも同様に P(A∪B∪C) の公式が成り立つ。",
      steps: [
        {
          text: "A∪Bを1つの集合とみなして2集合の公式を適用する。",
          math: tex`n((A \cup B) \cup C) = n(A \cup B) + n(C) - n((A \cup B) \cap C)`
        },
        {
          text: "分配法則 (A∪B)∩C = (A∩C)∪(B∩C) を使い、さらに2集合の公式で展開する。",
          math: tex`n((A \cap C) \cup (B \cap C)) = n(A \cap C) + n(B \cap C) - n(A \cap B \cap C)`
        },
        {
          text: "n(A∪B) = n(A)+n(B)−n(A∩B) と合わせて整理すると、3集合の包除原理が導かれる。",
          math: tex`n(A \cup B \cup C) = n(A) + n(B) + n(C) - n(A \cap B) - n(B \cap C) - n(C \cap A) + n(A \cap B \cap C)`
        }
      ],
      example: {
        question: "1から120までの自然数のうち、2, 3, 5の少なくともいずれかで割り切れる数の個数を求めよ。",
        math: tex`\begin{aligned}
& n(A)=60,\ n(B)=40,\ n(C)=24 \\
& n(A \cap B)=20,\ n(B \cap C)=8,\ n(C \cap A)=12,\ n(A \cap B \cap C)=4 \\
& n(A \cup B \cup C) = 60 + 40 + 24 - (20 + 8 + 12) + 4 = 88
\end{aligned}`,
        answer: "88個"
      },
      keywords: "3集合 包除原理 和集合 共通部分 ベン図 少なくとも 重複"
    },
    {
      id: "math-a-sum-product",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "場合の数・確率",
      title: "和の法則と積の法則",
      formula: tex`\text{和の法則：} m + n \text{ 通り},\qquad \text{積の法則：} m \times n \text{ 通り}`,
      summary: "同時に起こらない場合分けの総数は足し算（和の法則）、段階的に連続して選ぶ総数は掛け算（積の法則）で数える。",
      conditions: "和の法則は事柄AとBが同時に起こらないこと、積の法則はAのどの結果に対してもBの起こり方が一律にn通りあることが必要。",
      steps: [
        {
          text: "事柄A（m通り）と事柄B（n通り）が互いに重複しないとき、AまたはBが起こる場合は2つの集合の直和として足し合わせる。",
          math: tex`A \cap B = \varnothing \implies n(A \cup B) = m + n`
        },
        {
          text: "事柄Aの起こり方m通りのそれぞれに対して事柄Bがn通りずつ枝分かれするとき、樹形図の葉の総数は積になる。",
          math: tex`n(A \times B) = m \times n`
        },
        {
          text: "前の選択によって次の選択肢の数が変わる場合は、同じ条件になるように場合分けしてから積の法則と和の法則を組み合わせる。"
        }
      ],
      example: {
        question: "大小2個のさいころを投げるとき、(1) 目の和が5または9になる場合の数、(2) 大が偶数で小が3の倍数になる場合の数を求めよ。",
        math: tex`\begin{aligned}
(1)\ & \text{和が5：}(1,4),(2,3),(3,2),(4,1)\text{ の4通り} \\
     & \text{和が9：}(3,6),(4,5),(5,4),(6,3)\text{ の4通り} \implies 4 + 4 = 8\text{通り} \\
(2)\ & \text{大}\{2,4,6\}\text{ の3通り} \times \text{小}\{3,6\}\text{ の2通り} = 3 \times 2 = 6\text{通り}
\end{aligned}`,
        answer: "(1) 8通り　(2) 6通り"
      },
      keywords: "和の法則 積の法則 樹形図 場合の数 場合分け さいころ"
    },
    {
      id: "math-counting",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "場合の数・確率",
      title: "順列と組合せ（nPr・nCr）",
      formula: tex`{}_n\mathrm{P}_r = \frac{n!}{(n-r)!},\qquad {}_n\mathrm{C}_r = \frac{{}_n\mathrm{P}_r}{r!} = \frac{n!}{r!(n-r)!}`,
      summary: "異なるn個からr個を取って順序をつけて並べる総数が順列 nPr、順序を区別せず組として選ぶ総数が組合せ nCr である。",
      conditions: "n, rは 0 ≦ r ≦ n を満たす整数。規約として 0! = 1、nP0 = 1、nC0 = nCn = 1、nCr = nC(n−r) が成り立つ。",
      steps: [
        {
          text: "1番目はn通り、2番目はn−1通り、…、r番目はn−r+1通りなので、積の法則より順列の総数が求まる。",
          math: tex`{}_n\mathrm{P}_r = n(n-1)(n-2)\cdots(n-r+1) = \frac{n!}{(n-r)!}`
        },
        {
          text: "同じr個を選んだ1つの組合せに対し、並べ方は r! 通りある。したがって順列の総数を r! で割ると組合せの総数になる。",
          math: tex`{}_n\mathrm{C}_r \times r! = {}_n\mathrm{P}_r \implies {}_n\mathrm{C}_r = \frac{{}_n\mathrm{P}_r}{r!} = \frac{n!}{r!(n-r)!}`
        },
        {
          text: "r個を選ぶことは残す n−r 個を選ぶことと1対1に対応するため、対称性 nCr = nC(n−r) が計算の短縮に役立つ。",
          math: tex`{}_n\mathrm{C}_r = {}_n\mathrm{C}_{n-r}`
        }
      ],
      example: {
        question: "7人の生徒から、(1) 委員長・副委員長・書記を1人ずつ選ぶ方法、(2) 3人の掃除当番を選ぶ方法はそれぞれ何通りあるか。",
        math: tex`\begin{aligned}
(1)\ & {}_7\mathrm{P}_3 = 7 \times 6 \times 5 = 210 \\
(2)\ & {}_7\mathrm{C}_3 = \frac{7 \times 6 \times 5}{3 \times 2 \times 1} = 35
\end{aligned}`,
        answer: "(1) 210通り　(2) 35通り"
      },
      keywords: "順列 組合せ nPr nCr 階乗 並べ方 選び方 順序"
    },
    {
      id: "math-circular-permutation",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "場合の数・確率",
      title: "円順列とじゅず順列",
      formula: tex`\text{円順列：} (n-1)!,\qquad \text{じゅず順列：} \frac{(n-1)!}{2}\quad (n \geqq 3)`,
      summary: "回転して一致する並べ方を同一視するのが円順列、さらに裏返して一致する並べ方も同一視するのがじゅず順列である。",
      conditions: "異なるn個のものを円形に並べる場合。円順列は n ≧ 1、じゅず順列の 1/2 は裏返しで別の円順列になる n ≧ 3 で成り立つ。",
      steps: [
        {
          text: "異なるn個を1列に並べる方法は n! 通りあるが、円形にすると1つの円順列につき回転によるn通りの1列の並べ方が対応する。",
          math: tex`\frac{n!}{n} = (n-1)!`
        },
        {
          text: "別の考え方として、特定の1個を基準位置に固定し、残り n−1 個を1列に並べても同じ (n−1)! 通りが得られる。"
        },
        {
          text: "n ≧ 3 の異なるn個では、円順列を裏返すと時計回りと反時計回りが入れ替わり元の円順列と一致しないため、2で割ってじゅず順列を得る。",
          math: tex`\frac{(n-1)!}{2}`
        }
      ],
      example: {
        question: "異なる6色の玉を円形に並べるとき、(1) テーブルの上に並べる円順列の総数、(2) 糸を通して腕輪にするじゅず順列の総数を求めよ。",
        math: tex`\begin{aligned}
(1)\ & (6-1)! = 5! = 120 \\
(2)\ & \frac{(6-1)!}{2} = \frac{120}{2} = 60
\end{aligned}`,
        answer: "(1) 120通り　(2) 60通り"
      },
      keywords: "円順列 じゅず順列 数珠順列 回転 裏返し 固定"
    },
    {
      id: "math-a-repeated-choices",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "場合の数・確率",
      title: "重複順列",
      formula: tex`{}_n\Pi_r = n^r`,
      summary: "異なるn種類のものから同じものを何度選んでもよい条件でr個を取り出し、1列に並べる総数はnのr乗になる。",
      conditions: "n, rは正の整数（r > n であってもよい）。r個の区別ある場所（または人）にそれぞれ独立にn通りを割り当てる場面に使う。",
      steps: [
        {
          text: "並べるr個の位置（1番目からr番目）を用意し、各位置にn種類のどれを置いてもよいと考える。"
        },
        {
          text: "重複を許すため、前の位置で何を選んでも次の位置の選択肢は常にn通りのまま変わらない。",
          math: tex`\underbrace{n \times n \times \cdots \times n}_{r\text{個}} = n^r`
        },
        {
          text: "「n個の部屋にr人を入れる」「n色の旗でr回の信号を作る」など、どちらが底nでどちらが指数rかを「選択する側＝指数r」と意識すると誤りにくい。"
        }
      ],
      example: {
        question: "1, 2, 3, 4の4種類の数字から重複を許して3桁の整数を作るとき、(1) 全部で何個できるか、(2) そのうち偶数は何個か求めよ。",
        math: tex`\begin{aligned}
(1)\ & 4^3 = 64 \\
(2)\ & 4 \times 4 \times 2 = 32
\end{aligned}`,
        answer: "(1) 64個　(2) 32個"
      },
      keywords: "重複順列 累乗 部屋割り 整数を作る 積の法則 何度使ってもよい"
    },
    {
      id: "math-a-multiset-permutations",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "場合の数・確率",
      title: "同じものを含む順列",
      formula: tex`\frac{n!}{p!\,q!\,r!\cdots}\quad (p + q + r + \cdots = n)`,
      summary: "合計n個の中に区別できない同じものがそれぞれp個, q個, r個, …あるとき、1列の並べ方は全体n!をそれぞれの階乗の積で割る。",
      conditions: "p, q, r, …は非負整数で総和がn。特定の文字の順序が指定された順列も、それらを同じ文字とみなすことで同じ式で計算できる。",
      steps: [
        {
          text: "求める順列の総数を x とし、同じp個、q個、r個…に仮に番号をつけてすべて区別できるようにする。"
        },
        {
          text: "1つの並べ方につき、区別をつけた場合の並べ替えは p! × q! × r! × … 通りあるから、総数は n! と等しい。",
          math: tex`x \times p!\,q!\,r!\cdots = n!`
        },
        {
          text: "両辺を p! q! r! … で割ると公式が得られる。組合せを用いて位置を選ぶ積 nCp · (n−p)Cq · … としても一致する。",
          math: tex`x = \frac{n!}{p!\,q!\,r!\cdots}`
        }
      ],
      example: {
        question: "Aが3枚、Bが2枚、Cが1枚の計6枚のカードを横一列に並べる方法は何通りあるか。",
        math: tex`\frac{6!}{3!\,2!\,1!} = \frac{720}{6 \times 2 \times 1} = 60`,
        answer: "60通り"
      },
      keywords: "同じものを含む順列 重複要素 階乗 並べ方 順序指定"
    },
    {
      id: "math-a-equal-size-groups",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "場合の数・確率",
      title: "組分けの総数（区別あり・区別なし）",
      formula: tex`\text{区別なし（}k\text{組各}m\text{人）：} \frac{1}{k!}\cdot\frac{(km)!}{(m!)^k}`,
      summary: "異なるものをいくつかの組に分けるとき、組に名前や区別がなければ、同じ人数の組どうしの入れ替え（k!通り）で割って重複を除く。",
      conditions: "k, mは正の整数。人数が異なる組どうしは人数で自然に区別されるため、等しい人数の組の個数の階乗だけで割る。",
      steps: [
        {
          text: "まず組にA, B, C…と名前をつけて区別した状態で、順番に組合せを掛けて割り当てる。",
          math: tex`{}_{km}\mathrm{C}_m \times {}_{(k-1)m}\mathrm{C}_m \times \cdots \times {}_m\mathrm{C}_m = \frac{(km)!}{(m!)^k}`
        },
        {
          text: "組の名前を取り払うと、同じ人数m人のk組の並べ替え k! 通りがすべて同じ分け方になる。"
        },
        {
          text: "したがって区別ありの総数を k! で割ることで、区別のない組分けの総数が得られる。",
          math: tex`\frac{1}{k!}\cdot\frac{(km)!}{(m!)^k}`
        }
      ],
      example: {
        question: "6人の生徒を2人ずつ3組に分けるとき、(1) A組・B組・C組と区別する場合、(2) 組の区別がない場合の方法の数をそれぞれ求めよ。",
        math: tex`\begin{aligned}
(1)\ & {}_6\mathrm{C}_2 \times {}_4\mathrm{C}_2 \times {}_2\mathrm{C}_2 = 15 \times 6 \times 1 = 90 \\
(2)\ & \frac{90}{3!} = \frac{90}{6} = 15
\end{aligned}`,
        answer: "(1) 90通り　(2) 15通り"
      },
      keywords: "組分け 同じ人数 区別なし 区別あり 組合せ 割る 階乗"
    },
    {
      id: "math-a-lattice-path-count",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "場合の数・確率",
      title: "最短経路の数（格子路）",
      formula: tex`\frac{(p+q)!}{p!\,q!} = {}_{p+q}\mathrm{C}_p = {}_{p+q}\mathrm{C}_q`,
      summary: "碁盤の目の道路を右へp区画・上へq区画進む最短経路の総数は、p個の「右」とq個の「上」を並べる同じものを含む順列と一致する。",
      conditions: "p, qは非負整数で、途中に通行止めがない長方形格子の場合。通過点指定は積の法則、通行止めは全体から引くか各交差点の和で求める。",
      steps: [
        {
          text: "最短経路では左や下へ戻れないため、必ず右（→）をちょうどp回、上（↑）をちょうどq回、合計 p+q 回移動する。"
        },
        {
          text: "どの順序で→と↑を選ぶかが経路と1対1に対応するので、同じものを含む順列（または p+q 回から→のp回を選ぶ組合せ）になる。",
          math: tex`\frac{(p+q)!}{p!\,q!} = {}_{p+q}\mathrm{C}_p`
        },
        {
          text: "特定の点Pを通る経路は「A→Pの経路数 × P→Bの経路数」として積の法則で求める。"
        }
      ],
      example: {
        question: "碁盤の目の道路で、地点Aから右へ4区画・上へ3区画進んだ地点Bへ行く最短経路のうち、Aから右へ2・上へ1の地点Pを通る経路は何通りあるか。",
        math: tex`\begin{aligned}
\text{A}\to\text{P：} & {}_3\mathrm{C}_1 = 3\text{通り},\qquad \text{P}\to\text{B：} {}_4\mathrm{C}_2 = 6\text{通り} \\
\text{合計：} & 3 \times 6 = 18\text{通り}
\end{aligned}`,
        answer: "18通り"
      },
      keywords: "最短経路 経路の数 格子 碁盤の目 同じものを含む順列 通過点"
    },
    {
      id: "math-stars-bars",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "場合の数・確率",
      title: "重複組合せ（仕切り棒の方法・nHr）",
      formula: tex`{}_n\mathrm{H}_r = {}_{n+r-1}\mathrm{C}_r = {}_{n+r-1}\mathrm{C}_{n-1}`,
      summary: "異なるn種類から重複を許して合計r個選ぶ総数（非負整数解 x₁+…+xₙ=r の組数）は、r個の○とn−1本の仕切り｜の並べ方として求める。",
      conditions: "nは正の整数、rは非負整数（0個選ぶ種類があってもよい）。すべての種類を1個以上選ぶ条件では先に1個ずつ配り nH(r−n) とする。",
      steps: [
        {
          text: "r個の区別しない玉「○」をn種類に分けるために、n−1本の仕切り棒「｜」を間に並べるモデルを考える。",
          math: tex`\underbrace{\circ\circ\mid\circ\mid\mid\circ\circ\circ}_{r\text{個の}\circ\text{と}(n-1)\text{本の}\mid}`
        },
        {
          text: "左から1番目〜n番目の区画にある○の個数が、それぞれの種類を選ぶ個数 x₁, x₂, …, xₙ（各 ≧ 0、和が r）と1対1に対応する。"
        },
        {
          text: "合計 (n+r−1) 個の位置から○のr個（または仕切りの n−1 個）の場所を選べばよいので組合せに帰着する。",
          math: tex`{}_n\mathrm{H}_r = \frac{(n+r-1)!}{r!\,(n-1)!} = {}_{n+r-1}\mathrm{C}_r`
        }
      ],
      example: {
        question: "りんご・みかん・バナナの3種類から重複を許して合計7個選ぶとき、(1) 選ばない種類があってもよい場合、(2) 3種類すべて少なくとも1個選ぶ場合は何通りか。",
        math: tex`\begin{aligned}
(1)\ & {}_3\mathrm{H}_7 = {}_{3+7-1}\mathrm{C}_7 = {}_9\mathrm{C}_2 = 36 \\
(2)\ & {}_3\mathrm{H}_{7-3} = {}_3\mathrm{H}_4 = {}_{3+4-1}\mathrm{C}_4 = {}_6\mathrm{C}_2 = 15
\end{aligned}`,
        answer: "(1) 36通り　(2) 15通り"
      },
      keywords: "重複組合せ 仕切り棒 nHr 非負整数解 整数解の個数 同じものを選ぶ"
    },

    // ==================== 確率（9件） ====================
    {
      id: "math-a-sample-space",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "場合の数・確率",
      title: "試行・標本空間と事象の確率",
      formula: tex`P(A) = \frac{n(A)}{n(U)},\qquad 0 \leqq P(A) \leqq 1`,
      summary: "すべての根元事象が「同様に確からしい」標本空間Uにおいて、事象Aの確率はAの要素数とUの要素数の比で定義される。",
      conditions: "全事象Uは有限個で、どの根元事象も同じ確からしさで起こること。同じ色の玉や同じ硬貨でも、確率計算ではすべて区別して数える。",
      steps: [
        {
          text: "同じ条件で繰り返せて結果が偶然に決まる実験や観察を「試行」、起こり得るすべての結果の集合Uを「標本空間（全事象）」という。"
        },
        {
          text: "各根元事象が同様に確からしくなるように、同色の玉や複数枚の硬貨も番号をつけて区別し、n(U) と n(A) を同じ数え方で求める。",
          math: tex`P(A) = \frac{n(A)}{n(U)}`
        },
        {
          text: "空事象∅に対し P(∅) = 0、全事象Uに対し P(U) = 1、任意の事象Aに対し 0 ≦ P(A) ≦ 1 が成り立つ。",
          math: tex`P(\varnothing) = 0,\quad P(U) = 1,\quad 0 \leqq P(A) \leqq 1`
        }
      ],
      example: {
        question: "赤玉3個、白玉4個が入った袋から同時に2個の玉を取り出すとき、2個とも赤玉である確率を求めよ。",
        math: tex`n(U) = {}_7\mathrm{C}_2 = 21,\quad n(A) = {}_3\mathrm{C}_2 = 3 \implies P(A) = \frac{3}{21} = \frac{1}{7}`,
        answer: "1/7"
      },
      keywords: "確率 試行 標本空間 全事象 根元事象 同様に確からしい 区別"
    },
    {
      id: "math-at-least-one",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "場合の数・確率",
      title: "余事象の確率（「少なくとも1つ」）",
      formula: tex`P(\overline{A}) = 1 - P(A)`,
      summary: "事象Aが起こらない事象（余事象 Ā）の確率は 1 − P(A) で求まる。「少なくとも1回」「〜でない」は余事象から引くのが定石である。",
      conditions: "AとĀは互いに排反であり、和事象は全事象U（A∪Ā = U, A∩Ā = ∅）である。",
      steps: [
        {
          text: "Aと余事象Āは同時に起こらず、合わせると全事象Uになるため、確率の加法定理が成り立つ。",
          math: tex`P(A) + P(\overline{A}) = P(A \cup \overline{A}) = P(U) = 1`
        },
        {
          text: "移項して余事象の公式を得る。直接数えると場合分けが多い「少なくとも1つ」は、否定の「1つも〜ない」を求めて1から引く。",
          math: tex`P(A) = 1 - P(\overline{A})`
        }
      ],
      example: {
        question: "1個のさいころを3回投げるとき、少なくとも1回は6の目が出る確率を求めよ。",
        math: tex`\begin{aligned}
P(\overline{A}) &= \left(\frac{5}{6}\right)^3 = \frac{125}{216} \\
P(A) &= 1 - \frac{125}{216} = \frac{91}{216}
\end{aligned}`,
        answer: "91/216"
      },
      keywords: "余事象 少なくとも 確率 補集合 1から引く 否定"
    },
    {
      id: "math-independent-events",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "場合の数・確率",
      title: "独立な試行の確率と事象の独立",
      formula: tex`P(A \cap B) = P(A)\,P(B)`,
      summary: "2つの試行が互いに結果に影響を及ぼさない（独立である）とき、事象Aと事象Bがともに起こる確率はそれぞれの確率の積になる。",
      conditions: "試行T₁とT₂が独立（または事象A, Bが P(A∩B) = P(A)P(B) を満たす独立事象）。排反事象（P(A∩B)=0）と混同しないこと。",
      steps: [
        {
          text: "独立な試行T₁（全結果 m 通り中 A が a 通り）とT₂（全結果 n 通り中 B が b 通り）を合わせて行うと、積の法則より全結果は mn 通り、AかつBは ab 通りになる。"
        },
        {
          text: "したがってAとBがともに起こる確率は、それぞれの確率の積に分解される。",
          math: tex`P(A \cap B) = \frac{ab}{mn} = \frac{a}{m}\cdot\frac{b}{n} = P(A)\,P(B)`
        },
        {
          text: "条件付き確率の観点では P_A(B) = P(B)（Aが起こったと知ってもBの確率が変わらないこと）が事象の独立の意味である。"
        }
      ],
      example: {
        question: "1個のさいころと1枚の硬貨を同時に投げるとき、さいころが3以上の目かつ硬貨が表になる確率を求めよ。",
        math: tex`P(A) = \frac{4}{6} = \frac{2}{3},\quad P(B) = \frac{1}{2} \implies P(A \cap B) = \frac{2}{3} \times \frac{1}{2} = \frac{1}{3}`,
        answer: "1/3"
      },
      keywords: "独立な試行 事象の独立 積の法則 同時に起こる 排反との違い"
    },
    {
      id: "math-a-repeat-probability",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "場合の数・確率",
      title: "反復試行の確率",
      formula: tex`P_r = {}_n\mathrm{C}_r\, p^r (1-p)^{n-r}`,
      summary: "1回で確率pで起こる事象を同じ条件で独立にn回繰り返すとき、ちょうどr回起こる確率は「どのr回か」の組合せと確率の積で求まる。",
      conditions: "nは正の整数、rは 0 ≦ r ≦ n の整数、0 ≦ p ≦ 1。各回の試行は互いに独立で、確率pは毎回一定である。",
      steps: [
        {
          text: "特定の順序で事象Aがr回、余事象Āが n−r 回起こる確率は、試行の独立性よりすべて同じ値になる。",
          math: tex`p^r (1-p)^{n-r}`
        },
        {
          text: "n回のうちどのr回でAが起こるかのパターンは nCr 通りあり、これらは互いに排反である。"
        },
        {
          text: "確率の加法定理により nCr 倍すると、ちょうどr回起こる反復試行の確率公式が得られる。",
          math: tex`P_r = {}_n\mathrm{C}_r\, p^r (1-p)^{n-r}`
        }
      ],
      example: {
        question: "1個のさいころを5回投げるとき、1または2の目がちょうど2回出る確率を求めよ。",
        math: tex`p = \frac{2}{6} = \frac{1}{3} \implies {}_5\mathrm{C}_2 \left(\frac{1}{3}\right)^2 \left(\frac{2}{3}\right)^3 = 10 \times \frac{1}{9} \times \frac{8}{27} = \frac{80}{243}`,
        answer: "80/243"
      },
      keywords: "反復試行 繰り返し ちょうどr回 独立 二項確率 さいころ"
    },
    {
      id: "math-conditional-probability",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "場合の数・確率",
      title: "条件付き確率と確率の乗法定理",
      formula: tex`P_A(B) = \frac{P(A \cap B)}{P(A)},\qquad P(A \cap B) = P(A)\,P_A(B)`,
      summary: "事象Aが起こったという条件のもとで事象Bが起こる確率が条件付き確率 P_A(B) であり、分母を払った形が確率の乗法定理である。",
      conditions: "P(A) > 0。P_A(B) は P(B|A) とも書く。すべての根元事象が同様に確からしいときは n(A∩B)/n(A) でも計算できる。",
      steps: [
        {
          text: "事象Aが起こったと分かった時点で、起こり得る範囲（新しい標本空間）はUからAに狭まり、その中でBも起こる部分は A∩B になる。",
          math: tex`P_A(B) = \frac{n(A \cap B)}{n(A)}`
        },
        {
          text: "分子と分母をそれぞれ全事象の要素数 n(U) で割ると、確率の比で表した定義式が得られる。",
          math: tex`P_A(B) = \frac{n(A \cap B)/n(U)}{n(A)/n(U)} = \frac{P(A \cap B)}{P(A)}`
        },
        {
          text: "両辺に P(A) を掛けると、順次起こる事象の同時確率を求める「確率の乗法定理」となる。",
          math: tex`P(A \cap B) = P(A)\,P_A(B)`
        }
      ],
      example: {
        question: "1から10までの番号札から1枚引くとき、偶数であったことが分かったのもとで、それが3の倍数である条件付き確率を求めよ。",
        math: tex`A = \{2,4,6,8,10\},\quad A \cap B = \{6\} \implies P_A(B) = \frac{P(A \cap B)}{P(A)} = \frac{1/10}{5/10} = \frac{1}{5}`,
        answer: "1/5"
      },
      keywords: "条件付き確率 乗法定理 P_A(B) P(B|A) 同時確率 標本空間の縮小"
    },
    {
      id: "math-a-without-replacement",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "場合の数・確率",
      title: "非復元抽出の確率とくじ引きの公平性",
      formula: tex`P(A_1 \cap A_2) = P(A_1)\,P_{A_1}(A_2),\qquad P(k\text{番目が当たり}) = \frac{r}{n}`,
      summary: "引いたものを戻さない抽出（非復元抽出）では乗法定理で順に確率を掛ける。また、くじ引きで当たる確率は引く順番によらず一定である。",
      conditions: "全体n本のうち当たりがr本（0 ≦ r ≦ n）で、戻さずに1本ずつ引く場合（1 ≦ k ≦ n）。",
      steps: [
        {
          text: "1回目に当たりを引く事象をA₁、2回目に当たりを引く事象をA₂とすると、2回目は残りが n−1 本になるため乗法定理を用いる。",
          math: tex`P(A_1 \cap A_2) = \frac{r}{n} \cdot \frac{r-1}{n-1}`
        },
        {
          text: "2番目が当たる確率は、1番目が「当たり→当たり」と「はずれ→当たり」の排反な2場合の和として計算できる。",
          math: tex`P(A_2) = \frac{r}{n}\cdot\frac{r-1}{n-1} + \frac{n-r}{n}\cdot\frac{r}{n-1} = \frac{r(n-1)}{n(n-1)} = \frac{r}{n}`
        },
        {
          text: "一般にn本すべてを1列に並べる対称性から、どのk番目に当たりが来る確率も一律に r/n となり、くじ引きは順番によらず公平である。"
        }
      ],
      example: {
        question: "当たり3本を含む10本のくじから、A、Bの順に1本ずつ戻さずに引くとき、(1) 2人とも当たる確率、(2) Bが当たる確率を求めよ。",
        math: tex`\begin{aligned}
(1)\ & P(A \cap B) = \frac{3}{10} \times \frac{2}{9} = \frac{1}{15} \\
(2)\ & P(B) = \frac{3}{10}\cdot\frac{2}{9} + \frac{7}{10}\cdot\frac{3}{9} = \frac{6 + 21}{90} = \frac{3}{10}
\end{aligned}`,
        answer: "(1) 1/15　(2) 3/10"
      },
      keywords: "非復元抽出 戻さずに引く くじ引き 公平性 乗法定理 順番"
    },
    {
      id: "math-a-total-probability",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "場合の数・確率",
      title: "全確率の公式（排反な場合分け）",
      formula: tex`P(B) = \sum_{i=1}^{k} P(A_i)\,P_{A_i}(B)`,
      summary: "全事象を互いに排反な原因・状況 A₁, …, Aₖ に分割できるとき、結果Bが起こる確率は各状況での確率の積をすべて足し合わせて求める。",
      conditions: "A₁, A₂, …, Aₖ は互いに排反（i≠j で Aᵢ∩Aⱼ=∅）、A₁∪…∪Aₖ = U、かつ各 P(Aᵢ) > 0。",
      steps: [
        {
          text: "事象Bは、全事象Uの分割 A₁, …, Aₖ によって互いに排反な部分 B∩A₁, B∩A₂, …, B∩Aₖ に分けられる。",
          math: tex`B = (A_1 \cap B) \cup (A_2 \cap B) \cup \cdots \cup (A_k \cap B)`
        },
        {
          text: "互いに排反なので、確率の加法定理によりそれぞれの同時確率の和になる。",
          math: tex`P(B) = \sum_{i=1}^{k} P(A_i \cap B)`
        },
        {
          text: "各項に確率の乗法定理 P(Aᵢ∩B) = P(Aᵢ) P_{Aᵢ}(B) を代入して全確率の公式を得る。",
          math: tex`P(B) = \sum_{i=1}^{k} P(A_i)\,P_{A_i}(B)`
        }
      ],
      example: {
        question: "箱Xに赤2白3、箱Yに赤4白1の玉が入っている。さいころを1回投げ、1か2なら箱X、3以上なら箱Yを選んで玉を1個引くとき、赤玉である確率を求めよ。",
        math: tex`P(R) = P(X)\,P_X(R) + P(Y)\,P_Y(R) = \frac{1}{3}\cdot\frac{2}{5} + \frac{2}{3}\cdot\frac{4}{5} = \frac{2+8}{15} = \frac{2}{3}`,
        answer: "2/3"
      },
      keywords: "全確率の公式 排反な分割 場合分け 確率の木 乗法定理 加法定理"
    },
    {
      id: "math-bayes",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "場合の数・確率",
      title: "原因の確率（ベイズの定理）",
      formula: tex`P_B(A_i) = \frac{P(A_i)\,P_{A_i}(B)}{\sum_{j=1}^{k} P(A_j)\,P_{A_j}(B)}`,
      summary: "結果Bが観測されたという条件のもとで、その原因が Aᵢ であった確率（事後確率）を、事前確率と条件付き確率から逆算する定理。",
      conditions: "A₁, …, Aₖ は互いに排反で和事象がU、P(Aᵢ) > 0 かつ P(B) > 0。検査の陽性適中率や工場別の不良原因の推定などに使われる。",
      advanced: true,
      steps: [
        {
          text: "条件付き確率の定義より、結果Bが起こったもとでの原因 Aᵢ の確率は同時確率を P(B) で割ったものである。",
          math: tex`P_B(A_i) = \frac{P(A_i \cap B)}{P(B)}`
        },
        {
          text: "分子に確率の乗法定理 P(Aᵢ∩B) = P(Aᵢ) P_{Aᵢ}(B) を適用する。"
        },
        {
          text: "分母の P(B) を全確率の公式で展開すると、原因の確率（ベイズの定理）が導かれる。",
          math: tex`P_B(A_i) = \frac{P(A_i)\,P_{A_i}(B)}{\sum_{j=1}^{k} P(A_j)\,P_{A_j}(B)}`
        }
      ],
      example: {
        question: "製品を作る工場A・Bの生産比率は 3:2 で、不良品率はAが2%、Bが5%である。選んだ1個が不良品だったとき、それが工場Aの製品である確率を求めよ。",
        math: tex`\begin{aligned}
P(A \cap D) &= \frac{3}{5}\cdot\frac{2}{100} = \frac{6}{500},\qquad P(B \cap D) = \frac{2}{5}\cdot\frac{5}{100} = \frac{10}{500} \\
P_D(A) &= \frac{6/500}{6/500 + 10/500} = \frac{6}{16} = \frac{3}{8}
\end{aligned}`,
        answer: "3/8"
      },
      keywords: "ベイズの定理 原因の確率 事後確率 事前確率 条件付き確率 全確率 不良品 検査"
    },
    {
      id: "math-a-fair-game",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "場合の数・確率",
      title: "期待値とゲームの公平性",
      formula: tex`E(X) = \sum_{i=1}^{n} x_i p_i = x_1 p_1 + x_2 p_2 + \cdots + x_n p_n`,
      summary: "試行の結果として得られる値とそれぞれの確率の積をすべて足し合わせた平均見込みが期待値であり、参加費との比較で公平性を判断する。",
      conditions: "起こり得る値 x₁, …, xₙ に対する確率 p₁, …, pₙ は pᵢ ≧ 0 かつ p₁ + … + pₙ = 1 を満たす。受取金額の期待値＝参加費のとき公平という。",
      steps: [
        {
          text: "起こり得るすべての結果について、得られる数値（賞金や得点など）xᵢ とその確率 pᵢ を一覧表に整理し、確率の和が1であることを検算する。",
          math: tex`p_1 + p_2 + \cdots + p_n = 1`
        },
        {
          text: "各「値 × 確率」を合計して1回あたりの期待値 E(X) を求める。",
          math: tex`E(X) = x_1 p_1 + x_2 p_2 + \cdots + x_n p_n`
        },
        {
          text: "ゲームの参加費 c と比較し、E(X) > c なら得、E(X) = c なら公平、E(X) < c なら損と判断する。"
        }
      ],
      example: {
        question: "1個のさいころを投げ、6が出たら600円、4か5が出たら300円、1〜3が出たら0円もらえるゲームがある。期待値を求め、参加費250円は有利か不利か答えよ。",
        math: tex`E = 600 \times \frac{1}{6} + 300 \times \frac{2}{6} + 0 \times \frac{3}{6} = 100 + 100 + 0 = 200\text{（円）}`,
        answer: "期待値は200円。参加費250円より小さいので不利（1回あたり平均50円の損）"
      },
      keywords: "期待値 ゲーム 公平性 意思決定 参加費 平均 賞金"
    },

    // ==================== 図形の性質（20件） ====================
    {
      id: "math-a-parallel-ratios",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "図形の性質",
      title: "平行線と線分の比・内分点と外分点",
      formula: tex`DE \parallel BC \iff AD : DB = AE : EC,\qquad AP : PB = m : n`,
      summary: "三角形の1辺に平行な直線は他の2辺を等しい比に分ける。また線分ABを m:n に内分・外分する点の位置を比の計算で決定する。",
      conditions: "m > 0, n > 0。外分点は m ≠ n のときに存在し、m > n ならBの延長上、m < n ならAの延長上にある。",
      steps: [
        {
          text: "△ABCで DE ∥ BC のとき △ADE ∽ △ABC より AD:AB = AE:AC = DE:BC となり、差を取って AD:DB = AE:EC が得られる。",
          math: tex`AD : AB = AE : AC \implies AD : DB = AE : EC`
        },
        {
          text: "線分AB（長さ L）を m:n に内分する点Pは線分AB上にあり、AP + PB = L なので比の和 m+n で比例配分する。",
          math: tex`AP = \frac{m}{m+n}AB,\qquad PB = \frac{n}{m+n}AB`
        },
        {
          text: "線分ABを m:n（m > n）に外分する点QはBの延長上にあり、AQ − BQ = AB より AB:BQ = (m−n):n となる。",
          math: tex`AQ = \frac{m}{m-n}AB,\qquad BQ = \frac{n}{m-n}AB\quad (m > n)`
        }
      ],
      example: {
        question: "長さ12の線分ABについて、(1) 2:1に内分する点PのAPの長さ、(2) 3:1に外分する点QのAQの長さを求めよ。",
        math: tex`\begin{aligned}
(1)\ & AP = 12 \times \frac{2}{2+1} = 8 \\
(2)\ & AB : BQ = (3-1) : 1 = 2 : 1 \implies BQ = 6,\quad AQ = 12 + 6 = 18
\end{aligned}`,
        answer: "(1) AP = 8　(2) AQ = 18"
      },
      keywords: "平行線と線分の比 内分点 外分点 内分 外分 相似 三角形の辺の比"
    },
    {
      id: "math-angle-bisector",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "図形の性質",
      title: "三角形の内角・外角の二等分線と辺の比",
      formula: tex`\text{内角：} BD : DC = AB : AC,\qquad \text{外角}(AB \neq AC)\text{：} BE : EC = AB : AC`,
      summary: "三角形の内角の二等分線は対辺を両隣の辺の比に内分し、外角の二等分線は対辺を両隣の辺の比に外分する。",
      conditions: "内角の二等分線は常に成立。外角の二等分線は AB ≠ AC のとき辺BCの延長と交わり（AB = AC ならBCと平行）、短い辺の側の延長上に交点Eがある。",
      steps: [
        {
          text: "内角の二等分線ADに対し、点Cを通りADに平行な直線を引き、BAの延長との交点をFとする。"
        },
        {
          text: "同位角・錯角が等しいので ∠AFC = ∠BAD = ∠DAC = ∠ACF となり、△ACFは二等辺三角形で AF = AC となる。",
          math: tex`AD \parallel FC \implies BD : DC = BA : AF = AB : AC`
        },
        {
          text: "外角の二等分線AEについても同様に、点Cを通りAEに平行な直線と辺ABとの交点Gをとると AG = AC となり、平行線と線分の比から BE:EC = AB:AC が導かれる。",
          math: tex`AE \parallel GC \implies BE : EC = BA : AG = AB : AC`
        }
      ],
      example: {
        question: "AB = 6, AC = 4, BC = 5 の△ABCで、∠Aの内角の二等分線とBCの交点をD、∠Aの外角の二等分線と直線BCの交点をEとするとき、BDとCEの長さを求めよ。",
        math: tex`\begin{aligned}
& BD : DC = 6 : 4 = 3 : 2 \implies BD = 5 \times \frac{3}{3+2} = 3 \\
& BE : EC = 6 : 4 = 3 : 2,\quad (5 + CE) : CE = 3 : 2 \implies 10 + 2CE = 3CE \implies CE = 10
\end{aligned}`,
        answer: "BD = 3, CE = 10"
      },
      keywords: "角の二等分線 内角の二等分線 外角の二等分線 内分 外分 辺の比"
    },
    {
      id: "math-a-triangle-circumcenter",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "図形の性質",
      title: "三角形の外心と外接円",
      formula: tex`OA = OB = OC = R,\qquad \angle BOC = 2\angle A\ (\text{鋭角三角形})`,
      summary: "三角形の3辺の垂直二等分線は1点（外心O）で交わり、3頂点を通る外接円の中心となる。外心は3頂点から等距離にある。",
      conditions: "外心Oは鋭角三角形では内部、直角三角形では斜辺の中点、鈍角三角形では外部にある。",
      steps: [
        {
          text: "辺ABと辺BCの垂直二等分線の交点をOとする。垂直二等分線上の点は線分の両端から等距離なので OA = OB かつ OB = OC が成り立つ。",
          math: tex`OA = OB = OC`
        },
        {
          text: "OA = OC より、点Oは辺CAの垂直二等分線上にもあり、3本の垂直二等分線は1点Oで交わる。"
        },
        {
          text: "Oを中心とし半径 R = OA の円は3頂点A, B, Cすべてを通る外接円であり、△OAB, △OBC, △OCAはそれぞれ二等辺三角形になる。"
        }
      ],
      example: {
        question: "外心Oをもつ鋭角三角形ABCで、∠OAB = 25°, ∠OBC = 35° のとき、∠OCA と ∠BAC の大きさを求めよ。",
        math: tex`\begin{aligned}
& \angle OBA = 25^\circ,\quad \angle OCB = 35^\circ,\quad \angle OAC = \angle OCA = x \\
& 2(25^\circ + 35^\circ + x) = 180^\circ \implies x = 30^\circ,\qquad \angle BAC = 25^\circ + 30^\circ = 55^\circ
\end{aligned}`,
        answer: "∠OCA = 30°, ∠BAC = 55°"
      },
      keywords: "外心 外接円 垂直二等分線 共点 二等辺三角形 中心角"
    },
    {
      id: "math-a-triangle-incenter",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "図形の性質",
      title: "三角形の内心と内接円・面積",
      formula: tex`ID = IE = IF = r,\qquad S = \frac{1}{2}r(a+b+c)`,
      summary: "三角形の3つの内角の二等分線は1点（内心I）で交わり、3辺に接する内接円の中心となる。内接円半径rと周の長さから面積が求まる。",
      conditions: "a, b, cは3辺の長さ、rは内接円の半径、Sは△ABCの面積。内心Iは常に三角形の内部にある。",
      steps: [
        {
          text: "∠Bと∠Cの二等分線の交点をIとし、Iから3辺BC, CA, ABに下ろした垂線の足をD, E, Fとする。角の二等分線上の点は2辺から等距離なので IF = ID = IE となる。",
          math: tex`ID = IE = IF = r`
        },
        {
          text: "IE = IF より点Iは∠Aの二等分線上にもあり、3本の内角の二等分線は1点Iで交わり、半径rの内接円の中心となる。"
        },
        {
          text: "△ABCをIを頂点とする3つの三角形 △IBC, △ICA, △IAB に分割すると、高さがすべてrなので面積公式が得られる。",
          math: tex`S = \frac{1}{2}ar + \frac{1}{2}br + \frac{1}{2}cr = \frac{1}{2}r(a+b+c)`
        }
      ],
      example: {
        question: "3辺の長さが 5, 12, 13 の直角三角形の内接円の半径 r を求めよ。",
        math: tex`S = \frac{1}{2}\times 5 \times 12 = 30,\qquad 30 = \frac{1}{2}r(5 + 12 + 13) = 15r \implies r = 2`,
        answer: "r = 2"
      },
      keywords: "内心 内接円 角の二等分線 内接円の半径 三角形の面積 共点"
    },
    {
      id: "math-a-triangle-centroid",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "図形の性質",
      title: "三角形の重心と中線の性質",
      formula: tex`AG : GM = 2 : 1,\qquad \triangle GAB = \triangle GBC = \triangle GCA = \frac{1}{3}\triangle ABC`,
      summary: "三角形の3本の中線は1点（重心G）で交わり、重心は各中線を頂点から2:1に内分する。3本の中線は三角形を面積の等しい6つに分ける。",
      conditions: "Mは辺BCの中点。重心Gは常に三角形の内部にあり、物理的な一様三角形板の重心と一致する。",
      steps: [
        {
          text: "辺BCの中点をM、辺CAの中点をNとし、中線AMとBNの交点をGとする。中点連結定理より MN ∥ AB かつ MN = (1/2)AB である。",
          math: tex`MN \parallel AB,\qquad MN : AB = 1 : 2`
        },
        {
          text: "△GAB ∽ △GMN より AG:GM = BG:GN = AB:MN = 2:1 が成り立つ。",
          math: tex`AG : GM = BG : GN = 2 : 1`
        },
        {
          text: "同様に中線AMと辺ABの中点Lを結ぶ中線CLの交点もAMを2:1に内分するため点Gに一致し、3中線は1点Gで交わる。"
        }
      ],
      example: {
        question: "面積が36の△ABCで、辺BCの中点をM、重心をGとする。中線AMの長さが9のとき、AGの長さと△GBMの面積を求めよ。",
        math: tex`AG = 9 \times \frac{2}{2+1} = 6,\qquad \triangle GBM = \frac{1}{6}\triangle ABC = \frac{36}{6} = 6`,
        answer: "AG = 6, △GBM = 6"
      },
      keywords: "重心 中線 2対1 中点連結定理 面積6等分 共点"
    },
    {
      id: "math-ceva",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "図形の性質",
      title: "チェバの定理",
      formula: tex`\frac{BP}{PC}\cdot\frac{CQ}{QA}\cdot\frac{AR}{RB} = 1`,
      summary: "三角形の3頂点と対辺（または延長）上の点を結ぶ3直線が1点で交わるとき（共点）、周囲を一周する線分比の積は1になる。",
      conditions: "点P, Q, Rはそれぞれ辺BC, CA, AB（またはその延長）上にあり頂点と異なる。逆（共点条件）も、3点のうち辺上にある点が3個または1個のとき成立する。",
      steps: [
        {
          text: "3直線AP, BQ, CRの交点をOとする。△OABと△OACは底辺OAを共有するので、面積比はBP:PCに等しい。",
          math: tex`\frac{BP}{PC} = \frac{\triangle OAB}{\triangle OAC}`
        },
        {
          text: "同様に他の2組の三角形についても面積比で辺の比を表す。",
          math: tex`\frac{CQ}{QA} = \frac{\triangle OBC}{\triangle OBA},\qquad \frac{AR}{RB} = \frac{\triangle OCA}{\triangle OCB}`
        },
        {
          text: "3つの等式を辺々掛けると、分子と分母の三角形の面積がすべて約分されて1になる。",
          math: tex`\frac{BP}{PC}\cdot\frac{CQ}{QA}\cdot\frac{AR}{RB} = \frac{\triangle OAB}{\triangle OAC}\cdot\frac{\triangle OBC}{\triangle OBA}\cdot\frac{\triangle OCA}{\triangle OCB} = 1`
        }
      ],
      example: {
        question: "△ABCの内部の点Oと各頂点を結ぶ直線が辺BC, CA, ABとそれぞれP, Q, Rで交わり、BP = 4, PC = 3, CQ = 2, QA = 5 のとき、AR : RB を求めよ。",
        math: tex`\frac{4}{3}\cdot\frac{2}{5}\cdot\frac{AR}{RB} = 1 \implies \frac{8}{15}\cdot\frac{AR}{RB} = 1 \implies \frac{AR}{RB} = \frac{15}{8}`,
        answer: "AR : RB = 15 : 8"
      },
      keywords: "チェバ チェバの定理 共点 1点で交わる 辺の比 面積比 逆"
    },
    {
      id: "math-menelaus",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "図形の性質",
      title: "メネラウスの定理",
      formula: tex`\frac{BP}{PC}\cdot\frac{CQ}{QA}\cdot\frac{AR}{RB} = 1`,
      summary: "一直線が三角形の3辺またはその延長とそれぞれ交わるとき（共線）、頂点と分点を交互に一周する線分比の積は1になる。",
      conditions: "直線 l は△ABCの頂点を通らず、辺BC, CA, AB（または延長）とP, Q, Rで交わる。逆（共線条件）も、延長上の点が1個または3個のとき成立する。",
      steps: [
        {
          text: "頂点Cを通り直線PQRに平行な直線を引き、直線ABとの交点をDとする。"
        },
        {
          text: "平行線と線分の比を2つの三角形（△PBRとCD、△AQRとCD）にそれぞれ適用する。",
          math: tex`\frac{BP}{PC} = \frac{BR}{RD},\qquad \frac{CQ}{QA} = \frac{DR}{RA}`
        },
        {
          text: "これらに AR/RB を掛けて約分すると、メネラウスの定理が得られる。",
          math: tex`\frac{BP}{PC}\cdot\frac{CQ}{QA}\cdot\frac{AR}{RB} = \frac{BR}{RD}\cdot\frac{DR}{RA}\cdot\frac{AR}{RB} = 1`
        }
      ],
      example: {
        question: "△ABCの辺AB上に AR : RB = 1 : 2 となる点R、辺AC上に AQ : QC = 3 : 2 となる点Qをとり、直線RQと辺BCの延長との交点をPとするとき、BP : PC を求めよ。",
        math: tex`\frac{BP}{PC}\cdot\frac{CQ}{QA}\cdot\frac{AR}{RB} = 1 \implies \frac{BP}{PC}\cdot\frac{2}{3}\cdot\frac{1}{2} = 1 \implies \frac{BP}{PC} = 3`,
        answer: "BP : PC = 3 : 1"
      },
      keywords: "メネラウス メネラウスの定理 共線 一直線上 辺の比 延長 逆"
    },
    {
      id: "math-a-triangle-inequality",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "図形の性質",
      title: "三角形の成立条件と辺・角の大小関係",
      formula: tex`|b - c| < a < b + c,\qquad AB < AC \iff \angle C < \angle B`,
      summary: "3辺の長さで三角形ができる条件は「1辺が他の2辺の差より大きく和より小さい」こと。また大きい辺の対角ほど大きい。",
      conditions: "a, b, cは正の実数。最大辺が分かっている場合は「(最大辺) < (他の2辺の和)」だけ確認すればよい。",
      steps: [
        {
          text: "2点間の最短経路は線分なので、3辺a, b, cについて a < b+c, b < c+a, c < a+b の3つの不等式が成り立つ。",
          math: tex`b < c+a \text{ かつ } c < a+b \iff |b-c| < a`
        },
        {
          text: "これらをまとめると、1辺aについての必要十分条件 |b−c| < a < b+c が得られる。"
        },
        {
          text: "辺と角の大小では、AB < AC のとき辺AC上に AD = AB となる点Dをとると ∠B > ∠ABD = ∠ADB > ∠C（外角の性質）より ∠B > ∠C が示される。"
        }
      ],
      example: {
        question: "3辺の長さが 4, 7, x である三角形が存在するような実数 x の範囲を求めよ。また x = 9 のとき最大の角はどの辺の対角か。",
        math: tex`|7 - 4| < x < 7 + 4 \implies 3 < x < 11`,
        answer: "3 < x < 11。x = 9 のとき最大の角は長さ9の辺の対角"
      },
      keywords: "三角形の成立条件 三角不等式 辺の大小 角の大小 存在条件"
    },
    {
      id: "math-a-cyclic-quadrilateral",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "図形の性質",
      title: "円に内接する四角形の性質と判定条件",
      formula: tex`\angle A + \angle C = 180^\circ,\qquad \angle A = \angle DCE\ (\text{対角の外角})`,
      summary: "円に内接する四角形では対角の和が180°で、1つの内角は対角の外角に等しい。逆にこれらが成り立てば4点は同一円周上にある。",
      conditions: "四角形ABCDは凸四角形。点Eは辺BCのC側延長上の点。円周角の定理の逆と合わせ、4点の共円判定に頻出する。",
      steps: [
        {
          text: "円周上の4点A, B, C, Dについて、弧BCDに対する中心角を2α、弧BADに対する中心角を2βとすると、円周角の定理より ∠A = α, ∠C = β である。"
        },
        {
          text: "中心角の和は1周360°なので 2α + 2β = 360° となり、対角の和 ∠A + ∠C = 180° が導かれる。",
          math: tex`2\angle A + 2\angle C = 360^\circ \implies \angle A + \angle C = 180^\circ`
        },
        {
          text: "直線BCE上で ∠C + ∠DCE = 180° なので、∠A = 180° − ∠C = ∠DCE が成り立つ。逆も背理法により示される。"
        }
      ],
      example: {
        question: "円に内接する四角形ABCDで ∠A = 75° のとき、∠C および頂点Cにおける外角 ∠DCE を求めよ。",
        math: tex`\angle C = 180^\circ - 75^\circ = 105^\circ,\qquad \angle DCE = 180^\circ - 105^\circ = 75^\circ`,
        answer: "∠C = 105°, ∠DCE = 75°"
      },
      keywords: "円に内接する四角形 内接四角形 対角の和 180度 外角 共円条件 同一円周上"
    },
    {
      id: "math-a-tangent-lengths",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "図形の性質",
      title: "円の接線の性質と接線の長さ",
      formula: tex`OA \perp PA,\qquad PA = PB`,
      summary: "円の接線は接点を通る半径と垂直であり、円外の1点Pから引いた2本の接線の長さPAとPBは等しい。",
      conditions: "Oは円の中心、A, Bは点Pから円に引いた2接線の接点。三角形の内接円では各頂点から接点までの距離 x = s − a に応用できる。",
      steps: [
        {
          text: "円の接線は接点Aを通る半径OAと直交するので、∠OAP = ∠OBP = 90° である。"
        },
        {
          text: "直角三角形 △OAP と △OBP において、斜辺OPが共通で半径 OA = OB より、斜辺と他の一辺がそれぞれ等しく △OAP ≡ △OBP となる。"
        },
        {
          text: "対応する辺の長さは等しいから PA = PB が導かれ、さらに直線OPは ∠APB を二等分する。",
          math: tex`\triangle OAP \equiv \triangle OBP \implies PA = PB,\quad \angle APO = \angle BPO`
        }
      ],
      example: {
        question: "BC = 7, CA = 6, AB = 5 の△ABCの内接円が辺AB, BC, CAとそれぞれP, Q, Rで接するとき、線分APの長さを求めよ。",
        math: tex`\begin{aligned}
& AP = AR = x,\quad BP = BQ = 5 - x,\quad CQ = CR = 6 - x \\
& BC = (5 - x) + (6 - x) = 7 \implies 11 - 2x = 7 \implies x = 2
\end{aligned}`,
        answer: "AP = 2"
      },
      keywords: "円の接線 接線の長さ 半径と垂直 内接円 接点 合同"
    },
    {
      id: "math-a-tangent-chord",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "図形の性質",
      title: "接弦定理",
      formula: tex`\angle BAT = \angle ACB`,
      summary: "円の接線と接点を通る弦のなす角は、その角の内部にある弧に対する円周角に等しい。",
      conditions: "T は点 A における接線上の点（T ≠ A）、AB は弦とする。点 C は円周上で直線 AB に関して T と反対側に取る。このとき ∠BAT = ∠ACB が成り立つ。",
      steps: [
        {
          text: "まず ∠BAT が鋭角のとき、直径ADを引くと接線の性質より ∠DAT = 90°、直径の円周角より ∠ABD = 90° となる。",
          math: tex`\angle BAT + \angle BAD = 90^\circ,\qquad \angle ADB + \angle BAD = 90^\circ`
        },
        {
          text: "両式から ∠BAT = ∠ADB となり、同じ弧ABに対する円周角は等しいので ∠ADB = ∠ACB より ∠BAT = ∠ACB が得られる。",
          math: tex`\angle BAT = \angle ADB = \angle ACB`
        },
        {
          text: "∠BAT が90°や鈍角のときも、直角の場合および補角（180°からの差）と内接四角形の性質により同様に成立する。"
        }
      ],
      example: {
        question: "円の周上の点 A における接線上の点を T とし、弦 AB とのなす鋭角を ∠BAT = 58° とする。円周上の点 C は直線 AB に関して T と反対側にあり、∠BAC = 42° である。∠ACB と ∠ABC を求めよ。",
        math: tex`\angle ACB = \angle BAT = 58^\circ,\qquad \angle ABC = 180^\circ - (42^\circ + 58^\circ) = 80^\circ`,
        answer: "∠ACB = 58°, ∠ABC = 80°"
      },
      keywords: "接弦定理 接線 弦 円周角 接点 角度"
    },
    {
      id: "math-power-point",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "図形の性質",
      title: "方べきの定理とその逆",
      formula: tex`PA \cdot PB = PC \cdot PD,\qquad PA \cdot PB = PT^2`,
      summary: "点Pを通る2直線が円と交わるとき、Pから2交点までの距離の積は直線の向きによらず一定（方べき）であり、接線では接線長の2乗に等しい。",
      conditions: "Pが円の内部（交差する2弦）でも外部（2割線、または割線と接線PT）でも成り立つ。逆は4点の共円や接線の判定に使える。",
      steps: [
        {
          text: "Pが円の内部にあるときは対頂角と円周角、外部の2割線のときは共通角∠Pと内接四角形の外角より、△PAC ∽ △PDB が成り立つ。",
          math: tex`\triangle PAC \sim \triangle PDB \implies PA : PD = PC : PB \implies PA \cdot PB = PC \cdot PD`
        },
        {
          text: "一方が接線PTの場合は、共通角∠Pと接弦定理（∠PTA = ∠PBT）より △PAT ∽ △PTB が成り立つ。",
          math: tex`\triangle PAT \sim \triangle PTB \implies PA : PT = PT : PB \implies PA \cdot PB = PT^2`
        },
        {
          text: "逆に線分AB, CD（またはその延長）の交点Pで PA·PB = PC·PD が成り立てば、4点A, B, C, Dは同一円周上にある。"
        }
      ],
      example: {
        question: "円外の点Pから円に接線PTと割線PABを引き、PA = 4, AB = 5（P, A, Bの順）のとき、接線の長さ PT を求めよ。",
        math: tex`PB = 4 + 5 = 9,\qquad PT^2 = PA \cdot PB = 4 \times 9 = 36 \implies PT = 6`,
        answer: "PT = 6"
      },
      keywords: "方べきの定理 方べき 割線 接線 相似 同一円周上 逆"
    },
    {
      id: "math-a-circle-positions",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "図形の性質",
      title: "2つの円の位置関係と共通接線",
      formula: tex`d > r+r'\ (\text{4本}),\ d = r+r'\ (\text{3本}),\ |r-r'| < d < r+r'\ (\text{2本}),\ d = |r-r'|\ (\text{1本}),\ d < |r-r'|\ (\text{0本})`,
      summary: "2つの円の位置関係と共通接線の本数は、中心間距離dと2半径の和 r+r'・差 |r−r'| の大小比較によって5通りに完全に分類される。",
      conditions: "2円の半径を r, r'（r > r' > 0）、中心間の距離を d ≧ 0 とする。共通外接線の長さは √(d²−(r−r')²)、共通内接線の長さは √(d²−(r+r')²)。",
      steps: [
        {
          text: "2円の中心を結ぶ線分上で共有点の有無を調べると、外接が d = r+r'、内接が d = r−r' の境界になる。",
          math: tex`r - r' < d < r + r' \iff \text{2点で交わる（三角形の成立条件）}`
        },
        {
          text: "共通接線は2円が同じ側にある共通外接線と反対側にある共通内接線に分かれ、外部(外2内2＝4本)→外接(3本)→2点交差(2本)→内接(1本)→内部(0本)と減少する。"
        },
        {
          text: "共通接線の長さは、小さい円の中心から大きい円の接点への半径へ垂線を下ろして直角三角形を作り、三平方の定理で求める。",
          math: tex`L_{\text{外}} = \sqrt{d^2 - (r - r')^2},\qquad L_{\text{内}} = \sqrt{d^2 - (r + r')^2}`
        }
      ],
      example: {
        question: "半径が5と3の2つの円で、中心間距離が (1) d = 8、(2) d = 6、(3) d = 10 のときの位置関係と共通接線の本数、および d = 10 のときの共通外接線の長さを求めよ。",
        math: tex`\begin{aligned}
& r + r' = 8,\quad r - r' = 2 \\
& d = 10 \text{ の共通外接線：} L = \sqrt{10^2 - (5-3)^2} = \sqrt{100 - 4} = \sqrt{96} = 4\sqrt{6}
\end{aligned}`,
        answer: "(1) 外接・3本　(2) 2点で交わる・2本　(3) 互いに外部・4本、共通外接線の長さ 4√6"
      },
      keywords: "2つの円 位置関係 中心間距離 外接 内接 共通接線 共通外接線 共通内接線"
    },
    {
      id: "math-a-compass-tangents",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "図形の性質",
      title: "定規とコンパスによる作図（接線・積商・平方根）",
      formula: tex`\angle OAP = 90^\circ,\qquad 1 : a = b : ab,\qquad x^2 = ab \implies x = \sqrt{ab}`,
      summary: "目盛りのない定規とコンパスだけで、円の接線（直径の円周角90°）、平行線比による積・商、半円の直角三角形による平方根を作図できる。",
      conditions: "作図で許される操作は、2点を通る直線（定規）と中心・半径を決めた円（コンパス）の描画とそれらの交点取得のみ。長さ1, a, bは与えられた線分。",
      steps: [
        {
          text: "円O外の点Pからの接線は、線分OPの垂直二等分線で中点Mを求め、OPを直径とする円と円Oの交点Aをとれば ∠OAP = 90° よりPAが接線になる。"
        },
        {
          text: "積 ab や商 b/a は、交わる2半直線上に長さ 1, a と b をとり平行線を作図することで、平行線と線分の比から得る。",
          math: tex`1 : a = b : x \implies x = ab,\qquad a : 1 = b : y \implies y = \frac{b}{a}`
        },
        {
          text: "平方根 √(ab) は、長さ a+b の線分を直径とする半円を描き、aとbの境目から直径に垂線を立てて円周との交点までの長さ x として得る。",
          math: tex`\triangle \text{の相似（または方べきの定理）より } x^2 = ab \implies x = \sqrt{ab}`
        }
      ],
      example: {
        question: "半径3の円Oの中心Oから距離5の点Pをとり、OPを直径とする円を描いて円Oとの交点Aを作図した。接線PAの長さを求めよ。",
        math: tex`\angle OAP = 90^\circ \implies PA = \sqrt{OP^2 - OA^2} = \sqrt{5^2 - 3^2} = \sqrt{16} = 4`,
        answer: "PA = 4"
      },
      keywords: "作図 定規とコンパス 円の接線の作図 積の作図 平方根の作図 直径の円周角"
    },
    {
      id: "math-a-space-lines",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "図形の性質",
      title: "空間における直線・平面の位置関係と三垂線の定理",
      formula: tex`l \perp m \text{ かつ } l \perp n\ (m, n \subset \alpha\text{ が交わる}) \implies l \perp \alpha`,
      summary: "空間の2直線には交わる・平行・ねじれの位置の3関係がある。直線が平面に垂直な条件と、空間の垂直を結ぶ三垂線の定理が基本になる。",
      conditions: "m, nは平面α上で1点で交わる2直線。ねじれの位置にある2直線のなす角は、一方を平行移動して交わらせた角で定義する。",
      steps: [
        {
          text: "直線 l が平面α上の交わる2直線 m, n の両方に垂直ならば、l はα上のすべての直線に垂直（l ⊥ α）である。"
        },
        {
          text: "平面α外の点P、α上の直線 l、α上の点O、l 上の点Hについて、PO ⊥ α のもとで「OH ⊥ l ⇔ PH ⊥ l」が成り立つ（三垂線の定理）。",
          math: tex`PO \perp \alpha,\quad OH \perp l \implies l \perp \text{平面}POH \implies PH \perp l`
        },
        {
          text: "さらに PO ⊥ OH かつ OH ⊥ l かつ PH ⊥ l のときも、l ⊥ 平面POH より PO ⊥ l となり、POが平面α上の交わる2直線に垂直なので PO ⊥ α が示される。"
        }
      ],
      example: {
        question: "平面α上に直線 l があり、平面α外の点Pからαに下ろした垂線の足をO、Oから l に下ろした垂線の足をHとする。PO = 3, OH = 4 のとき、点Pと直線 l の距離PHを求めよ。",
        math: tex`\text{三垂線の定理より } PH \perp l,\quad \angle POH = 90^\circ \implies PH = \sqrt{3^2 + 4^2} = 5`,
        answer: "PH = 5"
      },
      keywords: "空間図形 ねじれの位置 直線と平面の垂直 三垂線の定理 なす角 空間の距離"
    },
    {
      id: "math-a-polyhedron-euler",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "図形の性質",
      title: "オイラーの多面体定理",
      formula: tex`V - E + F = 2`,
      summary: "へこみのない凸多面体（球と同相な多面体）では、頂点の数V、辺の数E、面の数Fの間に常に V − E + F = 2 が成り立つ。",
      conditions: "Vは頂点数、Eは辺数、Fは面数。穴のあいた多面体では成立しない。各面の辺数から E を求めると残りの値が計算できる。",
      steps: [
        {
          text: "凸多面体の1つの面を取り除いて平面に押し広げると、交差しない平面グラフ（頂点V、辺E、領域F−1）になる。"
        },
        {
          text: "辺を1本ずつ増減させても、閉路を切るたびに E と F が1ずつ減り、端の頂点と辺を削るたびに V と E が1ずつ減るため、V − E + F の値は不変である。"
        },
        {
          text: "最後に頂点1個・辺0本・領域1個（外側の面1個）が残るので、V − E + F = 1 − 0 + 1 = 2 が導かれる。",
          math: tex`V - E + F = 1 - 0 + 1 = 2`
        }
      ],
      example: {
        question: "正二十面体（すべての面が正三角形で F = 20）の辺の数 E と頂点の数 V を求めよ。",
        math: tex`\begin{aligned}
E &= \frac{3 \times 20}{2} = 30 \\
V - 30 + 20 &= 2 \implies V = 12
\end{aligned}`,
        answer: "E = 30, V = 12"
      },
      keywords: "オイラーの多面体定理 多面体 頂点 辺 面 V-E+F=2 正多面体"
    },
    {
      id: "math-a-platonic-solids",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "図形の性質",
      title: "正多面体の性質と5種類しかない理由",
      formula: tex`m \cdot \frac{180^\circ(n-2)}{n} < 360^\circ \iff (n-2)(m-2) < 4`,
      summary: "合同な正n角形が各頂点にm個ずつ集まる凸多面体（正多面体）は、1頂点に集まる内角の和が360°未満という条件から5種類しか存在しない。",
      conditions: "n ≧ 3（面の辺数）、m ≧ 3（1頂点に集まる面の数）の整数。(n, m) = (3,3),(4,3),(3,4),(5,3),(3,5) の5組のみ。",
      steps: [
        {
          text: "正n角形の1つの内角は 180°(n−2)/n であり、立体の頂点を作るにはm個（m ≧ 3）の面の内角の和が360°より小さい必要がある。",
          math: tex`m \cdot \frac{180^\circ(n-2)}{n} < 360^\circ \iff m(n-2) < 2n`
        },
        {
          text: "左辺に移項して因数分解すると、整数条件 (n−2)(m−2) < 4 に整理される。",
          math: tex`mn - 2m - 2n + 4 < 4 \iff (n-2)(m-2) < 4`
        },
        {
          text: "n−2 ≧ 1, m−2 ≧ 1 より、(n, m) は (3,3)正四面体、(4,3)正六面体、(3,4)正八面体、(5,3)正十二面体、(3,5)正二十面体の5種類に限られる。"
        }
      ],
      example: {
        question: "正五角形（n = 5）を面とする正多面体が1種類しかないことを示し、その面の数F・辺の数E・頂点の数Vを求めよ。",
        math: tex`\begin{aligned}
& (5-2)(m-2) < 4 \implies 3(m-2) < 4 \implies m = 3\text{ のみ（正十二面体）} \\
& F = 12,\quad E = \frac{5 \times 12}{2} = 30,\quad V = E - F + 2 = 20
\end{aligned}`,
        answer: "m = 3 の正十二面体のみ（F = 12, E = 30, V = 20）"
      },
      keywords: "正多面体 5種類 正四面体 正六面体 正八面体 正十二面体 正二十面体 内角の和"
    },
    {
      id: "math-a-tetrahedron-height",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "図形の性質",
      title: "正四面体の高さと体積",
      formula: tex`h = \frac{\sqrt{6}}{3}a,\qquad V = \frac{\sqrt{2}}{12}a^3`,
      summary: "1辺がaの正四面体では、頂点から底面に下ろした垂線の足が底面正三角形の重心（外心）に一致することから、高さと体積が求まる。",
      conditions: "a > 0 は正四面体の1辺の長さ。正四面体は立方体の向かい合う面の対角線4本と残り2本を結んで切り出すこともできる。",
      steps: [
        {
          text: "頂点Aから底面BCDに下ろした垂線の足をHとすると、AB = AC = AD より直角三角形の合同から HB = HC = HD となり、Hは正三角形BCDの外心（かつ重心）である。"
        },
        {
          text: "正三角形BCDの中線の長さは (√3/2)a、重心は中線を2:1に内分するので BH = (√3/3)a となる。三平方の定理より高さhが求まる。",
          math: tex`h = \sqrt{a^2 - \left(\frac{\sqrt{3}}{3}a\right)^2} = \sqrt{\frac{2}{3}}\,a = \frac{\sqrt{6}}{3}a`
        },
        {
          text: "底面積 S = (√3/4)a² と高さ h を錐体の体積公式 V = (1/3)Sh に代入する。",
          math: tex`V = \frac{1}{3}\cdot\frac{\sqrt{3}}{4}a^2\cdot\frac{\sqrt{6}}{3}a = \frac{\sqrt{18}}{36}a^3 = \frac{\sqrt{2}}{12}a^3`
        }
      ],
      example: {
        question: "1辺の長さが6の正四面体の高さ h と体積 V を求めよ。",
        math: tex`h = \frac{\sqrt{6}}{3}\times 6 = 2\sqrt{6},\qquad V = \frac{\sqrt{2}}{12}\times 6^3 = \frac{\sqrt{2}}{12}\times 216 = 18\sqrt{2}`,
        answer: "h = 2√6, V = 18√2"
      },
      keywords: "正四面体 高さ 体積 外心 重心 三平方の定理 空間図形"
    },
    {
      id: "math-a-orthocenter",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "図形の性質",
      title: "三角形の垂心",
      formula: tex`AH \perp BC,\quad BH \perp CA,\quad CH \perp AB`,
      summary: "三角形の各頂点から対辺（またはその延長）に下ろした3本の垂線は1点（垂心H）で交わる。外接三角形の外心と一致する。",
      conditions: "垂心Hは鋭角三角形では内部、直角三角形では直角の頂点、鈍角三角形では外部にある。鋭角三角形では ∠BHC = 180° − ∠A。",
      steps: [
        {
          text: "△ABCの各頂点を通り対辺に平行な3直線を引き、その交点をP, Q, Rとして大きな △PQR を作る（AがQR上、BがRP上、CがPQ上）。"
        },
        {
          text: "平行四辺形 ABCP, ABCQ などができるため、QA = BC = AR となり、A, B, Cはそれぞれ △PQR の各辺の中点になる。"
        },
        {
          text: "△ABCの頂点から対辺に下ろした垂線は △PQR の各辺の垂直二等分線に一致するので、△PQR の外心である1点Hで交わる。"
        }
      ],
      example: {
        question: "鋭角三角形ABCの垂心をHとする。∠BAC = 65° のとき、∠BHC の大きさを求めよ。",
        math: tex`\begin{aligned}
& \text{B, Cから対辺への垂線の足をE, Fとすると } \angle AEH = \angle AFH = 90^\circ \\
& \angle BHC = \angle EHF = 360^\circ - 90^\circ - 90^\circ - 65^\circ = 115^\circ
\end{aligned}`,
        answer: "115°"
      },
      keywords: "垂心 垂線 共点 外心 四角形の内角の和 三角形の五心"
    },
    {
      id: "math-a-excenter-area",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "図形の性質",
      title: "三角形の傍心・傍接円と面積",
      formula: tex`S = r_a(s - a)\quad \left(s = \frac{a+b+c}{2}\right),\qquad \frac{1}{r} = \frac{1}{r_a} + \frac{1}{r_b} + \frac{1}{r_c}`,
      summary: "1つの内角と他の2つの外角の二等分線は1点（傍心）で交わり、1辺と他の2辺の延長に接する傍接円の中心となる。面積は r_a(s−a) で表される。",
      conditions: "a, b, cは3辺の長さ、s = (a+b+c)/2 は半周長、rは内接円半径、r_a, r_b, r_c は各辺に接する3つの傍接円の半径。",
      advanced: true,
      steps: [
        {
          text: "∠Aの内角の二等分線と∠B, ∠Cの外角の二等分線は、直線AB, BC, CAから等距離 r_a にある1点（∠A内の傍心 I_a）で交わる。"
        },
        {
          text: "四角形 A B I_a C の面積を2通りに表すと、△ABC = △A B I_a + △A C I_a − △B C I_a であり、各三角形の高さがすべて r_a である。",
          math: tex`S = \frac{1}{2}c\,r_a + \frac{1}{2}b\,r_a - \frac{1}{2}a\,r_a = r_a\cdot\frac{b+c-a}{2} = r_a(s - a)`
        },
        {
          text: "同様に S = r_b(s−b) = r_c(s−c) および S = rs より、逆数の和をとると美しい関係式が得られる。",
          math: tex`\frac{1}{r_a} + \frac{1}{r_b} + \frac{1}{r_c} = \frac{(s-a)+(s-b)+(s-c)}{S} = \frac{s}{S} = \frac{1}{r}`
        }
      ],
      example: {
        question: "3辺の長さが a = 5, b = 12, c = 13 の直角三角形について、長さ5の辺に接する傍接円の半径 r_a を求めよ。",
        math: tex`S = \frac{1}{2}\times 5 \times 12 = 30,\quad s = \frac{5+12+13}{2} = 15 \implies r_a = \frac{S}{s - a} = \frac{30}{15 - 5} = 3`,
        answer: "r_a = 3"
      },
      keywords: "傍心 傍接円 傍接円の半径 面積 半周長 外角の二等分線 三角形の五心"
    },

    // ==================== 数学と人間の活動・整数の性質（15件） ====================
    {
      id: "math-a-divisibility",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "約数・倍数・互除法",
      title: "約数・倍数の定義と線型結合の性質",
      formula: tex`a = bk\ (k \in \mathbb{Z}) \iff b \mid a,\qquad d \mid a \text{ かつ } d \mid b \implies d \mid (ax + by)`,
      summary: "整数aが整数bの整数倍で表せるときbはaの約数、aはbの倍数という。公約数は2数の整数倍の和・差も必ず割り切る。",
      conditions: "a, b, d, x, yは整数（b ≠ 0, d ≠ 0）。特に0はすべての0でない整数の倍数であり、負の整数も約数・倍数に含めて考えることがある。",
      steps: [
        {
          text: "dがaとbの公約数であるとき、整数 m, n を用いて a = dm, b = dn と表せる。",
          math: tex`a = dm,\quad b = dn\quad (m, n \in \mathbb{Z})`
        },
        {
          text: "任意の整数 x, y に対して ax + by を計算し、共通因数 d でくくる。",
          math: tex`ax + by = dmx + dny = d(mx + ny)`
        },
        {
          text: "mx + ny は整数なので d は ax + by の約数になる。文字を消去するように x, y を選べば、公約数の候補を定数の約数に絞り込める。"
        }
      ],
      example: {
        question: "整数 n について、n + 1 と 2n + 5 の正の公約数としてあり得る数をすべて求めよ。",
        math: tex`\begin{aligned}
& d \mid (n+1)\ \text{かつ}\ d \mid (2n+5) \implies d \mid \{(2n+5) - 2(n+1)\} = 3 \\
& \text{3の正の約数は } 1, 3\text{（実際 } n=0\text{ で1、} n=2\text{ で3と9となり最大公約数3）}
\end{aligned}`,
        answer: "1, 3"
      },
      keywords: "約数 倍数 公約数 割り切る 整除 線型結合 絞り込み"
    },
    {
      id: "math-a-factor-integer-pairs",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "整数の性質",
      title: "因数分解による整数解の絞り込み（積の形）",
      formula: tex`xy + ax + by + c = 0 \iff (x + b)(y + a) = ab - c`,
      summary: "2変数を含む不定方程式は、左辺を無理やり因数分解して「(整数)×(整数)＝(定数)」の形に直すことで、定数の約数の組から全解を特定できる。",
      conditions: "a, b, cは整数。x, yの範囲（自然数・正の整数など）や大小関係・偶奇性を先にチェックすると調べる約数の組を大幅に減らせる。",
      steps: [
        {
          text: "xy + ax + by の部分を x でくくり、共通因数 (y + a) が現れるように定数項 ab を補う。",
          math: tex`x(y + a) + b(y + a) - ab + c = 0`
        },
        {
          text: "因数分解して定数項を右辺に移項し、「(整数)×(整数)＝(定数)」の形にする。",
          math: tex`(x + b)(y + a) = ab - c`
        },
        {
          text: "ab − c ≠ 0 なら、右辺 ab − c の約数の組を x, y の条件に合う範囲ですべて列挙する。ab − c = 0 なら x = −b または y = −a の各場合に分ける。"
        }
      ],
      example: {
        question: "等式 xy − 2x − 3y = 1 を満たす自然数の組 (x, y) をすべて求めよ。",
        math: tex`\begin{aligned}
& (x - 3)(y - 2) - 6 = 1 \implies (x - 3)(y - 2) = 7 \\
& x \geqq 1,\ y \geqq 1 \text{ より } x - 3 \geqq -2,\ y - 2 \geqq -1 \\
& (x - 3,\ y - 2) = (1, 7),\ (7, 1) \implies (x, y) = (4, 9),\ (10, 3)
\end{aligned}`,
        answer: "(x, y) = (4, 9), (10, 3)"
      },
      keywords: "因数分解 整数解 積の形 不定方程式 絞り込み 約数の組 自然数"
    },
    {
      id: "math-a-prime-factor",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "整数の性質",
      title: "素数・素因数分解の一意性と素数判定",
      formula: tex`N = p_1^{a_1} p_2^{a_2} \cdots p_k^{a_k},\qquad \text{合成数 } N \implies \sqrt{N}\text{ 以下の素因数をもつ}`,
      summary: "2以上の自然数は素数の積に順序を除いてただ一通りに分解できる（算術の基本定理）。素数かどうかの判定は√N以下の素数で割り切れるか調べれば十分。",
      conditions: "1は素数でも合成数でもない。p₁ < p₂ < … < pₖ は素数、aᵢ は正の整数。",
      steps: [
        {
          text: "Nが合成数ならば N = ab（2 ≦ a ≦ b < N）と表せる。このとき a² ≦ ab = N より a ≦ √N である。",
          math: tex`a \leqq b,\quad ab = N \implies a^2 \leqq N \implies a \leqq \sqrt{N}`
        },
        {
          text: "aの最小の約数（> 1）は素数pであり p ≦ a ≦ √N を満たす。よって対偶より、√N以下の素数で1つも割り切れなければNは素数である。"
        },
        {
          text: "小さい素数から順に割っていくことで、任意の自然数Nのただ一通りの素因数分解が得られる。"
        }
      ],
      example: {
        question: "(1) 180を素因数分解せよ。(2) 103が素数であることを確かめよ。",
        math: tex`\begin{aligned}
(1)\ & 180 = 2 \times 90 = 2^2 \times 45 = 2^2 \times 3^2 \times 5 \\
(2)\ & 10 < \sqrt{103} < 11\text{ より 2, 3, 5, 7 で割るとすべて割り切れない} \implies 103\text{ は素数}
\end{aligned}`,
        answer: "(1) 2² × 3² × 5　(2) 2, 3, 5, 7 のいずれでも割り切れないので素数"
      },
      keywords: "素数 合成数 素因数分解 一意性 算術の基本定理 素数判定 平方根"
    },
    {
      id: "math-a-divisor-count-sum",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "約数・倍数・互除法",
      title: "正の約数の個数と総和",
      formula: tex`d(N) = (a+1)(b+1)(c+1),\qquad \sigma(N) = (1+p+\cdots+p^a)(1+q+\cdots+q^b)(1+r+\cdots+r^c)`,
      summary: "素因数分解 N = p^a q^b r^c の各指数に1を足して掛けると正の約数の個数が、各素因数の累乗和を掛けると正の約数の総和が得られる。",
      conditions: "p, q, rは互いに異なる素数、a, b, cは正の整数。素因数が2種類や4種類以上の場合もまったく同様に積をとる。",
      steps: [
        {
          text: "N = p^a q^b r^c の正の約数は、p^i q^j r^k（0 ≦ i ≦ a, 0 ≦ j ≦ b, 0 ≦ k ≦ c）の形のものに限られる。"
        },
        {
          text: "指数の選び方は i が a+1 通り、j が b+1 通り、k が c+1 通りなので、積の法則から正の約数の個数 (a+1)(b+1)(c+1) が求まる。",
          math: tex`d(N) = (a+1)(b+1)(c+1)`
        },
        {
          text: "積 (1+p+…+p^a)(1+q+…+q^b)(1+r+…+r^c) を展開すると、すべての約数 p^i q^j r^k が重複なく1回ずつ現れて総和になる。"
        }
      ],
      example: {
        question: "72の正の約数の個数と総和をそれぞれ求めよ。",
        math: tex`\begin{aligned}
72 &= 2^3 \times 3^2 \\
\text{個数：} & (3+1)(2+1) = 4 \times 3 = 12 \\
\text{総和：} & (1+2+2^2+2^3)(1+3+3^2) = 15 \times 13 = 195
\end{aligned}`,
        answer: "個数は12個、総和は195"
      },
      keywords: "約数の個数 約数の総和 素因数分解 積の法則 展開 指数"
    },
    {
      id: "math-a-factorial-primes",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "整数の性質",
      title: "階乗 n! が素数 p で割り切れる回数（ルジャンドルの公式）",
      formula: tex`v_p(n!) = \left\lfloor \frac{n}{p} \right\rfloor + \left\lfloor \frac{n}{p^2} \right\rfloor + \left\lfloor \frac{n}{p^3} \right\rfloor + \cdots`,
      summary: "階乗 n! を素因数分解したときの素数pの指数は、1からnまでの p の倍数、p² の倍数、p³ の倍数…の個数を足し合わせて求める。",
      conditions: "nは正の整数、pは素数。p^k > n となる項以降は0なので有限和になる。末尾の0の個数は素因数5の指数 v₅(n!) で決まる。",
      steps: [
        {
          text: "1からnまでの整数のうち、pの倍数は ⌊n/p⌋ 個あり、それぞれ少なくとも1個の素因数pをもつ。"
        },
        {
          text: "p²の倍数は ⌊n/p²⌋ 個あり、2個目の素因数pを追加で1個ずつもつ。同様に p^k の倍数ごとに1個ずつ数え足す。",
          math: tex`v_p(n!) = \sum_{k=1}^{\infty} \left\lfloor \frac{n}{p^k} \right\rfloor`
        },
        {
          text: "末尾に並ぶ0の個数は10で割り切れる回数であり、常に v₂(n!) ≧ v₅(n!) なので v₅(n!) を求めればよい。"
        }
      ],
      example: {
        question: "30! を計算したとき、末尾に0が何個連続して並ぶか求めよ。",
        math: tex`v_5(30!) = \left\lfloor \frac{30}{5} \right\rfloor + \left\lfloor \frac{30}{25} \right\rfloor = 6 + 1 = 7`,
        answer: "7個"
      },
      keywords: "階乗 素因数の個数 末尾の0 ルジャンドルの公式 割り切れる回数 ガウス記号"
    },
    {
      id: "math-a-gcd-lcm-product",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "約数・倍数・互除法",
      title: "最大公約数と最小公倍数の関係",
      formula: tex`a = ga',\ b = gb'\ (\gcd(a',b')=1) \implies l = ga'b',\qquad ab = gl`,
      summary: "2つの自然数の最大公約数をg、最小公倍数をlとすると、互いに素な商 a', b' を使って l = ga'b' かつ積の等式 ab = gl が成り立つ。",
      conditions: "a, bは正の整数。3つ以上の自然数では abc = gl は一般には成り立たない点に注意する。",
      steps: [
        {
          text: "a, bの最大公約数を g とすると、a = ga', b = gb' となる正の整数 a', b' が存在し、gが最大なので a' と b' は互いに素（最大公約数1）である。",
          math: tex`a = ga',\quad b = gb',\quad \gcd(a', b') = 1`
        },
        {
          text: "aとbの公倍数は g·a' と g·b' の両方で割り切れ、a' と b' は互いに素なので最小公倍数 l は ga'b' になる。",
          math: tex`l = ga'b'`
        },
        {
          text: "aとbの積を計算すると ab = (ga')(gb') = g(ga'b') = gl が得られる。",
          math: tex`ab = g \cdot (ga'b') = gl`
        }
      ],
      example: {
        question: "最大公約数が6、最小公倍数が180である2つの自然数 a, b（a < b）の組をすべて求めよ。",
        math: tex`\begin{aligned}
& a = 6a',\ b = 6b'\ (a' < b',\ \gcd(a',b')=1),\quad 6a'b' = 180 \implies a'b' = 30 \\
& (a', b') = (1, 30),\ (2, 15),\ (3, 10),\ (5, 6) \\
& (a, b) = (6, 180),\ (12, 90),\ (18, 60),\ (30, 36)
\end{aligned}`,
        answer: "(6, 180), (12, 90), (18, 60), (30, 36)"
      },
      keywords: "最大公約数 最小公倍数 互いに素 ab=gl GCD LCM 自然数の組"
    },
    {
      id: "math-a-euclidean-division",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "整数の性質",
      title: "整数の除法（除法の原理）と余りによる分類",
      formula: tex`a = bq + r\quad (0 \leqq r < b,\ q, r \in \mathbb{Z})`,
      summary: "任意の整数aを正の整数bで割ると、商qと 0 ≦ r < b を満たす余りrがただ1組に決まる。すべての整数を余りでb通りに分類して証明に使う。",
      conditions: "aは整数（負でもよい）、bは正の整数。余りrは必ず 0 以上 b 未満にとる（例：−7 = 3×(−3) + 2）。",
      steps: [
        {
          text: "数直線上でbの倍数を間隔bで並べると、aは必ずある連続する2つの倍数 bq と b(q+1) の間（bq ≦ a < b(q+1)）に入る。",
          math: tex`bq \leqq a < b(q+1) \implies 0 \leqq a - bq < b`
        },
        {
          text: "r = a − bq とおけば a = bq + r（0 ≦ r < b）が得られ、別の表示 bq'+r' があれば b(q−q') = r'−r の絶対値がb未満ゆえ q = q', r = r' と一意性が示される。"
        },
        {
          text: "整数に関する命題は、n = bk, bk+1, …, bk+(b−1) に場合分けして代入することで証明できる。"
        }
      ],
      example: {
        question: "すべての整数 n について、n² を3で割った余りは0または1であることを示し、n = 10 で確かめよ。",
        math: tex`\begin{aligned}
n = 3k\text{：} & n^2 = 3(3k^2) \quad (\text{余り } 0) \\
n = 3k + 1\text{：} & n^2 = 3(3k^2 + 2k) + 1 \quad (\text{余り } 1) \\
n = 3k + 2\text{：} & n^2 = 3(3k^2 + 4k + 1) + 1 \quad (\text{余り } 1) \\
n = 10\text{：} & 10^2 = 100 = 3 \times 33 + 1 \quad (\text{余り } 1)
\end{aligned}`,
        answer: "余りは常に0または1（n = 10 のとき 100 ÷ 3 = 33 余り 1）"
      },
      keywords: "除法の原理 割り算 商 余り 余りによる分類 剰余類 平方数の余り"
    },
    {
      id: "math-a-modular-arithmetic",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "記数法・合同式",
      title: "合同式とその基本性質",
      formula: tex`a \equiv b \pmod{m} \iff m \mid (a - b),\qquad a^n \equiv b^n \pmod{m}`,
      summary: "2つの整数a, bを正の整数mで割った余りが等しいことを合同式 a ≡ b (mod m) で表す。和・差・積・累乗は等式と同じように計算できる。",
      conditions: "m は正の整数（法）。同じ係数 c を消去するとき、g = gcd(|c|,m) とすれば cx ≡ cy (mod m) と x ≡ y (mod m/g) は同値。法を m のままにして係数を消せる一般条件は g=1。",
      advanced: true,
      steps: [
        {
          text: "a ≡ b (mod m) と c ≡ d (mod m) は、整数 k, l を用いて a − b = mk, c − d = ml と書ける。"
        },
        {
          text: "和・差および積の差を作ると、いずれも m の倍数になるため、和・差・積が保存される。",
          math: tex`\begin{aligned}
(a \pm c) - (b \pm d) &= m(k \pm l) \implies a \pm c \equiv b \pm d \pmod{m} \\
ac - bd &= (a-b)c + b(c-d) = m(kc + bl) \implies ac \equiv bd \pmod{m}
\end{aligned}`
        },
        {
          text: "積の性質を繰り返し用いると、任意の正の整数nについて累乗 a^n ≡ b^n (mod m) が成り立ち、大きな累乗の余りを簡潔に計算できる。"
        }
      ],
      example: {
        question: "3¹⁰⁰ を7で割った余りを合同式を用いて求めよ。",
        math: tex`\begin{aligned}
3^3 &= 27 = 7 \times 4 - 1 \equiv -1 \pmod{7} \\
3^{100} &= (3^3)^{33} \cdot 3 \equiv (-1)^{33} \cdot 3 = -3 \equiv 4 \pmod{7}
\end{aligned}`,
        answer: "4"
      },
      keywords: "合同式 mod 法 余り 累乗の余り 剰余 発展"
    },
    {
      id: "math-euclidean-gcd",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "約数・倍数・互除法",
      title: "ユークリッドの互除法（最大公約数の計算）",
      formula: tex`a = bq + r\ (0 \leqq r < b) \implies \gcd(a, b) = \gcd(b, r)`,
      summary: "2つの自然数の最大公約数は、大きい数を小さい数で割った余りと小さい数の最大公約数に等しい。割り切れるまで繰り返すのがユークリッドの互除法である。",
      conditions: "a, bは正の整数。素因数分解しにくい大きな数でも高速に最大公約数を求められ、逆算すれば一次不定方程式の特殊解も得られる。",
      steps: [
        {
          text: "a = bq + r と表すと、aとbの任意の公約数dは r = a − bq を割り切るから、bとrの公約数でもある。",
          math: tex`d \mid a \text{ かつ } d \mid b \implies d \mid (a - bq) = r`
        },
        {
          text: "逆にbとrの任意の公約数d'は a = bq + r を割り切るから、aとbの公約数でもある。よって公約数の集合が完全に一致し、最大公約数も等しい。",
          math: tex`\gcd(a, b) = \gcd(b, r)`
        },
        {
          text: "余りrは割る数bより真に小さくなるため、割り算を繰り返すと有限回で余りが0になり、その直前の0でない余りが最大公約数である。"
        }
      ],
      example: {
        question: "ユークリッドの互除法を用いて、1071と1029の最大公約数を求めよ。",
        math: tex`\begin{aligned}
1071 &= 1029 \times 1 + 42 \\
1029 &= 42 \times 24 + 21 \\
42 &= 21 \times 2 + 0 \implies \gcd(1071, 1029) = 21
\end{aligned}`,
        answer: "21"
      },
      keywords: "ユークリッドの互除法 互除法 最大公約数 gcd 割り算 余り 互いに素"
    },
    {
      id: "math-a-diophantine",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "約数・倍数・互除法",
      title: "一次不定方程式の整数解と一般解",
      formula: tex`ax + by = c\ (\gcd(a,b)=1) \implies x = x_0 + bk,\quad y = y_0 - ak\quad (k \in \mathbb{Z})`,
      summary: "互いに素な整数a, bに対する一次不定方程式 ax + by = c は、互除法などで特殊解を1組見つけ、辺々を引いて互いに素の性質を使うことで全整数解（一般解）が求まる。",
      conditions: "a, b, cは整数。一般には gcd(a, b) が c を割り切るときに限り整数解が存在し、両辺を gcd(a, b) で割ってから互いに素な形にして解く。",
      steps: [
        {
          text: "ユークリッドの互除法を逆にたどる（または小さい係数なら観察する）ことで、ax₀ + by₀ = c を満たす特殊解 (x₀, y₀) を1組見つける。",
          math: tex`ax_0 + by_0 = c`
        },
        {
          text: "元の方程式から特殊解の等式を辺々引いて、定数項 c を消去する。",
          math: tex`a(x - x_0) + b(y - y_0) = 0 \implies a(x - x_0) = -b(y - y_0)`
        },
        {
          text: "aとbは互いに素なので、x − x₀ はbの倍数でなければならず、整数kを用いて x − x₀ = bk とおける。これを代入して一般解を得る。",
          math: tex`x - x_0 = bk,\quad y - y_0 = -ak \implies x = x_0 + bk,\quad y = y_0 - ak\quad (k \in \mathbb{Z})`
        }
      ],
      example: {
        question: "一次不定方程式 7x + 5y = 1 のすべての整数解を求めよ。",
        math: tex`\begin{aligned}
&\text{互除法：} 7 = 5 \times 1 + 2,\quad 5 = 2 \times 2 + 1 \\
&1 = 5 - 2 \times 2 = 5 - 2(7 - 5 \times 1) = 7(-2) + 5(3) \implies \text{特殊解 } (-2, 3) \\
&7(x + 2) + 5(y - 3) = 0 \implies 7(x + 2) = -5(y - 3) \\
&\text{7と5は互いに素より } x + 2 = 5k,\ y - 3 = -7k \implies x = 5k - 2,\ y = -7k + 3\ (k \in \mathbb{Z})
\end{aligned}`,
        answer: "x = 5k − 2, y = −7k + 3（kは整数）"
      },
      keywords: "一次不定方程式 互除法 整数解 一般解 特殊解 互いに素 ユークリッドの互除法 ベズーの等式"
    },
    {
      id: "math-a-radix",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "記数法・合同式",
      title: "n進法（記数法）の位取りと変換",
      formula: tex`(a_k a_{k-1}\cdots a_1 a_0)_{(n)} = \sum_{i=0}^{k} a_i n^i\quad (0 \leqq a_i \leqq n-1)`,
      summary: "n個集まるごとに1つ上の位に繰り上がる表し方がn進法である。n進法→10進法はnの累乗展開、10進法→n進法はnでの連続割り算の余りから求める。",
      conditions: "底（基数）nは2以上の整数、各桁の数字 aᵢ は 0 ≦ aᵢ ≦ n−1 の整数。小数部も n⁻¹ (=1/n), n⁻² (=1/n²), … の位取りで表せる。",
      steps: [
        {
          text: "n進法の各位の重みは右から順に n⁰ (=1), n¹, n², …, n^k なので、各桁の数字に重みを掛けて足すと10進法に変換できる。",
          math: tex`(a_k \cdots a_1 a_0)_{(n)} = a_k n^k + \cdots + a_1 n + a_0`
        },
        {
          text: "逆に10進法の整数Nをnで割った余りは1の位 a₀ に等しく、商をさらにnで割った余りが a₁ になる。",
          math: tex`N = n(a_k n^{k-1} + \cdots + a_1) + a_0`
        },
        {
          text: "商が0になるまでnで割り続け、得られた余りを下から逆順に並べるとn進法表示が完成する。"
        }
      ],
      example: {
        question: "(1) 2進数 10110_(2) を10進法で表せ。(2) 10進数の 45 を2進法で表せ。",
        math: tex`\begin{aligned}
(1)\ & 1\cdot 2^4 + 0\cdot 2^3 + 1\cdot 2^2 + 1\cdot 2^1 + 0\cdot 2^0 = 16 + 4 + 2 = 22 \\
(2)\ & 45 = 2 \cdot 22 + 1,\ 22 = 2 \cdot 11 + 0,\ 11 = 2 \cdot 5 + 1,\ 5 = 2 \cdot 2 + 1,\ 2 = 2 \cdot 1 + 0,\ 1 = 2 \cdot 0 + 1 \\
     & \implies 101101_{(2)}
\end{aligned}`,
        answer: "(1) 22　(2) 101101_(2)"
      },
      keywords: "記数法 n進法 2進法 10進法 位取り 変換 基数 進数"
    },
    {
      id: "math-a-divisibility-tests",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "記数法・合同式",
      title: "10進法の倍数判定法（3・4・8・9・11の倍数）",
      formula: tex`N = \sum_{i=0}^{k} a_i 10^i \equiv \sum_{i=0}^{k} a_i \pmod{3, 9},\qquad N \equiv \sum_{i=0}^{k} (-1)^i a_i \pmod{11}`,
      summary: "10進展開と余りの性質から、3・9の倍数は各位の和、4・8の倍数は下2桁・下3桁、11の倍数は各位の交代和で素早く判定できる。",
      conditions: "a₀（一の位）, a₁（十の位）, …, aₖ は0〜9の整数。2の倍数は一の位が偶数、5の倍数は一の位が0または5。",
      steps: [
        {
          text: "10 = 9 + 1 より 10^i ≡ 1^i = 1 (mod 3, 9) がすべての i ≧ 0 で成り立つ。したがって N と各位の和の余りは一致する。",
          math: tex`N = \sum_{i=0}^{k} a_i 10^i \equiv \sum_{i=0}^{k} a_i \pmod{3, 9}`
        },
        {
          text: "100 = 4×25、1000 = 8×125 はそれぞれ4の倍数・8の倍数なので、百の位以上（千の位以上）を無視して下2桁（下3桁）だけで4（8）の倍数を判定できる。",
          math: tex`10^2 \equiv 0 \pmod{4},\qquad 10^3 \equiv 0 \pmod{8}`
        },
        {
          text: "10 = 11 − 1 より 10^i ≡ (−1)^i (mod 11) となるため、奇数桁と偶数桁の和の差が11の倍数（0を含む）なら11の倍数である。",
          math: tex`N \equiv a_0 - a_1 + a_2 - a_3 + \cdots \pmod{11}`
        }
      ],
      example: {
        question: "4桁の整数 53a2 が (1) 4の倍数、(2) 9の倍数、(3) 11の倍数となるような1桁の整数 a（0 ≦ a ≦ 9）をそれぞれ求めよ。",
        math: tex`\begin{aligned}
(1)\ & \text{下2桁 } 10a + 2 \text{ が4の倍数} \implies a = 1, 3, 5, 7, 9 \\
(2)\ & 5 + 3 + a + 2 = 10 + a \equiv 0 \pmod{9} \implies a = 8 \\
(3)\ & (2 + 3) - (a + 5) = -a \equiv 0 \pmod{11} \implies a = 0
\end{aligned}`,
        answer: "(1) a = 1, 3, 5, 7, 9　(2) a = 8　(3) a = 0"
      },
      keywords: "倍数判定法 3の倍数 4の倍数 8の倍数 9の倍数 11の倍数 各位の和 10進法"
    },
    {
      id: "math-a-space-grid",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "図形の性質",
      title: "座標による位置の表現（平面・空間座標と格子距離）",
      formula: tex`d_{\mathrm{E}} = \sqrt{(x_2-x_1)^2 + (y_2-y_1)^2 + (z_2-z_1)^2},\qquad d_{\mathrm{M}} = |x_2-x_1| + |y_2-y_1|`,
      summary: "空間の点の位置は互いに直交する3軸の座標 (x, y, z) で一意に表せる。直線距離は三平方の定理の2段階適用で、格子路の最短距離は各成分差の和で求まる。",
      conditions: "空間座標の2点 A(x₁, y₁, z₁), B(x₂, y₂, z₂) に対するユークリッド距離 d_E と、碁盤の目上の2点間のマンハッタン距離（格子距離）d_M。",
      steps: [
        {
          text: "直方体の対角線として2点 A(x₁, y₁, z₁) と B(x₂, y₂, z₂) を見ると、3辺の長さは |x₂−x₁|, |y₂−y₁|, |z₂−z₁| である。"
        },
        {
          text: "底面の対角線の2乗 (x₂−x₁)² + (y₂−y₁)² に高さの2乗 (z₂−z₁)² を加えて三平方の定理を適用すると空間の2点間距離が求まる。",
          math: tex`AB = \sqrt{(x_2-x_1)^2 + (y_2-y_1)^2 + (z_2-z_1)^2}`
        },
        {
          text: "碁盤の目の道路など格子線に沿って移動するときの最短距離は、横移動 |x₂−x₁| と縦移動 |y₂−y₁| の和になる。"
        }
      ],
      example: {
        question: "(1) 空間の2点 A(1, 2, 0), B(3, 5, 6) の直線距離を求めよ。(2) 平面の格子線上で P(1, 2) から Q(5, 7) へ進む最短距離を求めよ。",
        math: tex`\begin{aligned}
(1)\ & AB = \sqrt{(3-1)^2 + (5-2)^2 + (6-0)^2} = \sqrt{4 + 9 + 36} = \sqrt{49} = 7 \\
(2)\ & d_{\mathrm{M}} = |5-1| + |7-2| = 4 + 5 = 9
\end{aligned}`,
        answer: "(1) 7　(2) 9"
      },
      keywords: "空間座標 座標による位置の表現 2点間の距離 格子点 マンハッタン距離 3次元"
    },
    {
      id: "math-a-takeaway-game",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "整数の性質",
      title: "石取りゲームの必勝法（余りと不変量）",
      formula: tex`N \equiv r \pmod{k+1}\ (1 \leqq r \leqq k) \implies \text{先手が } r \text{ 個取れば必勝}`,
      summary: "1回に1〜k個ずつ取って最後の石を取った人が勝つゲームでは、残りの個数を (k+1) の倍数にして相手に渡すことで必勝戦略が構成できる。",
      conditions: "総数N、1回に取れる最大個数kはいずれも正の整数。Nが k+1 の倍数（r = 0）のときは後手必勝、それ以外は先手必勝になる。",
      steps: [
        {
          text: "手番を迎えたときに残り0個なら、直前に相手が最後の石を取って勝っているので負け状態。残り1〜k個なら全部取って勝てる。残りk+1個ならどの手でも相手に1〜k個を残すため負け状態になる。"
        },
        {
          text: "一般に相手に (k+1) の倍数の石を渡せば、相手が x 個（1 ≦ x ≦ k）取った直後に自分が (k+1−x) 個取ることで、再び (k+1) の倍数に戻せる（不変量の維持）。",
          math: tex`x + (k + 1 - x) = k + 1\quad (1 \leqq k + 1 - x \leqq k)`
        },
        {
          text: "よって最初の総数 N を k+1 で割った余り r が 1 ≦ r ≦ k なら先手が最初にr個取って必勝、r = 0 なら後手必勝となる。"
        }
      ],
      example: {
        question: "23個の石から2人が交互に1個以上3個以下を取り、最後の石を取った人が勝ちとする。先手・後手のどちらが必勝か、また最初の一手を求めよ。",
        math: tex`k = 3 \implies k + 1 = 4,\qquad 23 = 4 \times 5 + 3`,
        answer: "先手必勝。最初に3個取って残り20個（4の倍数）にし、以降は相手がx個取るたびに 4−x 個取ればよい"
      },
      keywords: "石取りゲーム 必勝法 ゲーム パズル 余り 倍数 不変量 逆算"
    },
    {
      id: "math-a-shadow-survey",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "図形の性質",
      title: "相似を利用した間接測量（影と比率）",
      formula: tex`H : h = L : l \implies H = \frac{L}{l}\,h`,
      summary: "直接測れない建物や木の高さも、太陽光線の平行性から生じる相似な直角三角形の対応辺の比を用いて間接的に測量できる。",
      conditions: "Hは求める対象の高さ、Lはその影の長さ、hは基準棒の高さ、lはその影の長さ（すべて同じ単位の正の実数、水平な地面上で同時刻に測定）。",
      steps: [
        {
          text: "太陽は極めて遠いため太陽光線は平行とみなせ、地面に垂直な対象物・基準棒とそれぞれの影は、2組の角（90°と太陽の仰角）が等しい相似な直角三角形をつくる。"
        },
        {
          text: "対応する辺の長さの比が等しいことから、高さの比と影の長さの比が一致する。",
          math: tex`H : h = L : l`
        },
        {
          text: "比例式を解いて対象の高さ H を求める。鏡の反射や目の高さからの視準による測量も同様に相似比で計算できる。",
          math: tex`H = \frac{L}{l}\,h`
        }
      ],
      example: {
        question: "地面に垂直に立てた長さ1.5 mの棒の影の長さが1.2 mのとき、同時に測った校舎の影の長さが10 mであった。校舎の高さを求めよ。",
        math: tex`H : 1.5 = 10 : 1.2 \implies H = \frac{10}{1.2} \times 1.5 = \frac{15}{1.2} = 12.5\text{（m）}`,
        answer: "12.5 m"
      },
      keywords: "相似 測量 間接測量 影の長さ 比例式 太陽光線 数学と人間の活動"
    }
  );
}

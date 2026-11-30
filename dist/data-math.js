"use strict";
{
  const tex = String.raw;
  (globalThis.FormulaData ??= []).push(
    {
      id: "math-polynomial-operations",
      subject: "math",
      level: "high",
      course: "math-1",
      unit: "数と式",
      title: "整式の計算・3乗の公式とたすき掛け因数分解",
      formula: tex`acx^2 + (ad+bc)x + bd = (ax+b)(cx+d),\quad a^3 \pm b^3 = (a \pm b)(a^2 \mp ab + b^2)`,
      summary: "複数の文字を含む整式は次数の低い文字で降べきの順に整理し、3乗の公式やたすき掛けを使って展開・因数分解する。",
      conditions: "a, b, c, d は実数または整式。複号同順で、a³ + b³ は (a+b)(a²-ab+b²)、a³ - b³ は (a-b)(a²+ab+b²) に対応する。",
      steps: [
        {
          text: "まず共通因数をくくり出し、多変数の整式は最も次数の低い文字に着目して降べきの順に並べる。"
        },
        {
          text: "2次式 acx² + (ad+bc)x + bd は、積が ac になる組 (a, c) と積が bd になる組 (b, d) をたすき掛けして和が ad+bc となる組を探す。",
          math: tex`(ax+b)(cx+d) = acx^2 + (ad+bc)x + bd`
        },
        {
          text: "3乗の和・差は2乗の形と符号の位置に注意し、1次因数の符号を先頭に、2次因数の ab の項は逆符号にする。",
          math: tex`\begin{aligned} a^3 + b^3 &= (a+b)(a^2 - ab + b^2) \\ a^3 - b^3 &= (a-b)(a^2 + ab + b^2) \end{aligned}`
        },
        {
          text: "展開して元の式と一致するかを検算し、これ以上有理数の範囲で因数分解できないことを確認する。"
        }
      ],
      example: {
        question: "整式 6x² + 11x + 3 をたすき掛けを用いて因数分解せよ。",
        math: tex`\begin{aligned} 6 &= 2 \times 3,\quad 3 = 3 \times 1 \\ 2 \cdot 1 + 3 \cdot 3 &= 2 + 9 = 11 \\ 6x^2 + 11x + 3 &= (2x+3)(3x+1) \end{aligned}`,
        answer: "(2x + 3)(3x + 1)。"
      },
      keywords: "整式 多項式 展開 因数分解 たすき掛け 3乗 立方 降べきの順 共通因数 数と式"
    },
    {
      id: "math-real-number-decimals",
      subject: "math",
      level: "high",
      course: "math-1",
      unit: "数と式",
      title: "実数の分類・循環小数と絶対値",
      formula: tex`0.\dot{a}_1\cdots\dot{a}_k = \frac{a_1\cdots a_k}{10^k - 1},\qquad |a| = \begin{cases} a & (a \ge 0) \\ -a & (a < 0) \end{cases}`,
      summary: "実数は有理数（整数・有限小数・循環小数）と無理数（循環しない無限小数）に分類され、原点からの距離は絶対値 |a| で表す。",
      conditions: "有理数は互いに素な整数 m, n (n≠0) を用いて m/n と表される数。絶対値 |a| は常に 0 以上であり、数直線上で原点と点 a の距離を表す。",
      steps: [
        {
          text: "既約分数 m/n は、分母 n の素因数が 2 と 5 だけのとき有限小数になり、それ以外の素因数を含むとき循環小数になる。"
        },
        {
          text: "循環小数を x とおき、循環節の桁数 k に応じて 10^k 倍した式から元の式を引くと、小数部分が消去されて分数で表せる。",
          math: tex`10^k x - x = (10^k - 1)x`
        },
        {
          text: "絶対値 |A| を外すときは、中身の符号が 0 以上か負かで場合分けする。特に √(a²) = |a| であることに注意する。",
          math: tex`\sqrt{a^2} = |a| = \begin{cases} a & (a \ge 0) \\ -a & (a < 0) \end{cases}`
        }
      ],
      example: {
        question: "循環小数 0.272727…（循環節 27）を既約分数で表せ。",
        math: tex`\begin{aligned} x &= 0.272727\dots \\ 100x &= 27.272727\dots \\ 99x &= 27 \implies x = \frac{27}{99} = \frac{3}{11} \end{aligned}`,
        answer: "3/11。"
      },
      keywords: "実数 有理数 無理数 有限小数 循環小数 分数 絶対値 数直線 平方根"
    },
    {
      id: "math-radical-rationalization",
      subject: "math",
      level: "high",
      course: "math-1",
      unit: "数と式",
      title: "分母の有理化と二重根号の外し方",
      formula: tex`\frac{1}{\sqrt{a} \pm \sqrt{b}} = \frac{\sqrt{a} \mp \sqrt{b}}{a - b},\qquad \sqrt{(a+b) \pm 2\sqrt{ab}} = \sqrt{a} \pm \sqrt{b}`,
      summary: "和と差の積で分母の根号を消す有理化と、完全平方 (√a ± √b)² の形を作って二重根号を外す計算の基本公式。",
      conditions: "a > b > 0 とする。有理化では a ≠ b。二重根号で引き算の形 √((a+b) - 2√(ab)) を外すときは、結果が正になるよう必ず大きい方 √a を前に置く。",
      steps: [
        {
          text: "分母が √a ± √b の形なら、符号を変えた共役な式 √a ∓ √b を分母と分子に掛けて (x+y)(x-y) = x² - y² を利用する。",
          math: tex`\frac{1}{\sqrt{a}+\sqrt{b}} = \frac{\sqrt{a}-\sqrt{b}}{(\sqrt{a}+\sqrt{b})(\sqrt{a}-\sqrt{b})} = \frac{\sqrt{a}-\sqrt{b}}{a-b}`
        },
        {
          text: "二重根号は、内側の根号の前に係数 2 がある形 √(p ± 2√q) をまず作る（2 がなければ中へ入れたり 2/2 を掛けたりして調整する）。"
        },
        {
          text: "和が p = a+b、積が q = ab となる正の数 a, b（a > b）を見つければ、根号の中が (√a ± √b)² と書ける。",
          math: tex`\sqrt{(a+b) \pm 2\sqrt{ab}} = \sqrt{(\sqrt{a} \pm \sqrt{b})^2} = \sqrt{a} \pm \sqrt{b} \quad (a > b > 0)`
        }
      ],
      example: {
        question: "2 / (√5 - √3) の分母を有理化し、さらに √(7 + 2√10) の二重根号を外せ。",
        math: tex`\begin{aligned} \frac{2}{\sqrt{5}-\sqrt{3}} &= \frac{2(\sqrt{5}+\sqrt{3})}{(\sqrt{5})^2 - (\sqrt{3})^2} = \frac{2(\sqrt{5}+\sqrt{3})}{2} = \sqrt{5}+\sqrt{3} \\ \sqrt{7 + 2\sqrt{10}} &= \sqrt{(5+2) + 2\sqrt{5 \cdot 2}} = \sqrt{5} + \sqrt{2} \end{aligned}`,
        answer: "有理化の結果は √5 + √3、二重根号を外した結果は √5 + √2。"
      },
      keywords: "有理化 分母の有理化 二重根号 根号 ルート 無理数 共役"
    },
    {
      id: "math-linear-inequality-system",
      subject: "math",
      level: "high",
      course: "math-1",
      unit: "数と式",
      title: "一次不等式と連立不等式の解法",
      formula: tex`A < B < C \iff \begin{cases} A < B \\ B < C \end{cases},\qquad c < 0 \text{ のとき } a < b \iff ac > bc`,
      summary: "不等式の両辺に負の数を掛けたり割ったりすると不等号の向きが反転する。連立不等式は数直線上で共通範囲を求める。",
      conditions: "a, b, c は実数。A < B < C の形は必ず A < B かつ B < C の2つの不等式に分ける（A < C だけでは元の条件と同値にならない）。",
      steps: [
        {
          text: "文字を含む項を左辺、定数項を右辺へ移項して ax < b の形に整理する。加減や正の数の乗除では不等号の向きは変わらない。"
        },
        {
          text: "両辺を x の係数 a で割る。このとき a < 0 ならば不等号の向きが逆転する。",
          math: tex`ax < b \implies \begin{cases} x < \dfrac{b}{a} & (a > 0) \\ x > \dfrac{b}{a} & (a < 0) \end{cases}`
        },
        {
          text: "連立不等式はそれぞれの不等式を解き、数直線上に範囲を図示してすべてを満たす共通部分（重なった範囲）を読み取る。端点の白丸（<, >）と黒丸（≦, ≧）を区別する。"
        }
      ],
      example: {
        question: "連立不等式 2x - 1 < x + 4 ≦ 3x + 2 を解け。",
        math: tex`\begin{aligned} 2x - 1 < x + 4 &\implies x < 5 \\ x + 4 \le 3x + 2 &\implies 2 \le 2x \implies 1 \le x \\ \text{共通範囲: } & 1 \le x < 5 \end{aligned}`,
        answer: "1 ≦ x < 5。"
      },
      keywords: "一次不等式 連立不等式 不等号 反転 共通範囲 数直線"
    },
    {
      id: "math-absolute-inequality",
      subject: "math",
      level: "high",
      course: "math-1",
      unit: "数と式",
      title: "絶対値を含む方程式・不等式",
      formula: tex`|X| < a \iff -a < X < a,\qquad |X| > a \iff X < -a \text{ または } X > a \quad (a > 0)`,
      summary: "絶対値記号 |X| を原点からの距離として捉えると、定数 a (>0) との比較は直接外せる。外に文字がある場合は符号で場合分けして解く。",
      conditions: "定数 a > 0 が必要。a ≦ 0 のときは定義に戻って判定する。絶対値の外に変数 x がある場合は |X| の中身が 0 以上か負かで場合分けし、各条件との共通範囲の和をとる。",
      steps: [
        {
          text: "|X| = a (a > 0) は原点からの距離が a であるから X = ±a となる。"
        },
        {
          text: "|X| < a は原点からの距離が a 未満なので挟まれた区間 -a < X < a、|X| > a は外側なので X < -a または X > a となる。",
          math: tex`|X| \le a \iff -a \le X \le a,\qquad |X| \ge a \iff X \le -a \text{ または } X \ge a`
        },
        {
          text: "右辺にも変数 x がある場合や絶対値が複数ある場合は、中身が 0 になる点で数直線を区切って場合分けし、各場合で得た解と場合分け条件の共通部分を最後にすべて合わせる。"
        }
      ],
      example: {
        question: "絶対値を含む不等式 |2x - 3| < 5 を解け。",
        math: tex`\begin{aligned} |2x - 3| < 5 &\iff -5 < 2x - 3 < 5 \\ &\iff -2 < 2x < 8 \\ &\iff -1 < x < 4 \end{aligned}`,
        answer: "-1 < x < 4。"
      },
      keywords: "絶対値 不等式 方程式 場合分け 距離 数直線"
    },
    {
      id: "math-logic-implication",
      subject: "math",
      level: "high",
      course: "math-1",
      unit: "集合と論証",
      title: "命題の真偽・必要条件と十分条件",
      formula: tex`(p \implies q \text{ が真}) \iff P \subset Q,\qquad (p \iff q) \iff P = Q`,
      summary: "命題「p ならば q」の真偽は真理集合の包含関係 P ⊂ Q と一致する。矢印が出る側が十分条件、受ける側が必要条件である。",
      conditions: "P, Q は条件 p, q を満たす要素全体の集合（真理集合）。p ⇒ q が偽であることを示すには、p を満たすが q を満たさない反例を1つ挙げればよい。",
      steps: [
        {
          text: "2つの向き「p ⇒ q」と「q ⇒ p」の真偽をそれぞれ独立に調べる。成り立たない向きは具体的な反例を1つ見つけて確認する。"
        },
        {
          text: "真理集合 P, Q を数直線やベン図に描くと、P が Q の内側に完全に含まれるとき (P ⊂ Q) のみ p ⇒ q は真となる。",
          math: tex`P \subset Q \iff \text{「} p \text{ は } q \text{ の十分条件、} q \text{ は } p \text{ の必要条件」}`
        },
        {
          text: "双方向とも真 (P = Q) なら必要十分条件（同値）、p ⇒ q のみ真なら十分条件だが必要条件ではない、q ⇒ p のみ真なら必要条件だが十分条件ではないと結論する。"
        }
      ],
      example: {
        question: "実数 x について、「x > 2」は「x² > 4」であるための何条件か答えよ。",
        math: tex`\begin{aligned} x > 2 \implies x^2 > 4 &:\ \text{真} \\ x^2 > 4 \implies x > 2 &:\ \text{偽（反例 } x = -3\text{）} \end{aligned}`,
        answer: "十分条件であるが、必要条件ではない。"
      },
      keywords: "命題 必要条件 十分条件 必要十分条件 同値 真理集合 包含関係 反例 論証"
    },
    {
      id: "math-de-morgan",
      subject: "math",
      level: "high",
      course: "math-1",
      unit: "数と集合",
      title: "ド・モルガンの法則",
      formula: tex`\overline{A \cup B} = \overline{A} \cap \overline{B},\qquad \overline{A \cap B} = \overline{A} \cup \overline{B}`,
      summary: "和集合・共通部分の補集合は、それぞれの補集合をとって ∪ と ∩ を入れ替えたものと等しい。条件の否定（「かつ」「または」の反転）にもそのまま対応する。",
      conditions: "全体集合 U の部分集合 A, B について成り立つ。バー（上線）は補集合を表す。論理では「p または q」の否定が「p でない かつ q でない」に対応する。",
      steps: [
        {
          text: "要素 x が A ∪ B に属さないことは、「x ∈ A または x ∈ B」が成り立たないこと、すなわち「x ∉ A かつ x ∉ B」を意味する。",
          math: tex`x \in \overline{A \cup B} \iff x \notin A \text{ かつ } x \notin B \iff x \in \overline{A} \cap \overline{B}`
        },
        {
          text: "同様に、x が A ∩ B に属さないことは「x ∈ A かつ x ∈ B」でないこと、すなわち「x ∉ A または x ∉ B」を意味する。",
          math: tex`x \in \overline{A \cap B} \iff x \notin A \text{ または } x \notin B \iff x \in \overline{A} \cup \overline{B}`
        },
        {
          text: "ベン図で斜線を引いて確かめると、長いバーを切ると ∪ と ∩ がひっくり返る規則として視覚的に確認できる。"
        }
      ],
      example: {
        question: "全体集合 U = {1, 2, 3, 4, 5, 6}、部分集合 A = {1, 2, 3}、B = {2, 4, 6} のとき、Aの補集合とBの補集合の共通部分（Ā ∩ B̄）を求めよ。",
        math: tex`\begin{aligned} A \cup B &= \{1, 2, 3, 4, 6\} \\ \overline{A} \cap \overline{B} &= \overline{A \cup B} = \{5\} \end{aligned}`,
        answer: "{5}。"
      },
      keywords: "ド・モルガン ドモルガン 補集合 和集合 共通部分 否定 かつ または 集合"
    },
    {
      id: "math-set-operations-elements",
      subject: "math",
      level: "high",
      course: "math-1",
      unit: "数と集合",
      title: "集合の包含関係・和集合・共通部分・補集合",
      formula: tex`A \cup B = \{x \mid x \in A \text{ または } x \in B\},\quad A \cap B = \{x \mid x \in A \text{ かつ } x \in B\},\quad \overline{A} = \{x \in U \mid x \notin A\}`,
      summary: "集合と要素の帰属 (∈)、部分集合の包含 (⊂)、和集合 (∪)、共通部分 (∩)、補集合の基本記号と演算を整理する。",
      conditions: "U は全体集合、∅ は要素を1つももたない空集合。すべての集合 A に対して ∅ ⊂ A かつ A ⊂ A が成り立つ。",
      steps: [
        {
          text: "要素 a が集合 A に属するとき a ∈ A、集合 A のすべての要素が集合 B に属するとき A ⊂ B（部分集合）と書く。"
        },
        {
          text: "共通部分 A ∩ B は「A と B の両方に属する要素」、和集合 A ∪ B は「A と B の少なくとも一方に属する要素」の集まりである。",
          math: tex`A \cap \overline{A} = \emptyset,\qquad A \cup \overline{A} = U,\qquad \overline{\overline{A}} = A`
        },
        {
          text: "具体的な数や範囲の集合では、要素を書き並べるか数直線・ベン図に描いて重複や漏れがないよう整理する。"
        }
      ],
      example: {
        question: "全体集合 U = {1, 2, 3, 4, 5, 6, 7, 8}、A = {2, 4, 6, 8}、B = {3, 6} のとき、A ∩ B、A ∪ B、Ā ∩ B を求めよ。",
        math: tex`\begin{aligned} A \cap B &= \{6\} \\ A \cup B &= \{2, 3, 4, 6, 8\} \\ \overline{A} &= \{1, 3, 5, 7\} \implies \overline{A} \cap B = \{3\} \end{aligned}`,
        answer: "A ∩ B = {6}、A ∪ B = {2, 3, 4, 6, 8}、Ā ∩ B = {3}。"
      },
      keywords: "集合 要素 部分集合 包含 和集合 共通部分 補集合 空集合 ベン図"
    },
    {
      id: "math-quantified-conditions",
      subject: "math",
      level: "high",
      course: "math-1",
      unit: "集合と論証",
      title: "逆・対偶・背理法と全称・存在命題の否定",
      formula: tex`(p \implies q) \iff (\overline{q} \implies \overline{p}),\qquad \overline{\text{「すべての } x \text{ で } p(x)\text{」}} \iff \text{「ある } x \text{ で } \overline{p(x)}\text{」}`,
      summary: "元の命題と対偶は必ず真偽が一致する。直接証明しにくい命題は対偶証明法や背理法を用い、「すべて」と「ある」の否定は互いに切り替わる。",
      conditions: "命題 p ⇒ q に対し、逆は q ⇒ p、裏は p̄ ⇒ q̄、対偶は q̄ ⇒ p̄。逆と裏は元の命題と真偽が一致するとは限らない。",
      steps: [
        {
          text: "真理集合で見ると P ⊂ Q は補集合の包含 Q̄ ⊂ P̄ と同値であるため、命題 p ⇒ q とその対偶 q̄ ⇒ p̄ の真偽は常に一致する。",
          math: tex`P \subset Q \iff \overline{Q} \subset \overline{P}`
        },
        {
          text: "背理法では、示したい命題が成り立たないと仮定して論理を推し進め、既知の事実や仮定との矛盾を導くことで元の命題の正しさを示す。"
        },
        {
          text: "条件を含む文を否定するとき、「すべての x について p」の否定は「ある x について p でない」、「ある x について p」の否定は「すべての x について p でない」となる。",
          math: tex`\overline{\text{「ある } x \text{ で } p(x)\text{」}} \iff \text{「すべての } x \text{ で } \overline{p(x)}\text{」}`
        }
      ],
      example: {
        question: "命題「整数 n について、n² が偶数ならば n は偶数である」を対偶を用いて証明せよ。",
        math: tex`\begin{aligned} &\text{対偶:「} n \text{ が奇数ならば } n^2 \text{ は奇数である」} \\ &n = 2k+1\ (k\text{ は整数}) \text{ とおくと} \\ &n^2 = (2k+1)^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1 \end{aligned}`,
        answer: "対偶が成り立ち真であるため、元の命題も真である。"
      },
      keywords: "逆 裏 対偶 背理法 否定 すべて ある 全称 存在 命題 証明 論証"
    },
    {
      id: "math-completing-square",
      subject: "math",
      level: "high",
      course: "math-1",
      unit: "二次関数",
      title: "平方完成と放物線の軸・頂点・平行移動",
      formula: tex`y = ax^2 + bx + c = a\left(x + \frac{b}{2a}\right)^2 - \frac{b^2 - 4ac}{4a}`,
      summary: "二次関数を平方完成すると放物線の軸と頂点の座標が一目でわかり、y = ax² をどのように平行移動したグラフかが決まる。",
      conditions: "a ≠ 0 の実数。a > 0 のとき下に凸、a < 0 のとき上に凸。頂点は (-b/(2a), -(b²-4ac)/(4a))、軸は直線 x = -b/(2a)。",
      steps: [
        {
          text: "x² と x の項を x² の係数 a でくくり出す。",
          math: tex`y = a\left(x^2 + \frac{b}{a}x\right) + c`
        },
        {
          text: "かっこ内で x の係数の半分 b/(2a) の2乗を足して引き、2乗の形 (x + b/(2a))² を作る。",
          math: tex`y = a\left\{\left(x + \frac{b}{2a}\right)^2 - \frac{b^2}{4a^2}\right\} + c`
        },
        {
          text: "中かっこを展開して定数項をまとめると標準形 y = a(x - p)² + q が得られ、頂点 (p, q)・軸 x = p と読み取れる。",
          math: tex`y = a(x - p)^2 + q \quad \text{（} y = ax^2 \text{ を } x\text{ 軸方向に } p,\; y\text{ 軸方向に } q \text{ 平行移動）}`
        }
      ],
      example: {
        question: "二次関数 y = 2x² - 8x + 5 を平方完成し、放物線の頂点と軸を求めよ。",
        math: tex`\begin{aligned} y &= 2(x^2 - 4x) + 5 \\ &= 2\{(x - 2)^2 - 4\} + 5 \\ &= 2(x - 2)^2 - 3 \end{aligned}`,
        answer: "頂点は (2, -3)、軸は直線 x = 2。"
      },
      keywords: "平方完成 二次関数 放物線 頂点 軸 標準形 平行移動 グラフ"
    },
    {
      id: "math-quadratic-interval-extrema",
      subject: "math",
      level: "high",
      course: "math-1",
      unit: "二次関数",
      title: "定義域のある二次関数の最大値・最小値",
      formula: tex`y = a(x-p)^2 + q \quad (\alpha \le x \le \beta)\ \text{の最大・最小は軸 } x = p \text{ と区間 } [\alpha, \beta] \text{ の位置関係で決まる}`,
      summary: "制限された定義域での二次関数の最大値・最小値は、放物線の凹凸と「軸が定義域の左・中・右のどこにあるか」「区間の中点よりどちら寄りか」で場合分けする。",
      conditions: "a ≠ 0、定義域 α ≦ x ≦ β。下に凸 (a > 0) では軸に近いほど小さく遠いほど大きい。上に凸 (a < 0) では逆になる。",
      steps: [
        {
          text: "まず平方完成して頂点 (p, q) と軸 x = p、およびグラフの凹凸（a の符号）を確認する。"
        },
        {
          text: "a > 0（下に凸）の最小値は、軸の位置が p < α（左端で最小）、α ≦ p ≦ β（頂点で最小）、β < p（右端で最小）の3通りに分類される。",
          math: tex`\min_{x \in [\alpha, \beta]} f(x) = \begin{cases} f(\alpha) & (p < \alpha) \\ f(p) = q & (\alpha \le p \le \beta) \\ f(\beta) & (\beta < p) \end{cases}`
        },
        {
          text: "a > 0 の最大値は軸から遠い方の端点でとるため、軸 x = p と定義域の中点 (α+β)/2 の大小で比較する。",
          math: tex`\max_{x \in [\alpha, \beta]} f(x) = \begin{cases} f(\beta) & \left(p < \dfrac{\alpha+\beta}{2}\right) \\ f(\alpha) = f(\beta) & \left(p = \dfrac{\alpha+\beta}{2}\right) \\ f(\alpha) & \left(p > \dfrac{\alpha+\beta}{2}\right) \end{cases}`
        }
      ],
      example: {
        question: "二次関数 y = x² - 4x + 1（0 ≦ x ≦ 3）の最大値と最小値を求めよ。",
        math: tex`\begin{aligned} y &= (x - 2)^2 - 3 \quad (\text{軸 } x = 2 \text{ は } 0 \le x \le 3 \text{ 内}) \\ f(2) &= -3,\quad f(0) = 1,\quad f(3) = -2 \end{aligned}`,
        answer: "x = 0 のとき最大値 1、x = 2 のとき最小値 -3。"
      },
      keywords: "二次関数 最大値 最小値 定義域 軸 場合分け 頂点 端点 中点"
    },
    {
      id: "math-quadratic-determine",
      subject: "math",
      level: "high",
      course: "math-1",
      unit: "二次関数",
      title: "条件を満たす二次関数の決定（3つの基本形）",
      formula: tex`y = a(x-p)^2 + q,\qquad y = ax^2 + bx + c,\qquad y = a(x-\alpha)(x-\beta)`,
      summary: "与えられた条件の種類（頂点・軸、通る3点、x 軸との交点）に応じて3つの基本形を使い分けると、少ない計算で二次関数を決定できる。",
      conditions: "いずれも a ≠ 0。未知数は3つ（a, p, q または a, b, c または a, α, β）なので、独立な条件が3つそろえば式が一意に決まる。",
      steps: [
        {
          text: "頂点 (p, q) や軸 x = p、最大・最小の条件があるときは頂点形 y = a(x - p)² + q を設定する。"
        },
        {
          text: "グラフが通る3点の座標が与えられたときは一般形 y = ax² + bx + c に代入して a, b, c の連立方程式を解く。"
        },
        {
          text: "x 軸との交点 (α, 0), (β, 0) が分かっているときは切片形 y = a(x - α)(x - β) とおき、もう1点を代入して a を求める。",
          math: tex`y = a(x-\alpha)(x-\beta)`
        }
      ],
      example: {
        question: "頂点が点 (1, -2) で、点 (3, 6) を通る二次関数を求めよ。",
        math: tex`\begin{aligned} y &= a(x - 1)^2 - 2 \\ 6 &= a(3 - 1)^2 - 2 \implies 4a = 8 \implies a = 2 \\ y &= 2(x - 1)^2 - 2 = 2x^2 - 4x \end{aligned}`,
        answer: "y = 2x² - 4x（または y = 2(x - 1)² - 2）。"
      },
      keywords: "二次関数の決定 頂点形 一般形 切片形 放物線 連立方程式"
    },
    {
      id: "math-discriminant",
      subject: "math",
      level: "high",
      course: "math-1",
      unit: "二次関数",
      title: "二次方程式の判別式と放物線の共有点",
      formula: tex`D = b^2 - 4ac \qquad \left(b = 2b'\text{ のとき } \frac{D}{4} = b'^2 - ac\right)`,
      summary: "二次方程式 ax² + bx + c = 0 の実数解の個数と、放物線 y = ax² + bx + c が x 軸と共有する点の個数は、判別式 D の符号だけで判定できる。",
      conditions: "a, b, c は実数で a ≠ 0。D > 0 なら異なる2つの実数解（2点で交わる）、D = 0 なら重解（x 軸に接する）、D < 0 なら実数解なし（共有点なし）。",
      steps: [
        {
          text: "二次方程式の解の公式で根号の中身に現れる式 b² - 4ac を判別式 D と定義する。",
          math: tex`x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a} = \frac{-b \pm \sqrt{D}}{2a}`
        },
        {
          text: "D > 0 なら √D が正の実数となり異なる2解、D = 0 なら ±√D が消えて重解 x = -b/(2a)、D < 0 なら実数の範囲で解なしとなる。"
        },
        {
          text: "放物線 y = ax² + bx + c の頂点の y 座標は -D/(4a) なので、x 軸との共有点の個数も D の符号と完全に対応する。b が偶数のときは D/4 = b'² - ac を使うと計算が楽になる。",
          math: tex`y = a\left(x + \frac{b}{2a}\right)^2 - \frac{D}{4a}`
        }
      ],
      example: {
        question: "放物線 y = x² - 6x + k が x 軸と異なる 2 点で交わるような定数 k の値の範囲を求めよ。",
        math: tex`\frac{D}{4} = (-3)^2 - 1 \cdot k = 9 - k > 0 \implies k < 9`,
        answer: "k < 9。"
      },
      keywords: "判別式 D b^2-4ac D/4 二次方程式 二次関数 放物線 x軸 共有点 重解 実数解 接する"
    },
    {
      id: "math-quadratic-sign",
      subject: "math",
      level: "high",
      course: "math-1",
      unit: "二次関数",
      title: "二次不等式と放物線のグラフの符号",
      formula: tex`\begin{aligned} (x-\alpha)(x-\beta) > 0 &\iff x < \alpha,\; \beta < x \\ (x-\alpha)(x-\beta) < 0 &\iff \alpha < x < \beta \end{aligned} \quad (\alpha < \beta)`,
      summary: "二次不等式は左辺のグラフ y = ax² + bx + c（a > 0 に揃える）が x 軸より上にあるか下にあるかを読み取って解く。",
      conditions: "まず両辺に必要なら -1 を掛けて x² の係数 a > 0 にする。D ≦ 0（接する・浮いている）のときはグラフを描いて「すべての実数」「解なし」「1点のみ」などを正確に判定する。",
      steps: [
        {
          text: "x² の係数が負なら両辺に -1 を掛けて正にし（不等号の向きも反転）、ax² + bx + c ⋛ 0 (a > 0) の形に整える。"
        },
        {
          text: "ax² + bx + c = 0 を解き、異なる2実数解 α < β があれば、下に凸の放物線が x 軸より上（>0）になる外側 x < α, β < x か、下（<0）になる内側 α < x < β かを選ぶ。"
        },
        {
          text: "D = 0 のときは a(x - α)² ≧ 0、D < 0 のときは常に a(x - p)² + q > 0 となるので、常に正・解なし・x ≠ α などの特殊な解をグラフから読み取る。",
          math: tex`D < 0,\; a > 0 \implies \text{すべての実数 } x \text{ で } ax^2 + bx + c > 0`
        }
      ],
      example: {
        question: "二次不等式 x² - 2x - 8 < 0 を解け。",
        math: tex`x^2 - 2x - 8 = (x + 2)(x - 4) < 0 \implies -2 < x < 4`,
        answer: "-2 < x < 4。"
      },
      keywords: "二次不等式 放物線 グラフ 符号 絶対不等式 すべての実数 解なし"
    },
    {
      id: "math-trig-projection",
      subject: "math",
      level: "high",
      course: "math-1",
      unit: "三角比",
      title: "鋭角・鈍角の三角比の定義と座標・正射影",
      formula: tex`\sin\theta = \frac{y}{r},\qquad \cos\theta = \frac{x}{r},\qquad \tan\theta = \frac{y}{x} \qquad (0^\circ \le \theta \le 180^\circ)`,
      summary: "原点中心・半径 r の半円上の点 P(x, y) を用いて三角比を鈍角まで拡張する。直角三角形では斜辺 r の正射影が x = r cosθ、y = r sinθ となる。",
      conditions: "0° ≦ θ ≦ 180°、r = √(x² + y²) > 0。θ = 90° のときは x = 0 となるため tan 90° は定義されない。鈍角 (90° < θ ≦ 180°) では sinθ ≧ 0、cosθ < 0、tanθ ≦ 0。",
      steps: [
        {
          text: "鋭角 0° < θ < 90° の直角三角形では、斜辺 r、底辺（隣辺）x、高さ（対辺）y に対して sinθ = y/r、cosθ = x/r、tanθ = y/x と定義する。"
        },
        {
          text: "座標平面で原点中心・半径 r の上半円上に角 θ の点 P(x, y) をとると、鋭角の定義を保ったまま 0° ≦ θ ≦ 180° まで拡張できる。",
          math: tex`x = r\cos\theta,\qquad y = r\sin\theta`
        },
        {
          text: "特別角（0°, 30°, 45°, 60°, 90°, 120°, 135°, 150°, 180°）は、半径 r = 1 または 2 の半円上で座標 (x, y) を思い浮かべると符号ミスなく即座に求められる。"
        }
      ],
      example: {
        question: "θ = 120° のとき、sin 120°、cos 120°、tan 120° の値を求めよ。",
        math: tex`\begin{aligned} &\text{半径 } r = 2 \text{ の半円上の点は } P(-1,\; \sqrt{3}) \\ &\sin 120^\circ = \frac{\sqrt{3}}{2},\quad \cos 120^\circ = -\frac{1}{2},\quad \tan 120^\circ = \frac{\sqrt{3}}{-1} = -\sqrt{3} \end{aligned}`,
        answer: "sin 120° = √3/2、cos 120° = -1/2、tan 120° = -√3。"
      },
      keywords: "三角比 sin cos tan サイン コサイン タンジェント 鈍角 半円 座標 正射影 定義"
    },
    {
      id: "math-trig-table-angle",
      subject: "math",
      level: "high",
      course: "math-1",
      unit: "三角比",
      title: "余角・補角の三角比と三角比の表の利用",
      formula: tex`\begin{aligned} \sin(90^\circ - \theta) &= \cos\theta, & \cos(90^\circ - \theta) &= \sin\theta \\ \sin(180^\circ - \theta) &= \sin\theta, & \cos(180^\circ - \theta) &= -\cos\theta \end{aligned}`,
      summary: "余角 (90°-θ) と補角 (180°-θ) の公式を使うと、任意の角の三角比を鋭角や三角比の表に載っている角度に帰着できる。",
      conditions: "余角は 0° ≦ θ ≦ 90°（tan(90°-θ) = 1/tanθ は 0° < θ < 90°）、補角は 0° ≦ θ ≦ 180°（tan(180°-θ) = -tanθ は θ ≠ 90°）。",
      steps: [
        {
          text: "直角三角形の2つの鋭角 θ と 90°-θ は対辺と隣辺が入れ替わるため、sin と cos が互いに入れ替わる。",
          math: tex`\sin(90^\circ - \theta) = \cos\theta,\quad \cos(90^\circ - \theta) = \sin\theta,\quad \tan(90^\circ - \theta) = \frac{1}{\tan\theta}`
        },
        {
          text: "半円上で角 180°-θ の点は、角 θ の点 (x, y) と y 軸に関して対称な点 (-x, y) にあるため、y 座標（sin）は同じ、x 座標（cos）と傾き（tan）は符号が反転する。",
          math: tex`\sin(180^\circ - \theta) = \sin\theta,\quad \cos(180^\circ - \theta) = -\cos\theta,\quad \tan(180^\circ - \theta) = -\tan\theta`
        },
        {
          text: "鈍角の近似値を三角比の表から読むときは、補角公式で 90° 以下の鋭角に変換してから表の値を参照する。"
        }
      ],
      example: {
        question: "三角比の表より sin 25° ≒ 0.4226、cos 25° ≒ 0.9063 であるとき、sin 155°、cos 155°、sin 65° の近似値を求めよ。",
        math: tex`\begin{aligned} \sin 155^\circ &= \sin(180^\circ - 25^\circ) = \sin 25^\circ \approx 0.4226 \\ \cos 155^\circ &= \cos(180^\circ - 25^\circ) = -\cos 25^\circ \approx -0.9063 \\ \sin 65^\circ &= \sin(90^\circ - 25^\circ) = \cos 25^\circ \approx 0.9063 \end{aligned}`,
        answer: "sin 155° ≒ 0.4226、cos 155° ≒ -0.9063、sin 65° ≒ 0.9063。"
      },
      keywords: "三角比の表 余角 補角 90度 180度 鈍角 対称性 角度変換"
    },
    {
      id: "math-trig-identity",
      subject: "math",
      level: "high",
      course: "math-1",
      unit: "三角比",
      title: "三角比の相互関係",
      formula: tex`\tan\theta = \frac{\sin\theta}{\cos\theta},\qquad \sin^2\theta + \cos^2\theta = 1,\qquad 1 + \tan^2\theta = \frac{1}{\cos^2\theta}`,
      summary: "同じ角 θ の sinθ, cosθ, tanθ は3つの恒等式で結ばれており、1つの値が分かれば残りの2つを求めることができる。",
      conditions: "0° ≦ θ ≦ 180°。第1式と第3式は cosθ ≠ 0（すなわち θ ≠ 90°）のときに成り立つ。0° ≦ θ ≦ 180° では常に sinθ ≧ 0 である点に注意する。",
      steps: [
        {
          text: "半円上の点 P(x, y) について三平方の定理 x² + y² = r² の両辺を r² で割ると、第2式が得られる。",
          math: tex`\left(\frac{y}{r}\right)^2 + \left(\frac{x}{r}\right)^2 = 1 \implies \sin^2\theta + \cos^2\theta = 1`
        },
        {
          text: "tanθ = y/x の分母分子を r で割ると、tanθ = sinθ / cosθ が得られる。"
        },
        {
          text: "sin²θ + cos²θ = 1 の両辺を cos²θ (≠ 0) で割ると、tanθ と cosθ を直接つなぐ第3式が導かれる。",
          math: tex`\frac{\sin^2\theta}{\cos^2\theta} + 1 = \frac{1}{\cos^2\theta} \implies 1 + \tan^2\theta = \frac{1}{\cos^2\theta}`
        }
      ],
      example: {
        question: "0° ≦ θ ≦ 180° で cosθ = -3/5 のとき、sinθ と tanθ の値を求めよ。",
        math: tex`\begin{aligned} \sin^2\theta &= 1 - \cos^2\theta = 1 - \frac{9}{25} = \frac{16}{25} \\ \sin\theta \ge 0 &\text{ より } \sin\theta = \frac{4}{5} \\ \tan\theta &= \frac{\sin\theta}{\cos\theta} = \frac{4/5}{-3/5} = -\frac{4}{3} \end{aligned}`,
        answer: "sinθ = 4/5、tanθ = -4/3。"
      },
      keywords: "三角比の相互関係 sin^2+cos^2=1 1+tan^2=1/cos^2 恒等式 鈍角 符号"
    },
    {
      id: "math-sine-rule",
      subject: "math",
      level: "high",
      course: "math-1",
      unit: "図形の計量",
      title: "正弦定理",
      formula: tex`\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R`,
      summary: "三角形の「辺の長さと対角の正弦の比」は一定であり、外接円の直径 2R に等しい。辺の比は sin の比 a : b : c = sin A : sin B : sin C となる。",
      conditions: "△ABC において頂点 A, B, C の対辺の長さをそれぞれ a, b, c、外接円の半径を R とする。",
      steps: [
        {
          text: "A が鋭角のとき、外接円の直径 BA' をとると円周角の定理より ∠A' = A、直径に対する円周角より ∠BCA' = 90° となる。",
          math: tex`a = BC = 2R\sin A' = 2R\sin A \implies \frac{a}{\sin A} = 2R`
        },
        {
          text: "A = 90° のときは辺 BC がそのまま直径 2R となり sin 90° = 1 から成立する。A が鈍角のときは内接四角形の対角の和 180° より ∠A' = 180° - A、sin(180° - A) = sin A なので同じく a = 2R sin A が成り立つ。"
        },
        {
          text: "角 B, C についても同様に示すことで、3組の比がすべて 2R に等しいことが導かれる。「1辺と2角」「外接円半径 R」が関わる問題で威力を発揮する。"
        }
      ],
      example: {
        question: "△ABC で a = 6、A = 30°、B = 45° のとき、外接円の半径 R と辺 b の長さを求めよ。",
        math: tex`\begin{aligned} 2R &= \frac{a}{\sin A} = \frac{6}{\sin 30^\circ} = \frac{6}{1/2} = 12 \implies R = 6 \\ b &= 2R\sin B = 12 \cdot \frac{\sqrt{2}}{2} = 6\sqrt{2} \end{aligned}`,
        answer: "R = 6、b = 6√2。"
      },
      keywords: "正弦定理 外接円 半径 2R 辺の比 sin 三角形 図形の計量"
    },
    {
      id: "math-cosine-rule",
      subject: "math",
      level: "high",
      course: "math-1",
      unit: "図形の計量",
      title: "余弦定理",
      formula: tex`a^2 = b^2 + c^2 - 2bc\cos A,\qquad \cos A = \frac{b^2 + c^2 - a^2}{2bc}`,
      summary: "三平方の定理を一般の三角形へ拡張した定理。2辺とその間の角から残りの1辺を求めるほか、3辺の長さから角の余弦を求めるのに使う。",
      conditions: "△ABC の辺を a, b, c、それぞれの対角を A, B, C とする。A = 90° のとき cos 90° = 0 となり三平方の定理 a² = b² + c² に一致する。",
      steps: [
        {
          text: "頂点 A を原点 (0, 0)、辺 AB を x 軸の正の向きに置くと、点 B は (c, 0)、点 C は (b cos A, b sin A) と座標表示できる。"
        },
        {
          text: "2点 B, C 間の距離の2乗 a² = BC² を座標で計算する。",
          math: tex`\begin{aligned} a^2 &= (b\cos A - c)^2 + (b\sin A - 0)^2 \\ &= b^2(\cos^2 A + \sin^2 A) - 2bc\cos A + c^2 \\ &= b^2 + c^2 - 2bc\cos A \end{aligned}`
        },
        {
          text: "cos A について解いた形 cos A = (b² + c² - a²)/(2bc) は、3辺が既知のときに角の鋭鈍や正確な角度を求めるときに使う。"
        }
      ],
      example: {
        question: "△ABC で b = 5、c = 8、A = 60° のとき、辺 a の長さを求めよ。",
        math: tex`\begin{aligned} a^2 &= 5^2 + 8^2 - 2 \cdot 5 \cdot 8 \cos 60^\circ \\ &= 25 + 64 - 80 \cdot \frac{1}{2} = 49 \\ a > 0 &\text{ より } a = 7 \end{aligned}`,
        answer: "a = 7。"
      },
      keywords: "余弦定理 cos 三平方の定理 拡張 三角形 2辺挟角 3辺 図形の計量"
    },
    {
      id: "math-triangle-area",
      subject: "math",
      level: "high",
      course: "math-1",
      unit: "図形の計量",
      title: "三角形の面積と内接円の半径",
      formula: tex`S = \frac{1}{2}bc\sin A = \frac{1}{2}r(a + b + c)`,
      summary: "2辺とその間の角の正弦から三角形の面積 S が求まり、さらに面積と周長から内接円の半径 r を逆算できる。",
      conditions: "△ABC の3辺の長さを a, b, c、角 A を辺 b, c の間の角、内接円の半径を r とする（0° < A < 180°）。",
      steps: [
        {
          text: "辺 AB（長さ c）を底辺とみると、頂点 C から直線 AB へ下ろした高さ h は、A が鋭角・直角・鈍角のいずれでも h = b sin A と表せる。",
          math: tex`S = \frac{1}{2} \times c \times (b\sin A) = \frac{1}{2}bc\sin A`
        },
        {
          text: "内心 I と3頂点 A, B, C を結ぶと、△ABC は高さがいずれも内接円半径 r である3つの小三角形 △IBC, △ICA, △IAB に分割される。",
          math: tex`S = \frac{1}{2}ar + \frac{1}{2}br + \frac{1}{2}cr = \frac{1}{2}r(a + b + c)`
        },
        {
          text: "2辺挟角やヘロンの公式で面積 S を先に出し、r = 2S / (a+b+c) として内接円半径を求めるのが定番の流れである。"
        }
      ],
      example: {
        question: "△ABC で b = 6、c = 8、A = 120° のとき、面積 S を求めよ。",
        math: tex`S = \frac{1}{2} \cdot 6 \cdot 8 \cdot \sin 120^\circ = 24 \cdot \frac{\sqrt{3}}{2} = 12\sqrt{3}`,
        answer: "12√3。"
      },
      keywords: "三角形の面積 1/2bcsinA 内接円 半径 内心 図形の計量 三角比"
    },
    {
      id: "math-heron",
      subject: "math",
      level: "high",
      course: "math-1",
      unit: "図形の計量",
      title: "ヘロンの公式",
      formula: tex`S = \sqrt{s(s-a)(s-b)(s-c)} \qquad \left(s = \frac{a+b+c}{2}\right)`,
      summary: "三角形の3辺の長さ a, b, c だけから、角度を経由せずに面積 S を直接求める公式。",
      conditions: "a, b, c は三角形の成立条件（各辺が他の2辺の和より小さい）を満たす正の数。s は半周長。辺が整数で s が整数や半整数になるとき特に計算が速い。",
      steps: [
        {
          text: "面積公式 S = (1/2)bc sin A に sin A = √(1 - cos² A) と余弦定理 cos A = (b²+c²-a²)/(2bc) を代入する。",
          math: tex`S = \frac{1}{4}\sqrt{(2bc)^2 - (b^2 + c^2 - a^2)^2}`
        },
        {
          text: "根号の中を和と差の積で因数分解し、さらにそれぞれ平方の差に分解する。",
          math: tex`\begin{aligned} (2bc)^2 - (b^2 + c^2 - a^2)^2 &= \{(b+c)^2 - a^2\}\{a^2 - (b-c)^2\} \\ &= (a+b+c)(b+c-a)(c+a-b)(a+b-c) \end{aligned}`
        },
        {
          text: "2s = a+b+c とおくと、b+c-a = 2(s-a) などのように各因子が 2 でくくれ、係数 16 が 1/4 と打ち消し合って公式が完成する。",
          math: tex`S = \frac{1}{4}\sqrt{2s \cdot 2(s-a) \cdot 2(s-b) \cdot 2(s-c)} = \sqrt{s(s-a)(s-b)(s-c)}`
        }
      ],
      example: {
        question: "3辺の長さが a = 5、b = 6、c = 7 の三角形の面積 S を求めよ。",
        math: tex`\begin{aligned} s &= \frac{5 + 6 + 7}{2} = 9 \\ S &= \sqrt{9(9-5)(9-6)(9-7)} = \sqrt{9 \cdot 4 \cdot 3 \cdot 2} = 6\sqrt{6} \end{aligned}`,
        answer: "6√6。"
      },
      keywords: "ヘロンの公式 面積 3辺 半周長 三角形 図形の計量 発展",
      advanced: true
    },
    {
      id: "math-quadrilateral-diagonals",
      subject: "math",
      level: "high",
      course: "math-1",
      unit: "図形の計量",
      title: "対角線による四角形の面積公式",
      formula: tex`S = \frac{1}{2}pq\sin\theta`,
      summary: "凸四角形の面積は、2本の対角線の長さ p, q とそのなす角 θ を用いて三角形の面積公式と同じ形で表せる。",
      conditions: "凸四角形において対角線の長さを p, q、対角線のなす角を θ（0° < θ < 180°）とする。補角 180°-θ でも sin の値は等しいため、鋭角・鈍角のどちらを θ としてもよい。",
      steps: [
        {
          text: "対角線 AC（長さ p）と BD（長さ q）の交点を O とし、OA = p₁, OC = p₂ (p₁+p₂ = p)、OB = q₁, OD = q₂ (q₁+q₂ = q) とおく。"
        },
        {
          text: "四角形 ABCD は点 O を共有する4つの三角形に分かれ、それぞれの挟角は θ または 180°-θ なので sin の値はすべて sinθ で一致する。",
          math: tex`S = \frac{1}{2}p_1 q_1\sin\theta + \frac{1}{2}p_2 q_1\sin\theta + \frac{1}{2}p_2 q_2\sin\theta + \frac{1}{2}p_1 q_2\sin\theta`
        },
        {
          text: "共通因数 (1/2)sinθ でくくって因数分解すると、公式が得られる。",
          math: tex`S = \frac{1}{2}(p_1 + p_2)(q_1 + q_2)\sin\theta = \frac{1}{2}pq\sin\theta`
        }
      ],
      example: {
        question: "2本の対角線の長さが 8 と 10 で、それらのなす角が 60° の凸四角形の面積 S を求めよ。",
        math: tex`S = \frac{1}{2} \cdot 8 \cdot 10 \cdot \sin 60^\circ = 40 \cdot \frac{\sqrt{3}}{2} = 20\sqrt{3}`,
        answer: "20√3。"
      },
      keywords: "四角形の面積 対角線 なす角 sin 1/2pqsinθ 図形の計量"
    },
    {
      id: "math-tetrahedron-metric",
      subject: "math",
      level: "high",
      course: "math-1",
      unit: "図形の計量",
      title: "空間図形の計量・正四面体の高さと体積",
      formula: tex`V = \frac{1}{3}Sh,\qquad \text{1辺 } a \text{ の正四面体: } h = \frac{\sqrt{6}}{3}a,\quad V = \frac{\sqrt{2}}{12}a^3`,
      summary: "空間の測量や四面体の体積は、垂線を下ろして平面の直角三角形を切り出し、正弦・余弦定理と三平方の定理を組み合わせて求める。",
      conditions: "V は錐体の体積、S は底面積、h は底面に垂直な高さ。正四面体では頂点から底面へ下ろした垂線の足 H が底面の正三角形の外心（重心・内心）と一致する。",
      steps: [
        {
          text: "1辺が a の正四面体 OABC で、頂点 O から底面 △ABC に垂線 OH を下ろすと、OA = OB = OC より HA = HB = HC となり、H は △ABC の外心である。"
        },
        {
          text: "正弦定理より底面の外接円半径 R = HA = a / (2 sin 60°) = a / √3 を求め、直角三角形 △OAH で三平方の定理を使う。",
          math: tex`h = \sqrt{a^2 - \left(\frac{a}{\sqrt{3}}\right)^2} = \sqrt{\frac{2}{3}a^2} = \frac{\sqrt{6}}{3}a`
        },
        {
          text: "底面積 S = (1/2)a² sin 60° = (√3/4)a² と高さ h から体積 V = (1/3)Sh を計算する。",
          math: tex`V = \frac{1}{3} \cdot \frac{\sqrt{3}}{4}a^2 \cdot \frac{\sqrt{6}}{3}a = \frac{\sqrt{2}}{12}a^3`
        }
      ],
      example: {
        question: "1辺の長さが 6 の正四面体の高さ h と体積 V を求めよ。",
        math: tex`\begin{aligned} h &= \frac{\sqrt{6}}{3} \cdot 6 = 2\sqrt{6} \\ V &= \frac{\sqrt{2}}{12} \cdot 6^3 = \frac{\sqrt{2}}{12} \cdot 216 = 18\sqrt{2} \end{aligned}`,
        answer: "高さ h = 2√6、体積 V = 18√2。"
      },
      keywords: "空間図形 正四面体 四面体 高さ 体積 垂線 測量 外心 図形の計量"
    },
    {
      id: "math-data-histogram-outlier",
      subject: "math",
      level: "high",
      course: "math-1",
      unit: "データの分析",
      title: "四分位範囲と外れ値の判定基準",
      formula: tex`\mathrm{IQR} = Q_3 - Q_1,\qquad \text{外れ値: } x < Q_1 - 1.5\,\mathrm{IQR} \text{ または } x > Q_3 + 1.5\,\mathrm{IQR}`,
      summary: "データの中央 50% の散らばりを表す四分位範囲 IQR を基準に、箱ひげ図やヒストグラムから極端に離れた外れ値を客観的に検出する。",
      conditions: "データを小さい順に並べたときの第1四分位数 Q₁、第2四分位数（中央値）Q₂、第3四分位数 Q₃ を用いる。IQR は四分位範囲、IQR/2 は四分位偏差。",
      steps: [
        {
          text: "データを小さい順に並べ、全体の中央値 Q₂ で下位データと上位データに分け（データ数が奇数のときは中央値自身を除く）、それぞれの中央値 Q₁, Q₃ を求める。"
        },
        {
          text: "四分位範囲 IQR = Q₃ - Q₁ を計算し、その 1.5 倍（1.5 × IQR）を求める。",
          math: tex`\text{許容下限} = Q_1 - 1.5\,\mathrm{IQR},\qquad \text{許容上限} = Q_3 + 1.5\,\mathrm{IQR}`
        },
        {
          text: "許容下限より小さい値、または許容上限より大きい値を外れ値と判定し、測定ミスか重要な特異データかをヒストグラムや背景情報と照らして確認する。"
        }
      ],
      example: {
        question: "データ 10, 12, 13, 14, 15, 16, 18, 35 について、四分位範囲と外れ値を求めよ。",
        math: tex`\begin{aligned} Q_1 &= \frac{12 + 13}{2} = 12.5,\quad Q_3 = \frac{16 + 18}{2} = 17 \\ \mathrm{IQR} &= 17 - 12.5 = 4.5,\quad 1.5\,\mathrm{IQR} = 6.75 \\ Q_1 - 6.75 &= 5.75,\quad Q_3 + 6.75 = 23.75 \end{aligned}`,
        answer: "四分位範囲は 4.5。35 は上限 23.75 を超えるため外れ値である。"
      },
      keywords: "四分位数 四分位範囲 IQR 箱ひげ図 ヒストグラム 外れ値 データの分析"
    },
    {
      id: "math-data-critical-reading",
      subject: "math",
      level: "high",
      course: "math-1",
      unit: "データの分析",
      title: "代表値の比較とデータの批判的解釈",
      formula: tex`\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i,\qquad \text{外れ値の影響: 平均値（大） vs 中央値・最頻値（小）}`,
      summary: "平均値・中央値・最頻値は分布の歪みや外れ値への反応が異なる。グラフの縦軸の省略や疑似相関（第3の要因）に注意してデータを読み解く。",
      conditions: "n はデータの大きさ。右に裾が長い分布（所得など）では「最頻値 < 中央値 < 平均値」となりやすい。相関関係は直ちに因果関係を意味しない。",
      steps: [
        {
          text: "平均値はすべての値を足すため1つの極端な外れ値に大きく引っ張られる。偏りの強いデータでは中央値や箱ひげ図を併記して実態を把握する。"
        },
        {
          text: "ヒストグラムの階級幅や棒グラフの縦軸の開始位置（0 から始まっているか）を確認し、視覚的な誇張に惑わされないようにする。"
        },
        {
          text: "2変量間に強い相関があっても、背後に共通の原因（交絡因子）がある「疑似相関」の可能性を検討し、相関と因果を区別する。"
        }
      ],
      example: {
        question: "5人の小テストの得点が 60, 62, 64, 66, 98 のとき、平均値と中央値を比較して特徴を述べよ。",
        math: tex`\bar{x} = \frac{60 + 62 + 64 + 66 + 98}{5} = \frac{350}{5} = 70,\qquad \text{中央値} = 64`,
        answer: "平均値は 70、中央値は 64。高得点の 98 に引き上げられ、平均値が中央値より 6 点高くなっている。"
      },
      keywords: "代表値 平均値 中央値 最頻値 外れ値 疑似相関 因果関係 批判的思考 データの分析"
    },
    {
      id: "math-variance",
      subject: "math",
      level: "high",
      course: "math-1",
      unit: "データの分析",
      title: "分散と標準偏差",
      formula: tex`s^2 = \frac{1}{n}\sum_{i=1}^{n}(x_i - \bar{x})^2 = \overline{x^2} - (\bar{x})^2,\qquad s = \sqrt{s^2}`,
      summary: "データの平均値からの散らばり具合を数値化する指標。分散は「2乗の平均 − 平均の2乗」で素早く計算でき、元の単位に戻したものが標準偏差である。",
      conditions: "n 個のデータ x₁, …, xₙ の平均値を x̄ とする。分散 s² ≧ 0、標準偏差 s ≧ 0。すべての値が等しいときに限り s² = s = 0。",
      steps: [
        {
          text: "各データから平均値を引いた偏差 xᵢ - x̄ の総和は常に 0 になるため、符号を消すために2乗して平均をとったものを分散 s² と定義する。",
          math: tex`s^2 = \frac{1}{n}\sum_{i=1}^{n}(x_i - \bar{x})^2`
        },
        {
          text: "展開して平均の定義を使うと、別公式「2乗の平均 − 平均の2乗」が導ける。平均値が分数になるときに特に有効である。",
          math: tex`\begin{aligned} s^2 &= \frac{1}{n}\sum_{i=1}^{n}(x_i^2 - 2\bar{x}x_i + \bar{x}^2) \\ &= \overline{x^2} - 2\bar{x}\cdot\bar{x} + \bar{x}^2 = \overline{x^2} - (\bar{x})^2 \end{aligned}`
        },
        {
          text: "分散は単位が元のデータの2乗になっているため、正の平方根をとった標準偏差 s = √(s²) で元のデータと同じ単位の散らばりを表す。"
        }
      ],
      example: {
        question: "データ 2, 4, 6, 8 の平均値、分散、標準偏差を求めよ。",
        math: tex`\begin{aligned} \bar{x} &= \frac{2+4+6+8}{4} = 5 \\ \overline{x^2} &= \frac{4+16+36+64}{4} = 30 \\ s^2 &= 30 - 5^2 = 5,\qquad s = \sqrt{5} \end{aligned}`,
        answer: "平均値 5、分散 5、標準偏差 √5。"
      },
      keywords: "分散 標準偏差 偏差 2乗の平均 散らばり データの分析"
    },
    {
      id: "math-data-affine-transform",
      subject: "math",
      level: "high",
      course: "math-1",
      unit: "データの分析",
      title: "変量の一次変換と平均・分散・標準偏差",
      formula: tex`u_i = ax_i + b \implies \bar{u} = a\bar{x} + b,\quad s_u^2 = a^2 s_x^2,\quad s_u = |a|s_x`,
      summary: "データ全体を a 倍して b を足す一次変換（仮平均や単位換算・標準化）を行うと、平行移動 b は散らばりに影響せず、倍率 a だけが分散を a² 倍・標準偏差を |a| 倍にする。",
      conditions: "a, b は定数。特に標準化 zᵢ = (xᵢ - x̄)/sₓ (sₓ > 0) を行うと、変換後のデータは平均 0・標準偏差 1 になる。共分散は s_uv = ac s_xy（u = ax+b, v = cy+d）。",
      steps: [
        {
          text: "平均値の定義に uᵢ = axᵢ + b を代入すると、和の線形性より ū = a x̄ + b が成り立つ。",
          math: tex`\bar{u} = \frac{1}{n}\sum_{i=1}^{n}(ax_i + b) = a\bar{x} + b`
        },
        {
          text: "偏差 uᵢ - ū を計算すると定数 b が打ち消し合い、元の偏差のちょうど a 倍になる。",
          math: tex`u_i - \bar{u} = (ax_i + b) - (a\bar{x} + b) = a(x_i - \bar{x})`
        },
        {
          text: "これを2乗して平均をとれば s_u² = a² s_x²、平方根をとれば s_u = |a| s_x となる（a < 0 でも標準偏差は非負なので絶対値が必要）。"
        }
      ],
      example: {
        question: "平均値 50、標準偏差 10 のデータ x を u = 2x - 30 と変換したとき、新しいデータ u の平均値と標準偏差を求めよ。",
        math: tex`\bar{u} = 2 \cdot 50 - 30 = 70,\qquad s_u = |2| \cdot 10 = 20`,
        answer: "平均値 70、標準偏差 20。"
      },
      keywords: "変量変換 一次変換 仮平均 標準化 偏差値 平均 分散 標準偏差 データの分析"
    },
    {
      id: "math-correlation",
      subject: "math",
      level: "high",
      course: "math-1",
      unit: "データの分析",
      title: "共分散と相関係数",
      formula: tex`s_{xy} = \frac{1}{n}\sum_{i=1}^{n}(x_i - \bar{x})(y_i - \bar{y}),\qquad r = \frac{s_{xy}}{s_x s_y} \quad (-1 \le r \le 1)`,
      summary: "2つの変量の直線的な関係の強さと向きを -1 から 1 の無次元数で表すのが相関係数 r である。共分散を両者の標準偏差の積で割って単位の影響を除く。",
      conditions: "sₓ > 0, sᵧ > 0 とする。r が 1 に近いほど強い正の相関、-1 に近いほど強い負の相関、0 に近いほど直線的な相関が弱い。曲線的な関係は r だけでは捉えられない。",
      steps: [
        {
          text: "x と y が同じ向きに平均からずれる点が多いと偏差積 (xᵢ - x̄)(yᵢ - ȳ) が正になり、逆向きが多いと負になる。その平均が共分散 s_xy である。",
          math: tex`s_{xy} = \overline{xy} - \bar{x}\,\bar{y}`
        },
        {
          text: "共分散は変量の単位（cm か m かなど）に依存するため、標準偏差の積 sₓ sᵧ で割って単位を消去した値が相関係数 r である。"
        },
        {
          text: "コーシー・シュワルツの不等式より常に -1 ≦ r ≦ 1 が成り立ち、r = ±1 となるのはすべての点が1本の直線上に乗るときに限る。"
        }
      ],
      example: {
        question: "3組のデータ (x, y) = (1, 2), (2, 4), (3, 6) について、共分散 s_xy と相関係数 r を求めよ。",
        math: tex`\begin{aligned} \bar{x} &= 2,\quad \bar{y} = 4 \\ s_{xy} &= \frac{(-1)(-2) + 0\cdot 0 + 1\cdot 2}{3} = \frac{4}{3} \\ s_x &= \sqrt{\frac{1+0+1}{3}} = \sqrt{\frac{2}{3}},\quad s_y = \sqrt{\frac{4+0+4}{3}} = \sqrt{\frac{8}{3}} \\ r &= \frac{4/3}{\sqrt{2/3}\cdot\sqrt{8/3}} = \frac{4/3}{4/3} = 1 \end{aligned}`,
        answer: "共分散は 4/3、相関係数は 1（完全な正の相関）。"
      },
      keywords: "相関係数 共分散 散布図 正の相関 負の相関 無相関 データの分析"
    },
    {
      id: "math-informal-hypothesis-test",
      subject: "math",
      level: "high",
      course: "math-1",
      unit: "データの分析",
      title: "仮説検定の考え方",
      formula: tex`P(\text{観測された以上の極端な結果} \mid H_0) < \alpha \implies \text{仮説 } H_0 \text{ を棄却する}`,
      summary: "帰無仮説 H₀ のもとで、対立仮説に照らして観測値と同程度以上に極端な検定統計量を得る確率が p値である。この値を事前に定めた有意水準と比較する。",
      conditions: "α は有意水準（慣例として 0.05 = 5% や 0.01 = 1% を事前に決める）。棄却できなくても「H₀ が正しいと証明された」のではなく「否定する根拠が不十分」と解釈する。",
      steps: [
        {
          text: "帰無仮説と対立仮説、どちら側を極端とみなすか、有意水準を事前に定める。"
        },
        {
          text: "H₀ が正しいと仮定したとき、実際に得られたデータと同じかそれ以上に極端な結果が生じる確率（p値）を、確率計算やシミュレーション（多数回の実験）から見積もる。"
        },
        {
          text: "p値が有意水準以下なら帰無仮説を棄却する。データは対立仮説を支持すると判断する。"
        }
      ],
      example: {
        question: "同じ硬貨を独立に5回投げたところ、5回とも表が出た。表が出る確率が1/2という仮説を、1/2より大きいという対立仮説に対して片側検定する。有意水準5%で棄却できるか。",
        math: tex`\begin{aligned} H_0 &:\ \text{表が出る確率は } \frac{1}{2} \text{ である} \\ P(5\text{回とも表} \mid H_0) &= \left(\frac{1}{2}\right)^5 = \frac{1}{32} = 0.03125 < 0.05 \end{aligned}`,
        answer: "片側検定の p値は 1/32 = 3.125% なので、有意水準5%で帰無仮説を棄却する。事前に両側検定と定めた場合、全て裏の場合も数えるため p値は 2/32 = 6.25% で、同じ有意水準では棄却できない。"
      },
      keywords: "仮説検定 帰無仮説 対立仮説 有意水準 5% 棄却 確率 背理法 データの分析"
    }
  );
}

"use strict";
{
  const tex = String.raw;
  (globalThis.FormulaData ??= []).push(
    {
      id: "math-cubic-expansion-division",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "式と証明・複素数",
      title: "3次式の展開と整式の除法",
      formula: tex`(a \pm b)^3 = a^3 \pm 3a^2b + 3ab^2 \pm b^3,\qquad A(x) = B(x)Q(x) + R(x)`,
      summary: "3乗の展開公式とともに、整式 A(x) を B(x) で割った商 Q(x) と余り R(x) の基本関係式を表す。余りの次数は割る式の次数より必ず低い。",
      conditions: "B(x) ≠ 0 であり、R(x) = 0 または (R(x) の次数) < (B(x) の次数)。整式の割り算の商 Q(x) と余り R(x) はただ1通りに決まる。",
      steps: [
        {
          text: "(a ± b)³ は (a ± b)(a² ± 2ab + b²) を展開して導く。係数はパスカルの三角形の 1, 3, 3, 1 に対応し、マイナスでは符号が交互に現れる。",
          math: tex`(a-b)^3 = a^3 - 3a^2b + 3ab^2 - b^3`
        },
        {
          text: "整式の筆算では、割られる式と割る式を降べきの順に並べ、欠けている次数の項は空欄（係数 0）にして最高次の項から順に消去していく。"
        },
        {
          text: "計算が終わったら必ず A(x) = B(x)Q(x) + R(x) の形にまとめ、余りの次数が割る式より低いことを確認する。"
        }
      ],
      example: {
        question: "整式 A(x) = x³ - 2x² + 3x - 1 を B(x) = x - 2 で割った商 Q(x) と余り R を求めよ。",
        math: tex`x^3 - 2x^2 + 3x - 1 = (x - 2)(x^2 + 3) + 5`,
        answer: "商 Q(x) = x² + 3、余り R = 5。"
      },
      keywords: "3次式 展開 整式の除法 割り算 商 余り A=BQ+R 筆算 式と証明"
    },
    {
      id: "math-binomial",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "式と証明・複素数",
      title: "二項定理",
      formula: tex`(a + b)^n = \sum_{r=0}^{n} {}_n\mathrm{C}_r\, a^{n-r} b^r`,
      summary: "(a+b)ⁿ を展開したときの一般項と二項係数を表す公式。特定の次数の係数を展開せずに直接取り出すために用いる。",
      conditions: "n は自然数。二項係数 ₙCᵣ = n! / {r!(n-r)!}。3項以上の多項定理 (a+b+c)ⁿ では一般項が (n!/(p!q!r!)) aᵖbᵠcʳ（p+q+r = n）となる。",
      steps: [
        {
          text: "(a+b)ⁿ は n 個の因数 (a+b) の積であり、各かっこから a か b のどちらか1つを選んで掛け合わせたものの総和になる。"
        },
        {
          text: "b をちょうど r 個（したがって a を n-r 個）選ぶ選び方は ₙCᵣ 通りあるため、一般項は ₙCᵣ aⁿ⁻ʳ bʳ となる。",
          math: tex`\text{一般項: } {}_n\mathrm{C}_r\, a^{n-r} b^r \quad (r = 0, 1, \dots, n)`
        },
        {
          text: "a = 1, b = 1 を代入すると二項係数の総和 2ⁿ、a = 1, b = -1 を代入すると交代和 0 など重要な恒等式も即座に得られる。",
          math: tex`\sum_{r=0}^{n} {}_n\mathrm{C}_r = 2^n`
        }
      ],
      example: {
        question: "(2x - 1)⁴ の展開式における x² の係数を求めよ。",
        math: tex`\begin{aligned} \text{一般項: } & {}_4\mathrm{C}_r (2x)^{4-r}(-1)^r \\ 4 - r = 2 \implies r &= 2 \\ {}_4\mathrm{C}_2 \cdot 2^2 \cdot (-1)^2 &= 6 \cdot 4 \cdot 1 = 24 \end{aligned}`,
        answer: "24。"
      },
      keywords: "二項定理 二項係数 一般項 パスカルの三角形 展開 係数 nCr 式と証明"
    },
    {
      id: "math-rational-expressions",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "式と証明・複素数",
      title: "分数式の四則計算と部分分数分解",
      formula: tex`\frac{A}{C} \pm \frac{B}{C} = \frac{A \pm B}{C},\qquad \frac{1}{(x+a)(x+b)} = \frac{1}{b-a}\left(\frac{1}{x+a} - \frac{1}{x+b}\right)`,
      summary: "分数式は因数分解による約分・通分で計算する。分母が積の形になった分数式は差に分解（部分分数分解）すると途中の項が相殺して簡略化できる。",
      conditions: "分母に現れる整式はいずれも 0 でないとする。部分分数分解では a ≠ b。繁分数式は分母・分子に同じ式を掛けて一重の分数式に直す。",
      steps: [
        {
          text: "分数式の乗除では、まず各分母・分子を因数分解して共通因数を約分してから掛け合わせる。"
        },
        {
          text: "加減では各分母の最小公倍式を共通分母として通分する。分子の引き算ではかっこを付けて符号ミスを防ぐ。"
        },
        {
          text: "分母が (x+a)(x+b) のような積のときは、1/(x+a) - 1/(x+b) を通分して分子に現れる定数 (b-a) で割り返すことで部分分数分解できる。",
          math: tex`\frac{1}{x+a} - \frac{1}{x+b} = \frac{(x+b)-(x+a)}{(x+a)(x+b)} = \frac{b-a}{(x+a)(x+b)}`
        }
      ],
      example: {
        question: "分数式 1/{x(x+1)} + 1/{(x+1)(x+2)} を計算して簡単にせよ。",
        math: tex`\begin{aligned} \frac{1}{x(x+1)} + \frac{1}{(x+1)(x+2)} &= \left(\frac{1}{x} - \frac{1}{x+1}\right) + \left(\frac{1}{x+1} - \frac{1}{x+2}\right) \\ &= \frac{1}{x} - \frac{1}{x+2} = \frac{2}{x(x+2)} \end{aligned}`,
        answer: "2 / {x(x + 2)}（x ≠ 0, −1, −2）。約分の前に分母を0にする値は、約分後も除く。"
      },
      keywords: "分数式 約分 通分 繁分数 部分分数分解 式と証明"
    },
    {
      id: "math-complex-arithmetic-roots",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "式と証明・複素数",
      title: "複素数の計算と負の数の平方根",
      formula: tex`i^2 = -1,\qquad (a+bi)(c+di) = (ac-bd) + (ad+bc)i,\qquad \sqrt{-a} = \sqrt{a}\,i \;(a > 0)`,
      summary: "虚数単位 i (i² = -1) を導入して数の範囲を複素数 a + bi へ広げる。負の数の平方根は必ず先に i を外に出してから計算する。",
      conditions: "a, b, c, d は実数。a+bi = c+di ⇔ a = c かつ b = d（複素数の相当）。商の計算では分母の共役複素数 c - di を分母・分子に掛ける。",
      steps: [
        {
          text: "複素数の加減乗は i を文字と同様に計算し、現れた i² を -1 に置き換えて「実部 + (虚部)i」の形に整理する。"
        },
        {
          text: "複素数の除法 (a+bi)/(c+di) は、分母と共役な複素数 c - di を分母・分子に掛けて分母を実数 c² + d² にする。",
          math: tex`\frac{a+bi}{c+di} = \frac{(a+bi)(c-di)}{c^2 + d^2}`
        },
        {
          text: "負の数の平方根を含む積では √(-a)√(-b) = √(ab) としてはならず、必ず √(-a) = √a i の形に直してから掛ける。",
          math: tex`\sqrt{-a}\sqrt{-b} = (\sqrt{a}\,i)(\sqrt{b}\,i) = -\sqrt{ab} \quad (a > 0,\; b > 0)`
        }
      ],
      example: {
        question: "(3 + i) / (1 - i) を a + bi の形に表し、また √(-2) × √(-8) を計算せよ。",
        math: tex`\begin{aligned} \frac{3+i}{1-i} &= \frac{(3+i)(1+i)}{(1-i)(1+i)} = \frac{3 + 4i + i^2}{1 + 1} = \frac{2 + 4i}{2} = 1 + 2i \\ \sqrt{-2}\sqrt{-8} &= (\sqrt{2}\,i)(2\sqrt{2}\,i) = 4i^2 = -4 \end{aligned}`,
        answer: "(3 + i)/(1 - i) = 1 + 2i、√(-2)√(-8) = -4。"
      },
      keywords: "複素数 虚数 虚数単位 i 共役複素数 負の数の平方根 実部 虚部"
    },
    {
      id: "math-vieta-quadratic",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "式と証明・複素数",
      title: "二次方程式の解と係数の関係",
      formula: tex`\alpha + \beta = -\frac{b}{a},\qquad \alpha\beta = \frac{c}{a}`,
      summary: "二次方程式 ax² + bx + c = 0 の2つの解 α, β（虚数解を含む）の和と積は、解を実際に求めずに係数だけで決まる。",
      conditions: "a ≠ 0。実数解・重解・虚数解のいずれでも成り立つ。また 2数 α, β を解とする二次方程式の1つは x² - (α+β)x + αβ = 0 である。",
      steps: [
        {
          text: "二次方程式 ax² + bx + c = 0 の2解が α, β なので、左辺は因数分解形 a(x - α)(x - β) と恒等的に等しい。",
          math: tex`ax^2 + bx + c = a(x - \alpha)(x - \beta) = ax^2 - a(\alpha + \beta)x + a\alpha\beta`
        },
        {
          text: "両辺の x の係数と定数項を比較すると、-a(α+β) = b および aαβ = c より公式が導かれる。"
        },
        {
          text: "対称式 α² + β² = (α+β)² - 2αβ や α³ + β³ = (α+β)³ - 3αβ(α+β) の値、さらに2実数解の符号条件（D ≧ 0, α+β, αβ の符号）の判定に広く応用する。"
        }
      ],
      example: {
        question: "二次方程式 x² - 3x + 5 = 0 の 2 解を α, β とするとき、α² + β² の値を求めよ。",
        math: tex`\begin{aligned} \alpha + \beta &= 3,\qquad \alpha\beta = 5 \\ \alpha^2 + \beta^2 &= (\alpha + \beta)^2 - 2\alpha\beta = 3^2 - 2 \cdot 5 = -1 \end{aligned}`,
        answer: "-1。"
      },
      keywords: "解と係数の関係 ヴィエタ 対称式 二次方程式 複素数解 2解の和と積"
    },
    {
      id: "math-polynomial-remainder",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "式と証明・複素数",
      title: "剰余の定理と因数定理",
      formula: tex`P(x) = (x-\alpha)Q(x) + P(\alpha),\qquad P(\alpha) = 0 \iff P(x) \text{ は } x-\alpha \text{ を因数にもつ}`,
      summary: "整式 P(x) を1次式 x - α で割った余りは代入値 P(α) に等しい。特に P(α) = 0 なら割り切れるため、高次式の因数分解の糸口になる。",
      conditions: "1次式 ax - b (a ≠ 0) で割った余りは P(b/a)。整数係数の多項式 P(x) で有理数解 α = ±(定数項の約数)/(最高次係数の約数) を候補に探すと効率的。",
      steps: [
        {
          text: "整式 P(x) を x - α で割った商を Q(x)、余り（定数）を R とすると P(x) = (x - α)Q(x) + R が成り立つ。"
        },
        {
          text: "この恒等式の両辺に x = α を代入すると第1項が 0 になり、余り R = P(α) が直ちに得られる（剰余の定理）。",
          math: tex`P(\alpha) = (\alpha - \alpha)Q(\alpha) + R = R`
        },
        {
          text: "特に P(α) = 0 ならば余り R = 0 なので P(x) = (x - α)Q(x) と割り切れる（因数定理）。2次式で割った余りは R(x) = ax + b とおいて2つの値を代入する。"
        }
      ],
      example: {
        question: "因数定理を用いて P(x) = x³ - 4x² + x + 6 を因数分解せよ。",
        math: tex`\begin{aligned} P(-1) &= (-1)^3 - 4(-1)^2 + (-1) + 6 = 0 \\ P(x) &= (x + 1)(x^2 - 5x + 6) = (x + 1)(x - 2)(x - 3) \end{aligned}`,
        answer: "(x + 1)(x - 2)(x - 3)。"
      },
      keywords: "剰余の定理 因数定理 余り 因数分解 組立除法 高次式 多項式"
    },
    {
      id: "math-higher-polynomial-equations",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "式と証明・複素数",
      title: "高次方程式の解法と共役複素数解",
      formula: tex`\text{実数係数のとき } P(a+bi) = 0 \implies P(a-bi) = 0,\qquad \omega^3 = 1\;(\omega \ne 1) \implies \omega^2 + \omega + 1 = 0`,
      summary: "3次以上の高次方程式は因数定理や置換で1次・2次方程式に帰着して解く。実数係数の方程式が虚数解をもてば、その共役複素数も必ず解になる。",
      conditions: "P(x) の係数がすべて実数であるときのみ、虚数解 a + bi と共役な a - bi が対になって現れる（複素数係数では一般に成り立たない）。",
      steps: [
        {
          text: "定数項の約数などから P(α) = 0 となる値 α を見つけ、因数定理と筆算（または組立除法）で次数を下げていく。"
        },
        {
          text: "2次因数まで下がったら解の公式で複素数の範囲まですべての解を求める。複2次式 ax⁴ + bx² + c = 0 は t = x² と置換して解く。"
        },
        {
          text: "実数係数方程式 P(x) = 0 で虚数解 α = a + bi が与えられたときは、共役解 ᾱ = a - bi との2次式 (x - α)(x - ᾱ) = x² - 2ax + (a²+b²) で P(x) が割り切れることを利用する。",
          math: tex`P(\alpha) = 0 \implies \overline{P(\alpha)} = P(\overline{\alpha}) = 0`
        }
      ],
      example: {
        question: "3次方程式 x³ - 1 = 0 の解を複素数の範囲ですべて求めよ。",
        math: tex`\begin{aligned} x^3 - 1 &= (x - 1)(x^2 + x + 1) = 0 \\ x &= 1,\quad \frac{-1 \pm \sqrt{1 - 4}}{2} = \frac{-1 \pm \sqrt{3}\,i}{2} \end{aligned}`,
        answer: "x = 1, (-1 ± √3 i)/2。"
      },
      keywords: "高次方程式 3次方程式 1の3乗根 オメガ ω 共役複素数解 因数定理"
    },
    {
      id: "math-identity-proof",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "式と証明・複素数",
      title: "恒等式の性質と等式の証明",
      formula: tex`ax^2 + bx + c = a'x^2 + b'x + c' \text{ が恒等式} \iff a = a',\; b = b',\; c = c'`,
      summary: "文字にどのような値を代入しても常に成り立つ等式を恒等式といい、係数比較法・数値代入法で未定係数を決定する。等式の証明は「左辺 − 右辺 = 0」などで示す。",
      conditions: "数値代入法で n 次以下の恒等式を決定する場合は、異なる n+1 個以上の値を代入して係数を求めた後、実際に両辺が一致すること（逆の確認）を必ず述べる。",
      steps: [
        {
          text: "係数比較法では、両辺を x について降べきの順に整理し、同じ次数の項の係数どうしを等しいとおく。"
        },
        {
          text: "等式 A = B の証明には、(1) 複雑な方の辺を変形してもう一方を導く、(2) A - B = 0 を示す、(3) 両辺を同じ式 C に変形する、の3つの型を使い分ける。",
          math: tex`A = B \iff A - B = 0`
        },
        {
          text: "条件式付きの証明（例: a+b+c = 0 や a/b = c/d = k）では、条件式を使って文字を減らすか、比の値を文字 k でおいて代入する。"
        }
      ],
      example: {
        question: "等式 x² + 3x + 2 = a(x - 1)² + b(x - 1) + c が x についての恒等式となる定数 a, b, c を求めよ。",
        math: tex`\begin{aligned} \text{右辺} &= ax^2 + (b - 2a)x + (a - b + c) \\ a &= 1,\quad b - 2a = 3 \implies b = 5 \\ a - b + c &= 2 \implies 1 - 5 + c = 2 \implies c = 6 \end{aligned}`,
        answer: "a = 1、b = 5、c = 6。"
      },
      keywords: "恒等式 係数比較法 数値代入法 等式の証明 比例式 式と証明"
    },
    {
      id: "math-am-gm",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "式と証明・複素数",
      title: "相加平均と相乗平均の大小関係・不等式の証明",
      formula: tex`a > 0,\; b > 0 \implies \frac{a + b}{2} \ge \sqrt{ab} \qquad (\text{等号成立は } a = b)`,
      summary: "2つの正の数の和の半分（相加平均）は積の平方根（相乗平均）以上である。和の最小値・積の最大値や不等式の証明に頻出する基本定理。",
      conditions: "a > 0 かつ b > 0 が必須条件。最小値・最大値の問題で用いるときは、不等式だけでなく「等号が成り立つ実数 x が実際に存在するか」の確認が不可欠。",
      steps: [
        {
          text: "不等式 A ≧ B の証明の基本は差をとって平方の形（≧ 0）を作ることである。a > 0, b > 0 のとき (a+b) - 2√(ab) を変形する。",
          math: tex`(a + b) - 2\sqrt{ab} = (\sqrt{a})^2 - 2\sqrt{a}\sqrt{b} + (\sqrt{b})^2 = (\sqrt{a} - \sqrt{b})^2 \ge 0`
        },
        {
          text: "両辺を 2 で割ると (a+b)/2 ≧ √(ab) が得られ、等号成立は √a - √b = 0 すなわち a = b のときに限る。"
        },
        {
          text: "根号や絶対値を含む不等式では、両辺が 0 以上であることを断ったうえで A² - B² ≧ 0 を示す手法も有効である。"
        }
      ],
      example: {
        question: "x > 0 のとき、x + 9/x の最小値とそのときの x の値を求めよ。",
        math: tex`\begin{aligned} x > 0,\; \frac{9}{x} > 0 &\text{ より } x + \frac{9}{x} \ge 2\sqrt{x \cdot \frac{9}{x}} = 2\sqrt{9} = 6 \\ \text{等号成立は } x &= \frac{9}{x} \iff x^2 = 9 \implies x = 3\;(x > 0) \end{aligned}`,
        answer: "x = 3 のとき最小値 6。"
      },
      keywords: "相加平均 相乗平均 不等式の証明 等号成立 最小値 最大値 AM-GM 式と証明"
    },
    {
      id: "math-coordinate-lines",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "図形と方程式",
      title: "直線の方程式と平行・垂直条件",
      formula: tex`y - y_1 = m(x - x_1),\qquad \text{平行: } m_1 = m_2,\quad \text{垂直: } m_1 m_2 = -1`,
      summary: "1点と傾き（または2点）から直線の方程式を立て、2直線の平行・垂直を傾きの積や一般形の法線ベクトル係数で判定する。",
      conditions: "一般形 a₁x + b₁y + c₁ = 0、a₂x + b₂y + c₂ = 0 では、y 軸に平行な直線も含めて平行条件 a₁b₂ - a₂b₁ = 0、垂直条件 a₁a₂ + b₁b₂ = 0 が成り立つ。",
      steps: [
        {
          text: "点 (x₁, y₁) を通り傾き m の直線は、直線 y = mx を x 軸方向に x₁、y 軸方向に y₁ 平行移動した y - y₁ = m(x - x₁) である。"
        },
        {
          text: "異なる2点 (x₁, y₁), (x₂, y₂) を通る直線は、x₁ ≠ x₂ のとき傾き m = (y₂ - y₁)/(x₂ - x₁) を代入し、x₁ = x₂ のときは x = x₁ となる。"
        },
        {
          text: "原点を通る2直線 y = m₁x, y = m₂x 上の点 (1, m₁), (1, m₂) と原点で三平方の定理を適用すると、垂直条件 m₁m₂ = -1 が導かれる。",
          math: tex`(1 + m_1^2) + (1 + m_2^2) = (m_1 - m_2)^2 \iff m_1 m_2 = -1`
        }
      ],
      example: {
        question: "点 (2, 1) を通り、直線 y = 2x - 3 に垂直な直線の方程式を求めよ。",
        math: tex`\begin{aligned} 2m &= -1 \implies m = -\frac{1}{2} \\ y - 1 &= -\frac{1}{2}(x - 2) \implies y = -\frac{1}{2}x + 2 \end{aligned}`,
        answer: "y = -(1/2)x + 2（または x + 2y - 4 = 0）。"
      },
      keywords: "直線の方程式 傾き 平行条件 垂直条件 座標平面 図形と方程式"
    },
    {
      id: "math-segment-ratio-coordinate",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "図形と方程式",
      title: "内分点・外分点と三角形の重心の座標",
      formula: tex`P\left(\frac{nx_1 + mx_2}{m+n},\; \frac{ny_1 + my_2}{m+n}\right),\quad Q\left(\frac{-nx_1 + mx_2}{m-n},\; \frac{-ny_1 + my_2}{m-n}\right),\quad G\left(\frac{x_1+x_2+x_3}{3},\; \frac{y_1+y_2+y_3}{3}\right)`,
      summary: "2点 A, B を m : n に内分・外分する点と、3点 A, B, C を頂点とする三角形の重心 G の座標公式。比と座標をたすき掛けにする形を覚える。",
      conditions: "m > 0, n > 0（外分点では m ≠ n）。外分点の公式は内分点の公式の n を -n に置き換えた形になっている。",
      steps: [
        {
          text: "数直線上で A(x₁), B(x₂) を m : n に内分する点 P(x) は (x - x₁) : (x₂ - x) = m : n より x = (nx₁ + mx₂)/(m+n) と求められる。"
        },
        {
          text: "座標平面では x 軸・y 軸への正射影が平行線の線分比を保つため、x 座標・y 座標ごとに数直線の公式をそのまま適用できる。"
        },
        {
          text: "重心 G は頂点 A と対辺 BC の中点 M((x₂+x₃)/2, (y₂+y₃)/2) を 2 : 1 に内分する点なので、3頂点の座標の平均になる。",
          math: tex`x_G = \frac{1 \cdot x_1 + 2 \cdot \frac{x_2+x_3}{2}}{2 + 1} = \frac{x_1 + x_2 + x_3}{3}`
        }
      ],
      example: {
        question: "2点 A(1, 2)、B(7, 5) を結ぶ線分 AB を 2 : 1 に内分する点 P と外分する点 Q の座標を求めよ。",
        math: tex`\begin{aligned} P &= \left(\frac{1\cdot 1 + 2\cdot 7}{2+1},\; \frac{1\cdot 2 + 2\cdot 5}{2+1}\right) = (5,\; 4) \\ Q &= \left(\frac{-1\cdot 1 + 2\cdot 7}{2-1},\; \frac{-1\cdot 2 + 2\cdot 5}{2-1}\right) = (13,\; 8) \end{aligned}`,
        answer: "内分点 P(5, 4)、外分点 Q(13, 8)。"
      },
      keywords: "内分点 外分点 中点 重心 座標 線分の比 図形と方程式"
    },
    {
      id: "math-point-line-distance",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "図形と方程式",
      title: "点と直線の距離の公式",
      formula: tex`d = \frac{|ax_1 + by_1 + c|}{\sqrt{a^2 + b^2}}`,
      summary: "点 (x₁, y₁) から直線 ax + by + c = 0 へ下ろした垂線の長さ d を、座標の代入と係数の平方和だけで一発で求める公式。",
      conditions: "直線は必ず一般形 ax + by + c = 0（a, b は同時には 0 でない）に直してから公式に代入する。絶対値を忘れないこと。",
      steps: [
        {
          text: "まず点 (x₁, y₁) が原点になるように全体を (-x₁, -y₁) だけ平行移動すると、直線は a(X + x₁) + b(Y + y₁) + c = 0 すなわち aX + bY + C' = 0（C' = ax₁ + by₁ + c）へ移る。"
        },
        {
          text: "原点から直線 aX + bY + C' = 0 への垂線の足 H は法線方向 (a, b) 上にあるため H(ta, tb) とおけ、直線の方程式に代入して t = -C'/(a² + b²) を得る。",
          math: tex`a(ta) + b(tb) + C' = 0 \implies t = -\frac{C'}{a^2 + b^2}`
        },
        {
          text: "距離 d = OH = √((ta)² + (tb)²) = |t|√(a² + b²) に t を代入すると公式が導かれる。",
          math: tex`d = \frac{|C'|}{a^2 + b^2}\sqrt{a^2 + b^2} = \frac{|ax_1 + by_1 + c|}{\sqrt{a^2 + b^2}}`
        }
      ],
      example: {
        question: "点 (2, -1) と直線 3x - 4y + 5 = 0 の距離 d を求めよ。",
        math: tex`d = \frac{|3\cdot 2 - 4\cdot (-1) + 5|}{\sqrt{3^2 + (-4)^2}} = \frac{|6 + 4 + 5|}{5} = \frac{15}{5} = 3`,
        answer: "3。"
      },
      keywords: "点と直線の距離 垂線の長さ 一般形 絶対値 図形と方程式"
    },
    {
      id: "math-circle-equation",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "図形と方程式",
      title: "円の方程式（標準形と一般形）",
      formula: tex`(x - a)^2 + (y - b)^2 = r^2,\qquad x^2 + y^2 + lx + my + n = 0`,
      summary: "中心 (a, b)・半径 r の円は標準形 (x-a)² + (y-b)² = r² で表される。一般形は x, y それぞれを平方完成して中心と半径を読み取る。",
      conditions: "標準形では r > 0。一般形が円を表すための条件は、平方完成した右辺が正であること、すなわち l² + m² - 4n > 0 である。",
      steps: [
        {
          text: "中心 C(a, b) から距離 r の点 P(x, y) は CP = r を満たし、2点間の距離の公式の両辺を2乗して標準形を得る。",
          math: tex`\sqrt{(x-a)^2 + (y-b)^2} = r \iff (x-a)^2 + (y-b)^2 = r^2`
        },
        {
          text: "一般形 x² + y² + lx + my + n = 0 は x と y を別々に平方完成することで標準形へ戻せる。",
          math: tex`\left(x + \frac{l}{2}\right)^2 + \left(y + \frac{m}{2}\right)^2 = \frac{l^2 + m^2 - 4n}{4}`
        },
        {
          text: "3点を通る円を求める問題では一般形に3点の座標を代入して l, m, n の連立方程式を解くと計算しやすい。"
        }
      ],
      example: {
        question: "方程式 x² + y² - 4x + 6y - 3 = 0 が表す円の中心の座標と半径を求めよ。",
        math: tex`\begin{aligned} (x - 2)^2 - 4 + (y + 3)^2 - 9 - 3 &= 0 \\ (x - 2)^2 + (y + 3)^2 &= 16 = 4^2 \end{aligned}`,
        answer: "中心 (2, -3)、半径 4。"
      },
      keywords: "円の方程式 標準形 一般形 中心 半径 平方完成 図形と方程式"
    },
    {
      id: "math-circle-line-intersection",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "図形と方程式",
      title: "円と直線の位置関係・弦の長さ",
      formula: tex`\begin{cases} d < r & \text{異なる2点で交わる（弦の長さ } L = 2\sqrt{r^2 - d^2}\text{）} \\ d = r & \text{接する} \\ d > r & \text{共有点をもたない} \end{cases}`,
      summary: "円と直線の共有点の個数は、円の中心と直線の距離 d と半径 r の大小比較で素早く判定でき、切り取る弦の長さも三平方の定理で即座に求まる。",
      conditions: "r > 0 は円の半径、d は円の中心と直線の距離。連立方程式から1文字消去した2次方程式の判別式 D を使っても同じ結論になるが、距離 d の方が計算量が少ないことが多い。",
      steps: [
        {
          text: "円の方程式から中心 C(a, b) と半径 r を読み取り、点と直線の距離の公式で C と直線の距離 d を計算する。"
        },
        {
          text: "d と r を比較して、d < r なら2点で交わり、d = r なら接し、d > r なら共有点なしと判定する。"
        },
        {
          text: "d < r のとき、中心から弦へ下ろした垂線の足は弦の中点になるため、斜辺 r・高さ d の直角三角形に三平方の定理を適用して弦の長さ L を得る。",
          math: tex`L = 2\sqrt{r^2 - d^2}`
        }
      ],
      example: {
        question: "円 x² + y² = 25 と直線 3x + 4y - 15 = 0 が交わってできる弦の長さを求めよ。",
        math: tex`\begin{aligned} d &= \frac{|3\cdot 0 + 4\cdot 0 - 15|}{\sqrt{3^2 + 4^2}} = \frac{15}{5} = 3,\qquad r = 5 \\ L &= 2\sqrt{5^2 - 3^2} = 2\cdot 4 = 8 \end{aligned}`,
        answer: "8。"
      },
      keywords: "円と直線 共有点 位置関係 接する 弦の長さ 点と直線の距離 図形と方程式"
    },
    {
      id: "math-circle-tangent-equation",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "図形と方程式",
      title: "円の接線の方程式",
      formula: tex`x_1 x + y_1 y = r^2,\qquad (x_1 - a)(x - a) + (y_1 - b)(y - b) = r^2`,
      summary: "円周上の点 (x₁, y₁) における接線の方程式は、円の方程式の2乗の片側だけを接点の座標で置き換えた美しい形で表される。",
      conditions: "点 (x₁, y₁) は必ず円周上の点（接点）であること。円外の点から引いた接線を求める場合は、接点を (x₁, y₁) とおくか、d = r を利用する。",
      steps: [
        {
          text: "円 x² + y² = r² 上の点 P(x₁, y₁) において、半径 OP の方向 (x₁, y₁) と接線は垂直に交わる。"
        },
        {
          text: "接線上の任意の点 Q(x, y) に対して、直線 OP の方向 (x₁, y₁) と PQ の方向 (x - x₁, y - y₁) の垂直条件を立てる。",
          math: tex`x_1(x - x_1) + y_1(y - y_1) = 0 \iff x_1 x + y_1 y = x_1^2 + y_1^2`
        },
        {
          text: "点 P が円周上にあることから x₁² + y₁² = r² を代入すると x₁x + y₁y = r² が得られ、平行移動すれば中心 (a, b) の円にも拡張できる。"
        }
      ],
      example: {
        question: "円 x² + y² = 10 上の点 (1, 3) における接線の方程式を求めよ。",
        math: tex`1^2 + 3^2 = 10 \text{ より点 } (1, 3) \text{ は円周上} \implies 1\cdot x + 3\cdot y = 10`,
        answer: "x + 3y = 10。"
      },
      keywords: "円の接線 接線の方程式 接点 x1x+y1y=r^2 図形と方程式"
    },
    {
      id: "math-two-circle-positions",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "図形と方程式",
      title: "2つの円の位置関係と交点を通る図形",
      formula: tex`\text{外離: } d > r + r',\quad \text{外接: } d = r + r',\quad \text{2交点: } |r-r'| < d < r+r',\quad \text{内接: } d = |r-r'|`,
      summary: "異なる2つの円の位置関係は中心間距離 d と半径の和 r+r'・差 |r-r'| の比較で5通りに分類される。2円の交点を通る直線や円は k 倍して足す式で表せる。",
      conditions: "2円の半径を r, r' (r, r' > 0)、中心間の距離を d とする。一方の円が他方の内部にある条件は d < |r - r'|。 d = 0 かつ r = r' の場合は同じ円で、円周全体が共通となる。",
      steps: [
        {
          text: "2つの円をそれぞれ標準形に直し、中心の座標と半径 r, r' を求めて中心間の距離 d を計算する。"
        },
        {
          text: "異なる2円について d と |r - r'|、r + r' の大小を比べ、外離・外接・2点で交わる・内接・内部の5分類のどれに当たるかを判定する。"
        },
        {
          text: "2つの円 f(x, y) = 0、g(x, y) = 0 が2点で交わるとき、k f(x, y) + g(x, y) = 0 はその2交点を通る図形を表し、特に k = -1 とすると x², y² が消えて2交点を通る直線の方程式になる。",
          math: tex`k(x^2 + y^2 + l_1 x + m_1 y + n_1) + (x^2 + y^2 + l_2 x + m_2 y + n_2) = 0`
        }
      ],
      example: {
        question: "2つの円 x² + y² = 4 と (x - 4)² + (y - 3)² = 9 の位置関係を調べよ。",
        math: tex`\begin{aligned} &\text{中心 } (0, 0),\; (4, 3),\quad \text{半径 } r_1 = 2,\; r_2 = 3 \\ &d = \sqrt{(4 - 0)^2 + (3 - 0)^2} = 5 = r_1 + r_2 \end{aligned}`,
        answer: "中心間距離 d = 5 が半径の和 r₁ + r₂ = 5 に等しいため、2つの円は外接する。"
      },
      keywords: "2つの円 位置関係 外接 内接 中心間距離 交点を通る円 共通弦 図形と方程式"
    },
    {
      id: "math-perpendicular-bisector-locus",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "図形と方程式",
      title: "点の軌跡の求め方（垂直二等分線・アポロニウスの円）",
      formula: tex`AP = BP \iff (x-x_1)^2 + (y-y_1)^2 = (x-x_2)^2 + (y-y_2)^2`,
      summary: "与えられた幾何的条件を満たす動点 P(x, y) の集合（軌跡）は、条件を x, y の方程式に翻訳し、逆（除外点がないか）を確かめて求める。",
      conditions: "AP : BP = m : n (m > 0, n > 0) の軌跡は、m = n なら線分 AB の垂直二等分線、m ≠ n なら線分 AB を m : n に内分・外分する2点を直径の両端とする円（アポロニウスの円）。",
      steps: [
        {
          text: "求める軌跡上の動点を P(x, y) とおき、問題で与えられた図形的条件を座標の等式で表す（距離条件は両辺が 0 以上なので2乗して根号を消す）。"
        },
        {
          text: "連動する別の点 Q(s, t) がある場合は、s, t を x, y で表して点 Q の満たす方程式に代入し、媒介変数 s, t を消去する。"
        },
        {
          text: "得られた方程式が表す図形を特定し、逆にその図形上のすべての点が元の条件を満たすか（分母が 0 になる点や三角形が潰れる点などの除外点がないか）を確認する。"
        }
      ],
      example: {
        question: "2点 A(-1, 0)、B(3, 2) から等距離にある点 P の軌跡を求めよ。",
        math: tex`\begin{aligned} AP^2 &= BP^2 \\ (x + 1)^2 + y^2 &= (x - 3)^2 + (y - 2)^2 \\ x^2 + 2x + 1 + y^2 &= x^2 - 6x + 9 + y^2 - 4y + 4 \\ 8x + 4y &= 12 \implies 2x + y - 3 = 0 \end{aligned}`,
        answer: "直線 2x + y - 3 = 0（線分 AB の垂直二等分線）。"
      },
      keywords: "軌跡 垂直二等分線 アポロニウスの円 動点 除外点 媒介変数消去 図形と方程式"
    },
    {
      id: "math-inequality-region",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "図形と方程式",
      title: "不等式の表す領域と線形計画法",
      formula: tex`y > f(x) \text{（曲線の上側）},\qquad (x-a)^2 + (y-b)^2 < r^2 \text{（円の内部）}`,
      summary: "x, y の不等式は座標平面上の領域を表す。連立不等式の表す領域上で ax + by = k の最大値・最小値を求める手法を線形計画法という。",
      conditions: "等号を含む不等式（≦, ≧）は境界線を含み、含まない（<, >）は境界線を含まない。積の不等式 F(x,y)G(x,y) > 0 は同符号の領域（市松模様）になる。",
      steps: [
        {
          text: "連立不等式の各境界線（直線や円）を座標平面に描き、交点の座標を求めてすべてを満たす共通領域を図示する。"
        },
        {
          text: "最大・最小を求めたい式を k とおき（例: 2x + 3y = k）、k を y 切片などと結びつけた直線・曲線群として捉える。",
          math: tex`ax + by = k \iff y = -\frac{a}{b}x + \frac{k}{b} \quad (b \ne 0)`
        },
        {
          text: "直線が領域と共有点をもつ範囲で y 切片 k/b が最も上・下に来る位置（領域の頂点や境界円への接点）を探し、そのときの k の値を求める。"
        }
      ],
      example: {
        question: "x ≧ 0、y ≧ 0、x + y ≦ 4、x + 2y ≦ 6 をすべて満たすとき、2x + 3y の最大値を求めよ。",
        math: tex`\begin{aligned} &\text{領域の頂点は } (0,0),\; (4,0),\; (2,2),\; (0,3) \\ &2x + 3y = k \text{ に各頂点を代入すると } 0,\; 8,\; 10,\; 9 \end{aligned}`,
        answer: "x = 2、y = 2 のとき最大値 10。"
      },
      keywords: "領域 不等式の表す領域 線形計画法 最大値 最小値 境界線 図形と方程式"
    },
    {
      id: "math-trig-graph-period",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "三角関数",
      title: "弧度法・扇形と三角関数のグラフ・周期",
      formula: tex`l = r\theta,\quad S = \frac{1}{2}r^2\theta = \frac{1}{2}rl,\qquad y = A\sin(\omega x + \phi) \text{ の周期 } T = \frac{2\pi}{|\omega|}`,
      summary: "半径と等しい弧に対する中心角を 1 ラジアンとする弧度法により、扇形の公式や三角関数の周期・グラフの拡大縮小が簡潔に表される。",
      conditions: "180° = π ラジアン。y = A sin(ωx + φ) や y = A cos(ωx + φ) は振幅 |A|、周期 2π/|ω|、x 軸方向の平行移動 -φ/ω。y = tan(ωx + φ) の周期は π/|ω|。 正弦・余弦で示した周期は A ≠ 0、ω ≠ 0 のときの最小正周期。正接では ω ≠ 0 とする。",
      steps: [
        {
          text: "度数法と弧度法は 180° = π を基準に換算する（30° = π/6、45° = π/4、60° = π/3、90° = π/2）。"
        },
        {
          text: "半径 r、中心角 θ ラジアンの扇形は全周 2π に対する比 θ/(2π) を掛けるだけで弧長 l = rθ、面積 S = (1/2)r²θ が得られる。"
        },
        {
          text: "グラフ y = A sin(ωx + φ) はまず ω でくくって y = A sin{ω(x + φ/ω)} と変形すると、x 軸方向へ 1/|ω| 倍、y 軸方向へ A 倍、x 軸方向へ -φ/ω 平行移動した形と正確に読み取れる。",
          math: tex`y = A\sin\left\{\omega\left(x + \frac{\phi}{\omega}\right)\right\}`
        }
      ],
      example: {
        question: "関数 y = 3 sin(2x - π/3) の振幅、周期、最大値、最小値を求めよ。",
        math: tex`\text{振幅 } = 3,\qquad T = \frac{2\pi}{2} = \pi,\qquad -3 \le 3\sin\left(2x - \frac{\pi}{3}\right) \le 3`,
        answer: "振幅 3、周期 π、最大値 3、最小値 -3。"
      },
      keywords: "弧度法 ラジアン 扇形 三角関数 グラフ 周期 振幅 平行移動"
    },
    {
      id: "math-trig-general-solutions",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "三角関数",
      title: "三角方程式の一般解と単位円による解法",
      formula: tex`\begin{aligned} \sin\theta = \sin\alpha &\iff \theta = \alpha + 2n\pi \text{ または } (\pi - \alpha) + 2n\pi \\ \cos\theta = \cos\alpha &\iff \theta = \pm\alpha + 2n\pi \end{aligned}`,
      summary: "三角関数は周期的に同じ値を繰り返すため、単位円上で y 座標 (sin)・x 座標 (cos)・傾き (tan) が一致する動径をすべて読み取る。",
      conditions: "n は任意の整数。tanθ = tanα の一般解は θ = α + nπ。指定範囲（例: 0 ≦ θ < 2π）があるときは、単位円上でその範囲に入る角だけを列挙する。",
      steps: [
        {
          text: "単位円 x² + y² = 1 を描き、sinθ = k なら水平線 y = k、cosθ = k なら垂直線 x = k、tanθ = k なら原点を通る傾き k の直線との交点をとる。"
        },
        {
          text: "交点の動径が表す基本の角を1周 [0, 2π) の中で特定する（sin なら y 軸対称な2点、cos なら x 軸対称な2点、tan なら原点対称な2点）。"
        },
        {
          text: "一般解では周期 2nπ（tan は nπ）を加え、範囲指定がある問題では指定区間内のすべての角を漏れなく答える。"
        }
      ],
      example: {
        question: "0 ≦ θ < 2π のとき、方程式 sinθ = √3/2 および cosθ = -1/2 をそれぞれ解け。",
        math: tex`\begin{aligned} \sin\theta &= \frac{\sqrt{3}}{2} \implies \theta = \frac{\pi}{3},\; \frac{2\pi}{3} \\ \cos\theta &= -\frac{1}{2} \implies \theta = \frac{2\pi}{3},\; \frac{4\pi}{3} \end{aligned}`,
        answer: "sinθ = √3/2 の解は θ = π/3, 2π/3。cosθ = -1/2 の解は θ = 2π/3, 4π/3。"
      },
      keywords: "三角方程式 一般解 単位円 動径 sin cos tan 三角関数"
    },
    {
      id: "math-trig-interval-inequality",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "三角関数",
      title: "範囲付き三角不等式の解法",
      formula: tex`0 \le \theta < 2\pi \implies \phi \le \omega\theta + \phi < 2\omega\pi + \phi`,
      summary: "角の部分が ωθ + φ のように変換された三角不等式は、t = ωθ + φ と置き換えて「新しい角 t の変域」を正確に求めたうえで単位円から読み取る。",
      conditions: "ω > 0 とする。2次式の三角不等式（例: 2sin²θ - cosθ - 1 ≧ 0）は相互関係 sin²θ + cos²θ = 1 で関数を1種類に統一してから因数分解する。",
      steps: [
        {
          text: "角の式を t = ωθ + φ とおき、元の範囲（例: 0 ≦ θ < 2π）から t の範囲 [φ, 2ωπ + φ) を計算する。"
        },
        {
          text: "単位円を描き、t の開始点 φ から終点まで反時計回りに辿りながら、不等式を満たす弧の区間をすべて書き出す。"
        },
        {
          text: "得られた t の不等式に t = ωθ + φ を戻して θ について解く。範囲の端点が含まれるか（≦ か < か）を最後に確認する。"
        }
      ],
      example: {
        question: "0 ≦ θ < 2π のとき、三角不等式 cos(θ - π/6) ≧ 1/2 を解け。",
        math: tex`\begin{aligned} t &= \theta - \frac{\pi}{6} \text{ とおくと } -\frac{\pi}{6} \le t < \frac{11\pi}{6} \\ \cos t \ge \frac{1}{2} &\implies -\frac{\pi}{6} \le t \le \frac{\pi}{3},\quad \frac{5\pi}{3} \le t < \frac{11\pi}{6} \\ \theta = t + \frac{\pi}{6} &\implies 0 \le \theta \le \frac{\pi}{2},\quad \frac{11\pi}{6} \le \theta < 2\pi \end{aligned}`,
        answer: "0 ≦ θ ≦ π/2、11π/6 ≦ θ < 2π。"
      },
      keywords: "三角不等式 変域 置換 単位円 三角関数"
    },
    {
      id: "math-trig-synthesis",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "三角関数",
      title: "三角関数の合成",
      formula: tex`a\sin\theta + b\cos\theta = \sqrt{a^2 + b^2}\sin(\theta + \alpha) \qquad \left(\cos\alpha = \frac{a}{\sqrt{a^2+b^2}},\; \sin\alpha = \frac{b}{\sqrt{a^2+b^2}}\right)`,
      summary: "同じ角 θ の sinθ と cosθ の1次結合を1つの sin にまとめる公式。方程式・不等式や最大値・最小値の問題で必須となる。",
      conditions: "a, b は同時には 0 でない実数。補助角 α は座標平面上の点 (a, b) の偏角に一致する（sin の係数が x 座標、cos の係数が y 座標）。",
      steps: [
        {
          text: "係数の2乗和の平方根 r = √(a² + b²) で式全体をくくる。",
          math: tex`a\sin\theta + b\cos\theta = r\left(\frac{a}{r}\sin\theta + \frac{b}{r}\cos\theta\right)`
        },
        {
          text: "(a/r)² + (b/r)² = 1 なので、cosα = a/r、sinα = b/r を満たす角 α が単位円上にただ1つ（周期を除いて）存在する。"
        },
        {
          text: "加法定理 sin(θ + α) = sinθ cosα + cosθ sinα を逆向きに適用すると、r sin(θ + α) の形に合成できる。",
          math: tex`r(\sin\theta\cos\alpha + \cos\theta\sin\alpha) = r\sin(\theta + \alpha)`
        }
      ],
      example: {
        question: "sinθ + √3 cosθ を r sin(θ + α) の形に合成し、最大値と最小値を求めよ。",
        math: tex`\begin{aligned} r &= \sqrt{1^2 + (\sqrt{3})^2} = 2,\quad \cos\alpha = \frac{1}{2},\; \sin\alpha = \frac{\sqrt{3}}{2} \implies \alpha = \frac{\pi}{3} \\ \sin\theta + \sqrt{3}\cos\theta &= 2\sin\left(\theta + \frac{\pi}{3}\right) \end{aligned}`,
        answer: "2 sin(θ + π/3)。最大値は 2、最小値は -2。"
      },
      keywords: "三角関数の合成 合成公式 補助角 加法定理 最大値 最小値 三角関数"
    },
    {
      id: "math-trig-addition",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "三角関数",
      title: "三角関数の加法定理",
      formula: tex`\begin{aligned} \sin(\alpha \pm \beta) &= \sin\alpha\cos\beta \pm \cos\alpha\sin\beta \\ \cos(\alpha \pm \beta) &= \cos\alpha\cos\beta \mp \sin\alpha\sin\beta \\ \tan(\alpha \pm \beta) &= \frac{\tan\alpha \pm \tan\beta}{1 \mp \tan\alpha\tan\beta} \end{aligned}`,
      summary: "2つの角の和・差の三角関数をそれぞれの角の三角関数で表す最重要公式。2倍角・半角・合成・和積・積和などすべての派生公式の出発点になる。",
      conditions: "複号同順。tan の公式は分母が 0 にならず各 tan が定義される角に対して成り立つ。2直線のなす角 θ にも tanθ = |(m₁ - m₂)/(1 + m₁m₂)| として応用される。",
      steps: [
        {
          text: "単位円上の2点 A(cosα, sinα), B(cosβ, sinβ) の距離の2乗 AB² を、座標の公式と余弦定理の2通りで表して比較する。",
          math: tex`\begin{aligned} AB^2 &= (\cos\alpha - \cos\beta)^2 + (\sin\alpha - \sin\beta)^2 = 2 - 2(\cos\alpha\cos\beta + \sin\alpha\sin\beta) \\ AB^2 &= 1^2 + 1^2 - 2\cdot 1\cdot 1\cos(\alpha - \beta) = 2 - 2\cos(\alpha - \beta) \end{aligned}`
        },
        {
          text: "比較より cos(α - β) = cosα cosβ + sinα sinβ を得、β を -β に替えて cos(α + β)、さらに α を π/2 - α に替えて sin(α ± β) を導く。"
        },
        {
          text: "tan(α ± β) = sin(α ± β)/cos(α ± β) の分母・分子を cosα cosβ で割ると tan の加法定理が得られる。"
        }
      ],
      example: {
        question: "加法定理を用いて sin 75° と cos 15° の値を求めよ。",
        math: tex`\begin{aligned} \sin 75^\circ &= \sin(45^\circ + 30^\circ) = \frac{\sqrt{2}}{2}\cdot\frac{\sqrt{3}}{2} + \frac{\sqrt{2}}{2}\cdot\frac{1}{2} = \frac{\sqrt{6} + \sqrt{2}}{4} \\ \cos 15^\circ &= \cos(45^\circ - 30^\circ) = \frac{\sqrt{2}}{2}\cdot\frac{\sqrt{3}}{2} + \frac{\sqrt{2}}{2}\cdot\frac{1}{2} = \frac{\sqrt{6} + \sqrt{2}}{4} \end{aligned}`,
        answer: "sin 75° = cos 15° = (√6 + √2)/4。"
      },
      keywords: "加法定理 三角関数 2直線のなす角 sin cos tan 和 差"
    },
    {
      id: "math-trig-double-half",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "三角関数",
      title: "2倍角・半角・3倍角の公式",
      formula: tex`\sin 2\alpha = 2\sin\alpha\cos\alpha,\quad \cos 2\alpha = 2\cos^2\alpha - 1 = 1 - 2\sin^2\alpha,\quad \sin^2\frac{\alpha}{2} = \frac{1 - \cos\alpha}{2}`,
      summary: "加法定理で β = α とおいた2倍角の公式と、それを逆に解いた半角の公式。次数を下げる（2乗を1次にする）変形にも頻出する。",
      conditions: "cos²(α/2) = (1 + cosα)/2、tan 2α = 2tanα / (1 - tan²α)、tan²(α/2) = (1 - cosα)/(1 + cosα)。半角の平方根を外すときは α/2 の象限で符号を決める。",
      steps: [
        {
          text: "加法定理で β = α とおくと sin 2α = 2 sinα cosα、cos 2α = cos²α - sin²α が直ちに得られる。"
        },
        {
          text: "sin²α + cos²α = 1 を用いて cos 2α を cos だけ・sin だけの式に書き換える。",
          math: tex`\cos 2\alpha = \cos^2\alpha - \sin^2\alpha = 2\cos^2\alpha - 1 = 1 - 2\sin^2\alpha`
        },
        {
          text: "α を α/2 に置き換えて sin²(α/2), cos²(α/2) について解くと半角の公式が得られる。また 3α = 2α + α に加法定理を適用すると3倍角の公式も導ける。",
          math: tex`\sin 3\alpha = 3\sin\alpha - 4\sin^3\alpha,\qquad \cos 3\alpha = 4\cos^3\alpha - 3\cos\alpha`
        }
      ],
      example: {
        question: "0 < α < π/2 で sinα = 3/5 のとき、sin 2α、cos 2α、sin(α/2) の値を求めよ。",
        math: tex`\begin{aligned} \cos\alpha &= \sqrt{1 - \frac{9}{25}} = \frac{4}{5} \\ \sin 2\alpha &= 2\cdot\frac{3}{5}\cdot\frac{4}{5} = \frac{24}{25},\qquad \cos 2\alpha = 1 - 2\cdot\frac{9}{25} = \frac{7}{25} \\ \sin^2\frac{\alpha}{2} &= \frac{1 - 4/5}{2} = \frac{1}{10} \implies \sin\frac{\alpha}{2} = \frac{\sqrt{10}}{10} \end{aligned}`,
        answer: "sin 2α = 24/25、cos 2α = 7/25、sin(α/2) = √10/10。"
      },
      keywords: "2倍角の公式 半角の公式 3倍角の公式 次数下げ 加法定理 三角関数"
    },
    {
      id: "math-sum-to-product",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "三角関数",
      title: "和積の公式（三角関数の和・差を積に変換）",
      formula: tex`\sin A + \sin B = 2\sin\frac{A+B}{2}\cos\frac{A-B}{2},\qquad \cos A + \cos B = 2\cos\frac{A+B}{2}\cos\frac{A-B}{2}`,
      summary: "三角関数の和や差を積の形に因数分解する公式。sin 3x + sin x = 0 のような三角方程式を「積 = 0」の形へ持ち込むのに使う。",
      conditions: "差の2公式は sin A - sin B = 2 cos((A+B)/2) sin((A-B)/2)、cos A - cos B = -2 sin((A+B)/2) sin((A-B)/2)。特に cos A - cos B の先頭のマイナスに注意する。",
      steps: [
        {
          text: "A = α + β、B = α - β とおくと、α = (A+B)/2、β = (A-B)/2 と表せる。"
        },
        {
          text: "sin(α + β) と sin(α - β) の加法定理を足し引きすると sin の和積公式が得られる。",
          math: tex`\begin{aligned} \sin A + \sin B &= 2\sin\frac{A+B}{2}\cos\frac{A-B}{2} \\ \sin A - \sin B &= 2\cos\frac{A+B}{2}\sin\frac{A-B}{2} \end{aligned}`
        },
        {
          text: "同様に cos(α + β) と cos(α - β) の加法定理を足し引きすると cos の和積公式が得られる。丸暗記に頼らず加法定理から数秒で再現できると安全である。",
          math: tex`\begin{aligned} \cos A + \cos B &= 2\cos\frac{A+B}{2}\cos\frac{A-B}{2} \\ \cos A - \cos B &= -2\sin\frac{A+B}{2}\sin\frac{A-B}{2} \end{aligned}`
        }
      ],
      example: {
        question: "0 ≦ x < π のとき、和積の公式を用いて方程式 sin 3x + sin x = 0 を解け。",
        math: tex`\begin{aligned} \sin 3x + \sin x &= 2\sin\frac{3x+x}{2}\cos\frac{3x-x}{2} = 2\sin 2x\cos x = 0 \\ \sin 2x = 0 &\implies x = 0,\; \frac{\pi}{2}\quad (0 \le 2x < 2\pi) \\ \cos x = 0 &\implies x = \frac{\pi}{2} \end{aligned}`,
        answer: "x = 0, π/2。"
      },
      keywords: "和積 和積の公式 和を積に 因数分解 三角関数 加法定理 sin cos",
      advanced: true
    },
    {
      id: "math-product-to-sum",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "三角関数",
      title: "積和の公式（三角関数の積を和・差に変換）",
      formula: tex`\sin\alpha\cos\beta = \frac{1}{2}\{\sin(\alpha+\beta) + \sin(\alpha-\beta)\},\qquad \cos\alpha\cos\beta = \frac{1}{2}\{\cos(\alpha+\beta) + \cos(\alpha-\beta)\}`,
      summary: "三角関数の積を和や差に展開する公式。異なる角の積を1次の和に直せるため、値の計算や数Ⅲの三角関数の積分で極めてよく使われる。",
      conditions: "sinα sinβ = -(1/2){cos(α+β) - cos(α-β)}、cosα sinβ = (1/2){sin(α+β) - sin(α-β)}。sin 同士の積につくマイナス符号に注意する。",
      steps: [
        {
          text: "sin の加法定理の和をとると cosα sinβ の項が消えて 2 sinα cosβ が残るため、両辺を 2 で割る。",
          math: tex`\sin(\alpha+\beta) + \sin(\alpha-\beta) = 2\sin\alpha\cos\beta`
        },
        {
          text: "cos の加法定理の和と差をとると、それぞれ cosα cosβ と sinα sinβ の公式が導かれる。",
          math: tex`\begin{aligned} \cos\alpha\cos\beta &= \frac{1}{2}\{\cos(\alpha+\beta) + \cos(\alpha-\beta)\} \\ \sin\alpha\sin\beta &= -\frac{1}{2}\{\cos(\alpha+\beta) - \cos(\alpha-\beta)\} \end{aligned}`
        },
        {
          text: "和積の公式と逆変換の関係にあり、積を和にばらしたいとき（積分や計算）は積和、和を積にまとめたいとき（方程式）は和積と使い分ける。"
        }
      ],
      example: {
        question: "積和の公式を用いて sin 75° cos 15° の値を求めよ。",
        math: tex`\begin{aligned} \sin 75^\circ \cos 15^\circ &= \frac{1}{2}\{\sin(75^\circ + 15^\circ) + \sin(75^\circ - 15^\circ)\} \\ &= \frac{1}{2}(\sin 90^\circ + \sin 60^\circ) = \frac{1}{2}\left(1 + \frac{\sqrt{3}}{2}\right) = \frac{2 + \sqrt{3}}{4} \end{aligned}`,
        answer: "(2 + √3)/4。"
      },
      keywords: "積和 積和の公式 積を和に 三角関数 加法定理 sin cos 積分",
      advanced: true
    },
    {
      id: "math-rational-exponents",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "指数・対数関数",
      title: "累乗根と有理数指数の指数法則",
      formula: tex`a^0 = 1,\quad a^{-n} = \frac{1}{a^n},\quad a^{\frac{m}{n}} = \sqrt[n]{a^m},\qquad a^p a^q = a^{p+q},\quad (a^p)^q = a^{pq}`,
      summary: "指数法則がそのまま成り立つように、指数を自然数から 0・負の整数・有理数（分数）・実数へと拡張する。",
      conditions: "有理数指数・実数指数では底は正の数 a > 0, b > 0 とする（負の数の分数乗は実数で一意に定まらないため）。n 乗根 ⁿ√a は a > 0 で正の実数根を表す。",
      steps: [
        {
          text: "指数法則 aᵐ aⁿ = aᵐ⁺ⁿ が m = 0 や負の整数でも成り立つようにするには、a⁰ = 1、a⁻ⁿ = 1/aⁿ と定めるのが必然となる。"
        },
        {
          text: "さらに (a^(1/n))ⁿ = a¹ = a を満たす正の数として a^(1/n) = ⁿ√a と定義し、a^(m/n) = (ⁿ√a)ᵐ = ⁿ√(aᵐ) へ拡張する。"
        },
        {
          text: "累乗根が混在する計算は、すべて同じ素数の有理数指数（分数乗）に直してから指数法則で一気に整理するとミスが減る。",
          math: tex`\frac{a^p}{a^q} = a^{p-q},\qquad (ab)^p = a^p b^p`
        }
      ],
      example: {
        question: "8^(2/3) × 4^(-1/2) ÷ 2^(-1/2) の値を求めよ。",
        math: tex`\begin{aligned} 8^{\frac{2}{3}} \times 4^{-\frac{1}{2}} \div 2^{-\frac{1}{2}} &= (2^3)^{\frac{2}{3}} \cdot (2^2)^{-\frac{1}{2}} \cdot 2^{\frac{1}{2}} \\ &= 2^2 \cdot 2^{-1} \cdot 2^{\frac{1}{2}} = 2^{\frac{3}{2}} = 2\sqrt{2} \end{aligned}`,
        answer: "2√2。"
      },
      keywords: "指数法則 累乗根 有理数指数 分数指数 負の指数 指数関数"
    },
    {
      id: "math-exponential-log-inequality",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "指数・対数関数",
      title: "指数・対数方程式と不等式（底の大小と真数条件）",
      formula: tex`\begin{aligned} a > 1 &: \quad a^p < a^q \iff p < q,\quad \log_a M < \log_a N \iff 0 < M < N \\ 0 < a < 1 &: \quad a^p < a^q \iff p > q,\quad \log_a M < \log_a N \iff M > N > 0 \end{aligned}`,
      summary: "指数関数・対数関数のグラフは a > 1 で単調増加、0 < a < 1 で単調減少であるため、底を揃えて比較するとき 0 < a < 1 では不等号が反転する。",
      conditions: "底の条件は a > 0 かつ a ≠ 1。対数方程式・不等式では式変形をする前に元の式から真数条件（すべての真数 > 0）を必ず書き出す。",
      steps: [
        {
          text: "対数を含む問題では最優先で真数条件（真数 > 0）を求め、後で得た解との共通部分をとる準備をする。"
        },
        {
          text: "底の変換公式や指数法則を用いて両辺の底を同じ数 a に揃える。aˣ = t (> 0) とおく2次式型では必ず t > 0 の範囲を付す。"
        },
        {
          text: "底 a が 1 より大きければ不等号の向きをそのまま、0 < a < 1 であれば不等号の向きを逆にして指数・真数どうしを比較する。"
        }
      ],
      example: {
        question: "対数不等式 log_(1/2)(x - 1) > -2 を解け。",
        math: tex`\begin{aligned} &\text{真数条件: } x - 1 > 0 \implies x > 1 \\ &-2 = \log_{\frac{1}{2}}\left(\frac{1}{2}\right)^{-2} = \log_{\frac{1}{2}} 4 \\ &\text{底 } \frac{1}{2} \text{ は } 0 < \frac{1}{2} < 1 \text{ なので } x - 1 < 4 \implies x < 5 \\ &\text{真数条件と合わせて } 1 < x < 5 \end{aligned}`,
        answer: "1 < x < 5。"
      },
      keywords: "指数方程式 指数不等式 対数方程式 対数不等式 真数条件 底の大小 単調増加 単調減少"
    },
    {
      id: "math-logarithm",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "指数・対数関数",
      title: "対数の定義と性質",
      formula: tex`a^p = M \iff p = \log_a M,\qquad \log_a MN = \log_a M + \log_a N,\quad \log_a \frac{M}{N} = \log_a M - \log_a N,\quad \log_a M^k = k\log_a M`,
      summary: "対数 logₐ M は「底 a を何乗すると M になるか」を表す指数そのものであり、掛け算を足し算に、累乗を定数倍へ変換する性質をもつ。",
      conditions: "底の条件 a > 0, a ≠ 1、真数条件 M > 0, N > 0。k は任意の実数。特に logₐ 1 = 0、logₐ a = 1、a^(logₐ M) = M。",
      steps: [
        {
          text: "p = logₐ M, q = logₐ N とおくと定義より aᵖ = M, aᵠ = N となる。"
        },
        {
          text: "指数法則 MN = aᵖ aᵠ = aᵖ⁺ᵠ の両辺を対数の定義で読み替えると、積の対数が和になる公式が得られる。",
          math: tex`\log_a MN = p + q = \log_a M + \log_a N`
        },
        {
          text: "同様に M/N = aᵖ⁻ᵠ から商の公式、Mᵏ = (aᵖ)ᵏ = aᵏᵖ から累乗の公式が導かれる。対数の計算では係数を肩に乗せてから1つの log にまとめる。"
        }
      ],
      example: {
        question: "log₁₀ 25 + 2 log₁₀ 2 の値を求めよ。",
        math: tex`\log_{10} 25 + 2\log_{10} 2 = \log_{10} 25 + \log_{10} 2^2 = \log_{10}(25 \times 4) = \log_{10} 100 = 2`,
        answer: "2。"
      },
      keywords: "対数 log 定義 対数の性質 真数 底 指数 指数・対数関数"
    },
    {
      id: "math-log-change-base",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "指数・対数関数",
      title: "底の変換公式",
      formula: tex`\log_a b = \frac{\log_c b}{\log_c a}`,
      summary: "異なる底をもつ対数どうしを任意の新しい底 c に統一するための公式。分子に元の真数、分母に元の底が来る。",
      conditions: "a, b, c はいずれも正の数で、a ≠ 1、c ≠ 1 とする。特に c = b とおくと logₐ b = 1 / log_b a が得られる。",
      steps: [
        {
          text: "p = logₐ b とおくと、対数の定義より aᵖ = b が成り立つ。"
        },
        {
          text: "両辺は正なので、新しい底 c で対数をとると log_c(aᵖ) = log_c b すなわち p log_c a = log_c b となる。",
          math: tex`p\log_c a = \log_c b`
        },
        {
          text: "a ≠ 1 より log_c a ≠ 0 なので両辺を log_c a で割ると公式が得られる。複数個の対数が混在するときは最も小さい素数（2 や 3 や 10 など）に底を揃える。"
        }
      ],
      example: {
        question: "log₄ 9 × log₃ 8 の値を求めよ。",
        math: tex`\log_4 9 \times \log_3 8 = \frac{\log_2 9}{\log_2 4} \cdot \frac{\log_2 8}{\log_2 3} = \frac{2\log_2 3}{2} \cdot \frac{3}{\log_2 3} = 3`,
        answer: "3。"
      },
      keywords: "底の変換公式 対数 log 底を揃える 逆数 指数・対数関数"
    },
    {
      id: "math-common-log-digits",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "指数・対数関数",
      title: "常用対数と桁数・小数首位",
      formula: tex`N \text{ が } n \text{ 桁の整数} \iff n - 1 \le \log_{10} N < n,\qquad \text{小数第 } k \text{ 位に初めて0でない数字} \iff -k \le \log_{10} N < -k + 1`,
      summary: "底を 10 とする常用対数 log₁₀ N の整数部分（指標）から巨大な数の桁数や極小数の小数首位が分かり、小数部分（仮数）から最高位の数字も求められる。",
      conditions: "N > 0。n, k は自然数。不等号の左側に等号（≦）、右側に等号なし（<）が付く点に注意する（例: 10² = 100 は 3 桁で log₁₀ 100 = 2）。",
      steps: [
        {
          text: "整数 N が n 桁であることは 10ⁿ⁻¹ ≦ N < 10ⁿ と同値であり、底 10 (> 1) の常用対数をとると n - 1 ≦ log₁₀ N < n が得られる。"
        },
        {
          text: "0 < N < 1 で小数第 k 位に初めて 0 でない数字が現れることは 10⁻ᵏ ≦ N < 10⁻ᵏ⁺¹ と同値であり、対数をとると -k ≦ log₁₀ N < -k + 1 となる。"
        },
        {
          text: "最高位の数字を求めたいときは、log₁₀ N = m + α (0 ≦ α < 1) の小数部分 α について log₁₀ d ≦ α < log₁₀(d+1) を満たす1桁の整数 d を探す。",
          math: tex`N = 10^{\alpha} \times 10^m,\qquad 1 \le 10^{\alpha} < 10`
        }
      ],
      example: {
        question: "log₁₀ 2 = 0.3010 とするとき、2²⁰ は何桁の整数か求めよ。",
        math: tex`\begin{aligned} \log_{10} 2^{20} &= 20\log_{10} 2 = 20 \times 0.3010 = 6.020 \\ 6 &\le \log_{10} 2^{20} < 7 \implies 10^6 \le 2^{20} < 10^7 \end{aligned}`,
        answer: "7桁の整数。"
      },
      keywords: "常用対数 桁数 小数首位 最高位 log10 指数・対数関数"
    },
    {
      id: "math-power-derivative",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "微分法（数Ⅱ）",
      title: "微分係数・導関数の定義とべき関数の微分",
      formula: tex`f'(x) = \lim_{h \to 0}\frac{f(x+h) - f(x)}{h},\qquad (x^n)' = nx^{n-1}`,
      summary: "平均変化率の極限として瞬間的な変化率（接線の傾き）を定義したものが導関数であり、多項式は各項に (xⁿ)' = n xⁿ⁻¹ と線形性を適用して微分できる。",
      conditions: "数Ⅱの範囲では n は自然数（定数 c の微分は c' = 0）。導関数の線形性 {af(x) + bg(x)}' = a f'(x) + b g'(x) が成り立つ。",
      steps: [
        {
          text: "x から x+h までの平均変化率 {f(x+h) - f(x)} / h において h → 0 とした極限値が導関数 f'(x)、x = a を代入した値が微分係数 f'(a) である。"
        },
        {
          text: "f(x) = xⁿ に二項定理を適用して差分商を計算すると、h を含む項は極限で 0 になり n xⁿ⁻¹ だけが残る。",
          math: tex`\frac{(x+h)^n - x^n}{h} = \frac{nx^{n-1}h + {}_n\mathrm{C}_2 x^{n-2}h^2 + \dots + h^n}{h} \xrightarrow{h \to 0} nx^{n-1}`
        },
        {
          text: "定数倍と和・差の微分公式を組み合わせて、任意の多項式を項ごとに微分する。"
        }
      ],
      example: {
        question: "関数 f(x) = x³ - 4x² + 5x - 1 の導関数 f'(x) と、x = 2 における微分係数 f'(2) を求めよ。",
        math: tex`\begin{aligned} f'(x) &= 3x^2 - 8x + 5 \\ f'(2) &= 3 \cdot 2^2 - 8 \cdot 2 + 5 = 12 - 16 + 5 = 1 \end{aligned}`,
        answer: "f'(x) = 3x² - 8x + 5、f'(2) = 1。"
      },
      keywords: "微分 導関数 微分係数 平均変化率 極限 べき関数 微分法"
    },
    {
      id: "math-derivative-tangent-normal",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "微分法（数Ⅱ）",
      title: "曲線の接線・法線の方程式",
      formula: tex`\text{接線: } y - f(a) = f'(a)(x - a),\qquad \text{法線: } y - f(a) = -\frac{1}{f'(a)}(x - a)`,
      summary: "曲線 y = f(x) 上の点 (a, f(a)) における接線の傾きは微分係数 f'(a) に等しい。接点を通って接線に垂直な直線が法線である。",
      conditions: "法線の方程式の分数形は f'(a) ≠ 0 のとき（f'(a) = 0 なら法線は x = a）。曲線外の点から引いた接線を求めるときは、まず接点の x 座標を t とおいて接線の式を立てる。",
      steps: [
        {
          text: "曲線上の接点 (a, f(a)) を確認し、導関数 f'(x) に x = a を代入して接線の傾き f'(a) を求める。"
        },
        {
          text: "点 (a, f(a)) を通り傾き f'(a) の直線の方程式 y - f(a) = f'(a)(x - a) に代入して整理する。"
        },
        {
          text: "曲線外の点 (p, q) を通る接線では、接点を (t, f(t)) とおいて y - f(t) = f'(t)(x - t) を作り、点 (p, q) を代入した t の方程式を解く（t の実数解の個数が接線の本数になる）。"
        }
      ],
      example: {
        question: "曲線 y = x³ - 2x 上の点 (1, -1) における接線の方程式を求めよ。",
        math: tex`\begin{aligned} y' &= 3x^2 - 2 \implies f'(1) = 3 \cdot 1^2 - 2 = 1 \\ y - (-1) &= 1 \cdot (x - 1) \implies y = x - 2 \end{aligned}`,
        answer: "y = x - 2。"
      },
      keywords: "接線 法線 微分係数 傾き 接点 曲線外の点 微分法"
    },
    {
      id: "math-cubic-monotonicity",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "微分法（数Ⅱ）",
      title: "関数の増減・極値と3次関数のグラフ",
      formula: tex`f'(x) > 0 \implies \text{増加},\qquad f'(x) < 0 \implies \text{減少},\qquad f'(x)\text{ の符号変化} \implies \text{極大・極小}`,
      summary: "導関数 f'(x) の符号を調べて増減表を作ると、3次関数などの極大値・極小値とグラフの概形が正確に描ける。",
      conditions: "f'(a) = 0 でも前後で f'(x) の符号が変わらなければ極値ではない（例: f(x) = x³ の x = 0）。3次関数が極値をもつ条件は2次方程式 f'(x) = 0 の判別式 D > 0。",
      steps: [
        {
          text: "導関数 f'(x) を求め、因数分解して f'(x) = 0 の実数解をすべて求める。"
        },
        {
          text: "f'(x) = 0 の解を境に各区間で f'(x) の符号（＋か－か）を調べ、増減表（x, f'(x), f(x) の3段）を記入する。"
        },
        {
          text: "f'(x) の符号が ＋ → － に変わる点で極大値、－ → ＋ に変わる点で極小値をとる。y 切片や極値の座標をプロットして滑らかにグラフを結ぶ。"
        }
      ],
      example: {
        question: "関数 f(x) = x³ - 3x² - 9x + 2 の極値を求めよ。",
        math: tex`\begin{aligned} f'(x) &= 3x^2 - 6x - 9 = 3(x + 1)(x - 3) \\ f'(x) &= 0 \implies x = -1,\; 3 \\ f(-1) &= -1 - 3 + 9 + 2 = 7,\qquad f(3) = 27 - 27 - 27 + 2 = -25 \end{aligned}`,
        answer: "x = -1 で極大値 7、x = 3 で極小値 -25。"
      },
      keywords: "増減表 極大値 極小値 極値 単調増加 単調減少 3次関数 グラフ 微分法"
    },
    {
      id: "math-polynomial-optimization",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "微分法（数Ⅱ）",
      title: "微分による最大・最小と方程式の実数解の個数",
      formula: tex`f(x) = k \text{ の実数解の個数} = \text{曲線 } y = f(x) \text{ と直線 } y = k \text{ の共有点の個数}`,
      summary: "閉区間での最大値・最小値は極値と端点の値を比較して決定する。定数分離で y = f(x) と水平線 y = k の交点数を数えると、3次方程式の実数解の個数が一目でわかる。",
      conditions: "不等式 f(x) ≧ 0 の証明にも、定義域内での最小値 ≧ 0 を微分で示す手法が使える。文字定数 k が1次で含まれる方程式は k を右辺へ移項（定数分離）すると最も見通しがよい。",
      steps: [
        {
          text: "最大・最小問題では変数の定義域 [a, b] を確認し、増減表を描いて区間内の極値と両端の値 f(a), f(b) をすべて比較する。"
        },
        {
          text: "方程式の実数解の個数問題では、定数 k だけを片辺に分離した f(x) = k の形に直し、左辺 y = f(x) の増減表と極大値 M・極小値 m を求める。"
        },
        {
          text: "水平線 y = k を上下に動かして共有点の個数を読み取る（3次関数なら m < k < M で3個、k = m または k = M で2個、それ以外で1個）。",
          math: tex`\text{3次関数で異なる3実数解} \iff (\text{極小値}) < k < (\text{極大値})`
        }
      ],
      example: {
        question: "3次方程式 x³ - 3x = k が異なる 3 つの実数解をもつような定数 k の値の範囲を求めよ。",
        math: tex`\begin{aligned} f(x) &= x^3 - 3x \implies f'(x) = 3x^2 - 3 = 3(x + 1)(x - 1) \\ \text{極大値 } f(-1) &= 2,\qquad \text{極小値 } f(1) = -2 \\ \text{3点で交わる条件: } & -2 < k < 2 \end{aligned}`,
        answer: "-2 < k < 2。"
      },
      keywords: "最大値 最小値 実数解の個数 定数分離 3次方程式 共有点 不等式の証明 微分法"
    },
    {
      id: "math-definite-integral",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "積分法・面積（数Ⅱ）",
      title: "不定積分・定積分の計算と微積分の基本定理",
      formula: tex`\int x^n\,dx = \frac{1}{n+1}x^{n+1} + C,\qquad \int_{a}^{b} f(x)\,dx = \Bigl[F(x)\Bigr]_{a}^{b} = F(b) - F(a)`,
      summary: "微分の逆演算である不定積分と、原始関数 F(x) の両端の差で計算する定積分の基本公式。定積分を上限 x で微分すると元の被積分関数 f(x) に戻る。",
      conditions: "n は 0 以上の整数、C は積分定数、F'(x) = f(x)。上端と下端を入れ替えると符号が反転し、区間が対称な [-a, a] では偶関数が 2倍、奇関数は 0 になる。",
      steps: [
        {
          text: "べき関数の原始関数は次数を 1 上げてその新しい指数で割る。不定積分では必ず積分定数 C を書き添える。"
        },
        {
          text: "定積分では原始関数 F(x) の1つを求め、上端 b を代入した値から下端 a を代入した値を引く（積分定数 C は引き算で消える）。",
          math: tex`\int_{a}^{b}\{pf(x)+qg(x)\}\,dx = p\int_{a}^{b}f(x)\,dx + q\int_{a}^{b}g(x)\,dx`
        },
        {
          text: "微積分の基本定理より、上端が変数 x の定積分を x で微分すると被積分関数 f(x) が現れる。また定積分の区間結合 ∫ₐᶜ + ∫ᶜᵇ = ∫ₐᵇ も頻繁に使う。",
          math: tex`\frac{d}{dx}\int_{a}^{x} f(t)\,dt = f(x)`
        }
      ],
      example: {
        question: "定積分 ∫₁³ (3x² - 2x + 1) dx を計算せよ。",
        math: tex`\begin{aligned} \int_{1}^{3}(3x^2 - 2x + 1)\,dx &= \Bigl[x^3 - x^2 + x\Bigr]_{1}^{3} \\ &= (27 - 9 + 3) - (1 - 1 + 1) = 21 - 1 = 20 \end{aligned}`,
        answer: "20。"
      },
      keywords: "不定積分 定積分 原始関数 積分定数 微積分の基本定理 偶関数 奇関数 積分法"
    },
    {
      id: "math-split-signed-area",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "積分法・面積（数Ⅱ）",
      title: "曲線と軸・2曲線で囲まれた面積と区間の分割",
      formula: tex`S = \int_{a}^{b} |f(x) - g(x)|\,dx = \int_{a}^{c}\{f(x) - g(x)\}\,dx + \int_{c}^{b}\{g(x) - f(x)\}\,dx`,
      summary: "2曲線で囲まれた面積は「上側の関数 − 下側の関数」を定積分して求める。区間の途中で上下が入れ替わる場合は、交点 x = c で積分範囲を分割する。",
      conditions: "a < c < b。公式の最後の等式は [a, c] で f(x) ≧ g(x)、[c, b] で g(x) ≧ f(x) の場合に成り立つ。上下が反対なら差の順序を入れ替え、上下が複数回入れ替わる場合はその都度区間を分ける。x 軸との間の面積では g(x) = 0 と考える。",
      steps: [
        {
          text: "方程式 f(x) = g(x) を解いて交点の x 座標をすべて求め、グラフの概形を描いて各区間での上下関係を確認する。"
        },
        {
          text: "上下が入れ替わる交点 x = c で区間 [a, b] を [a, c] と [c, b] に分割し、それぞれの区間で (上) - (下) の定積分を立てる。"
        },
        {
          text: "各区間の定積分を計算して合計する。面積は必ず正の値になることを検算の目安にする。"
        }
      ],
      example: {
        question: "曲線 y = x² - 2x と x 軸、および直線 x = 3 で囲まれた部分（0 ≦ x ≦ 3）の面積 S を求めよ。",
        math: tex`\begin{aligned} S &= \int_{0}^{2}(0 - (x^2 - 2x))\,dx + \int_{2}^{3}(x^2 - 2x)\,dx \\ &= \Bigl[x^2 - \frac{x^3}{3}\Bigr]_{0}^{2} + \Bigl[\frac{x^3}{3} - x^2\Bigr]_{2}^{3} \\ &= \left(4 - \frac{8}{3}\right) + \left\{(9 - 9) - \left(\frac{8}{3} - 4\right)\right\} = \frac{4}{3} + \frac{4}{3} = \frac{8}{3} \end{aligned}`,
        answer: "8/3。"
      },
      keywords: "定積分 面積 区間分割 上下関係 交点 絶対値 符号付き面積 積分法"
    },
    {
      id: "math-area-one-sixth",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "積分法・面積（数Ⅱ）",
      title: "面積の1/6公式",
      formula: tex`\int_{\alpha}^{\beta} (x-\alpha)(x-\beta)\,dx = -\frac{1}{6}(\beta-\alpha)^3 \implies S = \frac{|a|}{6}(\beta-\alpha)^3`,
      summary: "放物線と直線（または2つの放物線）が2点 x = α, β で交わるとき、囲まれた部分の面積は2次係数の差 |a| と交点間距離の3乗だけで瞬時に求められる。",
      conditions: "α < β。放物線 y = ax² + bx + c と直線 y = mx + n の交点の x 座標が α, β であるとき、差の式は a(x - α)(x - β) となる。2つの放物線 y = ax² + … と y = a'x² + … では |a| を |a - a'| に置き換える。",
      steps: [
        {
          text: "放物線と直線の差の式は、交点 x = α, β を解にもつため a(x - α)(x - β) と因数分解でき、囲まれた面積は2つの交点 α から β までの区間 [α, β] で積分する。",
          math: tex`S = \int_{\alpha}^{\beta} |a(x - \alpha)(x - \beta)|\,dx`
        },
        {
          text: "x - β を (x - α) - (β - α) と書き換えて (x - α) のべき乗だけで展開する（平行移動 t = x - α による置換と同じ発想）。",
          math: tex`(x - \alpha)(x - \beta) = (x - \alpha)\{(x - \alpha) - (\beta - \alpha)\} = (x - \alpha)^2 - (\beta - \alpha)(x - \alpha)`
        },
        {
          text: "α から β まで定積分すると下端 x = α で各項が 0 になるため、上端 x = β を代入するだけで計算が完了する。",
          math: tex`\begin{aligned} \int_{\alpha}^{\beta} (x - \alpha)(x - \beta)\,dx &= \left[\frac{1}{3}(x - \alpha)^3 - \frac{\beta - \alpha}{2}(x - \alpha)^2\right]_{\alpha}^{\beta} \\ &= \frac{1}{3}(\beta - \alpha)^3 - \frac{1}{2}(\beta - \alpha)^3 = -\frac{1}{6}(\beta - \alpha)^3 \end{aligned}`
        },
        {
          text: "区間 (α, β) では (x - α)(x - β) < 0 なので定積分が負になる。絶対値をとって係数 |a| を掛けると面積公式 S = (|a|/6)(β - α)³ が得られる。"
        }
      ],
      example: {
        question: "放物線 y = x² と直線 y = 2x で囲まれた部分の面積 S を求めよ。",
        math: tex`\begin{aligned} x^2 &= 2x \implies x(x - 2) = 0 \implies x = 0,\; 2 \\ S &= \int_{0}^{2}(2x - x^2)\,dx = -\int_{0}^{2} x(x - 2)\,dx \\ &= \frac{|1|}{6}(2 - 0)^3 = \frac{8}{6} = \frac{4}{3} \end{aligned}`,
        answer: "4/3。"
      },
      keywords: "1/6 面積の1/6公式 6分の1公式 定積分 面積 放物線 直線 交点 積分法"
    },
    {
      id: "math-area-one-twelfth-two-tangents",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "積分法・面積（数Ⅱ）",
      title: "放物線と2接線の面積の1/12公式",
      formula: tex`S = \frac{|a|}{12}(\beta - \alpha)^3 \qquad \left(\text{2接線の交点の } x \text{ 座標は } m = \frac{\alpha + \beta}{2}\right)`,
      summary: "放物線 y = ax² + bx + c 上の2点 x = α, β における2本の接線と放物線で囲まれた面積は、1/6公式のちょうど半分 (|a|/12)(β - α)³ になる。",
      conditions: "α < β、a ≠ 0。放物線と2接線の交点の x 座標は必ず2接点の中点 m = (α + β)/2 であり、左右2つの部分の面積は等しくそれぞれ (|a|/24)(β - α)³ となる。",
      steps: [
        {
          text: "放物線 y = f(x) と x = α における接線 l₁ の差は、α で接するため f(x) - l₁(x) = a(x - α)²、同様に x = β における接線 l₂ との差は f(x) - l₂(x) = a(x - β)² となる。"
        },
        {
          text: "2接線の交点は l₁(x) = l₂(x) すなわち (x - α)² = (x - β)² より x = (α + β)/2 = m（中点）に決まる。",
          math: tex`(x - \alpha)^2 = (x - \beta)^2 \implies x = \frac{\alpha + \beta}{2} = m`
        },
        {
          text: "交点 m で区間を分けて積分すると、左右の積分がいずれも (|a|/3)((β - α)/2)³ = (|a|/24)(β - α)³ となり、合計で 1/12 公式が導かれる。",
          math: tex`S = |a|\left\{\int_{\alpha}^{m}(x - \alpha)^2\,dx + \int_{m}^{\beta}(x - \beta)^2\,dx\right\} = |a|\left\{\frac{1}{3}\left(\frac{\beta-\alpha}{2}\right)^3 + \frac{1}{3}\left(\frac{\beta-\alpha}{2}\right)^3\right\} = \frac{|a|}{12}(\beta - \alpha)^3`
        }
      ],
      example: {
        question: "放物線 y = x² 上の 2 点 (0, 0) と (2, 4) における 2 本の接線と放物線で囲まれた面積 S を求めよ。",
        math: tex`a = 1,\; \alpha = 0,\; \beta = 2 \implies S = \frac{|1|}{12}(2 - 0)^3 = \frac{8}{12} = \frac{2}{3}`,
        answer: "2/3。"
      },
      keywords: "1/12 1/12公式 12分の1公式 放物線 2接線 面積 定積分 積分法 発展",
      advanced: true
    },
    {
      id: "math-cubic-area-one-twelfth",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "積分法・面積（数Ⅱ）",
      title: "3次曲線と接線の面積の1/12公式",
      formula: tex`\int_{\alpha}^{\beta} (x - \alpha)^2(x - \beta)\,dx = -\frac{1}{12}(\beta - \alpha)^4 \implies S = \frac{|a|}{12}(\beta - \alpha)^4`,
      summary: "3次曲線 y = ax³ + bx² + cx + d とその接線が x = α で接し x = β で再び交わるとき、囲まれた面積は接点と交点の距離の4乗に比例する (|a|/12)(β - α)⁴ になる。",
      conditions: "a ≠ 0、α ≠ β（β < α のときも (β - α)⁴ > 0 なのでそのまま成り立つ）。接線の傾きや他の係数は面積に影響しない。",
      steps: [
        {
          text: "3次関数 f(x) と接線 l(x) の差は、x = α で重解（接点）、x = β で単解（交点）をもつため f(x) - l(x) = a(x - α)²(x - β) と表せる。"
        },
        {
          text: "1/6公式と同様に x - β = (x - α) - (β - α) と書き換えて (x - α) のべき乗に展開する。",
          math: tex`(x - \alpha)^2(x - \beta) = (x - \alpha)^3 - (\beta - \alpha)(x - \alpha)^2`
        },
        {
          text: "α から β まで積分すると、上端 β を代入した項だけが残り係数 1/4 - 1/3 = -1/12 が得られる。",
          math: tex`\begin{aligned} \int_{\alpha}^{\beta} (x - \alpha)^2(x - \beta)\,dx &= \left[\frac{1}{4}(x - \alpha)^4 - \frac{\beta - \alpha}{3}(x - \alpha)^3\right]_{\alpha}^{\beta} \\ &= \left(\frac{1}{4} - \frac{1}{3}\right)(\beta - \alpha)^4 = -\frac{1}{12}(\beta - \alpha)^4 \end{aligned}`
        },
        {
          text: "絶対値をとって係数 |a| を掛けると、面積 S = (|a|/12)(β - α)⁴ が導かれる。"
        }
      ],
      example: {
        question: "3次曲線 y = x³ - 3x 上の点 (-1, 2) における接線とこの曲線で囲まれた面積 S を求めよ。",
        math: tex`\begin{aligned} y' &= 3x^2 - 3 \implies x = -1 \text{ で傾き } 0,\; \text{接線は } y = 2 \\ x^3 - 3x - 2 &= (x + 1)^2(x - 2) = 0 \implies \alpha = -1,\; \beta = 2 \\ S &= \frac{|1|}{12}\{2 - (-1)\}^4 = \frac{3^4}{12} = \frac{81}{12} = \frac{27}{4} \end{aligned}`,
        answer: "27/4。"
      },
      keywords: "1/12 1/12公式 12分の1公式 3次関数 3次曲線 接線 面積 定積分 積分法 発展",
      advanced: true
    }
  );
}

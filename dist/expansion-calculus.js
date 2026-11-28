"use strict";
(globalThis.FormulaData = globalThis.FormulaData || []).push(
  {
    id: "math-area-one-third",
    subject: "math",
    level: "high",
    course: "math-2",
    unit: "積分法・面積（数Ⅱ）",
    advanced: true,
    title: "放物線と1接線・軸に平行な直線の1/3公式",
    formula: "S = \\frac{|a|}{3}|\\beta - \\alpha|^3",
    summary: "放物線とその上の1点における接線、および y 軸に平行な直線で囲まれた部分の面積を、接点と境界の x 座標の差の3乗で求める公式。",
    conditions: "放物線 y = ax² + bx + c（a ≠ 0）上の x = α における接線と放物線、および直線 x = β で囲まれた領域の面積 S を表す。α と β の大小関係によらず成立する。",
    steps: [
      {
        text: "放物線 f(x) = ax² + bx + c の x = α における接線を y = g(x) とおく。f(x) − g(x) = 0 は x = α を重解にもつ2次方程式なので、2乗の形に因数分解できる。",
        math: "f(x) - g(x) = a(x - \\alpha)^2"
      },
      {
        text: "区間内で f(x) − g(x) の符号は一定（a の符号と同じ）なので、面積 S は次の定積分の絶対値で与えられる。",
        math: "S = \\left|\\int_{\\alpha}^{\\beta} a(x - \\alpha)^2\\,dx\\right|"
      },
      {
        text: "(x − α)² をそのまま積分して絶対値をとると 1/3 公式が得られる。",
        math: "S = |a|\\left|\\left[\\frac{(x-\\alpha)^3}{3}\\right]_{\\alpha}^{\\beta}\\right| = \\frac{|a|}{3}|\\beta - \\alpha|^3"
      }
    ],
    example: {
      question: "放物線 y = 2x² − 4x + 5 上の点 (1, 3) における接線、この放物線、および直線 x = 4 で囲まれた部分の面積 S を求めよ。",
      math: "a = 2, \\; \\alpha = 1, \\; \\beta = 4 \\implies S = \\frac{|2|}{3}|4 - 1|^3 = \\frac{2}{3}\\cdot 27 = 18",
      answer: "18"
    },
    curriculumNote: "高校数学Ⅱ「積分法」の発展内容。放物線と2接線の 1/12 公式は、2接線の交点の x 座標 (α+β)/2 で領域を左右2つに分け、本公式を2回足し合わせることで直ちに導ける。",
    keywords: "1/3公式 3分の1公式 放物線 接線 面積 定積分 1/12公式 検算 発展"
  },
  {
    id: "math-king-property",
    subject: "math",
    level: "high",
    course: "math-3",
    unit: "積分法・体積（数Ⅲ）",
    advanced: true,
    title: "定積分のキング・プロパティ",
    formula: "\\int_a^b f(x)\\,dx = \\int_a^b f(a + b - x)\\,dx",
    summary: "積分区間 [a, b] の中点に関して変数を折り返しても定積分の値は変わらないという性質。元の積分と足して 2I を作ると被積分関数が劇的に簡単になる。",
    conditions: "関数 f(x) が閉区間 [a, b] 上で連続であるとき成り立つ。入試答案では公式名を断るだけで済ませず、置換 t = a + b − x を1行明記して使う。",
    steps: [
      {
        text: "置換 t = a + b − x をおき、微分関係と積分区間の対応を調べる。",
        math: "dx = -dt, \\qquad x: a \\to b \\iff t: b \\to a"
      },
      {
        text: "置換積分の公式を適用し、上下端の入れ替えでマイナス符号を打ち消す。",
        math: "\\int_a^b f(x)\\,dx = \\int_b^a f(a + b - t)(-dt) = \\int_a^b f(a + b - t)\\,dt"
      },
      {
        text: "定積分の値は積分変数の文字によらないため、t を x に書き換える。",
        math: "\\int_a^b f(x)\\,dx = \\int_a^b f(a + b - x)\\,dx"
      },
      {
        text: "応用時は I = ∫ f(x)dx と I = ∫ f(a+b−x)dx の両辺を足し、2I = ∫ {f(x) + f(a+b−x)}dx から I を求める。",
        math: "I = \\frac{1}{2}\\int_a^b \\{f(x) + f(a + b - x)\\}\\,dx"
      }
    ],
    example: {
      question: "定積分 I = ∫[0→π/2] (sin x)/(sin x + cos x) dx の値を求めよ。",
      math: "I = \\int_0^{\\frac{\\pi}{2}} \\frac{\\sin(\\frac{\\pi}{2}-x)}{\\sin(\\frac{\\pi}{2}-x)+\\cos(\\frac{\\pi}{2}-x)}\\,dx = \\int_0^{\\frac{\\pi}{2}} \\frac{\\cos x}{\\cos x + \\sin x}\\,dx \\implies 2I = \\int_0^{\\frac{\\pi}{2}} 1\\,dx = \\frac{\\pi}{2} \\implies I = \\frac{\\pi}{4}",
      answer: "π/4"
    },
    curriculumNote: "高校数学Ⅲ「積分法」の発展内容。原始関数が初等関数で表せない定積分でも、対称性を利用して正確に値を求められる代表的なテクニックである。",
    keywords: "キングプロパティ King Property 定積分 置換積分 対称性 2I 発展"
  },
  {
    id: "math-wallis-integral",
    subject: "math",
    level: "high",
    course: "math-3",
    unit: "積分法・体積（数Ⅲ）",
    advanced: true,
    title: "ウォリス積分",
    formula: "I_n = \\int_0^{\\frac{\\pi}{2}} \\sin^n x\\,dx = \\int_0^{\\frac{\\pi}{2}} \\cos^n x\\,dx, \\qquad I_n = \\frac{n-1}{n}I_{n-2} \\; (n \\ge 2)",
    summary: "sinⁿx や cosⁿx の [0, π/2] 上の定積分に関する漸化式と一般項。高次の三角関数積分を部分積分で2次ずつ次数下げして素早く計算できる。",
    conditions: "n は 0 以上の整数とし、初期値は I₀ = π/2、I₁ = 1。漸化式を繰り返すと、偶数 n = 2k では最後に π/2 が掛かり、奇数 n = 2k + 1 では最後に 1 が掛かる。",
    steps: [
      {
        text: "置換 x = π/2 − t により sin x と cos x が入れ替わるため、両者の定積分は一致する。",
        math: "\\int_0^{\\frac{\\pi}{2}} \\sin^n x\\,dx = \\int_0^{\\frac{\\pi}{2}} \\cos^n t\\,dt"
      },
      {
        text: "n ≥ 2 のとき sinⁿx = sinⁿ⁻¹x · (−cos x)' とみて部分積分を行う。",
        math: "I_n = \\Big[-\\sin^{n-1}x\\cos x\\Big]_0^{\\frac{\\pi}{2}} + (n-1)\\int_0^{\\frac{\\pi}{2}} \\sin^{n-2}x\\cos^2 x\\,dx"
      },
      {
        text: "第1項は上下端でともに 0 となる。cos²x = 1 − sin²x を代入して整理する。",
        math: "I_n = (n-1)\\int_0^{\\frac{\\pi}{2}} \\sin^{n-2}x(1 - \\sin^2 x)\\,dx = (n-1)(I_{n-2} - I_n)"
      },
      {
        text: "Iₙ について解くと漸化式が得られ、I₀ = π/2, I₁ = 1 からすべての n の値が定まる。",
        math: "I_n = \\frac{n-1}{n}I_{n-2}, \\quad I_{2k} = \\frac{2k-1}{2k}\\cdot\\frac{2k-3}{2k-2}\\cdots\\frac{1}{2}\\cdot\\frac{\\pi}{2}, \\quad I_{2k+1} = \\frac{2k}{2k+1}\\cdot\\frac{2k-2}{2k-1}\\cdots\\frac{2}{3}\\cdot 1"
      }
    ],
    example: {
      question: "定積分 I₄ = ∫[0→π/2] sin⁴x dx と I₅ = ∫[0→π/2] cos⁵x dx の値をそれぞれ求めよ。",
      math: "I_4 = \\frac{3}{4}\\cdot\\frac{1}{2}\\cdot\\frac{\\pi}{2} = \\frac{3\\pi}{16}, \\qquad I_5 = \\frac{4}{5}\\cdot\\frac{2}{3}\\cdot 1 = \\frac{8}{15}",
      answer: "I₄ = 3π/16、I₅ = 8/15"
    },
    curriculumNote: "高校数学Ⅲ「積分法」の発展内容。大学入試では単調性 I_{n+1} ≤ I_n ≤ I_{n-1} とはさみうちの原理を組み合わせてウォリスの公式や極限を導く頻出テーマである。",
    keywords: "ウォリス積分 Wallis 漸化式 部分積分 sin^n cos^n 定積分 次数下げ 発展"
  },
  {
    id: "math-taylor-quadratic-approx",
    subject: "math",
    level: "high",
    course: "math-3",
    unit: "微分法（数Ⅲ）",
    advanced: true,
    title: "マクローリン展開による多項式近似の目安",
    formula: "f(x) \\approx f(0) + f'(0)x + \\frac{f''(0)}{2!}x^2 + \\frac{f'''(0)}{3!}x^3 \\quad (|x| \\ll 1)",
    summary: "x = 0 付近で関数を多項式で近似する式。極限値の予想や、どの次数まで展開した不等式を立てるべきかの見通しを得るのに役立つ。",
    conditions: "f(x) が x = 0 の近傍で十分滑らかに微分可能なとき成り立つ。代表例：eˣ ≈ 1 + x + x²/2 + x³/6、sin x ≈ x − x³/6、cos x ≈ 1 − x²/2、log(1 + x) ≈ x − x²/2 + x³/3。高校範囲の答案では本式を結論の根拠にせず、微分やはさみうちの原理で厳密に証明する。",
    steps: [
      {
        text: "x = 0 の近くで f(x) を3次多項式 P(x) = c₀ + c₁x + c₂x² + c₃x³ で近似し、x = 0 での関数値と3階までの導関数を一致させる。",
        math: "P(0)=c_0, \\; P'(0)=c_1, \\; P''(0)=2!\\,c_2, \\; P'''(0)=3!\\,c_3"
      },
      {
        text: "各係数を cₖ = f⁽ᵏ⁾(0) / k! と定めると多項式近似の式が得られる。",
        math: "P(x) = f(0) + f'(0)x + \\frac{f''(0)}{2!}x^2 + \\frac{f'''(0)}{3!}x^3"
      },
      {
        text: "高校数学の証明では、差 g(x) = f(x) − P(x) を繰り返し微分して符号を調べることで、正確な不等式評価を得る。",
        math: "g(0) = g'(0) = \\dots = 0 \\text{ と } g^{(n+1)}(x) \\text{ の符号から大小関係を判定する}"
      }
    ],
    example: {
      question: "極限 lim[x→0] (eˣ − 1 − x)/x² の値を多項式近似で見積もり、0 < x < 1 で 1 + x + x²/2 < eˣ < 1 + x + x²/2 + x³/2 が成り立つことを用いて極限値を求めよ。",
      math: "e^x \\approx 1 + x + \\frac{x^2}{2} + \\frac{x^3}{6} \\implies \\frac{e^x - 1 - x}{x^2} \\approx \\frac{1}{2} + \\frac{x}{6}; \\quad \\frac{1}{2} < \\frac{e^x - 1 - x}{x^2} < \\frac{1}{2} + \\frac{x}{2} \\xrightarrow{x \\to +0} \\frac{1}{2}",
      answer: "1/2（x → −0 でも 1 + x + x²/2 + x³/6 < eˣ < 1 + x + x²/2 より同様に 1/2 に収束する）"
    },
    curriculumNote: "高校数学Ⅲ「微分法」の発展内容（1次近似の拡張）。極限や不等式証明の設計図として非常に強力だが、大学入試の記述では必ず高校範囲の微分・積分で裏付けを書く。",
    keywords: "マクローリン展開 テイラー展開 多項式近似 二次近似 一次近似 極限 不等式 検算 発展"
  }
);

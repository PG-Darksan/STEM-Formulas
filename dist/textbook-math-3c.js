"use strict";
{
  const tex = String.raw;
  (globalThis.FormulaData ??= []).push(
    // =========================================================================
    // 数学Ⅲ：関数と極限（12件）
    // =========================================================================
    {
      id: "math-rational-function-graph",
      subject: "math",
      level: "high",
      course: "math-3",
      unit: "関数と極限",
      title: "分数関数のグラフと漸近線",
      formula: tex`y = \frac{k}{x - p} + q\quad \left(\text{漸近線 } x = p,\; y = q\right)`,
      summary: "一次分数関数 y = (ax+b)/(cx+d) を標準形に変形し、直角双曲線の平行移動としてグラフと 2 本の漸近線を求める。",
      conditions: "k ≠ 0。定義域は x ≠ p、値域は y ≠ q。漸近線の交点 (p, q) に関して点対称となる。",
      steps: [
        {
          text: "分子を分母の一次式で割り、定数項と真分数式の和の形 y = k/(x−p) + q に変形する。",
          math: tex`y = \frac{ax + b}{cx + d} = \frac{k}{x - p} + q`
        },
        {
          text: "グラフは直角双曲線 y = k/x を x 軸方向に p、y 軸方向に q だけ平行移動したものである。",
          math: tex`\text{漸近線：} x = p,\quad y = q`
        },
        {
          text: "k > 0 なら中心 (p, q) の右上・左下に、k < 0 なら左上・右下に曲線が描かれる。",
          math: tex`\text{定義域 } x \neq p,\qquad \text{値域 } y \neq q`
        }
      ],
      example: {
        question: "分数関数 y = (2x + 1)/(x − 1) の漸近線と値域を求めよ。",
        math: tex`y = \frac{2(x - 1) + 3}{x - 1} = \frac{3}{x - 1} + 2`,
        answer: "漸近線は x = 1 と y = 2、値域は y ≠ 2（2 以外のすべての実数）"
      },
      keywords: "分数関数 漸近線 直角双曲線 定義域 値域 平行移動"
    },
    {
      id: "math-radical-function-domain",
      subject: "math",
      level: "high",
      course: "math-3",
      unit: "関数と極限",
      title: "無理関数の定義域・値域とグラフ",
      formula: tex`y = \sqrt{a(x - p)} + q\quad \left(a(x - p) \ge 0,\; y \ge q\right)`,
      summary: "根号の中が 0 以上となる範囲で定義される無理関数のグラフと、方程式・不等式を解く際の同値変形（無縁解の排除）を表す。",
      conditions: "a ≠ 0。両辺を 2 乗して無理方程式 √A = B を解くときは、必ず B ≥ 0（値域条件）を同時に課す。",
      steps: [
        {
          text: "根号内が非負となる条件 a(x − p) ≥ 0 から定義域を求め、始点 (p, q) を特定する。",
          math: tex`a > 0 \implies x \ge p,\qquad a < 0 \implies x \le p`
        },
        {
          text: "グラフは放物線 (y − q)² = a(x − p) のうち y ≥ q（根号の前に − があれば y ≤ q）の半分である。",
          math: tex`y - q = \sqrt{a(x - p)} \ge 0 \implies y \ge q`
        },
        {
          text: "直線などとの共有点を求めるときは、2 乗した後に B ≥ 0 を満たす解だけを残す。",
          math: tex`\sqrt{A} = B \iff A = B^2\text{ かつ } B \ge 0`
        }
      ],
      example: {
        question: "無理関数 y = √(2x − 6) + 1 の定義域・値域を求め、直線 y = x − 2 との共有点の座標を求めよ。",
        math: tex`\begin{aligned} &2x - 6 \ge 0 \implies x \ge 3,\quad y \ge 1 \\ &\sqrt{2x - 6} = x - 3 \iff 2x - 6 = (x - 3)^2\text{ かつ } x - 3 \ge 0 \\ &x^2 - 8x + 15 = 0 \implies (x - 3)(x - 5) = 0 \implies x = 3, 5\text{（ともに } x \ge 3\text{）} \end{aligned}`,
        answer: "定義域 x ≥ 3、値域 y ≥ 1、共有点 (3, 1), (5, 3)"
      },
      keywords: "無理関数 定義域 値域 無理方程式 無縁解 グラフ"
    },
    {
      id: "math-compose-invert-domain",
      subject: "math",
      level: "high",
      course: "math-3",
      unit: "関数と極限",
      title: "合成関数と逆関数の定義域・値域",
      formula: tex`(g \circ f)(x) = g(f(x)),\qquad y = f(x) \iff x = f^{-1}(y)`,
      summary: "2 つの関数を連続適用する合成関数 g∘f と、対応を逆にする逆関数 f⁻¹ の関係。元の関数の値域が逆関数の定義域になる。",
      conditions: "逆関数 f⁻¹ が存在するには f が 1 対 1 の対応であることが必要。一般に g∘f ≠ f∘g であり、y = f(x) と y = f⁻¹(x) のグラフは直線 y = x に関して対称。",
      steps: [
        {
          text: "合成関数 (g∘f)(x) は、f(x) の値が g の定義域に入る x について g(f(x)) で定義される。",
          math: tex`(g \circ f)(x) = g\bigl(f(x)\bigr)`
        },
        {
          text: "逆関数を求めるには、y = f(x) を x について解き、x と y を入れ替えて y = f⁻¹(x) と書く。",
          math: tex`y = f(x) \xrightarrow{x\text{ について解く}} x = f^{-1}(y) \xrightarrow{x, y\text{ を入替}} y = f^{-1}(x)`
        },
        {
          text: "f の値域が f⁻¹ の定義域に、f の定義域が f⁻¹ の値域にそのまま対応する。",
          math: tex`(f^{-1} \circ f)(x) = x,\qquad (f \circ f^{-1})(y) = y`
        }
      ],
      example: {
        question: "f(x) = 2x − 3、g(x) = x² + 1 のとき、(g∘f)(x) と f⁻¹(x) を求めよ。",
        math: tex`\begin{aligned} (g \circ f)(x) &= g(2x - 3) = (2x - 3)^2 + 1 = 4x^2 - 12x + 10 \\ y &= 2x - 3 \implies x = \frac{y + 3}{2} \implies f^{-1}(x) = \frac{x + 3}{2} \end{aligned}`,
        answer: "(g∘f)(x) = 4x² − 12x + 10、f⁻¹(x) = (x + 3)/2"
      },
      keywords: "合成関数 逆関数 定義域 値域 y=x対称 1対1"
    },
    {
      id: "math-sequence-geometric-limits",
      subject: "math",
      level: "high",
      course: "math-3",
      unit: "関数と極限",
      title: "数列の極限と無限等比数列 {rⁿ} の収束条件",
      formula: tex`\lim_{n\to\infty} r^n = \begin{cases} \infty & (r > 1) \\ 1 & (r = 1) \\ 0 & (|r| < 1) \\ \text{振動} & (r \le -1) \end{cases}`,
      summary: "公比 r の値によって無限等比数列 {rⁿ} が収束するか発散するかを分類し、収束条件 −1 < r ≤ 1 を与える基本定理。",
      conditions: "{rⁿ} の収束条件は −1 < r ≤ 1（r = 1 を含む点に注意）。分数型の極限では絶対値が最大の底の n 乗で分母分子を割る。",
      steps: [
        {
          text: "r > 1 のとき r = 1 + h (h > 0) とおくと、二項定理より rⁿ = (1+h)ⁿ ≥ 1 + nh → ∞ となる。",
          math: tex`r > 1 \implies r^n \ge 1 + nh \to \infty\;(n \to \infty)`
        },
        {
          text: "0 < |r| < 1 のときは 1/|r| > 1 より 1/|r|ⁿ → ∞ となるため、逆数の |r|ⁿ は 0 に収束する。",
          math: tex`|r| < 1 \implies \lim_{n\to\infty} r^n = 0`
        },
        {
          text: "r = 1 なら常に 1、r ≤ −1 なら符号が交互に変わり収束せず振動する。",
          math: tex`\{r^n\}\text{ が収束} \iff -1 < r \le 1`
        }
      ],
      example: {
        question: "極限 lim(n→∞) (3ⁿ⁺¹ + 2ⁿ) / (3ⁿ − 2ⁿ⁺¹) を求めよ。",
        math: tex`\begin{aligned} \lim_{n\to\infty}\frac{3^{n+1} + 2^n}{3^n - 2^{n+1}} &= \lim_{n\to\infty}\frac{3 + (2/3)^n}{1 - 2(2/3)^n} \\ &= \frac{3 + 0}{1 - 0} = 3 \end{aligned}`,
        answer: "3"
      },
      keywords: "数列の極限 無限等比数列 収束条件 発散 振動 rn"
    },
    {
      id: "math-series-partial-sums",
      subject: "math",
      level: "high",
      course: "math-3",
      unit: "関数と極限",
      title: "無限級数の収束と部分和の極限",
      formula: tex`\sum_{n=1}^{\infty} a_n = \lim_{n\to\infty} S_n\;\left(S_n = \sum_{k=1}^{n} a_k\right),\qquad \sum_{n=1}^{\infty} a_n\text{ が収束} \implies \lim_{n\to\infty} a_n = 0`,
      summary: "無限級数の和は第 n 部分和 Sₙ の極限として定義される。収束すれば一般項は 0 に収束し、その対偶から発散判定ができる。",
      conditions: "lim aₙ = 0 は収束の必要条件であって十分条件ではない（例：調和級数 Σ1/n は lim(1/n)=0 でも発散する）。",
      steps: [
        {
          text: "初項から第 n 項までの和（部分和）Sₙ を n の式として求める。",
          math: tex`S_n = a_1 + a_2 + \cdots + a_n`
        },
        {
          text: "Sₙ の n → ∞ における極限が存在すれば、その極限値を無限級数の和と定める。",
          math: tex`\sum_{n=1}^{\infty} a_n = \lim_{n\to\infty} S_n`
        },
        {
          text: "級数が S に収束すると aₙ = Sₙ − Sₙ₋₁ → S − S = 0 となるため、lim aₙ ≠ 0 なら直ちに発散と判定できる。",
          math: tex`\lim_{n\to\infty} a_n \neq 0 \implies \sum_{n=1}^{\infty} a_n\text{ は発散}`
        }
      ],
      example: {
        question: "無限級数 Σ(n=1〜∞) 1/{n(n + 2)} の和を求めよ。",
        math: tex`\begin{aligned} S_n &= \frac{1}{2}\sum_{k=1}^{n}\left(\frac{1}{k} - \frac{1}{k+2}\right) \\ &= \frac{1}{2}\left(1 + \frac{1}{2} - \frac{1}{n+1} - \frac{1}{n+2}\right) \\ \lim_{n\to\infty} S_n &= \frac{1}{2}\left(\frac{3}{2} - 0 - 0\right) = \frac{3}{4} \end{aligned}`,
        answer: "3/4"
      },
      keywords: "無限級数 部分和 収束 発散判定 一般項の極限"
    },
    {
      id: "math-infinite-series",
      subject: "math",
      level: "high",
      course: "math-3",
      unit: "関数と極限",
      title: "無限等比級数の収束条件と和",
      formula: tex`\sum_{n=1}^{\infty} a r^{n-1} = \frac{a}{1 - r}\quad (|r| < 1,\; a \neq 0)`,
      summary: "初項 a、公比 r の無限等比級数は |r| < 1（または a = 0）のときに収束し、その和は a/(1 − r) となる。",
      conditions: "a = 0 のときは任意の r で和 0 に収束する。a ≠ 0 のときの収束条件は −1 < r < 1（r = 1 は含まない点に注意）。",
      steps: [
        {
          text: "r ≠ 1 のとき、初項から第 n 項までの部分和 Sₙ を等比数列の和の公式で表す。",
          math: tex`S_n = \frac{a(1 - r^n)}{1 - r}`
        },
        {
          text: "|r| < 1 ならば n → ∞ で rⁿ → 0 となるため、部分和は a/(1 − r) に収束する。",
          math: tex`\lim_{n\to\infty} S_n = \frac{a(1 - 0)}{1 - r} = \frac{a}{1 - r}`
        },
        {
          text: "a ≠ 0 かつ |r| ≥ 1 のときは第 n 項 arⁿ⁻¹ が 0 に収束しないため発散する。",
          math: tex`\text{収束条件：} a = 0\text{ または } |r| < 1`
        }
      ],
      example: {
        question: "循環小数 0.272727… を無限等比級数を用いて既約分数で表せ。",
        math: tex`\begin{aligned} 0.272727\cdots &= 0.27 + 0.27 \cdot 0.01 + 0.27 \cdot 0.01^2 + \cdots \\ &= \frac{0.27}{1 - 0.01} = \frac{27}{99} = \frac{3}{11} \end{aligned}`,
        answer: "3/11"
      },
      keywords: "無限等比級数 収束条件 循環小数 a/(1-r) 等比級数"
    },
    {
      id: "math-rational-limit-infinity",
      subject: "math",
      level: "high",
      course: "math-3",
      unit: "関数と極限",
      title: "関数の極限と不定形（∞/∞・∞−∞・0/0）の処理",
      formula: tex`\lim_{x\to\infty}\frac{a x^m + \cdots}{b x^m + \cdots} = \frac{a}{b},\qquad \lim_{x\to\infty}\left(\sqrt{x^2 + ax} - x\right) = \frac{a}{2}`,
      summary: "関数の極限で現れる ∞/∞、∞−∞、0/0 の不定形を、最高次数の項での除算・有理化・因数分解により解消する基本手法。",
      conditions: "x → −∞ で根号から x を出すときは √(x²) = |x| = −x となる符号の変化に細心の注意を払う。",
      steps: [
        {
          text: "0/0 型では分子・分母を因数分解または有理化して、0 になる共通因数を約分する。",
          math: tex`\frac{0}{0}\text{ 型} \implies \text{因数分解・有理化で約分}`
        },
        {
          text: "∞/∞ 型では分母の最高次数の項で分母・分子を割り、1/xᵏ → 0 を用いる。",
          math: tex`\frac{a x^m + \cdots}{b x^m + \cdots} = \frac{a + \cdots / x^m}{b + \cdots / x^m} \to \frac{a}{b}`
        },
        {
          text: "根号を含む ∞ − ∞ 型では分子の有理化を行い、∞/∞ 型に帰着させてから最高次で割る。",
          math: tex`\sqrt{x^2 + ax} - x = \frac{ax}{\sqrt{x^2 + ax} + x} = \frac{a}{\sqrt{1 + a/x} + 1} \to \frac{a}{2}\;(x \to \infty)`
        }
      ],
      example: {
        question: "極限 lim(x→∞) (√(x² + 6x) − x) を求めよ。",
        math: tex`\begin{aligned} \lim_{x\to\infty}\left(\sqrt{x^2 + 6x} - x\right) &= \lim_{x\to\infty}\frac{(x^2 + 6x) - x^2}{\sqrt{x^2 + 6x} + x} \\ &= \lim_{x\to\infty}\frac{6}{\sqrt{1 + 6/x} + 1} = \frac{6}{1 + 1} = 3 \end{aligned}`,
        answer: "3"
      },
      keywords: "関数の極限 不定形 有理化 ∞/∞ ∞-∞ 0/0 極限計算"
    },
    {
      id: "math-trig-limit-zero",
      subject: "math",
      level: "high",
      course: "math-3",
      unit: "関数と極限",
      title: "三角関数の基本極限 lim (sin x)/x = 1",
      formula: tex`\lim_{x\to 0}\frac{\sin x}{x} = 1,\qquad \lim_{x\to 0}\frac{1 - \cos x}{x^2} = \frac{1}{2}`,
      summary: "角 x を弧度法（ラジアン）で表したときの最も重要な三角関数の極限。三角関数の導関数の基礎になる。",
      conditions: "x の単位は必ず弧度法（ラジアン）。tan x や 1 − cos x を含む極限も sin x/x の形に変形して求める。",
      steps: [
        {
          text: "0 < x < π/2 のとき、単位円内の三角形・おうぎ形・外接三角形の面積比較から sin x < x < tan x を得る。",
          math: tex`\frac{1}{2}\sin x < \frac{1}{2}x < \frac{1}{2}\tan x \implies \cos x < \frac{\sin x}{x} < 1`
        },
        {
          text: "x → +0 で cos x → 1 なので、はさみうちの原理より右側極限は 1。偶関数なので x → −0 でも 1 になる。",
          math: tex`\lim_{x\to 0}\frac{\sin x}{x} = 1`
        },
        {
          text: "1 − cos x は分母分子に 1 + cos x を掛けて sin²x に変換すると (1 − cos x)/x² → 1/2 が得られる。",
          math: tex`\frac{1 - \cos x}{x^2} = \left(\frac{\sin x}{x}\right)^2 \cdot \frac{1}{1 + \cos x} \to 1^2 \cdot \frac{1}{2} = \frac{1}{2}`
        }
      ],
      example: {
        question: "極限 lim(x→0) (sin 5x)/(tan 2x) を求めよ。",
        math: tex`\begin{aligned} \lim_{x\to 0}\frac{\sin 5x}{\tan 2x} &= \lim_{x\to 0}\left(\frac{\sin 5x}{5x} \cdot \frac{2x}{\sin 2x} \cdot \cos 2x \cdot \frac{5}{2}\right) \\ &= 1 \cdot 1 \cdot 1 \cdot \frac{5}{2} = \frac{5}{2} \end{aligned}`,
        answer: "5/2"
      },
      keywords: "三角関数の極限 sinx/x 1-cosx 弧度法 はさみうち"
    },
    {
      id: "math-natural-exponential-limit",
      subject: "math",
      level: "high",
      course: "math-3",
      unit: "関数と極限",
      title: "自然対数の底 e と指数・対数の極限",
      formula: tex`e = \lim_{n\to\infty}\left(1 + \frac{1}{n}\right)^n = \lim_{t\to 0}(1 + t)^{1/t},\quad \lim_{x\to 0}\frac{e^x - 1}{x} = 1,\quad \lim_{x\to 0}\frac{\log(1+x)}{x} = 1`,
      summary: "ネイピア数 e ≈ 2.71828 の定義と、そこから直ちに導かれる指数関数・自然対数関数の基本極限公式。",
      conditions: "高校数学Ⅲでは底を省略した log x は自然対数 logₑ x を表す。括弧の中身と指数の逆数関係を揃えるのが計算の鍵。",
      steps: [
        {
          text: "数列 (1 + 1/n)ⁿ は単調増加かつ上に有界で収束し、その極限値を自然対数の底 e と定義する。",
          math: tex`e = \lim_{x\to\pm\infty}\left(1 + \frac{1}{x}\right)^x = \lim_{t\to 0}(1 + t)^{1/t}`
        },
        {
          text: "log(1 + x)/x = log{(1 + x)^(1/x)} に対して連続性より極限を中に入れると log e = 1 を得る。",
          math: tex`\lim_{x\to 0}\frac{\log(1 + x)}{x} = \log\left(\lim_{x\to 0}(1+x)^{1/x}\right) = \log e = 1`
        },
        {
          text: "eˣ − 1 = t とおくと x = log(1 + t) かつ t → 0 となるので、(eˣ − 1)/x → 1 が従う。",
          math: tex`\lim_{x\to 0}\frac{e^x - 1}{x} = \lim_{t\to 0}\frac{t}{\log(1 + t)} = 1`
        }
      ],
      example: {
        question: "極限 lim(x→∞) (1 + 3/x)^(2x) を求めよ。",
        math: tex`\begin{aligned} t &= \frac{x}{3}\text{ とおくと } x \to \infty\text{ のとき } t \to \infty,\; 2x = 6t \\ \lim_{x\to\infty}\left(1 + \frac{3}{x}\right)^{2x} &= \lim_{t\to\infty}\left\{\left(1 + \frac{1}{t}\right)^t\right\}^6 = e^6 \end{aligned}`,
        answer: "e⁶"
      },
      keywords: "自然対数の底 e ネイピア数 指数関数の極限 対数関数の極限"
    },
    {
      id: "math-one-sided-limit-ivt",
      subject: "math",
      level: "high",
      course: "math-3",
      unit: "関数と極限",
      title: "片側極限・関数の連続性と中間値の定理",
      formula: tex`\lim_{x\to a+0}f(x) = \lim_{x\to a-0}f(x) = f(a),\qquad f(a)f(b) < 0 \implies \exists c \in (a,b),\; f(c) = 0`,
      summary: "右側・左側極限の一致による連続性の定義と、連続関数が両端の値の間のすべての値をとる中間値の定理。",
      conditions: "中間値の定理を使うには閉区間 [a, b] で f(x) が連続であることの確認が不可欠。解の唯一性は、たとえば f が区間内で狭義単調であることを示せば確認できる。",
      steps: [
        {
          text: "x = a における右側極限と左側極限が存在して一致し、さらに f(a) に等しいとき f(x) は x = a で連続である。",
          math: tex`\lim_{x\to a+0} f(x) = \lim_{x\to a-0} f(x) = f(a)`
        },
        {
          text: "閉区間 [a, b] で連続な関数 f(x) は、f(a) と f(b) の間の任意の値 k をとる点 c ∈ (a, b) をもつ。",
          math: tex`f(a) \neq f(b)\text{ ならば間の任意の } k\text{ に対し } f(c) = k`
        },
        {
          text: "とくに f(a) と f(b) が異符号（f(a)f(b) < 0）なら、k = 0 として開区間 (a, b) に方程式 f(x) = 0 の実数解が存在する。",
          math: tex`f(a)f(b) < 0 \implies \text{開区間 }(a, b)\text{ に少なくとも 1 つの実数解}`
        }
      ],
      example: {
        question: "方程式 x³ + 2x − 5 = 0 が開区間 (1, 2) に少なくとも 1 つの実数解をもつことを中間値の定理を用いて示せ。",
        math: tex`\begin{aligned} &f(x) = x^3 + 2x - 5\text{ は閉区間 }[1, 2]\text{ で連続} \\ &f(1) = 1 + 2 - 5 = -2 < 0,\quad f(2) = 8 + 4 - 5 = 7 > 0 \\ &f(1)f(2) < 0\text{ より中間値の定理から }(1, 2)\text{ に解 } c\text{ が存在する} \end{aligned}`,
        answer: "f(1) = −2 < 0, f(2) = 7 > 0 かつ [1, 2] で連続より、開区間 (1, 2) に少なくとも 1 つの実数解をもつ"
      },
      keywords: "片側極限 右側極限 左側極限 連続性 中間値の定理 実数解の存在"
    },
    {
      id: "math-continuous-extension",
      subject: "math",
      level: "high",
      course: "math-3",
      unit: "関数と極限",
      title: "不連続点の除去と連続になる定数の決定",
      formula: tex`f(a) = \lim_{x\to a} f(x) \iff f(x)\text{ は } x = a\text{ で連続}`,
      summary: "x = a で分母が 0 になる分数型関数などが連続につながるための必要十分条件。極限の存在から未知定数を決定する。",
      conditions: "分母 → 0 のときに極限値が有限に確定するには、まず分子 → 0 となることが必要条件である。",
      steps: [
        {
          text: "x → a で分母が 0 に収束するとき、極限が有限値になるための必要条件として「分子の極限 = 0」を立てる。",
          math: tex`\lim_{x\to a} g(x) = 0\text{ かつ }\lim_{x\to a}\frac{h(x)}{g(x)} = b \implies \lim_{x\to a} h(x) = 0`
        },
        {
          text: "得られた条件を代入して分子を因数分解し、共通因数 (x − a) を約分して極限値を計算する。",
          math: tex`b = \lim_{x\to a}\frac{h(x)}{g(x)}`
        },
        {
          text: "関数値 f(a) をその極限値 b と一致させることで、x = a における連続性が成り立つ。",
          math: tex`f(a) = b`
        }
      ],
      example: {
        question: "x ≠ 2 で f(x) = (x² + ax − 6)/(x − 2)、x = 2 で f(2) = b と定義された関数が x = 2 で連続となる定数 a, b を求めよ。",
        math: tex`\begin{aligned} &\lim_{x\to 2}(x^2 + ax - 6) = 0 \implies 4 + 2a - 6 = 0 \implies a = 1 \\ &b = \lim_{x\to 2}\frac{x^2 + x - 6}{x - 2} = \lim_{x\to 2}\frac{(x - 2)(x + 3)}{x - 2} = \lim_{x\to 2}(x + 3) = 5 \end{aligned}`,
        answer: "a = 1、b = 5"
      },
      keywords: "連続性の条件 除去可能な不連続点 極限と定数の決定 連続拡張"
    },
    {
      id: "math-squeeze-sequence-roots",
      subject: "math",
      level: "high",
      course: "math-3",
      unit: "関数と極限",
      title: "はさみうちの原理と n 乗根・三角関数を含む極限",
      formula: tex`a_n \le c_n \le b_n,\;\; \lim_{n\to\infty} a_n = \lim_{n\to\infty} b_n = \alpha \implies \lim_{n\to\infty} c_n = \alpha`,
      summary: "直接極限を求めにくい数列や関数を、同じ極限値 α に収束する上下 2 つの式で挟んで収束を証明する定理。",
      conditions: "十分大きいすべての n で不等式が成り立てばよい。|sin n| ≤ 1 の評価や、最大項でくくる n 乗根の評価で特に威力を発揮する。",
      steps: [
        {
          text: "求める数列 cₙ に対し、計算しやすく同じ極限値 α に近づく下界 aₙ と上界 bₙ を不等式で作る。",
          math: tex`a_n \le c_n \le b_n`
        },
        {
          text: "正の定数 A > 1 の n 乗根では、A^(1/n) = 1 + hₙ (hₙ > 0) とおき二項展開で 1 + n hₙ ≤ A から hₙ → 0 を示す。",
          math: tex`1 < A^{1/n} \le 1 + \frac{A - 1}{n} \to 1\quad (A > 1)`
        },
        {
          text: "aₙ → α かつ bₙ → α を確認し、はさみうちの原理より cₙ → α と結論づける。",
          math: tex`\lim_{n\to\infty} c_n = \alpha`
        }
      ],
      example: {
        question: "はさみうちの原理を用いて極限 lim(n→∞) (2ⁿ + 3ⁿ)^(1/n) を求めよ。",
        math: tex`\begin{aligned} &3^n < 2^n + 3^n < 3^n + 3^n = 2 \cdot 3^n \\ &3 < (2^n + 3^n)^{1/n} < 2^{1/n} \cdot 3 \\ &\lim_{n\to\infty} 2^{1/n} = 1\text{ より } \lim_{n\to\infty}(2^{1/n}\cdot 3) = 3 \implies \lim_{n\to\infty}(2^n + 3^n)^{1/n} = 3 \end{aligned}`,
        answer: "3"
      },
      keywords: "はさみうちの原理 n乗根の極限 収束の証明 不等式評価"
    },

    // =========================================================================
    // 数学Ⅲ：微分法（数Ⅲ）（14件）
    // =========================================================================
    {
      id: "math-product-derivative",
      subject: "math",
      level: "high",
      course: "math-3",
      unit: "微分法（数Ⅲ）",
      title: "積の導関数",
      formula: tex`\{f(x)g(x)\}' = f'(x)g(x) + f(x)g'(x)`,
      summary: "2 つの微分可能な関数の積を微分するとき、「前を微分×後ろそのまま＋前そのまま×後ろを微分」とする法則。",
      conditions: "f(x), g(x) が微分可能。3 つの積では (fgh)' = f'gh + fg'h + fgh' と同様に 1 つずつ微分して足す。",
      steps: [
        {
          text: "導関数の定義式に f(x+h)g(x+h) − f(x)g(x) を入れ、f(x)g(x+h) を引いて足す。",
          math: tex`\frac{f(x+h)g(x+h) - f(x)g(x)}{h} = \frac{f(x+h) - f(x)}{h}g(x+h) + f(x)\frac{g(x+h) - g(x)}{h}`
        },
        {
          text: "g(x) は微分可能なので連続であり、h → 0 で g(x+h) → g(x) に収束する。",
          math: tex`\lim_{h\to 0} g(x+h) = g(x)`
        },
        {
          text: "各項の極限をとって積の導関数の公式を得る。",
          math: tex`\{f(x)g(x)\}' = f'(x)g(x) + f(x)g'(x)`
        }
      ],
      example: {
        question: "関数 y = (x² + 1)eˣ を微分せよ。",
        math: tex`\begin{aligned} y' &= (x^2 + 1)' e^x + (x^2 + 1)(e^x)' \\ &= 2x e^x + (x^2 + 1)e^x = (x + 1)^2 e^x \end{aligned}`,
        answer: "y' = (x + 1)²eˣ"
      },
      keywords: "積の微分 積の導関数 ライプニッツの法則 微分法"
    },
    {
      id: "math-derivative-quotient",
      subject: "math",
      level: "high",
      course: "math-3",
      unit: "微分法（数Ⅲ）",
      title: "商の導関数",
      formula: tex`\left\{\frac{f(x)}{g(x)}\right\}' = \frac{f'(x)g(x) - f(x)g'(x)}{\{g(x)\}^2},\qquad \left\{\frac{1}{g(x)}\right\}' = -\frac{g'(x)}{\{g(x)\}^2}`,
      summary: "分数関数の導関数を求める法則。分母を 2 乗し、分子は「上微分×下 − 上×下微分」の引き算になる点に注意する。",
      conditions: "f(x), g(x) が微分可能かつ g(x) ≠ 0。",
      steps: [
        {
          text: "まず 1/g(x) の差分商を通分し、h → 0 の極限をとる。",
          math: tex`\frac{1}{h}\left(\frac{1}{g(x+h)} - \frac{1}{g(x)}\right) = -\frac{g(x+h) - g(x)}{h}\cdot\frac{1}{g(x+h)g(x)} \to -\frac{g'(x)}{\{g(x)\}^2}`
        },
        {
          text: "f(x)/g(x) = f(x)·{1/g(x)} に積の導関数を適用する。",
          math: tex`\left\{\frac{f(x)}{g(x)}\right\}' = f'(x)\frac{1}{g(x)} + f(x)\left(-\frac{g'(x)}{\{g(x)\}^2}\right)`
        },
        {
          text: "分母 {g(x)}² で通分して商の導関数を得る。",
          math: tex`\left\{\frac{f(x)}{g(x)}\right\}' = \frac{f'(x)g(x) - f(x)g'(x)}{\{g(x)\}^2}`
        }
      ],
      example: {
        question: "関数 y = (2x − 1)/(x² + 1) を微分せよ。",
        math: tex`\begin{aligned} y' &= \frac{2(x^2 + 1) - (2x - 1)(2x)}{(x^2 + 1)^2} \\ &= \frac{2x^2 + 2 - 4x^2 + 2x}{(x^2 + 1)^2} = \frac{-2x^2 + 2x + 2}{(x^2 + 1)^2} \end{aligned}`,
        answer: "y' = (−2x² + 2x + 2)/(x² + 1)²"
      },
      keywords: "商の微分 商の導関数 分数関数の微分 微分法"
    },
    {
      id: "math-derivative-chain",
      subject: "math",
      level: "high",
      course: "math-3",
      unit: "微分法（数Ⅲ）",
      title: "合成関数の微分法",
      formula: tex`\frac{dy}{dx} = \frac{dy}{du}\cdot\frac{du}{dx},\qquad \{f(g(x))\}' = f'(g(x))g'(x)`,
      summary: "入れ子になった合成関数 y = f(g(x)) を、「外側の関数の微分」と「内側の関数の微分」の積として求める連鎖律。",
      conditions: "u = g(x) が x で微分可能、y = f(u) が u で微分可能であること。",
      steps: [
        {
          text: "内側のまとまりを u = g(x) とおき、y = f(u) として外側の変化率と内側の変化率を分離する。",
          math: tex`\frac{\Delta y}{\Delta x} = \frac{\Delta y}{\Delta u}\cdot\frac{\Delta u}{\Delta x}\quad (\Delta u \neq 0)`
        },
        {
          text: "Δx → 0 のとき連続性から Δu → 0 となり、極限をとって dy/dx = (dy/du)(du/dx) を得る。",
          math: tex`\frac{dy}{dx} = \frac{dy}{du}\cdot\frac{du}{dx} = f'(u)g'(x) = f'(g(x))g'(x)`
        },
        {
          text: "実践では「外を微分して中身をそのまま残し、最後に中身の微分を掛ける」手順で計算する。",
          math: tex`\{(g(x))^n\}' = n\{g(x)\}^{n-1}g'(x)`
        }
      ],
      example: {
        question: "関数 y = (3x² − 2x + 1)⁴ を微分せよ。",
        math: tex`\begin{aligned} y' &= 4(3x^2 - 2x + 1)^3 \cdot (3x^2 - 2x + 1)' \\ &= 4(3x^2 - 2x + 1)^3 (6x - 2) = 8(3x - 1)(3x^2 - 2x + 1)^3 \end{aligned}`,
        answer: "y' = 8(3x − 1)(3x² − 2x + 1)³"
      },
      keywords: "合成関数の微分 連鎖律 チェーンルール dy/dx 微分法"
    },
    {
      id: "math-derivative-inverse",
      subject: "math",
      level: "high",
      course: "math-3",
      unit: "微分法（数Ⅲ）",
      title: "逆関数の微分法",
      formula: tex`\frac{dy}{dx} = \frac{1}{\dfrac{dx}{dy}}\quad \left(\frac{dx}{dy} \neq 0\right)`,
      summary: "x = g(y) の形で表された関数の逆関数 y = f(x) の導関数を、元の導関数 dx/dy の逆数として求める公式。",
      conditions: "dx/dy ≠ 0。分数のように約分して覚えられるが、右辺は y の式になるため必要に応じて x で表し直す。",
      steps: [
        {
          text: "y = f(x) と x = g(y) は逆対応であり、Δx ≠ 0 のとき Δy ≠ 0（単調性より）なので逆数関係が成り立つ。",
          math: tex`\frac{\Delta y}{\Delta x} = \frac{1}{\Delta x / \Delta y}`
        },
        {
          text: "Δx → 0 のとき逆関数の連続性から Δy → 0 となるため、両辺の極限をとる。",
          math: tex`\frac{dy}{dx} = \frac{1}{dx/dy}`
        },
        {
          text: "例えば x = yⁿ (y > 0) に適用すると、有理数乗 y = x^(1/n) の微分公式も導ける。",
          math: tex`\frac{dy}{dx} = \frac{1}{n y^{n-1}} = \frac{1}{n} x^{\frac{1}{n} - 1}`
        }
      ],
      example: {
        question: "x = y³ + y（y は x の関数）のとき、y = 1 における dy/dx の値を求めよ。",
        math: tex`\begin{aligned} \frac{dx}{dy} &= 3y^2 + 1 \\ \frac{dy}{dx} &= \frac{1}{3y^2 + 1}\quad \xrightarrow{y = 1}\quad \frac{1}{3\cdot 1^2 + 1} = \frac{1}{4} \end{aligned}`,
        answer: "1/4"
      },
      keywords: "逆関数の微分 dy/dx dx/dy 逆数 微分法"
    },
    {
      id: "math-derivative-trig",
      subject: "math",
      level: "high",
      course: "math-3",
      unit: "微分法（数Ⅲ）",
      title: "三角関数の導関数",
      formula: tex`(\sin x)' = \cos x,\quad (\cos x)' = -\sin x,\quad (\tan x)' = \frac{1}{\cos^2 x}`,
      summary: "基本の三角関数 sin x, cos x, tan x の導関数。弧度法のもとで sin → cos → −sin → −cos と循環する。",
      conditions: "角 x は弧度法（ラジアン）。tan x の微分では cos x ≠ 0。合成関数 sin(ax+b) 等には中身の微分 a を掛ける。",
      steps: [
        {
          text: "和積の公式と lim(h→0) (sin h)/h = 1 を用いて (sin x)' を定義から導く。",
          math: tex`\frac{\sin(x+h) - \sin x}{h} = \cos\!\left(x + \frac{h}{2}\right)\frac{\sin(h/2)}{h/2} \to \cos x`
        },
        {
          text: "cos x = sin(x + π/2) に合成関数の微分を適用して (cos x)' = −sin x を得る。",
          math: tex`(\cos x)' = \cos\!\left(x + \frac{\pi}{2}\right) = -\sin x`
        },
        {
          text: "tan x = (sin x)/(cos x) に商の導関数を適用し、cos²x + sin²x = 1 を用いる。",
          math: tex`(\tan x)' = \frac{\cos x \cdot \cos x - \sin x (-\sin x)}{\cos^2 x} = \frac{1}{\cos^2 x}`
        }
      ],
      example: {
        question: "関数 y = sin(2x) + tan x の x = π/6 における微分係数を求めよ。",
        math: tex`\begin{aligned} y' &= 2\cos 2x + \frac{1}{\cos^2 x} \\ y'\!\left(\frac{\pi}{6}\right) &= 2\cos\frac{\pi}{3} + \frac{1}{\cos^2(\pi/6)} = 2 \cdot \frac{1}{2} + \frac{1}{(\sqrt{3}/2)^2} = 1 + \frac{4}{3} = \frac{7}{3} \end{aligned}`,
        answer: "7/3"
      },
      keywords: "三角関数の微分 sin cos tan 導関数 弧度法"
    },
    {
      id: "math-derivative-exp-log",
      subject: "math",
      level: "high",
      course: "math-3",
      unit: "微分法（数Ⅲ）",
      title: "指数関数・対数関数の導関数",
      formula: tex`(e^x)' = e^x,\quad (a^x)' = a^x \log a,\quad (\log |x|)' = \frac{1}{x},\quad (\log_a |x|)' = \frac{1}{x \log a}`,
      summary: "指数関数 eˣ は微分しても形が変わらず、自然対数 log|x| の導関数は 1/x になる。一般の底 a > 0 (a ≠ 1) では log a が付く。",
      conditions: "底 a > 0 かつ a ≠ 1。対数の微分では真数条件より x ≠ 0。log は自然対数 logₑ を表す。",
      steps: [
        {
          text: "log x (x > 0) の差分商を変形し、自然対数の底の定義 lim(t→0) (1+t)^(1/t) = e を用いる。",
          math: tex`\frac{\log(x+h) - \log x}{h} = \frac{1}{x}\log\!\left(1 + \frac{h}{x}\right)^{x/h} \to \frac{1}{x}\log e = \frac{1}{x}`
        },
        {
          text: "x < 0 のとき log|x| = log(−x) に合成関数の微分を使うと (−1)/(−x) = 1/x となり符号によらず一致する。",
          math: tex`(\log|x|)' = \frac{1}{x}\quad (x \neq 0)`
        },
        {
          text: "y = eˣ は x = log y の逆関数なので dy/dx = 1/(1/y) = y = eˣ。一般の底は aˣ = e^(x log a) と底の変換で導く。",
          math: tex`(a^x)' = (e^{x\log a})' = e^{x\log a}\log a = a^x \log a`
        }
      ],
      example: {
        question: "関数 y = log(x² + 1) + 2ˣ を微分せよ。",
        math: tex`y' = \frac{(x^2 + 1)'}{x^2 + 1} + 2^x \log 2 = \frac{2x}{x^2 + 1} + 2^x \log 2`,
        answer: "y' = 2x/(x² + 1) + 2ˣ log 2"
      },
      keywords: "指数関数の微分 対数関数の微分 ex logx 導関数 自然対数"
    },
    {
      id: "math-logarithmic-differentiation",
      subject: "math",
      level: "high",
      course: "math-3",
      unit: "微分法（数Ⅲ）",
      title: "対数微分法",
      formula: tex`\frac{y'}{y} = \frac{d}{dx}\log|y| \implies y' = y\cdot\frac{d}{dx}\log|y|`,
      summary: "両辺の絶対値の自然対数をとってから微分することで、xˣ のような底と指数の両方に変数を含む関数や複雑な積・商を簡単に微分する手法。",
      conditions: "対数をとる際は y ≠ 0 の範囲で考え、絶対値 |y| を付けて符号の影響をなくす。",
      steps: [
        {
          text: "両辺の絶対値の自然対数をとり、対数の性質で積を和、商を差、累乗を係数に分解する。",
          math: tex`\log|y| = \log|f(x)|`
        },
        {
          text: "両辺を x で微分する。左辺は合成関数の微分より (log|y|)' = y'/y となる。",
          math: tex`\frac{y'}{y} = \frac{d}{dx}\log|f(x)|`
        },
        {
          text: "両辺に元の式 y を掛けて y' を求める。",
          math: tex`y' = y\cdot\frac{d}{dx}\log|f(x)|`
        }
      ],
      example: {
        question: "関数 y = xˣ (x > 0) の導関数を求めよ。",
        math: tex`\begin{aligned} &\log y = x\log x \\ &\frac{y'}{y} = 1\cdot\log x + x\cdot\frac{1}{x} = \log x + 1 \\ &y' = x^x(\log x + 1) \end{aligned}`,
        answer: "y' = xˣ(log x + 1)"
      },
      keywords: "対数微分法 xx 両辺の対数 y'/y 微分法"
    },
    {
      id: "math-parametric-implicit-slope",
      subject: "math",
      level: "high",
      course: "math-3",
      unit: "微分法（数Ⅲ）",
      title: "媒介変数表示・陰関数の微分法",
      formula: tex`\frac{dy}{dx} = \frac{dy/dt}{dx/dt}\;\left(\frac{dx}{dt} \neq 0\right),\qquad F(x, y) = 0 \implies \frac{d}{dx}F(x, y) = 0`,
      summary: "媒介変数 t で表された曲線や、F(x, y) = 0 のように y = f(x) に解かずに表された陰関数から接線の傾き dy/dx を求める手法。",
      conditions: "媒介変数表示では dx/dt ≠ 0。陰関数微分では y を x の関数とみなし、y の項を微分するたびに合成関数の微分として dy/dx を掛ける。",
      steps: [
        {
          text: "媒介変数表示 x = f(t), y = g(t) では、合成関数と逆関数の微分より dy/dx = (dy/dt)/(dx/dt) を得る。",
          math: tex`\frac{dy}{dx} = \frac{dy}{dt}\cdot\frac{dt}{dx} = \frac{g'(t)}{f'(t)}`
        },
        {
          text: "陰関数 F(x, y) = 0 では、y を x の関数とみなして両辺をそのまま x で微分する。",
          math: tex`\frac{d}{dx}(y^n) = n y^{n-1}\frac{dy}{dx}`
        },
        {
          text: "得られた等式を dy/dx について解くと、曲線上の点 (x, y) における接線の傾きが求まる。",
          math: tex`\frac{dy}{dx}\text{ について解いて点 }(x_1, y_1)\text{ を代入}`
        }
      ],
      example: {
        question: "楕円 x²/9 + y²/4 = 1 上の点 (3/2, √3) における接線の傾き dy/dx を求めよ。",
        math: tex`\begin{aligned} &\frac{2x}{9} + \frac{2y}{4}\cdot\frac{dy}{dx} = 0 \implies \frac{dy}{dx} = -\frac{4x}{9y} \\ &x = \frac{3}{2},\; y = \sqrt{3}\text{ を代入して } \frac{dy}{dx} = -\frac{4 \cdot (3/2)}{9\sqrt{3}} = -\frac{2}{3\sqrt{3}} = -\frac{2\sqrt{3}}{9} \end{aligned}`,
        answer: "−2√3/9"
      },
      keywords: "媒介変数微分 陰関数微分 dy/dx 接線の傾き 曲線"
    },
    {
      id: "math-second-derivative-concavity",
      subject: "math",
      level: "high",
      course: "math-3",
      unit: "微分法（数Ⅲ）",
      title: "第 2 次導関数による凹凸と変曲点の判定",
      formula: tex`f''(x) > 0 \implies \text{下に凸},\quad f''(x) < 0 \implies \text{上に凸},\quad f''(a) = 0\text{ かつ前後で符号変化} \implies (a, f(a))\text{ は変曲点}`,
      summary: "第 2 次導関数 f''(x) の符号によってグラフの曲がり方（下に凸・上に凸）と凹凸が切り替わる変曲点を判定する。",
      conditions: "f''(a) = 0 であっても前後で符号が変わらなければ変曲点ではない（例：y = x⁴ の x = 0）。また f'(a) = 0 かつ f''(a) > 0 なら極小、f''(a) < 0 なら極大。",
      steps: [
        {
          text: "導関数 f'(x) をさらにもう一度微分して第 2 次導関数 f''(x) を求める。",
          math: tex`f''(x) = \frac{d^2 y}{dx^2} = \{f'(x)\}'`
        },
        {
          text: "f''(x) > 0 の区間では接線の傾き f'(x) が増加するのでグラフは下に凸、f''(x) < 0 では上に凸になる。",
          math: tex`f''(x) > 0\text{（下に凸）},\qquad f''(x) < 0\text{（上に凸）}`
        },
        {
          text: "f'(x) = 0, f''(x) = 0 となる点を境に増減・凹凸表を作り、符号が変わる点を極値・変曲点と判定する。",
          math: tex`f''(a) = 0\text{ かつ前後で } f''(x)\text{ の符号が反転} \implies \text{変曲点}`
        }
      ],
      example: {
        question: "関数 y = x e⁻ˣ の変曲点の座標と凹凸の区間を求めよ。",
        math: tex`\begin{aligned} y' &= (1 - x)e^{-x},\qquad y'' = (x - 2)e^{-x} \\ y'' &= 0 \implies x = 2 \\ x < 2&\text{ で } y'' < 0\text{（上に凸）},\quad x > 2\text{ で } y'' > 0\text{（下に凸）} \end{aligned}`,
        answer: "変曲点 (2, 2/e²)、x < 2 で上に凸、x > 2 で下に凸"
      },
      keywords: "第2次導関数 凹凸 変曲点 上に凸 下に凸 増減凹凸表 グラフの概形"
    },
    {
      id: "math-tangent-normal-linearization",
      subject: "math",
      level: "high",
      course: "math-3",
      unit: "微分法（数Ⅲ）",
      title: "曲線上の接線・法線と 1 次近似式",
      formula: tex`y - f(a) = f'(a)(x - a),\quad y - f(a) = -\frac{1}{f'(a)}(x - a),\quad f(a + h) \approx f(a) + f'(a)h`,
      summary: "点 (a, f(a)) における接線・法線の方程式と、接線によって近傍の関数値を近似する 1 次近似式。",
      conditions: "法線の公式で f'(a) = 0 のときは x 軸に垂直な直線 x = a が法線になる。1 次近似は |h| が十分小さいときに精度が高い。",
      steps: [
        {
          text: "接点 (a, f(a)) での接線の傾きは f'(a) なので、1 点と傾きから接線の方程式を得る。",
          math: tex`y - f(a) = f'(a)(x - a)`
        },
        {
          text: "法線は接点を通り接線に垂直な直線なので、f'(a) ≠ 0 のとき傾きは −1/f'(a) となる。",
          math: tex`y - f(a) = -\frac{1}{f'(a)}(x - a)`
        },
        {
          text: "x = a + h（|h| が微小）のとき曲線を接線で近似して 1 次近似式を得る。",
          math: tex`f(a + h) \approx f(a) + f'(a)h\quad (|h|\text{ が十分小さいとき})`
        }
      ],
      example: {
        question: "f(x) = √x の x = 4 における 1 次近似式を用いて √4.04 の近似値を求めよ。",
        math: tex`\begin{aligned} f(4) &= 2,\qquad f'(x) = \frac{1}{2\sqrt{x}} \implies f'(4) = \frac{1}{4} \\ \sqrt{4.04} &= f(4 + 0.04) \approx f(4) + f'(4)\cdot 0.04 = 2 + \frac{1}{4}\cdot 0.04 = 2.01 \end{aligned}`,
        answer: "約 2.01"
      },
      keywords: "接線 法線 1次近似 近似式 線形近似 微分法"
    },
    {
      id: "math-mean-value-theorem",
      subject: "math",
      level: "high",
      course: "math-3",
      unit: "微分法（数Ⅲ）",
      title: "平均値の定理",
      formula: tex`\frac{f(b) - f(a)}{b - a} = f'(c)\quad (a < c < b)`,
      summary: "区間の両端を結ぶ弦の傾き（平均変化率）に等しい接線の傾き f'(c) をもつ点 c が区間内に必ず存在する定理。",
      conditions: "f(x) が閉区間 [a, b] で連続、開区間 (a, b) で微分可能であること。関数の増減判定や不等式証明・極限評価の根拠となる。",
      steps: [
        {
          text: "閉区間 [a, b] での連続性と開区間 (a, b) での微分可能性を確認する。",
          math: tex`f(x)\text{ は }[a, b]\text{ で連続、}(a, b)\text{ で微分可能}`
        },
        {
          text: "両端 (a, f(a)), (b, f(b)) を結ぶ直線の式との差 g(x) にロルの定理を適用すると、g'(c) = 0 の点 c が存在する。",
          math: tex`g(x) = f(x) - f(a) - \frac{f(b)-f(a)}{b-a}(x-a),\quad g(a) = g(b) = 0`
        },
        {
          text: "g'(c) = 0 を整理すると平均値の定理が得られ、f(b) − f(a) = f'(c)(b − a) の形で不等式評価に多用する。",
          math: tex`\frac{f(b) - f(a)}{b - a} = f'(c)\quad (a < c < b)`
        }
      ],
      example: {
        question: "関数 f(x) = x³ − 3x の区間 [0, 3] において平均値の定理を満たす c の値を求めよ。",
        math: tex`\begin{aligned} \frac{f(3) - f(0)}{3 - 0} &= \frac{(27 - 9) - 0}{3} = 6 \\ f'(c) &= 3c^2 - 3 = 6 \implies c^2 = 3 \\ 0 < c < 3&\text{ より } c = \sqrt{3} \end{aligned}`,
        answer: "c = √3"
      },
      keywords: "平均値の定理 ロルの定理 平均変化率 微分係数 不等式証明"
    },
    {
      id: "math-derivative-max-and-inequality",
      subject: "math",
      level: "high",
      course: "math-3",
      unit: "微分法（数Ⅲ）",
      title: "導関数による最大・最小と不等式の証明",
      formula: tex`f(a) \ge 0\text{ かつ } f'(x) \ge 0\;(x > a) \implies f(x) \ge 0\;(x \ge a)`,
      summary: "左辺と右辺の差 f(x) を作り、導関数 f'(x) から増減と最小値（または最大値）を調べて不等式や実数解の個数を証明する手法。",
      conditions: "公式では f が [a, ∞) で連続、(a, ∞) で微分可能とする。定義域の端点・極値・無限大での極限をすべて比較して最大・最小を確定する。等号成立条件も明記する。",
      steps: [
        {
          text: "示したい不等式 A ≥ B に対し、差 f(x) = A − B を定義して f(x) ≥ 0 の問題に帰着させる。",
          math: tex`f(x) = A(x) - B(x)`
        },
        {
          text: "f'(x) を求めて符号を調べ、増減表から定義域内の最小値（または最大値）を求める。",
          math: tex`f'(x) = 0\text{ となる点と端点の値を比較}`
        },
        {
          text: "最小値が 0 以上であれば定義域全体で f(x) ≥ 0、すなわち A ≥ B が成り立つと結論づける。",
          math: tex`\min f(x) \ge 0 \implies A(x) \ge B(x)`
        }
      ],
      example: {
        question: "関数 f(x) = (log x)/x (x > 0) の最大値を求め、すべての x > 0 で log x ≤ x/e が成り立つことを示せ。",
        math: tex`\begin{aligned} f'(x) &= \frac{\frac{1}{x}\cdot x - \log x \cdot 1}{x^2} = \frac{1 - \log x}{x^2} \\ 0 < x < e&\text{ で } f'(x) > 0,\quad x > e\text{ で } f'(x) < 0 \\ &\text{最大値は } f(e) = \frac{1}{e} \implies \frac{\log x}{x} \le \frac{1}{e} \implies \log x \le \frac{x}{e} \end{aligned}`,
        answer: "x = e のとき最大値 1/e をとり、すべての x > 0 で log x ≤ x/e（等号は x = e）"
      },
      keywords: "最大最小 不等式の証明 増減表 極値 方程式の実数解の個数"
    },
    {
      id: "math-slant-asymptote",
      subject: "math",
      level: "high",
      course: "math-3",
      unit: "微分法（数Ⅲ）",
      title: "斜めの漸近線の求め方",
      formula: tex`y = ax + b\text{ が漸近線} \iff a = \lim_{x\to\pm\infty}\frac{f(x)}{x},\quad b = \lim_{x\to\pm\infty}\bigl(f(x) - ax\bigr)`,
      summary: "曲線 y = f(x) が x → ∞ または x → −∞ で限りなく近づく斜めの直線 y = ax + b を、極限または整式の割り算で求める方法。",
      conditions: "x → +∞ と x → −∞ で異なる漸近線になる場合がある（例：y = √(x² + 1) の漸近線は y = ±x）。",
      steps: [
        {
          text: "分数関数で分子の次数が分母より 1 高いときは、割り算 f(x) = ax + b + r(x)/q(x) を行うと直ちに斜めの漸近線が現れる。",
          math: tex`f(x) = ax + b + \frac{r(x)}{q(x)}\quad \left(\lim_{x\to\pm\infty}\frac{r(x)}{q(x)} = 0\right)`
        },
        {
          text: "一般の関数では、まず a = lim f(x)/x で傾きを求め、次に b = lim (f(x) − ax) で切片を求める。",
          math: tex`a = \lim_{x\to\infty}\frac{f(x)}{x},\qquad b = \lim_{x\to\infty}\bigl(f(x) - ax\bigr)`
        },
        {
          text: "分母が 0 になる点 x = c で |f(x)| → ∞ となる垂直漸近線 x = c も合わせて調べてグラフの概形を描く。",
          math: tex`\lim_{x\to c\pm 0}|f(x)| = \infty \implies \text{漸近線 } x = c`
        }
      ],
      example: {
        question: "曲線 y = (x² + 2x + 4)/(x + 1) の漸近線をすべて求めよ。",
        math: tex`\begin{aligned} y &= \frac{(x + 1)^2 + 3}{x + 1} = x + 1 + \frac{3}{x + 1} \\ &\lim_{x\to\pm\infty}\{y - (x + 1)\} = \lim_{x\to\pm\infty}\frac{3}{x + 1} = 0,\quad \lim_{x\to -1\pm 0}|y| = \infty \end{aligned}`,
        answer: "x = −1 および y = x + 1"
      },
      keywords: "斜めの漸近線 漸近線 グラフの概形 垂直漸近線 極限"
    },
    {
      id: "math-velocity-acceleration-distance",
      subject: "math",
      level: "high",
      course: "math-3",
      unit: "微分法（数Ⅲ）",
      title: "位置と速度・加速度（直線・平面運動）",
      formula: tex`\vec{v} = \left(\frac{dx}{dt},\,\frac{dy}{dt}\right),\quad \vec{a} = \left(\frac{d^2 x}{dt^2},\,\frac{d^2 y}{dt^2}\right),\quad |\vec{v}| = \sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}`,
      summary: "時刻 t の関数として与えられた点の位置を 1 回微分すると速度、2 回微分すると加速度が得られ、速さは速度ベクトルの大きさで表される。",
      conditions: "直線運動の変位は ∫v(t)dt、道のり（移動距離）は符号を正にした ∫|v(t)|dt で求められる。",
      steps: [
        {
          text: "位置 (x(t), y(t)) の各成分を時刻 t で微分して速度ベクトル v⃗ を得る。",
          math: tex`\vec{v}(t) = \left(\frac{dx}{dt},\;\frac{dy}{dt}\right)`
        },
        {
          text: "速度ベクトルの大きさが速さであり、速度をさらにもう一度 t で微分すると加速度ベクトル a⃗ が得られる。",
          math: tex`|\vec{v}| = \sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2},\qquad \vec{a}(t) = \left(\frac{d^2 x}{dt^2},\;\frac{d^2 y}{dt^2}\right)`
        },
        {
          text: "時刻 t = a から b までの道のりは速さ |v⃗(t)| の定積分で計算する。",
          math: tex`s = \int_a^b |\vec{v}(t)|\,dt`
        }
      ],
      example: {
        question: "平面上を動く点 P の時刻 t の位置が x = 3t、y = 10t − 3t² で与えられるとき、t = 1 における速度ベクトル・速さ・加速度ベクトルを求めよ。",
        math: tex`\begin{aligned} \vec{v}(t) &= (3,\; 10 - 6t) \implies \vec{v}(1) = (3, 4) \\ |\vec{v}(1)| &= \sqrt{3^2 + 4^2} = 5 \\ \vec{a}(t) &= (0,\; -6) \implies \vec{a}(1) = (0, -6) \end{aligned}`,
        answer: "速度 (3, 4)、速さ 5、加速度 (0, −6)"
      },
      keywords: "速度 加速度 速さ 位置ベクトル 道のり 平面運動 微分"
    },

    // =========================================================================
    // 数学Ⅲ：積分法・体積（数Ⅲ）（13件）
    // =========================================================================
    {
      id: "math-standard-antiderivatives",
      subject: "math",
      level: "high",
      course: "math-3",
      unit: "積分法・体積（数Ⅲ）",
      title: "不定積分の基本形（べき・分数・三角・指数）",
      formula: tex`\int x^\alpha dx = \frac{x^{\alpha+1}}{\alpha+1}+C\;(\alpha\neq -1),\;\int \frac{1}{x}\,dx = \log|x|+C,\;\int e^x dx = e^x+C,\;\int \sin x\,dx = -\cos x+C`,
      summary: "微分公式の逆演算として得られる数Ⅲの基本的な不定積分の一覧。1 次式 ax + b の合成では係数 1/a が前に出る。",
      conditions: "C は積分定数。1/x の原始関数は負の x も含めて log|x| と絶対値を付ける。また ∫cos x dx = sin x + C、∫(1/cos²x)dx = tan x + C。",
      steps: [
        {
          text: "導関数の公式を逆にたどり、F'(x) = f(x) となる原始関数 F(x) に積分定数 C を加える。",
          math: tex`F'(x) = f(x) \iff \int f(x)\,dx = F(x) + C`
        },
        {
          text: "α = −1 のべき関数 1/x は (log|x|)' = 1/x より対数関数になる点に注意する。",
          math: tex`\int \frac{1}{x}\,dx = \log|x| + C`
        },
        {
          text: "被積分関数が f(ax + b) (a ≠ 0) の形なら、合成関数の微分の逆として 1/a を掛ける。",
          math: tex`\int f(ax + b)\,dx = \frac{1}{a}F(ax + b) + C`
        }
      ],
      example: {
        question: "不定積分 ∫ (2/x + e^(3x) − cos 2x) dx を求めよ。",
        math: tex`\int \left(\frac{2}{x} + e^{3x} - \cos 2x\right)dx = 2\log|x| + \frac{1}{3}e^{3x} - \frac{1}{2}\sin 2x + C`,
        answer: "2 log|x| + (1/3)e^(3x) − (1/2)sin 2x + C（C は積分定数）"
      },
      keywords: "不定積分 原始関数 積分定数 べき関数 指数関数 三角関数 対数"
    },
    {
      id: "math-partial-fraction-integration",
      subject: "math",
      level: "high",
      course: "math-3",
      unit: "積分法・体積（数Ⅲ）",
      title: "分数関数の積分（部分分数分解・対数型）",
      formula: tex`\int \frac{f'(x)}{f(x)}\,dx = \log|f(x)| + C,\qquad \frac{1}{(x-a)(x-b)} = \frac{1}{b-a}\left(\frac{1}{x-b} - \frac{1}{x-a}\right)`,
      summary: "分子が分母の導関数になっている対数型と、分母を因数分解して部分分数に分けてから積分する分数関数の基本手法。",
      conditions: "分子の次数 ≥ 分母の次数のときは、まず整式の割り算をして分子の次数を下げてから積分する。",
      steps: [
        {
          text: "まず分子の次数が分母以上なら割り算を行い、多項式＋真分数式の形にする。",
          math: tex`\frac{P(x)}{Q(x)} = S(x) + \frac{R(x)}{Q(x)}\quad (\deg R < \deg Q)`
        },
        {
          text: "分子が分母の微分 f'(x)（またはその定数倍）であれば、直ちに log|f(x)| + C として積分する。",
          math: tex`\int \frac{f'(x)}{f(x)}\,dx = \log|f(x)| + C`
        },
        {
          text: "分母が一次式の積に因数分解できるときは部分分数分解をして、各 1 次分数式を log で積分する。",
          math: tex`\int \frac{dx}{(x-a)(x-b)} = \frac{1}{b-a}\log\left|\frac{x-b}{x-a}\right| + C\quad (a \neq b)`
        }
      ],
      example: {
        question: "定積分 ∫[2→4] 1/(x² − 1) dx を求めよ。",
        math: tex`\begin{aligned} \int_2^4 \frac{1}{x^2 - 1}\,dx &= \frac{1}{2}\int_2^4\left(\frac{1}{x - 1} - \frac{1}{x + 1}\right)dx \\ &= \frac{1}{2}\left[\log\left|\frac{x - 1}{x + 1}\right|\right]_2^4 = \frac{1}{2}\left(\log\frac{3}{5} - \log\frac{1}{3}\right) = \frac{1}{2}\log\frac{9}{5} \end{aligned}`,
        answer: "(1/2) log(9/5)"
      },
      keywords: "分数関数の積分 部分分数分解 対数型積分 f'(x)/f(x)"
    },
    {
      id: "math-substitution-integration",
      subject: "math",
      level: "high",
      course: "math-3",
      unit: "積分法・体積（数Ⅲ）",
      title: "置換積分法",
      formula: tex`\int f(g(x))g'(x)\,dx = \int f(u)\,du,\qquad \int_a^b f(x)\,dx = \int_\alpha^\beta f(g(t))g'(t)\,dt`,
      summary: "合成関数の微分を逆に使い、変数を u = g(x) や x = g(t) と置き換えて扱いやすい積分に帰着させる公式。",
      conditions: "定積分の置換では、新しい変数に対応させて積分区間 [a, b] を [α, β] に書き換えることで元の変数に戻す手間を省ける。",
      steps: [
        {
          text: "根号の中身や合成の内側を u = g(x) とおき、両辺の微分関係 du = g'(x)dx を書き出す。",
          math: tex`u = g(x) \implies du = g'(x)\,dx`
        },
        {
          text: "定積分の場合は x = a, b に対応する u の値 α = g(a), β = g(b) を求め、積分区間を置き換える。",
          math: tex`x : a \to b \implies u : \alpha \to \beta`
        },
        {
          text: "被積分関数と dx をすべて u の式に書き換えて積分を実行する（不定積分では最後に u を x に戻す）。",
          math: tex`\int_a^b f(g(x))g'(x)\,dx = \int_\alpha^\beta f(u)\,du`
        }
      ],
      example: {
        question: "定積分 ∫[0→4] x√(x² + 9) dx を求めよ。",
        math: tex`\begin{aligned} &u = x^2 + 9\text{ とおくと } du = 2x\,dx \implies x\,dx = \frac{1}{2}du \\ &x : 0 \to 4 \implies u : 9 \to 25 \\ &\int_0^4 x\sqrt{x^2 + 9}\,dx = \frac{1}{2}\int_9^{25} u^{1/2}\,du = \frac{1}{2}\left[\frac{2}{3}u^{3/2}\right]_9^{25} = \frac{125 - 27}{3} = \frac{98}{3} \end{aligned}`,
        answer: "98/3"
      },
      keywords: "置換積分 変数変換 積分区間の変更 定積分 不定積分"
    },
    {
      id: "math-integration-by-parts",
      subject: "math",
      level: "high",
      course: "math-3",
      unit: "積分法・体積（数Ⅲ）",
      title: "部分積分法",
      formula: tex`\int f(x)g'(x)\,dx = f(x)g(x) - \int f'(x)g(x)\,dx`,
      summary: "積の微分公式を積分して得られる手法。多項式×指数・三角関数や対数関数を含む積分で、微分すると簡単になる側を f(x) に選ぶ。",
      conditions: "定積分では ∫[a→b] f(x)g'(x)dx = [f(x)g(x)]ₐᵇ − ∫[a→b] f'(x)g(x)dx。f(x) に選ぶ優先順位の目安は「対数 → 多項式 → 三角・指数」。",
      steps: [
        {
          text: "積の導関数の公式 {f(x)g(x)}' = f'(x)g(x) + f(x)g'(x) を移項する。",
          math: tex`f(x)g'(x) = \{f(x)g(x)\}' - f'(x)g(x)`
        },
        {
          text: "両辺を x で積分すると部分積分法が得られる。",
          math: tex`\int f(x)g'(x)\,dx = f(x)g(x) - \int f'(x)g(x)\,dx`
        },
        {
          text: "log x 単独の積分では 1·log x = (x)'·log x とみなして g'(x) = 1、f(x) = log x とおくと解ける。",
          math: tex`\int 1\cdot\log x\,dx = x\log x - \int x\cdot\frac{1}{x}\,dx = x\log x - x + C`
        }
      ],
      example: {
        question: "定積分 ∫[1→e] log x dx を求めよ。",
        math: tex`\begin{aligned} \int_1^e 1\cdot\log x\,dx &= \bigl[x\log x\bigr]_1^e - \int_1^e x\cdot\frac{1}{x}\,dx \\ &= (e\cdot 1 - 0) - \bigl[x\bigr]_1^e = e - (e - 1) = 1 \end{aligned}`,
        answer: "1"
      },
      keywords: "部分積分 積の微分 logxの積分 定積分 不定積分"
    },
    {
      id: "math-trig-substitution-quadratic",
      subject: "math",
      level: "high",
      course: "math-3",
      unit: "積分法・体積（数Ⅲ）",
      title: "三角置換による積分（√(a²−x²) と 1/(x²+a²)）",
      formula: tex`\int_0^a \sqrt{a^2 - x^2}\,dx = \frac{\pi a^2}{4}\;(x = a\sin\theta),\qquad \int_0^a \frac{dx}{x^2 + a^2} = \frac{\pi}{4a}\;(x = a\tan\theta)`,
      summary: "√(a² − x²) には x = a sin θ、1/(x² + a²) には x = a tan θ を置換して三角関数の相互関係で根号や分母の和を消去する定番置換。",
      conditions: "a > 0。x = a sin θ では −π/2 ≤ θ ≤ π/2（cos θ ≥ 0）、x = a tan θ では −π/2 < θ < π/2 の範囲にとる。",
      steps: [
        {
          text: "√(a² − x²) 型では x = a sin θ とおくと √(a² − x²) = a cos θ、dx = a cos θ dθ となる。",
          math: tex`\int_0^a \sqrt{a^2 - x^2}\,dx = a^2\int_0^{\pi/2}\cos^2\theta\,d\theta = a^2\int_0^{\pi/2}\frac{1+\cos 2\theta}{2}\,d\theta = \frac{\pi a^2}{4}`
        },
        {
          text: "1/(x² + a²) 型では x = a tan θ とおくと x² + a² = a²/cos²θ、dx = (a/cos²θ)dθ となり cos²θ が約分される。",
          math: tex`\int_0^a \frac{dx}{x^2 + a^2} = \int_0^{\pi/4}\frac{\cos^2\theta}{a^2}\cdot\frac{a}{\cos^2\theta}\,d\theta = \int_0^{\pi/4}\frac{1}{a}\,d\theta = \frac{\pi}{4a}`
        },
        {
          text: "前者は半径 a の四分円の面積 πa²/4 と幾何学的にも一致する。",
          math: tex`\text{四分円の面積} = \frac{1}{4}\pi a^2`
        }
      ],
      example: {
        question: "定積分 ∫[0→2] 1/(x² + 4) dx を求めよ。",
        math: tex`\begin{aligned} &x = 2\tan\theta\text{ とおくと } dx = \frac{2}{\cos^2\theta}\,d\theta,\quad x : 0 \to 2 \implies \theta : 0 \to \frac{\pi}{4} \\ &\int_0^2 \frac{dx}{x^2 + 4} = \int_0^{\pi/4}\frac{1}{4/\cos^2\theta}\cdot\frac{2}{\cos^2\theta}\,d\theta = \int_0^{\pi/4}\frac{1}{2}\,d\theta = \frac{\pi}{8} \end{aligned}`,
        answer: "π/8"
      },
      keywords: "三角置換 asinθ atanθ 四分円 置換積分 1/(x²+a²)"
    },
    {
      id: "math-integral-even-odd",
      subject: "math",
      level: "high",
      course: "math-3",
      unit: "積分法・体積（数Ⅲ）",
      title: "偶関数・奇関数の定積分（対称区間の性質）",
      formula: tex`\int_{-a}^{a} f(x)\,dx = \begin{cases} 2\displaystyle\int_0^a f(x)\,dx & (f(-x) = f(x)\text{：偶関数}) \\[8pt] 0 & (f(-x) = -f(x)\text{：奇関数}) \end{cases}`,
      summary: "原点対称な区間 [−a, a] の定積分では、奇関数の部分は 0 で消え、偶関数の部分は区間 [0, a] の 2 倍に簡略化できる。",
      conditions: "偶関数は y 軸対称（cos x, x²ⁿ など）、奇関数は原点対称（sin x, tan x, x²ⁿ⁺¹ など）。積の偶奇は「偶×奇 = 奇」「奇×奇 = 偶」。",
      steps: [
        {
          text: "積分を [−a, 0] と [0, a] に分け、前半で x = −t と置換する。",
          math: tex`\int_{-a}^{0} f(x)\,dx = \int_{a}^{0} f(-t)(-dt) = \int_0^a f(-t)\,dt`
        },
        {
          text: "元の式と合わせると ∫[0→a] {f(x) + f(−x)} dx となる。",
          math: tex`\int_{-a}^{a} f(x)\,dx = \int_0^a \{f(x) + f(-x)\}\,dx`
        },
        {
          text: "f(−x) = f(x)（偶関数）なら 2∫[0→a] f(x)dx、f(−x) = −f(x)（奇関数）なら 0 が直ちに導かれる。",
          math: tex`f(-x) = f(x) \implies 2\int_0^a f(x)\,dx,\qquad f(-x) = -f(x) \implies 0`
        }
      ],
      example: {
        question: "定積分 ∫[−π/2→π/2] (x³ cos x + cos x) dx を求めよ。",
        math: tex`\begin{aligned} &(-x)^3\cos(-x) = -x^3\cos x\text{（奇関数）},\quad \cos(-x) = \cos x\text{（偶関数）} \\ &\int_{-\pi/2}^{\pi/2}(x^3\cos x + \cos x)\,dx = 0 + 2\int_0^{\pi/2}\cos x\,dx = 2\bigl[\sin x\bigr]_0^{\pi/2} = 2 \end{aligned}`,
        answer: "2"
      },
      keywords: "偶関数 奇関数 対称区間 定積分 対称性"
    },
    {
      id: "math-integral-moving-endpoints",
      subject: "math",
      level: "high",
      course: "math-3",
      unit: "積分法・体積（数Ⅲ）",
      title: "定積分で表された関数の微分",
      formula: tex`\frac{d}{dx}\int_a^x f(t)\,dt = f(x),\qquad \frac{d}{dx}\int_{u(x)}^{v(x)} f(t)\,dt = f(v(x))v'(x) - f(u(x))u'(x)`,
      summary: "積分区間の上端や下端に変数 x を含む定積分の導関数を、原始関数を直接求めずに計算する微分積分学の基本定理の応用。",
      conditions: "f(t) は連続、u(x), v(x) は微分可能。被積分関数が A(x)f(t) の形なら、A(x) を積分の外に出して積の微分法を使う。一般の g(x,t) については、第8部の積分の微分公式を参照。",
      steps: [
        {
          text: "f(t) の原始関数の 1 つを F(t)（F'(t) = f(t)）とすると、定積分は F(v(x)) − F(u(x)) と書ける。",
          math: tex`\int_{u(x)}^{v(x)} f(t)\,dt = F(v(x)) - F(u(x))`
        },
        {
          text: "両辺を x で微分し、合成関数の微分法を適用する。",
          math: tex`\frac{d}{dx}\{F(v(x)) - F(u(x))\} = F'(v(x))v'(x) - F'(u(x))u'(x)`
        },
        {
          text: "F' = f を代入して一般公式を得る。特に下端が定数 a、上端が x なら単に f(x) になる。",
          math: tex`\frac{d}{dx}\int_{u(x)}^{v(x)} f(t)\,dt = f(v(x))v'(x) - f(u(x))u'(x)`
        }
      ],
      example: {
        question: "関数 F(x) = ∫[x→x²] eᵗ dt の導関数 F'(x) を求めよ。",
        math: tex`\begin{aligned} F'(x) &= e^{x^2}\cdot (x^2)' - e^x\cdot (x)' \\ &= 2x e^{x^2} - e^x \end{aligned}`,
        answer: "F'(x) = 2x e^(x²) − eˣ"
      },
      keywords: "定積分で表された関数 微分積分学の基本定理 上端下端の微分 積分方程式"
    },
    {
      id: "math-riemann-sum-limit",
      subject: "math",
      level: "high",
      course: "math-3",
      unit: "積分法・体積（数Ⅲ）",
      title: "区分求積法（和の極限と定積分）",
      formula: tex`\lim_{n\to\infty}\frac{1}{n}\sum_{k=1}^{n} f\!\left(\frac{k}{n}\right) = \int_0^1 f(x)\,dx`,
      summary: "区間 [0, 1] を n 等分した長方形の面積の和の極限を定積分に書き換える公式。一般区間 [a, b] にも拡張できる。",
      conditions: "f(x) が閉区間 [0, 1] で連続であること。和の開始が k = 0 から n − 1 でも極限は同じ定積分になる。",
      steps: [
        {
          text: "和の式から 1/n をくくり出し、残りの部分を k/n の関数 f(k/n) の形に整理する。",
          math: tex`\frac{1}{n}\sum_{k=1}^{n} f\!\left(\frac{k}{n}\right)`
        },
        {
          text: "k/n を x、1/n を微小幅 dx、Σ(k=1〜n) を ∫[0→1] に対応させて定積分に直す。",
          math: tex`\frac{k}{n} \to x,\quad \frac{1}{n} \to dx,\quad \sum_{k=1}^{n} \to \int_0^1`
        },
        {
          text: "区間 [a, b] の場合は幅 (b − a)/n、分点 a + k(b − a)/n として ∫[a→b] f(x)dx に対応する。",
          math: tex`\lim_{n\to\infty}\frac{b - a}{n}\sum_{k=1}^{n} f\!\left(a + \frac{b-a}{n}k\right) = \int_a^b f(x)\,dx`
        }
      ],
      example: {
        question: "極限 lim(n→∞) (1/n) Σ(k=1〜n) 1/(1 + k/n) を求めよ。",
        math: tex`\begin{aligned} \lim_{n\to\infty}\frac{1}{n}\sum_{k=1}^{n}\frac{1}{1 + k/n} &= \int_0^1 \frac{1}{1 + x}\,dx \\ &= \bigl[\log(1 + x)\bigr]_0^1 = \log 2 - \log 1 = \log 2 \end{aligned}`,
        answer: "log 2"
      },
      keywords: "区分求積法 リーマン和 和の極限 定積分 k/n"
    },
    {
      id: "math-integral-bounds-area",
      subject: "math",
      level: "high",
      course: "math-3",
      unit: "積分法・体積（数Ⅲ）",
      title: "2 曲線間の面積と定積分の不等式評価",
      formula: tex`S = \int_a^b |f(x) - g(x)|\,dx,\qquad f(x) \le g(x)\;(a \le x \le b) \implies \int_a^b f(x)\,dx \le \int_a^b g(x)\,dx`,
      summary: "区間 [a, b] で 2 曲線に囲まれた面積は「上側の関数 − 下側の関数」の定積分で求められ、関数の大小関係は定積分でも保たれる。",
      conditions: "a < b。上下関係が途中で入れ替わる場合は交点で区間を分割する。単調関数の和を積分で挟む評価にも定積分の大小関係を用いる。",
      steps: [
        {
          text: "2 曲線の交点と区間 [a, b] 上での上下関係 f(x) ≥ g(x) をグラフや符号から確認する。",
          math: tex`f(x) \ge g(x)\quad (a \le x \le b)`
        },
        {
          text: "位置 x における縦の切り口の長さ {f(x) − g(x)} を a から b まで積分して面積 S を得る。",
          math: tex`S = \int_a^b \{f(x) - g(x)\}\,dx`
        },
        {
          text: "y について積分する方が簡単な図形（左右の境界 x = p(y), q(y) が明確な場合）では y 方向に積分する。",
          math: tex`S = \int_c^d |p(y) - q(y)|\,dy`
        }
      ],
      example: {
        question: "曲線 y = eˣ、y = 1/x、および 2 直線 x = 1、x = 2 で囲まれた図形の面積 S を求めよ。",
        math: tex`\begin{aligned} &1 \le x \le 2\text{ で } e^x \ge e > 1 \ge \frac{1}{x}\text{ より } e^x > \frac{1}{x} \\ S &= \int_1^2 \left(e^x - \frac{1}{x}\right)dx = \bigl[e^x - \log x\bigr]_1^2 = (e^2 - \log 2) - (e - 0) = e^2 - e - \log 2 \end{aligned}`,
        answer: "e² − e − log 2"
      },
      keywords: "面積 定積分 2曲線間の面積 積分の不等式 y方向積分"
    },
    {
      id: "math-cross-section-volume",
      subject: "math",
      level: "high",
      course: "math-3",
      unit: "積分法・体積（数Ⅲ）",
      title: "断面積の積分による立体の体積",
      formula: tex`V = \int_a^b S(x)\,dx`,
      summary: "座標 x を通り x 軸に垂直な平面で立体を切った断面積が S(x) であるとき、S(x) を端から端まで定積分すると体積 V が求まる。",
      conditions: "a < b かつ S(x) は区間 [a, b] で連続。回転体でない立体（切り口が正方形・正三角形・円板など）にもそのまま使える一般公式。",
      steps: [
        {
          text: "立体の対称性に合わせて座標軸（x 軸など）を適切に設定し、立体の存在する区間 [a, b] を定める。",
          math: tex`a \le x \le b`
        },
        {
          text: "位置 x で軸に垂直な平面で切った断面の形を特定し、断面積 S(x) を x の式で表す。",
          math: tex`S(x)\text{（位置 }x\text{ における断面積）}`
        },
        {
          text: "厚さ dx の薄い板の体積 S(x)dx を a から b まで足し合わせて体積 V を求める。",
          math: tex`V = \int_a^b S(x)\,dx`
        }
      ],
      example: {
        question: "底面が半径 r の円で、底面の 1 つの直径に垂直な平面で切った切り口がすべて正方形である立体の体積を求めよ。",
        math: tex`\begin{aligned} &\text{直径を } x\text{ 軸 }(-r \le x \le r)\text{ にとると、位置 } x\text{ の弦の長さは } 2\sqrt{r^2 - x^2} \\ &S(x) = \left(2\sqrt{r^2 - x^2}\right)^2 = 4(r^2 - x^2) \\ &V = \int_{-r}^{r} 4(r^2 - x^2)\,dx = 8\int_0^r (r^2 - x^2)\,dx = 8\left[r^2 x - \frac{x^3}{3}\right]_0^r = \frac{16}{3}r^3 \end{aligned}`,
        answer: "(16/3)r³"
      },
      keywords: "断面積 体積 立体の体積 定積分 切り口 非回転体"
    },
    {
      id: "math-washer-revolution-volume",
      subject: "math",
      level: "high",
      course: "math-3",
      unit: "積分法・体積（数Ⅲ）",
      title: "回転体の体積（x 軸・y 軸まわりと中空回転体）",
      formula: tex`V_x = \pi\int_a^b \{f(x)\}^2\,dx,\qquad V_{\text{環}} = \pi\int_a^b \left(\{f(x)\}^2 - \{g(x)\}^2\right)\,dx`,
      summary: "曲線を x 軸のまわりに 1 回転させた回転体の体積。2 曲線に挟まれた図形を回すと断面が円環（ドーナツ型）になり、外半径の 2 乗から内半径の 2 乗を引く。",
      conditions: "中空回転体の式は区間 [a, b] で 0 ≤ g(x) ≤ f(x) のとき成立。y 軸まわりの回転体は Vᵧ = π∫[c→d] x² dy で求める。",
      steps: [
        {
          text: "x 軸に垂直な断面は半径 |f(x)| の円になるため、断面積は S(x) = π{f(x)}² である。",
          math: tex`S(x) = \pi\{f(x)\}^2`
        },
        {
          text: "0 ≤ g(x) ≤ f(x) の領域を回すと、外半径 f(x)・内半径 g(x) の円環の面積 π({f(x)}² − {g(x)}²) が断面積になる。",
          math: tex`S(x) = \pi\{f(x)\}^2 - \pi\{g(x)\}^2`
        },
        {
          text: "断面積 S(x) を区間 [a, b] で定積分して回転体の体積を得る（注：{f(x) − g(x)}² ではない点に注意）。",
          math: tex`V = \pi\int_a^b \left(\{f(x)\}^2 - \{g(x)\}^2\right)\,dx`
        }
      ],
      example: {
        question: "曲線 y = √x と直線 y = x で囲まれた部分を x 軸のまわりに 1 回転してできる立体の体積を求めよ。",
        math: tex`\begin{aligned} &\text{交点：}\sqrt{x} = x \implies x = 0, 1\quad (0 \le x \le 1\text{ で } \sqrt{x} \ge x \ge 0) \\ &V = \pi\int_0^1 \left\{(\sqrt{x})^2 - x^2\right\}dx = \pi\int_0^1 (x - x^2)\,dx = \pi\left[\frac{x^2}{2} - \frac{x^3}{3}\right]_0^1 = \frac{\pi}{6} \end{aligned}`,
        answer: "π/6"
      },
      keywords: "回転体 体積 x軸まわり y軸まわり 円環 ワッシャー法 定積分"
    },
    {
      id: "math-shell-revolution-volume",
      subject: "math",
      level: "high",
      course: "math-3",
      unit: "積分法・体積（数Ⅲ）",
      title: "バウムクーヘン積分（y 軸まわり回転体の体積）",
      formula: tex`V_y = 2\pi\int_a^b x\,f(x)\,dx\quad (0 \le a < b,\; f(x) \ge 0)`,
      summary: "y = f(x) を x = g(y) に解き直せない場合でも、半径 x・高さ f(x)・厚さ dx の薄い円筒殻の体積 2πx f(x)dx を積分して y 軸まわり回転体の体積を求める公式。",
      conditions: "0 ≤ a < b、f(x) ≥ 0。入試答案で用いる場合は、円筒殻の体積の差を挟む不等式または置換積分による導出を簡潔に添えると安全。",
      advanced: true,
      steps: [
        {
          text: "x から x + Δx の細い短冊を y 軸のまわりに 1 回転させると、薄い円筒殻（バウムクーヘンの層）ができる。",
          math: tex`\Delta V \approx \pi(x + \Delta x)^2 f(x) - \pi x^2 f(x) \approx 2\pi x\,f(x)\,\Delta x`
        },
        {
          text: "この円筒殻の側面積（円周 2πx × 高さ f(x)）に厚さ dx を掛けたものを x = a から b まで積分する。",
          math: tex`V_y = 2\pi\int_a^b x\,f(x)\,dx`
        },
        {
          text: "2 曲線 y = f(x), y = g(x) (f(x) ≥ g(x)) に挟まれた領域なら、高さの差 {f(x) − g(x)} を用いる。",
          math: tex`V_y = 2\pi\int_a^b x\{f(x) - g(x)\}\,dx`
        }
      ],
      example: {
        question: "曲線 y = sin x (0 ≤ x ≤ π) と x 軸で囲まれた部分を y 軸のまわりに 1 回転してできる立体の体積を求めよ。",
        math: tex`\begin{aligned} V_y &= 2\pi\int_0^{\pi} x\sin x\,dx \\ &= 2\pi\left(\bigl[-x\cos x\bigr]_0^{\pi} + \int_0^{\pi}\cos x\,dx\right) \\ &= 2\pi\left(\pi + \bigl[\sin x\bigr]_0^{\pi}\right) = 2\pi(\pi + 0) = 2\pi^2 \end{aligned}`,
        answer: "2π²"
      },
      keywords: "バウムクーヘン積分 円筒殻法 y軸まわり 回転体 体積 発展"
    },
    {
      id: "math-arc-length-integral",
      subject: "math",
      level: "high",
      course: "math-3",
      unit: "積分法・体積（数Ⅲ）",
      title: "曲線の長さ（媒介変数表示・陽関数表示）",
      formula: tex`L = \int_\alpha^\beta \sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}\,dt,\qquad L = \int_a^b \sqrt{1 + \{f'(x)\}^2}\,dx`,
      summary: "曲線を微小な線分に分割し、三平方の定理で求めた微小弧長 ds = √(dx² + dy²) を積分して曲線の長さ（道のり）を求める公式。",
      conditions: "α < β、a < b。根号の中身が完全平方（2 乗の形）になるように式変形・半角公式を使う問題が典型的。",
      steps: [
        {
          text: "曲線の微小変化 (dx, dy) による線分の長さを三平方の定理から ds = √{(dx)² + (dy)²} とおく。",
          math: tex`ds = \sqrt{(dx)^2 + (dy)^2} = \sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}\,dt`
        },
        {
          text: "t = α から β まで積分すると、媒介変数表示の曲線の長さ（運動の道のり）が得られる。",
          math: tex`L = \int_\alpha^\beta \sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}\,dt`
        },
        {
          text: "y = f(x) の陽関数表示では t = x（dx/dx = 1, dy/dx = f'(x)）とおくことで公式 L = ∫√(1 + {f'(x)}²)dx を得る。",
          math: tex`L = \int_a^b \sqrt{1 + \{f'(x)\}^2}\,dx`
        }
      ],
      example: {
        question: "曲線 y = (2/3)x^(3/2) の 0 ≤ x ≤ 3 の部分の曲線の長さ L を求めよ。",
        math: tex`\begin{aligned} y' &= x^{1/2} \implies 1 + (y')^2 = 1 + x \\ L &= \int_0^3 \sqrt{1 + x}\,dx = \left[\frac{2}{3}(1 + x)^{3/2}\right]_0^3 = \frac{2}{3}(8 - 1) = \frac{14}{3} \end{aligned}`,
        answer: "14/3"
      },
      keywords: "曲線の長さ 弧長 道のり 媒介変数表示 定積分"
    },

    // =========================================================================
    // 数学C：ベクトル（8件）
    // =========================================================================
    {
      id: "math-vector-components-basis",
      subject: "math",
      level: "high",
      course: "math-c",
      unit: "ベクトル",
      title: "平面ベクトルの成分表示・大きさと一次独立",
      formula: tex`\vec{a} = (a_1, a_2),\quad |\vec{a}| = \sqrt{a_1^2 + a_2^2},\quad s\vec{a}+t\vec{b} = s'\vec{a}+t'\vec{b} \iff s = s',\; t = t'`,
      summary: "平面上のベクトルを成分 (a₁, a₂) で表して演算や大きさを計算し、平行でない 2 ベクトルによる一意分解（一次独立）を用いる基本関係。",
      conditions: "一次独立の係数比較は a⃗ ≠ 0⃗、b⃗ ≠ 0⃗、a⃗ ∦ b⃗（平行でない）ときにのみ成り立つ。2 点 A(x₁, y₁), B(x₂, y₂) に対し AB⃗ = (x₂−x₁, y₂−y₁)。",
      steps: [
        {
          text: "基本ベクトル e⃗₁ = (1, 0), e⃗₂ = (0, 1) を用いて a⃗ = a₁e⃗₁ + a₂e⃗₂ = (a₁, a₂) と表す。",
          math: tex`\vec{a} + \vec{b} = (a_1 + b_1,\, a_2 + b_2),\qquad k\vec{a} = (k a_1,\, k a_2)`
        },
        {
          text: "三平方の定理より、ベクトル a⃗ = (a₁, a₂) の大きさ（長さ）は √(a₁² + a₂²) である。",
          math: tex`|\vec{a}| = \sqrt{a_1^2 + a_2^2}`
        },
        {
          text: "a⃗, b⃗ が 0⃗ でなく平行でないとき、平面上の任意のベクトル p⃗ は p⃗ = s a⃗ + t b⃗ とただ 1 通りに表される。",
          math: tex`s\vec{a} + t\vec{b} = \vec{0} \iff s = 0\text{ かつ } t = 0\quad (\vec{a}\neq\vec{0},\; \vec{b}\neq\vec{0},\; \vec{a}\nparallel\vec{b})`
        }
      ],
      example: {
        question: "a⃗ = (3, −4)、b⃗ = (5, 10) に対し、|a⃗| と |a⃗ + b⃗| を求め、c⃗ = (11, 2) を s a⃗ + t b⃗ の形で表せ。",
        math: tex`\begin{aligned} |\vec{a}| &= \sqrt{3^2 + (-4)^2} = 5,\qquad \vec{a} + \vec{b} = (8, 6) \implies |\vec{a} + \vec{b}| = \sqrt{8^2 + 6^2} = 10 \\ (3s + 5t,\, -4s + 10t) &= (11, 2) \implies \begin{cases} 3s + 5t = 11 \\ -2s + 5t = 1 \end{cases} \implies s = 2,\; t = 1 \end{aligned}`,
        answer: "|a⃗| = 5、|a⃗ + b⃗| = 10、c⃗ = 2a⃗ + b⃗"
      },
      keywords: "平面ベクトル 成分表示 大きさ 一次独立 係数比較 基底"
    },
    {
      id: "math-dot-product",
      subject: "math",
      level: "high",
      course: "math-c",
      unit: "ベクトル",
      title: "ベクトルの内積となす角・垂直条件",
      formula: tex`\vec{a}\cdot\vec{b} = |\vec{a}||\vec{b}|\cos\theta = a_1 b_1 + a_2 b_2,\qquad \vec{a} \perp \vec{b} \iff \vec{a}\cdot\vec{b} = 0`,
      summary: "2 つのベクトルの大きさと余弦の積として定義される内積。成分計算との等置からなす角 θ や垂直条件が直ちに得られる。",
      conditions: "なす角 θ は 0° ≤ θ ≤ 180°（0 ≤ θ ≤ π）。垂直条件 a⃗ ⊥ b⃗ ⇔ a⃗·b⃗ = 0 は a⃗ ≠ 0⃗, b⃗ ≠ 0⃗ のとき成立。",
      steps: [
        {
          text: "余弦定理を |a⃗ − b⃗|² に適用して成分展開すると、幾何定義と成分表示が一致する。",
          math: tex`|\vec{a} - \vec{b}|^2 = |\vec{a}|^2 + |\vec{b}|^2 - 2|\vec{a}||\vec{b}|\cos\theta \implies |\vec{a}||\vec{b}|\cos\theta = a_1 b_1 + a_2 b_2`
        },
        {
          text: "なす角の余弦は内積を大きさの積で割って求める。",
          math: tex`\cos\theta = \frac{\vec{a}\cdot\vec{b}}{|\vec{a}||\vec{b}|} = \frac{a_1 b_1 + a_2 b_2}{\sqrt{a_1^2+a_2^2}\sqrt{b_1^2+b_2^2}}`
        },
        {
          text: "θ = 90° のとき cos 90° = 0 なので垂直条件 a⃗·b⃗ = 0 を得る。また同じベクトルの内積は a⃗·a⃗ = |a⃗|²。",
          math: tex`\vec{a}\cdot\vec{a} = |\vec{a}|^2,\qquad \vec{a}\perp\vec{b} \iff a_1 b_1 + a_2 b_2 = 0`
        }
      ],
      example: {
        question: "a⃗ = (1, √3)、b⃗ = (−1, √3) の内積となす角 θ を求めよ。",
        math: tex`\begin{aligned} \vec{a}\cdot\vec{b} &= 1\cdot(-1) + \sqrt{3}\cdot\sqrt{3} = 2 \\ |\vec{a}| &= \sqrt{1 + 3} = 2,\quad |\vec{b}| = \sqrt{1 + 3} = 2 \\ \cos\theta &= \frac{2}{2 \cdot 2} = \frac{1}{2}\quad (0 \le \theta \le \pi) \implies \theta = \frac{\pi}{3}\;(60^\circ) \end{aligned}`,
        answer: "内積 2、なす角 π/3（60°）"
      },
      keywords: "内積 なす角 垂直条件 成分計算 ドット積 ベクトル"
    },
    {
      id: "math-vector-projection",
      subject: "math",
      level: "high",
      course: "math-c",
      unit: "ベクトル",
      title: "正射影ベクトル",
      formula: tex`\operatorname{proj}_{\vec{b}}\vec{a} = \frac{\vec{a}\cdot\vec{b}}{|\vec{b}|^2}\,\vec{b}\quad (\vec{b} \neq \vec{0})`,
      summary: "ベクトル a⃗ の終点から直線 b⃗ に下ろした垂線の足を表すベクトル（正射影）。内積の幾何学的な意味と垂線の足の計算に直結する。",
      conditions: "b⃗ ≠ 0⃗。正射影の符号付き長さ（成分）は (a⃗·b⃗)/|b⃗| = |a⃗|cos θ であり、空間ベクトルでも同じ公式がそのまま成り立つ。",
      steps: [
        {
          text: "正射影ベクトル p⃗ は b⃗ と平行なので、実数 k を用いて p⃗ = k b⃗ とおける。",
          math: tex`\vec{p} = k\vec{b}`
        },
        {
          text: "垂線ベクトル a⃗ − p⃗ が b⃗ と垂直である条件 (a⃗ − k b⃗)·b⃗ = 0 を立てる。",
          math: tex`(\vec{a} - k\vec{b})\cdot\vec{b} = 0 \implies \vec{a}\cdot\vec{b} - k|\vec{b}|^2 = 0`
        },
        {
          text: "k = (a⃗·b⃗)/|b⃗|² を代入して正射影ベクトルの公式を得る。",
          math: tex`\vec{p} = \frac{\vec{a}\cdot\vec{b}}{|\vec{b}|^2}\,\vec{b}`
        }
      ],
      example: {
        question: "a⃗ = (5, 5) の b⃗ = (3, 4) 方向への正射影ベクトル p⃗ を求めよ。",
        math: tex`\begin{aligned} \vec{a}\cdot\vec{b} &= 5\cdot 3 + 5\cdot 4 = 35,\qquad |\vec{b}|^2 = 3^2 + 4^2 = 25 \\ \vec{p} &= \frac{35}{25}(3, 4) = \frac{7}{5}(3, 4) = \left(\frac{21}{5},\, \frac{28}{5}\right) \end{aligned}`,
        answer: "p⃗ = (21/5, 28/5)"
      },
      keywords: "正射影ベクトル 正射影 垂線の足 内積の図形的意味 ベクトル"
    },
    {
      id: "math-vector-triangle-area",
      subject: "math",
      level: "high",
      course: "math-c",
      unit: "ベクトル",
      title: "ベクトルによる三角形の面積公式",
      formula: tex`S = \frac{1}{2}\sqrt{|\vec{a}|^2|\vec{b}|^2 - (\vec{a}\cdot\vec{b})^2} = \frac{1}{2}|a_1 b_2 - a_2 b_1|`,
      summary: "2 辺を表すベクトル OA⃗ = a⃗、OB⃗ = b⃗ から △OAB の面積を求める公式。成分が分かれば 1/2 |a₁b₂ − a₂b₁| で一瞬で計算できる。",
      conditions: "空間三角形では平方根の形 S = (1/2)√(|a⃗|²|b⃗|² − (a⃗·b⃗)²) がそのまま使える。平面では成分形 (1/2)|a₁b₂ − a₂b₁| が最速。",
      steps: [
        {
          text: "三角比の面積公式 S = (1/2)|a⃗||b⃗|sin θ と sin θ = √(1 − cos²θ)（0 ≤ θ ≤ π）を用いる。",
          math: tex`S = \frac{1}{2}|\vec{a}||\vec{b}|\sqrt{1 - \cos^2\theta} = \frac{1}{2}\sqrt{|\vec{a}|^2|\vec{b}|^2 - (|\vec{a}||\vec{b}|\cos\theta)^2}`
        },
        {
          text: "内積 a⃗·b⃗ = |a⃗||b⃗|cos θ を代入して一般のベクトル面積公式を得る。",
          math: tex`S = \frac{1}{2}\sqrt{|\vec{a}|^2|\vec{b}|^2 - (\vec{a}\cdot\vec{b})^2}`
        },
        {
          text: "平面成分 a⃗ = (a₁, a₂), b⃗ = (b₁, b₂) を代入して整理すると完全平方 (a₁b₂ − a₂b₁)² が現れる。",
          math: tex`(a_1^2+a_2^2)(b_1^2+b_2^2) - (a_1 b_1 + a_2 b_2)^2 = (a_1 b_2 - a_2 b_1)^2 \implies S = \frac{1}{2}|a_1 b_2 - a_2 b_1|`
        }
      ],
      example: {
        question: "3 点 O(0, 0)、A(4, 1)、B(2, 5) を頂点とする △OAB の面積を求めよ。",
        math: tex`\begin{aligned} \overrightarrow{\mathrm{OA}} &= (4, 1),\qquad \overrightarrow{\mathrm{OB}} = (2, 5) \\ S &= \frac{1}{2}|4 \cdot 5 - 1 \cdot 2| = \frac{1}{2}|20 - 2| = 9 \end{aligned}`,
        answer: "9"
      },
      keywords: "三角形の面積 ベクトル面積 1/2|a1b2-a2b1| 内積 座標面積"
    },
    {
      id: "math-vector-section-centroid",
      subject: "math",
      level: "high",
      course: "math-c",
      unit: "ベクトル",
      title: "位置ベクトルによる内分点・外分点・重心",
      formula: tex`\vec{p} = \frac{n\vec{a} + m\vec{b}}{m + n},\quad \vec{q} = \frac{-n\vec{a} + m\vec{b}}{m - n},\quad \vec{g} = \frac{\vec{a} + \vec{b} + \vec{c}}{3}`,
      summary: "基準点 O からの位置ベクトルを用いて、線分 AB の m : n の内分点・外分点および △ABC の重心を表す公式。",
      conditions: "m > 0, n > 0（外分点では m ≠ n）。分子の係数は「遠い方の比を掛ける（たすき掛け）」になる。",
      steps: [
        {
          text: "線分 AB を m : n に内分する点 P は AP⃗ : PB⃗ = m : n より n(p⃗ − a⃗) = m(b⃗ − p⃗) を満たす。",
          math: tex`(m + n)\vec{p} = n\vec{a} + m\vec{b} \implies \vec{p} = \frac{n\vec{a} + m\vec{b}}{m + n}`
        },
        {
          text: "外分点 Q では n を −n に置き換えることで外分公式が得られる。",
          math: tex`\vec{q} = \frac{-n\vec{a} + m\vec{b}}{m - n}\quad (m \neq n)`
        },
        {
          text: "重心 G は頂点 A と対辺 BC の中点 M（m⃗ = (b⃗+c⃗)/2）を 2 : 1 に内分するので、3 頂点の位置ベクトルの平均になる。",
          math: tex`\vec{g} = \frac{1\cdot\vec{a} + 2\cdot\frac{\vec{b}+\vec{c}}{2}}{2 + 1} = \frac{\vec{a} + \vec{b} + \vec{c}}{3}`
        }
      ],
      example: {
        question: "A(1, 2)、B(7, 5)、C(4, 8) について、線分 AB を 2 : 1 に内分する点 P と △ABC の重心 G の座標を求めよ。",
        math: tex`\begin{aligned} \vec{p} &= \frac{1\cdot(1, 2) + 2\cdot(7, 5)}{2 + 1} = \left(\frac{15}{3},\, \frac{12}{3}\right) = (5, 4) \\ \vec{g} &= \frac{(1, 2) + (7, 5) + (4, 8)}{3} = \left(\frac{12}{3},\, \frac{15}{3}\right) = (4, 5) \end{aligned}`,
        answer: "P(5, 4)、G(4, 5)"
      },
      keywords: "位置ベクトル 内分点 外分点 重心 分点公式 ベクトル"
    },
    {
      id: "math-vector-line-plane",
      subject: "math",
      level: "high",
      course: "math-c",
      unit: "ベクトル",
      title: "直線のベクトル方程式と共線・共面条件",
      formula: tex`\vec{p} = \vec{a} + t\vec{d},\quad \vec{n}\cdot(\vec{p} - \vec{a}) = 0,\quad \vec{p} = s\vec{a} + t\vec{b}\;(s + t = 1)`,
      summary: "点 A を通り方向ベクトル d⃗ に平行な直線、法線ベクトル n⃗ に垂直な直線、および共線・共面（係数和 = 1）をベクトルで表す。",
      conditions: "直線 AB 上の点は p⃗ = (1−t)a⃗ + tb⃗（係数和 = 1）、線分 AB 上はさらに 0 ≤ t ≤ 1。空間の 3 点 A, B, C の定める平面上は p⃗ = sa⃗ + tb⃗ + uc⃗ (s + t + u = 1)。",
      steps: [
        {
          text: "定点 A(a⃗) を通り方向ベクトル d⃗ (≠ 0⃗) に平行な直線上の点 P(p⃗) は AP⃗ = t d⃗ より p⃗ = a⃗ + t d⃗。",
          math: tex`\vec{p} = \vec{a} + t\vec{d}\quad (t \in \mathbb{R})`
        },
        {
          text: "法線ベクトル n⃗ (≠ 0⃗) に垂直な直線（空間では平面）は AP⃗ ⊥ n⃗ より内積 0 の式で表される。",
          math: tex`\vec{n}\cdot(\vec{p} - \vec{a}) = 0`
        },
        {
          text: "2 点 A, B を通る直線は d⃗ = b⃗ − a⃗ を代入して p⃗ = (1 − t)a⃗ + t b⃗ となり、係数の和が 1 になる（共線条件）。",
          math: tex`\vec{p} = s\vec{a} + t\vec{b}\quad (s + t = 1)`
        }
      ],
      example: {
        question: "点 A(2, 1) を通り、法線ベクトル n⃗ = (3, −2) に垂直な直線の方程式を求めよ。",
        math: tex`\begin{aligned} &\vec{n}\cdot(\vec{p} - \vec{a}) = 0 \implies (3, -2)\cdot(x - 2,\, y - 1) = 0 \\ &3(x - 2) - 2(y - 1) = 0 \implies 3x - 2y - 4 = 0 \end{aligned}`,
        answer: "3x − 2y − 4 = 0"
      },
      keywords: "ベクトル方程式 方向ベクトル 法線ベクトル 共線条件 共面条件 係数和1"
    },
    {
      id: "math-space-coordinate-sphere",
      subject: "math",
      level: "high",
      course: "math-c",
      unit: "ベクトル",
      title: "空間ベクトルの内積と球面の方程式",
      formula: tex`\vec{a}\cdot\vec{b} = a_1 b_1 + a_2 b_2 + a_3 b_3,\qquad (x - a)^2 + (y - b)^2 + (z - c)^2 = r^2`,
      summary: "3 次元空間におけるベクトルの大きさ・内積の成分公式と、中心 (a, b, c)・半径 r の球面の方程式。",
      conditions: "半径 r > 0。空間でも平面と同様に垂直条件 a⃗·b⃗ = 0 や分点公式・重心公式・共面条件がそのまま拡張される。",
      steps: [
        {
          text: "空間ベクトル a⃗ = (a₁, a₂, a₃) の大きさは三平方の定理を 2 回用いて |a⃗| = √(a₁² + a₂² + a₃²) となる。",
          math: tex`|\vec{a}| = \sqrt{a_1^2 + a_2^2 + a_3^2}`
        },
        {
          text: "内積の成分表示は各軸成分の積の和 a₁b₁ + a₂b₂ + a₃b₃ で与えられる。",
          math: tex`\vec{a}\cdot\vec{b} = |\vec{a}||\vec{b}|\cos\theta = a_1 b_1 + a_2 b_2 + a_3 b_3`
        },
        {
          text: "中心 C(a, b, c) から距離 r の点 P(x, y, z) は |CP⃗|² = r² を満たすため、球面の方程式を得る。",
          math: tex`(x - a)^2 + (y - b)^2 + (z - c)^2 = r^2`
        }
      ],
      example: {
        question: "中心 C(1, −2, 3) で点 P(3, 0, 4) を通る球面の方程式と、OC⃗・OP⃗ の内積を求めよ。",
        math: tex`\begin{aligned} r^2 &= (3 - 1)^2 + (0 - (-2))^2 + (4 - 3)^2 = 4 + 4 + 1 = 9 \\ &\text{球面：}(x - 1)^2 + (y + 2)^2 + (z - 3)^2 = 9 \\ &\overrightarrow{\mathrm{OC}}\cdot\overrightarrow{\mathrm{OP}} = 1\cdot 3 + (-2)\cdot 0 + 3\cdot 4 = 15 \end{aligned}`,
        answer: "球面 (x − 1)² + (y + 2)² + (z − 3)² = 9、内積 15"
      },
      keywords: "空間座標 空間ベクトル 空間内積 球面の方程式 3次元"
    },
    {
      id: "math-vector-space-plane-distance",
      subject: "math",
      level: "high",
      course: "math-c",
      unit: "ベクトル",
      title: "空間の平面の方程式と点と平面の距離",
      formula: tex`ax + by + cz + d = 0,\qquad h = \frac{|ax_0 + by_0 + cz_0 + d|}{\sqrt{a^2 + b^2 + c^2}}`,
      summary: "法線ベクトル n⃗ = (a, b, c) をもつ空間の平面の方程式と、点 P(x₀, y₀, z₀) からその平面へ下ろした垂線の長さ（距離）の公式。",
      conditions: "(a, b, c) ≠ (0, 0, 0)。平面上の点 A(x₁, y₁, z₁) を通るとき a(x−x₁) + b(y−y₁) + c(z−z₁) = 0 であり、点と直線の距離の 3 次元版。",
      advanced: true,
      steps: [
        {
          text: "点 A(x₁, y₁, z₁) を通り法線ベクトル n⃗ = (a, b, c) に垂直な平面上の点 X(x, y, z) は n⃗·AX⃗ = 0 を満たす。",
          math: tex`a(x - x_1) + b(y - y_1) + c(z - z_1) = 0 \implies ax + by + cz + d = 0`
        },
        {
          text: "点 P(x₀, y₀, z₀) から平面に下ろした垂線の足を H とすると、HP⃗ は法線ベクトル n⃗ と平行なので HP⃗ = t n⃗。",
          math: tex`h = |\overrightarrow{\mathrm{HP}}| = \frac{|\vec{n}\cdot\overrightarrow{\mathrm{AP}}|}{|\vec{n}|}`
        },
        {
          text: "ax₁ + by₁ + cz₁ = −d を代入して分子を整理すると、点と平面の距離の公式が得られる。",
          math: tex`h = \frac{|a(x_0 - x_1) + b(y_0 - y_1) + c(z_0 - z_1)|}{\sqrt{a^2 + b^2 + c^2}} = \frac{|ax_0 + by_0 + cz_0 + d|}{\sqrt{a^2 + b^2 + c^2}}`
        }
      ],
      example: {
        question: "点 P(2, −1, 4) から平面 2x − y + 2z − 5 = 0 までの距離を求めよ。",
        math: tex`h = \frac{|2\cdot 2 - (-1) + 2\cdot 4 - 5|}{\sqrt{2^2 + (-1)^2 + 2^2}} = \frac{|4 + 1 + 8 - 5|}{\sqrt{9}} = \frac{8}{3}`,
        answer: "8/3"
      },
      keywords: "平面の方程式 点と平面の距離 法線ベクトル 空間ベクトル 発展"
    },

    // =========================================================================
    // 数学C：複素数平面（6件）
    // =========================================================================
    {
      id: "math-complex-conjugate",
      subject: "math",
      level: "high",
      course: "math-c",
      unit: "複素数平面",
      title: "複素数平面における共役複素数と絶対値の性質",
      formula: tex`|z|^2 = z\bar{z},\quad \overline{z+w} = \bar{z}+\bar{w},\quad \overline{zw} = \bar{z}\bar{w},\quad |zw| = |z||w|`,
      summary: "複素数 z = a + bi を座標 (a, b) の点とみなしたときの絶対値 |z|（原点からの距離）と共役複素数 z̄（実軸対称点）の基本性質。",
      conditions: "z = a + bi (a, b は実数) に対し z̄ = a − bi。z が実数 ⇔ z̄ = z、z が純虚数 ⇔ z̄ = −z かつ z ≠ 0。",
      steps: [
        {
          text: "z = a + bi と共役 z̄ = a − bi の積を計算すると虚部が消え、絶対値の 2 乗 |z|² = a² + b² に一致する。",
          math: tex`z\bar{z} = (a + bi)(a - bi) = a^2 + b^2 = |z|^2`
        },
        {
          text: "四則演算と共役は交換可能であり、和・差・積・商の共役はそれぞれの共役の和・差・積・商になる。",
          math: tex`\overline{z \pm w} = \bar{z} \pm \bar{w},\qquad \overline{zw} = \bar{z}\bar{w},\qquad \overline{\left(\frac{z}{w}\right)} = \frac{\bar{z}}{\bar{w}}\;(w\neq 0)`
        },
        {
          text: "|zw|² = (zw)(z̄w̄) = (zz̄)(ww̄) = |z|²|w|² より、積・商の絶対値は絶対値の積・商になる。",
          math: tex`|zw| = |z||w|,\qquad \left|\frac{z}{w}\right| = \frac{|z|}{|w|}\;(w \neq 0)`
        }
      ],
      example: {
        question: "z = 3 − 4i、w = 1 + 2i に対し、|z|、z z̄、|zw| を求めよ。",
        math: tex`\begin{aligned} |z| &= \sqrt{3^2 + (-4)^2} = 5,\qquad z\bar{z} = |z|^2 = 25 \\ |w| &= \sqrt{1^2 + 2^2} = \sqrt{5} \implies |zw| = |z||w| = 5\sqrt{5} \end{aligned}`,
        answer: "|z| = 5、z z̄ = 25、|zw| = 5√5"
      },
      keywords: "複素数平面 共役複素数 絶対値 実軸 虚軸 z bar"
    },
    {
      id: "math-complex-polar-division",
      subject: "math",
      level: "high",
      course: "math-c",
      unit: "複素数平面",
      title: "複素数の極形式と積・商の図形的意味",
      formula: tex`z = r(\cos\theta + i\sin\theta),\qquad z_1 z_2 = r_1 r_2\{\cos(\theta_1+\theta_2) + i\sin(\theta_1+\theta_2)\},\qquad \frac{z_1}{z_2} = \frac{r_1}{r_2}\{\cos(\theta_1-\theta_2) + i\sin(\theta_1-\theta_2)\}`,
      summary: "複素数を原点からの距離 r と偏角 θ で表す極形式。複素数の積は「絶対値の積・偏角の和（拡大と回転）」、商は「絶対値の商・偏角の差」を意味する。",
      conditions: "r = |z| > 0。偏角 θ = arg z は 2π の整数倍の任意性をもつ（主値は通常 0 ≤ θ < 2π または −π < θ ≤ π）。商では z₂ ≠ 0。",
      steps: [
        {
          text: "z = a + bi (z ≠ 0) に対し r = |z| = √(a² + b²) をくくり出し、cos θ = a/r, sin θ = b/r となる θ を定める。",
          math: tex`z = r(\cos\theta + i\sin\theta)`
        },
        {
          text: "2 つの極形式の積を展開して三角関数の加法定理を適用すると、偏角が和 θ₁ + θ₂ になる。",
          math: tex`(\cos\theta_1 + i\sin\theta_1)(\cos\theta_2 + i\sin\theta_2) = \cos(\theta_1+\theta_2) + i\sin(\theta_1+\theta_2)`
        },
        {
          text: "商 z₁/z₂ では分母分子に cos θ₂ − i sin θ₂ を掛けることで、絶対値は r₁/r₂、偏角は θ₁ − θ₂ になる。",
          math: tex`\arg(z_1 z_2) = \arg z_1 + \arg z_2,\qquad \arg\!\left(\frac{z_1}{z_2}\right) = \arg z_1 - \arg z_2`
        }
      ],
      example: {
        question: "z₁ = 2(cos(π/3) + i sin(π/3))、z₂ = √2(cos(π/12) + i sin(π/12)) の積 z₁z₂ と商 z₁/z₂ を極形式で表し、z₁/z₂ を a + bi の形にせよ。",
        math: tex`\begin{aligned} z_1 z_2 &= 2\sqrt{2}\left(\cos\frac{5\pi}{12} + i\sin\frac{5\pi}{12}\right) \\ \frac{z_1}{z_2} &= \frac{2}{\sqrt{2}}\left(\cos\frac{\pi}{4} + i\sin\frac{\pi}{4}\right) = \sqrt{2}\left(\frac{1}{\sqrt{2}} + \frac{1}{\sqrt{2}}i\right) = 1 + i \end{aligned}`,
        answer: "z₁z₂ = 2√2(cos(5π/12) + i sin(5π/12))、z₁/z₂ = √2(cos(π/4) + i sin(π/4)) = 1 + i"
      },
      keywords: "極形式 偏角 arg 複素数の積と商 回転と拡大 複素数平面"
    },
    {
      id: "math-complex-transform-angle",
      subject: "math",
      level: "high",
      course: "math-c",
      unit: "複素数平面",
      title: "複素数平面上の回転と 2 直線のなす角",
      formula: tex`w - \alpha = (\cos\theta + i\sin\theta)(z - \alpha),\qquad \angle\mathrm{BAC} = \arg\!\left(\frac{\gamma - \alpha}{\beta - \alpha}\right)`,
      summary: "点 α を中心とする角 θ の回転移動を複素数の積で表し、3 点 A(α), B(β), C(γ) がつくる角や直線の平行・垂直を商の偏角から判定する。",
      conditions: "半直線 AB から AC への回転角が arg{(γ − α)/(β − α)}。3 点が同一直線上 ⇔ (γ − α)/(β − α) が実数、AB ⊥ AC ⇔ 純虚数。 3点は互いに異なるとする。有向角は 2π を法として考え、通常の角 ∠BAC はこの商の主偏角（−π より大きく π 以下）の絶対値である。",
      steps: [
        {
          text: "回転の中心 α を原点に移すため z − α を考え、これに cos θ + i sin θ を掛けて反時計回りに角 θ だけ回転する。",
          math: tex`z - \alpha \longmapsto (\cos\theta + i\sin\theta)(z - \alpha)`
        },
        {
          text: "中心を元の位置 α に戻すと、回転後の点 w を与える式 w = α + (cos θ + i sin θ)(z − α) を得る。",
          math: tex`w - \alpha = (\cos\theta + i\sin\theta)(z - \alpha)`
        },
        {
          text: "商 (γ − α)/(β − α) の絶対値は長さの比 AC/AB、偏角は有向角 ∠BAC を表すため、三角形の形状判定に直結する。",
          math: tex`\frac{\gamma - \alpha}{\beta - \alpha} = \frac{\mathrm{AC}}{\mathrm{AB}}(\cos\theta + i\sin\theta)`
        }
      ],
      example: {
        question: "点 z = 3 + i を、点 α = 1 + 2i を中心に反時計回りに π/2 回転した点 w を求めよ。",
        math: tex`\begin{aligned} w - (1 + 2i) &= \left(\cos\frac{\pi}{2} + i\sin\frac{\pi}{2}\right)\{(3 + i) - (1 + 2i)\} \\ &= i(2 - i) = 1 + 2i \\ w &= (1 + 2i) + (1 + 2i) = 2 + 4i \end{aligned}`,
        answer: "w = 2 + 4i"
      },
      keywords: "回転移動 なす角 共線条件 垂直条件 複素数平面 偏角"
    },
    {
      id: "math-de-moivre",
      subject: "math",
      level: "high",
      course: "math-c",
      unit: "複素数平面",
      title: "ド・モアブルの定理",
      formula: tex`(\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta\quad (n \in \mathbb{Z})`,
      summary: "単位円上の複素数 cos θ + i sin θ の整数乗は、偏角を n 倍するだけで計算できる定理。複素数の累乗や三角関数の倍角公式の導出に用いる。",
      conditions: "n はすべての整数（正・0・負の整数）で成立。絶対値 r をもつ場合は {r(cos θ + i sin θ)}ⁿ = rⁿ(cos nθ + i sin nθ)。",
      steps: [
        {
          text: "n ≥ 1 については数学的帰納法と複素数の積の偏角公式から (cos θ + i sin θ)ⁿ = cos nθ + i sin nθ が成り立つ。",
          math: tex`(\cos k\theta + i\sin k\theta)(\cos\theta + i\sin\theta) = \cos(k+1)\theta + i\sin(k+1)\theta`
        },
        {
          text: "n = 0 のときは両辺 1 で成立。n = −m (m > 0) のときは逆数をとって cos(−mθ) + i sin(−mθ) となる。",
          math: tex`(\cos\theta + i\sin\theta)^{-m} = \frac{1}{\cos m\theta + i\sin m\theta} = \cos(-m\theta) + i\sin(-m\theta)`
        },
        {
          text: "一般の複素数 zⁿ の計算では、まず z を極形式 r(cos θ + i sin θ) に直してから定理を適用する。",
          math: tex`z^n = r^n(\cos n\theta + i\sin n\theta)`
        }
      ],
      example: {
        question: "ド・モアブルの定理を用いて (1 + √3 i)⁶ を計算せよ。",
        math: tex`\begin{aligned} 1 + \sqrt{3}\,i &= 2\left(\cos\frac{\pi}{3} + i\sin\frac{\pi}{3}\right) \\ (1 + \sqrt{3}\,i)^6 &= 2^6\left(\cos\left(6\cdot\frac{\pi}{3}\right) + i\sin\left(6\cdot\frac{\pi}{3}\right)\right) \\ &= 64(\cos 2\pi + i\sin 2\pi) = 64 \end{aligned}`,
        answer: "64"
      },
      keywords: "ド・モアブルの定理 累乗 複素数のn乗 極形式 複素数平面"
    },
    {
      id: "math-complex-nth-roots",
      subject: "math",
      level: "high",
      course: "math-c",
      unit: "複素数平面",
      title: "1 の n 乗根と zⁿ = α の解",
      formula: tex`z^n = r(\cos\theta + i\sin\theta) \implies z_k = \sqrt[n]{r}\left(\cos\frac{\theta + 2k\pi}{n} + i\sin\frac{\theta + 2k\pi}{n}\right)\;(k = 0, 1, \dots, n-1)`,
      summary: "複素数方程式 zⁿ = α (α ≠ 0) の n 個の解を極形式とド・モアブルの定理から求める公式。解は原点中心の円に内接する正 n 角形の頂点をなす。",
      conditions: "n は自然数、r = |α| > 0。k = 0, 1, …, n − 1 の n 個の値がすべて異なる解を与える。",
      steps: [
        {
          text: "z = ρ(cos φ + i sin φ) (ρ > 0) とおき、ド・モアブルの定理で zⁿ = ρⁿ(cos nφ + i sin nφ) と表す。",
          math: tex`\rho^n(\cos n\varphi + i\sin n\varphi) = r(\cos\theta + i\sin\theta)`
        },
        {
          text: "両辺の絶対値と偏角を比較すると、ρ = ⁿ√r、nφ = θ + 2kπ（k は整数）となる。",
          math: tex`\rho = \sqrt[n]{r},\qquad \varphi = \frac{\theta + 2k\pi}{n}`
        },
        {
          text: "0 ≤ φ < 2π に収まる異なる偏角を与える k = 0, 1, …, n − 1 を代入すると、円周を n 等分する n 個の解が得られる。",
          math: tex`z_k = \sqrt[n]{r}\left(\cos\frac{\theta + 2k\pi}{n} + i\sin\frac{\theta + 2k\pi}{n}\right)`
        }
      ],
      example: {
        question: "方程式 z³ = −8 の解をすべて求めよ。",
        math: tex`\begin{aligned} -8 &= 8(\cos\pi + i\sin\pi),\qquad \sqrt[3]{8} = 2 \\ z_k &= 2\left(\cos\frac{\pi + 2k\pi}{3} + i\sin\frac{\pi + 2k\pi}{3}\right)\quad (k = 0, 1, 2) \\ z_0 &= 1 + \sqrt{3}\,i,\quad z_1 = -2,\quad z_2 = 1 - \sqrt{3}\,i \end{aligned}`,
        answer: "z = −2, 1 + √3 i, 1 − √3 i"
      },
      keywords: "1のn乗根 n乗根 複素数方程式 正n角形 ド・モアブル"
    },
    {
      id: "math-complex-distance-locus",
      subject: "math",
      level: "high",
      course: "math-c",
      unit: "複素数平面",
      title: "複素数平面上の円・垂直二等分線（距離の軌跡）",
      formula: tex`|z - \alpha| = r\;\text{（円）},\quad |z - \alpha| = |z - \beta|\;\text{（垂直二等分線）},\quad |z - \alpha| = k|z - \beta|\;(k\neq 1\text{：アポロニウスの円})`,
      summary: "2 点 z, α 間の距離 |z − α| を用いて、円・垂直二等分線・アポロニウスの円を簡潔に表す方程式。",
      conditions: "r > 0、α ≠ β、k > 0。両辺を 2 乗して |w|² = w w̄ を用いると、z の式から中心と半径を代数的に計算できる。",
      steps: [
        {
          text: "|z − α| = r は定点 α からの距離が r の点の集まりなので、中心 α、半径 r の円を表す。",
          math: tex`|z - \alpha| = r \iff (z - \alpha)(\bar{z} - \bar{\alpha}) = r^2`
        },
        {
          text: "|z − α| = |z − β| は 2 点 α, β から等距離にある点の軌跡なので、線分 αβ の垂直二等分線を表す。",
          math: tex`|z - \alpha| = |z - \beta|`
        },
        {
          text: "|z − α| = k|z − β| (k > 0, k ≠ 1) は両辺 2 乗して |z − γ| = R の形に平方完成すると、線分 αβ を k : 1 に内分・外分する 2 点を直径の両端とする円になる。",
          math: tex`z\bar{z} - \bar{\gamma}z - \gamma\bar{z} + |\gamma|^2 = R^2 \iff |z - \gamma| = R`
        }
      ],
      example: {
        question: "方程式 |z − 1| = 2|z − 4| を満たす点 z が複素数平面上に描く図形を求めよ。",
        math: tex`\begin{aligned} |z - 1|^2 &= 4|z - 4|^2 \\ (z - 1)(\bar{z} - 1) &= 4(z - 4)(\bar{z} - 4) \\ 3z\bar{z} - 15z - 15\bar{z} + 63 &= 0 \implies z\bar{z} - 5z - 5\bar{z} + 21 = 0 \\ (z - 5)(\bar{z} - 5) &= 25 - 21 = 4 \implies |z - 5| = 2 \end{aligned}`,
        answer: "点 5 を中心とする半径 2 の円"
      },
      keywords: "複素数平面の軌跡 円 垂直二等分線 アポロニウスの円 距離"
    },

    // =========================================================================
    // 数学C：平面上の曲線（8件）
    // =========================================================================
    {
      id: "math-parabola-focus-directrix",
      subject: "math",
      level: "high",
      course: "math-c",
      unit: "平面上の曲線",
      title: "放物線の標準形・焦点と準線",
      formula: tex`y^2 = 4px\;\left(\text{焦点 } (p, 0),\; \text{準線 } x = -p\right),\qquad x^2 = 4py\;\left(\text{焦点 } (0, p),\; \text{準線 } y = -p\right)`,
      summary: "定点（焦点）と定直線（準線）からの距離が等しい点の軌跡としての放物線の標準形。焦点距離の読み替えが図形問題で強力な武器になる。",
      conditions: "p ≠ 0。y² = 4px は頂点 (0, 0)、軸は x 軸。p > 0 なら右向き、p < 0 なら左向きに開く。",
      steps: [
        {
          text: "焦点 F(p, 0) と準線 ℓ : x = −p からの距離が等しい点 P(x, y) の条件 PF = PH を立てる。",
          math: tex`\sqrt{(x - p)^2 + y^2} = |x + p|`
        },
        {
          text: "両辺を 2 乗して展開・整理すると標準形 y² = 4px が得られる。",
          math: tex`(x - p)^2 + y^2 = (x + p)^2 \implies y^2 = 4px`
        },
        {
          text: "x と y の役割を入れ替えると、焦点 (0, p)、準線 y = −p の標準形 x² = 4py になる。",
          math: tex`x^2 = 4py\quad \left(y = \frac{1}{4p}x^2\right)`
        }
      ],
      example: {
        question: "焦点が F(3, 0)、準線が直線 x = −3 である放物線の方程式と、その放物線上の点 P(3, 6) から焦点 F までの距離を求めよ。",
        math: tex`\begin{aligned} &p = 3\text{ より放物線の方程式は } y^2 = 4\cdot 3\,x = 12x \\ &\text{定義より } \mathrm{PF} = \text{準線までの距離} = 3 - (-3) = 6 \end{aligned}`,
        answer: "方程式 y² = 12x、距離 6"
      },
      keywords: "放物線 焦点 準線 y²=4px 二次曲線 平面上の曲線"
    },
    {
      id: "math-ellipse-focus-parametric",
      subject: "math",
      level: "high",
      course: "math-c",
      unit: "平面上の曲線",
      title: "楕円の標準形・焦点と媒介変数表示",
      formula: tex`\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1\;\left(a > b > 0,\; c = \sqrt{a^2 - b^2}\right),\qquad x = a\cos\theta,\; y = b\sin\theta`,
      summary: "2 定点（焦点）からの距離の和が一定（2a）である点の軌跡としての楕円。焦点の位置、長軸・短軸の長さ、三角関数による媒介変数表示を与える。",
      conditions: "a > b > 0 のとき焦点は x 軸上の (±√(a²−b²), 0)、長軸 2a、短軸 2b。b > a > 0 のときは y 軸上の (0, ±√(b²−a²)) で距離の和は 2b。",
      steps: [
        {
          text: "2 焦点 F(c, 0), F'(−c, 0) からの距離の和が 2a (a > c > 0) である条件 PF + PF' = 2a を立てる。",
          math: tex`\sqrt{(x - c)^2 + y^2} + \sqrt{(x + c)^2 + y^2} = 2a`
        },
        {
          text: "移項して 2 回平方し、b² = a² − c² とおいて整理すると標準形 x²/a² + y²/b² = 1 を得る。",
          math: tex`\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1\quad (b = \sqrt{a^2 - c^2})`
        },
        {
          text: "cos²θ + sin²θ = 1 と見比べることで、楕円上の点を x = a cos θ, y = b sin θ (0 ≤ θ < 2π) と媒介変数表示できる。",
          math: tex`x = a\cos\theta,\qquad y = b\sin\theta`
        }
      ],
      example: {
        question: "楕円 x²/25 + y²/9 = 1 の焦点の座標、長軸・短軸の長さ、および楕円上の点から 2 焦点までの距離の和を求めよ。",
        math: tex`\begin{aligned} &a = 5,\quad b = 3 \implies c = \sqrt{25 - 9} = 4 \\ &\text{焦点：}(\pm 4, 0),\quad \text{長軸：}2a = 10,\quad \text{短軸：}2b = 6,\quad \text{距離の和：}2a = 10 \end{aligned}`,
        answer: "焦点 (±4, 0)、長軸 10、短軸 6、2 焦点までの距離の和 10"
      },
      keywords: "楕円 焦点 長軸 短軸 媒介変数表示 二次曲線"
    },
    {
      id: "math-hyperbola-focus-asymptote",
      subject: "math",
      level: "high",
      course: "math-c",
      unit: "平面上の曲線",
      title: "双曲線の標準形・焦点と漸近線",
      formula: tex`\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1\quad \left(\text{焦点 } (\pm\sqrt{a^2+b^2}, 0),\; \text{漸近線 } y = \pm\frac{b}{a}x\right)`,
      summary: "2 焦点からの距離の差が一定（2a）である点の軌跡としての双曲線。楕円と異なり c = √(a² + b²) となり、2 本の漸近線をもつ。",
      conditions: "a > 0, b > 0。右辺が −1 の x²/a² − y²/b² = −1 では焦点は y 軸上の (0, ±√(a²+b²))、頂点 (0, ±b)、漸近線は同じく y = ±(b/a)x。",
      steps: [
        {
          text: "2 焦点 F(c, 0), F'(−c, 0) からの距離の差が 2a (0 < a < c) である条件 |PF − PF'| = 2a を立てる。",
          math: tex`\left|\sqrt{(x - c)^2 + y^2} - \sqrt{(x + c)^2 + y^2}\right| = 2a`
        },
        {
          text: "2 回平方して整理し、b² = c² − a² とおくと標準形 x²/a² − y²/b² = 1 が得られる。",
          math: tex`\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1\quad (c = \sqrt{a^2 + b^2})`
        },
        {
          text: "右辺の 1 を 0 に置き換えた x²/a² − y²/b² = 0 を因数分解すると、|x| → ∞ で曲線が近づく漸近線 y = ±(b/a)x を得る。",
          math: tex`\left(\frac{x}{a} - \frac{y}{b}\right)\left(\frac{x}{a} + \frac{y}{b}\right) = 0 \implies y = \pm\frac{b}{a}x`
        }
      ],
      example: {
        question: "双曲線 x²/9 − y²/16 = 1 の頂点・焦点・漸近線と、2 焦点からの距離の差を求めよ。",
        math: tex`\begin{aligned} &a = 3,\quad b = 4 \implies c = \sqrt{9 + 16} = 5 \\ &\text{頂点：}(\pm 3, 0),\quad \text{焦点：}(\pm 5, 0),\quad \text{漸近線：} y = \pm\frac{4}{3}x,\quad \text{距離の差：}2a = 6 \end{aligned}`,
        answer: "頂点 (±3, 0)、焦点 (±5, 0)、漸近線 y = ±(4/3)x、距離の差 6"
      },
      keywords: "双曲線 焦点 漸近線 頂点 距離の差 二次曲線"
    },
    {
      id: "math-conic-shift-and-line",
      subject: "math",
      level: "high",
      course: "math-c",
      unit: "平面上の曲線",
      title: "二次曲線の平行移動と直線との共有点",
      formula: tex`F(x - p,\, y - q) = 0,\qquad D = b^2 - 4ac\;\text{の符号で共有点の個数（2・1・0 個）を判定}`,
      summary: "二次曲線の平行移動（平方完成による標準形の特定）と、直線の方程式を連立して得られる 2 次方程式の判別式による共有点・接線条件の判定。",
      conditions: "双曲線と漸近線に平行な直線、または放物線と軸に平行な直線を連立すると 1 次方程式になり、共有点が 1 個でも接線ではない点に注意する。",
      steps: [
        {
          text: "一般形 Ax² + Cy² + Dx + Ey + F = 0 を x, y について平方完成し、中心・頂点 (p, q) と標準形を読み取る。",
          math: tex`F(x - p,\, y - q) = 0\text{（}x\text{ 軸方向に }p,\; y\text{ 軸方向に }q\text{ の平行移動）}`
        },
        {
          text: "二次曲線と直線 y = mx + k を連立して y を消去し、x の方程式 ax² + bx + c = 0 を作る。",
          math: tex`ax^2 + bx + c = 0`
        },
        {
          text: "a ≠ 0 ならば判別式 D = b² − 4ac により、D > 0 で 2 点交差、D = 0 で接する、D < 0 で共有点なしと判定する。",
          math: tex`D > 0\text{（2 点）},\quad D = 0\text{（接する）},\quad D < 0\text{（共有点なし）}`
        }
      ],
      example: {
        question: "楕円 x²/4 + y² = 1 と直線 y = x + k が接するときの定数 k の値を求めよ。",
        math: tex`\begin{aligned} &x^2 + 4(x + k)^2 = 4 \implies 5x^2 + 8kx + 4k^2 - 4 = 0 \\ &\frac{D}{4} = (4k)^2 - 5(4k^2 - 4) = -4k^2 + 20 = 0 \\ &k^2 = 5 \implies k = \pm\sqrt{5} \end{aligned}`,
        answer: "k = ±√5"
      },
      keywords: "二次曲線の平行移動 平方完成 共有点 判別式 接線条件"
    },
    {
      id: "math-parametric-cycloid",
      subject: "math",
      level: "high",
      course: "math-c",
      unit: "平面上の曲線",
      title: "媒介変数表示とサイクロイド",
      formula: tex`x = a(\theta - \sin\theta),\qquad y = a(1 - \cos\theta)\quad (a > 0)`,
      summary: "半径 a の円が x 軸上を滑らずに転がるとき、円周上の定点が描く軌跡（サイクロイド）の媒介変数表示。",
      conditions: "a > 0、θ は円の回転角（ラジアン）。1 アーチ（0 ≤ θ ≤ 2π）の幅は 2πa、最高点の高さは 2a、弧長は 8a、面積は 3πa²。",
      steps: [
        {
          text: "円が角 θ だけ回転して滑らずに転がると、接点の x 座標は弧の長さに等しく aθ となるので、円の中心は C(aθ, a)。",
          math: tex`\overrightarrow{\mathrm{OC}} = (a\theta,\; a)`
        },
        {
          text: "中心 C から定点 P へのベクトル CP⃗ は、真下 (0, −a) から時計回りに角 θ 回転した位置 (−a sin θ, −a cos θ) になる。",
          math: tex`\overrightarrow{\mathrm{CP}} = (-a\sin\theta,\; -a\cos\theta)`
        },
        {
          text: "OP⃗ = OC⃗ + CP⃗ を足し合わせてサイクロイドの媒介変数表示を得る。",
          math: tex`x = a(\theta - \sin\theta),\qquad y = a(1 - \cos\theta)`
        }
      ],
      example: {
        question: "半径 a = 2 の円が描くサイクロイド x = 2(θ − sin θ)、y = 2(1 − cos θ) について、θ = π における点の座標と最高点の高さを求めよ。",
        math: tex`\begin{aligned} \theta = \pi:\quad x &= 2(\pi - \sin\pi) = 2\pi,\qquad y = 2(1 - \cos\pi) = 2(1 + 1) = 4 \\ \text{また } &\cos\theta \ge -1\text{ より } y = 2(1 - \cos\theta) \le 4\text{（}\theta = \pi\text{ で最大）} \end{aligned}`,
        answer: "座標 (2π, 4)、最高点の高さ 4"
      },
      keywords: "サイクロイド 媒介変数表示 媒介変数 曲線 パラメータ表示"
    },
    {
      id: "math-polar-coordinate-conversion",
      subject: "math",
      level: "high",
      course: "math-c",
      unit: "平面上の曲線",
      title: "極座標と直交座標の変換",
      formula: tex`x = r\cos\theta,\quad y = r\sin\theta,\qquad r = \sqrt{x^2 + y^2},\quad \cos\theta = \frac{x}{r},\; \sin\theta = \frac{y}{r}`,
      summary: "極（原点）からの距離 r と始線からの偏角 θ で点の位置を表す極座標 (r, θ) と、直交座標 (x, y) を相互に変換する公式。",
      conditions: "通常 r ≥ 0。r = 0（極）のときは θ は任意。θ を求める際は象限による符号ミスを防ぐため、tan θ だけでなく cos θ, sin θ の両方の符号を確認する。",
      steps: [
        {
          text: "極座標 (r, θ) から直交座標 (x, y) へは、三角関数の定義 x = r cos θ, y = r sin θ をそのまま代入する。",
          math: tex`(x, y) = (r\cos\theta,\, r\sin\theta)`
        },
        {
          text: "直交座標 (x, y) から極座標 (r, θ) へは、まず原点からの距離 r = √(x² + y²) を計算する。",
          math: tex`r = \sqrt{x^2 + y^2}`
        },
        {
          text: "r > 0 のとき cos θ = x/r、sin θ = y/r を同時に満たす角 θ（0 ≤ θ < 2π など）を決定する。",
          math: tex`\cos\theta = \frac{x}{r},\qquad \sin\theta = \frac{y}{r}`
        }
      ],
      example: {
        question: "直交座標 (−√3, 1) を極座標 (r, θ)（r > 0、0 ≤ θ < 2π）で表せ。",
        math: tex`\begin{aligned} r &= \sqrt{(-\sqrt{3})^2 + 1^2} = \sqrt{4} = 2 \\ \cos\theta &= -\frac{\sqrt{3}}{2},\quad \sin\theta = \frac{1}{2} \implies \theta = \frac{5\pi}{6} \end{aligned}`,
        answer: "(2, 5π/6)"
      },
      keywords: "極座標 直交座標 変換 始線 極 偏角"
    },
    {
      id: "math-polar-equations-line-circle",
      subject: "math",
      level: "high",
      course: "math-c",
      unit: "平面上の曲線",
      title: "直線・円・二次曲線の極方程式",
      formula: tex`r\cos(\theta - \alpha) = p\;\text{（直線）},\quad r = 2a\cos\theta\;\text{（円）},\quad r = \frac{l}{1 + e\cos\theta}\;\text{（二次曲線）}`,
      summary: "直線・円・離心率 e をもつ二次曲線を極座標 (r, θ) の関係式（極方程式）で表し、直交座標の方程式と行き来する公式。",
      conditions: "直線の極方程式では極から直線への垂線の足が (p, α) (p > 0)。二次曲線の極方程式では離心率 e により 0 < e < 1 で楕円、e = 1 で放物線、e > 1 で双曲線を表す。",
      steps: [
        {
          text: "極 O を通る直線は θ = α、垂線の足が H(p, α) の直線は直角三角形 OHP より r cos(θ − α) = p となる。",
          math: tex`r\cos(\theta - \alpha) = p`
        },
        {
          text: "原点中心・半径 a の円は r = a。極 O を通り中心 (a, 0)・半径 a の円は直径の円周角が 90° より r = 2a cos θ となる。",
          math: tex`r = 2a\cos\theta \iff r^2 = 2a r\cos\theta \iff (x - a)^2 + y^2 = a^2`
        },
        {
          text: "極方程式と直交座標を変換するには、両辺に r を掛ける・加法定理で展開するなどで r², r cos θ, r sin θ を作り x, y に戻す。",
          math: tex`r^2 = x^2 + y^2,\quad r\cos\theta = x,\quad r\sin\theta = y`
        }
      ],
      example: {
        question: "極方程式 r = 6 cos θ が表す図形を直交座標の方程式で表し、その中心と半径を求めよ。",
        math: tex`\begin{aligned} &r^2 = 6r\cos\theta \\ &x^2 + y^2 = 6x \implies (x - 3)^2 + y^2 = 9 \end{aligned}`,
        answer: "(x − 3)² + y² = 9（中心 (3, 0)、半径 3 の円）"
      },
      keywords: "極方程式 円の極方程式 直線の極方程式 離心率 二次曲線"
    },
    {
      id: "math-conic-tangent-at-point",
      subject: "math",
      level: "high",
      course: "math-c",
      unit: "平面上の曲線",
      title: "二次曲線上の点 (x₁, y₁) における接線の方程式",
      formula: tex`y_1 y = 2p(x + x_1),\qquad \frac{x_1 x}{a^2} + \frac{y_1 y}{b^2} = 1,\qquad \frac{x_1 x}{a^2} - \frac{y_1 y}{b^2} = 1`,
      summary: "放物線・楕円・双曲線上の点 (x₁, y₁) における接線の方程式。元の式の x² → x₁x、y² → y₁y、2x → x + x₁ と置き換える統一規則で覚えられる。",
      conditions: "点 (x₁, y₁) が二次曲線上の点であること。曲線外の点から引いた接線を求めるときは、接点を (x₁, y₁) とおいて接線の式に通る点の座標を代入する。",
      steps: [
        {
          text: "楕円 x²/a² + y²/b² = 1 の両辺を x で陰関数微分し、接点 (x₁, y₁) (y₁ ≠ 0) での傾き −(b²x₁)/(a²y₁) を得る。",
          math: tex`\frac{2x}{a^2} + \frac{2y}{b^2}y' = 0 \implies y' = -\frac{b^2 x_1}{a^2 y_1}`
        },
        {
          text: "点 (x₁, y₁) を通る直線の式に代入して整理し、点 (x₁, y₁) が楕円上にある条件 x₁²/a² + y₁²/b² = 1 を用いる。",
          math: tex`y - y_1 = -\frac{b^2 x_1}{a^2 y_1}(x - x_1) \implies \frac{x_1 x}{a^2} + \frac{y_1 y}{b^2} = \frac{x_1^2}{a^2} + \frac{y_1^2}{b^2} = 1`
        },
        {
          text: "y₁ = 0 の点 (±a, 0) でも x = ±a となり成立する。放物線・双曲線も同様に x² → x₁x, y² → y₁y, 2x → x + x₁ の置換で得られる。",
          math: tex`x^2 \to x_1 x,\quad y^2 \to y_1 y,\quad 2x \to x + x_1,\quad 2y \to y + y_1`
        }
      ],
      example: {
        question: "楕円 x²/16 + y²/9 = 1 上の点 (2, 3√3/2) における接線の方程式を求めよ。",
        math: tex`\begin{aligned} \frac{2x}{16} + \frac{(3\sqrt{3}/2)y}{9} &= 1 \\ \frac{x}{8} + \frac{\sqrt{3}}{6}y &= 1 \implies 3x + 4\sqrt{3}\,y = 24 \end{aligned}`,
        answer: "3x + 4√3 y = 24"
      },
      keywords: "二次曲線の接線 楕円の接線 双曲線の接線 放物線の接線 x1x y1y"
    },

    // =========================================================================
    // 数学C：数学的な表現の工夫（4件）
    // =========================================================================
    {
      id: "math-charts-purpose-comparison",
      subject: "math",
      level: "high",
      course: "math-c",
      unit: "数学的な表現の工夫",
      title: "目的に応じたグラフ・図表の選択と誤読の防止",
      formula: tex`\text{構成比：円・帯グラフ},\quad \text{推移：折れ線},\quad \text{分布：ヒストグラム・箱ひげ図},\quad \text{関係：散布図}`,
      summary: "データの種類と伝えたい目的に合わせて最適なグラフを選び、縦軸の省略や面積比の誇張による視覚的な誤読を防ぐ考え方。",
      conditions: "棒グラフで大きさの比を表すときは原則として縦軸を 0 から始める。立体グラフや絵グラフでは長さ比 k に対して面積比 k²・体積比 k³ となる誇張に注意する。",
      steps: [
        {
          text: "比較したい情報（量の大小・割合・時系列推移・分布の形・2 変量の相関）を明確にし、対応するグラフを選ぶ。",
          math: tex`\text{大小：棒},\quad \text{割合：帯・円},\quad \text{推移：折れ線},\quad \text{相関：散布図}`
        },
        {
          text: "軸の目盛り開始値（0 基準か波線省略か）、単位、階級幅の均一性、標本数 n の明記を確認する。",
          math: tex`\text{見た目の長さ比} = \frac{y_2 - y_{\text{基準}}}{y_1 - y_{\text{基準}}}\quad \text{vs}\quad \text{実際の比} = \frac{y_2}{y_1}`
        },
        {
          text: "必要に応じて相対度数や対数軸・100% 積み上げ帯グラフに切り替え、誤解のない視覚表現に改善する。",
          math: tex`\text{構成比の比較には実数ではなく相対度数（割合）を用いる}`
        }
      ],
      example: {
        question: "棒グラフで縦軸を 0 ではなく 90 から始めたところ、A（95 点）と B（100 点）の棒の高さの比が 1 : 2 に見えた。実際の得点どうしの比を求めよ。",
        math: tex`\begin{aligned} \text{見た目の高さ比：} &(95 - 90) : (100 - 90) = 5 : 10 = 1 : 2 \\ \text{実際の値の比：} &95 : 100 = 19 : 20 \approx 1 : 1.05 \end{aligned}`,
        answer: "19 : 20（約 1 : 1.05）。縦軸を90から始めた棒の高さは 1 : 2 になり、得点の比と異なる。"
      },
      keywords: "統計グラフ グラフの選択 誤読 軸の省略 可視化 数学的な表現の工夫"
    },
    {
      id: "math-euler-trail-degrees",
      subject: "math",
      level: "high",
      course: "math-c",
      unit: "数学的な表現の工夫",
      title: "グラフの次数と一筆書き（オイラー路・握手補題）",
      formula: tex`\sum_{v \in V} \deg(v) = 2|E|,\qquad \text{一筆書き可能} \iff \text{連結かつ奇頂点が } 0\text{ 個または } 2\text{ 個}`,
      summary: "点（頂点）と線（辺）からなる離散グラフで、すべての頂点の次数の和が辺の本数の 2 倍になる性質（握手補題）と一筆書きの必要十分条件。",
      conditions: "次数 deg(v) は頂点 v に接続する辺の本数。奇頂点が 0 個なら任意の頂点から出発して戻れる（オイラー回路）、2 個なら一方の奇頂点から他方の奇頂点へ一筆書きできる。",
      steps: [
        {
          text: "1 本の辺は両端の 2 頂点の次数をそれぞれ 1 ずつ増やすため、全頂点の次数の和は辺の本数 |E| の 2 倍になる。",
          math: tex`\sum_{v \in V} \deg(v) = 2|E|`
        },
        {
          text: "上式の右辺は偶数なので、次数が奇数の頂点（奇頂点）の個数は必ず偶数（0, 2, 4, …）になる。",
          math: tex`\text{奇頂点の個数は常に偶数}`
        },
        {
          text: "一筆書きでは途中の通過点で入る辺と出る辺が対になる（次数が偶数）ため、連結グラフが一筆書きできるのは奇頂点が 0 個または 2 個のときに限られる。",
          math: tex`\text{奇頂点 } 0\text{ 個：閉じた一筆書き},\qquad \text{奇頂点 } 2\text{ 個：2 奇頂点を始点・終点}`
        }
      ],
      example: {
        question: "5 つの頂点の次数が 2, 3, 3, 2, 2 である連結グラフについて、辺の本数を求め、一筆書きできるか判定せよ。",
        math: tex`\begin{aligned} &2|E| = 2 + 3 + 3 + 2 + 2 = 12 \implies |E| = 6 \\ &\text{奇頂点（次数 3）は 2 個なので一筆書き可能} \end{aligned}`,
        answer: "辺は 6 本。奇頂点が 2 個の連結グラフなので一筆書きできる（次数 3 の 2 頂点を始点・終点にする）"
      },
      keywords: "離散グラフ 次数 一筆書き オイラー路 握手補題 奇頂点 グラフ理論"
    },
    {
      id: "math-matrix-table-model",
      subject: "math",
      level: "high",
      course: "math-c",
      unit: "数学的な表現の工夫",
      title: "行列の積による表データの集計と変換",
      formula: tex`(AB)_{ij} = \sum_{k=1}^{m} a_{ik} b_{kj}\quad \left(A: l\times m,\; B: m\times n\right)`,
      summary: "表に整理した数値データを行列で表し、左行列の「行」と右行列の「列」の内積をとる行列の積によって売上・原価や状態変換を一括計算する。",
      conditions: "左の行列 A の列数と右の行列 B の行数が一致するときに積 AB が定義される。一般に行列の積は非可換（AB ≠ BA）。",
      steps: [
        {
          text: "行と列が何を表すか（例：店舗×商品、商品×金額）を揃えて表を行列 A, B として書き出す。",
          math: tex`A = (a_{ik})\;(l\times m),\qquad B = (b_{kj})\;(m\times n)`
        },
        {
          text: "積 AB の第 (i, j) 成分は、A の第 i 行と B の第 j 列の対応する要素を掛けて足し合わせて求める。",
          math: tex`(AB)_{ij} = a_{i1}b_{1j} + a_{i2}b_{2j} + \cdots + a_{im}b_{mj}`
        },
        {
          text: "結果の行列 AB は l × n 行列となり、すべての組 (i, j) の集計値が一度に得られる。",
          math: tex`(l\times m)\times(m\times n) \longrightarrow (l\times n)`
        }
      ],
      example: {
        question: "店舗 A, B の商品 X, Y の販売数行列 S = [[10, 5], [8, 12]] と、商品 X, Y の単価・原価の行列 P = [[200, 120], [300, 180]] の積 SP を計算し、店舗 A の売上と原価を求めよ。",
        math: tex`\begin{aligned} SP &= \begin{pmatrix} 10 & 5 \\ 8 & 12 \end{pmatrix} \begin{pmatrix} 200 & 120 \\ 300 & 180 \end{pmatrix} \\ &= \begin{pmatrix} 10\cdot 200 + 5\cdot 300 & 10\cdot 120 + 5\cdot 180 \\ 8\cdot 200 + 12\cdot 300 & 8\cdot 120 + 12\cdot 180 \end{pmatrix} = \begin{pmatrix} 3500 & 2100 \\ 5200 & 3120 \end{pmatrix} \end{aligned}`,
        answer: "SP = [[3500, 2100], [5200, 3120]]。店舗 A の売上は 3,500 円、原価は 2,100 円"
      },
      keywords: "行列 行列の積 表データ 集計 線形変換 数学的な表現の工夫"
    },
    {
      id: "math-adjacency-walks",
      subject: "math",
      level: "high",
      course: "math-c",
      unit: "数学的な表現の工夫",
      title: "隣接行列のべき乗 Aⁿ と長さ n の経路の数",
      formula: tex`(A^n)_{ij} = \text{頂点 } i \text{ から頂点 } j \text{ への長さ } n \text{ の経路（歩道）の総数}`,
      summary: "グラフの頂点どうしのつながりを 0 と 1 で表す隣接行列 A に対し、n 乗行列 Aⁿ の (i, j) 成分がちょうど n 本の辺をたどる経路の個数を表す定理。",
      conditions: "隣接行列 A の (i, j) 成分は頂点 i から j へ直接向かう辺の本数（単純グラフなら 0 または 1）。同じ頂点・辺を繰り返し通る経路も含めて数える。",
      steps: [
        {
          text: "頂点 i から j へ辺が結ばれていれば 1、なければ 0 を入れた隣接行列 A を作る（無向グラフなら対称行列）。",
          math: tex`A_{ij} = \begin{cases} 1 & (i \to j\text{ の辺あり}) \\ 0 & (\text{辺なし}) \end{cases}`
        },
        {
          text: "A² の (i, j) 成分 Σₖ AᵢₖAₖⱼ は、中継点 k を 1 つ経由する長さ 2 の経路 i → k → j の総数に一致する。",
          math: tex`(A^2)_{ij} = \sum_{k} A_{ik} A_{kj}`
        },
        {
          text: "数学的帰納法により、一般に Aⁿ = Aⁿ⁻¹A の (i, j) 成分は長さ n の経路の総数を与える。",
          math: tex`(A^n)_{ij} = \sum_{k} (A^{n-1})_{ik} A_{kj}`
        }
      ],
      example: {
        question: "3 頂点 1, 2, 3 が三角形（辺 1−2, 2−3, 3−1）をなす無向グラフの隣接行列 A に対し、A² と A³ を求め、頂点 1 から 1 へちょうど 3 歩で戻る経路の数を求めよ。",
        math: tex`\begin{aligned} A &= \begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix},\qquad A^2 = \begin{pmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{pmatrix} \\ A^3 &= A^2 A = \begin{pmatrix} 2 & 3 & 3 \\ 3 & 2 & 3 \\ 3 & 3 & 2 \end{pmatrix} \implies (A^3)_{11} = 2 \end{aligned}`,
        answer: "2 通り（1→2→3→1 と 1→3→2→1）"
      },
      keywords: "隣接行列 経路の数 歩道 行列の累乗 グラフ理論 ネットワーク"
    }
  );
}

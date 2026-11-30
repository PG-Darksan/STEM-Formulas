"use strict";
{
  const tex = String.raw;
  (globalThis.FormulaData ??= []).push(
    // ==================== 数列（9件） ====================
    {
      id: "math-arithmetic-series",
      subject: "math",
      level: "high",
      course: "math-b",
      unit: "数列",
      title: "等差数列の一般項と和",
      formula: tex`a_n = a + (n-1)d,\quad S_n = \frac{n}{2}(a + l) = \frac{n}{2}\{2a + (n-1)d\}`,
      summary: "隣り合う項の差が一定の等差数列について、第 n 項と初項から第 n 項までの和を求める公式。",
      conditions: "a は初項、d は公差、n は自然数、l = a_n は末項（第 n 項）を表す。",
      steps: [
        {
          text: "初項 a から公差 d を (n−1) 回足して第 n 項（一般項）を得る。",
          math: tex`a_n = a + \underbrace{d + d + \cdots + d}_{n-1\text{個}} = a + (n-1)d`
        },
        {
          text: "和 Sₙ を正順と逆順に並べて辺々を加えると、すべての組の和が a + l で等しくなる。",
          math: tex`\begin{aligned} S_n &= a + (a+d) + \cdots + (l-d) + l \\ S_n &= l + (l-d) + \cdots + (a+d) + a \\ 2S_n &= n(a + l) \end{aligned}`
        },
        {
          text: "両辺を 2 で割り、l = a + (n−1)d を代入して 2 通りの和の公式を得る。",
          math: tex`S_n = \frac{n}{2}(a + l) = \frac{n}{2}\{2a + (n-1)d\}`
        }
      ],
      example: {
        question: "初項 3、公差 4 の等差数列について、第 10 項と初項から第 10 項までの和を求めよ。",
        math: tex`\begin{aligned} a_{10} &= 3 + (10 - 1)\cdot 4 = 3 + 36 = 39 \\ S_{10} &= \frac{10}{2}(3 + 39) = 5 \times 42 = 210 \end{aligned}`,
        answer: "第 10 項は 39、初項から第 10 項までの和は 210"
      },
      keywords: "等差数列 一般項 和 初項 公差 末項 ガウス 数列"
    },
    {
      id: "math-geometric-series",
      subject: "math",
      level: "high",
      course: "math-b",
      unit: "数列",
      title: "等比数列の一般項と和",
      formula: tex`a_n = a r^{n-1},\quad S_n = \begin{cases} \dfrac{a(1 - r^n)}{1 - r} = \dfrac{a(r^n - 1)}{r - 1} & (r \neq 1) \\[8pt] na & (r = 1) \end{cases}`,
      summary: "隣り合う項の比が一定の等比数列について、一般項と初項から第 n 項までの和を求める公式。r = 1 の場合分けに注意する。",
      conditions: "a は初項、r は公比、n は自然数。r = 1 のときは分母が 0 になるため Sₙ = na と別に扱う。",
      steps: [
        {
          text: "初項 a に公比 r を (n−1) 回掛けて一般項を得る。",
          math: tex`a_n = a \cdot r^{n-1}`
        },
        {
          text: "和 Sₙ の両辺に公比 r を掛けて辺々を引くと、途中の項がすべて消える。",
          math: tex`\begin{aligned} S_n &= a + ar + ar^2 + \cdots + ar^{n-1} \\ rS_n &= \phantom{a + {}} ar + ar^2 + \cdots + ar^{n-1} + ar^n \\ (1 - r)S_n &= a(1 - r^n) \end{aligned}`
        },
        {
          text: "r ≠ 1 なら両辺を 1 − r で割り、r = 1 なら同じ項 a を n 個足して na とする。",
          math: tex`S_n = \frac{a(1 - r^n)}{1 - r}\;(r \neq 1),\qquad S_n = na\;(r = 1)`
        }
      ],
      example: {
        question: "初項 2、公比 3 の等比数列について、第 5 項と初項から第 5 項までの和を求めよ。",
        math: tex`\begin{aligned} a_5 &= 2 \cdot 3^{5-1} = 2 \cdot 81 = 162 \\ S_5 &= \frac{2(3^5 - 1)}{3 - 1} = \frac{2(243 - 1)}{2} = 242 \end{aligned}`,
        answer: "第 5 項は 162、初項から第 5 項までの和は 242"
      },
      keywords: "等比数列 一般項 和 初項 公比 場合分け 数列"
    },
    {
      id: "math-sigma-linearity",
      subject: "math",
      level: "high",
      course: "math-b",
      unit: "数列",
      title: "Σ記号の性質（線形性と定数の和）",
      formula: tex`\sum_{k=1}^{n}(p a_k + q b_k) = p\sum_{k=1}^{n}a_k + q\sum_{k=1}^{n}b_k,\quad \sum_{k=1}^{n} c = nc`,
      summary: "和の記号 Σ は和・差と定数倍に分解でき、定数 c を n 回足した和は nc になる。",
      conditions: "p, q, c は添字 k に無関係な定数、n は自然数。積や商にはそのまま分けられない点に注意する。",
      steps: [
        {
          text: "Σ の定義に従って k = 1 から n まで展開し、aₖ の項と bₖ の項をそれぞれ集める。",
          math: tex`\sum_{k=1}^{n}(p a_k + q b_k) = (p a_1 + q b_1) + \cdots + (p a_n + q b_n) = p(a_1 + \cdots + a_n) + q(b_1 + \cdots + b_n)`
        },
        {
          text: "それぞれを再び Σ で表すと線形性が得られる。",
          math: tex`\sum_{k=1}^{n}(p a_k + q b_k) = p\sum_{k=1}^{n}a_k + q\sum_{k=1}^{n}b_k`
        },
        {
          text: "一般項が定数 c のときは c を n 個加えることになるため nc となる。",
          math: tex`\sum_{k=1}^{n} c = \underbrace{c + c + \cdots + c}_{n\text{個}} = nc`
        }
      ],
      example: {
        question: "Σ(k=1〜10) (4k − 3) の値を求めよ。",
        math: tex`\begin{aligned} \sum_{k=1}^{10}(4k - 3) &= 4\sum_{k=1}^{10} k - \sum_{k=1}^{10} 3 \\ &= 4 \cdot \frac{10 \cdot 11}{2} - 3 \cdot 10 = 220 - 30 = 190 \end{aligned}`,
        answer: "190"
      },
      keywords: "シグマ Σ 線形性 定数の和 数列の和 和の記号"
    },
    {
      id: "math-square-sum",
      subject: "math",
      level: "high",
      course: "math-b",
      unit: "数列",
      title: "自然数の累乗の和（1乗・2乗・3乗）",
      formula: tex`\sum_{k=1}^{n}k = \frac{1}{2}n(n+1),\quad \sum_{k=1}^{n}k^2 = \frac{1}{6}n(n+1)(2n+1),\quad \sum_{k=1}^{n}k^3 = \left\{\frac{1}{2}n(n+1)\right\}^2`,
      summary: "1 から n までの自然数の 1 乗和・2 乗和・3 乗和の基本公式。多項式型の数列の和を計算する土台となる。",
      conditions: "n は自然数。2 乗和や 3 乗和の公式を適用するときは添字の上限（n か n−1 か）を確認する。",
      steps: [
        {
          text: "恒等式 (k+1)³ − k³ = 3k² + 3k + 1 に k = 1, 2, …, n を代入して辺々を加える。",
          math: tex`(n+1)^3 - 1^3 = 3\sum_{k=1}^{n}k^2 + 3\sum_{k=1}^{n}k + \sum_{k=1}^{n}1`
        },
        {
          text: "1 乗和と定数和を代入し、Σk² について整理して因数分解する。",
          math: tex`3\sum_{k=1}^{n}k^2 = (n^3 + 3n^2 + 3n) - \frac{3}{2}n(n+1) - n = \frac{1}{2}n(n+1)(2n+1)`
        },
        {
          text: "両辺を 3 で割ると 2 乗和の公式が得られ、同様に (k+1)⁴ − k⁴ の和から 3 乗和の公式も導ける。",
          math: tex`\sum_{k=1}^{n}k^2 = \frac{1}{6}n(n+1)(2n+1),\qquad \sum_{k=1}^{n}k^3 = \left\{\frac{1}{2}n(n+1)\right\}^2`
        }
      ],
      example: {
        question: "Σ(k=1〜6) (k² + 2k) の値を求めよ。",
        math: tex`\begin{aligned} \sum_{k=1}^{6}(k^2 + 2k) &= \frac{6 \cdot 7 \cdot 13}{6} + 2 \cdot \frac{6 \cdot 7}{2} \\ &= 91 + 42 = 133 \end{aligned}`,
        answer: "133"
      },
      keywords: "累乗の和 平方の和 立方の和 自然数の和 Σk² Σk³ 公式"
    },
    {
      id: "math-telescoping-series",
      subject: "math",
      level: "high",
      course: "math-b",
      unit: "数列",
      title: "階差の形による相殺の和（部分分数分解）",
      formula: tex`\sum_{k=1}^{n}\bigl(f(k) - f(k+1)\bigr) = f(1) - f(n+1),\quad \frac{1}{k(k+1)} = \frac{1}{k} - \frac{1}{k+1}`,
      summary: "一般項を隣り合う項の差 f(k) − f(k+1) に変形すると、途中の項が次々に打ち消し合って最初と最後だけが残る。",
      conditions: "部分分数分解では 1/{(a+kd)(a+(k+1)d)} = (1/d){1/(a+kd) − 1/(a+(k+1)d)} のように係数 1/d を忘れずに付ける。",
      steps: [
        {
          text: "一般項を部分分数分解や有理化などで差の形 f(k) − f(k+1) に書き換える。",
          math: tex`\frac{1}{k(k+1)} = \frac{(k+1) - k}{k(k+1)} = \frac{1}{k} - \frac{1}{k+1}`
        },
        {
          text: "k = 1, 2, …, n の項を並べて足すと、隣り合う正負の項がすべて相殺される。",
          math: tex`\left(1 - \frac{1}{2}\right) + \left(\frac{1}{2} - \frac{1}{3}\right) + \cdots + \left(\frac{1}{n} - \frac{1}{n+1}\right) = 1 - \frac{1}{n+1}`
        },
        {
          text: "f(k) − f(k+2) のように 2 つ離れた差の場合は、先頭 2 項と末尾 2 項が残る点に注意する。",
          math: tex`\sum_{k=1}^{n}\bigl(f(k) - f(k+2)\bigr) = f(1) + f(2) - f(n+1) - f(n+2)`
        }
      ],
      example: {
        question: "和 S = 1/(1·2) + 1/(2·3) + … + 1/(9·10) を求めよ。",
        math: tex`\begin{aligned} S &= \sum_{k=1}^{9}\left(\frac{1}{k} - \frac{1}{k+1}\right) \\ &= \left(1 - \frac{1}{2}\right) + \left(\frac{1}{2} - \frac{1}{3}\right) + \cdots + \left(\frac{1}{9} - \frac{1}{10}\right) = 1 - \frac{1}{10} = \frac{9}{10} \end{aligned}`,
        answer: "9/10"
      },
      keywords: "部分分数分解 相殺 望遠鏡和 階差の和 分数数列の和"
    },
    {
      id: "math-recurrence-differences",
      subject: "math",
      level: "high",
      course: "math-b",
      unit: "数列",
      title: "階差数列と和 Sₙ から一般項を求める公式",
      formula: tex`a_n = a_1 + \sum_{k=1}^{n-1} b_k\;(n \ge 2),\quad a_1 = S_1,\; a_n = S_n - S_{n-1}\;(n \ge 2)`,
      summary: "階差数列 {bₙ}（bₙ = aₙ₊₁ − aₙ）や初項からの和 Sₙ から元の数列の一般項 aₙ を復元する公式。n = 1 の確認が必須。",
      conditions: "階差の和と Sₙ−Sₙ₋₁ の式は n≥2 で用いる。初項は a₁=S₁ で求め、一般項をまとめるときは n=1 を代入して初項と一致するか確かめる。",
      steps: [
        {
          text: "階差 bₖ = aₖ₊₁ − aₖ を k = 1 から n − 1 まで足し合わせると左辺が相殺される。",
          math: tex`\sum_{k=1}^{n-1} b_k = (a_2 - a_1) + (a_3 - a_2) + \cdots + (a_n - a_{n-1}) = a_n - a_1\quad (n \ge 2)`
        },
        {
          text: "和 Sₙ が与えられたときは、Sₙ と Sₙ₋₁ の差をとると第 n 項だけが残る。",
          math: tex`a_n = S_n - S_{n-1}\quad (n \ge 2),\qquad a_1 = S_1`
        },
        {
          text: "求めた n ≥ 2 の一般項に n = 1 を代入し、a₁ と一致すれば 1 本の式にまとめ、異なれば分けて答える。",
          math: tex`n \ge 2\text{ の式に } n=1\text{ を代入して } a_1\text{ と照合}`
        }
      ],
      example: {
        question: "初項 a₁ = 2、階差数列が bₙ = 3n − 1 である数列 {aₙ} の一般項を求めよ。",
        math: tex`\begin{aligned} n \ge 2\text{ のとき } a_n &= 2 + \sum_{k=1}^{n-1}(3k - 1) \\ &= 2 + 3\cdot\frac{(n-1)n}{2} - (n-1) = \frac{3n^2 - 5n + 6}{2} \\ n = 1\text{ を代入すると } &\frac{3 - 5 + 6}{2} = 2 = a_1\text{ となり成り立つ} \end{aligned}`,
        answer: "aₙ = (3n² − 5n + 6)/2"
      },
      keywords: "階差数列 和と一般項 Sn-Sn-1 階差 n≧2の確認"
    },
    {
      id: "math-affine-recurrence",
      subject: "math",
      level: "high",
      course: "math-b",
      unit: "数列",
      title: "隣接二項漸化式 aₙ₊₁ = p aₙ + q の解法",
      formula: tex`a_{n+1} - \alpha = p(a_n - \alpha)\quad \left(\alpha = p\alpha + q,\; p \neq 1\right)`,
      summary: "特性方程式 α = pα + q の解 α を両辺から引くことで、{aₙ − α} を公比 p の等比数列に帰着させる解法。",
      conditions: "p ≠ 1、q ≠ 0 のときに用いる（p = 1 なら公差 q の等差数列、q = 0 なら公比 p の等比数列）。",
      steps: [
        {
          text: "漸化式の aₙ₊₁ と aₙ をともに α に置き換えた特性方程式 α = pα + q を解き、α = q/(1−p) を求める。",
          math: tex`\alpha = p\alpha + q \implies \alpha = \frac{q}{1 - p}`
        },
        {
          text: "元の漸化式から特性方程式を辺々引くと、{aₙ − α} が公比 p の等比数列になる。",
          math: tex`a_{n+1} - \alpha = p(a_n - \alpha)`
        },
        {
          text: "初項 a₁ − α、公比 p の等比数列の一般項から aₙ を求める。",
          math: tex`a_n - \alpha = (a_1 - \alpha)p^{n-1} \implies a_n = (a_1 - \alpha)p^{n-1} + \alpha`
        }
      ],
      example: {
        question: "a₁ = 3、aₙ₊₁ = 2aₙ − 1 で定められる数列 {aₙ} の一般項を求めよ。",
        math: tex`\begin{aligned} &\alpha = 2\alpha - 1 \implies \alpha = 1 \\ &a_{n+1} - 1 = 2(a_n - 1),\quad a_1 - 1 = 2 \\ &a_n - 1 = 2 \cdot 2^{n-1} = 2^n \implies a_n = 2^n + 1 \end{aligned}`,
        answer: "aₙ = 2ⁿ + 1"
      },
      keywords: "漸化式 特性方程式 隣接二項漸化式 等比数列型 an+1=pan+q"
    },
    {
      id: "math-mathematical-induction",
      subject: "math",
      level: "high",
      course: "math-b",
      unit: "数列",
      title: "数学的帰納法の原理",
      formula: tex`\begin{cases} \text{(i) } P(1)\text{ が成り立つ} \\ \text{(ii) } P(k) \implies P(k+1)\;(k \ge 1) \end{cases} \implies \text{すべての自然数 } n\text{ で } P(n)\text{ が成り立つ}`,
      summary: "自然数 n に関する命題 P(n) を、「初期値 n = 1 の成立」と「n = k の仮定から n = k + 1 の導出」の 2 段階で証明する手法。",
      conditions: "n ≥ m（例：n ≥ 4）の整数全体について示す場合は、段階 (i) で n = m の成立を確認し、(ii) で k ≥ m とする。",
      steps: [
        {
          text: "[I] n = 1 のとき、左辺と右辺をそれぞれ計算し命題 P(1) が成り立つことを確認する。",
          math: tex`n = 1\text{ の成立（基底段階）}`
        },
        {
          text: "[II] n = k のとき P(k) が成り立つと仮定し、その仮定を用いて n = k + 1 の式を導く。",
          math: tex`P(k)\text{ の仮定} \implies P(k+1)\text{ の成立（帰納段階）}`
        },
        {
          text: "[I], [II] により、ドミノ倒しのように P(1) ⇒ P(2) ⇒ P(3) ⇒ … が連鎖し、すべての自然数 n で成立する。",
          math: tex`P(1) \implies P(2) \implies P(3) \implies \cdots`
        }
      ],
      example: {
        question: "すべての自然数 n について 1 + 3 + 5 + … + (2n − 1) = n² を数学的帰納法で示し、n = 5 のときの値を確かめよ。",
        math: tex`\begin{aligned} \text{[I] } n=1: &\; \text{左辺} = 1,\; \text{右辺} = 1^2 = 1\text{ で成立} \\ \text{[II] } n=k\text{ の仮定: } &1 + 3 + \cdots + (2k-1) = k^2 \\ n=k+1: &\; \text{左辺} = k^2 + (2k+1) = (k+1)^2\text{ で成立} \\ n=5: &\; 1 + 3 + 5 + 7 + 9 = 25 = 5^2 \end{aligned}`,
        answer: "[I][II] よりすべての自然数 n で成立（n = 5 のとき 25）"
      },
      keywords: "数学的帰納法 帰納法 証明 自然数 等式証明 不等式証明"
    },
    {
      id: "math-probability-state-recurrence",
      subject: "math",
      level: "high",
      course: "math-b",
      unit: "数列",
      title: "状態遷移による確率の漸化式",
      formula: tex`p_{n+1} = a\,p_n + b\,(1 - p_n) = (a - b)\,p_n + b`,
      summary: "n 回目から (n+1) 回目への 1 ステップの状態遷移を排反な場合分けで表し、確率の漸化式を立てて一般項を求める手法。",
      conditions: "状態が A とそれ以外（確率 1 − pₙ）の 2 通りに分けられるとき、a は A→A、b は A 以外→A の遷移確率を表す。 a と b は各ステップで一定とする。",
      advanced: true,
      steps: [
        {
          text: "n 回目の状態を「目的の状態 A（確率 pₙ）」と「それ以外（確率 1 − pₙ）」に排反に場合分けする。",
          math: tex`P(\text{n回目が A}) = p_n,\qquad P(\text{n回目が A以外}) = 1 - p_n`
        },
        {
          text: "それぞれの状態から次の 1 回で A に到達する確率を掛けて足し合わせ、漸化式を作る。",
          math: tex`p_{n+1} = a\,p_n + b\,(1 - p_n) = (a - b)\,p_n + b`
        },
        {
          text: "得られた隣接二項漸化式を特性方程式を用いて解き、初期値 p₀ または p₁ を代入して一般項を求める。 ただし a−b=1 のときは a=1, b=0 であり、pₙ=p₀ のまま変わらない。",
          math: tex`p_{n+1} - \alpha = (a - b)(p_n - \alpha)\quad \left(\alpha = \frac{b}{1 - a + b}\right)`
        }
      ],
      example: {
        question: "頂点 A, B の間を動く点 P が最初は A にあり、1 回ごとに同じ頂点にとどまる確率が 1/3、他方へ移る確率が 2/3 とする。n 回後に A にいる確率 pₙ を求めよ。",
        math: tex`\begin{aligned} &p_0 = 1,\quad p_{n+1} = \frac{1}{3}p_n + \frac{2}{3}(1 - p_n) = -\frac{1}{3}p_n + \frac{2}{3} \\ &\alpha = -\frac{1}{3}\alpha + \frac{2}{3} \implies \alpha = \frac{1}{2} \\ &p_{n+1} - \frac{1}{2} = -\frac{1}{3}\left(p_n - \frac{1}{2}\right) \implies p_n = \frac{1}{2} + \frac{1}{2}\left(-\frac{1}{3}\right)^n \end{aligned}`,
        answer: "pₙ = 1/2 + (1/2)(−1/3)ⁿ"
      },
      keywords: "確率漸化式 状態遷移 マルコフ連鎖 場合分け 漸化式 発展"
    },

    // ==================== 統計的な推測（12件） ====================
    {
      id: "math-expectation",
      subject: "math",
      level: "high",
      course: "math-b",
      unit: "統計的な推測",
      title: "離散確率変数の期待値・分散・標準偏差",
      formula: tex`E(X) = \sum_{k=1}^{n} x_k p_k,\quad V(X) = E(X^2) - \{E(X)\}^2,\quad \sigma(X) = \sqrt{V(X)}`,
      summary: "確率変数 X の平均的な値（期待値）と、平均からの散らばり具合（分散・標準偏差）を確率分布から計算する基本公式。",
      conditions: "pₖ = P(X = xₖ) ≥ 0 かつ Σpₖ = 1。分散の定義 V(X) = E((X − m)²) は計算しやすい E(X²) − {E(X)}² に変形できる。",
      steps: [
        {
          text: "各値 xₖ にその確率 pₖ を掛けて足し合わせ、期待値 m = E(X) を求める。",
          math: tex`m = E(X) = x_1 p_1 + x_2 p_2 + \cdots + x_n p_n`
        },
        {
          text: "分散の定義 V(X) = Σ(xₖ − m)²pₖ を展開し、Σpₖ = 1 と Σxₖpₖ = m を用いて整理する。",
          math: tex`V(X) = \sum_{k=1}^{n}(x_k^2 - 2m x_k + m^2)p_k = E(X^2) - 2m^2 + m^2 = E(X^2) - \{E(X)\}^2`
        },
        {
          text: "分散の正の平方根をとって標準偏差 σ(X) を得る。",
          math: tex`\sigma(X) = \sqrt{V(X)}`
        }
      ],
      example: {
        question: "1 個のさいころを投げたときに出る目 X の期待値 E(X) と分散 V(X) を求めよ。",
        math: tex`\begin{aligned} E(X) &= \frac{1 + 2 + 3 + 4 + 5 + 6}{6} = \frac{7}{2} \\ E(X^2) &= \frac{1^2 + 2^2 + 3^2 + 4^2 + 5^2 + 6^2}{6} = \frac{91}{6} \\ V(X) &= \frac{91}{6} - \left(\frac{7}{2}\right)^2 = \frac{182 - 147}{12} = \frac{35}{12} \end{aligned}`,
        answer: "E(X) = 7/2、V(X) = 35/12"
      },
      keywords: "期待値 分散 標準偏差 確率変数 確率分布 E(X) V(X)"
    },
    {
      id: "math-probability-expectation-variance",
      subject: "math",
      level: "high",
      course: "math-b",
      unit: "統計的な推測",
      title: "確率変数の一次変換 Y = aX + b の期待値と分散",
      formula: tex`E(aX + b) = aE(X) + b,\quad V(aX + b) = a^2 V(X),\quad \sigma(aX + b) = |a|\sigma(X)`,
      summary: "確率変数 X を定数倍して定数を足した Y = aX + b について、期待値はそのまま一次変換され、分散は a² 倍になる。",
      conditions: "a, b は定数。平行移動 +b は散らばりを変えないため分散・標準偏差には影響せず、標準偏差には絶対値 |a| が付く。",
      steps: [
        {
          text: "期待値の定義に yₖ = axₖ + b を代入し、Σpₖ = 1 を用いて整理する。",
          math: tex`E(aX + b) = \sum_{k=1}^{n}(ax_k + b)p_k = a\sum_{k=1}^{n}x_k p_k + b\sum_{k=1}^{n}p_k = aE(X) + b`
        },
        {
          text: "Y の平均からの偏差を計算すると定数 b が消え、偏差は a 倍になる。",
          math: tex`Y - E(Y) = (aX + b) - (aE(X) + b) = a\{X - E(X)\}`
        },
        {
          text: "偏差の 2 乗の期待値をとると分散は a² 倍、平方根をとると標準偏差は |a| 倍になる。",
          math: tex`V(aX + b) = E\!\left[a^2\{X - E(X)\}^2\right] = a^2 V(X),\qquad \sigma(aX + b) = |a|\sigma(X)`
        }
      ],
      example: {
        question: "E(X) = 4、V(X) = 9 の確率変数 X に対し、Y = −2X + 5 の期待値・分散・標準偏差を求めよ。",
        math: tex`\begin{aligned} E(Y) &= -2 \cdot 4 + 5 = -3 \\ V(Y) &= (-2)^2 \cdot 9 = 36 \\ \sigma(Y) &= |-2|\cdot\sqrt{9} = 6 \end{aligned}`,
        answer: "E(Y) = −3、V(Y) = 36、σ(Y) = 6"
      },
      keywords: "確率変数の変換 aX+b 期待値 分散 標準偏差 一次変換"
    },
    {
      id: "math-independent-variables",
      subject: "math",
      level: "high",
      course: "math-b",
      unit: "統計的な推測",
      title: "確率変数の和の期待値・独立な確率変数の積と分散",
      formula: tex`E(X + Y) = E(X) + E(Y),\quad X, Y\text{ が独立} \implies E(XY) = E(X)E(Y),\; V(X + Y) = V(X) + V(Y)`,
      summary: "和の期待値は独立でなくても常に成り立ち、X と Y が独立なときは積の期待値が期待値の積、和の分散が分散の和になる。",
      conditions: "X と Y が独立とは、すべての i, j で P(X = xᵢ かつ Y = yⱼ) = P(X = xᵢ)P(Y = yⱼ) が成り立つこと。差についても独立なら V(X − Y) = V(X) + V(Y)。",
      steps: [
        {
          text: "同時分布 pᵢⱼ = P(X=xᵢ, Y=yⱼ) に対し、周辺確率 Σⱼ pᵢⱼ = P(X=xᵢ) を用いると独立でなくても和の期待値が分解できる。",
          math: tex`E(X + Y) = \sum_{i,j}(x_i + y_j)p_{ij} = \sum_i x_i P(X=x_i) + \sum_j y_j P(Y=y_j) = E(X) + E(Y)`
        },
        {
          text: "X と Y が独立のときは pᵢⱼ = P(X=xᵢ)P(Y=yⱼ) と因数分解でき、積の期待値が分離される。",
          math: tex`E(XY) = \sum_{i,j} x_i y_j P(X=x_i)P(Y=y_j) = \left(\sum_i x_i P(X=x_i)\right)\left(\sum_j y_j P(Y=y_j)\right) = E(X)E(Y)`
        },
        {
          text: "独立ならば交差項 E((X−mₓ)(Y−mᵧ)) = 0 となり、和の分散が分散の和になる。",
          math: tex`V(X + Y) = E\!\left[\{(X - m_X) + (Y - m_Y)\}^2\right] = V(X) + V(Y)`
        }
      ],
      example: {
        question: "独立な 2 個のさいころの目 X, Y（E(X) = E(Y) = 7/2、V(X) = V(Y) = 35/12）について、E(X + Y)、V(X + Y)、E(XY) を求めよ。",
        math: tex`\begin{aligned} E(X + Y) &= \frac{7}{2} + \frac{7}{2} = 7 \\ V(X + Y) &= \frac{35}{12} + \frac{35}{12} = \frac{35}{6} \\ E(XY) &= \frac{7}{2} \cdot \frac{7}{2} = \frac{49}{4} \end{aligned}`,
        answer: "E(X + Y) = 7、V(X + Y) = 35/6、E(XY) = 49/4"
      },
      keywords: "確率変数の和 独立 積の期待値 和の分散 E(X+Y) V(X+Y) E(XY)"
    },
    {
      id: "math-binomial-distribution",
      subject: "math",
      level: "high",
      course: "math-b",
      unit: "統計的な推測",
      title: "二項分布 B(n, p) の確率分布",
      formula: tex`P(X = r) = {}_n\mathrm{C}_r\, p^r (1 - p)^{n - r}\quad (r = 0, 1, \dots, n)`,
      summary: "1 回の試行で確率 p で起こる事象を独立に n 回繰り返したとき、起こる回数 X が従う確率分布（二項分布 B(n, p)）。",
      conditions: "n は試行回数（自然数）、0 < p < 1。各回の試行は互いに独立で、事象が起こる確率 p は毎回一定。",
      steps: [
        {
          text: "n 回の試行のうち、事象がちょうど r 回起こる位置の選び方は ₙCᵣ 通りある。",
          math: tex`\text{起こり方の組み合わせ} = {}_n\mathrm{C}_r`
        },
        {
          text: "独立性より、特定の 1 通りの並びに対して起こる確率は pʳ(1−p)ⁿ⁻ʳ である。",
          math: tex`p^r (1 - p)^{n - r}`
        },
        {
          text: "これらは互いに排反なので、積をとって確率分布を得る。二項定理より全確率の和は 1 である。",
          math: tex`\sum_{r=0}^{n} {}_n\mathrm{C}_r\, p^r (1 - p)^{n - r} = \{p + (1 - p)\}^n = 1`
        }
      ],
      example: {
        question: "硬貨を 5 回投げるとき、表が出る回数 X は B(5, 1/2) に従う。表がちょうど 3 回出る確率 P(X = 3) を求めよ。",
        math: tex`P(X = 3) = {}_5\mathrm{C}_3 \left(\frac{1}{2}\right)^3 \left(\frac{1}{2}\right)^2 = 10 \cdot \frac{1}{32} = \frac{5}{16}`,
        answer: "5/16"
      },
      keywords: "二項分布 B(n,p) 反復試行 確率分布 ベルヌーイ試行"
    },
    {
      id: "math-binomial-mean-variance",
      subject: "math",
      level: "high",
      course: "math-b",
      unit: "統計的な推測",
      title: "二項分布 B(n, p) の期待値・分散・標準偏差",
      formula: tex`E(X) = np,\quad V(X) = npq,\quad \sigma(X) = \sqrt{npq}\quad (q = 1 - p)`,
      summary: "二項分布 B(n, p) に従う確率変数 X の期待値・分散・標準偏差を、試行回数 n と確率 p から直接求める公式。",
      conditions: "X は二項分布 B(n, p) に従い、q = 1 − p。各試行の独立性を利用して 1 回の試行の結果の和として表すと簡潔に導ける。",
      steps: [
        {
          text: "k 回目の試行で事象が起これば 1、起こらなければ 0 をとる独立な確率変数 Xₖ を置くと X = X₁ + … + Xₙ。",
          math: tex`X = X_1 + X_2 + \cdots + X_n,\qquad P(X_k = 1) = p,\; P(X_k = 0) = q`
        },
        {
          text: "各 Xₖ の期待値と分散はそれぞれ p と pq である。",
          math: tex`E(X_k) = 1\cdot p + 0\cdot q = p,\qquad V(X_k) = p - p^2 = p(1 - p) = pq`
        },
        {
          text: "X₁, …, Xₙ は互いに独立なので、和の期待値・和の分散の公式より np と npq を得る。",
          math: tex`E(X) = \sum_{k=1}^{n} E(X_k) = np,\qquad V(X) = \sum_{k=1}^{n} V(X_k) = npq,\qquad \sigma(X) = \sqrt{npq}`
        }
      ],
      example: {
        question: "さいころを 72 回投げたとき、1 の目が出る回数 X の期待値・分散・標準偏差を求めよ。",
        math: tex`\begin{aligned} n &= 72,\quad p = \frac{1}{6},\quad q = \frac{5}{6} \\ E(X) &= 72 \cdot \frac{1}{6} = 12 \\ V(X) &= 72 \cdot \frac{1}{6} \cdot \frac{5}{6} = 10,\qquad \sigma(X) = \sqrt{10} \end{aligned}`,
        answer: "E(X) = 12、V(X) = 10、σ(X) = √10"
      },
      keywords: "二項分布 期待値 分散 標準偏差 np npq √npq"
    },
    {
      id: "math-density-binomial-normal",
      subject: "math",
      level: "high",
      course: "math-b",
      unit: "統計的な推測",
      title: "確率密度関数と二項分布の正規近似",
      formula: tex`P(a \le X \le b) = \int_a^b f(x)\,dx,\qquad B(n, p) \approx N(np,\, npq)\;(n\text{ が十分大きいとき})`,
      summary: "連続確率変数の確率は確率密度関数 f(x) の定積分（面積）で表され、n が大きい二項分布は正規分布 N(np, npq) で近似できる。",
      conditions: "確率密度関数は f(x) ≥ 0 かつ全区間での積分が 1。正規近似は np ≥ 5 かつ nq ≥ 5 程度を目安に精度が高まる。",
      steps: [
        {
          text: "連続確率変数では 1 点の確率は 0 であり、区間 [a, b] に落ちる確率は確率密度曲線の面積で与えられる。",
          math: tex`P(a \le X \le b) = \int_a^b f(x)\,dx,\qquad \int_{-\infty}^{\infty} f(x)\,dx = 1`
        },
        {
          text: "二項分布 B(n, p) において n が大きくなると、分布のヒストグラムは平均 np、標準偏差 √(npq) の正規分布の曲線に近づく。",
          math: tex`X \sim B(n, p) \implies Z = \frac{X - np}{\sqrt{npq}} \approx N(0, 1)`
        },
        {
          text: "区間の両端を Z = (X − np)/√(npq) で標準化し、標準正規分布表から確率を近似計算する。",
          math: tex`P(a \le X \le b) \approx P\!\left(\frac{a - np}{\sqrt{npq}} \le Z \le \frac{b - np}{\sqrt{npq}}\right)`
        }
      ],
      example: {
        question: "確率変数 X が B(100, 1/5) に従うとき、連続補正を省略した正規近似を用いて P(16 ≤ X ≤ 24) の近似値を求めよ（標準正規分布表より P(0 ≤ Z ≤ 1) = 0.3413）。",
        math: tex`\begin{aligned} m &= np = 100 \cdot \frac{1}{5} = 20,\quad \sigma = \sqrt{100 \cdot \frac{1}{5} \cdot \frac{4}{5}} = \sqrt{16} = 4 \\ Z &= \frac{X - 20}{4}\text{ とおくと } 16 \le X \le 24 \iff -1 \le Z \le 1 \\ P(16 \le X \le 24) &\approx P(-1 \le Z \le 1) = 2P(0 \le Z \le 1) = 2 \times 0.3413 = 0.6826 \end{aligned}`,
        answer: "連続補正なしでは約 0.6826。連続補正を行うと 15.5 と 24.5 を使い、正規近似は約 0.7394。二項分布で直接計算した値は約 0.7401。"
      },
      keywords: "確率密度関数 連続確率変数 正規近似 二項分布 ド・モアブル ラプラス"
    },
    {
      id: "math-normal-standardization",
      subject: "math",
      level: "high",
      course: "math-b",
      unit: "統計的な推測",
      title: "正規分布 N(m, σ²) と標準化",
      formula: tex`Z = \frac{X - m}{\sigma} \sim N(0, 1),\qquad f(x) = \frac{1}{\sqrt{2\pi}\,\sigma}\exp\!\left(-\frac{(x - m)^2}{2\sigma^2}\right)`,
      summary: "平均 m、標準偏差 σ の正規分布 N(m, σ²) に従う確率変数 X を Z = (X − m)/σ で標準正規分布 N(0, 1) に変換する。",
      conditions: "σ > 0。標準正規分布 N(0, 1) は直線 z = 0 に関して左右対称であり、P(Z ≥ 0) = 0.5。",
      steps: [
        {
          text: "X − m によって平均を 0 にずらし、σ で割って標準偏差を 1 に揃える。",
          math: tex`E(Z) = \frac{E(X) - m}{\sigma} = 0,\qquad V(Z) = \frac{V(X)}{\sigma^2} = 1`
        },
        {
          text: "求めたい区間 a ≤ X ≤ b の両端を z₁ = (a−m)/σ, z₂ = (b−m)/σ に変換する。",
          math: tex`P(a \le X \le b) = P\!\left(\frac{a - m}{\sigma} \le Z \le \frac{b - m}{\sigma}\right)`
        },
        {
          text: "正規分布表の値 p(u) = P(0 ≤ Z ≤ u) と左右対称性を使って面積を加減する。",
          math: tex`P(u_1 \le Z \le u_2) = p(u_2) - p(u_1)\;(0 \le u_1 < u_2)`
        }
      ],
      example: {
        question: "テストの得点 X が正規分布 N(65, 10²) に従うとき、75 点以上 85 点以下の割合を求めよ（P(0 ≤ Z ≤ 1) = 0.3413、P(0 ≤ Z ≤ 2) = 0.4772）。",
        math: tex`\begin{aligned} Z &= \frac{X - 65}{10}\text{ とおくと } 75 \le X \le 85 \iff 1 \le Z \le 2 \\ P(75 \le X \le 85) &= P(1 \le Z \le 2) = P(0 \le Z \le 2) - P(0 \le Z \le 1) \\ &= 0.4772 - 0.3413 = 0.1359 \end{aligned}`,
        answer: "0.1359（約 13.6%）"
      },
      keywords: "正規分布 標準正規分布 標準化 Z値 正規分布表 偏差値"
    },
    {
      id: "math-stratified-sampling",
      subject: "math",
      level: "high",
      course: "math-b",
      unit: "統計的な推測",
      title: "無作為抽出と層別抽出（比例配分）",
      formula: tex`n_i = n \cdot \frac{N_i}{N}\quad \left(N = \sum_{i=1}^{k} N_i,\; \sum_{i=1}^{k} n_i = n\right)`,
      summary: "母集団を性質の異なる層（学年・地域など）に分け、各層の大きさの比に比例して標本を無作為抽出する層別抽出の配分式。",
      conditions: "N は母集団の大きさ、Nᵢ は第 i 層の大きさ、n は標本全体の大きさ、nᵢ は第 i 層から抽出する標本の大きさ。",
      steps: [
        {
          text: "母集団全体 N に対する各層の構成比 Nᵢ/N を求める。",
          math: tex`w_i = \frac{N_i}{N}`
        },
        {
          text: "全体の標本サイズ n に各層の構成比を掛けて、各層から無作為抽出する人数 nᵢ を決める。",
          math: tex`n_i = n \cdot \frac{N_i}{N}`
        },
        {
          text: "各層内では乱数表やコンピュータの乱数を用いて偏りのない単純無作為抽出を行う。",
          math: tex`\sum_{i=1}^{k} n_i = n\sum_{i=1}^{k}\frac{N_i}{N} = n`
        }
      ],
      example: {
        question: "全校生徒 600 人（1 年 240 人、2 年 210 人、3 年 150 人）から層別抽出（比例配分）で標本 40 人を選ぶとき、各学年から選ぶ人数を求めよ。",
        math: tex`\begin{aligned} n_1 &= 40 \times \frac{240}{600} = 16 \\ n_2 &= 40 \times \frac{210}{600} = 14 \\ n_3 &= 40 \times \frac{150}{600} = 10 \end{aligned}`,
        answer: "1 年 16 人、2 年 14 人、3 年 10 人"
      },
      keywords: "無作為抽出 層別抽出 比例配分 標本調査 母集団 標本"
    },
    {
      id: "math-sample-mean-standard-error",
      subject: "math",
      level: "high",
      course: "math-b",
      unit: "統計的な推測",
      title: "標本平均の期待値・標準誤差と中心極限定理",
      formula: tex`E(\bar{X}) = m,\quad V(\bar{X}) = \frac{\sigma^2}{n},\quad \sigma(\bar{X}) = \frac{\sigma}{\sqrt{n}},\quad \bar{X} \approx N\!\left(m,\, \frac{\sigma^2}{n}\right)`,
      summary: "大きさ n の無作為標本の標本平均 X̄ は、期待値が母平均 m に一致し、標準偏差（標準誤差）は σ/√n に小さくなる。",
      conditions: "母平均 m と有限の母分散 σ² をもつ分布から独立に同じ分布に従う標本を取る場合、期待値・分散・標準誤差の式が成り立つ。σ² > 0 なら n の増加とともに標準化した標本平均が標準正規分布に近づく。有限母集団からの非復元抽出における標本平均の分散には有限母集団補正が必要で、抽出割合が小さい場合は補正を省略して近似できる。",
      steps: [
        {
          text: "標本 X₁, …, Xₙ は互いに独立に同じ母集団分布（平均 m、分散 σ²）に従うので、和の期待値から E(X̄) を求める。",
          math: tex`E(\bar{X}) = E\!\left(\frac{X_1 + \cdots + X_n}{n}\right) = \frac{1}{n}\cdot nm = m`
        },
        {
          text: "独立な確率変数の和の分散と定数倍の性質を使って V(X̄) を計算する。",
          math: tex`V(\bar{X}) = \frac{1}{n^2}\sum_{k=1}^{n} V(X_k) = \frac{n\sigma^2}{n^2} = \frac{\sigma^2}{n}`
        },
        {
          text: "平方根をとって標準偏差 σ(X̄) = σ/√n を得る。標本数 n が 4 倍になるとばらつきは 1/2 になる。",
          math: tex`\sigma(\bar{X}) = \frac{\sigma}{\sqrt{n}},\qquad \lim_{n\to\infty} P(|\bar{X} - m| < \varepsilon) = 1\;\text{（大数の法則）}`
        }
      ],
      example: {
        question: "母平均 50、母標準偏差 12 の母集団から大きさ n = 36 の無作為標本を抽出するとき、標本平均 X̄ の期待値と標準偏差を求めよ。",
        math: tex`\begin{aligned} E(\bar{X}) &= m = 50 \\ \sigma(\bar{X}) &= \frac{\sigma}{\sqrt{n}} = \frac{12}{\sqrt{36}} = \frac{12}{6} = 2 \end{aligned}`,
        answer: "期待値 50、標準偏差 2"
      },
      keywords: "標本平均 標準誤差 中心極限定理 大数の法則 母平均 母標準偏差"
    },
    {
      id: "math-confidence-mean",
      subject: "math",
      level: "high",
      course: "math-b",
      unit: "統計的な推測",
      title: "母平均の信頼区間（信頼度 95%・99%）",
      formula: tex`\bar{X} - z_{\alpha/2}\frac{\sigma}{\sqrt{n}} \le m \le \bar{X} + z_{\alpha/2}\frac{\sigma}{\sqrt{n}}\quad (95\%:\; 1.96,\;\; 99\%:\; 2.58)`,
      summary: "標本平均 X̄ から母平均 m の含まれる区間を一定の信頼度（95% や 99%）で推定する区間推定の公式。",
      conditions: "標本サイズ n が十分大きいとき、母標準偏差 σ が未知なら標本標準偏差 s で代用できる。95% 信頼区間は「同じ抽出と構成を多数回繰り返したとき約 95% の区間が真の m を含む」ことを意味する。 独立な正規標本で母標準偏差 σ が既知なら、正規分布を用いた区間が厳密に成り立つ。σ が未知の正規標本では、不偏分散の平方根 S を使い、自由度 n−1 の t 分布の上側 α/2 分位点 t* により X̄ ± t* S/√n とする。",
      steps: [
        {
          text: "標本平均を標準化した Z = (X̄ − m)/(σ/√n) は近似的に標準正規分布 N(0, 1) に従う。",
          math: tex`P\!\left(-z_{\alpha/2} \le \frac{\bar{X} - m}{\sigma / \sqrt{n}} \le z_{\alpha/2}\right) \approx 1 - \alpha`
        },
        {
          text: "不等式を母平均 m について解くと、標本平均 X̄ を中心とする対称な区間が得られる。",
          math: tex`\bar{X} - z_{\alpha/2}\frac{\sigma}{\sqrt{n}} \le m \le \bar{X} + z_{\alpha/2}\frac{\sigma}{\sqrt{n}}`
        },
        {
          text: "信頼度 95% では z = 1.96、99% では z = 2.58 を代入する。信頼区間の幅を半分にするには標本数 n を 4 倍にする必要がある。",
          math: tex`\text{幅 } L = 2 z_{\alpha/2}\frac{\sigma}{\sqrt{n}}`
        }
      ],
      example: {
        question: "母標準偏差 σ = 10 の母集団から大きさ n = 100 の標本を抽出したところ、標本平均 X̄ = 62.0 であった。母平均 m の信頼度 95% の信頼区間を求めよ。",
        math: tex`\begin{aligned} 1.96 \times \frac{10}{\sqrt{100}} &= 1.96 \times 1 = 1.96 \\ 62.0 - 1.96 &\le m \le 62.0 + 1.96 \\ 60.04 &\le m \le 63.96 \end{aligned}`,
        answer: "60.04 ≤ m ≤ 63.96"
      },
      keywords: "信頼区間 区間推定 母平均 95%信頼区間 99%信頼区間 1.96 2.58"
    },
    {
      id: "math-confidence-proportion",
      subject: "math",
      level: "high",
      course: "math-b",
      unit: "統計的な推測",
      title: "標本比率の分布と母比率の信頼区間",
      formula: tex`R - z_{\alpha/2}\sqrt{\frac{R(1-R)}{n}} \le p \le R + z_{\alpha/2}\sqrt{\frac{R(1-R)}{n}}\quad \left(R = \frac{X}{n}\right)`,
      summary: "大きさ n の標本で特性をもつ個数 X の割合（標本比率 R = X/n）から、母集団全体の割合（母比率 p）を区間推定する公式。",
      conditions: "n が十分大きいとき、R は近似的に正規分布 N(p, p(1−p)/n) に従い、標準誤差の p を観測された標本比率 R で代用する。 この式は Wald の正規近似区間で、nR と n(1−R) が十分大きい場合に用いる。標本が少数の場合や比率が 0・1 に近い場合は、ウィルソン区間や二項分布に基づく区間を用いる。 有限母集団から単純無作為に非復元抽出すると、該当数は超幾何分布に従う。母集団に対する抽出割合が小さければ二項分布で近似できる。",
      steps: [
        {
          text: "抽出が独立で各回の成功確率が一定 p なら、X は二項分布 B(n, p) に従う。標本比率 R = X/n の期待値と分散は p と p(1−p)/n になる。",
          math: tex`E(R) = p,\qquad \sigma(R) = \sqrt{\frac{p(1 - p)}{n}}`
        },
        {
          text: "n が大きいときの正規近似より、Z = (R − p)/√{p(1−p)/n} が近似的に N(0, 1) に従う。",
          math: tex`P\!\left(|R - p| \le z_{\alpha/2}\sqrt{\frac{p(1 - p)}{n}}\right) \approx 1 - \alpha`
        },
        {
          text: "未知の p を誤差範囲内の標本比率 R で置き換え、母比率 p の信頼区間を得る。",
          math: tex`R - z_{\alpha/2}\sqrt{\frac{R(1-R)}{n}} \le p \le R + z_{\alpha/2}\sqrt{\frac{R(1-R)}{n}}`
        }
      ],
      example: {
        question: "無作為に選んだ 400 人への調査で賛成が 80 人（標本比率 R = 0.2）であった。母比率 p の信頼度 95% の信頼区間を求めよ。",
        math: tex`\begin{aligned} \sqrt{\frac{R(1-R)}{n}} &= \sqrt{\frac{0.2 \times 0.8}{400}} = \sqrt{0.0004} = 0.02 \\ 1.96 \times 0.02 &= 0.0392 \\ 0.2 - 0.0392 &\le p \le 0.2 + 0.0392 \implies 0.1608 \le p \le 0.2392 \end{aligned}`,
        answer: "0.1608 ≤ p ≤ 0.2392（約 16.1% 〜 23.9%）"
      },
      keywords: "母比率 標本比率 信頼区間 区間推定 支持率 統計的な推測"
    },
    {
      id: "math-proportion-hypothesis-test",
      subject: "math",
      level: "high",
      course: "math-b",
      unit: "統計的な推測",
      title: "母比率・母平均の仮説検定（Z 検定）",
      formula: tex`Z = \frac{R - p_0}{\sqrt{\dfrac{p_0(1-p_0)}{n}}},\qquad Z = \frac{\bar{X} - m_0}{\sigma / \sqrt{n}}`,
      summary: "帰無仮説 H₀ のもとで検定統計量 Z を計算し、有意水準 α（5% や 1%）で定まる棄却域に入るかどうかで仮説を判定する手法。",
      conditions: "有意水準 5% の近似的な棄却域は両側検定で |Z| ≥ 1.96、片側検定で Z ≥ 1.645（または Z ≤ −1.645）。母比率の検定では標準誤差に仮説値 p₀ を用いる。 母比率の Z 検定は 0<p₀<1 で np₀ と n(1−p₀) が十分に大きい場合の正規近似。母平均の Z 検定では母標準偏差が既知であることを前提とし、正規母集団から独立な標本を取る場合は正規分布を厳密に用いる。一般の母集団では十分大きな標本で近似する。",
      steps: [
        {
          text: "否定したい基準の仮説（帰無仮説 H₀）と、主張したい仮説（対立仮説 H₁）、有意水準 α（片側か両側か）を設定する。",
          math: tex`H_0:\; p = p_0,\qquad H_1:\; p \neq p_0\text{（両側）または } p > p_0,\; p < p_0\text{（片側）}`
        },
        {
          text: "帰無仮説 H₀ が正しいと仮定して検定統計量 Z を計算する。",
          math: tex`Z = \frac{R - p_0}{\sqrt{p_0(1-p_0)/n}}`
        },
        {
          text: "Z が棄却域に入れば H₀ を棄却し、データは H₁ を支持する。棄却域に入らなければ、H₀ を棄却する根拠が足りないと判断する。",
          math: tex`\text{両側 5\%：}|Z| \ge 1.96,\qquad \text{片側 5\%：}Z \ge 1.64\;\text{または}\; Z \le -1.64`
        }
      ],
      example: {
        question: "「ある硬貨の表の出る確率は p = 0.5 である」を帰無仮説 H₀、p ≠ 0.5 を対立仮説 H₁ として有意水準 5% の両側検定を行う。100 回投げて表が 62 回出たとき、H₀ は棄却されるか。",
        math: tex`\begin{aligned} R &= \frac{62}{100} = 0.62,\quad \sqrt{\frac{0.5 \times 0.5}{100}} = 0.05 \\ Z &= \frac{0.62 - 0.50}{0.05} = 2.4 \\ |Z| &= 2.4 \ge 1.96\text{ より棄却域に入る} \end{aligned}`,
        answer: "帰無仮説 H₀ を棄却する（硬貨に偏りがあると判断できる）"
      },
      keywords: "仮説検定 帰無仮説 対立仮説 有意水準 棄却域 片側検定 両側検定 Z検定"
    },

    // ==================== 数学と社会生活（4件） ====================
    {
      id: "math-compound-model",
      subject: "math",
      level: "high",
      course: "math-b",
      unit: "数学と社会生活",
      title: "複利計算・積立の元利合計と成長モデル",
      formula: tex`A_n = A_0(1 + r)^n,\qquad S_n = P(1+r)\frac{(1+r)^n - 1}{r}`,
      summary: "利息が元本に組み入れられる複利計算や人口・感染症の成長を等比数列で表し、毎期一定額の積立の合計を等比数列の和で求めるモデル。",
      conditions: "A₀ は元金、r は 1 期あたりの利率（成長率、r > 0）、n は期数、P は各期首の積立額。",
      steps: [
        {
          text: "1 期ごとに残高が (1 + r) 倍になる漸化式 Aₙ₊₁ = (1 + r)Aₙ を立てる。",
          math: tex`A_n = A_0(1 + r)^n`
        },
        {
          text: "毎期首に一定額 P を積み立てると、k 回目の積立金は (n − k + 1) 期運用される。",
          math: tex`S_n = P(1+r)^n + P(1+r)^{n-1} + \cdots + P(1+r)`
        },
        {
          text: "初項 P(1+r)、公比 (1+r)、項数 n の等比数列の和の公式を適用する。",
          math: tex`S_n = P(1+r)\frac{(1+r)^n - 1}{(1+r) - 1} = P(1+r)\frac{(1+r)^n - 1}{r}`
        }
      ],
      example: {
        question: "元金 100 万円を年利 2% の 1 年複利で 3 年間預けたときの元利合計を求めよ。",
        math: tex`\begin{aligned} A_3 &= 100 \times (1 + 0.02)^3 \\ &= 100 \times 1.061208 = 106.1208\text{（万円）} \end{aligned}`,
        answer: "106.1208 万円（1,061,208 円）"
      },
      keywords: "複利計算 元利合計 積立 成長モデル 等比数列 金融 数学と社会生活"
    },
    {
      id: "math-seasonal-moving-average",
      subject: "math",
      level: "high",
      course: "math-b",
      unit: "数学と社会生活",
      title: "移動平均による時系列データの傾向把握",
      formula: tex`M_t = \frac{1}{k}\sum_{j=0}^{k-1} y_{t-j},\qquad \bar{y}_t = \frac{1}{2m+1}\sum_{j=-m}^{m} y_{t+j}`,
      summary: "時系列データの連続する k 個の値の平均をずらしながら計算し、短期のばらつきや季節変動をならして長期的な傾向を読み取る手法。",
      conditions: "周期が k の季節変動（例：曜日変動なら k = 7、四半期なら k = 4）を取り除くには、その周期に一致する幅で移動平均をとる。",
      steps: [
        {
          text: "取り除きたい周期やノイズの大きさに合わせて区間幅 k（例：3 日、7 日、12 か月）を決める。",
          math: tex`k\text{ 項移動平均}`
        },
        {
          text: "連続する k 個のデータ yₜ₋ₖ₊₁, …, yₜ（または中心化なら yₜ₋ₘ, …, yₜ₊ₘ）の算術平均を求める。",
          math: tex`M_t = \frac{y_{t-k+1} + \cdots + y_t}{k}`
        },
        {
          text: "区間を 1 つずつずらして得た移動平均の折れ線と元データを比較し、上昇・下降トレンドや周期のずれを確認する。",
          math: tex`\text{元データ } y_t = \text{傾向成分 } M_t + \text{変動成分}`
        }
      ],
      example: {
        question: "5 日間の売上（万円）が順に 12, 15, 18, 15, 21 であったとき、3 日移動平均を求めよ。",
        math: tex`\begin{aligned} M_3 &= \frac{12 + 15 + 18}{3} = 15 \\ M_4 &= \frac{15 + 18 + 15}{3} = 16 \\ M_5 &= \frac{18 + 15 + 21}{3} = 18 \end{aligned}`,
        answer: "順に 15 万円、16 万円、18 万円"
      },
      keywords: "移動平均 時系列データ トレンド 季節変動 平滑化 予測"
    },
    {
      id: "math-linear-model-residual",
      subject: "math",
      level: "high",
      course: "math-b",
      unit: "数学と社会生活",
      title: "回帰直線と残差・最小二乗法",
      formula: tex`\hat{y} = ax + b,\quad a = \frac{s_{xy}}{s_x^2},\quad b = \bar{y} - a\bar{x},\quad e_i = y_i - \hat{y}_i`,
      summary: "2 変量のデータ (xᵢ, yᵢ) に対し、実測値と予測値の差（残差）の 2 乗和を最小にする直線（回帰直線）を求める最小二乗法の公式。",
      conditions: "sₓ² > 0（x の値がすべて同じではないこと）。回帰直線は必ず平均値の点 (x̄, ȳ) を通り、残差の総和 Σeᵢ は 0 になる。",
      steps: [
        {
          text: "各データ点での残差 eᵢ = yᵢ − (axᵢ + b) の 2 乗和 Q(a, b) = Σ(yᵢ − axᵢ − b)² を定義する。",
          math: tex`Q(a, b) = \sum_{i=1}^{n}(y_i - ax_i - b)^2`
        },
        {
          text: "b について平方完成すると、最小化のためには b = ȳ − a x̄（すなわち直線が (x̄, ȳ) を通ること）が必要になる。",
          math: tex`b = \bar{y} - a\bar{x}`
        },
        {
          text: "これを代入して a の 2 次式として平方完成すると、傾き a = sₓᵧ / sₓ² で残差 2 乗和が最小となる。",
          math: tex`a = \frac{\sum_{i=1}^{n}(x_i - \bar{x})(y_i - \bar{y})}{\sum_{i=1}^{n}(x_i - \bar{x})^2} = \frac{s_{xy}}{s_x^2}`
        }
      ],
      example: {
        question: "4 組のデータ (1, 2), (2, 3), (3, 5), (4, 6) に対し、回帰直線 ŷ = ax + b と x = 3 における残差 e₃ を求めよ。",
        math: tex`\begin{aligned} \bar{x} &= 2.5,\quad \bar{y} = 4 \\ \sum (x_i - \bar{x})^2 &= (-1.5)^2 + (-0.5)^2 + 0.5^2 + 1.5^2 = 5 \\ \sum (x_i - \bar{x})(y_i - \bar{y}) &= (-1.5)(-2) + (-0.5)(-1) + (0.5)(1) + (1.5)(2) = 7 \\ a &= \frac{7}{5} = 1.4,\quad b = 4 - 1.4 \times 2.5 = 0.5 \\ \hat{y}_3 &= 1.4 \times 3 + 0.5 = 4.7,\quad e_3 = 5 - 4.7 = 0.3 \end{aligned}`,
        answer: "回帰直線 ŷ = 1.4x + 0.5、残差 e₃ = 0.3"
      },
      keywords: "回帰直線 最小二乗法 残差 線形モデル 予測 散布図 共分散"
    },
    {
      id: "math-scenario-model",
      subject: "math",
      level: "high",
      course: "math-b",
      unit: "数学と社会生活",
      title: "数理モデル化と仮定の評価・感度分析",
      formula: tex`y = f(x;\,\theta),\qquad \Delta y \approx \frac{\Delta f}{\Delta \theta}\,\Delta \theta`,
      summary: "現実の課題を単純な仮定のもとで数式化し、パラメータ θ を変化させたときの出力への影響（感度）を検証してモデルを改善する枠組み。",
      conditions: "変数の定義域・単位・制約条件を明示し、仮定を変えた複数シナリオを比較して妥当性と限界を確認する。",
      steps: [
        {
          text: "現実の問題から主要変数 x とパラメータ θ（単価・固定費・利率など）を選び、単純な仮定のもとで関係式 y = f(x; θ) を立てる。",
          math: tex`\text{現実の課題} \longrightarrow \text{仮定の設定} \longrightarrow y = f(x;\,\theta)`
        },
        {
          text: "関数や方程式・不等式を解いて最適値や予測値を求め、現実の制約（非負条件や上限など）を満たすか確認する。",
          math: tex`x^*\text{（最適解）の算出と制約条件の確認}`
        },
        {
          text: "仮定のパラメータを θ → θ + Δθ と変化させ、結論がどれほど動くか（感度）を調べてモデルを評価・修正する。",
          math: tex`\Delta y = f(x;\,\theta + \Delta\theta) - f(x;\,\theta)`
        }
      ],
      example: {
        question: "原価 300 円の商品を売価 p 円で売ると販売個数が q = 500 − p（個）と見込まれ、固定費が 6,000 円かかる。利益モデル L(p) = (p − 300)(500 − p) − 6000 の最大利益と、固定費が 2,000 円増えたときの影響を求めよ。",
        math: tex`\begin{aligned} L(p) &= -p^2 + 800p - 150000 - 6000 \\ &= -(p - 400)^2 + 4000 \\ &\text{最大値：}p = 400\text{ 円で } L = 4000\text{ 円} \\ &\text{固定費が } 2000\text{ 円増えると } L_{\text{新}}(p) = -(p - 400)^2 + 2000 \end{aligned}`,
        answer: "最大利益は売価 400 円で 4,000 円。固定費が 2,000 円増えると最適売価は 400 円のまま最大利益が 2,000 円減り 2,000 円になる"
      },
      keywords: "数理モデル化 仮定の評価 感度分析 シナリオ分析 最適化 数学と社会生活"
    }
  );
}

"use strict";
{
  const tex = String.raw;
  (globalThis.FormulaData ??= []).push(
    // =========================================================================
    // 数学：暗算・式と計算・整数（9件）
    // =========================================================================
    {
      id: "math-sup-baseline-product",
      subject: "math",
      level: "middle",
      course: "middle-3",
      unit: "展開と因数分解",
      title: "基準数をそろえる暗算（和と差の積）",
      formula: tex`(N - a)(N + a) = N^2 - a^2`,
      summary: "近い2数の積は、両者の平均 N を基準数に取り、中心からの差 a を使って和と差の積へ直すと素早く暗算できる。",
      conditions: "中心 N からの差 a が等しくなるように分ける。2数の和が偶数のとき平均 N が整数になり、特に計算しやすい。",
      steps: [
        { text: "掛ける2数の平均 N（きりのよい数）を基準に取る。" },
        { text: "2数を N − a と N + a に分解し、(N − a)(N + a) = N² − a² を適用する。", math: tex`98 \times 102 = (100 - 2)(100 + 2) = 100^2 - 2^2` },
        { text: "基準数の2乗から差の2乗を引いて答えを出す。" }
      ],
      example: {
        question: "98 × 102 を和と差の積を使って暗算せよ。",
        math: tex`98 \times 102 = (100 - 2)(100 + 2) = 10000 - 4 = 9996`,
        answer: "9,996。"
      },
      keywords: "基準数 暗算 和と差の積 乗法公式 展開 計算の工夫"
    },
    {
      id: "math-sup-square-ending-5",
      subject: "math",
      level: "middle",
      course: "middle-3",
      unit: "展開と因数分解",
      title: "末尾が5の整数の二乗",
      formula: tex`(10a + 5)^2 = 100a(a + 1) + 25`,
      summary: "1の位が5である正の整数の2乗は、末尾の5を除いた数 a と a+1 の積を百の位以上に並べ、末尾に 25 を付けるだけで求められる。",
      conditions: "正の整数で1の位が5のとき、末尾以外を a（a は0以上の整数）として使う。",
      steps: [
        { text: "末尾が5の整数を 10a + 5 と表し、2乗の公式で展開する。", math: tex`(10a + 5)^2 = 100a^2 + 100a + 25 = 100a(a + 1) + 25` },
        { text: "a(a+1) を計算して100倍し、下2桁に 25 を置く。" }
      ],
      example: {
        question: "85² を公式を使って暗算せよ。",
        math: tex`a = 8 \implies 85^2 = 100 \times 8 \times 9 + 25 = 7225`,
        answer: "7,225。"
      },
      keywords: "末尾が5 二乗 暗算 乗法公式 展開 計算の工夫"
    },
    {
      id: "math-sup-reciprocal-quartic",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "式と証明・複素数",
      title: "相反型四次方程式（x + 1/x の置換）",
      formula: tex`ax^4 + bx^3 + cx^2 + bx + a = 0 \;\xrightarrow{\,t = x + \frac{1}{x}\,}\; a(t^2 - 2) + bt + c = 0`,
      summary: "係数が左右対称な4次方程式（相反方程式）は、x ≠ 0 を確認して両辺を x² で割り、t = x + 1/x と置くことで2次方程式へ帰着できる。",
      conditions: "a ≠ 0 なので x = 0 は解ではない。t から実数 x に戻すには x² − tx + 1 = 0 の判別式 t² − 4 ≧ 0（すなわち |t| ≧ 2）を確認する。",
      steps: [
        { text: "a ≠ 0 より x = 0 は解でないことを確認し、両辺を x² で割る。", math: tex`a\left(x^2 + \frac{1}{x^2}\right) + b\left(x + \frac{1}{x}\right) + c = 0` },
        { text: "t = x + 1/x と置くと x² + 1/x² = t² − 2 となるため、t の2次方程式 a(t² − 2) + bt + c = 0 を解く。" },
        { text: "得られた各 t について x² − tx + 1 = 0 を解き、x の4つの解（実数解・虚数解）を求める。" }
      ],
      example: {
        question: "相反方程式 x⁴ − 5x³ + 8x² − 5x + 1 = 0 の実数解をすべて求めよ。",
        math: tex`\begin{aligned} (t^2 - 2) - 5t + 8 &= 0 \implies (t - 2)(t - 3) = 0 \\ t = 2 &\implies (x - 1)^2 = 0 \implies x = 1 \\ t = 3 &\implies x^2 - 3x + 1 = 0 \implies x = \frac{3 \pm \sqrt{5}}{2} \end{aligned}`,
        answer: "x = 1（重解）, (3 ± √5)/2。"
      },
      keywords: "相反方程式 相反型四次式 対称係数 置換 高次方程式"
    },
    {
      id: "math-sup-even-odd-coeffs",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "式と証明・複素数",
      title: "多項式の偶数次・奇数次の係数和",
      formula: tex`\sum_{k\text{ 偶数}} a_k = \frac{P(1) + P(-1)}{2}, \qquad \sum_{k\text{ 奇数}} a_k = \frac{P(1) - P(-1)}{2}`,
      summary: "多項式 P(x) = a₀ + a₁x + a₂x² + … + aₙxⁿ に x = 1 と x = −1 を代入して足し引きすると、展開せずに偶数次と奇数次の係数和を一括で求められる。",
      conditions: "偶数次の係数和には定数項 a₀（0次）も含まれる。個別の係数を求める場合は二項定理や多項定理を使う。",
      steps: [
        { text: "x = 1 を代入するとすべての係数の和 P(1) = a₀ + a₁ + a₂ + … が得られる。" },
        { text: "x = −1 を代入すると奇数次だけ符号が反転した P(−1) = a₀ − a₁ + a₂ − … が得られる。" },
        { text: "両式を加えて2で割れば偶数次の和、引いて2で割れば奇数次の和になる。" }
      ],
      example: {
        question: "P(x) = (1 + 2x)⁴ を展開したときの偶数次の係数の和を求めよ。",
        math: tex`\frac{P(1) + P(-1)}{2} = \frac{3^4 + (-1)^4}{2} = \frac{81 + 1}{2} = 41`,
        answer: "41。"
      },
      keywords: "係数和 偶数次 奇数次 多項式 二項定理 代入"
    },
    {
      id: "math-sup-last-digit-cycle",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "記数法・合同式",
      title: "末尾の桁と累乗の余りの周期（法10）",
      formula: tex`a^n \bmod 10 \quad\text{（周期 } T \text{ で循環：指数を } T \text{ で割った余りで決定）}`,
      summary: "整数の1の位は10で割った余り（法10）で決まり、累乗 aⁿ の1の位は最大周期4で循環するため、指数を周期で整理すれば巨大な累乗でも即座に求まる。",
      conditions: "1の位が等しいことは数値全体が等しいことを意味しない。指数が周期 T で割り切れる（余り0）ときは、周期の最後（T番目）に対応させる。",
      steps: [
        { text: "底 a の1の位だけを取り出し、a¹, a², a³, a⁴, … の1の位を順に書き出して周期 T を見つける。" },
        { text: "指数 n を周期 T で割った余り r を求める（r = 0 のときは T 番目に対応）。" },
        { text: "周期表の r 番目の数字が求める1の位になる。" }
      ],
      example: {
        question: "7²⁰²⁶ の1の位の数字を求めよ。",
        math: tex`7^1 \equiv 7,\; 7^2 \equiv 9,\; 7^3 \equiv 3,\; 7^4 \equiv 1 \pmod{10} \quad(\text{周期 }4),\qquad 2026 \equiv 2 \pmod{4} \implies 7^{2026} \equiv 9 \pmod{10}`,
        answer: "9。"
      },
      keywords: "1の位 末尾の桁 累乗 周期 法10 合同式 余り"
    },
    {
      id: "math-sup-bezout-identity",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "約数・倍数・互除法",
      title: "ベズーの等式（拡張ユークリッド互除法）",
      formula: tex`\gcd(a, b) = d \implies \exists\, s, t \in \mathbb{Z} \text{ s.t. } as + bt = d`,
      summary: "同時に0でない整数 a, b の最大公約数 d は、必ず整数 s, t を用いた1次結合 as + bt として表せる（ベズーの等式）。一次不定方程式 ax + by = c の解の存在条件の基礎となる。",
      conditions: "a, b は同時に0でない整数、d = gcd(|a|, |b|) > 0。ax + by = c が整数解をもつ必要十分条件は d が c を割り切ること。",
      steps: [
        { text: "ユークリッドの互除法を繰り返し、最後に0でない余りとして d = gcd(a, b) を求める。" },
        { text: "互除法の各割り算の式を「余り = …」の形に直し、下から順に代入（逆戻り代入）して as + bt = d の組 (s, t) を構成する。" },
        { text: "ax + by = c の解を求める際は、c が d の倍数であることを確かめ、両辺を c/d 倍して特殊解を得る。" }
      ],
      example: {
        question: "a = 30, b = 18 について gcd(30, 18) = d とし、30s + 18t = d を満たす整数 (s, t) を1組求めよ。",
        math: tex`30 = 18 \cdot 1 + 12,\quad 18 = 12 \cdot 1 + 6 \implies 6 = 18 - 12 = 18 - (30 - 18) = 30(-1) + 18(2)`,
        answer: "d = 6、(s, t) = (−1, 2)。"
      },
      keywords: "ベズーの等式 拡張ユークリッド互除法 一次不定方程式 最大公約数 整数解"
    },
    {
      id: "math-sup-crt",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "記数法・合同式",
      title: "中国剰余定理（連立合同式）",
      formula: tex`x \equiv r_i \pmod{m_i} \;\;(i=1,\dots,k) \implies x \equiv \sum_{i=1}^{k} r_i M_i u_i \pmod{M} \quad \left(M = \prod m_i,\; M_i = \frac{M}{m_i},\; M_i u_i \equiv 1 \pmod{m_i}\right)`,
      summary: "どの2つも互いに素な法 m₁, …, mₖ に対する連立合同式は、積 M = m₁…mₖ を法としてただ1つの解をもつ。",
      conditions: "法 m₁, …, mₖ ≧ 2 がどの2つを取っても互いに素であること。法が互いに素でない2式では、2つの余りの差が gcd(m₁, m₂) で割り切れることが解の存在条件で、解は lcm(m₁, m₂) を法としてただ1つ。",
      steps: [
        { text: "全体の法 M = m₁m₂…mₖ と、各成分の積 Mᵢ = M/mᵢ を計算する。" },
        { text: "各 i について Mᵢuᵢ ≡ 1 (mod mᵢ) を満たす逆元 uᵢ を求める。" },
        { text: "x ≡ Σ rᵢMᵢuᵢ (mod M) を計算する。各項は対応する法 mᵢ 以外では0になるため、全条件を同時に満たす。" }
      ],
      example: {
        question: "x ≡ 2 (mod 3), x ≡ 3 (mod 5), x ≡ 2 (mod 7) をすべて満たす最小の正の整数 x を求めよ。",
        math: tex`\begin{aligned} M &= 3 \cdot 5 \cdot 7 = 105,\quad M_1 = 35,\; M_2 = 21,\; M_3 = 15 \\ u_1 &= 2\; (35\cdot 2 \equiv 1 \bmod 3),\quad u_2 = 1,\quad u_3 = 1 \\ x &\equiv 2\cdot 35\cdot 2 + 3\cdot 21\cdot 1 + 2\cdot 15\cdot 1 = 233 \equiv 23 \pmod{105} \end{aligned}`,
        answer: "x = 23（一般解は x ≡ 23 (mod 105)）。"
      },
      keywords: "中国剰余定理 連立合同式 逆元 互いに素 整数 合同式"
    },
    {
      id: "math-sup-euler-theorem",
      subject: "math",
      level: "high",
      course: "math-a",
      unit: "記数法・合同式",
      title: "オイラーの定理とトーシェント関数 φ(m)",
      formula: tex`\gcd(a, m) = 1 \implies a^{\varphi(m)} \equiv 1 \pmod{m}, \qquad \varphi(m) = m \prod_{p \mid m}\left(1 - \frac{1}{p}\right)`,
      summary: "1から m までの整数のうち m と互いに素な個数を表すトーシェント関数 φ(m) を用いると、合成数を法とする累乗の余りもフェルマーの小定理と同様に縮小できる。",
      conditions: "m ≧ 2、gcd(a, m) = 1。積は m の相異なる素因数 p すべてにわたる。m が素数 p のとき φ(p) = p − 1 となり、フェルマーの小定理に一致する。",
      steps: [
        { text: "法 m を素因数分解し、φ(m) = m ∏(1 − 1/p) を計算する。" },
        { text: "底 a と法 m が互いに素（gcd(a, m) = 1）であることを確認する。" },
        { text: "指数を φ(m) で割った余りに落とし、a^r (mod m) を計算する。" }
      ],
      example: {
        question: "3⁵⁴ を 35 で割った余りを求めよ。",
        math: tex`\begin{aligned} \varphi(35) &= 35\left(1 - \frac{1}{5}\right)\left(1 - \frac{1}{7}\right) = 24 \\ \gcd(3, 35) &= 1 \implies 3^{24} \equiv 1 \pmod{35} \\ 3^{54} &= (3^{24})^2 \cdot 3^6 \equiv 729 \equiv 29 \pmod{35} \end{aligned}`,
        answer: "29。"
      },
      keywords: "オイラーの定理 トーシェント関数 φ(m) フェルマーの小定理 合成数 合同式"
    },
    {
      id: "math-sup-percent-point",
      subject: "math",
      level: "high",
      course: "math-1",
      unit: "データの分析",
      title: "パーセントポイントと相対変化率",
      formula: tex`\text{差（ポイント）} = B - A, \qquad \text{相対変化率} = \frac{B - A}{A} \times 100\%`,
      summary: "割合が A% から B% に変化したとき、単純な差を「パーセントポイント（ポイント）」、元の割合 A を基準にした増減割合を「相対変化率」として厳密に区別する。",
      conditions: "相対変化率は基準となる A > 0（変更前が0でないこと）が必要。数学・理科・社会・情報のデータ読解すべてで頻出の区別。",
      steps: [
        { text: "割合どうしの引き算 B − A には「％増」ではなく「ポイント（パーセントポイント）増」を用いる。" },
        { text: "元の割合 A に対する伸び率を見るときは、(B − A) ÷ A × 100％ で相対変化率を計算する。" }
      ],
      example: {
        question: "ある割合が 40% から 50% に上昇した。パーセントポイントの差と相対変化率（増加率）をそれぞれ求めよ。",
        math: tex`\text{差} = 50 - 40 = 10\text{ ポイント}, \qquad \text{相対変化率} = \frac{50 - 40}{40} \times 100\% = 25\%`,
        answer: "10ポイント上昇、相対変化率は25%増。"
      },
      keywords: "パーセントポイント ポイント 相対変化率 増加率 データ分析 割合"
    },

    // =========================================================================
    // 数学：図形・座標・指数対数・数列（6件）
    // =========================================================================
    {
      id: "math-sup-reflection-shortest",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "図形と方程式",
      title: "対称移動による折れ線の最短距離",
      formula: tex`AP + PB = AP + PB' \ge AB'`,
      summary: "直線の同じ側にある2点 A, B と直線上の動点 P について、B を直線に関して対称移動した点 B' を取ると、折れ線の長さ AP + PB は線分 AB' の長さ以上となり、交点で最小になる。",
      conditions: "線分 AB' と直線の交点が、P の許される範囲にあることを確認する。P の動ける範囲が線分に限られ交点が範囲外なら、両端を比較する。",
      steps: [
        { text: "直線に対して点 B と対称な点 B' を求める（x軸対称なら y 座標の符号を反転）。" },
        { text: "直線上の任意の点 P に対し PB = PB' なので、AP + PB = AP + PB' ≧ AB'（三角不等式）。" },
        { text: "等号成立は P が線分 AB' と直線の交点に一致するときであり、そのときの長さ AB' が最小値。" }
      ],
      example: {
        question: "A(0, 1), B(4, 3) と x 軸上の点 P について、AP + PB の最小値とそのときの P の座標を求めよ。",
        math: tex`B'(4, -3),\quad AB' = \sqrt{4^2 + (-4)^2} = 4\sqrt{2},\quad \text{直線 }AB': y = -x + 1 \implies P(1, 0)`,
        answer: "最小値 4√2（P(1, 0) のとき）。"
      },
      keywords: "対称移動 反射 折れ線 最短距離 三角不等式 図形と方程式"
    },
    {
      id: "math-sup-shoelace-area",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "図形と方程式",
      title: "靴ひも公式（多角形の座標面積公式）",
      formula: tex`S = \frac{1}{2}\left|\sum_{i=1}^{n}(x_i y_{i+1} - y_i x_{i+1})\right| \qquad (x_{n+1}=x_1,\; y_{n+1}=y_1)`,
      summary: "自己交差しない多角形の頂点座標 (x₁, y₁), …, (xₙ, yₙ) を周に沿って並べるだけで、三角形分割をせずに多角形の面積を一括計算できる。",
      conditions: "頂点は必ず多角形の境界に沿って時計回りまたは反時計回りに並べる（途中で順番を入れ替えない）。最後の頂点の次に最初の頂点を補う。",
      steps: [
        { text: "頂点を周に沿って順に並べ、末尾に最初の頂点 (x₁, y₁) をもう一度書く。" },
        { text: "斜め右下の積 xᵢyᵢ₊₁ の和から、斜め左下の積 yᵢxᵢ₊₁ の和を引く。" },
        { text: "その差の絶対値を 2 で割ると多角形の面積 S が得られる。" }
      ],
      example: {
        question: "4点 (0, 0), (4, 0), (4, 2), (1, 3) を順に結ぶ四角形の面積を求めよ。",
        math: tex`S = \frac{1}{2}\left|(0\cdot 0 + 4\cdot 2 + 4\cdot 3 + 1\cdot 0) - (0\cdot 4 + 0\cdot 4 + 2\cdot 1 + 3\cdot 0)\right| = \frac{|20 - 2|}{2} = 9`,
        answer: "9。"
      },
      keywords: "靴ひも公式 多角形の面積 座標面積 行列式 図形と方程式"
    },
    {
      id: "math-sup-hobson-quad-area",
      subject: "math",
      level: "high",
      course: "math-1",
      unit: "図形の計量",
      title: "四辺と対角線で求める四角形の面積（ホブソン形）",
      formula: tex`S = \frac{1}{4}\sqrt{4p^2 q^2 - (a^2 - b^2 + c^2 - d^2)^2}`,
      summary: "凸四角形 ABCD の4辺 a, b, c, d と2本の対角線 p = AC, q = BD が分かっているとき、内角を求めずに面積を直接算出できる。",
      conditions: "辺は周の順に a = AB, b = BC, c = CD, d = DA。対角線のなす角を θ とすると S = (1/2)pq sinθ と 2AC⃗·BD⃗ = b² + d² − a² − c² = 2pq cosθ を組み合わせて得られる。",
      steps: [
        { text: "対角線ベクトルの内積から 2pq cosθ = b² + d² − a² − c² を導く。" },
        { text: "S = (1/2)pq sinθ の両辺を 4 倍して 2 乗し、sin²θ = 1 − cos²θ を代入する。", math: tex`16S^2 = 4p^2 q^2 - (2pq\cos\theta)^2 = 4p^2 q^2 - (a^2 - b^2 + c^2 - d^2)^2` },
        { text: "平方根を取って 4 で割れば面積 S が得られる。" }
      ],
      example: {
        question: "4辺が順に 4, √5, 3, 2、対角線が √13, √20 である凸四角形の面積を求めよ。",
        math: tex`a^2 - b^2 + c^2 - d^2 = 16 - 5 + 9 - 4 = 16 \implies S = \frac{1}{4}\sqrt{4\cdot 13\cdot 20 - 16^2} = \frac{1}{4}\sqrt{784} = 7`,
        answer: "7。"
      },
      keywords: "四角形の面積 対角線 ホブソン形 ブレートシュナイダー 余弦定理 図形の計量"
    },
    {
      id: "math-sup-parameshvara",
      subject: "math",
      level: "high",
      course: "math-1",
      unit: "図形の計量",
      title: "円に内接する四角形の対角線と外接円半径（パラメーシュヴァラの公式）",
      formula: tex`AC^2 = \frac{(ac+bd)(ad+bc)}{ab+cd},\quad BD^2 = \frac{(ac+bd)(ab+cd)}{ad+bc},\quad R = \frac{\sqrt{(ab+cd)(ac+bd)(ad+bc)}}{4S}`,
      summary: "円に内接する凸四角形 ABCD の4辺 a, b, c, d から、2本の対角線の長さと外接円半径 R を直接求める公式。",
      conditions: "円に内接する凸四角形で辺の順は a = AB, b = BC, c = CD, d = DA。面積 S はブラーマグプタの公式 S = √{(s−a)(s−b)(s−c)(s−d)} で求められる。",
      steps: [
        { text: "対角の和 ∠B + ∠D = 180°（cos D = −cos B）を用い、△ABC と △ADC の余弦定理で AC² を等置して cos B と AC² を求める。" },
        { text: "S = (ab + cd)sin B / 2 と正弦定理 AC = 2R sin B を組み合わせると R = AC(ab + cd)/(4S) が得られる。" },
        { text: "AC を辺の式で置き換えるとパラメーシュヴァラの公式 R = √{(ab+cd)(ac+bd)(ad+bc)}/(4S) が完成する。" }
      ],
      example: {
        question: "円に内接する四角形で a = 6, b = 8, c = 8, d = 6（面積 S = 48）のとき、AC, BD と外接円半径 R を求めよ。",
        math: tex`\begin{aligned} AC^2 &= \frac{(48+48)(36+64)}{48+48} = 100 \implies AC = 10 \\ BD^2 &= \frac{96\cdot 96}{100} \implies BD = \frac{48}{5}, \qquad R = \frac{10 \cdot 96}{4 \cdot 48} = 5 \end{aligned}`,
        answer: "AC = 10, BD = 48/5, R = 5（トレミーの定理 AC·BD = 96 = ac+bd でも検算できる）。"
      },
      keywords: "パラメーシュヴァラの公式 円に内接する四角形 対角線 外接円半径 ブラーマグプタ トレミー"
    },
    {
      id: "math-sup-doubling-time",
      subject: "math",
      level: "high",
      course: "math-2",
      unit: "指数・対数関数",
      title: "元本が倍になるまでの期間（倍増期間）",
      formula: tex`(1 + r)^t = 2 \iff t = \frac{\ln 2}{\ln(1 + r)} \approx \frac{0.6931}{\ln(1+r)}`,
      summary: "1期ごとに一定割合 r で複利増加するモデルで、元の量の2倍に達するまでの期数 t を対数で正確に求める公式。",
      conditions: "成長率 r > 0 が一定。期末のみ判定する場合は切り上げ。r が小さいときの近似「70の法則 / 72の法則（t ≈ 72/(100r)）」の厳密版。",
      steps: [
        { text: "複利モデル (1 + r)^t = 2 の両辺の自然対数（または常用対数）を取る。", math: tex`t \ln(1 + r) = \ln 2 \implies t = \frac{\ln 2}{\ln(1 + r)}` },
        { text: "期数が整数の期末で初めて2倍以上になる時期を求める場合は、得られた値を切り上げる。" }
      ],
      example: {
        question: "毎期 5%（r = 0.05）で増えるとき、元の2倍に達する連続期数と初めて2倍以上になる期末を求めよ。",
        math: tex`t = \frac{\ln 2}{\ln 1.05} \approx \frac{0.6931}{0.04879} \approx 14.21\text{ 期}`,
        answer: "連続で約14.21期、初めて2倍以上になる期末は15期目。"
      },
      keywords: "倍増期間 複利 元本 対数 72の法則 指数関数 成長モデル"
    },
    {
      id: "math-sup-arithmetico-geometric",
      subject: "math",
      level: "high",
      course: "math-b",
      unit: "数列",
      title: "等差×等比型の和（r 倍してずらして引く）",
      formula: tex`\sum_{k=1}^{n} k r^{k-1} = \frac{1 - (n+1)r^n + n r^{n+1}}{(1 - r)^2} \quad (r \neq 1)`,
      summary: "等差数列と等比数列の積の和は、和 S に公比 r を掛けて1項ずらして引く（(1−r)S を作る）ことで等比数列の和へ帰着できる。",
      conditions: "n は正の整数、r ≠ 1。r = 1 のときは Σk = n(n+1)/2。有限等比和 1 + r + … + rⁿ の両辺を r で微分しても同じ公式が得られる。",
      steps: [
        { text: "S = 1 + 2r + 3r² + … + nrⁿ⁻¹ とおき、両辺に r を掛けた rS を1項ずらして並べる。" },
        { text: "辺々を引くと (1 − r)S = (1 + r + r² + … + rⁿ⁻¹) − nrⁿ となる。", math: tex`(1 - r)S = \frac{1 - r^n}{1 - r} - n r^n = \frac{1 - (n+1)r^n + n r^{n+1}}{1 - r}` },
        { text: "両辺を 1 − r で割れば閉じた式が得られる（S = r + 2r² + … + nrⁿ ならこれに r を掛ける）。" }
      ],
      example: {
        question: "S = 1·2 + 2·2² + 3·2³ を r 倍して引く方法で求めよ。",
        math: tex`(1 - 2)S = (2 + 4 + 8) - 3 \cdot 16 = 14 - 48 = -34 \implies S = 34`,
        answer: "34。"
      },
      keywords: "等差×等比 重み付き等比和 ずらして引く 数列の和 公比"
    },

    // =========================================================================
    // 数学：確率・統計的な推測（7件）
    // =========================================================================
    {
      id: "math-sup-indicator-linearity",
      subject: "math",
      level: "high",
      course: "math-b",
      unit: "統計的な推測",
      title: "指示変数と期待値の線形性（目印の足し算）",
      formula: tex`X = \sum_{k=1}^{n} I_k \;\;(I_k \in \{0, 1\}) \implies E(X) = \sum_{k=1}^{n} E(I_k) = \sum_{k=1}^{n} P(A_k)`,
      summary: "事象 Aₖ が起これば1、起こらなければ0をとる指示変数 Iₖ を導入すると、該当個数 X の期待値は独立性を仮定せず各確率の和で直ちに求められる。",
      conditions: "期待値の加法性 E(X+Y) = E(X)+E(Y) には独立性は不要。ただし分散の加法性 Var(X+Y) = Var(X)+Var(Y) には無相関（共分散0）の確認が必要。",
      steps: [
        { text: "数えたい個数 X を、各対象 k が条件を満たすとき 1・満たさないとき 0 の指示変数 Iₖ の和として表す。" },
        { text: "E(Iₖ) = 1·P(Aₖ) + 0·(1 − P(Aₖ)) = P(Aₖ) を使う。" },
        { text: "期待値の線形性により、各事象が従属であっても E(X) = Σ P(Aₖ) として足し合わせる。" }
      ],
      example: {
        question: "公平なサイコロ3個を振るとき、6の目が出る個数の期待値を指示変数で求めよ。",
        math: tex`E(X) = E(I_1) + E(I_2) + E(I_3) = \frac{1}{6} + \frac{1}{6} + \frac{1}{6} = \frac{1}{2}`,
        answer: "1/2。"
      },
      keywords: "指示変数 期待値の線形性 加法性 確率変数 独立性不要"
    },
    {
      id: "math-sup-covariance-var-sum",
      subject: "math",
      level: "high",
      course: "math-b",
      unit: "統計的な推測",
      title: "共分散と確率変数の和・差の分散",
      formula: tex`\operatorname{Cov}(X, Y) = E(XY) - E(X)E(Y), \qquad \operatorname{Var}(X \pm Y) = \operatorname{Var}(X) + \operatorname{Var}(Y) \pm 2\operatorname{Cov}(X, Y)`,
      summary: "2つの確率変数 X, Y の連動の度合いを共分散 Cov(X, Y) で表し、和 X + Y や差 X − Y の分散を共分散項を含めて正確に計算する。",
      conditions: "X, Y の分散は有限。X と Y が独立なら Cov(X, Y) = 0 となり、和・差ともに Var(X ± Y) = Var(X) + Var(Y) が成り立つ。",
      steps: [
        { text: "共分散の定義 Cov(X, Y) = E[(X − μ_X)(Y − μ_Y)] を展開して E(XY) − E(X)E(Y) を得る。" },
        { text: "Var(X ± Y) = E[((X − μ_X) ± (Y − μ_Y))²] を展開し、交差項 ±2Cov(X, Y) を取り出す。" },
        { text: "独立（または無相関）なら交差項が消え、和でも差でも分散は足し算になる点に注意する。" }
      ],
      example: {
        question: "Var(X) = 4, Var(Y) = 9, Cov(X, Y) = 2 のとき、Var(X + Y) と Var(X − Y) を求めよ。",
        math: tex`\operatorname{Var}(X+Y) = 4 + 9 + 2(2) = 17, \qquad \operatorname{Var}(X-Y) = 4 + 9 - 2(2) = 9`,
        answer: "Var(X + Y) = 17、Var(X − Y) = 9。"
      },
      keywords: "共分散 和の分散 差の分散 独立 確率変数 統計的な推測"
    },
    {
      id: "math-sup-hypergeometric",
      subject: "math",
      level: "high",
      course: "math-b",
      unit: "統計的な推測",
      title: "超幾何分布（非復元抽出の確率・期待値・分散）",
      formula: tex`P(X = k) = \frac{{}_K\mathrm{C}_k \cdot {}_{N-K}\mathrm{C}_{n-k}}{{}_N\mathrm{C}_n}, \qquad E(X) = np, \qquad \operatorname{Var}(X) = np(1-p)\frac{N-n}{N-1}`,
      summary: "有限母集団 N 個のうち K 個が当たりであるとき、元に戻さず（非復元）n 個を取り出したときの当たり個数 X が従う分布。",
      conditions: "p = K/N、N > 1。k の取り得る範囲は max(0, n − (N − K)) ≦ k ≦ min(K, n)。N が n に比べて十分大きいとき二項分布 B(n, p) に近づく。",
      steps: [
        { text: "全取り出し方 ₙCₙ を分母に、当たり K 個から k 個・はずれ N−K 個から n−k 個を選ぶ組の積を分子に置く。" },
        { text: "期待値は復元抽出と同じ E(X) = np になる（指示変数の線形性より）。" },
        { text: "分散は二項分布の分散 np(1−p) に有限母集団補正係数 (N−n)/(N−1) を掛けた値になる。" }
      ],
      example: {
        question: "10個中4個が赤球の袋から3個を元に戻さず取り出すとき、赤球がちょうど2個である確率を求めよ。",
        math: tex`P(X = 2) = \frac{{}_4\mathrm{C}_2 \cdot {}_6\mathrm{C}_1}{{}_{10}\mathrm{C}_3} = \frac{6 \times 6}{120} = \frac{36}{120} = 0.30`,
        answer: "0.30（3/10）。"
      },
      keywords: "超幾何分布 非復元抽出 有限母集団補正 確率分布 期待値 分散"
    },
    {
      id: "math-sup-fpc",
      subject: "math",
      level: "high",
      course: "math-b",
      unit: "統計的な推測",
      title: "有限母集団補正（非復元抽出の標本平均の分散）",
      formula: tex`\operatorname{Var}(\bar{X}) = \frac{\sigma^2}{n} \cdot \frac{N - n}{N - 1}, \qquad \mathrm{SE}(\bar{X}) = \frac{\sigma}{\sqrt{n}}\sqrt{\frac{N - n}{N - 1}}`,
      summary: "大きさ N の有限母集団から n 個を非復元で単純無作為抽出したとき、標本平均 X̄ の分散は復元抽出の σ²/n より (N−n)/(N−1) 倍だけ小さくなる。",
      conditions: "N > 1、母分散 σ² の分母を N とする定義。n = N（全数調査）なら分散は0になり標本平均は母平均と完全に一致する。",
      steps: [
        { text: "復元抽出の分散 σ²/n を基準にする。" },
        { text: "非復元抽出では残り個数が減るため、有限母集団補正係数 (N − n)/(N − 1) を掛ける。" },
        { text: "標準誤差 SE はその平方根を取る。抽出率 n/N が小さい（例：5%未満）ときは補正係数 ≈ 1 と近似できる。" }
      ],
      example: {
        question: "母集団の大きさ N = 101、母標準偏差 σ = 10 から n = 25 個を非復元抽出したときの標本平均の分散と標準誤差を求めよ。",
        math: tex`\operatorname{Var}(\bar{X}) = \frac{100}{25}\cdot\frac{101 - 25}{101 - 1} = 4 \times 0.76 = 3.04, \qquad \mathrm{SE} = \sqrt{3.04} \approx 1.74`,
        answer: "分散 3.04、標準誤差 約1.74。"
      },
      keywords: "有限母集団補正 非復元抽出 標本平均 分散 標準誤差 統計的な推測"
    },
    {
      id: "math-sup-continuity-correction",
      subject: "math",
      level: "high",
      course: "math-b",
      unit: "統計的な推測",
      title: "連続補正（二項分布の正規近似の±0.5補正）",
      formula: tex`P(a \le X \le b) \approx P(a - 0.5 \le Y \le b + 0.5) \qquad \bigl(Y \sim N(np,\; np(1-p))\bigr)`,
      summary: "離散的な整数値のみをとる二項分布 X を連続な正規分布 Y で近似するとき、各整数 k を区間 [k−0.5, k+0.5] の棒グラフとみなして端点を ±0.5 調整し精度を高める。",
      conditions: "a, b は整数。np と n(1−p) が十分に大きいときに用いる。P(X = k) の一点確率も P(k−0.5 ≦ Y ≦ k+0.5) として近似できる。",
      steps: [
        { text: "二項分布 B(n, p) の平均 μ = np と標準偏差 σ = √{np(1−p)} を求める。" },
        { text: "求める確率の範囲 a ≦ X ≦ b の下端を −0.5、上端を +0.5 広げた a−0.5 ≦ Y ≦ b+0.5 に変換する。" },
        { text: "Z = (Y − μ)/σ で標準化し、標準正規分布表から確率を読む。" }
      ],
      example: {
        question: "X ~ B(100, 0.5) に対し、連続補正を用いて P(45 ≦ X ≦ 55) を標準正規分布 Z の確率で表せ。",
        math: tex`\mu = 50,\; \sigma = 5 \implies P(44.5 \le Y \le 55.5) = P(-1.1 \le Z \le 1.1)`,
        answer: "P(−1.1 ≦ Z ≦ 1.1)（約 0.7287）。"
      },
      keywords: "連続補正 二項分布 正規近似 標準正規分布 統計的な推測"
    },
    {
      id: "math-sup-pvalue-errors",
      subject: "math",
      level: "high",
      course: "math-b",
      unit: "統計的な推測",
      title: "有意水準・p値・第1種と第2種の誤り",
      formula: tex`p\text{値} \le \alpha \implies H_0\text{ を棄却},\qquad \alpha = P(\text{第1種の誤り}),\quad \beta = P(\text{第2種の誤り})`,
      summary: "仮説検定の判断基準となる有意水準 α と観測結果の珍しさを示す p 値の関係、および検定に伴う2種類の誤り（第1種・第2種）の定義を整理する。",
      conditions: "有意水準 α はデータを見る前に事前に定める。p 値は「帰無仮説 H₀ が正しい確率」ではなく「H₀ のもとで観測値と同程度以上に極端な統計量が出る確率」。",
      steps: [
        { text: "帰無仮説 H₀ と対立仮説 H₁、および棄却基準の有意水準 α（例：0.05 や 0.01）を事前に設定する。" },
        { text: "H₀ のもとで観測された検定統計量と同程度以上に極端な値が生じる確率（p 値）を計算し、p ≦ α なら H₀ を棄却する。" },
        { text: "真の H₀ を誤って棄却するのが「第1種の誤り（確率 α）」、偽の H₀ を棄却し損ねるのが「第2種の誤り（確率 β）」、1 − β を検出力という。" }
      ],
      example: {
        question: "有意水準 α = 0.05 の片側検定で p = 0.032 を得た。判定結果と、もし実際には H₀ が正しかった場合に起きている誤りの種類を答えよ。",
        answer: "p = 0.032 ≦ 0.05 なので帰無仮説 H₀ を棄却する。実際には H₀ が真だった場合、これは「第1種の誤り（あわてものの誤り）」に当たる。"
      },
      keywords: "有意水準 p値 第1種の誤り 第2種の誤り 検出力 帰無仮説 仮説検定"
    },
    {
      id: "math-sup-t-confidence-interval",
      subject: "math",
      level: "high",
      course: "math-b",
      unit: "統計的な推測",
      title: "母平均の t 信頼区間（母標準偏差未知）",
      formula: tex`\bar{X} - t^*\frac{S}{\sqrt{n}} \le \mu \le \bar{X} + t^*\frac{S}{\sqrt{n}}, \qquad S^2 = \frac{1}{n-1}\sum_{i=1}^{n}(X_i - \bar{X})^2`,
      summary: "正規母集団からの標本で母標準偏差 σ が未知のとき、不偏標準偏差 S と自由度 n−1 の t 分布の臨界値 t* を用いて母平均 μ の信頼区間を構成する。",
      conditions: "独立な正規標本で n ≧ 2。t* は自由度 n − 1 の t 分布の上側 α/2 分位点。n が大きくなるにつれ t 分布は標準正規分布に近づく。",
      steps: [
        { text: "標本平均 X̄ と不偏分散 S² = Σ(Xᵢ − X̄)² / (n − 1) および不偏標準偏差 S を計算する。" },
        { text: "自由度 df = n − 1、信頼係数 1 − α に対応する t 分布表の上側 α/2 点 t* を読む。" },
        { text: "X̄ ± t* · S / √n を計算して母平均 μ の信頼区間を得る。" }
      ],
      example: {
        question: "正規標本 n = 9 で X̄ = 50.0, S = 6.0 を得た。自由度 8 の t 分布の上側 2.5% 点 t* = 2.306 として 95% 信頼区間を求めよ。",
        math: tex`50.0 \pm 2.306 \times \frac{6.0}{\sqrt{9}} = 50.0 \pm 4.612 \implies [45.39,\; 54.61]`,
        answer: "45.39 ≦ μ ≦ 54.61。"
      },
      keywords: "t信頼区間 t分布 不偏分散 自由度 母標準偏差未知 統計的な推測"
    },

    // =========================================================================
    // 数学：微分・積分（数Ⅲ）（4件）
    // =========================================================================
    {
      id: "math-sup-linear-approx",
      subject: "math",
      level: "high",
      course: "math-3",
      unit: "微分法（数Ⅲ）",
      title: "接線による1次近似式（微小変化の見積もり）",
      formula: tex`f(a + h) \approx f(a) + f'(a)h \qquad (|h| \ll 1)`,
      summary: "点 x = a での接線を用いて、a の近くでの関数値 f(a + h) の変化を 1 次式で簡潔に見積もる公式。",
      conditions: "f が x = a で微分可能で、変化量 h が十分小さいときの近似。厳密な誤差評価には2階導関数（テイラーの定理）など追加条件が必要。",
      steps: [
        { text: "基準点 a での値 f(a) と導関数 f'(a) を計算する。" },
        { text: "x = a での接線 y = f(a) + f'(a)(x − a) に x = a + h を代入し、f(a + h) ≈ f(a) + f'(a)h を得る。" },
        { text: "よく使う例：√(1+h) ≈ 1 + h/2、(1+h)ⁿ ≈ 1 + nh、sin h ≈ h、eʰ ≈ 1 + h。" }
      ],
      example: {
        question: "f(x) = √x の x = 100 における1次近似を用いて √101 の近似値を求めよ。",
        math: tex`f'(x) = \frac{1}{2\sqrt{x}},\quad f'(100) = \frac{1}{20} \implies \sqrt{101} \approx 10 + \frac{1}{20}\cdot 1 = 10.05`,
        answer: "約 10.05（真の値は約 10.04988）。"
      },
      keywords: "1次近似 一次近似 接線 微分 微小変化 線形近似 数Ⅲ"
    },
    {
      id: "math-sup-simpson-rule",
      subject: "math",
      level: "high",
      course: "math-3",
      unit: "積分法・体積（数Ⅲ）",
      title: "シンプソンの公式（放物線による数値積分）",
      formula: tex`\int_{a}^{b} f(x)\,dx \approx \frac{b - a}{6}\left\{f(a) + 4f\!\left(\frac{a+b}{2}\right) + f(b)\right\}`,
      summary: "積分区間の両端と中点の3点の値から定積分を高精度に近似する公式。3次以下の多項式では厳密に一致し、計算の検算にも絶大な威力を発揮する。",
      conditions: "一般の連続関数には近似式。区間を等分割する複合シンプソン公式では偶数個の小区間を使う。",
      steps: [
        { text: "区間 [a, b] の両端 a, b と中点 m = (a + b)/2 における関数値 f(a), f(m), f(b) を求める。" },
        { text: "重み 1 : 4 : 1 で加重平均 [f(a) + 4f(m) + f(b)] / 6 を作り、区間幅 (b − a) を掛ける。" },
        { text: "3次以下の整式の定積分や角柱・角錐・球の体積（断面積が3次以下）では厳密値を与える。" }
      ],
      example: {
        question: "シンプソンの公式で ∫[0, 2] x³ dx を計算し、厳密値と一致することを確認せよ。",
        math: tex`\frac{2 - 0}{6}\bigl(0^3 + 4\cdot 1^3 + 2^3\bigr) = \frac{2}{6}(0 + 4 + 8) = 4`,
        answer: "4（厳密値 [x⁴/4]₀² = 4 と一致）。"
      },
      keywords: "シンプソンの公式 数値積分 定積分 検算 3次多項式 積分法"
    },
    {
      id: "math-sup-lhopital",
      subject: "math",
      level: "high",
      course: "math-3",
      unit: "関数と極限",
      title: "ロピタルの定理（不定形の極限）［発展］",
      formula: tex`\lim_{x \to a}\frac{f(x)}{g(x)} = \lim_{x \to a}\frac{f'(x)}{g'(x)} \qquad \left(\frac{0}{0},\;\frac{\pm\infty}{\pm\infty}\text{ 型}\right)`,
      summary: "分子・分母がともに0またはともに±∞に近づく不定形の商の極限を、分子・分母をそれぞれ微分した比の極限として求める発展定理（検算にも有効）。",
      conditions: "a の近傍（a を除く）で f, g が微分可能かつ g'(x) ≠ 0、さらに右辺の極限が存在する（または ±∞ に発散する）こと。0·∞ や ∞−∞ 型は先に商の形へ変形する。高校入試・大学入試の記述答案では微分の定義やマクローリン展開で示すのが安全。",
      steps: [
        { text: "まず 0/0 型または ∞/∞ 型の不定形であることを必ず確認する（不定形でないと誤答になる）。" },
        { text: "分子 f(x) と分母 g(x) をそれぞれ単独に微分する（商の微分公式ではない点に注意）。" },
        { text: "f'(x)/g'(x) の極限が存在すれば、それが元の極限値と一致する。" }
      ],
      example: {
        question: "lim[x→0] (eˣ − 1)/x をロピタルの定理で確認せよ。",
        math: tex`\frac{0}{0}\text{ 型} \implies \lim_{x\to 0}\frac{(e^x - 1)'}{(x)'} = \lim_{x\to 0}\frac{e^x}{1} = 1`,
        answer: "1（微分の定義 f'(0) からも直接求められる）。"
      },
      keywords: "ロピタルの定理 不定形 極限 微分 発展 検算 数Ⅲ"
    },
    {
      id: "math-sup-leibniz-integral",
      subject: "math",
      level: "high",
      course: "math-3",
      unit: "積分法・体積（数Ⅲ）",
      title: "変数を含む定積分の微分公式（ライプニッツの積分則）",
      formula: tex`\frac{d}{dx}\int_{u(x)}^{v(x)} g(x, t)\,dt = g(x, v(x))v'(x) - g(x, u(x))u'(x) + \int_{u(x)}^{v(x)} \frac{\partial g}{\partial x}(x, t)\,dt`,
      summary: "被積分関数 g(x, t) の中にも微分変数 x が含まれ、かつ上下端も x の関数である定積分を一括で微分する一般公式。",
      conditions: "u(x), v(x) が微分可能で、g(x, t) と偏導関数 ∂g/∂x が積分を含む領域で連続であること。高校範囲では x を積分の外へくくり出して積の微分を使う手順と完全に一致する。",
      steps: [
        { text: "上端の微分寄与 g(x, v(x))v'(x) から下端の微分寄与 g(x, u(x))u'(x) を引く。" },
        { text: "さらに被積分関数 g(x, t) を t を定数とみなして x で偏微分した積分項を加える。" }
      ],
      example: {
        question: "F(x) = ∫[0, x] (x + t) dt の導関数 F'(x) をライプニッツの積分則で求めよ。",
        math: tex`F'(x) = (x + x)\cdot 1 - (x + 0)\cdot 0 + \int_{0}^{x} 1\,dt = 2x + x = 3x`,
        answer: "F'(x) = 3x（直接積分すると F(x) = 3x²/2 より一致）。"
      },
      keywords: "ライプニッツの積分則 定積分で表された関数の微分 偏微分 積分法 数Ⅲ"
    },

    // =========================================================================
    // 物理：力学・流体・電気（5件）
    // =========================================================================
    {
      id: "physics-sup-harmonic-avg-speed",
      subject: "physics",
      level: "high",
      course: "physics-basic",
      unit: "運動の表し方と法則",
      title: "等距離往復の平均の速さ（調和平均）",
      formula: tex`\bar{v} = \frac{2v_1 v_2}{v_1 + v_2}`,
      summary: "同じ距離 L を往路 v₁、復路 v₂ の速さで往復したときの平均の速さは、単純平均 (v₁+v₂)/2 ではなく調和平均 2v₁v₂/(v₁+v₂) になる。",
      conditions: "v₁, v₂ > 0、往路と復路の距離が等しく休憩時間がない場合。休憩があれば分母の全時間に加える。距離が異なる場合は全距離 ÷ 全時間で求める。",
      steps: [
        { text: "片道の距離を L とおくと、往路の時間は L/v₁、復路の時間は L/v₂。" },
        { text: "平均の速さは全距離 2L を全時間 L/v₁ + L/v₂ で割って求める。", math: tex`\bar{v} = \frac{2L}{\frac{L}{v_1} + \frac{L}{v_2}} = \frac{2v_1 v_2}{v_1 + v_2}` },
        { text: "v₁ ≠ v₂ のとき必ず算術平均 (v₁+v₂)/2 より小さい（遅い側により長い時間を使うため）。" }
      ],
      example: {
        question: "同じ道を往路 60 km/h、復路 40 km/h で往復したときの平均の速さを求めよ。",
        math: tex`\bar{v} = \frac{2 \times 60 \times 40}{60 + 40} = \frac{4800}{100} = 48\;\mathrm{km/h}`,
        answer: "48 km/h（50 km/h ではない点に注意）。"
      },
      keywords: "平均の速さ 調和平均 往復 等距離 運動の表し方 物理基礎"
    },
    {
      id: "physics-sup-parallel-resistors",
      subject: "physics",
      level: "high",
      course: "physics-basic",
      unit: "電気・磁気とエネルギー（基礎）",
      title: "抵抗2本の並列合成（和分の積）",
      formula: tex`R = \frac{R_1 R_2}{R_1 + R_2}, \qquad R = \frac{R_0}{n}\;\text{（同じ抵抗 }R_0\text{ が }n\text{ 本並列）}`,
      summary: "2本の抵抗 R₁, R₂ を並列に接続したときの合成抵抗は「和分の積」で一発で出せる。同じ抵抗 R₀ が n 本並列なら R₀/n。",
      conditions: "対象の抵抗が同じ2端子間に並列接続されていること。正の抵抗2本の合成抵抗は必ず元のどちらの抵抗よりも小さくなる。",
      steps: [
        { text: "並列合成の逆数式 1/R = 1/R₁ + 1/R₂ の右辺を通分する。", math: tex`\frac{1}{R} = \frac{R_1 + R_2}{R_1 R_2} \implies R = \frac{R_1 R_2}{R_1 + R_2}` },
        { text: "3本以上並列のときは2本ずつ和分の積を繰り返すか、逆数の和を取る。" }
      ],
      example: {
        question: "6 Ω と 3 Ω の抵抗を並列に接続したときの合成抵抗を求めよ。",
        math: tex`R = \frac{6 \times 3}{6 + 3} = \frac{18}{9} = 2\;\Omega`,
        answer: "2 Ω。"
      },
      keywords: "並列抵抗 和分の積 合成抵抗 オームの法則 電気回路"
    },
    {
      id: "physics-sup-voltage-divider",
      subject: "physics",
      level: "high",
      course: "physics-basic",
      unit: "電気・磁気とエネルギー（基礎）",
      title: "直列抵抗の分圧公式（電圧の抵抗比配分）",
      formula: tex`V_1 = V\frac{R_1}{R_1 + R_2}, \qquad V_2 = V\frac{R_2}{R_1 + R_2}`,
      summary: "直列につながれた抵抗 R₁, R₂ に全電圧 V をかけると、共通の電流が流れるため各抵抗の電圧降下は抵抗の比に比例して分配される。",
      conditions: "同じ電流が流れ、取り出し点に別の負荷抵抗が接続されていない場合。負荷をつなぐときは負荷との並列合成抵抗で再計算する。",
      steps: [
        { text: "直列回路の全電流は I = V / (R₁ + R₂)。" },
        { text: "各抵抗の電圧降下は Vₖ = I Rₖ = V · Rₖ / (R₁ + R₂) となる。" }
      ],
      example: {
        question: "電源電圧 12 V に R₁ = 2 kΩ と R₂ = 4 kΩ を直列接続したとき、R₂ にかかる電圧を求めよ。",
        math: tex`V_2 = 12 \times \frac{4}{2 + 4} = 8\;\mathrm{V}`,
        answer: "8 V。"
      },
      keywords: "分圧 直列抵抗 電圧降下 抵抗の比 オームの法則 電気回路"
    },
    {
      id: "physics-sup-continuity-equation",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "平面運動・剛体・運動量",
      title: "体積流量と連続の式（流体の保存則）",
      formula: tex`Q = Av, \qquad A_1 v_1 = A_2 v_2`,
      summary: "管の断面を単位時間あたりに通過する流体の体積（体積流量 Q）は断面積 A と流速 v の積で表され、非圧縮性定常流では管が細いほど流速が速くなる。",
      conditions: "A は断面積 [m²]、v は断面に垂直な流速成分の面積平均 [m/s]、Q の単位は m³/s。非圧縮性（密度一定）で定常・分岐のない流れに適用。",
      steps: [
        { text: "微小時間 Δt の間に断面 A を通過する流体の体積は ΔV = A(vΔt) なので、流量 Q = ΔV/Δt = Av。" },
        { text: "途中で流体が湧き出たり消えたりしない（質量保存）かつ密度一定なら、どの断面でも流量が等しく A₁v₁ = A₂v₂。" }
      ],
      example: {
        question: "断面積 4.0 cm² の管を速さ 1.5 m/s で流れる水が、断面積 1.5 cm² の細い部分に入るときの流速を求めよ。",
        math: tex`v_2 = v_1 \frac{A_1}{A_2} = 1.5 \times \frac{4.0}{1.5} = 4.0\;\mathrm{m/s}`,
        answer: "4.0 m/s。"
      },
      keywords: "体積流量 連続の式 流体力学 断面積 流速 非圧縮性"
    },
    {
      id: "physics-sup-bernoulli",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "平面運動・剛体・運動量",
      title: "ベルヌーイの定理（流体のエネルギー保存則）",
      formula: tex`p + \frac{1}{2}\rho v^2 + \rho g h = \text{一定}`,
      summary: "定常・非粘性・非圧縮性の流れの同じ流線上では、静圧 p、動圧 (1/2)ρv²、位置圧 ρgh の和が一定に保たれる。流速が速いほど静圧は低くなる。",
      conditions: "定常流・非粘性・非圧縮性（密度 ρ 一定）・重力加速度 g 一定の同一流線上。各項の単位は Pa（= J/m³：単位体積あたりのエネルギー）。",
      steps: [
        { text: "流体の単位体積あたりの運動エネルギー (1/2)ρv²、重力位置エネルギー ρgh、圧力による仕事 p の和が保存される。" },
        { text: "水平管（h 一定）では連続の式と組み合わせ、管が細い箇所は v が大きく静圧 p が低下する。" },
        { text: "タンクの側面小孔からの流出速度（トリチェリの定理 v = √(2gh)）もベルヌーイの定理から直接導ける。" }
      ],
      example: {
        question: "水平な管を水（ρ = 1000 kg/m³）が流れ、流速が 2 m/s から 4 m/s へ増したとき、静圧はどれだけ変化するか。",
        math: tex`\Delta p = -\frac{1}{2}\rho (v_2^2 - v_1^2) = -500(16 - 4) = -6000\;\mathrm{Pa}`,
        answer: "6,000 Pa（6.0 kPa）低下する。"
      },
      keywords: "ベルヌーイの定理 静圧 動圧 流線 流体力学 エネルギー保存 トリチェリ"
    },

    // =========================================================================
    // 化学：濃度・平衡・電気化学・極希薄pH（4件）
    // =========================================================================
    {
      id: "chemistry-sup-mass-percent-mix",
      subject: "chemistry",
      level: "high",
      course: "chemistry-basic",
      unit: "物質量と溶液・量的関係",
      title: "質量パーセント濃度の混合（溶液質量による加重平均）",
      formula: tex`C = \frac{m_1 C_1 + m_2 C_2}{m_1 + m_2}`,
      summary: "同じ溶質の溶液1・2を混ぜたときの質量パーセント濃度 C は、それぞれの溶液全体の質量 m₁, m₂ で重み付けした加重平均で求められる。",
      conditions: "混合による化学反応・蒸発・析出がない場合。体積しか与えられないときは密度 d から質量 m = dV へ換算してから使う。",
      steps: [
        { text: "各溶液に含まれる溶質の質量 m₁(C₁/100) と m₂(C₂/100) を足し合わせる。" },
        { text: "混合後の溶液全体の質量 m₁ + m₂ で割り、100 を掛けて濃度 C を求める。" }
      ],
      example: {
        question: "5% の食塩水 100 g と 20% の食塩水 200 g を混ぜたときの質量パーセント濃度を求めよ。",
        math: tex`C = \frac{100 \times 5 + 200 \times 20}{100 + 200} = \frac{4500}{300} = 15\%`,
        answer: "15%。"
      },
      keywords: "質量パーセント濃度 混合 加重平均 溶液 溶質 化学基礎"
    },
    {
      id: "chemistry-sup-activity-gibbs-q",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "反応速度・化学平衡",
      title: "活量・反応商 Q・平衡定数 K とギブズ自由エネルギー",
      formula: tex`\Delta_r G = \Delta_r G^\circ + RT \ln Q, \qquad \Delta_r G^\circ = -RT \ln K`,
      summary: "基準状態に対する実効濃度（無次元量）である活量から反応商 Q を定義すると、現在の組成での反応の向きは Δ_rG の符号（すなわち Q と K の大小）で厳密に決まる。",
      conditions: "一定温度 T・一定圧力。純固体・純液体の活量は 1。Q < K なら Δ_rG < 0 で正反応側、Q > K なら Δ_rG > 0 で逆反応側へ進み、Q = K で平衡（Δ_rG = 0）。",
      steps: [
        { text: "反応式 aA + bB ⇌ cC + dD に対し、活量を用いた無次元の反応商 Q = (a_C^c a_D^d)/(a_A^a a_B^b) を作る。" },
        { text: "平衡状態（Δ_rG = 0, Q = K）を代入すると Δ_rG° = −RT ln K が導かれる。" },
        { text: "したがって Δ_rG = RT ln(Q/K) となり、Q/K < 1 なら正反応が自発的に進む。" }
      ],
      example: {
        question: "一定温度で平衡定数 K = 4 の反応 A ⇌ B で、現在の反応商が Q = 1 である。反応はどちら向きに進むか。",
        math: tex`Q = 1 < K = 4 \implies \Delta_r G = RT\ln\!\left(\frac{1}{4}\right) < 0`,
        answer: "正反応側（A → B）へ進む。"
      },
      keywords: "活量 反応商 平衡定数 ギブズ自由エネルギー 自発性 化学平衡"
    },
    {
      id: "chemistry-sup-nernst",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "電池と電気分解",
      title: "ネルンストの式（濃度による電池起電力の変化）",
      formula: tex`E = E^\circ - \frac{RT}{zF}\ln Q \;\approx\; E^\circ - \frac{0.05916\,\mathrm{V}}{z}\log_{10} Q \quad (25\,^\circ\mathrm{C})`,
      summary: "標準状態以外の濃度・圧力条件にある電池の起電力 E を、標準起電力 E° と反応商 Q から算出する電気化学の基本式。",
      conditions: "平衡にある電極からなる可逆電池。z は書いた総反応式あたりに移動する電子数、F はファラデー定数（約 96485 C/mol）、Q は総反応の無次元反応商。",
      steps: [
        { text: "電池の可逆仕事 Δ_rG = −zFE と Δ_rG = Δ_rG° + RT ln Q を組み合わせる。" },
        { text: "両辺を −zF で割ると E = E° − (RT/zF) ln Q が得られる。" },
        { text: "25 ℃（298.15 K）で常用対数に換算すると (RT ln 10)/F ≈ 0.05916 V となる。" }
      ],
      example: {
        question: "ダニエル電池（z = 2, E° = 1.10 V）で 25 ℃、Q = [Zn²⁺]/[Cu²⁺] = 100 のときの起電力 E を求めよ。",
        math: tex`E \approx 1.10 - \frac{0.05916}{2}\log_{10} 100 = 1.10 - 0.05916 \approx 1.04\;\mathrm{V}`,
        answer: "約 1.04 V。"
      },
      keywords: "ネルンストの式 起電力 標準電極電位 反応商 ファラデー定数 電池"
    },
    {
      id: "chemistry-sup-dilute-strong-acid-ph",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "電離平衡・溶解度積",
      title: "水の自己電離を含む極希薄な強酸の pH",
      formula: tex`h = c + \frac{K_w}{h} \implies h = \frac{c + \sqrt{c^2 + 4K_w}}{2}`,
      summary: "濃度 10⁻⁷〜10⁻⁸ mol/L 程度の極めて薄い強酸水溶液では、水の自己電離による H⁺ を無視できないため、電荷のつり合いと水のイオン積から2次方程式を解いて pH を求める。",
      conditions: "1価の強酸が完全電離し、他の溶質がなく、希薄溶液で活量をモル濃度で近似できるとする。h = [H⁺]、c は強酸の初濃度、K_w = 1.0×10⁻¹⁴ (25 ℃)。",
      steps: [
        { text: "電気的中性の条件（電荷のつり合い）より [H⁺] = [A⁻] + [OH⁻] = c + [OH⁻]。" },
        { text: "水のイオン積 [H⁺][OH⁻] = K_w より [OH⁻] = K_w / h を代入して h² − ch − K_w = 0 を得る。" },
        { text: "h > 0 の解 h = (c + √(c² + 4K_w))/2 を求め、pH = −log₁₀ h を計算する。" }
      ],
      example: {
        question: "25 ℃ で 1.0 × 10⁻⁸ mol/L の塩酸の [H⁺] と pH を求めよ（単純に pH = 8 にならない理由も確認）。",
        math: tex`h = \frac{1.0\times 10^{-8} + \sqrt{10^{-16} + 4\times 10^{-14}}}{2} \approx 1.05\times 10^{-7}\;\mathrm{mol/L} \implies \mathrm{pH} \approx 6.98`,
        answer: "[H⁺] ≈ 1.05 × 10⁻⁷ mol/L、pH ≈ 6.98（酸を薄めても中性 pH 7 を超えて塩基性にはならない）。"
      },
      keywords: "極希薄 強酸 pH 水の自己電離 水のイオン積 電荷のつり合い 電離平衡"
    },

    // =========================================================================
    // 生物：生態系・個体群（2件）
    // =========================================================================
    {
      id: "biology-sup-ecological-pyramids",
      subject: "biology",
      level: "high",
      course: "biology-basic",
      unit: "植生・バイオーム・生態系",
      title: "個体数・現存量・エネルギーのピラミッド（逆転現象）",
      formula: "【個体数】個体数（寄生・大木で逆転あり） ／ 【現存量】ある時点の生物量（水域の植物プランクトンで逆転あり） ／ 【エネルギー生産量】単位時間あたりの蓄積エネルギー（常に正立）",
      formulaMode: "text",
      summary: "生態系の栄養段階ごとの比較には「個体数」「現存量」「エネルギー生産量」の3種のピラミッドがあり、前二者は条件により逆転し得るが、エネルギーのピラミッドは熱力学法則により常に上位ほど小さい。",
      conditions: "水域では植物プランクトンが急速に増殖・消費される（回転速度が非常に速い）ため、ある瞬間の現存量だけでは動物プランクトンや魚類より少なく「逆転ピラミッド」になることがある。",
      steps: [
        { text: "個体数のピラミッド：1本の大木に多数の昆虫が住む場合や寄生関係では下位より上位の個体数が多くなることがある。" },
        { text: "現存量のピラミッド：ある一時点に存在する乾燥重量などの総量。世代交代が極めて速い植物プランクトンでは逆転し得る。" },
        { text: "エネルギー（生産量）のピラミッド：単位面積・単位時間あたりに蓄積されるエネルギー量。各栄養段階で呼吸熱として失われるため必ず正立する。" }
      ],
      example: {
        question: "海洋の生態系において、現存量のピラミッドでは生産者（植物プランクトン）が一次消費者より小さくなることがあるのに、生態系が維持される理由を説明せよ。",
        answer: "植物プランクトンは寿命が短く増殖・回転速度が非常に速いため、ある瞬間の現存量は少なくても、単位時間あたりのエネルギー生産量（純生産量）は一次消費者の消費量を十分に上回っているから。"
      },
      keywords: "生態系ピラミッド 個体数 現存量 エネルギー生産量 逆転ピラミッド 植物プランクトン"
    },
    {
      id: "biology-sup-chapman-estimator",
      subject: "biology",
      level: "high",
      course: "biology-course",
      unit: "個体群・進化と系統",
      title: "標識再捕法のチャップマン補正",
      formula: tex`\hat{N} = \frac{(M + 1)(C + 1)}{R + 1} - 1`,
      summary: "標識再捕法のリンカーン指数 MC/R は再捕標識数 R が小さいとき過大推定やゼロ除算を起こしやすいため、各値に1を足して引くチャップマン補正により偏りを抑えた個体数推定を行う。",
      conditions: "M は初回に標識して放した数、C は2回目の捕獲総数、R はそのうち標識済みの数。調査期間中の移出入・出生・死亡が少なく、標識が脱落せず、混ざり方と捕獲されやすさに偏りがないことを仮定。",
      steps: [
        { text: "通常の標識再捕式 N ≈ MC/R は、R = 0 で計算不能になり、小標本では平均的に真の N より大きめに偏る。" },
        { text: "チャップマン補正 N̂ = (M+1)(C+1)/(R+1) − 1 を使うと、R = 0 でも有限値が得られ、小標本でのバイアスが大幅に軽減される。" }
      ],
      example: {
        question: "初回に M = 40 匹を標識放流し、2回目に C = 30 匹を捕獲したところ標識個体が R = 4 匹だった。チャップマン補正による推定個体数 N̂ を求めよ。",
        math: tex`\hat{N} = \frac{(40 + 1)(30 + 1)}{4 + 1} - 1 = \frac{41 \times 31}{5} - 1 = 254.2 - 1 = 253.2 \approx 253`,
        answer: "約 253 匹（補正なしの MC/R では 300 匹となる）。"
      },
      keywords: "標識再捕法 チャップマン補正 個体数推定 リンカーン指数 個体群 生物"
    },

    // =========================================================================
    // 地学：太陽・恒星・宇宙（2件）
    // =========================================================================
    {
      id: "earth-sup-parallax-parsec",
      subject: "earth",
      level: "high",
      course: "earth-basic",
      unit: "太陽・恒星・宇宙の構造",
      title: "年周視差とパーセク（pc）",
      formula: tex`d\,[\mathrm{pc}] = \frac{1}{p\,['']}`,
      summary: "地球の公転に伴う恒星の見かけの位置変化の角半振幅を年周視差 p（秒角）といい、p = 1″ となる距離を 1 パーセク（約 3.26 光年）と定義する。",
      conditions: "p は年周視差（秒角：1° = 3600″）。1 pc ≈ 3.26 光年 ≈ 206,265 au ≈ 3.09 × 10¹⁶ m。遠い星ほど年周視差 p は小さい。",
      steps: [
        { text: "地球の公転軌道半径 1 au を底辺とし、恒星までの距離 d を張る角が年周視差 p（半年ごとの最大ずれ角の半分）。" },
        { text: "微小角近似で d [pc] = 1 / p [″] が成り立つ。" },
        { text: "光年へ換算するときは d [pc] × 3.26 を計算する。" }
      ],
      example: {
        question: "年周視差が p = 0.10 秒角である恒星までの距離は何 pc か。またおよそ何光年か。",
        math: tex`d = \frac{1}{0.10} = 10\;\mathrm{pc} \approx 10 \times 3.26 = 32.6\;\text{光年}`,
        answer: "10 pc（約 32.6 光年）。"
      },
      keywords: "年周視差 パーセク pc 光年 恒星の距離 地球の公転 地学基礎"
    },
    {
      id: "earth-sup-distance-modulus",
      subject: "earth",
      level: "high",
      course: "earth-basic",
      unit: "太陽・恒星・宇宙の構造",
      title: "距離指数（見かけの等級・絶対等級）と絶対放射等級",
      formula: tex`m - M = 5\log_{10}\!\left(\frac{d}{10\,\mathrm{pc}}\right) = 5\log_{10} d - 5`,
      summary: "同一波長帯で星間減光を無視できるとき、見かけの等級 m と絶対等級 M の差（距離指数 m − M）から恒星までの距離 d [pc] を求められる。",
      conditions: "絶対等級 M は恒星を距離 10 pc に置いたときの見かけの等級。全波長の放射エネルギー（光度）を表す指標を絶対放射等級（ボロメトリック等級）という。",
      steps: [
        { text: "明るさは距離の2乗に反比例し、5等級の差は明るさ100倍（距離10倍）に対応する。" },
        { text: "距離 10 pc と距離 d の明るさ比 (10/d)² をポグソンの式へ代入して m − M = 5 log₁₀(d / 10 pc) を得る。" },
        { text: "m − M = 0 なら d = 10 pc、m − M = 5 なら d = 100 pc、m − M = 10 なら d = 1,000 pc となる。" }
      ],
      example: {
        question: "見かけの等級 m = 6.0、絶対等級 M = 1.0 の恒星までの距離 d [pc] を求めよ（星間減光は無視）。",
        math: tex`m - M = 5.0 = 5\log_{10}\!\left(\frac{d}{10}\right) \implies \log_{10}\!\left(\frac{d}{10}\right) = 1 \implies d = 100\;\mathrm{pc}`,
        answer: "100 pc（約 326 光年）。"
      },
      keywords: "距離指数 見かけの等級 絶対等級 絶対放射等級 パーセク ポグソン 地学基礎"
    },

    // =========================================================================
    // 地理：人口・食料自給率（2件）
    // =========================================================================
    {
      id: "geo-sup-population-change",
      subject: "geography",
      level: "high",
      course: "geo-basic",
      unit: "人口・都市・村落と生活文化",
      title: "人口の自然増減と社会増減",
      formula: "総人口増減 ＝ 自然増減（出生数 − 死亡数） ＋ 社会増減（転入数 − 転出数）",
      formulaMode: "text",
      summary: "一定期間・一定地域の人口変化は、出生と死亡による「自然増減」と、人の移動（転入と転出）による「社会増減」の2要因の和で分析する。",
      conditions: "同じ期間・地域の統計で比較する（統計によっては調査間の調整項目を含む）。東京都などの大都市圏は自然減でも社会増（転入超過）によって総人口が維持・増加する典型例。",
      steps: [
        { text: "自然増減 = 出生数 − 死亡数：少子高齢化が進む日本では多くの地域で自然減（死亡数 > 出生数）となっている。" },
        { text: "社会増減 = 転入数 − 転出数：進学・就職による若年層の移動や国際移住の影響を受ける。" },
        { text: "総人口増減 = 自然増減 + 社会増減：グラフ読み取り問題では「自然増減はマイナスだが社会増が上回って総人口増」などのパターンを見抜く。" }
      ],
      example: {
        question: "ある都市の1年間の出生数が8,000人、死亡数が11,000人、転入数が25,000人、転出数が20,000人だった。自然増減・社会増減・総人口増減をそれぞれ求めよ。",
        answer: "自然増減 = −3,000人（自然減）、社会増減 = +5,000人（社会増／転入超過）、総人口増減 = +2,000人（増加）。"
      },
      keywords: "自然増減 社会増減 出生数 死亡数 転入超過 転出超過 人口統計 地理総合"
    },
    {
      id: "geo-sup-food-self-sufficiency",
      subject: "geography",
      level: "high",
      course: "geo-inquiry",
      unit: "世界の農林水産業（ホイットルセー）",
      title: "食料自給率と食料国産率（カロリーベース・生産額ベース）",
      formula: "【食料自給率】国内供給に対する純国内生産の割合（輸入飼料分の国産畜産物を除く） ／ 【食料国産率】輸入飼料を用いた国産畜産物も含む割合",
      formulaMode: "text",
      summary: "日本の食料安全保障を測る「総合食料自給率」は輸入飼料に由来する国産畜産物を控除して計算するのに対し、「食料国産率」は飼料の産地を問わず国内生産分をすべて計上する。",
      conditions: "農林水産省の2025年度（令和7年度）概算では、供給熱量（カロリー）ベースで食料自給率37%・食料国産率46%、生産額ベースで食料自給率66%・食料国産率71%。",
      steps: [
        { text: "供給熱量（カロリー）ベース：小麦・大豆・油脂や畜産用飼料の多くを輸入に頼るため値が低くなりやすい（2025年度概算：自給率37%・国産率46%）。" },
        { text: "生産額ベース：単価の高い野菜・果物・国産畜産物・水産物の比率が大きくなるため高くなる（2025年度概算：自給率66%・国産率71%）。" },
        { text: "自給率と国産率の差は、主に輸入トウモロコシ等の飼料に依存する畜産物の寄与を表す。" }
      ],
      example: {
        question: "日本の食料自給率（カロリーベース）が食料国産率より低くなる主な理由と、生産額ベースがカロリーベースより高くなる理由をそれぞれ説明せよ。",
        answer: "食料自給率は輸入飼料で育てた国産畜産物の分を国内生産から差し引くため国産率より低くなる。また生産額ベースはカロリーは低いが単価の高い野菜・果物・畜産物などの寄与が大きいためカロリーベースより高くなる。"
      },
      keywords: "食料自給率 食料国産率 カロリーベース 生産額ベース 輸入飼料 農林水産業 地理"
    }
  );
}

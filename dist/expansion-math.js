"use strict";
(globalThis.FormulaData = globalThis.FormulaData || []).push(
  {
    id: "math-cauchy-schwarz",
    subject: "math",
    level: "high",
    course: "math-2",
    unit: "式と証明・複素数",
    advanced: true,
    title: "コーシー・シュワルツの不等式",
    formula: "(a_1^2 + a_2^2 + \\dots + a_n^2)(b_1^2 + b_2^2 + \\dots + b_n^2) \\ge (a_1 b_1 + a_2 b_2 + \\dots + a_n b_n)^2",
    summary: "2組の実数の2乗の和の積は、対応する積の和の2乗以上になるという基本不等式。2次式の条件つき最大・最小や不等式証明で頻出する。",
    conditions: "すべての実数 a₁, …, aₙ と b₁, …, bₙ に対して成り立つ。等号成立は a₁ = … = aₙ = 0、またはある実数 t が存在してすべての k で bₖ = t aₖ（比 a₁ : a₂ : … : aₙ = b₁ : b₂ : … : bₙ が等しい）のとき。",
    steps: [
      {
        text: "任意の実数 t に対して平方の和 f(t) をつくると、すべての t で f(t) ≥ 0 が成り立つ。",
        math: "f(t) = \\sum_{k=1}^n (a_k t - b_k)^2 = \\left(\\sum_{k=1}^n a_k^2\\right)t^2 - 2\\left(\\sum_{k=1}^n a_k b_k\\right)t + \\left(\\sum_{k=1}^n b_k^2\\right) \\ge 0"
      },
      {
        text: "∑aₖ² = 0 のときはすべての aₖ = 0 なので両辺が 0 となり自明に成り立つ。",
        math: "a_1 = \\dots = a_n = 0 \\implies 0 \\ge 0"
      },
      {
        text: "∑aₖ² > 0 のときは、t の2次関数 f(t) が常に 0 以上であることから判別式 D/4 ≤ 0 が成り立つ。",
        math: "\\frac{D}{4} = \\left(\\sum_{k=1}^n a_k b_k\\right)^2 - \\left(\\sum_{k=1}^n a_k^2\\right)\\left(\\sum_{k=1}^n b_k^2\\right) \\le 0"
      },
      {
        text: "移項すれば不等式が示される。∑aₖ² > 0 の場合、等号成立は f(t) = 0 となる実数 t が存在するとき、すなわちすべての k で bₖ = t aₖ のときである。",
        math: "\\left(\\sum_{k=1}^n a_k^2\\right)\\left(\\sum_{k=1}^n b_k^2\\right) \\ge \\left(\\sum_{k=1}^n a_k b_k\\right)^2"
      }
    ],
    example: {
      question: "実数 x, y, z が x² + y² + z² = 14 を満たすとき、x + 2y + 3z の最大値・最小値と、そのときの (x, y, z) を求めよ。",
      math: "(1^2 + 2^2 + 3^2)(x^2 + y^2 + z^2) \\ge (x + 2y + 3z)^2 \\implies 14\\cdot 14 \\ge (x + 2y + 3z)^2 \\implies -14 \\le x + 2y + 3z \\le 14",
      answer: "最大値 14（x = 1, y = 2, z = 3 のとき）、最小値 −14（x = −1, y = −2, z = −3 のとき）"
    },
    curriculumNote: "高校数学Ⅱ「式と証明」の発展内容。ベクトルでは |a||b| ≥ |a·b| として同じ不等式が幾何的に理解できる。",
    keywords: "コーシー・シュワルツの不等式 コーシーシュワルツ 不等式の証明 最大最小 内積 判別式 発展"
  },
  {
    id: "math-vieta-cubic",
    subject: "math",
    level: "high",
    course: "math-2",
    unit: "式と証明・複素数",
    advanced: true,
    title: "3次方程式の解と係数の関係",
    formula: "\\alpha + \\beta + \\gamma = -\\frac{b}{a}, \\quad \\alpha\\beta + \\beta\\gamma + \\gamma\\alpha = \\frac{c}{a}, \\quad \\alpha\\beta\\gamma = -\\frac{d}{a}",
    summary: "3次方程式の3つの解の基本対称式（和・2積の和・積）を、方程式を直接解かずに係数だけで表す関係式。",
    conditions: "3次方程式 ax³ + bx² + cx + d = 0（a ≠ 0）の3つの解（虚数解・重解を含む）を α, β, γ とする。符号は −, +, − の順に交互に現れる。",
    steps: [
      {
        text: "α, β, γ が3次方程式の解であることから、因数定理により左辺は次のように因数分解される。",
        math: "ax^3 + bx^2 + cx + d = a(x - \\alpha)(x - \\beta)(x - \\gamma)"
      },
      {
        text: "右辺を展開して x の降べきの順に整理する。",
        math: "a\\left\\{x^3 - (\\alpha+\\beta+\\gamma)x^2 + (\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha)x - \\alpha\\beta\\gamma\\right\\}"
      },
      {
        text: "恒等式として x², x, 定数項の係数をそれぞれ比較し、a（≠ 0）で割ると3つの関係式を得る。",
        math: "-a(\\alpha+\\beta+\\gamma)=b, \\quad a(\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha)=c, \\quad -a\\alpha\\beta\\gamma=d"
      }
    ],
    example: {
      question: "3次方程式 x³ − 3x² + 4x − 2 = 0 の3つの解を α, β, γ とするとき、α² + β² + γ² と α³ + β³ + γ³ の値を求めよ。",
      math: "\\alpha+\\beta+\\gamma = 3, \\; \\alpha\\beta+\\beta\\gamma+\\gamma\\alpha = 4, \\; \\alpha\\beta\\gamma = 2; \\quad \\alpha^2+\\beta^2+\\gamma^2 = 3^2 - 2\\cdot 4 = 1, \\quad \\alpha^3+\\beta^3+\\gamma^3 = 3(\\alpha^2+\\beta^2+\\gamma^2) - 4(\\alpha+\\beta+\\gamma) + 6 = 3 - 12 + 6 = -3",
      answer: "α² + β² + γ² = 1、α³ + β³ + γ³ = −3"
    },
    curriculumNote: "高校数学Ⅱ「複素数と方程式」の発展内容。逆に3数 α, β, γ を解にもつ3次方程式を t³ − (α+β+γ)t² + (αβ+βγ+γα)t − αβγ = 0 として作る手法も頻出する。",
    keywords: "3次方程式 解と係数の関係 ヴィエタの公式 対称式 高次方程式 発展"
  },
  {
    id: "math-fermat-little",
    subject: "math",
    level: "high",
    course: "math-a",
    unit: "記数法・合同式",
    advanced: true,
    title: "フェルマーの小定理",
    formula: "a^{p-1} \\equiv 1 \\pmod{p} \\; (\\gcd(a, p) = 1), \\qquad a^p \\equiv a \\pmod{p}",
    summary: "素数 p で割り切れない整数 a を (p − 1) 乗すると p で割った余りが必ず 1 になるという整数論の基本定理。",
    conditions: "p は素数、a は整数とする。第1式は a と p が互いに素（p が a を割り切らない）ときに成立し、第2式は p の倍数を含めすべての整数 a に対して成り立つ。合成数 p には一般には使えない。",
    steps: [
      {
        text: "gcd(a, p) = 1 のとき、p − 1 個の整数 a, 2a, 3a, …, (p−1)a を p で割った余りを調べる。",
        math: "S = \\{a, \\; 2a, \\; 3a, \\; \\dots, \\; (p-1)a\\}"
      },
      {
        text: "1 ≤ i < j ≤ p − 1 で ia ≡ ja (mod p) とすると (j − i)a ≡ 0 (mod p) となるが、p は素数で j − i も a も p の倍数ではないので矛盾する。またいずれも p の倍数ではない。",
        math: "ia \\not\\equiv ja \\pmod{p} \\quad (1 \\le i < j \\le p-1)"
      },
      {
        text: "したがって S の各要素を p で割った余りは 1, 2, …, p − 1 が1回ずつ現れる並べ替えになっている。すべての積をとる。",
        math: "a\\cdot 2a\\cdots (p-1)a \\equiv 1\\cdot 2\\cdots (p-1) \\pmod{p} \\implies a^{p-1}(p-1)! \\equiv (p-1)! \\pmod{p}"
      },
      {
        text: "(p − 1)! と素数 p は互いに素なので両辺を (p − 1)! で割って第1式を得る。さらに両辺に a を掛けると、p | a の場合も含めて第2式が成り立つ。",
        math: "a^{p-1} \\equiv 1 \\pmod{p}, \\qquad a^p \\equiv a \\pmod{p}"
      }
    ],
    example: {
      question: "3¹⁰⁰ を 7 で割った余りを求めよ。",
      math: "3^6 \\equiv 1 \\pmod{7}, \\quad 100 = 6\\cdot 16 + 4 \\implies 3^{100} = (3^6)^{16}\\cdot 3^4 \\equiv 1^{16}\\cdot 81 \\equiv 4 \\pmod{7}",
      answer: "4"
    },
    curriculumNote: "高校数学A「整数の性質」の発展内容。大学入試で使う場合は、直接定理を引用してもよい設問と証明を求められる設問があるため、剰余の並べ替えまたは二項定理による帰納法の証明も押さえておきたい。",
    keywords: "フェルマーの小定理 合同式 素数 余り 剰余 累乗 mod 発展"
  }
);

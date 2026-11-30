"use strict";
{
  globalThis.FormulaDiagrams = globalThis.FormulaDiagrams || {};

  Object.assign(globalThis.FormulaDiagrams, {
    "math-sup-baseline-product": {
      caption: "2数の平均 N を中心に −a と +a に対称配置すると、積は N² − a² に帰着する。",
      shapes: [
        ["text", 240, 20, "基準数 N を中心とした和と差の積", "green", 14, "center"],
        ["line", 40, 95, 440, 95, "muted"],
        ["circle", 120, 95, 6, "amber", "amber"],
        ["circle", 240, 95, 7, "green", "green"],
        ["circle", 360, 95, 6, "blue", "blue"],
        ["text", 120, 74, "N − a (98)", "amber", 13, "center"],
        ["text", 240, 70, "基準 N (100)", "green", 13, "center"],
        ["text", 360, 74, "N + a (102)", "blue", 13, "center"],
        ["arrow", 232, 110, 128, 110, "amber"],
        ["arrow", 248, 110, 352, 110, "blue"],
        ["text", 180, 126, "−a (−2)", "amber", 12, "center"],
        ["text", 300, 126, "+a (+2)", "blue", 12, "center"],
        ["rect", 70, 148, 340, 48, "green", "green-fill"],
        ["text", 240, 165, "(N − a)(N + a) = N² − a²", "green", 14, "center"],
        ["text", 240, 184, "98 × 102 = 100² − 2² = 10,000 − 4 = 9,996", "text", 12, "center"]
      ]
    },

    "math-sup-square-ending-5": {
      caption: "10a+5 の2乗は、上位に a(a+1) を置き、下2桁に 25 を付けるだけ。",
      shapes: [
        ["text", 240, 20, "末尾が5の整数の二乗：(10a + 5)²", "green", 14, "center"],
        ["rect", 50, 46, 150, 56, "blue", "blue-fill"],
        ["text", 125, 65, "十の位以上：a", "blue", 13, "center"],
        ["text", 125, 86, "例：85 → a = 8", "text", 12, "center"],
        ["rect", 280, 46, 150, 56, "amber", "amber-fill"],
        ["text", 355, 65, "一の位：5", "amber", 13, "center"],
        ["text", 355, 86, "5² = 25 を固定", "text", 12, "center"],
        ["arrow", 125, 106, 155, 134, "blue"],
        ["arrow", 355, 106, 325, 134, "amber"],
        ["rect", 60, 138, 195, 58, "blue", "blue-fill"],
        ["text", 157, 158, "a(a + 1) × 100", "blue", 14, "center"],
        ["text", 157, 180, "8 × 9 = 72 → 7200", "text", 12, "center"],
        ["rect", 265, 138, 155, 58, "amber", "amber-fill"],
        ["text", 342, 158, "末尾 25", "amber", 14, "center"],
        ["text", 342, 180, "合体 → 7,225", "green", 13, "center"]
      ]
    },

    "math-sup-reciprocal-quartic": {
      caption: "左右対称の4次方程式は x² で割って t = x + 1/x と置くと2次方程式に落ちる。",
      shapes: [
        ["text", 240, 18, "相反型四次方程式の次数下げ", "green", 13, "center"],
        ["rect", 35, 36, 410, 38, "blue", "blue-fill"],
        ["text", 240, 55, "ax⁴ + bx³ + cx² + bx + a = 0（係数対称：a, b, c, b, a）", "text", 12, "center"],
        ["arrow", 240, 76, 240, 96, "amber"],
        ["text", 330, 86, "÷ x²（x ≠ 0）", "amber", 11, "left"],
        ["rect", 50, 98, 380, 38, "purple", "purple-fill"],
        ["text", 240, 117, "a(x² + 1/x²) + b(x + 1/x) + c = 0", "purple", 13, "center"],
        ["arrow", 240, 138, 240, 158, "green"],
        ["text", 310, 148, "t = x + 1/x,  x² + 1/x² = t² − 2", "green", 11, "left"],
        ["rect", 35, 160, 410, 44, "green", "green-fill"],
        ["text", 240, 175, "a(t² − 2) + bt + c = 0  →  x² − tx + 1 = 0", "green", 13, "center"],
        ["text", 240, 194, "実数解の条件：|t| ≧ 2（判別式 t² − 4 ≧ 0）", "amber", 11, "center"]
      ]
    },

    "math-sup-even-odd-coeffs": {
      caption: "P(1) と P(−1) を足し引きすると、奇数次または偶数次の項が互いに打ち消し合う。",
      shapes: [
        ["text", 240, 18, "P(1) と P(−1) による偶数次・奇数次係数和の抽出", "green", 13, "center"],
        ["rect", 30, 38, 420, 34, "blue", "blue-fill"],
        ["text", 240, 55, "P(1)  =  a₀ + a₁ + a₂ + a₃ + a₄ + …", "blue", 13, "center"],
        ["rect", 30, 80, 420, 34, "amber", "amber-fill"],
        ["text", 240, 97, "P(−1) =  a₀ − a₁ + a₂ − a₃ + a₄ − …", "amber", 13, "center"],
        ["arrow", 140, 118, 125, 142, "green"],
        ["arrow", 340, 118, 355, 142, "purple"],
        ["rect", 24, 146, 206, 56, "green", "green-fill"],
        ["text", 127, 164, "偶数次の和（定数項含む）", "green", 12, "center"],
        ["text", 127, 186, "[P(1) + P(−1)] / 2", "text", 13, "center"],
        ["rect", 250, 146, 206, 56, "purple", "purple-fill"],
        ["text", 353, 164, "奇数次の和", "purple", 12, "center"],
        ["text", 353, 186, "[P(1) − P(−1)] / 2", "text", 13, "center"]
      ]
    },

    "math-sup-last-digit-cycle": {
      caption: "7ⁿ の1の位は 7 → 9 → 3 → 1 の周期4で循環する。指数を4で割った余りで即決定。",
      shapes: [
        ["text", 240, 18, "累乗の1の位の周期（例：7ⁿ mod 10）", "green", 13, "center"],
        ["circle", 150, 108, 52, "dim", "transparent"],
        ["circle", 150, 56, 16, "green", "green-fill"],
        ["text", 150, 56, "7", "green", 14, "center"],
        ["circle", 202, 108, 16, "amber", "amber-fill"],
        ["text", 202, 108, "9", "amber", 14, "center"],
        ["circle", 150, 160, 16, "blue", "blue-fill"],
        ["text", 150, 160, "3", "blue", 14, "center"],
        ["circle", 98, 108, 16, "purple", "purple-fill"],
        ["text", 98, 108, "1", "purple", 14, "center"],
        ["text", 150, 108, "周期 4", "text", 12, "center"],
        ["rect", 252, 46, 204, 134, "blue", "blue-fill"],
        ["text", 354, 66, "指数 n を 4 で割った余り", "blue", 12, "center"],
        ["text", 354, 90, "余り 1 → 7", "green", 12, "center"],
        ["text", 354, 110, "余り 2 → 9（2026 ≡ 2）", "amber", 12, "center"],
        ["text", 354, 130, "余り 3 → 3", "blue", 12, "center"],
        ["text", 354, 150, "余り 0 → 1（周期の最後）", "purple", 12, "center"],
        ["text", 240, 198, "よって 7²⁰²⁶ の1の位は 9", "green", 13, "center"]
      ]
    },

    "math-sup-bezout-identity": {
      caption: "ユークリッドの互除法を逆戻り代入すると、最大公約数 d を as + bt の形に表せる。",
      shapes: [
        ["text", 240, 18, "ベズーの等式：as + bt = gcd(a, b)", "green", 13, "center"],
        ["rect", 26, 40, 194, 118, "blue", "blue-fill"],
        ["text", 123, 58, "① 互除法（下り）", "blue", 12, "center"],
        ["text", 123, 82, "30 = 18 × 1 + 12", "text", 12, "center"],
        ["text", 123, 104, "18 = 12 × 1 + 6", "text", 12, "center"],
        ["text", 123, 126, "12 = 6 × 2 + 0", "muted", 12, "center"],
        ["text", 123, 146, "→ gcd(30, 18) = 6", "green", 12, "center"],
        ["arrow", 224, 98, 254, 98, "amber"],
        ["rect", 258, 40, 198, 118, "amber", "amber-fill"],
        ["text", 357, 58, "② 逆戻り代入（上り）", "amber", 12, "center"],
        ["text", 357, 84, "6 = 18 − 12", "text", 12, "center"],
        ["text", 357, 108, "  = 18 − (30 − 18)", "text", 12, "center"],
        ["text", 357, 134, "  = 30(−1) + 18(2)", "green", 13, "center"],
        ["rect", 34, 170, 412, 34, "green", "green-fill"],
        ["text", 240, 187, "ax + by = c が整数解をもつ ⇔ gcd(a, b) が c を割り切る", "green", 12, "center"]
      ]
    },

    "math-sup-crt": {
      caption: "互いに素な法 m₁, m₂, m₃ の連立合同式は、各成分が他の法で0になる直交基底の和で構成できる。",
      shapes: [
        ["text", 240, 18, "中国剰余定理（CRT）：連立合同式の構成", "green", 13, "center"],
        ["rect", 22, 42, 134, 44, "blue", "blue-fill"],
        ["text", 89, 57, "x ≡ 2 (mod 3)", "blue", 12, "center"],
        ["text", 89, 75, "M₁=35, u₁=2", "text", 11, "center"],
        ["rect", 173, 42, 134, 44, "purple", "purple-fill"],
        ["text", 240, 57, "x ≡ 3 (mod 5)", "purple", 12, "center"],
        ["text", 240, 75, "M₂=21, u₂=1", "text", 11, "center"],
        ["rect", 324, 42, 134, 44, "amber", "amber-fill"],
        ["text", 391, 57, "x ≡ 2 (mod 7)", "amber", 12, "center"],
        ["text", 391, 75, "M₃=15, u₃=1", "text", 11, "center"],
        ["arrow", 89, 88, 170, 120, "blue"],
        ["arrow", 240, 88, 240, 120, "purple"],
        ["arrow", 391, 88, 310, 120, "amber"],
        ["rect", 30, 124, 420, 74, "green", "green-fill"],
        ["text", 240, 144, "x ≡ r₁M₁u₁ + r₂M₂u₂ + r₃M₃u₃ (mod M)", "green", 13, "center"],
        ["text", 240, 166, "2·35·2 + 3·21·1 + 2·15·1 = 233 ≡ 23 (mod 105)", "text", 12, "center"],
        ["text", 240, 186, "解は積 M = 3×5×7 = 105 を法としてただ1つ", "amber", 11, "center"]
      ]
    },

    "math-sup-euler-theorem": {
      caption: "φ(m) は 1〜m のうち m と互いに素な数の個数。合成数の法でも a^φ(m) ≡ 1 (mod m) が成り立つ。",
      shapes: [
        ["text", 240, 18, "オイラーの定理とトーシェント関数 φ(m)", "green", 13, "center"],
        ["rect", 28, 42, 202, 74, "blue", "blue-fill"],
        ["text", 129, 60, "素数 p（フェルマー）", "blue", 12, "center"],
        ["text", 129, 82, "φ(p) = p − 1", "text", 13, "center"],
        ["text", 129, 102, "a^(p−1) ≡ 1 (mod p)", "muted", 11, "center"],
        ["arrow", 234, 79, 256, 79, "amber"],
        ["rect", 260, 42, 194, 74, "green", "green-fill"],
        ["text", 357, 60, "一般の整数 m（オイラー）", "green", 12, "center"],
        ["text", 357, 82, "φ(m) = m ∏(1 − 1/p)", "text", 13, "center"],
        ["text", 357, 102, "a^φ(m) ≡ 1 (mod m)", "green", 11, "center"],
        ["rect", 34, 134, 412, 66, "amber", "amber-fill"],
        ["text", 240, 154, "例：m = 35 = 5 × 7  →  φ(35) = 35(4/5)(6/7) = 24", "amber", 12, "center"],
        ["text", 240, 178, "3⁵⁴ = (3²⁴)² · 3⁶ ≡ 1² · 729 ≡ 29 (mod 35)", "text", 13, "center"]
      ]
    },

    "math-sup-percent-point": {
      caption: "40% → 50% の変化は、差で見ると +10 ポイント、40% を基準にした相対変化率では +25% となる。",
      shapes: [
        ["text", 240, 18, "パーセントポイント（差）と相対変化率（比）", "green", 13, "center"],
        ["rect", 50, 96, 90, 80, "blue", "blue-fill"],
        ["text", 95, 136, "40%", "blue", 15, "center"],
        ["text", 95, 192, "変更前 A", "muted", 11, "center"],
        ["rect", 170, 76, 90, 100, "green", "green-fill"],
        ["text", 215, 126, "50%", "green", 15, "center"],
        ["text", 215, 192, "変更後 B", "muted", 11, "center"],
        ["dash", 50, 96, 260, 96, "amber"],
        ["arrow", 272, 96, 272, 76, "amber"],
        ["rect", 288, 52, 168, 56, "amber", "amber-fill"],
        ["text", 372, 70, "差 = B − A", "amber", 12, "center"],
        ["text", 372, 92, "+10 ポイント", "text", 13, "center"],
        ["rect", 288, 122, 168, 58, "purple", "purple-fill"],
        ["text", 372, 140, "相対変化率 = (B−A)/A", "purple", 11, "center"],
        ["text", 372, 162, "10 / 40 = +25%", "text", 13, "center"]
      ]
    },

    "math-sup-reflection-shortest": {
      caption: "点 B を直線に関して反転した B' を作ると、PB = PB' より折れ線 AP+PB は直線 AB' で最短になる。",
      shapes: [
        ["text", 240, 16, "対称移動による折れ線の最短距離 AP + PB ≧ AB'", "green", 13, "center"],
        ["line", 36, 130, 444, 130, "muted"],
        ["text", 436, 118, "直線 l", "muted", 11, "right"],
        ["circle", 100, 90, 5, "blue", "blue"],
        ["text", 86, 80, "A", "blue", 13, "center"],
        ["circle", 340, 56, 5, "amber", "amber"],
        ["text", 356, 52, "B", "amber", 13, "center"],
        ["circle", 340, 204, 5, "amber", "amber"],
        ["text", 358, 202, "B' (反射)", "amber", 12, "left"],
        ["dash", 340, 56, 340, 204, "dim"],
        ["line", 100, 90, 340, 204, "green"],
        ["circle", 184, 130, 6, "green", "green"],
        ["text", 184, 148, "P (最短点)", "green", 12, "center"],
        ["line", 184, 130, 340, 56, "amber"],
        ["text", 268, 80, "PB = PB'", "amber", 12, "center"]
      ]
    },

    "math-sup-shoelace-area": {
      caption: "頂点を周に沿って並べ、斜め右下の積の和から斜め左下の積の和を引いて2で割る。",
      shapes: [
        ["text", 240, 18, "靴ひも公式：頂点座標だけで多角形の面積を求める", "green", 13, "center"],
        ["path", "M 50 175 L 170 175 L 170 115 L 80 85 Z", "green", "green-fill"],
        ["circle", 50, 175, 4, "blue", "blue"],
        ["circle", 170, 175, 4, "blue", "blue"],
        ["circle", 170, 115, 4, "blue", "blue"],
        ["circle", 80, 85, 4, "blue", "blue"],
        ["text", 46, 192, "(0,0)", "text", 11, "center"],
        ["text", 178, 192, "(4,0)", "text", 11, "center"],
        ["text", 186, 112, "(4,2)", "text", 11, "left"],
        ["text", 76, 70, "(1,3)", "text", 11, "center"],
        ["text", 115, 140, "S = 9", "green", 14, "center"],
        ["rect", 246, 42, 210, 156, "blue", "blue-fill"],
        ["text", 351, 60, "x   y   (周順に並べ先頭を再掲)", "blue", 11, "center"],
        ["text", 320, 84, "0    0", "text", 12, "center"],
        ["text", 320, 104, "4    0", "text", 12, "center"],
        ["text", 320, 124, "4    2", "text", 12, "center"],
        ["text", 320, 144, "1    3", "text", 12, "center"],
        ["text", 320, 164, "0    0", "muted", 12, "center"],
        ["line", 360, 82, 396, 102, "green"],
        ["line", 396, 82, 360, 102, "amber"],
        ["line", 360, 102, 396, 122, "green"],
        ["line", 396, 102, 360, 122, "amber"],
        ["text", 351, 186, "S = |Σxᵢyᵢ₊₁ − Σyᵢxᵢ₊₁| / 2", "green", 12, "center"]
      ]
    },

    "math-sup-hobson-quad-area": {
      caption: "4辺 a, b, c, d と2本の対角線 p, q から、内角を使わずに凸四角形の面積を直接算出できる。",
      shapes: [
        ["text", 240, 18, "ホブソン形：四辺と対角線による四角形の面積", "green", 13, "center"],
        ["path", "M 65 165 L 205 170 L 225 75 L 95 55 Z", "blue", "blue-fill"],
        ["line", 65, 165, 225, 75, "green"],
        ["line", 205, 170, 95, 55, "amber"],
        ["text", 135, 182, "a", "text", 12, "center"],
        ["text", 226, 125, "b", "text", 12, "left"],
        ["text", 160, 56, "c", "text", 12, "center"],
        ["text", 70, 110, "d", "text", 12, "right"],
        ["text", 125, 120, "p", "green", 12, "center"],
        ["text", 166, 118, "q", "amber", 12, "center"],
        ["rect", 256, 52, 204, 134, "green", "green-fill"],
        ["text", 358, 76, "2pq cosθ = b²+d²−a²−c²", "amber", 11, "center"],
        ["text", 358, 104, "S = (1/2)pq sinθ より", "muted", 11, "center"],
        ["text", 358, 134, "S = (1/4)√{4p²q²", "green", 12, "center"],
        ["text", 358, 154, "  − (a²−b²+c²−d²)²}", "green", 12, "center"]
      ]
    },

    "math-sup-parameshvara": {
      caption: "円に内接する四角形では、4辺から対角線 AC, BD と外接円半径 R が一意に決まる。",
      shapes: [
        ["text", 240, 16, "パラメーシュヴァラの公式（内接四角形と外接円）", "green", 13, "center"],
        ["circle", 135, 116, 72, "blue", "transparent"],
        ["path", "M 76 156 L 198 152 L 194 74 L 94 56 Z", "green", "green-fill"],
        ["line", 76, 156, 194, 74, "amber"],
        ["line", 198, 152, 94, 56, "purple"],
        ["line", 135, 116, 194, 74, "blue"],
        ["text", 160, 90, "R", "blue", 12, "center"],
        ["text", 138, 168, "a", "text", 11, "center"],
        ["text", 206, 115, "b", "text", 11, "left"],
        ["text", 145, 56, "c", "text", 11, "center"],
        ["text", 72, 104, "d", "text", 11, "right"],
        ["rect", 232, 46, 228, 146, "blue", "blue-fill"],
        ["text", 346, 68, "対角線 AC² = (ac+bd)(ad+bc)/(ab+cd)", "amber", 10, "center"],
        ["text", 346, 94, "対角線 BD² = (ac+bd)(ab+cd)/(ad+bc)", "purple", 10, "center"],
        ["text", 346, 126, "外接円半径 R：", "blue", 12, "center"],
        ["text", 346, 150, "R = √{(ab+cd)(ac+bd)(ad+bc)} / 4S", "green", 11, "center"],
        ["text", 346, 174, "S はブラーマグプタの公式で算出", "muted", 10, "center"]
      ]
    },

    "math-sup-doubling-time": {
      caption: "複利成長 (1+r)^t が 2 に達する期数は t = ln 2 / ln(1+r)。毎期5%増なら約14.21期。",
      shapes: [
        ["text", 240, 18, "複利の倍増期間：t = ln 2 / ln(1 + r)", "green", 13, "center"],
        ["arrow", 50, 180, 420, 180, "muted"],
        ["arrow", 50, 180, 50, 40, "muted"],
        ["text", 426, 180, "期数 t", "muted", 11, "left"],
        ["text", 44, 34, "倍率", "muted", 11, "center"],
        ["dash", 50, 130, 400, 130, "dim"],
        ["text", 36, 130, "1", "muted", 11, "right"],
        ["dash", 50, 76, 290, 76, "amber"],
        ["text", 36, 76, "2", "amber", 12, "right"],
        ["path", "M 50 130 Q 190 116 290 76 T 400 44", "green", "transparent"],
        ["circle", 290, 76, 5, "amber", "amber"],
        ["dash", 290, 76, 290, 180, "amber"],
        ["text", 290, 196, "t = ln 2 / ln(1+r) ≈ 14.21", "amber", 11, "center"],
        ["text", 360, 114, "r = 5% の例", "green", 12, "center"],
        ["text", 360, 134, "期末判定 → 15期目", "text", 11, "center"]
      ]
    },

    "math-sup-arithmetico-geometric": {
      caption: "和 S に公比 r を掛けて1項右へずらして引くと、中央が単純な等比数列の和になる。",
      shapes: [
        ["text", 240, 18, "等差×等比型の和：r 倍してずらして引く", "green", 13, "center"],
        ["rect", 26, 40, 428, 34, "blue", "blue-fill"],
        ["text", 240, 57, "   S  =  1  +  2r  +  3r²  +  …  +  n rⁿ⁻¹", "blue", 12, "center"],
        ["rect", 26, 82, 428, 34, "amber", "amber-fill"],
        ["text", 240, 99, "  rS  =         1r  +  2r²  +  …  + (n−1)rⁿ⁻¹ + n rⁿ", "amber", 12, "center"],
        ["line", 26, 124, 454, 124, "text"],
        ["rect", 26, 132, 428, 66, "green", "green-fill"],
        ["text", 240, 152, "(1 − r)S = (1 + r + r² + … + rⁿ⁻¹) − n rⁿ", "green", 13, "center"],
        ["text", 240, 178, "S = {1 − (n+1)rⁿ + n rⁿ⁺¹} / (1 − r)²  (r ≠ 1)", "text", 13, "center"]
      ]
    },

    "math-sup-indicator-linearity": {
      caption: "該当すれば1・しなければ0の指示変数の和で表すと、独立性の有無に関係なく期待値は確率の和になる。",
      shapes: [
        ["text", 240, 18, "指示変数と期待値の線形性 E(ΣIₖ) = ΣP(Aₖ)", "green", 13, "center"],
        ["rect", 34, 46, 114, 52, "blue", "blue-fill"],
        ["text", 91, 64, "I₁ ∈ {0, 1}", "blue", 12, "center"],
        ["text", 91, 84, "E(I₁) = P(A₁)", "text", 11, "center"],
        ["text", 164, 72, "+", "muted", 16, "center"],
        ["rect", 182, 46, 114, 52, "purple", "purple-fill"],
        ["text", 239, 64, "I₂ ∈ {0, 1}", "purple", 12, "center"],
        ["text", 239, 84, "E(I₂) = P(A₂)", "text", 11, "center"],
        ["text", 312, 72, "+ … +", "muted", 13, "center"],
        ["rect", 336, 46, 114, 52, "amber", "amber-fill"],
        ["text", 393, 64, "Iₙ ∈ {0, 1}", "amber", 12, "center"],
        ["text", 393, 84, "E(Iₙ) = P(Aₙ)", "text", 11, "center"],
        ["arrow", 240, 104, 240, 128, "green"],
        ["rect", 42, 132, 396, 68, "green", "green-fill"],
        ["text", 240, 152, "該当件数 X = I₁ + I₂ + … + Iₙ", "text", 13, "center"],
        ["text", 240, 174, "E(X) = P(A₁) + P(A₂) + … + P(Aₙ)（独立性不要！）", "green", 13, "center"]
      ]
    },

    "math-sup-covariance-var-sum": {
      caption: "和・差の分散には交差項 ±2Cov(X, Y) が現れる。独立なら Cov = 0 で和も差も分散は足し算になる。",
      shapes: [
        ["text", 240, 18, "共分散と和・差の分散", "green", 13, "center"],
        ["rect", 40, 42, 400, 38, "blue", "blue-fill"],
        ["text", 240, 61, "Cov(X, Y) = E(XY) − E(X)E(Y)", "blue", 13, "center"],
        ["rect", 24, 96, 208, 56, "green", "green-fill"],
        ["text", 128, 114, "和の分散 Var(X + Y)", "green", 12, "center"],
        ["text", 128, 136, "Var(X)+Var(Y) + 2Cov(X,Y)", "text", 11, "center"],
        ["rect", 248, 96, 208, 56, "amber", "amber-fill"],
        ["text", 352, 114, "差の分散 Var(X − Y)", "amber", 12, "center"],
        ["text", 352, 136, "Var(X)+Var(Y) − 2Cov(X,Y)", "text", 11, "center"],
        ["rect", 56, 166, 368, 38, "purple", "purple-fill"],
        ["text", 240, 185, "X, Y が独立なら Cov = 0 → Var(X ± Y) = Var(X) + Var(Y)", "purple", 12, "center"]
      ]
    },

    "math-sup-hypergeometric": {
      caption: "N個（当たりK個・はずれN−K個）から非復元でn個引くとき、当たりk個の確率が超幾何分布。",
      shapes: [
        ["text", 240, 18, "超幾何分布（有限母集団からの非復元抽出）", "green", 13, "center"],
        ["rect", 30, 46, 174, 88, "blue", "blue-fill"],
        ["text", 117, 64, "母集団 N 個", "blue", 12, "center"],
        ["rect", 44, 78, 70, 42, "rose", "rose-fill"],
        ["text", 79, 99, "当たり K", "rose", 11, "center"],
        ["rect", 120, 78, 72, 42, "muted", "transparent"],
        ["text", 156, 99, "はずれ N−K", "text", 10, "center"],
        ["arrow", 208, 90, 250, 90, "amber"],
        ["text", 229, 76, "非復元 n個", "amber", 10, "center"],
        ["rect", 254, 46, 198, 88, "green", "green-fill"],
        ["text", 353, 66, "標本 n 個中 当たり k 個", "green", 12, "center"],
        ["text", 353, 92, "C(K,k)·C(N−K,n−k)", "text", 12, "center"],
        ["line", 280, 102, 426, 102, "text"],
        ["text", 353, 118, "C(N, n)", "text", 12, "center"],
        ["rect", 34, 150, 412, 50, "purple", "purple-fill"],
        ["text", 240, 168, "E(X) = np,   Var(X) = np(1−p) · (N−n)/(N−1)", "purple", 12, "center"],
        ["text", 240, 188, "（p = K/N。復元抽出の分散より有限母集団補正分だけ小さい）", "muted", 11, "center"]
      ]
    },

    "math-sup-fpc": {
      caption: "非復元抽出では標本サイズ n が母集団 N に近づくほど不確かさが減り、n = N で分散は 0 になる。",
      shapes: [
        ["text", 240, 18, "有限母集団補正係数 (N − n) / (N − 1)", "green", 13, "center"],
        ["arrow", 56, 174, 420, 174, "muted"],
        ["arrow", 56, 174, 56, 44, "muted"],
        ["text", 424, 174, "抽出率 n/N", "muted", 11, "left"],
        ["text", 46, 46, "1", "blue", 12, "right"],
        ["text", 46, 174, "0", "muted", 11, "right"],
        ["text", 380, 190, "1 (全数調査)", "green", 11, "center"],
        ["line", 56, 56, 380, 174, "green"],
        ["circle", 56, 56, 5, "blue", "blue"],
        ["circle", 380, 174, 5, "green", "green"],
        ["text", 230, 86, "Var(X̄) = (σ²/n) · (N−n)/(N−1)", "green", 13, "center"],
        ["text", 240, 112, "n/N が小さい → 補正 ≈ 1", "amber", 11, "center"],
        ["text", 280, 134, "n = N → Var(X̄) = 0（母平均と一致）", "blue", 11, "center"]
      ]
    },

    "math-sup-continuity-correction": {
      caption: "離散的な棒 k は区間 [k−0.5, k+0.5] を占めるため、正規近似の端点を ±0.5 広げる。",
      shapes: [
        ["text", 240, 18, "連続補正：P(a ≦ X ≦ b) ≈ P(a−0.5 ≦ Y ≦ b+0.5)", "green", 13, "center"],
        ["line", 40, 168, 440, 168, "muted"],
        ["rect", 110, 118, 44, 50, "dim", "transparent"],
        ["rect", 154, 78, 44, 90, "green", "green-fill"],
        ["rect", 198, 60, 44, 108, "green", "green-fill"],
        ["rect", 242, 78, 44, 90, "green", "green-fill"],
        ["rect", 286, 118, 44, 50, "dim", "transparent"],
        ["path", "M 50 166 C 120 164 165 56 220 56 C 275 56 320 164 390 166", "amber", "transparent"],
        ["dash", 154, 52, 154, 184, "rose"],
        ["dash", 286, 52, 286, 184, "rose"],
        ["text", 176, 182, "a", "text", 11, "center"],
        ["text", 264, 182, "b", "text", 11, "center"],
        ["text", 142, 198, "a−0.5", "rose", 11, "center"],
        ["text", 298, 198, "b+0.5", "rose", 11, "center"]
      ]
    },

    "math-sup-pvalue-errors": {
      caption: "帰無仮説 H₀ の真偽と判定の2×2表で、第1種の誤り（α）と第2種の誤り（β）を区別する。",
      shapes: [
        ["text", 240, 18, "仮説検定の判定と2種類の誤り", "green", 13, "center"],
        ["text", 216, 44, "現実：H₀ が真", "blue", 12, "center"],
        ["text", 374, 44, "現実：H₀ が偽", "purple", 12, "center"],
        ["text", 76, 92, "H₀ を棄却", "amber", 12, "center"],
        ["text", 76, 156, "H₀ を棄却せず", "muted", 11, "center"],
        ["rect", 142, 60, 148, 62, "red", "red-fill"],
        ["text", 216, 82, "第1種の誤り", "red", 13, "center"],
        ["text", 216, 104, "確率 α（有意水準）", "text", 11, "center"],
        ["rect", 300, 60, 148, 62, "green", "green-fill"],
        ["text", 374, 82, "正しい判定", "green", 13, "center"],
        ["text", 374, 104, "検出力 1 − β", "text", 11, "center"],
        ["rect", 142, 128, 148, 62, "blue", "blue-fill"],
        ["text", 216, 150, "正しい判定", "blue", 13, "center"],
        ["text", 216, 172, "確率 1 − α", "text", 11, "center"],
        ["rect", 300, 128, 148, 62, "amber", "amber-fill"],
        ["text", 374, 150, "第2種の誤り", "amber", 13, "center"],
        ["text", 374, 172, "確率 β（見逃し）", "text", 11, "center"]
      ]
    },

    "math-sup-t-confidence-interval": {
      caption: "母標準偏差が未知のときは自由度 n−1 の t 分布（裾がやや広い）を使い X̄ ± t* S/√n を作る。",
      shapes: [
        ["text", 240, 18, "母平均の t 信頼区間（自由度 n − 1）", "green", 13, "center"],
        ["line", 40, 158, 440, 158, "muted"],
        ["path", "M 50 156 C 120 154 170 52 240 52 C 310 52 360 154 430 156", "blue", "blue-fill"],
        ["dash", 140, 58, 140, 158, "amber"],
        ["dash", 340, 58, 340, 158, "amber"],
        ["dash", 240, 52, 240, 158, "green"],
        ["text", 240, 114, "信頼係数 1 − α", "green", 13, "center"],
        ["text", 96, 140, "α/2", "amber", 11, "center"],
        ["text", 384, 140, "α/2", "amber", 11, "center"],
        ["text", 140, 174, "−t*", "amber", 12, "center"],
        ["text", 240, 174, "0 (X̄)", "green", 12, "center"],
        ["text", 340, 174, "+t*", "amber", 12, "center"],
        ["text", 240, 198, "信頼区間：X̄ ± t* · S / √n（S² は不偏分散）", "text", 12, "center"]
      ]
    },

    "math-sup-linear-approx": {
      caption: "x = a の十分近くでは、曲線 y = f(x) を接線 y = f(a) + f'(a)(x − a) で近似できる。",
      shapes: [
        ["text", 240, 18, "接線による1次近似：f(a + h) ≈ f(a) + f'(a)h", "green", 13, "center"],
        ["arrow", 50, 184, 430, 184, "muted"],
        ["arrow", 50, 184, 50, 38, "muted"],
        ["path", "M 70 165 Q 200 72 400 58", "blue", "transparent"],
        ["line", 100, 146, 370, 50, "amber"],
        ["circle", 190, 114, 5, "green", "green"],
        ["circle", 290, 78, 5, "amber", "amber"],
        ["circle", 290, 86, 5, "blue", "blue"],
        ["dash", 190, 114, 190, 184, "dim"],
        ["dash", 290, 78, 290, 184, "dim"],
        ["dash", 190, 114, 290, 114, "dim"],
        ["text", 190, 198, "a", "green", 12, "center"],
        ["text", 290, 198, "a + h", "amber", 12, "center"],
        ["text", 240, 126, "h", "muted", 11, "center"],
        ["text", 346, 72, "接線値 f(a)+f'(a)h", "amber", 11, "left"],
        ["text", 346, 94, "真の値 f(a+h)", "blue", 11, "left"]
      ]
    },

    "math-sup-simpson-rule": {
      caption: "両端 a, b と中点 m の3点を通る放物線で近似する。重み比 1 : 4 : 1 で3次以下は厳密一致。",
      shapes: [
        ["text", 240, 18, "シンプソンの公式（重み 1 : 4 : 1）", "green", 13, "center"],
        ["line", 56, 166, 424, 166, "muted"],
        ["path", "M 96 166 L 96 126 Q 240 44 384 96 L 384 166 Z", "green", "green-fill"],
        ["dash", 240, 72, 240, 166, "amber"],
        ["circle", 96, 126, 5, "blue", "blue"],
        ["circle", 240, 72, 6, "amber", "amber"],
        ["circle", 384, 96, 5, "blue", "blue"],
        ["text", 96, 112, "f(a) ×1", "blue", 12, "center"],
        ["text", 240, 56, "f(m) ×4", "amber", 13, "center"],
        ["text", 384, 82, "f(b) ×1", "blue", 12, "center"],
        ["text", 96, 180, "a", "text", 12, "center"],
        ["text", 240, 180, "m = (a+b)/2", "amber", 11, "center"],
        ["text", 384, 180, "b", "text", 12, "center"],
        ["text", 240, 202, "∫[a,b] f(x)dx ≈ (b−a)/6 · {f(a) + 4f(m) + f(b)}", "green", 12, "center"]
      ]
    },

    "math-sup-lhopital": {
      caption: "0/0 または ∞/∞ の不定形を確認してから、分子・分母をそれぞれ微分した比の極限を取る。",
      shapes: [
        ["text", 240, 18, "ロピタルの定理の手順と必須条件［発展］", "green", 13, "center"],
        ["rect", 24, 48, 126, 68, "amber", "amber-fill"],
        ["text", 87, 70, "① 不定形を確認", "amber", 12, "center"],
        ["text", 87, 94, "0/0 または ∞/∞", "text", 12, "center"],
        ["arrow", 154, 82, 178, 82, "muted"],
        ["rect", 182, 48, 126, 68, "blue", "blue-fill"],
        ["text", 245, 70, "② 分子・分母を", "blue", 12, "center"],
        ["text", 245, 94, "個別に微分 f'/g'", "text", 12, "center"],
        ["arrow", 312, 82, 336, 82, "muted"],
        ["rect", 340, 48, 120, 68, "green", "green-fill"],
        ["text", 400, 70, "③ 極限が存在", "green", 12, "center"],
        ["text", 400, 94, "元の極限と一致", "text", 12, "center"],
        ["rect", 34, 138, 412, 60, "purple", "purple-fill"],
        ["text", 240, 158, "例：lim[x→0] (eˣ − 1)/x  →  0/0 型  →  lim eˣ/1 = 1", "text", 12, "center"],
        ["text", 240, 180, "※ 商の微分 (f/g)' ではない・不定形でない式には適用不可", "rose", 11, "center"]
      ]
    },

    "math-sup-leibniz-integral": {
      caption: "上下端の移動による寄与（端点の値×端点の微分）と、内部の被積分関数の変化（偏微分の積分）の和。",
      shapes: [
        ["text", 240, 18, "ライプニッツの積分則：3つの変化寄与", "green", 13, "center"],
        ["rect", 34, 40, 412, 34, "blue", "blue-fill"],
        ["text", 240, 57, "F(x) = ∫[u(x) → v(x)] g(x, t) dt を x で微分", "blue", 12, "center"],
        ["arrow", 104, 78, 92, 102, "green"],
        ["arrow", 240, 78, 240, 102, "rose"],
        ["arrow", 376, 78, 388, 102, "amber"],
        ["rect", 22, 106, 140, 66, "green", "green-fill"],
        ["text", 92, 126, "+ 上端の寄与", "green", 12, "center"],
        ["text", 92, 150, "g(x, v(x))·v'(x)", "text", 12, "center"],
        ["rect", 170, 106, 140, 66, "rose", "rose-fill"],
        ["text", 240, 126, "− 下端の寄与", "rose", 12, "center"],
        ["text", 240, 150, "g(x, u(x))·u'(x)", "text", 12, "center"],
        ["rect", 318, 106, 140, 66, "amber", "amber-fill"],
        ["text", 388, 126, "+ 内部の偏微分", "amber", 12, "center"],
        ["text", 388, 150, "∫ (∂g/∂x) dt", "text", 12, "center"],
        ["text", 240, 194, "高校範囲では x を積分の外へ出して積の微分でも同じ結果", "muted", 11, "center"]
      ]
    },

    "physics-sup-harmonic-avg-speed": {
      caption: "同じ距離 L の往復では遅い側の所要時間が長くなるため、平均の速さは算術平均より小さい調和平均になる。",
      shapes: [
        ["text", 240, 18, "等距離往復の平均の速さ（調和平均）", "blue", 13, "center"],
        ["circle", 70, 82, 7, "green", "green"],
        ["text", 70, 64, "A", "green", 13, "center"],
        ["circle", 410, 82, 7, "amber", "amber"],
        ["text", 410, 64, "B", "amber", 13, "center"],
        ["arrow", 82, 74, 398, 74, "blue"],
        ["text", 240, 60, "往路：距離 L、速さ v₁ = 60 km/h（時間 L/v₁）", "blue", 11, "center"],
        ["arrow", 398, 94, 82, 94, "amber"],
        ["text", 240, 110, "復路：距離 L、速さ v₂ = 40 km/h（時間 L/v₂）", "amber", 11, "center"],
        ["rect", 50, 132, 380, 66, "blue", "blue-fill"],
        ["text", 240, 154, "平均の速さ v̄ = 2L / (L/v₁ + L/v₂) = 2v₁v₂ / (v₁ + v₂)", "green", 12, "center"],
        ["text", 240, 178, "例：2 × 60 × 40 / (60 + 40) = 48 km/h（≠ 50）", "text", 12, "center"]
      ]
    },

    "physics-sup-parallel-resistors": {
      caption: "2本の抵抗が並列のとき合成抵抗は和分の積 R₁R₂/(R₁+R₂)。必ず元のどちらよりも小さくなる。",
      shapes: [
        ["text", 240, 18, "抵抗2本の並列合成（和分の積）", "blue", 13, "center"],
        ["line", 40, 108, 100, 108, "text"],
        ["line", 100, 68, 100, 148, "text"],
        ["line", 100, 68, 146, 68, "blue"],
        ["rect", 146, 54, 72, 28, "blue", "blue-fill"],
        ["text", 182, 68, "R₁ = 6 Ω", "blue", 12, "center"],
        ["line", 218, 68, 256, 68, "blue"],
        ["line", 100, 148, 146, 148, "amber"],
        ["rect", 146, 134, 72, 28, "amber", "amber-fill"],
        ["text", 182, 148, "R₂ = 3 Ω", "amber", 12, "center"],
        ["line", 218, 148, 256, 148, "amber"],
        ["line", 256, 68, 256, 148, "text"],
        ["line", 256, 108, 294, 108, "text"],
        ["rect", 306, 56, 154, 104, "green", "green-fill"],
        ["text", 383, 82, "R = R₁R₂ / (R₁+R₂)", "green", 12, "center"],
        ["text", 383, 110, "= (6×3)/(6+3) = 2 Ω", "text", 12, "center"],
        ["text", 383, 138, "同抵抗 n本 → R₀/n", "amber", 11, "center"]
      ]
    },

    "physics-sup-voltage-divider": {
      caption: "直列抵抗には同じ電流が流れるため、全電圧 V は抵抗の比 R₁ : R₂ に比例して分配される。",
      shapes: [
        ["text", 240, 18, "直列抵抗の分圧公式（電圧の抵抗比配分）", "blue", 13, "center"],
        ["line", 36, 94, 88, 94, "text"],
        ["rect", 88, 76, 110, 36, "blue", "blue-fill"],
        ["text", 143, 94, "R₁ = 2 kΩ", "blue", 12, "center"],
        ["line", 198, 94, 240, 94, "text"],
        ["rect", 240, 76, 154, 36, "amber", "amber-fill"],
        ["text", 317, 94, "R₂ = 4 kΩ", "amber", 12, "center"],
        ["line", 394, 94, 444, 94, "text"],
        ["text", 143, 58, "V₁ = 4 V", "blue", 12, "center"],
        ["text", 317, 58, "V₂ = 8 V", "amber", 12, "center"],
        ["text", 240, 132, "全電圧 V = 12 V（電流 I は共通）", "green", 12, "center"],
        ["rect", 56, 150, 368, 46, "green", "green-fill"],
        ["text", 240, 173, "V₁ = V·R₁/(R₁+R₂),   V₂ = V·R₂/(R₁+R₂)", "green", 13, "center"]
      ]
    },

    "physics-sup-continuity-equation": {
      caption: "非圧縮性の定常流では体積流量 Q = Av が一定。管が細いほど流速 v が速くなる。",
      shapes: [
        ["text", 240, 18, "体積流量と連続の式：Q = A₁v₁ = A₂v₂", "blue", 13, "center"],
        ["path", "M 40 52 L 190 52 L 260 82 L 430 82", "blue", "transparent"],
        ["path", "M 40 162 L 190 162 L 260 132 L 430 132", "blue", "transparent"],
        ["rect", 90, 52, 24, 110, "blue", "blue-fill"],
        ["text", 102, 180, "断面積 A₁", "blue", 11, "center"],
        ["arrow", 122, 107, 174, 107, "green"],
        ["text", 148, 92, "v₁ (遅)", "green", 12, "center"],
        ["rect", 300, 82, 24, 50, "amber", "amber-fill"],
        ["text", 312, 150, "断面積 A₂", "amber", 11, "center"],
        ["arrow", 332, 107, 422, 107, "amber"],
        ["text", 376, 92, "v₂ (速)", "amber", 12, "center"],
        ["text", 240, 200, "A₁v₁ = A₂v₂（細いほど速い）", "text", 12, "center"]
      ]
    },

    "physics-sup-bernoulli": {
      caption: "同じ流線上では静圧 p・動圧 (1/2)ρv²・位置圧 ρgh の和が一定。速い場所ほど静圧が下がる。",
      shapes: [
        ["text", 240, 18, "ベルヌーイの定理：p + (1/2)ρv² + ρgh = 一定", "blue", 13, "center"],
        ["path", "M 36 108 L 160 108 L 220 74 L 444 74", "blue", "transparent"],
        ["path", "M 36 176 L 160 176 L 220 122 L 444 122", "blue", "transparent"],
        ["arrow", 60, 142, 128, 142, "green"],
        ["text", 94, 126, "v₁ 小 / p₁ 大", "green", 11, "center"],
        ["arrow", 260, 98, 370, 98, "amber"],
        ["text", 315, 84, "v₂ 大 / p₂ 小", "amber", 11, "center"],
        ["dash", 36, 176, 444, 176, "dim"],
        ["arrow", 412, 176, 412, 122, "purple"],
        ["text", 424, 150, "h", "purple", 12, "left"],
        ["rect", 40, 186, 400, 26, "blue", "blue-fill"],
        ["text", 240, 199, "各項の単位は Pa（= J/m³：単位体積あたりのエネルギー）", "text", 11, "center"]
      ]
    },

    "chemistry-sup-mass-percent-mix": {
      caption: "2つの溶液の混合濃度は、各溶液の質量 m₁, m₂ で重み付けした加重平均になる。",
      shapes: [
        ["text", 240, 18, "質量パーセント濃度の混合（加重平均）", "purple", 13, "center"],
        ["rect", 26, 46, 118, 70, "blue", "blue-fill"],
        ["text", 85, 66, "溶液1：m₁ = 100g", "blue", 11, "center"],
        ["text", 85, 86, "C₁ = 5%", "text", 12, "center"],
        ["text", 85, 104, "溶質 5 g", "muted", 11, "center"],
        ["text", 158, 80, "+", "text", 16, "center"],
        ["rect", 172, 46, 118, 70, "purple", "purple-fill"],
        ["text", 231, 66, "溶液2：m₂ = 200g", "purple", 11, "center"],
        ["text", 231, 86, "C₂ = 20%", "text", 12, "center"],
        ["text", 231, 104, "溶質 40 g", "muted", 11, "center"],
        ["arrow", 296, 80, 326, 80, "amber"],
        ["rect", 332, 46, 126, 70, "green", "green-fill"],
        ["text", 395, 66, "混合後：300 g", "green", 11, "center"],
        ["text", 395, 86, "溶質 45 g", "text", 12, "center"],
        ["text", 395, 104, "C = 15%", "green", 13, "center"],
        ["rect", 46, 140, 388, 52, "purple", "purple-fill"],
        ["text", 240, 166, "C = (m₁C₁ + m₂C₂) / (m₁ + m₂)", "purple", 14, "center"]
      ]
    },

    "chemistry-sup-activity-gibbs-q": {
      caption: "反応商 Q と平衡定数 K の大小関係が Δ_rG の符号を決め、反応の自発的な進行方向を定める。",
      shapes: [
        ["text", 240, 18, "反応商 Q・平衡定数 K とギブズ自由エネルギー", "purple", 13, "center"],
        ["line", 44, 108, 436, 108, "muted"],
        ["circle", 240, 108, 8, "green", "green"],
        ["text", 240, 86, "Q = K（平衡）", "green", 12, "center"],
        ["text", 240, 130, "Δ_rG = 0", "green", 12, "center"],
        ["rect", 34, 48, 152, 44, "blue", "blue-fill"],
        ["text", 110, 64, "Q < K（Δ_rG < 0）", "blue", 11, "center"],
        ["text", 110, 82, "正反応へ進む →", "text", 12, "center"],
        ["arrow", 120, 108, 224, 108, "blue"],
        ["rect", 294, 48, 152, 44, "amber", "amber-fill"],
        ["text", 370, 64, "Q > K（Δ_rG > 0）", "amber", 11, "center"],
        ["text", 370, 82, "← 逆反応へ進む", "text", 12, "center"],
        ["arrow", 360, 108, 256, 108, "amber"],
        ["rect", 44, 156, 392, 44, "purple", "purple-fill"],
        ["text", 240, 178, "Δ_rG = Δ_rG° + RT ln Q = RT ln(Q / K)", "purple", 13, "center"]
      ]
    },

    "chemistry-sup-nernst": {
      caption: "生成物側の濃度が増して Q が大きくなるほど起電力 E は下がり、Q = K で E = 0（放電終了）になる。",
      shapes: [
        ["text", 240, 18, "ネルンストの式：起電力 E と log₁₀ Q の関係（25 ℃）", "purple", 13, "center"],
        ["arrow", 58, 172, 424, 172, "muted"],
        ["arrow", 58, 172, 58, 42, "muted"],
        ["text", 426, 172, "log₁₀ Q", "muted", 11, "left"],
        ["text", 48, 38, "E [V]", "muted", 11, "center"],
        ["line", 80, 62, 390, 172, "purple"],
        ["circle", 180, 97, 5, "green", "green"],
        ["dash", 180, 97, 180, 172, "dim"],
        ["text", 180, 186, "Q = 1 (log Q = 0)", "green", 11, "center"],
        ["text", 124, 96, "E = E°", "green", 12, "right"],
        ["circle", 390, 172, 5, "amber", "amber"],
        ["text", 386, 188, "Q = K (E = 0)", "amber", 11, "center"],
        ["text", 316, 86, "傾き −0.05916 / z [V]", "amber", 12, "center"],
        ["text", 316, 108, "E = E° − (RT/zF) ln Q", "text", 12, "center"]
      ]
    },

    "chemistry-sup-dilute-strong-acid-ph": {
      caption: "強酸の濃度 c が 10⁻⁷ mol/L 以下になると水の自己電離が支配的になり、pH は 7 未満に漸近する。",
      shapes: [
        ["text", 240, 18, "極希薄強酸の pH（水の自己電離を考慮）", "purple", 13, "center"],
        ["arrow", 60, 178, 420, 178, "muted"],
        ["arrow", 60, 178, 60, 42, "muted"],
        ["text", 422, 178, "−log₁₀ c", "muted", 11, "left"],
        ["text", 50, 38, "pH", "muted", 11, "center"],
        ["dash", 60, 74, 410, 74, "green"],
        ["text", 50, 74, "7", "green", 12, "right"],
        ["dash", 100, 162, 340, 46, "dim"],
        ["text", 336, 48, "単純式 pH=−log c（誤）", "rose", 10, "left"],
        ["path", "M 100 162 L 220 104 Q 280 76 400 74", "purple", "transparent"],
        ["circle", 330, 76, 5, "amber", "amber"],
        ["text", 320, 104, "c = 10⁻⁸ → pH ≈ 6.98", "amber", 11, "center"],
        ["text", 240, 198, "h = (c + √(c² + 4K_w)) / 2（必ず pH < 7）", "text", 12, "center"]
      ]
    },

    "biology-sup-ecological-pyramids": {
      caption: "現存量ピラミッドは水域で逆転し得るが、エネルギー生産量のピラミッドは常に正立する。",
      shapes: [
        ["text", 240, 18, "3種の生態系ピラミッドと水域の逆転現象", "green", 13, "center"],
        ["text", 126, 44, "水域の現存量（逆転例）", "amber", 12, "center"],
        ["rect", 60, 62, 132, 36, "blue", "blue-fill"],
        ["text", 126, 80, "動物プランクトン・魚", "blue", 11, "center"],
        ["rect", 92, 102, 68, 36, "amber", "amber-fill"],
        ["text", 126, 120, "植物プラ", "amber", 11, "center"],
        ["text", 126, 156, "回転が速いため", "muted", 10, "center"],
        ["text", 126, 170, "瞬間の現存量は小さい", "muted", 10, "center"],
        ["text", 354, 44, "エネルギー生産量（常に正立）", "green", 12, "center"],
        ["rect", 324, 62, 60, 32, "purple", "purple-fill"],
        ["text", 354, 78, "高次", "purple", 11, "center"],
        ["rect", 294, 98, 120, 32, "blue", "blue-fill"],
        ["text", 354, 114, "一次消費者", "blue", 11, "center"],
        ["rect", 254, 134, 200, 34, "green", "green-fill"],
        ["text", 354, 151, "生産者（最大の生産量）", "green", 11, "center"],
        ["text", 354, 188, "各段階で呼吸熱として散逸", "text", 11, "center"]
      ]
    },

    "biology-sup-chapman-estimator": {
      caption: "初回標識 M・再捕総数 C・再捕標識 R にそれぞれ +1 して計算するチャップマン補正で過大推定を抑える。",
      shapes: [
        ["text", 240, 18, "標識再捕法のチャップマン補正", "green", 13, "center"],
        ["rect", 26, 46, 130, 74, "blue", "blue-fill"],
        ["text", 91, 66, "① 初回捕獲・標識", "blue", 11, "center"],
        ["text", 91, 88, "M 個を放流", "text", 13, "center"],
        ["text", 91, 108, "例：M = 40", "muted", 11, "center"],
        ["arrow", 160, 83, 186, 83, "amber"],
        ["rect", 190, 46, 136, 74, "amber", "amber-fill"],
        ["text", 258, 66, "② 再捕獲", "amber", 11, "center"],
        ["text", 258, 88, "総数 C、標識 R", "text", 12, "center"],
        ["text", 258, 108, "例：C=30, R=4", "muted", 11, "center"],
        ["arrow", 330, 83, 354, 83, "green"],
        ["rect", 358, 46, 102, 74, "green", "green-fill"],
        ["text", 409, 68, "推定値 N̂", "green", 12, "center"],
        ["text", 409, 96, "約 253", "green", 15, "center"],
        ["rect", 36, 140, 408, 56, "green", "green-fill"],
        ["text", 240, 160, "N̂ = (M + 1)(C + 1) / (R + 1) − 1", "green", 14, "center"],
        ["text", 240, 182, "R = 0 でも発散せず、小標本での過大推定バイアスを軽減", "text", 11, "center"]
      ]
    },

    "earth-sup-parallax-parsec": {
      caption: "地球の公転軌道半径 1 au を張る角度が年周視差 p。p = 1″ となる距離が 1 パーセク（約 3.26 光年）。",
      shapes: [
        ["text", 240, 18, "年周視差 p とパーセク：d [pc] = 1 / p [″]", "amber", 13, "center"],
        ["circle", 90, 114, 14, "amber", "amber-fill"],
        ["text", 90, 114, "太陽", "amber", 10, "center"],
        ["circle", 90, 56, 7, "blue", "blue"],
        ["text", 56, 56, "地球(春)", "blue", 10, "center"],
        ["circle", 90, 172, 7, "blue", "blue"],
        ["text", 56, 172, "地球(秋)", "blue", 10, "center"],
        ["line", 90, 56, 90, 172, "dim"],
        ["text", 104, 84, "1 au", "text", 11, "left"],
        ["line", 90, 56, 370, 114, "green"],
        ["line", 90, 114, 370, 114, "muted"],
        ["line", 90, 172, 370, 114, "green"],
        ["circle", 370, 114, 6, "amber", "amber"],
        ["text", 384, 114, "恒星", "amber", 12, "left"],
        ["text", 312, 102, "p", "green", 13, "center"],
        ["text", 240, 130, "距離 d [pc] = 1 / p [″]", "text", 12, "center"],
        ["text", 240, 198, "1 pc ≈ 3.26 光年（p = 0.10″ → d = 10 pc ≈ 32.6 光年）", "amber", 11, "center"]
      ]
    },

    "earth-sup-distance-modulus": {
      caption: "見かけの等級 m と距離 10 pc 基準の絶対等級 M の差（距離指数）が 5 増えるごとに距離は 10 倍になる。",
      shapes: [
        ["text", 240, 18, "距離指数：m − M = 5 log₁₀(d / 10 pc)", "amber", 13, "center"],
        ["line", 44, 116, 436, 116, "muted"],
        ["circle", 110, 116, 7, "green", "green"],
        ["text", 110, 92, "10 pc", "green", 12, "center"],
        ["text", 110, 140, "m − M = 0", "green", 11, "center"],
        ["circle", 240, 116, 7, "amber", "amber"],
        ["text", 240, 92, "100 pc", "amber", 12, "center"],
        ["text", 240, 140, "m − M = +5", "amber", 11, "center"],
        ["circle", 370, 116, 7, "blue", "blue"],
        ["text", 370, 92, "1,000 pc", "blue", 12, "center"],
        ["text", 370, 140, "m − M = +10", "blue", 11, "center"],
        ["arrow", 122, 116, 228, 116, "amber"],
        ["text", 175, 104, "距離 10倍", "text", 11, "center"],
        ["arrow", 252, 116, 358, 116, "blue"],
        ["text", 305, 104, "距離 10倍", "text", 11, "center"],
        ["rect", 44, 162, 392, 40, "amber", "amber-fill"],
        ["text", 240, 182, "絶対放射等級：全波長の放射エネルギー（光度）を表す指標", "text", 11, "center"]
      ]
    },

    "geo-sup-population-change": {
      caption: "総人口増減は、出生−死亡の「自然増減」と、転入−転出の「社会増減」の和で構成される。",
      shapes: [
        ["text", 240, 18, "総人口増減 ＝ 自然増減 ＋ 社会増減", "lime", 13, "center"],
        ["rect", 24, 46, 188, 72, "rose", "rose-fill"],
        ["text", 118, 66, "自然増減", "rose", 13, "center"],
        ["text", 118, 86, "出生数 − 死亡数", "text", 12, "center"],
        ["text", 118, 106, "例：8,000 − 11,000 = −3,000", "muted", 10, "center"],
        ["text", 240, 82, "+", "text", 18, "center"],
        ["rect", 268, 46, 188, 72, "blue", "blue-fill"],
        ["text", 362, 66, "社会増減", "blue", 13, "center"],
        ["text", 362, 86, "転入数 − 転出数", "text", 12, "center"],
        ["text", 362, 106, "例：25,000 − 20,000 = +5,000", "muted", 10, "center"],
        ["arrow", 118, 122, 190, 146, "rose"],
        ["arrow", 362, 122, 290, 146, "blue"],
        ["rect", 70, 148, 340, 50, "lime", "lime-fill"],
        ["text", 240, 166, "総人口増減 = −3,000 + 5,000 = +2,000 人", "lime", 13, "center"],
        ["text", 240, 186, "大都市圏では「自然減＋社会増 → 総人口増」が典型", "text", 11, "center"]
      ]
    },

    "geo-sup-food-self-sufficiency": {
      caption: "食料自給率は輸入飼料分の国産畜産物を控除するため、食料国産率より低くなる（2025年度概算）。",
      shapes: [
        ["text", 240, 18, "日本の食料自給率と食料国産率（2025年度概算）", "lime", 13, "center"],
        ["text", 120, 46, "供給熱量（カロリー）ベース", "amber", 12, "center"],
        ["rect", 42, 66, 74, 24, "amber", "amber-fill"],
        ["text", 124, 78, "自給率 37%", "amber", 12, "left"],
        ["rect", 42, 98, 92, 24, "lime", "lime-fill"],
        ["text", 142, 110, "国産率 46%", "lime", 12, "left"],
        ["text", 360, 46, "生産額ベース", "blue", 12, "center"],
        ["rect", 268, 66, 132, 24, "blue", "blue-fill"],
        ["text", 406, 78, "66%", "blue", 12, "left"],
        ["rect", 268, 98, 142, 24, "teal", "teal-fill"],
        ["text", 416, 110, "71%", "teal", 12, "left"],
        ["rect", 32, 142, 416, 56, "lime", "lime-fill"],
        ["text", 240, 160, "差の正体：輸入飼料（トウモロコシ等）で育てた国産畜産物", "lime", 11, "center"],
        ["text", 240, 182, "自給率＝輸入飼料分を除く ／ 国産率＝飼料産地を問わず国内生産を計上", "text", 10, "center"]
      ]
    }
  });
}

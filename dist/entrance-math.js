"use strict";
(globalThis.FormulaExamQuestions = globalThis.FormulaExamQuestions || []).push(
  {
    id: "exam-math-1-cyclic-quad",
    subject: "math",
    course: "math-1",
    unit: "図形の計量",
    difficulty: "standard",
    title: "円に内接する四角形の対角線・面積と外接円の半径",
    question: "円に内接する四角形 ABCD において AB = 2, BC = 3, CD = 4, DA = 3 とする。cos A の値、対角線 BD の長さ、四角形 ABCD の面積 S、およびこの四角形の外接円の半径 R を求めよ。",
    givenMath: "AB = 2, \\quad BC = 3, \\quad CD = 4, \\quad DA = 3, \\quad A + C = 180^\\circ",
    steps: [
      {
        text: "△ABD と △BCD に余弦定理を適用し、C = 180° − A より cos C = −cos A を用いて BD² を2通りに表す。",
        math: "BD^2 = 2^2 + 3^2 - 2\\cdot 2\\cdot 3\\cos A = 13 - 12\\cos A, \\qquad BD^2 = 3^2 + 4^2 - 2\\cdot 3\\cdot 4(-\\cos A) = 25 + 24\\cos A"
      },
      {
        text: "2式を等置して cos A を求め、BD の長さと sin A を計算する。",
        math: "13 - 12\\cos A = 25 + 24\\cos A \\implies \\cos A = -\\frac{1}{3}, \\quad BD = \\sqrt{13 - 12\\left(-\\frac{1}{3}\\right)} = \\sqrt{17}, \\quad \\sin A = \\sqrt{1 - \\frac{1}{9}} = \\frac{2\\sqrt{2}}{3}"
      },
      {
        text: "sin C = sin A なので、△ABD と △BCD の面積を足し合わせて S を求める（ブラーマグプタの公式でも s = 6 より √(4·3·2·3) = 6√2 と検算できる）。",
        math: "S = \\frac{1}{2}\\cdot 2\\cdot 3\\sin A + \\frac{1}{2}\\cdot 3\\cdot 4\\sin C = 9\\cdot\\frac{2\\sqrt{2}}{3} = 6\\sqrt{2}"
      },
      {
        text: "四角形 ABCD の外接円は △ABD の外接円と一致するので、正弦定理から R を求める。",
        math: "2R = \\frac{BD}{\\sin A} = \\frac{\\sqrt{17}}{2\\sqrt{2}/3} = \\frac{3\\sqrt{17}}{2\\sqrt{2}} \\implies R = \\frac{3\\sqrt{34}}{8}"
      }
    ],
    answer: "cos A = −1/3、BD = √17、S = 6√2、R = (3√34)/8",
    related: ["math-cosine-rule", "math-sine-rule", "math-triangle-area", "math-brahmagupta", "math-a-cyclic-quadrilateral"]
  },
  {
    id: "exam-math-1-quad-min-ineq",
    subject: "math",
    course: "math-1",
    unit: "二次関数",
    difficulty: "standard",
    title: "文字を含む2次関数の最小値と閉区間での正値条件",
    question: "2次関数 f(x) = x² − 2ax + 2a + 3 について、0 ≤ x ≤ 2 を満たすすべての実数 x に対して f(x) > 0 が成り立つような定数 a の値の範囲を求めよ。",
    givenMath: "f(x) = x^2 - 2ax + 2a + 3 > 0 \\quad (\\text{すべての } 0 \\le x \\le 2)",
    steps: [
      {
        text: "f(x) を平方完成して放物線の軸と頂点を求める。閉区間 [0, 2] 全体で f(x) > 0 となることは、その区間での最小値 m(a) が正であることと同値である。",
        math: "f(x) = (x - a)^2 - a^2 + 2a + 3 \\quad \\text{（軸 } x = a\\text{）}"
      },
      {
        text: "(i) 軸が区間の左にあるとき（a < 0）、最小値は左端 f(0) である。",
        math: "m(a) = f(0) = 2a + 3 > 0 \\iff a > -\\frac{3}{2} \\implies -\\frac{3}{2} < a < 0"
      },
      {
        text: "(ii) 軸が区間内にあるとき（0 ≤ a ≤ 2）、最小値は頂点の y 座標 f(a) である。",
        math: "m(a) = f(a) = -a^2 + 2a + 3 = -(a - 3)(a + 1) > 0 \\iff -1 < a < 3 \\implies 0 \\le a \\le 2"
      },
      {
        text: "(iii) 軸が区間の右にあるとき（a > 2）、最小値は右端 f(2) である。",
        math: "m(a) = f(2) = 7 - 2a > 0 \\iff a < \\frac{7}{2} \\implies 2 < a < \\frac{7}{2}"
      },
      {
        text: "(i)〜(iii) の範囲をすべて合わせると求める範囲が得られる。",
        math: "-\\frac{3}{2} < a < \\frac{7}{2}"
      }
    ],
    answer: "−3/2 < a < 7/2",
    related: ["math-completing-square", "math-quadratic-interval-extrema", "math-quadratic-sign", "math-discriminant"]
  },
  {
    id: "exam-math-a-bayes-repeat",
    subject: "math",
    course: "math-a",
    unit: "場合の数・確率",
    difficulty: "standard",
    title: "反復試行と原因の確率（ベイズの定理）",
    question: "袋 A には赤玉 2 個と白玉 1 個、袋 B には赤玉 1 個と白玉 2 個が入っている。さいころを 1 回投げて 3 の倍数が出たら袋 A、そうでなければ袋 B を選び、袋は最初の 1 回だけ選ぶ。その同じ袋から玉を 1 個取り出して元に戻す操作を 3 回行う。赤玉がちょうど 2 回出たとき、選んだ袋が A である条件付き確率を求めよ。",
    steps: [
      {
        text: "袋 A, B を選ぶ事象をそれぞれ A, B とすると、さいころの 3 の倍数は {3, 6} の 2 通りなので各袋を選ぶ確率が定まる。",
        math: "P(A) = \\frac{2}{6} = \\frac{1}{3}, \\qquad P(B) = \\frac{4}{6} = \\frac{2}{3}"
      },
      {
        text: "赤玉がちょうど 2 回出る事象を E とし、各袋を選んだもとでの条件付き確率を反復試行の公式で計算する。",
        math: "P(E \\mid A) = {}_3\\mathrm{C}_2\\left(\\frac{2}{3}\\right)^2\\left(\\frac{1}{3}\\right) = \\frac{4}{9}, \\qquad P(E \\mid B) = {}_3\\mathrm{C}_2\\left(\\frac{1}{3}\\right)^2\\left(\\frac{2}{3}\\right) = \\frac{2}{9}"
      },
      {
        text: "乗法定理と全確率の公式により、事象 E が起こる確率 P(E) を求める。",
        math: "P(A \\cap E) = \\frac{1}{3}\\cdot\\frac{4}{9} = \\frac{4}{27}, \\quad P(B \\cap E) = \\frac{2}{3}\\cdot\\frac{2}{9} = \\frac{4}{27} \\implies P(E) = \\frac{4}{27} + \\frac{4}{27} = \\frac{8}{27}"
      },
      {
        text: "条件付き確率の定義（ベイズの定理）より P(A | E) を計算する。",
        math: "P(A \\mid E) = \\frac{P(A \\cap E)}{P(E)} = \\frac{4/27}{8/27} = \\frac{1}{2}"
      }
    ],
    answer: "1/2",
    related: ["math-a-repeat-probability", "math-conditional-probability", "math-a-total-probability", "math-bayes"]
  },
  {
    id: "exam-math-a-ceva-menelaus",
    subject: "math",
    course: "math-a",
    unit: "図形の性質",
    difficulty: "advanced",
    title: "チェバ・メネラウスの定理と三角形の面積比",
    question: "△ABC の辺 AB を 2 : 1 に内分する点を D、辺 AC を 3 : 2 に内分する点を E とする。線分 BE と CD の交点を P、直線 AP と辺 BC の交点を F とするとき、比 BF : FC、AP : PF、および面積比 △PEF : △ABC を求めよ。",
    givenMath: "AD : DB = 2 : 1, \\qquad AE : EC = 3 : 2",
    steps: [
      {
        text: "3直線 AF, BE, CD が1点 P で交わるので、△ABC にチェバの定理を適用して BF : FC を求める。",
        math: "\\frac{AD}{DB}\\cdot\\frac{BF}{FC}\\cdot\\frac{CE}{EA} = 1 \\implies \\frac{2}{1}\\cdot\\frac{BF}{FC}\\cdot\\frac{2}{3} = 1 \\implies \\frac{BF}{FC} = \\frac{3}{4}"
      },
      {
        text: "△AFC と直線 BPE に対してメネラウスの定理を適用する（FB : BC = 3 : 7 に注意）。",
        math: "\\frac{AP}{PF}\\cdot\\frac{FB}{BC}\\cdot\\frac{CE}{EA} = 1 \\implies \\frac{AP}{PF}\\cdot\\frac{3}{7}\\cdot\\frac{2}{3} = 1 \\implies \\frac{AP}{PF} = \\frac{7}{2}"
      },
      {
        text: "底辺の比と面積比の関係を順にたどり、△ABC から △AFC → △AEF → △PEF の割合を求める。",
        math: "\\triangle AFC = \\frac{4}{7}\\triangle ABC, \\quad \\triangle AEF = \\frac{3}{5}\\triangle AFC = \\frac{12}{35}\\triangle ABC"
      },
      {
        text: "PF : AF = 2 : (7 + 2) = 2 : 9 より △PEF の面積比を算出する。",
        math: "\\triangle PEF = \\frac{2}{9}\\triangle AEF = \\frac{2}{9}\\cdot\\frac{12}{35}\\triangle ABC = \\frac{8}{105}\\triangle ABC"
      }
    ],
    answer: "BF : FC = 3 : 4、AP : PF = 7 : 2、△PEF : △ABC = 8 : 105",
    related: ["math-ceva", "math-menelaus", "math-a-parallel-ratios", "math-triangle-area"]
  },
  {
    id: "exam-math-2-circle-tangents",
    subject: "math",
    course: "math-2",
    unit: "図形と方程式",
    difficulty: "standard",
    title: "円の2接線・極線と点と直線の距離による面積",
    question: "円 C : x² + y² = 5 の外部の点 P(3, 1) から円 C に引いた2本の接線の方程式を求めよ。さらに、2つの接点を A, B とするとき、直線 AB の方程式と △PAB の面積を求めよ。",
    givenMath: "C: x^2 + y^2 = 5, \\qquad P(3, 1)",
    steps: [
      {
        text: "接点を (x₁, y₁) とすると接線の方程式は x₁x + y₁y = 5。これが P(3, 1) を通るので 3x₁ + y₁ = 5 すなわち y₁ = 5 − 3x₁ を得る。",
        math: "x_1^2 + (5 - 3x_1)^2 = 5 \\implies 10x_1^2 - 30x_1 + 20 = 0 \\implies (x_1 - 1)(x_1 - 2) = 0"
      },
      {
        text: "x₁ = 1, 2 より2つの接点 A(1, 2), B(2, −1) が求まり、それぞれの接線の方程式が定まる。",
        math: "A(1, 2) \\text{ で } x + 2y = 5, \\qquad B(2, -1) \\text{ で } 2x - y = 5"
      },
      {
        text: "2点 A(1, 2), B(2, −1) はともに 3x + y = 5 を満たすため、これが直線 AB（極線）の方程式である。また線分 AB の長さを求める。",
        math: "AB: 3x + y - 5 = 0, \\qquad AB = \\sqrt{(2 - 1)^2 + (-1 - 2)^2} = \\sqrt{10}"
      },
      {
        text: "点と直線の距離の公式で点 P(3, 1) から直線 AB までの距離 h を求め、△PAB の面積を計算する。",
        math: "h = \\frac{|3\\cdot 3 + 1 - 5|}{\\sqrt{3^2 + 1^2}} = \\frac{5}{\\sqrt{10}}, \\qquad S = \\frac{1}{2}\\cdot\\sqrt{10}\\cdot\\frac{5}{\\sqrt{10}} = \\frac{5}{2}"
      }
    ],
    answer: "2接線は x + 2y = 5, 2x − y = 5、直線 AB は 3x + y = 5、△PAB の面積は 5/2",
    related: ["math-circle-equation", "math-circle-tangent-equation", "math-point-line-distance", "math-coordinate-lines"]
  },
  {
    id: "exam-math-2-parabola-two-tangents",
    subject: "math",
    course: "math-2",
    unit: "積分法・面積（数Ⅱ）",
    difficulty: "standard",
    title: "放物線の2本の接線と1/12公式による囲まれた面積",
    question: "放物線 C : y = x² − 2x + 3 に点 P(2, −1) から引いた2本の接線の方程式と接点の座標を求め、放物線 C とこれら2本の接線で囲まれた部分の面積 S を求めよ。",
    givenMath: "C: y = x^2 - 2x + 3, \\qquad P(2, -1)",
    steps: [
      {
        text: "接点の x 座標を t とすると y' = 2x − 2 より接線の方程式は y = (2t − 2)(x − t) + t² − 2t + 3 = (2t − 2)x − t² + 3 となる。",
        math: "y = (2t - 2)x - t^2 + 3"
      },
      {
        text: "接線が点 P(2, −1) を通る条件から t の2次方程式を解く。",
        math: "-1 = 2(2t - 2) - t^2 + 3 \\implies t^2 - 4t = 0 \\implies t = 0, \\; 4"
      },
      {
        text: "t = 0, 4 を戻して接点と接線の方程式を得る。",
        math: "t = 0: \\; (0, 3), \\; y = -2x + 3; \\qquad t = 4: \\; (4, 11), \\; y = 6x - 13"
      },
      {
        text: "2接線の交点 x = 2 で積分区間を分け、1/3公式（または直接積分）で合計する。1/12公式 |1|/12·(4 − 0)³ = 16/3 とも一致する。",
        math: "S = \\int_0^2 x^2\\,dx + \\int_2^4 (x - 4)^2\\,dx = \\frac{8}{3} + \\frac{8}{3} = \\frac{16}{3}"
      }
    ],
    answer: "接点 (0, 3) で接線 y = −2x + 3、接点 (4, 11) で接線 y = 6x − 13、面積 S = 16/3",
    related: ["math-derivative-tangent-normal", "math-definite-integral", "math-area-one-twelfth-two-tangents", "math-area-one-third"]
  },
  {
    id: "exam-math-b-recurrence-arith-geom",
    subject: "math",
    course: "math-b",
    unit: "数列",
    difficulty: "standard",
    title: "隣接2項間漸化式と等差×等比型の数列の和",
    question: "a₁ = 2、aₙ₊₁ = 2aₙ + 1（n = 1, 2, 3, …）で定められる数列 {aₙ} の一般項を求めよ。さらに、和 Sₙ = ∑[k=1→n] k(aₖ + 1) を n の式で表せ。",
    givenMath: "a_1 = 2, \\quad a_{n+1} = 2a_n + 1, \\qquad S_n = \\sum_{k=1}^n k(a_k + 1)",
    steps: [
      {
        text: "特性方程式 α = 2α + 1 より α = −1。漸化式を aₙ₊₁ + 1 = 2(aₙ + 1) と変形すると、{aₙ + 1} は初項 a₁ + 1 = 3、公比 2 の等比数列になる。",
        math: "a_n + 1 = 3\\cdot 2^{n-1} \\implies a_n = 3\\cdot 2^{n-1} - 1"
      },
      {
        text: "Sₙ に aₖ + 1 = 3·2ᵏ⁻¹ を代入し、Tₙ = ∑[k=1→n] k·2ᵏ⁻¹ とおいて公比 2 を掛けた式との差をとる。",
        math: "T_n = 1 + 2\\cdot 2 + 3\\cdot 2^2 + \\dots + n\\cdot 2^{n-1}, \\qquad 2T_n = 1\\cdot 2 + 2\\cdot 2^2 + \\dots + (n-1)2^{n-1} + n\\cdot 2^n"
      },
      {
        text: "辺々引いて等比数列の和の公式を適用し、Tₙ を求める。",
        math: "-T_n = (1 + 2 + 2^2 + \\dots + 2^{n-1}) - n\\cdot 2^n = (2^n - 1) - n\\cdot 2^n \\implies T_n = (n - 1)2^n + 1"
      },
      {
        text: "Sₙ = 3Tₙ より答えを得る（n = 1 で S₁ = 3、n = 2 で S₂ = 15 と検算できる）。",
        math: "S_n = 3\\{(n - 1)2^n + 1\\} = 3(n - 1)2^n + 3"
      }
    ],
    answer: "aₙ = 3·2ⁿ⁻¹ − 1、Sₙ = 3(n − 1)2ⁿ + 3",
    related: ["math-affine-recurrence", "math-geometric-series", "math-sigma-linearity"]
  },
  {
    id: "exam-math-c-complex-rotation-locus",
    subject: "math",
    course: "math-c",
    unit: "複素数平面",
    difficulty: "advanced",
    title: "複素数平面の回転・拡大による円の像と絶対値の最大値",
    question: "複素数平面上で、点 z が円 |z − 2| = 2 上を動くとき、w = (1 + √3 i)z − 2√3 i で定まる点 w が描く図形を求めよ。さらに、|w| の最大値と、そのときの z の値を求めよ。",
    givenMath: "|z - 2| = 2, \\qquad w = (1 + \\sqrt{3}\\,i)z - 2\\sqrt{3}\\,i",
    steps: [
      {
        text: "z − 2 の塊が現れるように w の式を変形する。",
        math: "w = (1 + \\sqrt{3}\\,i)(z - 2) + 2(1 + \\sqrt{3}\\,i) - 2\\sqrt{3}\\,i \\implies w - 2 = (1 + \\sqrt{3}\\,i)(z - 2)"
      },
      {
        text: "両辺の絶対値をとり、|1 + √3 i| = 2 と |z − 2| = 2 を代入すると、w の軌跡の方程式が得られる。",
        math: "|w - 2| = |1 + \\sqrt{3}\\,i|\\,|z - 2| = 2\\cdot 2 = 4"
      },
      {
        text: "点 w は中心 2、半径 4 の円全体を描く。原点 0 から中心 2 までの距離は 2 なので、|w| の最大値は 2 + 4 = 6（w = 6 のとき）である。",
        math: "|w| \\le |w - 2| + |2| = 4 + 2 = 6 \\quad \\text{（等号は } w = 6 \\text{ のとき）}"
      },
      {
        text: "w = 6 を w − 2 = (1 + √3 i)(z − 2) に代入し、共役複素数を用いて z を求める。",
        math: "z - 2 = \\frac{4}{1 + \\sqrt{3}\\,i} = \\frac{4(1 - \\sqrt{3}\\,i)}{1 + 3} = 1 - \\sqrt{3}\\,i \\implies z = 3 - \\sqrt{3}\\,i"
      }
    ],
    answer: "中心 2、半径 4 の円。|w| の最大値は 6（z = 3 − √3 i のとき）",
    related: ["math-complex-transform-angle", "math-complex-conjugate", "math-complex-distance-locus", "math-complex-polar-division"]
  },
  {
    id: "exam-math-3-riemann-king",
    subject: "math",
    course: "math-3",
    unit: "積分法・体積（数Ⅲ）",
    difficulty: "advanced",
    title: "区分求積法とキング・プロパティによる対数三角関数の極限",
    question: "次の極限値 L を求めよ。",
    givenMath: "L = \\lim_{n \\to \\infty} \\frac{1}{n} \\sum_{k=1}^{n} \\log\\left(1 + \\tan\\frac{k\\pi}{4n}\\right)",
    steps: [
      {
        text: "区分求積法により、和の極限を区間 [0, 1] の定積分へ変換する。",
        math: "L = \\int_0^1 \\log\\left(1 + \\tan\\frac{\\pi}{4}x\\right)\\,dx"
      },
      {
        text: "u = (π/4)x と置換すると dx = (4/π)du、区間は [0, π/4] となる。",
        math: "L = \\frac{4}{\\pi}I, \\qquad I = \\int_0^{\\frac{\\pi}{4}} \\log(1 + \\tan u)\\,du"
      },
      {
        text: "キング・プロパティ（u = π/4 − t の置換）と tan の加法定理を適用する。",
        math: "1 + \\tan\\left(\\frac{\\pi}{4} - t\\right) = 1 + \\frac{1 - \\tan t}{1 + \\tan t} = \\frac{2}{1 + \\tan t}"
      },
      {
        text: "対数の性質で分解すると右辺に元の積分 I が再び現れるため、I について解いて L を求める。",
        math: "I = \\int_0^{\\frac{\\pi}{4}} \\{\\log 2 - \\log(1 + \\tan t)\\}\\,dt = \\frac{\\pi}{4}\\log 2 - I \\implies I = \\frac{\\pi}{8}\\log 2 \\implies L = \\frac{4}{\\pi}\\cdot\\frac{\\pi}{8}\\log 2 = \\frac{1}{2}\\log 2"
      }
    ],
    answer: "(1/2) log 2",
    related: ["math-riemann-sum-limit", "math-king-property", "math-substitution-integration", "math-trig-addition", "math-logarithm"]
  },
  {
    id: "exam-math-3-log-revolution",
    subject: "math",
    course: "math-3",
    unit: "積分法・体積（数Ⅲ）",
    difficulty: "advanced",
    title: "対数曲線と原点からの接線が囲む図形のx軸回転体の体積",
    question: "曲線 C : y = log x に原点 O(0, 0) から引いた接線を l とする。曲線 C、接線 l、および x 軸で囲まれた図形を x 軸のまわりに 1 回転してできる立体の体積 V を求めよ。",
    givenMath: "C: y = \\log x \\; (x > 0), \\quad l \\text{ は原点を通る } C \\text{ の接線}",
    steps: [
      {
        text: "接点を (t, log t)（t > 0）とおくと (log x)' = 1/x より接線 l は y = (1/t)x + log t − 1。これが原点 (0, 0) を通るので log t = 1 すなわち t = e が定まる。",
        math: "\\text{接点 }(e, 1), \\qquad l: y = \\frac{x}{e}"
      },
      {
        text: "回転体の体積 V は、線分 y = x/e（0 ≤ x ≤ e）の回転でできる円錐の体積 V₁ から、曲線 y = log x（1 ≤ x ≤ e）の下側の回転体の体積 V₂ を引いた差である。",
        math: "V = V_1 - V_2 = \\pi\\int_0^e \\left(\\frac{x}{e}\\right)^2 dx - \\pi\\int_1^e (\\log x)^2\\,dx, \\qquad V_1 = \\frac{1}{3}\\pi\\cdot 1^2\\cdot e = \\frac{\\pi e}{3}"
      },
      {
        text: "J = ∫[1→e] (log x)² dx を 1 = x' とみて部分積分を2回行う。",
        math: "J = \\Big[x(\\log x)^2\\Big]_1^e - 2\\int_1^e \\log x\\,dx = e - 2\\Big[x\\log x - x\\Big]_1^e = e - 2\\{(e - e) - (0 - 1)\\} = e - 2"
      },
      {
        text: "V₁ と V₂ = π(e − 2) の差をとって体積 V を求める。",
        math: "V = \\frac{\\pi e}{3} - \\pi(e - 2) = \\frac{2\\pi(3 - e)}{3}"
      }
    ],
    answer: "2π(3 − e)/3",
    related: ["math-derivative-exp-log", "math-tangent-normal-linearization", "math-washer-revolution-volume", "math-integration-by-parts"]
  }
);

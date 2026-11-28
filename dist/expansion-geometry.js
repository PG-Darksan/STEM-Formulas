"use strict";
(globalThis.FormulaData = globalThis.FormulaData || []).push(
  {
    id: "math-bretschneider",
    subject: "math",
    level: "high",
    course: "math-1",
    unit: "図形の計量",
    advanced: true,
    title: "ブレートシュナイダーの公式",
    formula: "S = \\sqrt{(s-a)(s-b)(s-c)(s-d) - abcd\\cos^2\\frac{A+C}{2}}",
    summary: "一般の凸四角形の面積を、4辺の長さと向かい合う2角の和だけから求める公式。ヘロンの公式とブラーマグプタの公式の一般化にあたる。",
    conditions: "凸四角形 ABCD の4辺の長さを a = AB, b = BC, c = CD, d = DA、半周長を s = (a + b + c + d)/2、対角を A, C とする（B + D = 360° − (A + C) より cos²((B+D)/2) = cos²((A+C)/2) なので、もう一方の対角の組を用いても同じ値になる）。",
    steps: [
      {
        text: "対角線 BD で四角形を △ABD と △BCD に分け、2つの三角形の面積の和から 16S² をつくる。",
        math: "4S = 2ad\\sin A + 2bc\\sin C \\implies 16S^2 = 4a^2d^2\\sin^2 A + 4b^2c^2\\sin^2 C + 8abcd\\sin A\\sin C"
      },
      {
        text: "△ABD と △BCD のそれぞれで余弦定理を使って BD² を2通りに表し、等置して両辺を2乗する。",
        math: "(a^2 + d^2 - b^2 - c^2)^2 = (2ad\\cos A - 2bc\\cos C)^2 = 4a^2d^2\\cos^2 A + 4b^2c^2\\cos^2 C - 8abcd\\cos A\\cos C"
      },
      {
        text: "2式を辺々足し合わせ、sin²θ + cos²θ = 1 と加法定理 cos(A + C) = cos A cos C − sin A sin C を適用する。",
        math: "16S^2 + (a^2 + d^2 - b^2 - c^2)^2 = 4a^2d^2 + 4b^2c^2 - 8abcd\\cos(A + C)"
      },
      {
        text: "半角の公式 cos(A + C) = 2cos²((A+C)/2) − 1 を代入して平方の差の形に整理する。",
        math: "16S^2 = 4(ad + bc)^2 - (a^2 + d^2 - b^2 - c^2)^2 - 16abcd\\cos^2\\frac{A+C}{2}"
      },
      {
        text: "前の2項を因数分解すると 16(s−a)(s−b)(s−c)(s−d) となるため、両辺を 16 で割って平方根をとる。",
        math: "4(ad+bc)^2 - (a^2+d^2-b^2-c^2)^2 = 16(s-a)(s-b)(s-c)(s-d) \\implies S = \\sqrt{(s-a)(s-b)(s-c)(s-d) - abcd\\cos^2\\frac{A+C}{2}}"
      }
    ],
    example: {
      question: "4辺の長さが a = 3, b = 4, c = 5, d = 6 で、向かい合う2つの内角の和が A + C = 120° である凸四角形 ABCD の面積 S を求めよ。",
      math: "s = \\frac{3+4+5+6}{2} = 9, \\quad S = \\sqrt{(9-3)(9-4)(9-5)(9-6) - 3\\cdot 4\\cdot 5\\cdot 6\\cos^2 60^\\circ} = \\sqrt{6\\cdot 5\\cdot 4\\cdot 3 - 360\\cdot\\frac{1}{4}} = \\sqrt{360 - 90} = \\sqrt{270} = 3\\sqrt{30}",
      answer: "3√30"
    },
    curriculumNote: "高校数学Ⅰ「図形と計量」の発展内容。4辺を固定したとき、cos²((A+C)/2) = 0 すなわち A + C = 180°（円に内接するとき）に面積が最大になることも直ちにわかる。",
    keywords: "ブレートシュナイダー 四角形 面積 ヘロン ブラーマグプタ 対角の和 余弦定理 発展"
  },
  {
    id: "math-brahmagupta",
    subject: "math",
    level: "high",
    course: "math-1",
    unit: "図形の計量",
    advanced: true,
    title: "ブラーマグプタの公式",
    formula: "S = \\sqrt{(s-a)(s-b)(s-c)(s-d)} \\quad \\left(s = \\frac{a+b+c+d}{2}\\right)",
    summary: "円に内接する四角形の面積を、4辺の長さだけから直接求める公式。1辺を 0 とみなすとヘロンの公式に一致する。",
    conditions: "円に内接する凸四角形 ABCD の4辺の長さを a, b, c, d、半周長を s = (a + b + c + d)/2 とする。円に内接しない一般の四角形にはそのまま使えない点に注意する。",
    steps: [
      {
        text: "四角形 ABCD が円に内接するため、向かい合う内角の和は A + C = 180° となる。",
        math: "A + C = 180^\\circ \\implies \\cos C = -\\cos A, \\quad \\sin C = \\sin A"
      },
      {
        text: "ブレートシュナイダーの公式に (A + C)/2 = 90° を代入すると、余弦の項が 0 になって消える。",
        math: "\\cos^2\\frac{A+C}{2} = \\cos^2 90^\\circ = 0"
      },
      {
        text: "残った平方根の式がブラーマグプタの公式である（d = 0 とおけばヘロンの公式 S = √(s(s−a)(s−b)(s−c)) を得る）。",
        math: "S = \\sqrt{(s-a)(s-b)(s-c)(s-d)}"
      }
    ],
    example: {
      question: "円に内接する四角形 ABCD の4辺の長さが a = 8, b = 7, c = 4, d = 1 のとき、この四角形の面積 S を求めよ。",
      math: "s = \\frac{8+7+4+1}{2} = 10, \\quad S = \\sqrt{(10-8)(10-7)(10-4)(10-1)} = \\sqrt{2\\cdot 3\\cdot 6\\cdot 9} = \\sqrt{324} = 18",
      answer: "18"
    },
    curriculumNote: "高校数学Ⅰ「図形と計量」の発展内容。大学入試の記述答案では、余弦定理で cos A を求めて面積を出し、本公式を検算に用いると安全である。",
    keywords: "ブラーマグプタ 円に内接する四角形 面積 ヘロンの公式 ブレートシュナイダー 検算 発展"
  },
  {
    id: "math-ptolemy",
    subject: "math",
    level: "high",
    course: "math-a",
    unit: "図形の性質",
    advanced: true,
    title: "トレミーの定理",
    formula: "AC \\cdot BD = AB \\cdot CD + BC \\cdot DA",
    summary: "円に内接する四角形では、2本の対角線の長さの積が、向かい合う2組の辺の積の和に等しい。",
    conditions: "凸四角形 ABCD が円に内接するときに成り立つ。一般の凸四角形では AC·BD ≤ AB·CD + BC·DA（トレミーの不等式）が成り立ち、等号成立は4点が同一円周上にあることと同値である。",
    steps: [
      {
        text: "対角線 BD 上に ∠BAE = ∠CAD を満たす点 E をとる。",
        math: "\\angle BAE = \\angle CAD"
      },
      {
        text: "弧 AD に対する円周角より ∠ABE = ∠ACD なので、2角が等しく △ABE ∽ △ACD が成り立つ。",
        math: "\\frac{BE}{CD} = \\frac{AB}{AC} \\implies AC \\cdot BE = AB \\cdot CD"
      },
      {
        text: "∠BAC = ∠BAE + ∠EAC = ∠CAD + ∠EAC = ∠EAD であり、弧 AB の円周角より ∠ACB = ∠ADE なので △ABC ∽ △AED が成り立つ。",
        math: "\\frac{ED}{BC} = \\frac{DA}{AC} \\implies AC \\cdot ED = BC \\cdot DA"
      },
      {
        text: "2つの等式を辺々足し合わせ、BE + ED = BD を用いると定理が示される。",
        math: "AC(BE + ED) = AB\\cdot CD + BC\\cdot DA \\implies AC\\cdot BD = AB\\cdot CD + BC\\cdot DA"
      }
    ],
    example: {
      question: "1辺の長さが 7 の正三角形 ABC の外接円において、点 A を含まない弧 BC 上に点 P をとり、PB = 3, PC = 5 とする。線分 PA の長さを求めよ。",
      math: "PA\\cdot BC = PB\\cdot CA + PC\\cdot AB \\implies 7\\cdot PA = 3\\cdot 7 + 5\\cdot 7 \\implies PA = 3 + 5 = 8",
      answer: "PA = 8"
    },
    curriculumNote: "高校数学A「図形の性質」の発展内容。余弦定理や三角比の加法定理の幾何的別証にもつながる重要定理である。",
    keywords: "トレミーの定理 円に内接する四角形 対角線 相似 正三角形 発展"
  },
  {
    id: "math-stewart",
    subject: "math",
    level: "high",
    course: "math-a",
    unit: "図形の性質",
    advanced: true,
    title: "スチュワートの定理と中線定理",
    formula: "b^2 m + c^2 n = a(d^2 + mn) \\quad (a = m + n)",
    summary: "三角形の1辺を内分する点と対頂点を結ぶ線分の長さを求める定理。中点の場合（m = n）が有名なパップスの中線定理になる。",
    conditions: "△ABC の3辺を a = BC, b = CA, c = AB とし、辺 BC 上の点 D に対し BD = m, DC = n（m + n = a）、AD = d とする。特に D が中点（m = n = a/2）のとき b² + c² = 2(d² + m²) となる。",
    steps: [
      {
        text: "∠ADB = θ とおくと ∠ADC = 180° − θ であり、cos(180° − θ) = −cos θ が成り立つ。",
        math: "\\cos\\angle ADC = -\\cos\\angle ADB"
      },
      {
        text: "△ABD と △ACD にそれぞれ余弦定理を適用し、cos θ について表す。",
        math: "c^2 = d^2 + m^2 - 2dm\\cos\\theta, \\qquad b^2 = d^2 + n^2 + 2dn\\cos\\theta"
      },
      {
        text: "第1式に n、第2式に m を掛けて辺々足し、cos θ の項を消去する。",
        math: "b^2 m + c^2 n = (m+n)d^2 + mn(m+n) = a(d^2 + mn)"
      },
      {
        text: "特に D が辺 BC の中点 M（m = n = BM、a = 2m）のとき、両辺を m で割ると中線定理が得られる。",
        math: "b^2 m + c^2 m = 2m(AM^2 + m^2) \\implies AB^2 + AC^2 = 2(AM^2 + BM^2)"
      }
    ],
    example: {
      question: "△ABC において AB = 5, AC = 7, BC = 6 とする。辺 BC を 1 : 2 に内分する点 D（BD = 2, DC = 4）をとるとき、線分 AD の長さを求めよ。",
      math: "7^2\\cdot 2 + 5^2\\cdot 4 = 6(AD^2 + 2\\cdot 4) \\implies 98 + 100 = 6(AD^2 + 8) \\implies AD^2 + 8 = 33 \\implies AD = 5",
      answer: "AD = 5"
    },
    curriculumNote: "高校数学A「図形の性質」および数学Ⅰ「図形と計量」の発展内容。角の二等分線の長さや中線の長さを素早く求める道具として有用である。",
    keywords: "スチュワートの定理 中線定理 パップスの定理 三角形 内分点 線分の長さ 余弦定理 発展"
  }
);

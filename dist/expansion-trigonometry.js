"use strict";
(globalThis.FormulaData = globalThis.FormulaData || []).push(
  {
    id: "math-trig-triple-angle",
    subject: "math",
    level: "high",
    course: "math-2",
    unit: "三角関数",
    advanced: true,
    title: "三倍角の公式",
    formula: "\\sin 3\\theta = 3\\sin\\theta - 4\\sin^3\\theta, \\qquad \\cos 3\\theta = 4\\cos^3\\theta - 3\\cos\\theta",
    summary: "角 3θ の正弦・余弦を、角 θ の正弦・余弦の3次多項式で表す公式。三角方程式や 18°・36° の三角比の算出、三角関数の積分で活躍する。",
    conditions: "任意の実数 θ に対して成り立つ。正接については tan 3θ = (3tan θ − tan³θ)/(1 − 3tan²θ)（cos θ ≠ 0, cos 3θ ≠ 0）。sin 3θ と cos 3θ で3乗の項と1次の項の符号が逆になる点に注意する。",
    steps: [
      {
        text: "3θ = 2θ + θ として加法定理を適用する。",
        math: "\\sin 3\\theta = \\sin 2\\theta\\cos\\theta + \\cos 2\\theta\\sin\\theta"
      },
      {
        text: "二倍角の公式 sin 2θ = 2sin θ cos θ、cos 2θ = 1 − 2sin²θ と cos²θ = 1 − sin²θ を使って sin θ だけの式にそろえる。",
        math: "\\sin 3\\theta = 2\\sin\\theta(1 - \\sin^2\\theta) + (1 - 2\\sin^2\\theta)\\sin\\theta = 3\\sin\\theta - 4\\sin^3\\theta"
      },
      {
        text: "同様に cos 3θ = cos(2θ + θ) を展開し、cos 2θ = 2cos²θ − 1 と sin²θ = 1 − cos²θ を使って cos θ だけにそろえる。",
        math: "\\cos 3\\theta = (2\\cos^2\\theta - 1)\\cos\\theta - 2(1 - \\cos^2\\theta)\\cos\\theta = 4\\cos^3\\theta - 3\\cos\\theta"
      }
    ],
    example: {
      question: "三倍角の公式と二倍角の公式を用いて、sin 18° の値を求めよ。",
      math: "3\\cdot 18^\\circ = 90^\\circ - 2\\cdot 18^\\circ \\implies \\sin 54^\\circ = \\cos 36^\\circ; \\quad s = \\sin 18^\\circ\\text{ とおくと } 3s - 4s^3 = 1 - 2s^2 \\implies (s - 1)(4s^2 + 2s - 1) = 0 \\implies s = \\frac{\\sqrt{5} - 1}{4}",
      answer: "(√5 − 1)/4"
    },
    curriculumNote: "高校数学Ⅱ「三角関数」の発展内容。数Ⅲでは sin³θ = (3sin θ − sin 3θ)/4 や cos³θ = (3cos θ + cos 3θ)/4 として3乗の積分を1次の積分に直す用途でも使われる。",
    keywords: "三倍角の公式 3倍角 sin3θ cos3θ 加法定理 二倍角 sin18° 発展"
  },
  {
    id: "math-trig-half-angle-tan",
    subject: "math",
    level: "high",
    course: "math-3",
    unit: "積分法・体積（数Ⅲ）",
    advanced: true,
    title: "t = tan(θ/2) による三角関数の有理式表示",
    formula: "\\sin\\theta = \\frac{2t}{1+t^2}, \\quad \\cos\\theta = \\frac{1-t^2}{1+t^2}, \\quad \\tan\\theta = \\frac{2t}{1-t^2}, \\quad d\\theta = \\frac{2}{1+t^2}\\,dt \\quad \\left(t = \\tan\\frac{\\theta}{2}\\right)",
    summary: "t = tan(θ/2) とおくことで、sin θ・cos θ・tan θ および微小量 dθ をすべて t の有理式に変換する置換（ワイエルシュトラス置換）。",
    conditions: "θ ≠ (2n + 1)π（n は整数）の範囲で定義される。sin θ と cos θ の分数関数を積分したいときに、必ず有理関数の積分に帰着できる万能の置換である。",
    steps: [
      {
        text: "α = θ/2 とおくと t = tan α であり、1/cos²α = 1 + tan²α = 1 + t² が成り立つ。",
        math: "\\cos^2\\frac{\\theta}{2} = \\frac{1}{1 + t^2}"
      },
      {
        text: "二倍角の公式 sin θ = 2sin α cos α に sin α = t cos α を代入する。",
        math: "\\sin\\theta = 2\\tan\\alpha\\cos^2\\alpha = \\frac{2t}{1 + t^2}"
      },
      {
        text: "同様に cos θ = 2cos²α − 1 を t で表し、商 sin θ / cos θ から tan θ も求める。",
        math: "\\cos\\theta = \\frac{2}{1 + t^2} - 1 = \\frac{1 - t^2}{1 + t^2}, \\qquad \\tan\\theta = \\frac{2t}{1 - t^2}"
      },
      {
        text: "t = tan(θ/2) を θ で微分すると dt/dθ = 1/(2cos²(θ/2)) = (1 + t²)/2 となるので、dθ について解く。",
        math: "d\\theta = \\frac{2}{1 + t^2}\\,dt"
      }
    ],
    example: {
      question: "定積分 ∫[0→π/2] 1/(1 + sin x + cos x) dx の値を求めよ。",
      math: "t = \\tan\\frac{x}{2}\\text{ とおくと } 1 + \\sin x + \\cos x = \\frac{2(1+t)}{1+t^2}, \\quad \\int_0^{\\frac{\\pi}{2}} \\frac{dx}{1+\\sin x+\\cos x} = \\int_0^1 \\frac{1+t^2}{2(1+t)}\\cdot\\frac{2}{1+t^2}\\,dt = \\int_0^1 \\frac{dt}{1+t} = \\Big[\\log(1+t)\\Big]_0^1 = \\log 2",
      answer: "log 2"
    },
    curriculumNote: "高校数学Ⅲ「積分法」の発展内容。単位円上の点 (cos θ, sin θ) を (−1, 0) を通る傾き t の直線との交点として媒介変数表示することにも対応している。",
    keywords: "ワイエルシュトラス置換 tan(θ/2) 半角の正接 有理式表示 三角関数の積分 置換積分 発展"
  },
  {
    id: "math-triangle-inradius-circumradius",
    subject: "math",
    level: "high",
    course: "math-1",
    unit: "図形の計量",
    advanced: true,
    title: "内接円・外接円半径と三角形の面積",
    formula: "S = rs = \\frac{abc}{4R} \\qquad \\left(s = \\frac{a+b+c}{2}\\right)",
    summary: "三角形の面積 S と内接円の半径 r、外接円の半径 R を3辺の長さ a, b, c で直接結び付ける2つの重要関係式。",
    conditions: "△ABC の3辺の長さを a, b, c、半周長を s = (a + b + c)/2、面積を S、内接円の半径を r、外接円の半径を R とする。ヘロンの公式と併用すると、3辺だけから r と R が直ちに求まる。",
    steps: [
      {
        text: "内心 I から各頂点へ線分を引いて △ABC を3つの三角形 △IBC, △ICA, △IAB に分割する。各三角形の高さはいずれも内接円の半径 r に等しい。",
        math: "S = \\frac{1}{2}ar + \\frac{1}{2}br + \\frac{1}{2}cr = \\frac{a + b + c}{2}r = rs"
      },
      {
        text: "一方、正弦定理 a / sin A = 2R より sin A = a / (2R) と表せる。",
        math: "\\sin A = \\frac{a}{2R}"
      },
      {
        text: "三角形の面積公式 S = (1/2)bc sin A に sin A = a/(2R) を代入すると外接円半径を含む式が得られる。",
        math: "S = \\frac{1}{2}bc\\cdot\\frac{a}{2R} = \\frac{abc}{4R}"
      }
    ],
    example: {
      question: "3辺の長さが a = 13, b = 14, c = 15 である △ABC の面積 S、内接円の半径 r、外接円の半径 R を求めよ。",
      math: "s = \\frac{13+14+15}{2} = 21, \\quad S = \\sqrt{21\\cdot 8\\cdot 7\\cdot 6} = 84, \\quad r = \\frac{S}{s} = \\frac{84}{21} = 4, \\quad R = \\frac{abc}{4S} = \\frac{13\\cdot 14\\cdot 15}{4\\cdot 84} = \\frac{65}{8}",
      answer: "S = 84、r = 4、R = 65/8"
    },
    curriculumNote: "高校数学Ⅰ「図形と計量」の発展内容。さらに r / R = 4 sin(A/2) sin(B/2) sin(C/2) ≤ 1/2（オイラーの不等式 R ≥ 2r）にも発展する。",
    keywords: "内接円 外接円 半径 三角形の面積 S=rs S=abc/4R 正弦定理 ヘロンの公式 発展"
  }
);

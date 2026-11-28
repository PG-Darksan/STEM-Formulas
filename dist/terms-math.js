"use strict";
(globalThis.FormulaTerms = globalThis.FormulaTerms || []).push(
  {
    id: "term-math-absolute-value",
    subject: "math",
    level: "middle",
    course: "middle-1",
    unit: "正の数・負の数",
    title: "絶対値",
    summary: "数直線上で、原点 0 からその数を表す点までの距離。符号を取り除いた大きさであり、常に 0 以上になる。",
    definition: "数直線上で、原点 0 から数 a を表す点までの距離を a の絶対値といい、記号 |a| で表す。",
    points: [
      {
        text: "正の数や 0 の絶対値はその数自身、負の数の絶対値は符号を逆にした正の数になる。",
        math: "|a| = \\begin{cases} a & (a \\ge 0) \\\\ -a & (a < 0) \\end{cases}"
      },
      {
        text: "負の数どうしの大小では、絶対値が大きい数ほど数直線上の左側にあり、数としては小さい。",
        math: "-5 < -2 \\quad (|-5| = 5 > |-2| = 2)"
      },
      {
        text: "高校数学では 2 点間の距離 |a − b| や絶対値を含む不等式へと発展する。",
        math: "|x| < c \\iff -c < x < c \\quad (c > 0)"
      }
    ],
    example: {
      question: "−4 と +4 の絶対値、および絶対値が 2 以下になる整数をすべて答えよ。",
      math: "|-4| = 4, \\quad |+4| = 4; \\qquad |n| \\le 2 \\iff n \\in \\{-2, -1, 0, 1, 2\\}",
      answer: "−4 と +4 の絶対値はともに 4。絶対値が 2 以下の整数は −2, −1, 0, 1, 2 の 5 個。"
    },
    related: ["math-jh-signed-add", "math-absolute-inequality"],
    keywords: "絶対値 原点 距離 数直線 符号 正の数 負の数 大小"
  },
  {
    id: "term-math-function-domain-range",
    subject: "math",
    level: "middle",
    course: "middle-1",
    unit: "比例・反比例",
    title: "関数・変数・変域",
    summary: "x の値が決まるとそれに対応して y の値がただ 1 つに決まる関係が「関数」。x や y のとりうる範囲を「変域」という。",
    definition: "ともなって変わる2つの変数 x, y があり、x の値を決めるとそれに対応する y の値がただ1つに決まるとき、y は x の関数であるという。変数のとりうる値の範囲を変域といい、特に x の変域を定義域、y の変域を値域と呼ぶことがある。",
    points: [
      {
        text: "1つの x に対して y が2つ以上対応したり、決まらなかったりする場合は関数ではない。",
        math: "x \\longmapsto y \\quad \\text{（ただ1つの対応）}"
      },
      {
        text: "変域に端点を含むときは ≤（以上・以下）、含まないときは <（より大きい・未満）で区別し、グラフ上では黒丸 ● と白丸 ○ で表す。",
        math: "-2 \\le x < 3"
      },
      {
        text: "y の変域を求めるときは、端点の値だけでなくグラフの増減（特に2次関数では頂点を含むか）を必ず確認する。"
      }
    ],
    example: {
      question: "比例 y = −2x で x の変域が −1 ≤ x ≤ 3 のとき、y の変域を求めよ。",
      math: "x = -1 \\implies y = 2, \\quad x = 3 \\implies y = -6 \\implies -6 \\le y \\le 2",
      answer: "−6 ≤ y ≤ 2"
    },
    related: ["math-jh-proportion-graph", "math-proportion", "math-inverse-proportion"],
    keywords: "関数 変数 変域 定義域 値域 不等号 対応 比例 反比例"
  },
  {
    id: "term-math-definition-theorem-converse",
    subject: "math",
    level: "middle",
    course: "middle-2",
    unit: "図形の合同・証明",
    title: "定義・定理・逆",
    summary: "言葉の意味の約束が「定義」、定義から証明された重要な性質が「定理」、仮定と結論を入れ替えた命題が「逆」である。",
    definition: "用語の意味をはっきり述べた約束を「定義」、すでに認められた事柄から証明された性質のうち特に重要なものを「定理」という。命題「p ならば q」に対して、仮定と結論を入れ替えた「q ならば p」を元の命題の「逆」という。",
    points: [
      {
        text: "定義は証明するものではなく出発点となる約束であり、定理は定義や既知の性質を根拠に証明して導く。",
        math: "\\text{二等辺三角形の定義：} AB = AC \\implies \\text{定理：} \\angle B = \\angle C"
      },
      {
        text: "元の命題が正しくても、その逆が常に正しいとは限らない。逆が正しくないことを示す1つの例を「反例」という。",
        math: "p \\implies q \\text{ が真でも、} q \\implies p \\text{ は偽になりうる}"
      },
      {
        text: "正しい定理の逆も証明できるときは「〜の逆」として判定条件（例：平行四辺形になる条件、三平方の定理の逆）に利用できる。"
      }
    ],
    example: {
      question: "命題「a > 0 かつ b > 0 ならば ab > 0」の逆を述べ、それが正しいかどうか反例を挙げて判定せよ。",
      math: "\\text{逆：} ab > 0 \\implies a > 0 \\text{ かつ } b > 0; \\quad \\text{反例：} a = -1, \\; b = -2 \\; (ab = 2 > 0)",
      answer: "逆は「ab > 0 ならば a > 0 かつ b > 0」。a = −1, b = −2 のような反例があるため正しくない（偽）。"
    },
    related: ["math-jh-congruence-proof", "math-jh-isosceles-right", "math-jh-equal-area"],
    keywords: "定義 定理 逆 仮定 結論 反例 証明 命題"
  },
  {
    id: "term-math-square-root",
    subject: "math",
    level: "middle",
    course: "middle-3",
    unit: "平方根",
    title: "平方根と根号",
    summary: "2乗して a になる数が「a の平方根」。そのうち 0 以上のものを根号 √ を用いて √a と書く。",
    definition: "2乗すると a になる数（x² = a を満たす数 x）を a の平方根という。正の数 a には正と負の2つの平方根があり、正の方を √a、負の方を −√a と表す（0 の平方根は 0 のみ）。",
    points: [
      {
        text: "「9 の平方根」は ±3 の2つだが、「√9」は正の平方根だけを指し +3 のみである点に注意する。",
        math: "\\sqrt{9} = 3, \\qquad \\text{9 の平方根は } \\pm 3"
      },
      {
        text: "a ≥ 0 のとき (√a)² = a であり、一般の実数 a に対して √(a²) = |a| となる。",
        math: "\\sqrt{a^2} = |a| \\quad (a < 0 \\text{ のとき } \\sqrt{a^2} = -a)"
      },
      {
        text: "√2 や √3 のように分数（整数/整数）で表せない数は無理数となる。"
      }
    ],
    example: {
      question: "16 の平方根と √16、および √((−5)²) の値をそれぞれ答えよ。",
      math: "x^2 = 16 \\implies x = \\pm 4, \\quad \\sqrt{16} = 4, \\quad \\sqrt{(-5)^2} = \\sqrt{25} = 5",
      answer: "16 の平方根は ±4、√16 = 4、√((−5)²) = 5"
    },
    related: ["math-square-root", "math-jh-root-sum", "math-jh-rational-irrational"],
    keywords: "平方根 根号 ルート 有理数 無理数 2乗 ±"
  },
  {
    id: "term-math-similarity-ratio",
    subject: "math",
    level: "middle",
    course: "middle-3",
    unit: "相似・円・三平方",
    title: "相似と相似比",
    summary: "形を変えずに一定の割合で拡大・縮小して重なる関係が「相似」。対応する辺の長さの比を「相似比」という。",
    definition: "一方の図形を一定の割合に拡大または縮小したものが他方の図形と合同になるとき、2つの図形は相似であるといい、記号 ∽ で表す。相似な図形の対応する線分の長さの比を相似比という。",
    points: [
      {
        text: "相似な図形では、対応する辺の長さの比はすべて等しく、対応する角の大きさはそれぞれ等しい。",
        math: "\\triangle ABC \\sim \\triangle DEF \\implies AB:DE = BC:EF = CA:FD, \\quad \\angle A = \\angle D"
      },
      {
        text: "相似比が m : n のとき、平面図形の面積比は m² : n²、相似な立体の表面積比は m² : n²、体積比は m³ : n³ になる。",
        math: "\\text{長さ比 } m:n \\implies \\text{面積比 } m^2:n^2, \\quad \\text{体積比 } m^3:n^3"
      },
      {
        text: "相似比が 1 : 1 の相似は合同と一致する。"
      }
    ],
    example: {
      question: "相似比が 2 : 3 である2つの相似な円錐について、表面積比と体積比を求めよ。",
      math: "\\text{表面積比} = 2^2 : 3^2 = 4 : 9, \\qquad \\text{体積比} = 2^3 : 3^3 = 8 : 27",
      answer: "表面積比は 4 : 9、体積比は 8 : 27"
    },
    related: ["math-similarity", "math-jh-similarity-proof", "math-jh-similar-solids"],
    keywords: "相似 相似比 拡大 縮小 面積比 体積比 対応"
  },
  {
    id: "term-math-discriminant-double-root",
    subject: "math",
    level: "high",
    course: "math-1",
    unit: "二次関数",
    title: "判別式と重解",
    summary: "2次方程式の実数解の個数と、放物線と x 軸の共有点の個数を符号だけで判定する式 D = b² − 4ac。D = 0 のときのただ1つの解を重解という。",
    definition: "実数係数の2次方程式 ax² + bx + c = 0（a ≠ 0）に対し、解の公式の根号の中身 D = b² − 4ac を判別式という。D = 0 のとき方程式は a(x + b/(2a))² = 0 となり、2つの解が一致した解 x = −b/(2a) を重解と呼ぶ。",
    points: [
      {
        text: "判別式 D の符号により、実数解の個数と放物線 y = ax² + bx + c が x 軸と共有する点の個数が対応する。",
        math: "D > 0 \\text{：異なる2つの実数解（2点で交わる）}, \\quad D = 0 \\text{：重解（接する）}, \\quad D < 0 \\text{：実数解なし（共有点なし）}"
      },
      {
        text: "1次の係数 b が偶数（b = 2b'）のときは、計算を簡単にするため D/4 = (b')² − ac を用いるのが定石である。",
        math: "\\frac{D}{4} = b'^2 - ac"
      },
      {
        text: "重解をもつとき、放物線の頂点が x 軸上に乗るため、グラフは x 軸に接する。"
      }
    ],
    example: {
      question: "2次方程式 x² − 6x + k = 0 が重解をもつような定数 k の値と、そのときの重解を求めよ。",
      math: "\\frac{D}{4} = (-3)^2 - 1\\cdot k = 9 - k = 0 \\implies k = 9; \\qquad (x - 3)^2 = 0 \\implies x = 3",
      answer: "k = 9、重解は x = 3"
    },
    related: ["math-discriminant", "math-quadratic-formula", "math-quadratic-sign"],
    keywords: "判別式 重解 D=b^2-4ac D/4 2次方程式 実数解 共有点 接する"
  },
  {
    id: "term-math-conditional-and-independent",
    subject: "math",
    level: "high",
    course: "math-a",
    unit: "場合の数・確率",
    title: "条件付き確率と事象の独立",
    summary: "事象 A が起きたとわかったもとで事象 B が起きる確率が「条件付き確率」。A の有無が B の確率を変えないとき2事象は「独立」という。",
    definition: "P(A) > 0 のとき、事象 A が起こったという条件のもとで事象 B が起こる確率を P_A(B) = P(A ∩ B)/P(A) と定義し、条件付き確率という。特に P(A ∩ B) = P(A)P(B) が成り立つとき、事象 A と B は互いに独立であるという。",
    points: [
      {
        text: "条件付き確率は、標本空間を全体 U から事象 A へ絞り込んだ割合として理解できる。",
        math: "P_A(B) = \\frac{P(A \\cap B)}{P(A)} = \\frac{n(A \\cap B)}{n(A)}"
      },
      {
        text: "A と B が独立（P(A) > 0）であることと、条件付き確率が元の確率と一致すること P_A(B) = P(B) は同値である。",
        math: "P(A \\cap B) = P(A)P(B) \\iff P_A(B) = P(B)"
      },
      {
        text: "「排反（A ∩ B = ∅）」と「独立（P(A ∩ B) = P(A)P(B)）」は別概念。P(A) > 0 かつ P(B) > 0 なら排反な2事象は決して独立にならない。"
      }
    ],
    example: {
      question: "さいころを1回投げるとき、偶数の目が出る事象 A と 3 の倍数の目が出る事象 B は独立か調べよ。",
      math: "P(A) = \\frac{3}{6} = \\frac{1}{2}, \\; P(B) = \\frac{2}{6} = \\frac{1}{3}, \\; P(A \\cap B) = P(\\{6\\}) = \\frac{1}{6} = P(A)P(B)",
      answer: "P(A ∩ B) = P(A)P(B) が成り立つため、事象 A と B は独立である。"
    },
    related: ["math-conditional-probability", "math-independent-events", "math-bayes"],
    keywords: "条件付き確率 独立 従属 排反 乗法定理 ベイズ 確率"
  },
  {
    id: "term-math-directed-segment-ratio",
    subject: "math",
    level: "high",
    course: "math-a",
    unit: "図形の性質",
    title: "内分と外分",
    summary: "線分 AB 上で距離比が m : n になる点が「内分点」、線分 AB の延長上で距離比が m : n になる点が「外分点」。",
    definition: "線分 AB 上の点 P が AP : PB = m : n（m > 0, n > 0）を満たすとき、P は線分 AB を m : n に内分するという。線分 AB の延長上の点 Q が AQ : QB = m : n（m ≠ n）を満たすとき、Q は線分 AB を m : n に外分するという。",
    points: [
      {
        text: "外分点 Q は m > n のとき B の側、m < n のとき A の側の延長上に位置する（m = n のときは外分点は存在しない）。",
        math: "AQ : QB = m : n \\quad (m > n \\text{ なら } B \\text{ の外側}, \\; m < n \\text{ なら } A \\text{ の外側})"
      },
      {
        text: "座標平面やベクトルでは、外分は内分公式の n を −n に置き換えた形として統一的に扱える。",
        math: "\\text{内分：}\\frac{n\\vec{a} + m\\vec{b}}{m + n}, \\qquad \\text{外分：}\\frac{-n\\vec{a} + m\\vec{b}}{m - n}"
      },
      {
        text: "三角形の内角・外角の二等分線は、対辺を残り2辺の比にそれぞれ内分・外分する。"
      }
    ],
    example: {
      question: "数直線上の2点 A(1), B(7) について、線分 AB を 2 : 1 に内分する点 P と外分する点 Q の座標を求めよ。",
      math: "P = \\frac{1\\cdot 1 + 2\\cdot 7}{2 + 1} = 5, \\qquad Q = \\frac{-1\\cdot 1 + 2\\cdot 7}{2 - 1} = 13",
      answer: "内分点 P(5)、外分点 Q(13)"
    },
    related: ["math-a-parallel-ratios", "math-angle-bisector", "math-segment-ratio-coordinate"],
    keywords: "内分 外分 内分点 外分点 線分の比 角の二等分線"
  },
  {
    id: "term-math-concurrent-collinear",
    subject: "math",
    level: "high",
    course: "math-a",
    unit: "図形の性質",
    title: "共点と共線",
    summary: "3本以上の直線が1点で交わる性質が「共点」、3個以上の点が1本の直線上にある性質が「共線」。チェバ・メネラウスの定理と深く結び付く。",
    definition: "3本以上の直線がただ1つの点を共有するとき、それらの直線は共点である（1点で交わる）という。3個以上の点が同一の直線上にあるとき、それらの点は共線である（一直線上にある）という。",
    points: [
      {
        text: "三角形の重心・外心・内心・垂心は、それぞれ3本の中線・垂直二等分線・角の二等分線・垂線が共点であることから定義される。",
        math: "\\text{チェバの定理の逆} \\iff \\text{3直線 } AD, BE, CF \\text{ が共点（または平行）}"
      },
      {
        text: "3点が同一直線上にあること（共線）を示すには、メネラウスの定理の逆やベクトルでの実数倍関係を用いる。",
        math: "\\text{メネラウスの定理の逆} \\iff \\text{3点 } P, Q, R \\text{ が共線}"
      },
      {
        text: "座標やベクトルで共線を示すときは、点 C が直線 AB 上にある条件を AC = k AB（k は実数）または OC = (1−t)OA + tOB と表す。"
      }
    ],
    example: {
      question: "△ABC の辺 BC, CA, AB の中点をそれぞれ L, M, N とするとき、3直線 AL, BM, CN が1点で交わることをチェバの定理の逆で確認せよ。",
      math: "\\frac{AN}{NB}\\cdot\\frac{BL}{LC}\\cdot\\frac{CM}{MA} = 1\\cdot 1\\cdot 1 = 1",
      answer: "辺の比の積が 1 となるため、3本の中線は1点（重心）で交わる（共点）。"
    },
    related: ["math-ceva", "math-menelaus", "math-a-triangle-centroid"],
    keywords: "共点 共線 1点で交わる 同一直線上 チェバの定理 メネラウスの定理 重心"
  },
  {
    id: "term-math-equation-and-identity",
    subject: "math",
    level: "high",
    course: "math-2",
    unit: "式と証明・複素数",
    title: "方程式と恒等式",
    summary: "特定の文字の値だけで成り立つ等式が「方程式」、文字にどんな値を入れても常に成り立つ等式が「恒等式」である。",
    definition: "含まれる文字に特定の値を代入したときにだけ成り立つ等式を「方程式」といい、その値を解という。これに対し、文字にどのような値を代入しても常に成り立つ等式を「恒等式」という。",
    points: [
      {
        text: "多項式の恒等式 ax² + bx + c = a'x² + b'x + c' では、両辺の同じ次数の係数がすべて等しい（係数比較法）。",
        math: "ax^2 + bx + c = 0 \\text{ が } x \\text{ の恒等式} \\iff a = b = c = 0"
      },
      {
        text: "n 次多項式の等式は、異なる n + 1 個以上の x の値で成り立てば恒等式になる（数値代入法では必ず逆の確認を行う）。",
        math: "a(x-1)^2 + b(x-1) + c = x^2 \\text{ なら } x = 1, 0, 2 \\text{ 等を代入して決定し、展開して逆を確認}"
      },
      {
        text: "展開公式や三角関数の相互関係 sin²θ + cos²θ = 1 はすべて恒等式である。"
      }
    ],
    example: {
      question: "等式 a(x − 1) + b(x + 1) = 3x + 1 が x についての恒等式となるように定数 a, b の値を定めよ。",
      math: "(a + b)x + (-a + b) = 3x + 1 \\implies \\begin{cases} a + b = 3 \\\\ -a + b = 1 \\end{cases} \\implies a = 1, \\; b = 2",
      answer: "a = 1, b = 2"
    },
    related: ["math-identity-proof", "math-polynomial-remainder", "math-higher-polynomial-equations"],
    keywords: "恒等式 方程式 係数比較法 数値代入法 未定係数法 等式の証明"
  },
  {
    id: "term-math-radians",
    subject: "math",
    level: "high",
    course: "math-2",
    unit: "三角関数",
    title: "弧度法（ラジアン）",
    summary: "半径 r の円で、長さ r の弧に対する中心角を 1 ラジアンとする角の表し方。π ラジアン = 180° であり、三角関数の微分・積分の土台となる。",
    definition: "半径 r の円において、弧の長さが半径 r に等しいおうぎ形の中心角の大きさを 1 ラジアン（1 rad）と定め、これを単位として角を表す方法を弧度法という。通常、単位 rad は省略して実数で表す。",
    points: [
      {
        text: "度数法と弧度法の換算は 180° = π を基準にする。",
        math: "30^\\circ = \\frac{\\pi}{6}, \\quad 45^\\circ = \\frac{\\pi}{4}, \\quad 60^\\circ = \\frac{\\pi}{3}, \\quad 90^\\circ = \\frac{\\pi}{2}, \\quad 180^\\circ = \\pi"
      },
      {
        text: "弧度法を使うと、半径 r・中心角 θ のおうぎ形の弧の長さ l と面積 S が極めて簡潔に書ける。",
        math: "l = r\\theta, \\qquad S = \\frac{1}{2}r^2\\theta = \\frac{1}{2}rl"
      },
      {
        text: "数Ⅲの極限 lim[x→0] (sin x)/x = 1 や (sin x)' = cos x は、x を弧度法で測ったときにのみ成り立つ。"
      }
    ],
    example: {
      question: "120° を弧度法で表し、半径 6・中心角 120° のおうぎ形の弧の長さ l と面積 S を求めよ。",
      math: "120^\\circ = 120 \\cdot \\frac{\\pi}{180} = \\frac{2\\pi}{3}, \\qquad l = 6\\cdot\\frac{2\\pi}{3} = 4\\pi, \\qquad S = \\frac{1}{2}\\cdot 6^2\\cdot\\frac{2\\pi}{3} = 12\\pi",
      answer: "2π/3 ラジアン、弧の長さ 4π、面積 12π"
    },
    related: ["math-trig-graph-period", "math-sector", "math-trig-limit-zero"],
    keywords: "弧度法 ラジアン rad 度数法 おうぎ形 一般角 三角関数"
  },
  {
    id: "term-math-difference-quotient-derivative",
    subject: "math",
    level: "high",
    course: "math-2",
    unit: "微分法（数Ⅱ）",
    title: "平均変化率・微分係数・導関数",
    summary: "2点間の傾きが「平均変化率」、2点を限りなく近づけた極限値が「微分係数（接線の傾き）」、それを各 x に対する関数にしたものが「導関数」。",
    definition: "x が a から a + h まで変化するときの増加量の比 {f(a+h) − f(a)}/h を平均変化率といい、h → 0 の極限値 f'(a) を x = a における微分係数という。各 x に f'(x) を対応させる関数 f'(x) を導関数という。",
    points: [
      {
        text: "平均変化率はグラフ上の2点を通る割線の傾き、微分係数 f'(a) は点 (a, f(a)) における接線の傾きを表す。",
        math: "f'(a) = \\lim_{h \\to 0} \\frac{f(a+h) - f(a)}{h} = \\lim_{x \\to a} \\frac{f(x) - f(a)}{x - a}"
      },
      {
        text: "微分係数 f'(a) は「1つの数値」、導関数 f'(x) は「x の関数」であるという区別が重要。",
        math: "f'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}"
      },
      {
        text: "導関数 f'(x) の符号を調べると、元の関数 f(x) の増加・減少や極値がわかる。"
      }
    ],
    example: {
      question: "f(x) = x² について、x が 1 から 3 まで変化するときの平均変化率と、x = 1 における微分係数 f'(1) を求めよ。",
      math: "\\text{平均変化率} = \\frac{3^2 - 1^2}{3 - 1} = 4, \\qquad f'(1) = \\lim_{h \\to 0}\\frac{(1+h)^2 - 1^2}{h} = \\lim_{h \\to 0}(2 + h) = 2",
      answer: "平均変化率は 4、微分係数は f'(1) = 2"
    },
    related: ["math-power-derivative", "math-derivative-tangent-normal", "math-cubic-monotonicity"],
    keywords: "平均変化率 微分係数 導関数 接線の傾き 極限 微分"
  },
  {
    id: "term-math-antiderivative-definite-integral",
    subject: "math",
    level: "high",
    course: "math-2",
    unit: "積分法・面積（数Ⅱ）",
    title: "原始関数・不定積分・定積分",
    summary: "微分すると f(x) になる関数が「原始関数」、積分定数 C を含めた全体が「不定積分」、区間の両端の差 F(b) − F(a) が「定積分」である。",
    definition: "F'(x) = f(x) を満たす関数 F(x) を f(x) の原始関数といい、すべての原始関数を表す F(x) + C（C は積分定数）を不定積分 ∫f(x)dx という。また区間 [a, b] に対する数値 F(b) − F(a) を定積分 ∫[a→b] f(x)dx という。",
    points: [
      {
        text: "不定積分は「関数（積分定数 C つき）」、定積分は「1つの定数（値）」であり、定積分では積分定数 C が相殺して消える。",
        math: "\\int f(x)\\,dx = F(x) + C, \\qquad \\int_a^b f(x)\\,dx = \\Big[F(x)\\Big]_a^b = F(b) - F(a)"
      },
      {
        text: "定積分は、区間内で f(x) ≥ 0 のとき曲線 y = f(x) と x 軸の間の面積を表す（f(x) < 0 の部分は負の値になるため符号に注意）。"
      },
      {
        text: "上端が変数の定積分を微分すると元の被積分関数に戻る（微分積分学の基本定理）。",
        math: "\\frac{d}{dx}\\int_a^x f(t)\\,dt = f(x)"
      }
    ],
    example: {
      question: "f(x) = 3x² の不定積分と、区間 [1, 2] での定積分を求めよ。",
      math: "\\int 3x^2\\,dx = x^3 + C, \\qquad \\int_1^2 3x^2\\,dx = \\Big[x^3\\Big]_1^2 = 2^3 - 1^3 = 7",
      answer: "不定積分は x³ + C（C は積分定数）、定積分は 7"
    },
    related: ["math-definite-integral", "math-split-signed-area", "math-standard-antiderivatives"],
    keywords: "原始関数 不定積分 定積分 積分定数 面積 微積分学の基本定理"
  },
  {
    id: "term-math-random-variable-distribution",
    subject: "math",
    level: "high",
    course: "math-b",
    unit: "統計的な推測",
    title: "確率変数と確率分布",
    summary: "試行の結果によって値が確率的に決まる変数が「確率変数」、各値とその起こる確率の対応関係が「確率分布」である。",
    definition: "ある試行の結果によって値が定まり、それぞれの値をとる確率が決まっている変数 X を確率変数という。X のとりうる値 x₁, x₂, …, xₙ とそれぞれをとる確率 p₁, p₂, …, pₙ の対応（表や関数）を X の確率分布という。",
    points: [
      {
        text: "離散型の確率分布では、すべての確率が 0 以上で合計が必ず 1 になる。",
        math: "p_k \\ge 0, \\qquad \\sum_{k=1}^n p_k = 1"
      },
      {
        text: "確率分布が決まると、分布の中心を表す期待値 E(X) と散らばりを表す分散 V(X) が計算できる。",
        math: "E(X) = \\sum_{k=1}^n x_k p_k, \\qquad V(X) = E(X^2) - \\{E(X)\\}^2"
      },
      {
        text: "連続型の確率変数では確率密度関数 f(x) の積分で確率を表す（代表例：正規分布）。"
      }
    ],
    example: {
      question: "硬貨を2枚同時に投げるとき、表の出る枚数 X の確率分布と期待値 E(X) を求めよ。",
      math: "P(X=0)=\\frac{1}{4}, \\; P(X=1)=\\frac{1}{2}, \\; P(X=2)=\\frac{1}{4}; \\quad E(X) = 0\\cdot\\frac{1}{4} + 1\\cdot\\frac{1}{2} + 2\\cdot\\frac{1}{4} = 1",
      answer: "X = 0, 1, 2 の確率は順に 1/4, 1/2, 1/4。期待値 E(X) = 1。"
    },
    related: ["math-expectation", "math-probability-expectation-variance", "math-binomial-distribution"],
    keywords: "確率変数 確率分布 期待値 分散 離散型 連続型 統計的な推測"
  },
  {
    id: "term-math-limit-convergence",
    subject: "math",
    level: "high",
    course: "math-3",
    unit: "関数と極限",
    title: "極限・収束・発散・振動",
    summary: "n を限りなく大きくしたとき一定の値 α に近づくのが「収束」、それ以外が「発散」。発散には ±∞ に向かう場合と定まらず揺れる「振動」がある。",
    definition: "数列 {aₙ} において n を限りなく大きくするとき、aₙ がある一定の値 α に限りなく近づくなら「α に収束する」といい lim[n→∞] aₙ = α と書く。収束しないとき「発散する」といい、正・負の無限大に発散する場合と、どちらにも向かわない「振動」に分類される。",
    points: [
      {
        text: "等比数列 {rⁿ} の極限は公比 r の範囲で4通りに完全に分かれる。",
        math: "\\lim_{n \\to \\infty} r^n = \\begin{cases} \\infty & (r > 1) \\\\ 1 & (r = 1) \\\\ 0 & (|r| < 1) \\\\ \\text{振動} & (r \\le -1) \\end{cases}"
      },
      {
        text: "無限級数 ∑aₙ が収束するときは必ず lim[n→∞] aₙ = 0 が成り立つが、逆は成り立たない（反例：調和級数 ∑1/n は発散）。",
        math: "\\sum_{n=1}^{\\infty} a_n \\text{ が収束} \\implies \\lim_{n \\to \\infty} a_n = 0"
      },
      {
        text: "∞ − ∞ や ∞/∞ などの不定形は、最高次の項でくくる・有理化する・はさみうちの原理を使うなどして解消する。"
      }
    ],
    example: {
      question: "数列 aₙ = (−1)ⁿ、bₙ = (2n + 1)/(n + 3) の極限をそれぞれ調べよ。",
      math: "\\lim_{n \\to \\infty} (-1)^n \\text{ は振動（発散）}, \\qquad \\lim_{n \\to \\infty} \\frac{2 + 1/n}{1 + 3/n} = 2 \\text{（収束）}",
      answer: "{aₙ} は振動して発散する。{bₙ} は 2 に収束する。"
    },
    related: ["math-sequence-geometric-limits", "math-rational-limit-infinity", "math-infinite-series"],
    keywords: "極限 収束 発散 振動 無限大 不定形 数列の極限 無限級数"
  },
  {
    id: "term-math-inner-product-projection",
    subject: "math",
    level: "high",
    course: "math-c",
    unit: "ベクトル",
    title: "内積と正射影",
    summary: "2つのベクトルの向きの一致度と大きさの積を測るスカラー量が「内積」、一方のベクトルを他方の直線上へ垂直に落とした影が「正射影ベクトル」。",
    definition: "零ベクトルでない2つのベクトル a, b のなす角を θ（0 ≤ θ ≤ π）とするとき、a·b = |a||b|cos θ を内積という（一方が零ベクトルなら 0）。また b の終点から a の直線上に下ろした垂線の足が定めるベクトルを、b の a への正射影ベクトルという。",
    points: [
      {
        text: "内積は幾何定義 |a||b|cos θ と成分計算 a₁b₁ + a₂b₂（空間では + a₃b₃）の2通りで表され、垂直条件 a ⊥ b ⇔ a·b = 0 の判定に使う。",
        math: "\\vec{a}\\cdot\\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\theta = a_1 b_1 + a_2 b_2"
      },
      {
        text: "b の a（≠ 0）方向への正射影ベクトル p は、内積を使ってただちに書ける。",
        math: "\\vec{p} = \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}|^2}\\vec{a}"
      },
      {
        text: "b − p は a と直交するため、点から直線への垂線の足や最短距離を求める問題で強力な道具になる。"
      }
    ],
    example: {
      question: "a = (3, 4), b = (5, 0) のとき、内積 a·b と b の a への正射影ベクトル p を求めよ。",
      math: "\\vec{a}\\cdot\\vec{b} = 3\\cdot 5 + 4\\cdot 0 = 15, \\quad |\\vec{a}|^2 = 25 \\implies \\vec{p} = \\frac{15}{25}(3, 4) = \\left(\\frac{9}{5}, \\frac{12}{5}\\right)",
      answer: "内積は 15、正射影ベクトルは (9/5, 12/5)"
    },
    related: ["math-dot-product", "math-vector-projection", "math-vector-triangle-area"],
    keywords: "内積 正射影 正射影ベクトル 垂直条件 なす角 垂線の足 ベクトル"
  },
  {
    id: "term-math-asymptote",
    subject: "math",
    level: "high",
    course: "math-3",
    unit: "関数と極限",
    title: "漸近線",
    summary: "曲線上の点が無限遠へ近づくとき、曲線との距離が限りなく 0 に近づく直線。縦・横・斜めの3種類があり、グラフの概形を決める骨格になる。",
    definition: "曲線 y = f(x) 上の点が原点から限りなく遠ざかるとき、ある直線との距離が 0 に収束するなら、その直線を曲線の漸近線という。",
    points: [
      {
        text: "縦の漸近線（x = a）：x → a ± 0 で |f(x)| → ∞ となる直線（分数関数の分母が 0 になる点など）。",
        math: "\\lim_{x \\to a + 0} |f(x)| = \\infty \\text{ または } \\lim_{x \\to a - 0} |f(x)| = \\infty"
      },
      {
        text: "横の漸近線（y = c）：x → ∞ または x → −∞ で f(x) → c となる水平な直線。",
        math: "\\lim_{x \\to \\pm\\infty} f(x) = c"
      },
      {
        text: "斜めの漸近線（y = mx + n）：x → ±∞ で {f(x) − (mx + n)} → 0 となる直線。分数式では分子を分母で割って商と余りに分けると即座に見える。",
        math: "m = \\lim_{x \\to \\pm\\infty} \\frac{f(x)}{x}, \\qquad n = \\lim_{x \\to \\pm\\infty} \\{f(x) - mx\\}"
      }
    ],
    example: {
      question: "関数 y = (x² + 1)/x のすべての漸近線を求めよ。",
      math: "y = x + \\frac{1}{x} \\implies \\lim_{x \\to \\pm 0}|y| = \\infty, \\quad \\lim_{x \\to \\pm\\infty}(y - x) = \\lim_{x \\to \\pm\\infty}\\frac{1}{x} = 0",
      answer: "縦の漸近線 x = 0（y 軸）と、斜めの漸近線 y = x"
    },
    related: ["math-slant-asymptote", "math-rational-function-graph"],
    keywords: "漸近線 縦の漸近線 横の漸近線 斜めの漸近線 分数関数 双曲線 グラフの概形"
  }
);

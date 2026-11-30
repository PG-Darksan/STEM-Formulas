"use strict";
{
  const guides = (globalThis.FormulaGuides = globalThis.FormulaGuides || {});

  Object.assign(guides, {
    // ==================== 中学数学 ====================
    "math-mean": {
      primaryTitle: "総和をデータの個数で割る定義式",
      methods: [
        {
          title: "仮の平均（基準値との偏差）で計算する別解",
          steps: [
            {
              text: "データの中央付近にある扱いやすい数 x₀ を仮の平均として選び、各値との差 dᵢ = xᵢ − x₀ をとる。",
              math: "d_i = x_i - x_0 \\quad (i = 1, 2, \\dots, n)"
            },
            {
              text: "各 xᵢ = x₀ + dᵢ をすべて足して個数 n で割ると、x₀ はそのまま残り、差の平均だけを足せばよい形になる。",
              math: "\\bar{x} = \\frac{1}{n}\\sum_{i=1}^{n}(x_0 + d_i) = x_0 + \\frac{1}{n}\\sum_{i=1}^{n} d_i"
            }
          ]
        },
        {
          title: "度数分布表から階級値と相対度数で求める方法",
          steps: [
            {
              text: "値 xᵢ に度数 fᵢ を掛けて合計し、総度数 N = Σfᵢ で割る。個別の値と度数が分かれば平均値に等しい。階級値 xᵢ で各階級を代表させる場合、同じ計算で平均値を近似する。",
              math: "\\text{度数で重み付けした平均} = \\frac{1}{N}\\sum_{i=1}^{k}x_i f_i"
            },
            {
              text: "相対度数 rᵢ = fᵢ / N を重みとして掛け合わせる「加重平均」と見ることもできる。"
            }
          ]
        }
      ],
      tips: [
        {
          title: "検算は「偏差の和が 0」を使う",
          text: "求めた平均値から各データの差 (xᵢ − x̄) を足すと必ず 0 になる。暗算でプラス側とマイナス側がつり合うか見れば計算ミスをすぐ見抜ける。",
          math: "\\sum_{i=1}^{n}(x_i - \\bar{x}) = 0"
        },
        {
          title: "外れ値があるときは中央値も確認",
          text: "極端に大きい・小さい値が 1 つ混ざるだけで平均値は大きく引っ張られる。分布が偏った資料の比較では中央値と併用して判断する。"
        }
      ]
    },

    "math-jh-cone-net": {
      primaryTitle: "弧の長さと底面の円周の一致から導く方法",
      methods: [
        {
          title: "おうぎ形の面積公式 S = (1/2)lr を直接使う別解",
          steps: [
            {
              text: "円錐の側面を展開したおうぎ形は、半径が母線 l、弧の長さが底面の円周 2πr である。",
              math: "\\text{弧の長さ} = 2\\pi r"
            },
            {
              text: "おうぎ形の面積は「(1/2) × 半径 × 弧の長さ」で求められるため、中心角を経由せず一気に側面積が出る。",
              math: "S_{\\text{側}} = \\frac{1}{2} \\cdot l \\cdot 2\\pi r = \\pi r l"
            }
          ]
        },
        {
          title: "比例関係（中心角と弧の長さの比）で整理する方法",
          steps: [
            {
              text: "半径 l の完全な円の円周は 2πl、面積は πl² である。おうぎ形はそのうち 2πr / (2πl) = r / l の割合を占める。",
              math: "\\frac{\\theta}{360^\\circ} = \\frac{2\\pi r}{2\\pi l} = \\frac{r}{l}"
            },
            {
              text: "面積にも同じ割合 r / l を掛けると、πl² × (r / l) = πrl となる。",
              math: "S_{\\text{側}} = \\pi l^2 \\cdot \\frac{r}{l} = \\pi r l"
            }
          ]
        }
      ],
      tips: [
        {
          title: "3つの公式はすべて「r / l」が鍵",
          text: "中心角 = 360° × (r/l)、側面積 = πrl、表面積 = πr(l + r) はいずれも半径比 r/l から即座に再現できる。丸暗記ではなく比 r/l を軸に覚える。",
          math: "\\theta = 360^\\circ \\cdot \\frac{r}{l}, \\quad S_{\\text{側}} = \\pi r l, \\quad S_{\\text{表}} = \\pi r(l + r)"
        },
        {
          title: "最短経路問題は展開図の中心角が先",
          text: "円錐の側面上をひもが1周する最短距離の問題では、まず中心角 θ = 360°×(r/l) を求め、二等辺三角形の底辺を三平方や余弦定理で計算する。"
        }
      ]
    },

    "math-cone-pyramid-volume": {
      primaryTitle: "柱の体積の 1/3 としての公式",
      methods: [
        {
          title: "立方体を合同な 3 個の四角錐に分割する幾何的証明",
          steps: [
            {
              text: "1辺 a の立方体 ABCD-EFGH において、頂点 A と底面 EFGH・側面 BFGC・側面 CGHD をそれぞれ結ぶ 3 つの四角錐 A-EFGH, A-BFGC, A-CGHD を作る。"
            },
            {
              text: "これら 3 つの四角錐はすべて合同であり、隙間なく立方体全体を構成する。したがって各四角錐の体積は立方体の 1/3 である。",
              math: "V = \\frac{1}{3} a^3 = \\frac{1}{3} (a^2) \\cdot a = \\frac{1}{3} S h"
            }
          ]
        },
        {
          title: "定積分（相似な断面積の積分）による厳密な導出（数III）",
          steps: [
            {
              text: "頂点から距離 x の位置で底面に平行に切った断面は底面と相似比 x : h の相似形なので、断面積は S(x) = S(x/h)² となる。",
              math: "S(x) = S\\left(\\frac{x}{h}\\right)^2"
            },
            {
              text: "x = 0 から h まで積分すると、底面の形によらず係数 1/3 が導かれる。",
              math: "V = \\int_0^h S\\frac{x^2}{h^2}\\,dx = \\frac{S}{h^2}\\left[\\frac{x^3}{3}\\right]_0^h = \\frac{1}{3}Sh"
            }
          ]
        }
      ],
      tips: [
        {
          title: "「高さ」は必ず底面に垂直な距離",
          text: "斜角錐や斜円錐でも、カヴァリエリの原理により体積は (1/3)Sh で変わらない。母線や側稜の長さを高さと取り違えないこと。"
        },
        {
          title: "円錐台・角錐台は「大錐 − 小錐」と相似比の3乗",
          text: "高さの比が 1 : k なら体積比は 1 : k³。上の小錐を引くだけで錐台の体積を素早く正確に求められる。"
        }
      ]
    },

    "math-sphere-volume-area": {
      primaryTitle: "球の体積と表面積の基本公式",
      methods: [
        {
          title: "回転体の定積分（数III）による体積の導出",
          steps: [
            {
              text: "原点中心・半径 r の半円 y = √(r² − x²)（−r ≦ x ≦ r）を x 軸の周りに 1 回転させた立体が半径 r の球である。",
              math: "V = \\pi \\int_{-r}^{r} (r^2 - x^2)\\,dx = 2\\pi \\int_0^r (r^2 - x^2)\\,dx"
            },
            {
              text: "定積分を計算すると (4/3)πr³ が直接得られる。",
              math: "V = 2\\pi \\left[r^2 x - \\frac{x^3}{3}\\right]_0^r = 2\\pi \\cdot \\frac{2}{3}r^3 = \\frac{4}{3}\\pi r^3"
            }
          ]
        },
        {
          title: "体積の微分・微小錐分割による表面積 S = 4πr² の導出",
          steps: [
            {
              text: "半径 r の球に薄い殻 Δr を被せると、体積の増加 ΔV はおよそ「表面積 S × 厚さ Δr」に等しい。Δr → 0 で dV/dr = S となる。",
              math: "S = \\frac{dV}{dr} = \\frac{d}{dr}\\left(\\frac{4}{3}\\pi r^3\\right) = 4\\pi r^2"
            },
            {
              text: "逆に、球面を無数の微小底面 ΔSᵢ に分けて中心を頂点とする微小な錐の和と見ると V = (1/3)r·ΣΔSᵢ = (1/3)rS からも同じ関係が確認できる。",
              math: "V = \\frac{1}{3} r S \\iff S = \\frac{3V}{r} = 4\\pi r^2"
            }
          ]
        }
      ],
      tips: [
        {
          title: "アルキメデスの比「円錐 : 球 : 円柱 = 1 : 2 : 3」",
          text: "半径 r・高さ 2r の円柱（体積 2πr³）に内接する球は (4/3)πr³、同じ底面と高さの円錐は (2/3)πr³。係数の 4/3 を忘れても円柱の 2/3 倍で復元できる。",
          math: "V_{\\text{円錐}} : V_{\\text{球}} : V_{\\text{円柱}} = \\frac{2}{3}\\pi r^3 : \\frac{4}{3}\\pi r^3 : 2\\pi r^3 = 1 : 2 : 3"
        },
        {
          title: "半球の表面積は切り口 πr² を足し忘れない",
          text: "半球の曲面部分は 2πr² だが、全体の表面積を問われたら底面の円 πr² を加えて 3πr² になる。"
        }
      ]
    },

    "math-inscribed-angle": {
      primaryTitle: "中心を通る場合を基準とした場合分け証明",
      methods: [
        {
          title: "二等辺三角形の外角を3パターンに統一する証明",
          steps: [
            {
              text: "円周角 ∠APB の頂点 P から中心 O を通る直径 PD を引く。OA = OP = OB（半径）より △OAP と △OBP は二等辺三角形になる。"
            },
            {
              text: "外角の性質から ∠AOD = 2∠APO、∠BOD = 2∠BPO。O が ∠APB の内部なら和、外部なら差をとればつねに中心角 = 2 × 円周角になる。",
              math: "\\angle AOB = \\angle AOD \\pm \\angle BOD = 2(\\angle APO \\pm \\angle BPO) = 2\\angle APB"
            }
          ]
        },
        {
          title: "複素数平面の偏角による検証（数C）",
          steps: [
            {
              text: "単位円上に A(e^{iα}), B(e^{iβ}), P(e^{iγ}) をとると、半角の恒等式より (e^{iβ}−e^{iγ})/(e^{iα}−e^{iγ}) の偏角は (β−α)/2（mod π）となる。",
              math: "\\arg\\frac{e^{i\\beta} - e^{i\\gamma}}{e^{i\\alpha} - e^{i\\gamma}} \\equiv \\frac{\\beta - \\alpha}{2} \\pmod{\\pi}"
            },
            {
              text: "点 P の偏角 γ に依らず一定値 (β−α)/2 をとるため、同じ弧に対する円周角は一定で中心角の半分であることが代数的にわかる。"
            }
          ]
        }
      ],
      tips: [
        {
          title: "直径を見たらすぐ 90° の印をつける",
          text: "半円の弧に対する円周角は 90°。問題文に「AB は直径」とあれば、円周上の点と結んで直角三角形を作るのが鉄則。"
        },
        {
          title: "逆を使って「4点が同一円周上」を示す",
          text: "同じ側の2角 ∠APB = ∠AQB が等しい、または向かい合う角の和が 180° なら 4点は共円。角度移動の起点として非常に強力。"
        }
      ]
    },

    "math-pythagoras": {
      primaryTitle: "正方形の面積分割による代数的証明",
      methods: [
        {
          title: "合同な直角三角形 4 個の敷き詰め（代数的面積証明）",
          steps: [
            {
              text: "1辺が a + b の大正方形の四隅に、直角をはさむ辺が a, b で斜辺 c の合同な直角三角形を 4 個配置する。中央に 1辺 c の正方形が残る。"
            },
            {
              text: "大正方形の面積を 2 通りに表して整理すると、2ab が相殺されて a² + b² = c² が導かれる。",
              math: "(a + b)^2 = c^2 + 4 \\cdot \\frac{1}{2}ab \\implies a^2 + 2ab + b^2 = c^2 + 2ab \\implies a^2 + b^2 = c^2"
            }
          ]
        },
        {
          title: "斜辺への垂線による三角形の相似証明",
          steps: [
            {
              text: "∠C = 90° の △ABC で、C から斜辺 AB へ垂線 CH を下ろし、AH = x, BH = y（x + y = c）とおく。"
            },
            {
              text: "△ABC ∽ △ACH より b : c = x : b だから b² = cx。同様に △ABC ∽ △CBH より a² = cy。",
              math: "b^2 = cx, \\quad a^2 = cy"
            },
            {
              text: "2 式を足し合わせると x + y = c により定理が即座に得られる。",
              math: "a^2 + b^2 = c(x + y) = c^2"
            }
          ]
        }
      ],
      tips: [
        {
          title: "代表的なピタゴラス数と特別角の比は即答できるように",
          text: "整数の組 (3,4,5), (5,12,13), (8,15,17), (7,24,25) と、特別角 (1:1:√2), (1:2:√3) を見抜けば計算時間を大幅に短縮できる。"
        },
        {
          title: "大きい数は相似で縮小してから計算",
          text: "たとえば辺が 36 と 48 の直角三角形は最大公約数 12 で割って 3 : 4 : 5 にしてから 12 倍し、斜辺 60 を暗算する。"
        }
      ]
    },

    "math-quadratic-formula": {
      primaryTitle: "両辺を a で割って平方完成する標準導出",
      methods: [
        {
          title: "分数が出ない「両辺に 4a を掛ける」別証",
          steps: [
            {
              text: "ax² + bx + c = 0（a ≠ 0）の両辺に 4a を掛けると、x² の係数が (2a)² になり途中式に分数が一切現れない。",
              math: "4a^2 x^2 + 4ab x + 4ac = 0"
            },
            {
              text: "両辺に b² − 4ac を加えて左辺を (2ax + b)² の完全平方にまとめる。",
              math: "(2ax + b)^2 = b^2 - 4ac"
            },
            {
              text: "平方根をとって x について解くと解の公式が得られる。",
              math: "2ax + b = \\pm\\sqrt{b^2 - 4ac} \\implies x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}"
            }
          ]
        },
        {
          title: "軸への平行移動 x = t − b/(2a) による置換導出",
          steps: [
            {
              text: "x = t − b/(2a) とおいて 1 次の項を消去する（高次方程式のカルダノ解法にも通じる発想）。",
              math: "a\\left(t - \\frac{b}{2a}\\right)^2 + b\\left(t - \\frac{b}{2a}\\right) + c = 0 \\implies at^2 = \\frac{b^2 - 4ac}{4a}"
            },
            {
              text: "t = ±√(b²−4ac)/(2a) を戻すと解の公式になる。",
              math: "x = -\\frac{b}{2a} \\pm \\frac{\\sqrt{b^2 - 4ac}}{2a} = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "b が偶数（b = 2b'）なら半分公式を必ず使う",
          text: "x = (−b' ± √(b'² − ac)) / a を使えば約分ミスを防ぎ、計算量も 1/4 に減る。",
          math: "ax^2 + 2b'x + c = 0 \\implies x = \\frac{-b' \\pm \\sqrt{b'^2 - ac}}{a}"
        },
        {
          title: "解の公式は最後の手段：まず因数分解を確認",
          text: "たすき掛けや共通因数のくくり出しが 5 秒で見つからないときに公式へ切り替える。得られた解は和 −b/a・積 c/a で即検算できる。"
        }
      ]
    },

    // ==================== 数学I ====================
    "math-completing-square": {
      primaryTitle: "x² の係数でくくって半分の 2 乗を足し引く方法",
      methods: [
        {
          title: "微分 f'(x) = 0 から頂点の x 座標を即決する別解（数II）",
          steps: [
            {
              text: "放物線 y = ax² + bx + c の頂点では接線の傾きが 0 になるため、f'(x) = 2ax + b = 0 より軸は x = −b/(2a) と一発で決まる。",
              math: "p = -\\frac{b}{2a}"
            },
            {
              text: "頂点の y 座標 q = f(p) を代入して計算すれば、平方完成の結果 y = a(x − p)² + q が得られる。",
              math: "q = a\\left(-\\frac{b}{2a}\\right)^2 + b\\left(-\\frac{b}{2a}\\right) + c = -\\frac{b^2 - 4ac}{4a}"
            }
          ]
        },
        {
          title: "4a 倍してから完全平方を作って割る方法",
          steps: [
            {
              text: "分数計算を避けたいときは両辺を 4a 倍して 4ay = (2ax + b)² − (b² − 4ac) と変形する。",
              math: "4ay = (2ax + b)^2 - (b^2 - 4ac)"
            },
            {
              text: "両辺を 4a で戻せば係数が分数でも符号ミスが減る。",
              math: "y = a\\left(x + \\frac{b}{2a}\\right)^2 - \\frac{b^2 - 4ac}{4a}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "定数項 c は絶対にカッコの外に残す",
          text: "a でくくるのは x² と x の 2 項だけ。カッコから外すときに「係数 a を掛けて出す」のを忘れないのが最大のポイント。"
        },
        {
          title: "展開し直して元の定数項と一致するか 3 秒検算",
          text: "y = a(x − p)² + q に x = 0 を代入して ap² + q = c になるか確かめるだけで、平方完成のほとんどの計算ミスを防げる。"
        }
      ]
    },

    "math-discriminant": {
      primaryTitle: "解の公式の根号内 D = b² − 4ac の符号判定",
      methods: [
        {
          title: "放物線の頂点の y 座標とグラフの向きからの幾何的解釈",
          steps: [
            {
              text: "y = ax² + bx + c = a(x + b/(2a))² − D/(4a) において、頂点の y 座標は q = −D/(4a) である。",
              math: "q = -\\frac{D}{4a}"
            },
            {
              text: "a > 0（下に凸）のとき x 軸と 2 点で交わる条件は q < 0 ⇔ D > 0。a < 0（上に凸）なら q > 0 ⇔ D > 0 となり、いずれの向きでも D の符号だけで共有点の個数が決まる。"
            }
          ]
        },
        {
          title: "2 解の差の 2 乗 D = a²(β − α)² としての代数表現",
          steps: [
            {
              text: "解と係数の関係 α + β = −b/a, αβ = c/a を使うと、(β − α)² = (α + β)² − 4αβ = (b² − 4ac)/a² が成り立つ。",
              math: "(\\beta - \\alpha)^2 = \\frac{b^2 - 4ac}{a^2} = \\frac{D}{a^2}"
            },
            {
              text: "したがって実数解の距離 |β − α| = √D / |a| であり、重解（α = β）はちょうど D = 0 に対応する。"
            }
          ]
        }
      ],
      tips: [
        {
          title: "「2次方程式」か「方程式」かを必ず確認",
          text: "x² の係数に文字 a が含まれるとき、a = 0 だと 1 次方程式になり判別式は使えない。まず a ≠ 0 の確認・場合分けを最優先する。"
        },
        {
          title: "実数係数でないと D による実数解判定は不可",
          text: "係数に虚数 i が混ざるとき D > 0 でも実数解を持つとは限らない（重解判定 D = 0 だけは複素係数でも成り立つ）。"
        }
      ]
    },

    "math-sine-rule": {
      primaryTitle: "外接円の直径を引いて円周角を使う証明",
      methods: [
        {
          title: "三角形の面積と外接円半径の関係から導く別証",
          steps: [
            {
              text: "鋭角・直角・鈍角のいずれでも、直径 BA' をとると ∠BA'C = A または 180° − A より sin(∠BA'C) = sin A となり、直角三角形 BA'C から a = 2R sin A を得る。",
              math: "a = 2R\\sin A \\iff \\frac{a}{\\sin A} = 2R"
            },
            {
              text: "これより面積 S = (1/2)bc sin A に sin A = a/(2R) を代入すると、外接円半径公式 S = abc/(4R) が直ちに得られる。",
              math: "S = \\frac{abc}{4R}"
            }
          ]
        },
        {
          title: "高さ h = b sin C = c sin B からの辺比部分の導出",
          steps: [
            {
              text: "頂点 A から対辺 BC（またはその延長）へ垂線 AH を下ろすと、AH = c sin B かつ AH = b sin C。",
              math: "c\\sin B = b\\sin C \\implies \\frac{b}{\\sin B} = \\frac{c}{\\sin C}"
            },
            {
              text: "2R を使わずに辺と正弦の比例関係だけを示したい場面で簡潔に使える。"
            }
          ]
        }
      ],
      tips: [
        {
          title: "正弦定理と余弦定理の使い分け基準",
          text: "「1辺と対角」「2角と1辺」「外接円の半径 R」が見えたら正弦定理。「2辺と挟角」「3辺」なら余弦定理と瞬時に判断する。"
        },
        {
          title: "sin B の値から角 B を求めるときは鈍角の可能性を点検",
          text: "sin B = 1/2 なら B = 30° だけでなく 150° の可能性もある。A + B < 180° や辺の大小関係（大辺に対する角が大きい）で絞り込む。"
        }
      ]
    },

    "math-cosine-rule": {
      primaryTitle: "座標平面上の2点間距離による証明",
      methods: [
        {
          title: "ベクトルの内積を使った 2 行証明（数C）",
          steps: [
            {
              text: "AB ベクトルを c⃗、AC ベクトルを b⃗ とおくと、BC ベクトルは b⃗ − c⃗ である。",
              math: "\\overrightarrow{BC} = \\vec{b} - \\vec{c}"
            },
            {
              text: "大きさの 2 乗を展開すれば、角 A が鋭角・直角・鈍角のすべてを一括で証明できる。",
              math: "a^2 = |\\vec{b} - \\vec{c}|^2 = |\\vec{b}|^2 + |\\vec{c}|^2 - 2\\vec{b}\\cdot\\vec{c} = b^2 + c^2 - 2bc\\cos A"
            }
          ]
        },
        {
          title: "垂線を下ろして三平方の定理を 2 回適用する幾何証明",
          steps: [
            {
              text: "B から辺 AC へ垂線 BH を下ろす（A が鋭角なら AH = c cos A, HC = b − c cos A, BH = c sin A）。"
            },
            {
              text: "直角三角形 BHC に三平方の定理を適用し sin²A + cos²A = 1 で整理する。",
              math: "a^2 = (c\\sin A)^2 + (b - c\\cos A)^2 = b^2 + c^2(\\sin^2 A + \\cos^2 A) - 2bc\\cos A = b^2 + c^2 - 2bc\\cos A"
            }
          ]
        }
      ],
      tips: [
        {
          title: "角の余弦を求める変形をセットで即答できるように",
          text: "3辺がわかっているときは cos A = (b² + c² − a²)/(2bc) の形を使う。分子の符号だけで鋭角(>0)・直角(=0)・鈍角(<0)も判別できる。",
          math: "\\cos A = \\frac{b^2 + c^2 - a^2}{2bc}"
        },
        {
          title: "2辺と「対角」でも余弦定理の2次方程式が使える",
          text: "a, b, A が与えられたとき、正弦定理で sin B を求めるより c の2次方程式 a² = b² + c² − 2bc cos A を解く方が解の個数を見落としにくい。"
        }
      ]
    },

    "math-triangle-area": {
      primaryTitle: "底辺と高さ h = b sin A による基本導出",
      methods: [
        {
          title: "内接円の半径 r を使う面積公式 S = (1/2)r(a+b+c)",
          steps: [
            {
              text: "内心 I から 3 頂点 A, B, C を結ぶと、△ABC は高さがいずれも r の 3 つの小三角形 △IBC, △ICA, △IAB に分割される。"
            },
            {
              text: "3 つの面積を足し合わせると、半周長 s = (a+b+c)/2 を使って S = rs と表せる。",
              math: "S = \\frac{1}{2}ar + \\frac{1}{2}br + \\frac{1}{2}cr = \\frac{1}{2}r(a+b+c) = rs"
            }
          ]
        },
        {
          title: "座標・ベクトル成分による面積公式（数C）",
          steps: [
            {
              text: "2辺をベクトル u = (x₁, y₁), v = (x₂, y₂) とすると、|u||v|sin θ = |x₁y₂ − x₂y₁| より 1/2 倍で面積が直結する。",
              math: "S = \\frac{1}{2}|x_1 y_2 - x_2 y_1|"
            }
          ]
        }
      ],
      tips: [
        {
          title: "角の二等分線の長さは「面積分割」が最速",
          text: "∠A の二等分線 AD の長さ x は、△ABC = △ABD + △ACD を S = (1/2)bc sin A で立式すると一発で求まる。",
          math: "\\frac{1}{2}bc\\sin A = \\frac{1}{2}cx\\sin\\frac{A}{2} + \\frac{1}{2}bx\\sin\\frac{A}{2} \\implies x = \\frac{2bc\\cos(A/2)}{b+c}"
        },
        {
          title: "内接円半径 r は必ず「面積を 2 通りで表す」",
          text: "3辺から余弦定理→sin→S を求め、最後に S = (1/2)r(a+b+c) へ代入する流れは入試の超定番ルート。"
        }
      ]
    },

    "math-heron": {
      primaryTitle: "余弦定理と 1 − cos²A の因数分解による証明",
      methods: [
        {
          title: "内接円・傍接円の接点長と相似を使う幾何的証明",
          steps: [
            {
              text: "半周長 s = (a+b+c)/2 とおくと、頂点 A, B, C から内接円への接線の長さはそれぞれ s−a, s−b, s−c になる。"
            },
            {
              text: "A に対する傍接円（半径 r_A）を考えると、A からの接線長は s となり、直角三角形の相似から r/r_A = (s−a)/s および r·r_A = (s−b)(s−c) が得られる。",
              math: "\\frac{r}{r_A} = \\frac{s-a}{s}, \\quad r\\cdot r_A = (s-b)(s-c)"
            },
            {
              text: "辺々掛けて r² = (s−a)(s−b)(s−c)/s を得るので、S = rs に代入してヘロンの公式が導かれる。",
              math: "S = rs = \\sqrt{s(s-a)(s-b)(s-c)}"
            }
          ]
        },
        {
          title: "2乗の形（根号を含む辺でも使いやすい変形公式）",
          steps: [
            {
              text: "4S = √((a+b+c)(−a+b+c)(a−b+c)(a+b−c)) を展開整理すると、a², b², c² のみで表せる。",
              math: "S = \\frac{1}{4}\\sqrt{2(a^2b^2 + b^2c^2 + c^2a^2) - (a^4 + b^4 + c^4)}"
            },
            {
              text: "辺の長さが √5, √6, √7 のように無理数であっても、2乗すれば整数だけで計算できる。"
            }
          ]
        }
      ],
      tips: [
        {
          title: "3辺が整数で周長が偶数ならヘロンが最速",
          text: "たとえば (a, b, c) = (5, 6, 7) なら s = 9, s−a = 4, s−b = 3, s−c = 2 とすべて整数になり、S = √(9·4·3·2) = 6√6 が暗算で出る。"
        },
        {
          title: "無理数の辺では無理に s を計算せず余弦定理へ",
          text: "3辺に根号が混ざると s−a の積が煩雑になる。その場合は余弦定理で cos A → sin A と進むか、上記の 2乗版公式を使う方がミスが少ない。"
        }
      ]
    },

    "math-quadrilateral-diagonals": {
      primaryTitle: "対角線の交点で 4 つの三角形に分割する証明",
      methods: [
        {
          title: "対角線に平行な外接平行四辺形を作る幾何証明",
          steps: [
            {
              text: "四角形 ABCD の 4 頂点を通り、対角線 AC（長さ p）と BD（長さ q）にそれぞれ平行な 4 直線を引く。"
            },
            {
              text: "できた平行四辺形は 2 辺が p, q で挟角が θ なので面積は pq sin θ。元の四角形は内部の 4 つの小平行四辺形をちょうど半分ずつ含むため面積は半分になる。",
              math: "S = \\frac{1}{2}pq\\sin\\theta"
            }
          ]
        },
        {
          title: "対角線ベクトルを用いた外積・行列式による証明",
          steps: [
            {
              text: "四角形 ABCD の面積は △ABC + △ACD だが、ベクトル表記では (1/2)|AC⃗ × BD⃗| と一致する。",
              math: "S = \\frac{1}{2}|\\overrightarrow{AC} \\times \\overrightarrow{BD}| = \\frac{1}{2}|\\overrightarrow{AC}||\\overrightarrow{BD}|\\sin\\theta"
            },
            {
              text: "凹四角形でも対角線の延長が交われば同じ公式が成り立つことがベクトル計算から即座にわかる。"
            }
          ]
        }
      ],
      tips: [
        {
          title: "ひし形・凧形の「対角線×対角線÷2」は θ = 90° の特殊例",
          text: "sin 90° = 1 なので、直交する対角線を持つ四角形はすべて (1/2)pq になる。"
        },
        {
          title: "4頂点の座標がわかるときも対角線ベクトルが速い",
          text: "対角線 AC = (x₁, y₁), BD = (x₂, y₂) の成分をとれば、S = (1/2)|x₁y₂ − x₂y₁| だけで凸四角形の面積を一撃で求められる。"
        }
      ]
    },

    // ==================== 数学A ====================
    "math-stars-bars": {
      primaryTitle: "区切り棒と丸の順列による重複組合せの導出",
      methods: [
        {
          title: "1対1対応（狭義単調増加列への写像）による証明",
          steps: [
            {
              text: "1 ≦ a₁ ≦ a₂ ≦ … ≦ aᵣ ≦ n を満たす重複を許す昇順列の個数を数える。"
            },
            {
              text: "b_k = a_k + (k − 1) とずらすと、1 ≦ b₁ < b₂ < … < bᵣ ≦ n + r − 1 の「重複なし」の組合せと 1 対 1 に対応する。",
              math: "{}_n\\mathrm{H}_r = {}_{n+r-1}\\mathrm{C}_r"
            }
          ]
        },
        {
          title: "母関数（形式的べき級数）による導出",
          steps: [
            {
              text: "各変数 xᵢ ≧ 0 の選び方を (1 + t + t² + …) = (1 − t)⁻¹ に対応させると、x₁ + … + xₙ = r の非負整数解の個数は (1 − t)⁻ⁿ の tʳ の係数になる。",
              math: "(1 - t)^{-n} = \\sum_{r=0}^{\\infty} {}_{n+r-1}\\mathrm{C}_r\\, t^r"
            }
          ]
        }
      ],
      tips: [
        {
          title: "「正の整数解（xᵢ ≧ 1）」なら先に 1 個ずつ配る",
          text: "x₁ + x₂ + … + xₙ = r（xᵢ ≧ 1）は yᵢ = xᵢ − 1 ≧ 0 とおけば y₁ + … + yₙ = r − n に帰着でき、区切りの隙間 r − 1 箇所から n − 1 箇所を選ぶ ᵣ₋₁Cₙ₋₁ と一致する。",
          math: "x_1 + \\dots + x_n = r \\ (x_i \\ge 1) \\implies {}_{r-1}\\mathrm{C}_{n-1}"
        },
        {
          title: "「x₁ + … + xₙ ≦ r」の不等式はダミー変数 z を足す",
          text: "余りを受け持つ非負整数 z = r − (x₁ + … + xₙ) ≧ 0 を導入すれば、変数 1 個増やした等式 x₁ + … + xₙ + z = r に直せて ₙ₊₁Hᵣ で一発処理できる。"
        }
      ]
    },

    "math-bayes": {
      primaryTitle: "条件付き確率の定義 P(A∩B) = P(A)P(B|A) からの導出",
      methods: [
        {
          title: "自然頻度（1000人・10000人モデル）の2×2表で解く別解",
          steps: [
            {
              text: "全体の標本数 N（たとえば 10000）を仮定し、原因 A の人数 N·P(A) と非 A の人数 N·P(Ā) に分ける。"
            },
            {
              text: "それぞれ結果 B が起きる人数 n(A∩B), n(Ā∩B) を表に埋めれば、求める原因の確率は「B の列における A の割合」として直感的に求まる。",
              math: "P(A\\mid B) = \\frac{n(A \\cap B)}{n(A \\cap B) + n(\\bar{A} \\cap B)}"
            }
          ]
        },
        {
          title: "オッズ比（事後オッズ = 事前オッズ × 尤度比）による更新",
          steps: [
            {
              text: "事象 A と Ā の確率比（オッズ）を考えると、分母 P(B) が約分されて消える。",
              math: "\\frac{P(A\\mid B)}{P(\\bar{A}\\mid B)} = \\frac{P(A)}{P(\\bar{A})} \\cdot \\frac{P(B\\mid A)}{P(B\\mid \\bar{A})}"
            },
            {
              text: "検査を 2 回独立に行う問題でも、尤度比を 2 回掛けるだけで事後確率を高速に更新できる。"
            }
          ]
        }
      ],
      tips: [
        {
          title: "条件付き確率は「分母の標本空間を B に縮める」と読む",
          text: "P(A|B) と P(B|A) の取り違えが最多ミス。縦棒の右側が「すでに起きたと確定している前提（分母）」であることを毎回声に出して確認する。"
        },
        {
          title: "分母は必ず全確率の定理で排反分解する",
          text: "原因が A₁, A₂, …, Aₖ に分かれるときは、樹形図で B に至るすべての枝の積を足したものを分母、目的の枝 1 本を分子に載せる。",
          math: "P(A_i\\mid B) = \\frac{P(A_i)P(B\\mid A_i)}{\\sum_{j=1}^{k} P(A_j)P(B\\mid A_j)}"
        }
      ]
    },

    "math-angle-bisector": {
      primaryTitle: "平行線を引いて二等辺三角形を作る証明",
      methods: [
        {
          title: "面積比（高さ共通 vs 2辺と挟角）による 2 行証明",
          steps: [
            {
              text: "∠A の二等分線が辺 BC と交わる点を D とすると、△ABD と △ACD は頂点 A からの高さが共通なので面積比は底辺比 BD : DC に等しい。",
              math: "\\frac{\\triangle ABD}{\\triangle ACD} = \\frac{BD}{DC}"
            },
            {
              text: "一方、∠BAD = ∠CAD = θ とおいて 2 辺と挟角で面積比をとると AD sin θ が約分され AB : AC になる。",
              math: "\\frac{\\triangle ABD}{\\triangle ACD} = \\frac{\\frac{1}{2}AB\\cdot AD\\sin\\theta}{\\frac{1}{2}AC\\cdot AD\\sin\\theta} = \\frac{AB}{AC} \\implies BD : DC = AB : AC"
            }
          ]
        },
        {
          title: "正弦定理を用いた別証（外角の二等分線にもそのまま有効）",
          steps: [
            {
              text: "△ABD と △ACD にそれぞれ正弦定理を適用すると、∠ADB + ∠ADC = 180° より sin(∠ADB) = sin(∠ADC) が約分される。",
              math: "\\frac{BD}{\\sin\\theta} = \\frac{AB}{\\sin\\angle ADB}, \\quad \\frac{DC}{\\sin\\theta} = \\frac{AC}{\\sin\\angle ADC} \\implies \\frac{BD}{DC} = \\frac{AB}{AC}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "内角は内分、外角は外分 — 比はどちらも AB : AC",
          text: "∠A の外角の二等分線と直線 BC の交点 E（AB ≠ AC のとき）は、辺 BC を AB : AC に外分する。内分と外分をペアで押さえておく。"
        },
        {
          title: "線分 AD の長さの公式 AD² = AB·AC − BD·DC も強力",
          text: "方べきの定理やスチュワートの定理から導けるこの公式を知っていると、角の二等分線の長さを一瞬で検算できる。",
          math: "AD^2 = AB\\cdot AC - BD\\cdot DC"
        }
      ]
    },

    "math-ceva": {
      primaryTitle: "3 つの小三角形の面積比による標準証明",
      methods: [
        {
          title: "面積比（△PAB, △PBC, △PCA）の積が 1 になる証明",
          steps: [
            {
              text: "△ABC 内部の点 P に対して、直線 AP, BP, CP と対辺の交点をそれぞれ D, E, F とする。"
            },
            {
              text: "底辺が一直線上にある三角形の面積比から、BD/DC = △PAB/△PCA、CE/EA = △PBC/△PAB、AF/FB = △PCA/△PBC が成り立つ。",
              math: "\\frac{BD}{DC} = \\frac{\\triangle PAB}{\\triangle PCA}, \\quad \\frac{CE}{EA} = \\frac{\\triangle PBC}{\\triangle PAB}, \\quad \\frac{AF}{FB} = \\frac{\\triangle PCA}{\\triangle PBC}"
            },
            {
              text: "3 式の辺々を掛けると 3 つの三角形の面積がすべて約分されて 1 になる。",
              math: "\\frac{AF}{FB}\\cdot\\frac{BD}{DC}\\cdot\\frac{CE}{EA} = 1"
            }
          ]
        },
        {
          title: "位置ベクトル（重心座標）による別証",
          steps: [
            {
              text: "点 P が正の実数 α, β, γ（和を 1 でなくてもよい）を用いて α PA⃗ + β PB⃗ + γ PC⃗ = 0⃗ を満たすとする。"
            },
            {
              text: "直線 AP と BC の交点 D は β PB⃗ + γ PC⃗ = (β+γ)PD⃗ より BC を γ : β に内分する（BD/DC = γ/β）。同様に CE/EA = α/γ、AF/FB = β/α。",
              math: "\\frac{AF}{FB}\\cdot\\frac{BD}{DC}\\cdot\\frac{CE}{EA} = \\frac{\\beta}{\\alpha}\\cdot\\frac{\\gamma}{\\beta}\\cdot\\frac{\\alpha}{\\gamma} = 1"
            }
          ]
        },
        {
          title: "メネラウスの定理を 2 回使う別証",
          steps: [
            {
              text: "△ABD と直線 CF にメネラウス、△ACD と直線 BE にメネラウスをそれぞれ適用する。",
              math: "\\frac{AF}{FB}\\cdot\\frac{BC}{CD}\\cdot\\frac{DP}{PA} = 1, \\quad \\frac{AE}{EC}\\cdot\\frac{CB}{BD}\\cdot\\frac{DP}{PA} = 1"
            },
            {
              text: "2 式を割って DP/PA と BC を消去すると、チェバの定理が直ちに得られる。"
            }
          ]
        }
      ],
      tips: [
        {
          title: "たどり方は「頂点 → 分点 → 頂点」で 1 周",
          text: "A → F → B → D → C → E → A の順に一筆書きしながら、分子・分母を交互に置くと順番ミスがゼロになる。"
        },
        {
          title: "「3直線が 1 点で交わる」証明にはチェバの逆",
          text: "重心（中線）・内心（角の二等分線）・垂心（垂線）の共点性は、すべてチェバの定理の逆から統一的に証明できる。"
        }
      ]
    },

    "math-menelaus": {
      primaryTitle: "頂点から平行線を引いて相似比で示す証明",
      methods: [
        {
          title: "頂点から直線への垂線（または平行線）の比で示す証明",
          steps: [
            {
              text: "△ABC の 3 辺（または延長）と直線 l の交点をそれぞれ F(AB上), D(BC上), E(CA上) とする。頂点 A, B, C から直線 l へ下ろした垂線の長さを h_A, h_B, h_C とおく。"
            },
            {
              text: "直角三角形の相似より AF/FB = h_A/h_B、BD/DC = h_B/h_C、CE/EA = h_C/h_A が成り立つ。",
              math: "\\frac{AF}{FB} = \\frac{h_A}{h_B}, \\quad \\frac{BD}{DC} = \\frac{h_B}{h_C}, \\quad \\frac{CE}{EA} = \\frac{h_C}{h_A}"
            },
            {
              text: "3 式を掛けると h_A, h_B, h_C がすべて相殺して 1 になる。",
              math: "\\frac{AF}{FB}\\cdot\\frac{BD}{DC}\\cdot\\frac{CE}{EA} = \\frac{h_A}{h_B}\\cdot\\frac{h_B}{h_C}\\cdot\\frac{h_C}{h_A} = 1"
            }
          ]
        },
        {
          title: "面積比（直線を底辺に見る）による別証",
          steps: [
            {
              text: "△AEF, △BDF, △CDE ではなく、直線 l 上の線分を共通底辺とする三角形の面積比を考えると、垂線長比と同じく AF/FB = △AEF/△BEF 等が成り立つ。"
            },
            {
              text: "あるいはベクトルで EF⃗ と ED⃗ の一次従属条件（3点 D, E, F が共線）を書き下しても同じ関係式が得られる。",
              math: "\\overrightarrow{AD} = t\\overrightarrow{AE} + (1-t)\\overrightarrow{AF} \\implies \\frac{AF}{FB}\\cdot\\frac{BD}{DC}\\cdot\\frac{CE}{EA} = 1"
            }
          ]
        }
      ],
      tips: [
        {
          title: "「キツネの形」を見つけたら迷わずメネラウス",
          text: "三角形の 2 辺を内部で切り、残り 1 辺の延長上で交わる配置（キツネの顔型）を見つけたら、元の三角形の 3 頂点と切断線上の 3 分点をマークする。"
        },
        {
          title: "チェバとセットで「辺の比 → 内部の線分比」を解く",
          text: "外周の辺比をチェバで求めたあと、内部の線分 AP : PD などを求める段階でメネラウスを使うのが入試図形問題の王道コンボ。"
        }
      ]
    },

    "math-power-point": {
      primaryTitle: "円周角の定理による三角形の相似証明",
      methods: [
        {
          title: "座標平面と直線の媒介変数表示による統一証明（数II）",
          steps: [
            {
              text: "中心原点・半径 r の円 x² + y² = r² と、点 P(x₀, y₀) を通る方向単位ベクトル (cos θ, sin θ) の直線を x = x₀ + t cos θ, y = y₀ + t sin θ とおく。"
            },
            {
              text: "円の式に代入すると t の 2 次方程式 t² + 2(x₀ cos θ + y₀ sin θ)t + (x₀² + y₀² − r²) = 0 を得る。",
              math: "t^2 + 2(x_0\\cos\\theta + y_0\\sin\\theta)t + (x_0^2 + y_0^2 - r^2) = 0"
            },
            {
              text: "解と係数の関係より積 t₁t₂ = x₀² + y₀² − r² = OP² − r² は直線の向き θ に依らず一定！P が円の内部・外部・接線の3パターンすべてを一括で証明できる。",
              math: "PA \\cdot PB = |t_1 t_2| = |OP^2 - r^2|"
            }
          ]
        }
      ],
      tips: [
        {
          title: "方べきの値は「|OP² − r²|」と知っておくと強力",
          text: "中心 O までの距離と半径がわかれば、交点の座標を求めずに PA·PB = |OP² − r²| を一発で出せる。"
        },
        {
          title: "接線パターン PT² = PA·PB は「A = B = T」の極限",
          text: "2 点が重なって接点 T になった特殊例と覚えれば、3 パターンすべてを 1 つのイメージで管理できる。始点はつねに交点 P から測ること！"
        }
      ]
    },

    "math-euclidean-gcd": {
      primaryTitle: "a = bq + r から公約数の集合の一致を示す証明",
      methods: [
        {
          title: "長方形を正方形で敷き詰める幾何学的解釈",
          steps: [
            {
              text: "縦 b、横 a（a > b）の長方形から 1 辺 b の正方形を q 個切り取ると、縦 b、横 r（r = a − bq）の余りの長方形が残る。"
            },
            {
              text: "元の長方形をちょうど埋め尽くす最大正方形の 1 辺は、残った長方形を埋め尽くす最大正方形の 1 辺と一致する。割り切れた最後の正方形の 1 辺が gcd(a, b) である。",
              math: "\\gcd(a, b) = \\gcd(b, r)"
            }
          ]
        },
        {
          title: "拡張ユークリッド互除法（表で 1 次結合を同時計算）",
          steps: [
            {
              text: "各ステップで rₖ = a xₖ + b yₖ の係数 (xₖ, yₖ) を一緒に更新すると、最大公約数 d と同時に ax + by = d の整数解も 1 パスで得られる。",
              math: "r_{k+1} = r_{k-1} - q_k r_k \\implies (x_{k+1}, y_{k+1}) = (x_{k-1} - q_k x_k,\\; y_{k-1} - q_k y_k)"
            }
          ]
        }
      ],
      tips: [
        {
          title: "多項式・文字式の最大公約数にもそのまま使える",
          text: "gcd(3n+5, 2n+3) のような問題では、3n+5 = 1·(2n+3) + (n+2) のように n を消す方向へ互除法を進めると一瞬で定数に落ちる。",
          math: "\\gcd(3n+5,\\, 2n+3) = \\gcd(2n+3,\\, n+2) = \\gcd(n+2,\\, -1) = 1"
        },
        {
          title: "負の余り（絶対値最小の余り）を使うと手数がさらに減る",
          text: "たとえば 100 = 37 × 3 − 11 のように絶対値が小さい余り −11 をとれば、通常の余り 26 より速く小さくできる。"
        }
      ]
    },

    "math-a-diophantine": {
      primaryTitle: "特殊解を 1 組見つけて引き算し互いに素を使う解法",
      methods: [
        {
          title: "ユークリッドの互除法を逆戻り代入する確実な特殊解探索",
          steps: [
            {
              text: "係数が大きく特殊解が暗算できないときは、a, b に互除法を施して余りが 1 になるまで割り算を並べる。"
            },
            {
              text: "最後の式「1 = …」から順に上の余りを消去していく（逆戻り代入）と、必ず ax₀ + by₀ = 1 を満たす特殊解 (x₀, y₀) が機械的に求まる。",
              math: "ax_0 + by_0 = 1 \\implies a(cx_0) + b(cy_0) = c"
            }
          ]
        },
        {
          title: "合同式（mod）を使って特殊解を高速に見つける別解",
          steps: [
            {
              text: "ax + by = c のうち絶対値の小さい係数（たとえば b）を法として合同式を立てる。",
              math: "ax \\equiv c \\pmod{b}"
            },
            {
              text: "左辺の係数を 1 に近づけるよう定数倍や b の倍数の加減を繰り返すと、互除法の逆代入より短く特殊解 x₀ が求まり、そこから y₀ = (c − ax₀)/b を得る。"
            }
          ]
        }
      ],
      tips: [
        {
          title: "「a と b は互いに素だから」の一言を絶対に省かない",
          text: "a(x − x₀) = −b(y − y₀) から x − x₀ = bk と結論づける根拠は gcd(a, b) = 1。記述試験ではこの根拠を書かないと減点される。"
        },
        {
          title: "求めた一般解の検算は k = 0 と k = 1 の 2 点代入",
          text: "符号ミス（+bk と −ak を逆にするなど）は k = 1 を元の式へ代入するだけで 100% 検出できる。"
        }
      ]
    },

    // ==================== 数学II ====================
    "math-binomial": {
      primaryTitle: "n 個のカッコから b を r 個選ぶ組合せによる導出",
      methods: [
        {
          title: "数学的帰納法とパスカルの法則による証明",
          steps: [
            {
              text: "n = 1 で成立を確認し、n = k で (a+b)ᵏ = Σ ₖCᵣ aᵏ⁻ʳ bʳ が成り立つと仮定する。"
            },
            {
              text: "両辺に (a + b) を掛け、同じ指数 aᵏ⁺¹⁻ʳ bʳ の項をまとめ、パスカルの等式 ₖCᵣ + ₖCᵣ₋₁ = ₖ₊₁Cᵣ を適用すると n = k + 1 でも成立する。",
              math: "{}_k\\mathrm{C}_r + {}_k\\mathrm{C}_{r-1} = {}_{k+1}\\mathrm{C}_r"
            }
          ]
        }
      ],
      tips: [
        {
          title: "二項係数の和・交代和は a, b に 1 や −1 を代入",
          text: "(1+1)ⁿ = 2ⁿ から係数の総和、(1−1)ⁿ = 0 から偶数番と奇数番の和が等しく 2ⁿ⁻¹ であることが一瞬でわかる。",
          math: "\\sum_{r=0}^{n}{}_n\\mathrm{C}_r = 2^n, \\quad \\sum_{r=0}^{n}(-1)^r {}_n\\mathrm{C}_r = 0"
        },
        {
          title: "r · ₙCᵣ を含む和は「微分して x = 1 を代入」が速い",
          text: "(1 + x)ⁿ = Σ ₙCᵣ xʳ の両辺を x で微分して x = 1 を入れると Σ r·ₙCᵣ = n·2ⁿ⁻¹ が直ちに導ける。"
        }
      ]
    },

    "math-vieta-quadratic": {
      primaryTitle: "因数分解形 a(x − α)(x − β) との係数比較",
      methods: [
        {
          title: "解の公式の 2 解を直接足し算・掛け算する検証",
          steps: [
            {
              text: "α = (−b + √D)/(2a), β = (−b − √D)/(2a) を足すと ±√D が消えて α + β = −b/a。"
            },
            {
              text: "掛け算すると和と差の積で (b² − D)/(4a²) = 4ac/(4a²) = c/a となり、複素数解でもそのまま成り立つ。",
              math: "\\alpha + \\beta = -\\frac{b}{a}, \\quad \\alpha\\beta = \\frac{c}{a}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "2解の符号条件は「D ≧ 0」を絶対に忘れない",
          text: "「2解がともに正」は α+β > 0 かつ αβ > 0 だけでは虚数解（例: 1 ± i）が混入する！必ず D ≧ 0 をセットで課す（異符号のときだけは αβ < 0 から自動的に D > 0 が従う）。"
        },
        {
          title: "対称式はすべて基本対称式 s = α+β, p = αβ へ還元",
          text: "α²+β² = s²−2p、α³+β³ = s³−3ps、(α−β)² = s²−4p を常備しておくと、式の値や解の配置問題が一気に見通せる。"
        }
      ]
    },

    "math-am-gm": {
      primaryTitle: "差を平方の形 (√a − √b)² ≧ 0 に変形する証明",
      methods: [
        {
          title: "半円（直径 a + b）の垂線長による幾何学的証明",
          steps: [
            {
              text: "直径が AB = a + b の半円を描き、AB 上に AP = a, PB = b となる点 P をとる。P から直径に垂直な線分 PQ（Q は半円上）を立てる。"
            },
            {
              text: "円周角より ∠AQB = 90° だから相似（または方べき）より PQ² = ab ⇒ PQ = √(ab)。一方、半円の半径は (a+b)/2 なので高さ PQ は半径以下である。",
              math: "\\sqrt{ab} = PQ \\le \\text{半径} = \\frac{a+b}{2}"
            }
          ]
        },
        {
          title: "3変数以上への拡張（イェンセンの不等式／対数の凹性）",
          steps: [
            {
              text: "y = log x は上に凸な関数なので、正の数 a₁, …, aₙ に対して log((a₁+…+aₙ)/n) ≧ (log a₁ + … + log aₙ)/n が成り立つ。",
              math: "\\log\\frac{a_1 + \\dots + a_n}{n} \\ge \\frac{1}{n}\\sum_{i=1}^{n}\\log a_i = \\log\\sqrt[n]{a_1\\cdots a_n}"
            },
            {
              text: "指数の単調増加性より n 変数の相加・相乗平均の関係が一挙に得られる。"
            }
          ]
        }
      ],
      tips: [
        {
          title: "最小値問題では「等号成立条件」のチェックが必須",
          text: "f(x) ≧ m を示しても、等号 a = b を満たす実数 x が定義域内に存在しなければ m は最小値ではない。必ず「x = … のとき等号成立」を明記する。"
        },
        {
          title: "積が定数になるように項を割ったり足し引きする",
          text: "x + 4/(x−1)（x > 1）のようにそのまま掛けても x が消えないときは、(x − 1) + 4/(x − 1) + 1 と形を揃えてから適用する。",
          math: "(x-1) + \\frac{4}{x-1} + 1 \\ge 2\\sqrt{4} + 1 = 5"
        }
      ]
    },

    "math-point-line-distance": {
      primaryTitle: "垂線の足の座標を連立して計算する標準導出",
      methods: [
        {
          title: "法線ベクトルと内積（正射影）による最短証明（数C）",
          steps: [
            {
              text: "直線 ax + by + c = 0 上の任意の点 Q(x₁, y₁) をとると ax₁ + by₁ = −c。法線ベクトル n⃗ = (a, b) に沿った QP⃗ の正射影の長さが距離 d である。",
              math: "d = \\frac{|\\vec{n} \\cdot \\overrightarrow{QP}|}{|\\vec{n}|} = \\frac{|a(x_0 - x_1) + b(y_0 - y_1)|}{\\sqrt{a^2 + b^2}}"
            },
            {
              text: "ax₁ + by₁ = −c を代入すれば 2 行で公式が導かれる（3 次元の点と平面の距離にも完全一致する）。",
              math: "d = \\frac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}"
            }
          ]
        },
        {
          title: "直角三角形の面積を 2 通りに表す初等幾何的証明",
          steps: [
            {
              text: "点 P(x₀, y₀) から x 軸・y 軸に平行な線を引き、直線との交点を R, S とすると直角三角形 PRS ができる（a ≠ 0, b ≠ 0）。"
            },
            {
              text: "PR = |ax₀+by₀+c|/|a|, PS = |ax₀+by₀+c|/|b|, 斜辺 RS = |ax₀+by₀+c|√(a²+b²)/|ab| に対し、斜辺への高さ d = PR·PS / RS を計算すると公式が出る。"
            }
          ]
        }
      ],
      tips: [
        {
          title: "必ず一般形 ax + by + c = 0 に直してから代入",
          text: "y = mx + n の形のまま代入して符号を間違えるケースが多発する。まず mx − y + n = 0 と右辺を 0 に揃える習慣をつける。"
        },
        {
          title: "円と直線の共有点判定は判別式より「d と r の比較」が圧倒的に速い",
          text: "円 (x−p)²+(y−q)² = r² と直線が接する条件は d = r。連立して 2 次方程式の判別式をとるより計算量が半分以下で済む。"
        }
      ]
    },

    "math-circle-tangent-equation": {
      primaryTitle: "半径と接線の垂直条件（傾きの積 = −1）による導出",
      methods: [
        {
          title: "法線ベクトル OP⃗ ⊥ PQ⃗ の内積 1 行証明（数C）",
          steps: [
            {
              text: "円 x² + y² = r² 上の接点 P(x₁, y₁) に対し、接線上の任意の点 Q(x, y) は OP⃗ ⊥ PQ⃗ すなわち OP⃗ · (OQ⃗ − OP⃗) = 0 を満たす。",
              math: "x_1(x - x_1) + y_1(y - y_1) = 0 \\implies x_1 x + y_1 y = x_1^2 + y_1^2"
            },
            {
              text: "P は円周上にあるため x₁² + y₁² = r² を代入すれば、x₁ = 0 や y₁ = 0 の軸平行接線も含め場合分けなしで一括証明できる。",
              math: "x_1 x + y_1 y = r^2"
            }
          ]
        },
        {
          title: "中心が (a, b) の一般円への平行移動拡張",
          steps: [
            {
              text: "(x − a)² + (y − b)² = r² 上の点 (x₁, y₁) での接線は、2 乗の 1 つだけを接点座標に置き換えるルールで即座に書ける。",
              math: "(x_1 - a)(x - a) + (y_1 - b)(y - b) = r^2"
            }
          ]
        }
      ],
      tips: [
        {
          title: "円外の点から引いた接線には「そのまま代入できない」",
          text: "x₁x + y₁y = r² は「(x₁, y₁) が円周上の接点」のときだけ接線になる。円外の点 (p, q) なら、まず接点 (x₁, y₁) を文字で置き、px₁ + qy₁ = r² と円の方程式を連立させる（実は px + qy = r² は 2 接点を結ぶ極線になる！）。"
        },
        {
          title: "二次曲線すべての接線に共通する「半分置換」ルール",
          text: "x² → x₁x、y² → y₁y、x → (x+x₁)/2 の置換法則は、円だけでなく楕円・双曲線・放物線の接線すべてに共通する。"
        }
      ]
    },

    "math-trig-addition": {
      primaryTitle: "単位円上の 2 点間距離と余弦定理による cos(α − β) からの導出",
      methods: [
        {
          title: "回転行列・複素数の積（オイラーの公式／極形式）による別証",
          steps: [
            {
              text: "複素数 z₁ = cos α + i sin α と z₂ = cos β + i sin β の積は、偏角の和から cos(α+β) + i sin(α+β) に等しい。",
              math: "(\\cos\\alpha + i\\sin\\alpha)(\\cos\\beta + i\\sin\\beta) = \\cos(\\alpha+\\beta) + i\\sin(\\alpha+\\beta)"
            },
            {
              text: "左辺を展開して実部と虚部を比較するだけで、cos(α+β) と sin(α+β) の両方が同時に導出できる。",
              math: "(\\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta) + i(\\sin\\alpha\\cos\\beta + \\cos\\alpha\\sin\\beta)"
            }
          ]
        },
        {
          title: "2 つの直角三角形を貼り合わせる幾何的証明（鋭角の場合）",
          steps: [
            {
              text: "斜辺 1、鋭角 β の直角三角形の斜辺の上に角 α の直角三角形を載せ、長方形で囲んで縦横の辺を読み取る。"
            },
            {
              text: "高さから sin(α+β) = sin α cos β + cos α sin β、底辺から cos(α+β) = cos α cos β − sin α sin β が視覚的に一望できる。"
            }
          ]
        }
      ],
      tips: [
        {
          title: "2倍角・半角・和積・積和はすべて加法定理から 10 秒で再導出",
          text: "本番で符号に迷ったら β = α（2倍角）や α ± β の加減（積和）で即確認する。特に cos(α+β) の符号は「プラスならマイナス（異符号）」と徹底する。"
        },
        {
          title: "2直線のなす角は tan(α − β) で傾きから直結",
          text: "傾き m₁ = tan α, m₂ = tan β の 2 直線がなす鋭角 θ は、tan θ = |(m₁ − m₂)/(1 + m₁m₂)| で座標やベクトルなしに求められる。"
        }
      ]
    },

    "math-trig-synthesis": {
      primaryTitle: "係数 (a, b) を座標平面上の点と見て r(cos α, sin α) とおく導出",
      methods: [
        {
          title: "ベクトルの内積として捉える幾何的解釈（数C）",
          steps: [
            {
              text: "a sin θ + b cos θ を 2 つのベクトル u⃗ = (b, a) と v⃗ = (cos θ, sin θ) の内積と見る。",
              math: "a\\sin\\theta + b\\cos\\theta = \\vec{u}\\cdot\\vec{v} = |\\vec{u}||\\vec{v}|\\cos(\\theta - \\beta) = \\sqrt{a^2+b^2}\\cos(\\theta - \\beta)"
            },
            {
              text: "最大値 √(a²+b²) が「2 ベクトルが同じ向きになるとき」だと一目で理解でき、cos 合成も自然に作れる。"
            }
          ]
        },
        {
          title: "cos への合成（最小値・対称軸を見たいときの別解）",
          steps: [
            {
              text: "a cos θ + b sin θ = √(a²+b²) cos(θ − β)（cos β = a/r, sin β = b/r）に合成すると、θ = β で最大値 r が即読できる。",
              math: "a\\cos\\theta + b\\sin\\theta = \\sqrt{a^2+b^2}\\cos(\\theta - \\beta)"
            }
          ]
        }
      ],
      tips: [
        {
          title: "合成角 α の象限は点 (a, b) の座標で図示して確認",
          text: "a sin θ + b cos θ を r sin(θ + α) に合成するときは、x 軸に sin の係数 a、y 軸に cos の係数 b をとった点 (a, b) の偏角が α。正負の符号ミスが劇的に減る。"
        },
        {
          title: "定義域 θ の範囲から θ + α の範囲を必ず最初に書く",
          text: "たとえば 0 ≦ θ < 2π なら α ≦ θ + α < 2π + α。単位円上にこの弧を太く描いてから最大・最小や解の個数を読み取る。"
        }
      ]
    },

    "math-product-to-sum": {
      primaryTitle: "加法定理の和と差をとって 2 で割る導出",
      methods: [
        {
          title: "複素指数（オイラーの公式の対称性）からの一瞬導出",
          steps: [
            {
              text: "sin α = (e^{iα} − e^{−iα})/(2i)、cos α = (e^{iα} + e^{−iα})/2 の積を展開すると、すべての積和公式の符号と 1/2 の係数が自動的に決まる。",
              math: "\\cos\\alpha\\cos\\beta = \\frac{1}{4}(e^{i(\\alpha+\\beta)} + e^{-i(\\alpha+\\beta)} + e^{i(\\alpha-\\beta)} + e^{-i(\\alpha-\\beta)}) = \\frac{1}{2}\\{\\cos(\\alpha+\\beta)+\\cos(\\alpha-\\beta)\\}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "暗記より「加法定理の足し引き 5 秒導出」が安全",
          text: "sin·cos なら sin(α±β) の和、cos·cos なら cos(α±β) の和、sin·sin なら −(cos(α+β) − cos(α−β))/2。とくに sin·sin の先頭のマイナス記号に要注意！"
        },
        {
          title: "三角関数の積の積分（数III）では最優先ツール",
          text: "∫sin(mx)cos(nx)dx などの積分は、積和公式で和にバラすだけで直ちに基本積分へ落ちる。"
        }
      ]
    },

    "math-sum-to-product": {
      primaryTitle: "積和公式で α + β = A, α − β = B と置換する導出",
      methods: [
        {
          title: "中点角 M = (A+B)/2 と差角 D = (A−B)/2 で直接展開する別証",
          steps: [
            {
              text: "A = M + D、B = M − D とおき、sin A + sin B を加法定理で展開すると cos M sin D の項がきれいに打ち消し合う。",
              math: "\\sin(M+D) + \\sin(M-D) = 2\\sin M\\cos D = 2\\sin\\frac{A+B}{2}\\cos\\frac{A-B}{2}"
            },
            {
              text: "この置換なら積和公式を経由せず、4 パターンすべてをその場で確実に作れる。"
            }
          ]
        }
      ],
      tips: [
        {
          title: "三角方程式 sin 3x + sin x = 0 は「和積で因数分解」",
          text: "和の形を積の形 2 sin 2x cos x = 0 に変えれば、「A·B = 0 ⇔ A = 0 または B = 0」に一発で分解できる。"
        },
        {
          title: "cos A − cos B の先頭マイナスに注意",
          text: "cos A − cos B = −2 sin((A+B)/2) sin((A−B)/2)。導関数の定義（lim (cos(x+h)−cos x)/h = −sin x）と同じマイナスがつくと覚えると忘れない。",
          math: "\\cos A - \\cos B = -2\\sin\\frac{A+B}{2}\\sin\\frac{A-B}{2}"
        }
      ]
    },

    "math-log-change-base": {
      primaryTitle: "対数の定義 a^p = b の両辺に底 c の対数をとる証明",
      methods: [
        {
          title: "指数法則による直接確認（a = c^{log_c a} の代入）",
          steps: [
            {
              text: "a = c^{\\log_c a} かつ b = c^{\\log_c b} を a^p = b に代入すると、底 c の指数比較から p · log_c a = log_c b が即座に得られる。",
              math: "\\left(c^{\\log_c a}\\right)^p = c^{\\log_c b} \\implies p\\log_c a = \\log_c b \\implies \\log_a b = \\frac{\\log_c b}{\\log_c a}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "対数の積の連鎖は分数と同じく斜めに約分できる",
          text: "log_a b · log_b c = log_a c や log_a b = 1 / log_b a は、底の変換公式で分数に書き換えると一瞬で見抜ける。",
          math: "\\log_a b \\cdot \\log_b c = \\frac{\\log b}{\\log a}\\cdot\\frac{\\log c}{\\log b} = \\log_a c"
        },
        {
          title: "底を揃えるときは「最小の素数（2 や 3）」か「自然対数 e」へ",
          text: "底が 2, 4, 8 なら 2 へ、微積分や文字の底が混ざるなら自然対数 ln に統一すると計算が最も簡潔になる。"
        }
      ]
    },

    "math-split-signed-area": {
      primaryTitle: "グラフの上下関係で区間を分割して絶対値を外す方法",
      methods: [
        {
          title: "交点で区間を分け、各区間で「上 − 下」を定積分する手順",
          steps: [
            {
              text: "まず方程式 f(x) − g(x) = 0 を解き、積分区間 [a, b] 内にある交点 c₁ < c₂ < … をすべて求める。"
            },
            {
              text: "各小区間で f(x) − g(x) の符号を確認し、正なら +(f − g)、負なら −(f − g) を積分して足し合わせる。",
              math: "S = \\int_a^b |f(x)-g(x)|\\,dx = \\int_a^c (f(x)-g(x))\\,dx + \\int_c^b (g(x)-f(x))\\,dx"
            }
          ]
        },
        {
          title: "原始関数 F(x) を使った「符号付き折り返し計算」",
          steps: [
            {
              text: "h(x) = f(x) − g(x) の原始関数 H(x) を 1 回だけ求め、端点と交点での値 H(a), H(c), H(b) から計算すれば同じ原始関数を何度も書かずに済む。",
              math: "S = |H(c) - H(a)| + |H(b) - H(c)|"
            }
          ]
        }
      ],
      tips: [
        {
          title: "符号付き面積（定積分の値）と図形の面積を混同しない",
          text: "x 軸より下の部分をそのまま積分すると負の値になり、上の部分と相殺してしまう。「囲まれた面積」なら必ずグラフの概形を描いて上下を確認する。"
        },
        {
          title: "「2つの面積 S₁ = S₂ が等しい」は 1 本の定積分 = 0 に変換！",
          text: "上側 S₁ と下側 S₂ が等しいという条件は、交点 c を求めずに ∫_a^b (f(x) − g(x)) dx = 0 と書くだけで一瞬で立式できる（入試最頻出テク）。",
          math: "S_1 = S_2 \\iff \\int_a^b \\{f(x) - g(x)\\}\\,dx = 0"
        }
      ]
    },

    "math-area-one-sixth": {
      primaryTitle: "f(x) − g(x) = a(x − α)(x − β) の直接定積分による証明",
      methods: [
        {
          title: "平行移動 t = x − α によるスマートな別証（最速計算）",
          steps: [
            {
              text: "放物線と直線の差は交点 α, β（α < β）を用いて a(x − α)(x − β) と因数分解できる。t = x − α とおくと、x − β = t − (β − α) となり下端が 0 に移る。",
              math: "\\int_{\\alpha}^{\\beta} (x-\\alpha)(x-\\beta)\\,dx = \\int_0^{\\beta-\\alpha} t\\{t - (\\beta-\\alpha)\\}\\,dt"
            },
            {
              text: "L = β − α とおいて 0 から L まで積分すれば、煩雑な α³, β³ の展開を一切せずに −L³/6 が直ちに求まる。",
              math: "\\int_0^L (t^2 - Lt)\\,dt = \\left[\\frac{t^3}{3} - \\frac{L}{2}t^2\\right]_0^L = \\left(\\frac{1}{3} - \\frac{1}{2}\\right)L^3 = -\\frac{1}{6}(\\beta-\\alpha)^3"
            },
            {
              text: "面積は絶対値をとるため S = (|a|/6)(β − α)³ となる。",
              math: "S = \\frac{|a|}{6}(\\beta - \\alpha)^3"
            }
          ]
        },
        {
          title: "部分積分（ベータ関数の発想）による高次一般化につながる証明",
          steps: [
            {
              text: "(x − α) を積分側、(x − β) を微分側にして部分積分を行うと、境界項 [(1/2)(x−α)²(x−β)]_α^β が両端とも 0 になって消える。",
              math: "\\int_\\alpha^\\beta (x-\\alpha)(x-\\beta)\\,dx = \\left[\\frac{1}{2}(x-\\alpha)^2(x-\\beta)\\right]_\\alpha^\\beta - \\frac{1}{2}\\int_\\alpha^\\beta (x-\\alpha)^2\\,dx"
            },
            {
              text: "残った積分 −(1/2)·(1/3)(β − α)³ = −(1/6)(β − α)³ が得られ、同じ手口で (x−α)ᵐ(x−β)ⁿ の一般公式へそのまま拡張できる。"
            }
          ]
        }
      ],
      tips: [
        {
          title: "交点が無理数のときは「判別式 D」から β − α を直接読む！",
          text: "ax² + bx + c = 0 の 2 解が汚い根号になっても、解と係数の関係と判別式 D = b² − 4ac から β − α = √D / |a| を使えば、解を 1 度も代入せずに面積が出る。",
          math: "\\beta - \\alpha = \\frac{\\sqrt{D}}{|a|} \\implies S = \\frac{|a|}{6}\\left(\\frac{\\sqrt{D}}{|a|}\\right)^3 = \\frac{D\\sqrt{D}}{6a^2}"
        },
        {
          title: "2 つの放物線で囲まれた面積では最高次係数の「差 |a₁ − a₂|」に注意",
          text: "y = a₁x² + … と y = a₂x² + … が 2 点 α, β で交わるとき、公式の |a| は差の絶対値 |a₁ − a₂| になる。係数 1 と思い込んで掛け忘れないこと。"
        },
        {
          title: "記述答案では途中式 1 行を添えると安全",
          text: "∫_α^β a(x−α)(x−β) dx = −(a/6)(β−α)³ と因数分解形と恒等式を 1 行明記しておけば、記述式入試でも減点されず満点を取りやすい。"
        }
      ]
    },

    "math-area-one-twelfth-two-tangents": {
      primaryTitle: "2接線の交点 x = (α+β)/2 で左右に分割して積分する証明",
      methods: [
        {
          title: "1/3 公式を左右半分ずつ足し合わせる最短別証",
          steps: [
            {
              text: "放物線 y = ax² + bx + c 上の 2 点 x = α, β（α < β）における接線の交点の x 座標は、必ず中点 m = (α + β)/2 になる。",
              math: "m = \\frac{\\alpha + \\beta}{2}"
            },
            {
              text: "区間 [α, m] では放物線と左接線の差は a(x − α)²、区間 [m, β] では右接線との差は a(x − β)² なので、それぞれ 1/3 公式（幅 (β−α)/2）で積分できる。",
              math: "S = |a|\\int_\\alpha^m (x-\\alpha)^2\\,dx + |a|\\int_m^\\beta (x-\\beta)^2\\,dx = \\frac{|a|}{3}\\left(\\frac{\\beta-\\alpha}{2}\\right)^3 \\times 2 = \\frac{|a|}{12}(\\beta-\\alpha)^3"
            }
          ]
        },
        {
          title: "三角形の面積と 1/6 公式の引き算による幾何的別証",
          steps: [
            {
              text: "2 接点 A, B と接線交点 P が作る △PAB の面積は、1/6 公式の領域のちょうど 3/2 倍すなわち (|a|/4)(β − α)³ になる。"
            },
            {
              text: "△PAB から放物線と弦 AB で囲まれた 1/6 公式の面積を引くと、残りが (|a|/4 − |a|/6)(β−α)³ = (|a|/12)(β−α)³ となる。",
              math: "S = \\triangle PAB - S_{\\text{1/6}} = \\left(\\frac{1}{4} - \\frac{1}{6}\\right)|a|(\\beta-\\alpha)^3 = \\frac{|a|}{12}(\\beta-\\alpha)^3"
            }
          ]
        }
      ],
      tips: [
        {
          title: "弦と放物線の間の面積は (|a|/6)(β−α)³、放物線と2接線の間の面積は (|a|/12)(β−α)³ で、両者の比は 2 : 1」",
          text: "放物線と弦 AB の間の面積 S₁ = (|a|/6)(β−α)³、弦と 2 接線の間の面積 S₂ = (|a|/12)(β−α)³。つねに S₁ : S₂ = 2 : 1、また左右の領域は中点 x = (α+β)/2 でちょうど半分ずつに分かれる！"
        },
        {
          title: "2 接線が直交するときは接線交点の軌跡（準線）と絡みやすい",
          text: "放物線 y = ax² の 2 接線が直交する条件は 4a²αβ = −1。このとき β − α の最小値から面積の最小値を問う問題が入試超定番。"
        }
      ]
    },

    "math-cubic-area-one-twelfth": {
      primaryTitle: "差の関数 a(x − α)²(x − β) の定積分による証明",
      methods: [
        {
          title: "平行移動 t = x − α による展開回避の証明",
          steps: [
            {
              text: "3 次関数 y = ax³ + … と x = α での接線が x = β で再び交わるとき、差の関数は重解 α と単解 β を持つので f(x) − l(x) = a(x − α)²(x − β) となる。",
              math: "f(x) - l(x) = a(x - \\alpha)^2(x - \\beta)"
            },
            {
              text: "t = x − α, L = β − α と置換すると、x − β = t − L より 0 から L の単純な多項式積分になる。",
              math: "\\int_\\alpha^\\beta (x-\\alpha)^2(x-\\beta)\\,dx = \\int_0^L t^2(t - L)\\,dt = \\left[\\frac{t^4}{4} - \\frac{L}{3}t^3\\right]_0^L = -\\frac{1}{12}L^4"
            },
            {
              text: "絶対値をとると S = (|a|/12)(β − α)⁴ が得られる。",
              math: "S = \\frac{|a|}{12}(\\beta - \\alpha)^4"
            }
          ]
        },
        {
          title: "部分積分による 2 行導出",
          steps: [
            {
              text: "(x − α)² を積分、(x − β) を微分して部分積分すると、境界項が 0 になって −(1/3)∫(x−α)³ dx = −(1/12)(β−α)⁴ に直結する。",
              math: "\\int_\\alpha^\\beta (x-\\alpha)^2(x-\\beta)\\,dx = -\\frac{1}{3}\\int_\\alpha^\\beta (x-\\alpha)^3\\,dx = -\\frac{1}{12}(\\beta-\\alpha)^4"
            }
          ]
        }
      ],
      tips: [
        {
          title: "もう 1 つの交点 β は「解と係数の関係 2α + β = −b/a」で暗算！",
          text: "3 次方程式 ax³ + bx² + cx + d = mx + n は 2 次の係数 b が接線に影響されないため、重解 α と他解 β の和 2α + β = −b/a は常に一定。変曲点 x = −b/(3a) を中心に α と β の距離比は常に 1 : 2 になる。",
          math: "2\\alpha + \\beta = -\\frac{b}{a} \\implies \\beta - \\alpha = -3\\alpha - \\frac{b}{a}"
        },
        {
          title: "2 次関数の 1/12 公式（3乗）と 3 次関数の 1/12 公式（4乗）を混同しない",
          text: "同じ係数 1/12 でも、次数（次元）が違う！2 次曲線は幅の 3 乗 (β−α)³、3 次曲線は幅の 4 乗 (β−α)⁴。積分すると次数が 1 つ上がると覚えれば取り違えない。"
        }
      ]
    },

    // ==================== 数学B ====================
    "math-arithmetic-series": {
      primaryTitle: "逆順に並べて足し合わせるガウスの方法",
      methods: [
        {
          title: "台形の面積（(上底 + 下底) × 高さ ÷ 2）としての図形的導出",
          steps: [
            {
              text: "等差数列の各項 a₁, a₂, …, aₙ を幅 1 の長方形の棒グラフとして並べると、階段状の台形ができる。"
            },
            {
              text: "同じ階段を上下逆さまにしてピッタリ重ねると、幅 n、高さ (a₁ + aₙ) の長方形ができるので、面積の半分が和になる。",
              math: "S_n = \\frac{1}{2}n(a_1 + a_n) = \\frac{1}{2}n\\{2a_1 + (n-1)d\\}"
            }
          ]
        },
        {
          title: "Σ 記号の線形性を使った代数的導出",
          steps: [
            {
              text: "一般項 a_k = a₁ + (k − 1)d に Σ を作用させ、Σ(k − 1) = n(n − 1)/2 を代入する。",
              math: "S_n = \\sum_{k=1}^{n}\\{a_1 + (k-1)d\\} = na_1 + \\frac{n(n-1)}{2}d"
            }
          ]
        }
      ],
      tips: [
        {
          title: "「平均 × 個数」と意識すると項数ミスが激減",
          text: "等差数列の和は常に「(初項 + 末項)/2 × 項数」。k = m から n までの和でも「(a_m + a_n)/2 × (n − m + 1)」とすぐ計算でき、項数の +1 忘れを防げる。"
        },
        {
          title: "和 Sₙ は必ず定数項のない n の 2 次式（d ≠ 0）",
          text: "Sₙ = (d/2)n² + (a₁ − d/2)n。和の最大値問題は 2 次関数として見るか、一般項 aₙ の符号が正から負に変わる番号を探すと一瞬で解ける。"
        }
      ]
    },

    "math-geometric-series": {
      primaryTitle: "公比 r を掛けてずらして引く方法",
      methods: [
        {
          title: "因数分解の恒等式 1 − rⁿ = (1 − r)(1 + r + … + rⁿ⁻¹) による導出",
          steps: [
            {
              text: "等比数列の和 Sₙ = a(1 + r + r² + … + rⁿ⁻¹) に対し、恒等式 (1 − r)(1 + r + … + rⁿ⁻¹) = 1 − rⁿ の両辺を 1 − r（r ≠ 1）で割る。",
              math: "1 + r + r^2 + \\dots + r^{n-1} = \\frac{1 - r^n}{1 - r} \\quad (r \\neq 1)"
            },
            {
              text: "初項 a を掛ければ公式が得られ、r = 1 のときは全項が a なので Sₙ = na となる。"
            }
          ]
        }
      ],
      tips: [
        {
          title: "公比 r に文字が含まれるときは必ず「r = 1」と「r ≠ 1」に場合分け！",
          text: "分母 1 − r が 0 になる r = 1 を落とすのは入試で最も多い減点パターン。文字の公比を見た瞬間に場合分けを書く癖をつける。"
        },
        {
          title: "「(等差) × (等比)」の和も同じ「S − rS」で解ける",
          text: "等比数列の和の証明手順そのものが、Σ k·rᵏ の和を求める標準解法。公式だけでなく導出手法ごと道具として使う。"
        }
      ]
    },

    "math-square-sum": {
      primaryTitle: "恒等式 (k+1)³ − k³ = 3k² + 3k + 1 の望遠鏡和による証明",
      methods: [
        {
          title: "連続積 Σ k(k+1) の差分分解によるスマートな別証",
          steps: [
            {
              text: "k(k+1) = (1/3){k(k+1)(k+2) − (k−1)k(k+1)} より、望遠鏡和で Σ_{k=1}^n k(k+1) = (1/3)n(n+1)(n+2) が一瞬で求まる。",
              math: "\\sum_{k=1}^{n} k(k+1) = \\frac{1}{3}n(n+1)(n+2)"
            },
            {
              text: "k² = k(k+1) − k なので、Σk = (1/2)n(n+1) を引いて共通因数 n(n+1)/6 でくくると 2 行で完成する。",
              math: "\\sum_{k=1}^{n} k^2 = \\frac{1}{3}n(n+1)(n+2) - \\frac{1}{2}n(n+1) = \\frac{1}{6}n(n+1)(2n+1)"
            }
          ]
        },
        {
          title: "数学的帰納法による証明",
          steps: [
            {
              text: "n = 1 で左辺 = 1, 右辺 = 1·2·3/6 = 1 を確認し、n = m の成立を仮定して (m+1)² を加え、共通因数 (m+1)/6 でくくって整理する。",
              math: "\\frac{1}{6}m(m+1)(2m+1) + (m+1)^2 = \\frac{1}{6}(m+1)(2m^2+7m+6) = \\frac{1}{6}(m+1)(m+2)(2m+3)"
            }
          ]
        }
      ],
      tips: [
        {
          title: "Σ 計算では展開せず「共通因数で先にくるむ」",
          text: "Σ(2k² − 3k + 1) のような計算は、n/6 や n(n+1)/6 で先にくくり出してからカッコ内を整理すると計算ミスが劇的に減る。"
        },
        {
          title: "求めた和は n = 1, 2 を代入して必ず検算",
          text: "n = 1 で初項 a₁、n = 2 で a₁ + a₂ と一致するか 5 秒確認すれば、係数や符号の誤りをほぼ確実に防げる。"
        }
      ]
    },

    "math-affine-recurrence": {
      primaryTitle: "特性方程式 α = pα + q を用いて等比数列へ帰着する方法",
      methods: [
        {
          title: "階差数列 bₙ = aₙ₊₁ − aₙ をとって定数項 q を消す別解",
          steps: [
            {
              text: "aₙ₊₂ = p aₙ₊₁ + q と aₙ₊₁ = p aₙ + q を辺々引くと定数 q が消え、階差数列が公比 p の等比数列になる。",
              math: "a_{n+2} - a_{n+1} = p(a_{n+1} - a_n) \\implies b_n = b_1 p^{n-1}"
            },
            {
              text: "あとは通常の階差数列の公式 aₙ = a₁ + Σ_{k=1}^{n-1} b_k で一般項が求まる（特性方程式の根拠を知らなくても完全に答案が書ける）。"
            }
          ]
        },
        {
          title: "両辺を p^{n+1} で割って和に帰着する方法",
          steps: [
            {
              text: "p ≠ 0 のとき両辺を p^{n+1} で割ると、cₙ = aₙ / pⁿ の階差が q / p^{n+1} の等比数列になり、そのまま足し合わせて解ける。",
              math: "\\frac{a_{n+1}}{p^{n+1}} - \\frac{a_n}{p^n} = \\frac{q}{p^{n+1}}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "答案に「特性方程式より」とだけ書くのは避ける",
          text: "特性方程式 α = pα + q は下書きで α を求めるための道具。答案には「与式を変形すると aₙ₊₁ − α = p(aₙ − α) となる」と直接変形結果を書けば論理に隙がない。"
        },
        {
          title: "求めた一般項に n = 1, 2 を代入して元の漸化式と照合",
          text: "a₁ の一致だけでなく、a₂ = pa₁ + q と一般項の n = 2 が一致すればほぼ確実に正解。"
        }
      ]
    },

    "math-mathematical-induction": {
      primaryTitle: "基底ステップ (n=1) と帰納ステップ (n=k ⇒ k+1) の 2 段階証明",
      methods: [
        {
          title: "直前 2 項を仮定する強い帰納法（フィボナッチ型・3項間漸化式）",
          steps: [
            {
              text: "n = k + 2 の成立を示すのに n = k と n = k + 1 の両方が必要な場合は、基底として n = 1 と n = 2 の 2 つを確認する。"
            },
            {
              text: "帰納ステップで「n = k, k+1 のとき成立と仮定し、n = k+2 を示す」（または「n ≦ k のすべてを仮定して k+1 を示す」完全帰納法）を使う。"
            }
          ]
        },
        {
          title: "不等式の帰納法における「橋渡し（目標式との差をとる）」技法",
          steps: [
            {
              text: "A(k) > B(k) の仮定から A(k+1) > B(k+1) を示すには、まず仮定を使って A(k+1) > M(k) を作り、最後に M(k) − B(k+1) ≧ 0 を示す二段構えにする。",
              math: "A(k+1) \\underset{\\text{仮定}}{>} M(k) \\ge B(k+1)"
            }
          ]
        }
      ],
      tips: [
        {
          title: "まず「目標の式（n = k + 1 の結論）」を余白に書いておく",
          text: "帰納ステップのゴールが見えていれば、左辺からどの項を括り出し、どこに仮定を代入すべきかが一瞬で逆算できる。"
        },
        {
          title: "整数の倍数証明は「f(k+1) − m·f(k)」を作って仮定を強制適用",
          text: "a^{k+1} − b^{k+1} = a(a^k − b^k) + b^k(a − b) のように、強引に仮定の塊を作り出す変形が定石。"
        }
      ]
    },

    // ==================== 数学III ====================
    "math-trig-limit-zero": {
      primaryTitle: "単位円の三角形・おうぎ形の面積比較とはさみうちの原理",
      methods: [
        {
          title: "弧の長さと弦・接線の長さの比較による導出（x > 0）",
          steps: [
            {
              text: "半径 1、中心角 x（0 < x < π/2）において、△OAB < おうぎ形 OAB < △OAT より (1/2)sin x < (1/2)x < (1/2)tan x が成り立つ。",
              math: "\\sin x < x < \\tan x \\implies \\cos x < \\frac{\\sin x}{x} < 1"
            },
            {
              text: "x → +0 で cos x → 1 なので、はさみうちの原理から右極限が 1。sin(−x)/(−x) = sin x / x（偶関数）より左極限も 1 に一致する。",
              math: "\\lim_{x \\to 0}\\frac{\\sin x}{x} = 1"
            }
          ]
        }
      ],
      tips: [
        {
          title: "角の単位は必ず「弧度法（ラジアン）」であること！",
          text: "もし x が度数法なら sin(x°)/x → π/180 になる。おうぎ形の面積が (1/2)r²x になる弧度法だからこそ極限が 1 になる。"
        },
        {
          title: "1 − cos x を見たら (1 − cos x)/x² → 1/2 のペアを連想",
          text: "分子分母に (1 + cos x) を掛けるか半角公式 1 − cos x = 2 sin²(x/2) を使うと即座に帰着できる。",
          math: "\\lim_{x\\to 0}\\frac{1-\\cos x}{x^2} = \\lim_{x\\to 0}\\frac{2\\sin^2(x/2)}{4(x/2)^2} = \\frac{1}{2}"
        }
      ]
    },

    "math-product-derivative": {
      primaryTitle: "f(x+h)g(x) を引いて足す微分の定義式からの証明",
      methods: [
        {
          title: "対数微分法による手早い導出（f > 0, g > 0 の場合）",
          steps: [
            {
              text: "y = f(x)g(x) の両辺の自然対数をとると積が和に分解される。",
              math: "\\log y = \\log f(x) + \\log g(x)"
            },
            {
              text: "両辺を x で微分して y = f(x)g(x) を掛けると、3 個以上の積 (fgh)' = f'gh + fg'h + fgh' にも一気に一般化できる。",
              math: "\\frac{y'}{y} = \\frac{f'}{f} + \\frac{g'}{g} \\implies y' = f'g + fg'"
            }
          ]
        },
        {
          title: "長方形の面積増分 Δ(fg) = (Δf)g + f(Δg) + ΔfΔg の幾何的解釈",
          steps: [
            {
              text: "縦 f、横 g の長方形の辺が Δf, Δg だけ増えると、面積増加は 2 本の帯 (Δf)g, f(Δg) と右上の小片 ΔfΔg の和になる。"
            },
            {
              text: "Δx で割って Δx → 0 とすると、2 次の微小量 (Δf/Δx)·Δg → 0 が消えて f'g + fg' が残る。"
            }
          ]
        }
      ],
      tips: [
        {
          title: "n 階導関数にはライプニッツの公式が二項定理と完全同型",
          text: "(fg)^{(n)} = Σ ₙCₖ f^{(n−k)} g^{(k)}。とくに片方が x² のような低次多項式なら x² の3階以上の導関数が0なので、x² の微分階数が0、1、2の高々3項だけが残る。",
          math: "(fg)^{(n)} = \\sum_{k=0}^{n} {}_n\\mathrm{C}_k f^{(n-k)} g^{(k)}"
        },
        {
          title: "商の微分は f(x)·{g(x)}⁻¹ の積の微分で復元できる",
          text: "商の微分の分子の符号を忘れたら (fg⁻¹)' = f'g⁻¹ − fg⁻²g' = (f'g − fg')/g² で 3 秒で確かめられる。"
        }
      ]
    },

    "math-derivative-chain": {
      primaryTitle: "Δy/Δx = (Δy/Δu)(Δu/Δx) による導出",
      methods: [
        {
          title: "一次近似（線形近似）の合成による厳密な証明（Δu = 0 回避）",
          steps: [
            {
              text: "u = g(x) が x = a で微分可能なとき、g(a+h) − g(a) = (g'(a) + ε₁(h))h（ε₁ → 0）と書ける。同様に f(u+k) − f(u) = (f'(u) + ε₂(k))k（ε₂(0)=0, ε₂ → 0）。"
            },
            {
              text: "k = g(a+h) − g(a) を代入すると k = 0 の瞬間があっても 0 除算が一切起きず、h → 0 で (f∘g)'(a) = f'(g(a))g'(a) が厳密に成り立つ。",
              math: "\\frac{f(g(a+h)) - f(g(a))}{h} = \\{f'(g(a)) + \\varepsilon_2(k)\\}\\{g'(a) + \\varepsilon_1(h)\\} \\to f'(g(a))g'(a)"
            }
          ]
        }
      ],
      tips: [
        {
          title: "「外側の微分 × 内側の微分」を玉ねぎの皮むきで追う",
          text: "たとえば (sin(e^{x²}))' は、外から順に cos(e^{x²}) × e^{x²} × 2x と掛ける。内側の微分を 1 層でも掛け忘れないよう、変数が x になるまで鎖を続ける。"
        },
        {
          title: "置換積分は合成関数の微分の逆操作そのもの",
          text: "∫ f(g(x))g'(x) dx を見つけたら、わざわざ u と置かなくても原始関数 F(g(x)) を即読できるようになると計算速度が倍増する。"
        }
      ]
    },

    "math-mean-value-theorem": {
      primaryTitle: "端点を通る弦を引いた補助関数にロルの定理を適用する証明",
      methods: [
        {
          title: "割線との差 g(x) を作る標準手順とコーシーの平均値の定理への拡張",
          steps: [
            {
              text: "2 点 (a, f(a)), (b, f(b)) を結ぶ直線との差 g(x) = f(x) − f(a) − {(f(b)−f(a))/(b−a)}(x − a) を作ると、g(a) = g(b) = 0 となる。",
              math: "g(x) = f(x) - f(a) - \\frac{f(b)-f(a)}{b-a}(x-a)"
            },
            {
              text: "ロルの定理より g'(c) = 0 なる c ∈ (a, b) が存在し、これがそのまま平均値の定理の等式になる。",
              math: "g'(c) = f'(c) - \\frac{f(b)-f(a)}{b-a} = 0 \\iff \\frac{f(b)-f(a)}{b-a} = f'(c)"
            }
          ]
        },
        {
          title: "定積分版（微分積分学の基本定理と積分の平均値）からの解釈",
          steps: [
            {
              text: "f' が連続なら f(b) − f(a) = ∫_a^b f'(t) dt なので、平均変化率 (f(b)−f(a))/(b−a) は区間 [a, b] における導関数 f'(t) の平均値に他ならない。",
              math: "\\frac{f(b)-f(a)}{b-a} = \\frac{1}{b-a}\\int_a^b f'(t)\\,dt"
            }
          ]
        }
      ],
      tips: [
        {
          title: "「f(b) − f(a)」や「漸化式の極限 |aₙ₊₁ − α| ≦ r|aₙ − α|」を見たら平均値の定理",
          text: "関数値の差 f(x) − f(y) を f'(c)(x − y) に置き換え、|f'(c)| ≦ r で上から抑える手法は入試の極限・不等式証明の最重要定石。",
          math: "|f(x) - f(y)| = |f'(c)||x - y| \\le r|x - y|"
        },
        {
          title: "仮定「閉区間 [a, b] で連続、開区間 (a, b) で微分可能」を明記する",
          text: "記述答案では定理を使う前にこの 2 条件と、存在する c の範囲「a < c < b（または x と y の間）」を必ず明記する。"
        }
      ]
    },

    "math-substitution-integration": {
      primaryTitle: "合成関数の微分の逆操作による導出",
      methods: [
        {
          title: "微分形式 dx = g'(t) dt をそのまま置き換える実践手順",
          steps: [
            {
              text: "x = g(t) と置いたら、必ず「1. 被積分関数」「2. dx = g'(t)dt」「3. 積分区間 a→α, b→β」の 3 点セットを同時に書き換える。",
              math: "\\int_a^b f(x)\\,dx = \\int_\\alpha^\\beta f(g(t))g'(t)\\,dt"
            },
            {
              text: "定積分では元の変数 x に戻す必要がなく、t の積分区間でそのまま値を出し切れるのが大きな利点。"
            }
          ]
        },
        {
          title: "1次式の置換 ax + b は「置換せず 1/a を掛ける」暗算処理",
          steps: [
            {
              text: "u = ax + b のときは du = a dx なので、原始関数 F をそのまま当てはめて 1/a を掛けるだけで済む。",
              math: "\\int f(ax+b)\\,dx = \\frac{1}{a}F(ax+b) + C"
            }
          ]
        }
      ],
      tips: [
        {
          title: "鉄板の置換パターン 3 種を瞬時に見抜く",
          text: "① √(a² − x²) ⇒ x = a sin θ、② 1/(a² + x²) ⇒ x = a tan θ、③ f(g(x))g'(x)（特に分母の微分が分子にある f'(x)/f(x) ⇒ log|f(x)|）は反射的に反応できるようにする。"
        },
        {
          title: "定積分で置換したら「区間の向き（α と β の大小）」も忠実に写す",
          text: "x = a のときの t の値を下端、x = b のときの t の値を上端に置く。たとえ α > β になってもそのまま書けば符号が自動的に正しく保たれる。"
        }
      ]
    },

    "math-integration-by-parts": {
      primaryTitle: "積の微分 {F(x)g(x)}' = f(x)g(x) + F(x)g'(x) の積分による導出",
      methods: [
        {
          title: "複数回の部分積分を 1 表でこなす「テーブル法（DI法）」",
          steps: [
            {
              text: "多項式 P(x) × (e^{ax}, sin ax, cos ax) の積分では、左列に微分し続ける列 D（0 になるまで）、右列に積分し続ける列 I を並べる。"
            },
            {
              text: "斜め右下に掛け合わせて符号を +, −, +, −, … と交互に足すだけで、3 回分の部分積分を 10 秒でノーミス計算できる。",
              math: "\\int x^2 e^x\\,dx = x^2 e^x - 2x e^x + 2e^x + C = (x^2 - 2x + 2)e^x + C"
            }
          ]
        },
        {
          title: "同形出現（循環型）方程式として解くテク（∫e^{ax}sin(bx)dx）",
          steps: [
            {
              text: "I = ∫ e^{ax} sin(bx) dx に対して部分積分を 2 回続けて行うと、右辺に元の積分 I が再び現れる。",
              math: "I = \\frac{1}{a}e^{ax}\\sin bx - \\frac{b}{a^2}e^{ax}\\cos bx - \\frac{b^2}{a^2}I"
            },
            {
              text: "右辺の I を左辺へ移項して整理すれば、一次方程式を解く要領で一気に I が求まる。"
            }
          ]
        }
      ],
      tips: [
        {
          title: "微分側に選ぶ優先順位「対・多・三・指（LIATE）」",
          text: "log x（対数）＞ xⁿ（多項式）＞ sin/cos（三角）＞ eˣ（指数）の順で「微分側（g）」に回す。たとえば ∫ log x dx は 1 · log x と見て 1 を積分、log x を微分する。"
        },
        {
          title: "不定積分の定数項調整で次の約分を楽にする技",
          text: "∫ x/(x+1)² dx のように、積分側で 1/(x+1)² の原始関数 −1/(x+1) を選んだり、log(x+1) の積分では 1 の原始関数に x ではなく (x + 1) を選ぶと約分できて劇的に簡単になる。",
          math: "\\int \\log(x+1)\\,dx = \\int (x+1)'\\log(x+1)\\,dx = (x+1)\\log(x+1) - x + C"
        }
      ]
    },

    "math-riemann-sum-limit": {
      primaryTitle: "区間 [0, 1] の n 等分長方形の和の極限としての定義",
      methods: [
        {
          title: "一般区間 [a, b] と幅 (b − a)/n への直接変換法",
          steps: [
            {
              text: "Σ の中に a + (b−a)k/n が見えるときは、x = a + (b−a)k/n、dx ↔ (b−a)/n に対応させてそのまま [a, b] の定積分にできる。",
              math: "\\lim_{n\\to\\infty}\\frac{b-a}{n}\\sum_{k=1}^{n} f\\!\\left(a + \\frac{b-a}{n}k\\right) = \\int_a^b f(x)\\,dx"
            }
          ]
        },
        {
          title: "積の極限（階乗や相乗平均）は「対数をとって和にする」別解",
          steps: [
            {
              text: "( (2n)! / (n! nⁿ) )^{1/n} のような積の 1/n 乗の極限は、まず自然対数 log をとると (1/n)Σ log(1 + k/n) の区分求積形に変身する。",
              math: "\\log L = \\lim_{n\\to\\infty}\\frac{1}{n}\\sum_{k=1}^{n}\\log\\left(1+\\frac{k}{n}\\right) = \\int_0^1 \\log(1+x)\\,dx = 2\\log 2 - 1 \\implies L = \\frac{4}{e}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "変換の合言葉は「1/n を外へ、k/n を x へ」",
          text: "まず Σ の前に 1/n をくくり出し、残りを k/n だけの式に書き換える。k の範囲が 1〜2n なら区間は [0, 2]、n+1〜2n なら [1, 2] になる。"
        },
        {
          title: "端の 1 項（k = 0 や k = n）のズレは極限値に影響しない",
          text: "f が連続なら 1 項ぶんの面積 (1/n)f(0) → 0 なので、k = 0〜n−1 でも k = 1〜n でも同じ定積分値になる。"
        }
      ]
    },

    // ==================== 数学C ====================
    "math-dot-product": {
      primaryTitle: "余弦定理から成分表示 x₁x₂ + y₁y₂ を導く標準証明",
      methods: [
        {
          title: "単位基底ベクトル e₁, e₂ の直交性と分配法則による 2 行導出",
          steps: [
            {
              text: "a⃗ = x₁e₁⃗ + y₁e₂⃗, b⃗ = x₂e₁⃗ + y₂e₂⃗ を内積の双線形性で展開する。"
            },
            {
              text: "e₁⃗·e₁⃗ = e₂⃗·e₂⃗ = 1、e₁⃗·e₂⃗ = 0 を用いれば、余弦定理を経由せず成分公式が直接得られる。",
              math: "\\vec{a}\\cdot\\vec{b} = x_1x_2(\\vec{e}_1\\cdot\\vec{e}_1) + (x_1y_2+y_1x_2)(\\vec{e}_1\\cdot\\vec{e}_2) + y_1y_2(\\vec{e}_2\\cdot\\vec{e}_2) = x_1x_2 + y_1y_2"
            }
          ]
        },
        {
          title: "「符号付き正射影の長さ × 基準ベクトルの長さ」という幾何的解釈",
          steps: [
            {
              text: "a⃗ から b⃗ の直線へ下ろした正射影の符号付き長さが |a⃗|cos θ なので、内積は「b⃗ 方向の成分 × |b⃗|」である。",
              math: "\\vec{a}\\cdot\\vec{b} = (|\\vec{a}|\\cos\\theta)\\cdot|\\vec{b}|"
            },
            {
              text: "角度 θ を求めなくても、垂直な射影の長さが図から直接読める問題（正多角形・立方体など）では内積が暗算できる。"
            }
          ]
        }
      ],
      tips: [
        {
          title: "絶対値の和 |a⃗ + b⃗| を見たら「まず 2 乗して展開」",
          text: "|a⃗ + t b⃗|² = |a⃗|² + 2t(a⃗·b⃗) + t²|b⃗|² と 2 乗すれば内積が姿を現し、t の 2 次関数として最小値も一発で求まる。"
        },
        {
          title: "垂直条件「a⃗·b⃗ = 0」は 0 ベクトルでないことの確認を添える",
          text: "a⃗ ≠ 0⃗, b⃗ ≠ 0⃗ のとき a⃗ ⊥ b⃗ ⇔ a⃗·b⃗ = 0。空間図形で垂線の足を求めるとき最強の武器になる。"
        }
      ]
    },

    "math-vector-projection": {
      primaryTitle: "垂線の足 H = t b⃗ と垂直条件 (a⃗ − t b⃗)·b⃗ = 0 からの導出",
      methods: [
        {
          title: "2次関数 f(t) = |a⃗ − t b⃗|² の最小値（平方完成）による導出",
          steps: [
            {
              text: "点 A から直線 OB 上の点 P(t b⃗) までの距離の 2 乗を t の関数として展開し平方完成する。",
              math: "|\\vec{a} - t\\vec{b}|^2 = |\\vec{b}|^2\\left(t - \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\right)^2 + |\\vec{a}|^2 - \\frac{(\\vec{a}\\cdot\\vec{b})^2}{|\\vec{b}|^2}"
            },
            {
              text: "最短距離を与える点が垂線の足なので、t = (a⃗·b⃗)/|b⃗|² が即座に定まり、同時にコーシー・シュワルツの不等式も得られる。"
            }
          ]
        },
        {
          title: "単位方向ベクトル u⃗ = b⃗/|b⃗| を使ったスッキリ表現",
          steps: [
            {
              text: "b⃗ を長さ 1 の単位ベクトル u⃗ に直しておけば、正射影ベクトルは単純に (a⃗·u⃗)u⃗ と書ける。",
              math: "\\operatorname{proj}_{\\vec{b}}(\\vec{a}) = (\\vec{a}\\cdot\\vec{u})\\vec{u} = \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\vec{b}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "分母は |b⃗| ではなく「|b⃗|²」であることに注意！",
          text: "正射影の「長さ」なら |a⃗·b⃗|/|b⃗| だが、正射影「ベクトル」はさらに単位ベクトル b⃗/|b⃗| を掛けるので分母は |b⃗|² になる。次元のチェック（b⃗ のスカラー倍は次元 0）で即確認できる。"
        },
        {
          title: "対称点の座標は「2 × 正射影 − 元のベクトル」",
          text: "直線 OB に関して点 A と対称な点 A' の位置ベクトルは 2·proj_b(a⃗) − a⃗。反射問題や光線問題で威力を発揮する。"
        }
      ]
    },

    "math-vector-triangle-area": {
      primaryTitle: "S = (1/2)|a⃗||b⃗|sin θ と sin²θ = 1 − cos²θ からの導出",
      methods: [
        {
          title: "成分表示 (x₁, y₁), (x₂, y₂) へ代入して絶対値公式を導く証明",
          steps: [
            {
              text: "|a⃗|²|b⃗|² − (a⃗·b⃗)² に成分を代入して展開すると、ラグランジュの恒等式により完全平方 (x₁y₂ − x₂y₁)² にまとまる。",
              math: "(x_1^2+y_1^2)(x_2^2+y_2^2) - (x_1x_2+y_1y_2)^2 = (x_1y_2 - x_2y_1)^2"
            },
            {
              text: "平方根をとって 1/2 を掛けると座標平面の面積公式 S = (1/2)|x₁y₂ − x₂y₁| が得られる。",
              math: "S = \\frac{1}{2}|x_1 y_2 - x_2 y_1|"
            }
          ]
        },
        {
          title: "空間ベクトルにおける外積 |a⃗ × b⃗| での計算（3次元）",
          steps: [
            {
              text: "3 次元空間では |a⃗|²|b⃗|² − (a⃗·b⃗)² は外積ベクトル a⃗ × b⃗ = (a₂b₃−a₃b₂, a₃b₁−a₁b₃, a₁b₂−a₂b₁) の大きさの 2 乗と一致する。",
              math: "S = \\frac{1}{2}|\\vec{a}\\times\\vec{b}|"
            }
          ]
        }
      ],
      tips: [
        {
          title: "3 頂点 A, B, C が原点を経由しないときは「1 頂点を原点へ平行移動」",
          text: "A(x₀, y₀) を基準に AB⃗ = (x₁−x₀, y₁−y₀), AC⃗ = (x₂−x₀, y₂−y₀) を作れば、どんな位置の三角形でもそのまま S = (1/2)|X₁Y₂ − X₂Y₁| が使える。"
        },
        {
          title: "空間ではベクトルの内積公式が最強",
          text: "3 次元座標では 2 次元成分公式 (1/2)|x₁y₂ − x₂y₁| は使えない。代わりに S = (1/2)√(|a⃗|²|b⃗|² − (a⃗·b⃗)²) を使えば角度 θ を経由せずに面積が出る。"
        }
      ]
    },

    "math-de-moivre": {
      primaryTitle: "加法定理と数学的帰納法による正・0・負の整数への証明",
      methods: [
        {
          title: "負の整数 n = −m への拡張と共役複素数の利用",
          steps: [
            {
              text: "z = cos θ + i sin θ は絶対値が 1 なので、逆数は共役複素数 z⁻¹ = z̄ = cos θ − i sin θ = cos(−θ) + i sin(−θ) に一致する。",
              math: "(\\cos\\theta + i\\sin\\theta)^{-m} = (\\cos(-\\theta) + i\\sin(-\\theta))^m = \\cos(-m\\theta) + i\\sin(-m\\theta)"
            }
          ]
        },
        {
          title: "オイラーの公式 e^{iθ} = cos θ + i sin θ からの指数法則による見通し",
          steps: [
            {
              text: "極形式を e^{iθ} と捉えれば、(e^{iθ})ⁿ = e^{inθ} は通常の指数法則そのものとして直感的に納得できる。",
              math: "(e^{i\\theta})^n = e^{in\\theta} \\iff (\\cos\\theta + i\\sin\\theta)^n = \\cos n\\theta + i\\sin n\\theta"
            }
          ]
        }
      ],
      tips: [
        {
          title: "適用前に必ず「cos θ + i sin θ」の標準極形式かチェック！",
          text: "sin θ + i cos θ や cos θ − i sin θ のままでは使えない。前者なら cos(π/2 − θ) + i sin(π/2 − θ)、後者なら cos(−θ) + i sin(−θ) に直してから適用する。"
        },
        {
          title: "n≧3 のとき、1 の n 乗根は単位円に内接する正 n 角形の頂点",
          text: "zⁿ = 1 の解は偏角 2kπ/n（k = 0, 1, …, n−1）。n≧2 ではすべての解の和が 0 になる性質（1 + ω + … + ωⁿ⁻¹ = 0）は三角関数の和の計算にも直結する。"
        }
      ]
    }
  });
}

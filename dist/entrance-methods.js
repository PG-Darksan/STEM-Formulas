"use strict";
{
  const guides = (globalThis.FormulaGuides = globalThis.FormulaGuides || {});

  Object.assign(guides, {
    "math-bretschneider": {
      primaryTitle: "対角線で 2 つの三角形に分け余弦定理と面積の和を整理する証明",
      methods: [
        {
          title: "対角線 BD を消去して (4S)² を対角の和の半角 cos²((A+C)/2) で表す標準導出",
          steps: [
            {
              text: "四角形 ABCD の 4 辺を a = AB, b = BC, c = CD, d = DA とし、対角線 BD で 2 分すると、面積と余弦定理から 2 つの関係式が立つ。",
              math: "4S = 2ad\\sin A + 2bc\\sin C, \\quad a^2 + d^2 - 2ad\\cos A = b^2 + c^2 - 2bc\\cos C"
            },
            {
              text: "第 2 式を 2ad cos A − 2bc cos C = a² + d² − b² − c² として、第 1 式とそれぞれ 2 乗して足し合わせると、cos(A + C) が現れる。",
              math: "16S^2 + (a^2 + d^2 - b^2 - c^2)^2 = 4a^2d^2 + 4b^2c^2 - 8abcd\\cos(A + C)"
            },
            {
              text: "cos(A + C) = 2 cos²((A+C)/2) − 1 を代入し、半周長 s = (a+b+c+d)/2 を用いて因数分解するとブレートシュナイダーの公式が完成する。",
              math: "S = \\sqrt{(s-a)(s-b)(s-c)(s-d) - abcd\\cos^2\\frac{A+C}{2}}"
            }
          ]
        },
        {
          title: "最大面積定理の導出（4 辺固定の四角形が最大面積になる条件）",
          steps: [
            {
              text: "公式の根号内第 2 項 −abcd cos²((A+C)/2) は常に 0 以下であり、0 になるのは (A + C)/2 = 90° すなわち A + C = 180° のときだけである。",
              math: "S \\le \\sqrt{(s-a)(s-b)(s-c)(s-d)}"
            },
            {
              text: "したがって 4 辺の長さが一定の四角形は「円に内接するとき」面積が最大になることが一発で証明できる。"
            }
          ]
        }
      ],
      tips: [
        {
          title: "3 大面積公式の親子関係を一望しておく",
          text: "ブレートシュナイダーで A+C = 180° ⇒ ブラーマグプタ（円内接四角形）、さらに d = 0 ⇒ ヘロンの公式（三角形）。1 本の親公式から 2 つの定番公式が自然に導かれる。"
        },
        {
          title: "入試では「4辺固定の四角形の面積最大」の裏付け・検算に絶大",
          text: "記述では余弦定理と面積の 2 乗和の手順をそのまま答案に書けば、公式名を引用せずとも完答できる。"
        }
      ]
    },

    "math-brahmagupta": {
      primaryTitle: "円内接四角形の対角の和 A + C = 180° を使った余弦定理による証明",
      methods: [
        {
          title: "cos C = −cos A と sin C = sin A による直接導出",
          steps: [
            {
              text: "円に内接する四角形 ABCD では A + C = 180° なので、cos C = −cos A, sin C = sin A。対角線 BD² の 2 通り表現から cos A が 4 辺だけで求まる。",
              math: "\\cos A = \\frac{a^2 + d^2 - b^2 - c^2}{2(ad + bc)}"
            },
            {
              text: "面積 S = (1/2)(ad + bc) sin A の 2 乗に sin²A = (1 − cos A)(1 + cos A) を代入し、平方の差で徹底的に因数分解すると半周長 s による対称形になる。",
              math: "S = \\sqrt{(s-a)(s-b)(s-c)(s-d)} \\quad \\left(s = \\frac{a+b+c+d}{2}\\right)"
            }
          ]
        },
        {
          title: "辺の延長で作る相似な 2 つの三角形とヘロンの公式による別証",
          steps: [
            {
              text: "対辺 AB と DC の延長が交わる点 P をとると、内接四角形の外角条件より △PAD ∽ △PCB となる（相似比は d : b）。"
            },
            {
              text: "面積比 △PAD : △PCB = d² : b² から、四角形 ABCD の面積を △PAD の面積の (1 − b²/d²) 倍としてヘロン公式に落とすこともできる。"
            }
          ]
        }
      ],
      tips: [
        {
          title: "共通テスト・マーク式で 4 辺が与えられた内接四角形は 10 秒で決着",
          text: "4 辺が (2, 3, 4, 5) の内接四角形なら s = 7 で S = √(5·4·3·2) = 2√30。余弦定理で cos A を求める前の強力な検算値として使える。"
        },
        {
          title: "円に内接しない一般の四角形には使えない！",
          text: "4 辺の長さだけでは一般の四角形の形は固定されない（ぐらつく）。「円に内接する」条件があるかを必ず確認してから適用する。"
        }
      ]
    },

    "math-ptolemy": {
      primaryTitle: "対角線上に相似三角形を作る補助線による初等幾何証明",
      methods: [
        {
          title: "対角線 AC 上に ∠ABE = ∠DBC となる点 E をとる標準証明",
          steps: [
            {
              text: "円内接四角形 ABCD で対角線 AC 上に ∠ABE = ∠DBC となる点 E をとる。円周角より ∠BAE = ∠BDC なので △ABE ∽ △DBC。",
              math: "\\frac{AE}{AB} = \\frac{CD}{BD} \\implies AE\\cdot BD = AB\\cdot CD"
            },
            {
              text: "さらに ∠ABD = ∠EBC かつ ∠ADB = ∠ECB より △ABD ∽ △EBC。",
              math: "\\frac{EC}{BC} = \\frac{AD}{BD} \\implies EC\\cdot BD = BC\\cdot AD"
            },
            {
              text: "2 式を足すと AE + EC = AC よりトレミーの定理が得られる。",
              math: "AC\\cdot BD = AB\\cdot CD + BC\\cdot AD"
            }
          ]
        },
        {
          title: "複素数平面の恒等式と三角不等式による別証（トレミーの不等式も同時証明）",
          steps: [
            {
              text: "4 頂点を複素数 a, b, c, d とおくと、次の代数恒等式が常に成り立つ。",
              math: "(a-c)(b-d) = (a-b)(c-d) + (a-d)(b-c)"
            },
            {
              text: "両辺の絶対値をとれば一般の 4 点で AC·BD ≦ AB·CD + AD·BC（トレミーの不等式）が成り立ち、等号は複比 (a−b)(c−d)/{(a−d)(b−c)} が正の実数、すなわち 4 点がこの順に同一円周上にあるときに成立する。"
            }
          ]
        }
      ],
      tips: [
        {
          title: "正三角形の外接円上の点 P では「PA = PB + PC」が即座に出る",
          text: "正三角形 ABC の弧 BC 上に点 P があるとき、AB = BC = CA = l をトレミーに代入すると PA·l = PB·l + PC·l ⇒ PA = PB + PC が 1 行で得られる（超頻出問題）。"
        },
        {
          title: "正五角形の対角線長や cos 36° もトレミー 1 発",
          text: "1 辺 1、対角線 x の正五角形の 4 頂点が作る等脚台形にトレミーを適用すると x² = x + 1 ⇒ x = (1 + √5)/2（黄金比）が即座に求まる。"
        }
      ]
    },

    "math-stewart": {
      primaryTitle: "分点 D の左右の三角形に余弦定理を適用して cos を消去する証明",
      methods: [
        {
          title: "余弦定理の重み付き和で cos(∠ADB) と cos(∠ADC) を消す証明",
          steps: [
            {
              text: "△ABC の辺 BC 上に BD = m, DC = n（m + n = a）となる点 D をとり、AD = d, AB = c, AC = b とおく。"
            },
            {
              text: "△ABD と △ACD に余弦定理を適用し、cos(∠ADC) = −cos(∠ADB) を用いて前者に n、後者に m を掛けて足す。",
              math: "nc^2 + mb^2 = n(d^2 + m^2 - 2dm\\cos\\theta) + m(d^2 + n^2 + 2dn\\cos\\theta)"
            },
            {
              text: "cos θ の項が相殺して整理するとスチュワートの定理が得られる。",
              math: "mb^2 + nc^2 = (m+n)(d^2 + mn)"
            }
          ]
        },
        {
          title: "位置ベクトルによる 2 行証明（中線定理の一般化）",
          steps: [
            {
              text: "AD⃗ = (n AB⃗ + m AC⃗)/(m + n) の両辺を 2 乗し、2 AB⃗·AC⃗ = c² + b² − (m+n)² を代入する。",
              math: "(m+n)^2 d^2 = n^2 c^2 + m^2 b^2 + mn\\{b^2 + c^2 - (m+n)^2\\} = (m+n)(mb^2 + nc^2) - mn(m+n)^2"
            },
            {
              text: "両辺を m + n で割れば、辺の対応（クロス掛け mb² + nc²）も自然に導かれる。",
              math: "mb^2 + nc^2 = (m+n)(d^2 + mn)"
            }
          ]
        }
      ],
      tips: [
        {
          title: "m = n（中点）ならパップスの中線定理そのもの",
          text: "m = n とおくと mb² + mc² = 2m(d² + m²) ⇒ b² + c² = 2(d² + m²)。クロス掛け（左の辺 c² には右の分片 n、右の辺 b² には左の分片 m を掛ける）を忘れないこと。"
        },
        {
          title: "角の二等分線の長さ公式もスチュワートの系",
          text: "m : n = c : b すなわち mb = nc をスチュワートへ代入すると d² = bc − mn が 1 行で導かれる。"
        }
      ]
    },

    "math-area-one-third": {
      primaryTitle: "放物線と接線の差 a(x − α)² を [α, β] で直接定積分する証明",
      methods: [
        {
          title: "差の 2 次式が完全平方 a(x − α)² になることを利用した 2 行導出",
          steps: [
            {
              text: "放物線 y = ax² + bx + c と x = α における接線 y = l(x) の差は x = α で重解を持つため、他の係数を計算せずとも f(x) − l(x) = a(x − α)² と書ける。",
              math: "f(x) - l(x) = a(x - \\alpha)^2"
            },
            {
              text: "x = α から x = β まで定積分すれば (|a|/3)|β − α|³ が直ちに得られる。",
              math: "S = |a|\\left|\\int_\\alpha^\\beta (x-\\alpha)^2\\,dx\\right| = \\frac{|a|}{3}|\\beta - \\alpha|^3"
            }
          ]
        },
        {
          title: "2 本の接する放物線（共通接線）と垂線への拡張",
          steps: [
            {
              text: "2 つの放物線 y = a₁x² + … と y = a₂x² + … が x = α で互いに接するときも、差は (a₁ − a₂)(x − α)² となる。",
              math: "S = \\frac{|a_1 - a_2|}{3}|\\beta - \\alpha|^3"
            }
          ]
        }
      ],
      tips: [
        {
          title: "1/6 公式・1/12 公式・1/3 公式の「3 兄弟」をセットで使い分ける",
          text: "① 放物線と割線 ⇒ 1/6、② 放物線と 2 接線 ⇒ 1/12、③ 放物線と 1 接線＋縦線 ⇒ 1/3。どれも |a|·(幅)³ に係数が付く構造で完全に統一されている。"
        },
        {
          title: "x 軸に接する放物線や、縦軸 y 軸と接線で囲まれた面積に頻出",
          text: "「放物線、点 P での接線、および y 軸（x = 0）で囲まれた面積」はまさに β = 0 の 1/3 公式そのもの。積分展開ゼロで (|a|/3)|α|³ と即答できる。"
        }
      ]
    },

    "math-king-property": {
      primaryTitle: "置換 t = a + b − x による積分区間の反転証明",
      methods: [
        {
          title: "区間反転置換 t = a + b − x による標準証明",
          steps: [
            {
              text: "I = ∫_a^b f(x) dx に対して t = a + b − x と置くと、dx = −dt、x = a ⇒ t = b、x = b ⇒ t = a となる。",
              math: "I = \\int_b^a f(a+b-t)(-dt) = \\int_a^b f(a+b-t)\\,dt"
            },
            {
              text: "元の積分 I と足して 2 で割ると、対称成分の平均形が得られる。",
              math: "I = \\frac{1}{2}\\int_a^b \\{f(x) + f(a+b-x)\\}\\,dx"
            }
          ]
        },
        {
          title: "分母に f(x) + f(a+b−x) を持つ積分の即殺パターン",
          steps: [
            {
              text: "被積分関数が g(x) = h(x) / {h(x) + h(a+b−x)} の形なら、g(x) + g(a+b−x) = 1 となるため原始関数を一切求めずに値が決まる。",
              math: "\\int_a^b \\frac{h(x)}{h(x) + h(a+b-x)}\\,dx = \\frac{b - a}{2}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "使うサインは「区間 [0, π/2] と sin/cos の対称性」や「[0, π] と x sin x」",
          text: "たとえば ∫_0^π x f(sin x) dx は t = π − x で x を消せて (π/2)∫_0^π f(sin x) dx に化ける。また ∫_0^{π/4} log(1 + tan x) dx = (π/8)log 2 は King Property の代表的名問！",
          math: "\\int_0^{\\pi} x f(\\sin x)\\,dx = \\frac{\\pi}{2}\\int_0^{\\pi} f(\\sin x)\\,dx"
        },
        {
          title: "偶関数・奇関数の対称積分も King Property の仲間",
          text: "区間 [−a, a] では a + b = 0 すなわち t = −x となり、f(x) + f(−x) が偶関数なら 2f(x)、奇関数なら 0 になる。"
        }
      ]
    },

    "math-wallis-integral": {
      primaryTitle: "部分積分による漸化式 Iₙ = ((n−1)/n) Iₙ₋₂ の導出",
      methods: [
        {
          title: "漸化式を 2 つ飛ばしで降りる標準導出",
          steps: [
            {
              text: "Iₙ = ∫_0^{π/2} sinⁿ x dx（n ≧ 2）を sinⁿ⁻¹x · sin x と分けて部分積分する（境界項は 0 と π/2 でともに 0）。",
              math: "I_n = \\left[-\\sin^{n-1}x\\cos x\\right]_0^{\\pi/2} + (n-1)\\int_0^{\\pi/2}\\sin^{n-2}x\\cos^2 x\\,dx"
            },
            {
              text: "cos²x = 1 − sin²x を代入して Iₙ を左辺へまとめると漸化式が得られ、I₀ = π/2, I₁ = 1 から偶数・奇数それぞれ積の形に閉じる。",
              math: "I_n = \\frac{n-1}{n}I_{n-2} \\implies \\begin{cases} I_{2m} = \\dfrac{(2m-1)!!}{(2m)!!}\\cdot\\dfrac{\\pi}{2} \\\\[6pt] I_{2m+1} = \\dfrac{(2m)!!}{(2m+1)!!} \\end{cases}"
            }
          ]
        },
        {
          title: "King Property による ∫cosⁿ x dx との一致と極限評価",
          steps: [
            {
              text: "t = π/2 − x の置換より ∫_0^{π/2} cosⁿ x dx = Iₙ。さらに 0 ≦ x ≦ π/2 で sinⁿ⁺¹x ≦ sinⁿx ≦ sinⁿ⁻¹x より Iₙ₊₁ ≦ Iₙ ≦ Iₙ₋₁。",
              math: "\\frac{n}{n+1} = \\frac{I_{n+1}}{I_{n-1}} \\le \\frac{I_n}{I_{n-1}} \\le 1 \\implies \\lim_{n\\to\\infty}\\frac{I_n}{I_{n-1}} = 1"
            },
            {
              text: "これと n Iₙ Iₙ₋₁ = π/2 を組み合わせると、有名なウォリスの無限積や √n·Iₙ → √(π/2) が導かれる。"
            }
          ]
        }
      ],
      tips: [
        {
          title: "偶数乗は最後に「π/2」、奇数乗は最後に「1」を掛ける",
          text: "たとえば I₄ = (3/4)·(1/2)·(π/2) = 3π/16、I₅ = (4/5)·(2/3)·1 = 8/15。分母に n, n−2, …、分子に n−1, n−3, … と下りていくだけ。"
        },
        {
          title: "√(a² − x²) の高次積分や回転体体積の検算に超便利",
          text: "x = a sin θ と置換して ∫_0^{π/2} sinⁿ θ dθ が出たら、ウォリス公式で瞬時に答えを出し、記述では部分積分の漸化式を 3 行書けば完璧。"
        }
      ]
    },

    "math-cauchy-schwarz": {
      primaryTitle: "2次関数 f(t) = Σ(aᵢt − bᵢ)² ≧ 0 の判別式 D ≦ 0 による証明",
      methods: [
        {
          title: "ベクトルの内積 |u⃗·v⃗| ≦ |u⃗||v⃗| による 1 行幾何証明",
          steps: [
            {
              text: "u⃗ = (a₁, …, aₙ), v⃗ = (b₁, …, bₙ) とおくと、u⃗·v⃗ = |u⃗||v⃗|cos θ かつ cos²θ ≦ 1 より不等式が直ちに成立する。",
              math: "(\\vec{u}\\cdot\\vec{v})^2 = |\\vec{u}|^2|\\vec{v}|^2\\cos^2\\theta \\le |\\vec{u}|^2|\\vec{v}|^2"
            },
            {
              text: "等号成立は |cos θ| = 1、すなわち u⃗ と v⃗ が平行（a₁ : … : aₙ = b₁ : … : bₙ、または一方が 0 ベクトル）のとき。"
            }
          ]
        },
        {
          title: "ラグランジュの恒等式（差を平方和に分解）による代数的証明",
          steps: [
            {
              text: "左辺と右辺の差を展開すると、すべての組 (i < j) についての平方和にぴったり因数分解できる。",
              math: "\\left(\\sum_{i=1}^{n} a_i^2\\right)\\left(\\sum_{i=1}^{n} b_i^2\\right) - \\left(\\sum_{i=1}^{n} a_i b_i\\right)^2 = \\sum_{1\\le i < j \\le n}(a_i b_j - a_j b_i)^2 \\ge 0"
            },
            {
              text: "2 変数・3 変数ではこの恒等式を直接示すだけで記述答案としても極めて明快。"
            }
          ]
        }
      ],
      tips: [
        {
          title: "「条件 x² + y² + z² = r² の下で ax + by + cz の最大・最小」は一撃",
          text: "球面と平面の接点問題でも、コーシー・シュワルツを当てれば (ax+by+cz)² ≦ (a²+b²+c²)r² で最大・最小が 3 秒で出る。"
        },
        {
          title: "分数和の最小値（ティトゥの補題・エンゲル形式）にも変身する",
          text: "正の数 bᵢ に対し aᵢ → aᵢ/√bᵢ, bᵢ → √bᵢ とおくと Σ(aᵢ²/bᵢ) ≧ (Σaᵢ)² / (Σbᵢ) が得られ、入試不等式証明の最強兵器になる。",
          math: "\\frac{a_1^2}{b_1} + \\frac{a_2^2}{b_2} + \\dots + \\frac{a_n^2}{b_n} \\ge \\frac{(a_1 + a_2 + \\dots + a_n)^2}{b_1 + b_2 + \\dots + b_n}"
        }
      ]
    },

    "math-vieta-cubic": {
      primaryTitle: "因数分解形 a(x − α)(x − β)(x − γ) の展開係数比較",
      methods: [
        {
          title: "基本対称式から 3 乗和・2 乗和を系統的に組み立てる手順",
          steps: [
            {
              text: "s₁ = α+β+γ = −b/a、s₂ = αβ+βγ+γα = c/a、s₃ = αβγ = −d/a とおくと、2 乗和と 3 乗和は次の恒等式で即座に表せる。",
              math: "\\alpha^2+\\beta^2+\\gamma^2 = s_1^2 - 2s_2"
            },
            {
              text: "3 乗和は α³+β³+γ³ − 3αβγ = (α+β+γ)(α²+β²+γ²−αβ−βγ−γα) に代入するか、元の 3 次方程式 a x³ = −bx² − cx − d を α, β, γ で足し合わせて次数下げをする（ニュートン恒等式）。",
              math: "\\alpha^3+\\beta^3+\\gamma^3 = s_1^3 - 3s_1s_2 + 3s_3"
            }
          ]
        }
      ],
      tips: [
        {
          title: "符号は「−, +, −」と交互に並ぶ",
          text: "n 次方程式一般に、1 次対称式は −b/a、2 次は +c/a、3 次は −d/a、…、n 次の積は (−1)ⁿ(定数項)/a と符号が交互になる。"
        },
        {
          title: "3 次関数と接線の交点探し（2α + β = −b/a）に直結",
          text: "重解を持つときは γ = α として 2α + β = −b/a が即座に成り立つ。3 次曲線と直線が 3 点で交わるときも 3 交点の x 座標の和は直線の傾きによらず一定値 −b/a！"
        }
      ]
    },

    "math-fermat-little": {
      primaryTitle: "剰余類 {a, 2a, …, (p−1)a} の並べ替えによる証明",
      methods: [
        {
          title: "既約剰余系の掛け算と (p−1)! の約分による標準証明",
          steps: [
            {
              text: "素数 p で割り切れない整数 a に対し、a, 2a, …, (p−1)a を p で割った余りはすべて異なり、1, 2, …, p−1 の並べ替えになる。"
            },
            {
              text: "すべての積をとると (p−1)! a^{p−1} ≡ (p−1)! (mod p)。(p−1)! と p は互いに素なので両辺を割って a^{p−1} ≡ 1 (mod p) を得る。",
              math: "(p-1)!\\,a^{p-1} \\equiv (p-1)! \\pmod{p} \\implies a^{p-1} \\equiv 1 \\pmod{p}"
            }
          ]
        },
        {
          title: "二項定理と数学的帰納法による証明（a^p ≡ a mod p）",
          steps: [
            {
              text: "1 ≦ k ≦ p−1 のとき二項係数 ₚCₖ = p! / {k!(p−k)!} は分子の素数 p が約分されず p の倍数となる。よって (a + 1)^p ≡ a^p + 1 (mod p)。",
              math: "(a+1)^p = a^p + \\sum_{k=1}^{p-1} {}_p\\mathrm{C}_k\\,a^k + 1 \\equiv a^p + 1 \\pmod{p}"
            },
            {
              text: "a = 0 で自明なので帰納法によりすべての整数 a で a^p ≡ a (mod p) が成り立つ。"
            }
          ]
        }
      ],
      tips: [
        {
          title: "巨大な累乗の余りは「指数を p − 1 で割った余り」へ落とす",
          text: "たとえば 2^{100} を素数 11 で割った余りは、2^{10} ≡ 1 (mod 11) より 2^{100} = (2^{10})^{10} ≡ 1 (mod 11) と暗算できる。"
        },
        {
          title: "法 p が「素数」かつ「a が p の倍数でない」ことを確認！",
          text: "法が合成数（例: mod 9）ではフェルマーの小定理はそのまま使えない（合成数にはオイラーの定理 a^{φ(m)} ≡ 1 を使う）。また a が p の倍数なら a^{p−1} ≡ 0 なので条件確認が必須。"
        }
      ]
    },

    "math-trig-triple-angle": {
      primaryTitle: "加法定理 3θ = 2θ + θ と 2 倍角の公式による導出",
      methods: [
        {
          title: "ド・モアブルの定理 (cos θ + i sin θ)³ の展開による一括導出（数C）",
          steps: [
            {
              text: "cos 3θ + i sin 3θ = (cos θ + i sin θ)³ を二項展開し、実部と虚部を分ける。",
              math: "(\\cos^3\\theta - 3\\cos\\theta\\sin^2\\theta) + i(3\\cos^2\\theta\\sin\\theta - \\sin^3\\theta)"
            },
            {
              text: "実部には sin²θ = 1 − cos²θ、虚部には cos²θ = 1 − sin²θ を代入すれば、sin 3θ と cos 3θ の両方が同時に出る。",
              math: "\\cos 3\\theta = 4\\cos^3\\theta - 3\\cos\\theta, \\quad \\sin 3\\theta = 3\\sin\\theta - 4\\sin^3\\theta"
            }
          ]
        }
      ],
      tips: [
        {
          title: "語呂と対称性「3sin − 4sin³」「4cos³ − 3cos」は θ = 0, π/2 で即検算",
          text: "θ = π/2 を代入して sin(3π/2) = −1 = 3(1) − 4(1) ✓、θ = 0 を代入して cos 0 = 1 = 4(1) − 3(1) ✓。符号を逆にするミスを 2 秒で防げる。"
        },
        {
          title: "sin 18° や cos 36° の導出・3 次方程式の三角関数解に頻出",
          text: "θ = 18° のとき 2θ + 3θ = 90° より sin 2θ = cos 3θ とすると sin θ の 2 次方程式に帰着し、sin 18° = (√5 − 1)/4 が導ける。"
        }
      ]
    },

    "math-trig-half-angle-tan": {
      primaryTitle: "2倍角の公式を tan(θ/2) = t の有理式に書き換える導出（ワイエルシュトラス置換）",
      methods: [
        {
          title: "単位円上の点 (−1, 0) を通る傾き t の直線との交点による幾何的導出",
          steps: [
            {
              text: "単位円 x² + y² = 1 と点 A(−1, 0) を通り傾き t の直線 y = t(x + 1) のもう 1 つの交点 P(cos θ, sin θ) を求める。"
            },
            {
              text: "円周角の定理より直線の傾き角は中心角 θ の半分 θ/2 なので t = tan(θ/2)。連立方程式を解くと x, y がそのまま t の有理式になる。",
              math: "\\cos\\theta = \\frac{1 - t^2}{1 + t^2}, \\quad \\sin\\theta = \\frac{2t}{1 + t^2}, \\quad \\tan\\theta = \\frac{2t}{1 - t^2}"
            }
          ]
        },
        {
          title: "三角関数の有理式積分への応用（dθ = 2 dt / (1 + t²)）",
          steps: [
            {
              text: "t = tan(θ/2) を微分すると dt = (1/2) sec²(θ/2) dθ = {(1 + t²)/2} dθ なので dθ = 2 dt / (1 + t²)。",
              math: "d\\theta = \\frac{2}{1 + t^2}\\,dt"
            },
            {
              text: "これにより ∫ 1/(2 + cos θ) dθ のような三角関数の分数積分が、必ず部分分数分解できる有理関数の積分に帰着する。"
            }
          ]
        }
      ],
      tips: [
        {
          title: "分母は sin も cos も「1 + t²」、分子はピタゴラスの 3 辺 (1−t², 2t, 1+t²)",
          text: "(1 − t²)² + (2t)² = (1 + t²)² の直角三角形をイメージすると、sin・cos・tan の 3 式すべてを符号ミスなく瞬時に再現できる。"
        },
        {
          title: "θ = π（+2nπ）では t = tan(θ/2) が定義されない点に注意",
          text: "積分区間に θ = π が含まれるときは区間を分けるか、別の対称性・置換を併用して発散を回避する。"
        }
      ]
    },

    "math-triangle-inradius-circumradius": {
      primaryTitle: "面積公式 S = rs = abc/(4R) と外心・内心の距離公式 OI² = R² − 2Rr",
      methods: [
        {
          title: "方べきの定理とトリリウムの定理（DB = DI = DC）によるオイラーの定理の証明",
          steps: [
            {
              text: "外接円と直線 AI のもう 1 つの交点を D とすると、∠DBI = ∠DIB より二等辺三角形になり DB = DI（さらに = DC）が成り立つ。"
            },
            {
              text: "D を通る外接円の直径 DE を引き、I から AB へ垂線 IF（IF = r）を下ろすと △AIF ∽ △EDB より AI·DB = 2Rr。DB = DI より AI·ID = 2Rr。",
              math: "AI \\cdot ID = 2Rr"
            },
            {
              text: "一方、点 I に関する外接円の方べきの定理より AI·ID = R² − OI² なので、オイラーの定理が得られる。",
              math: "R^2 - OI^2 = 2Rr \\implies OI^2 = R^2 - 2Rr"
            }
          ]
        },
        {
          title: "オイラーの不等式 R ≧ 2r の即時導出",
          steps: [
            {
              text: "距離の 2 乗 OI² ≧ 0 より R² − 2Rr ≧ 0、R > 0 で割って R ≧ 2r（等号は O = I、すなわち正三角形のとき）。",
              math: "R \\ge 2r"
            }
          ]
        }
      ],
      tips: [
        {
          title: "面積 S 経由で R と r を結ぶ定番ルートを押さえる",
          text: "r = S/s と R = abc/(4S) を掛けると Rr = abc/(4s) = abc/{2(a+b+c)}。面積を計算せずとも 3 辺から積 Rr が直接求まる。",
          math: "Rr = \\frac{abc}{2(a+b+c)}"
        },
        {
          title: "直角三角形だけは r = (a + b − c)/2 と R = c/2 が暗算レベル",
          text: "斜辺 c の直角三角形では外心は斜辺の中点なので R = c/2、内接円への接線長の和から r = (a + b − c)/2。これを知っておくと計算が劇的に速い。"
        }
      ]
    }
  });
}

"use strict";
{
  globalThis.FormulaGuides = globalThis.FormulaGuides || {};

  Object.assign(globalThis.FormulaGuides, {
    // ==================== 中学・物理基礎（力学・電気・波） ====================
    "physics-ohm": {
      primaryTitle: "オームの法則の基本式",
      methods: [
        {
          title: "自由電子のドリフト運動モデルからの導出",
          steps: [
            {
              text: "長さ l・断面積 S の導線に電圧 V をかけると、一様な電場 E = V/l により自由電子が静電気力 eE と比例抵抗力 kv を受けて一定の平均速度 v̄ に落ち着く。",
              math: "e\\frac{V}{l} = k\\bar{v} \\implies \\bar{v} = \\frac{e}{k l} V"
            },
            {
              text: "電子数密度を n とすると電流は I = e n S v̄ なので、V と I の比例関係および抵抗 R の式が得られる。",
              math: "I = e n S \\bar{v} = \\frac{e^2 n S}{k l} V \\implies V = \\left(\\frac{k}{e^2 n}\\cdot\\frac{l}{S}\\right) I = R I"
            }
          ]
        }
      ],
      tips: [
        {
          title: "単位・次元チェックと 3 変形",
          text: "1 Ω = 1 V/A。電圧・電流・抵抗のうち 2 つがわかれば残り 1 つが定まる。非オーム抵抗（電球・ダイオード）では R が一定にならず I-V 特性曲線との交点で解く。",
          math: "[\\Omega] = \\frac{[\\mathrm{V}]}{[\\mathrm{A}]}, \\qquad V = R I \\iff I = \\frac{V}{R} \\iff R = \\frac{V}{I}"
        },
        {
          title: "「同じ抵抗にかかる電圧」と「その抵抗を流れる電流」をペアにする",
          text: "回路全体の電源電圧を部分抵抗 R₁ の値でそのまま割るミスが最も多い。必ず同じ部品の両端電位差 ΔV と通過電流 I を対応させる。"
        }
      ]
    },

    "physics-buoyancy": {
      primaryTitle: "アルキメデスの原理による導出",
      methods: [
        {
          title: "水圧差（上面と下面の圧力差）からの厳密導出",
          steps: [
            {
              text: "断面積 S・高さ h の直方体が密度 ρ の流体中に沈み、上面が深さ d₁、下面が深さ d₂ = d₁ + h にあるとする。側面の水圧は左右で打ち消し合う。",
              math: "p_1 = p_0 + \\rho g d_1, \\qquad p_2 = p_0 + \\rho g (d_1 + h)"
            },
            {
              text: "下面を上向きに押す力から上面を下向きに押す力を引くと、深さ d₁ によらず押しのけた流体体積 V = Sh のみに依存する浮力が得られる。",
              math: "F = p_2 S - p_1 S = \\rho g h S = \\rho V g"
            }
          ]
        }
      ],
      tips: [
        {
          title: "ρ は「流体」の密度、V は「沈んでいる部分」の体積",
          text: "物体の密度や全体積を代入してしまうのが定番ミス。氷が水に浮いているときは ρ に水の密度、V に水面下の体積を入れる。",
          math: "[\\rho V g] = (\\mathrm{kg/m^3})(\\mathrm{m^3})(\\mathrm{m/s^2}) = \\mathrm{kg\\cdot m/s^2} = \\mathrm{N}"
        },
        {
          title: "浮力の反作用は流体を下に押す",
          text: "水槽をばね秤や台ばかりに載せて物体を糸で吊るして沈めると、台ばかりの読みは浮力 ρVg の分だけ増加する。"
        }
      ]
    },

    "physics-uniform-acceleration": {
      primaryTitle: "等加速度直線運動の 3 公式",
      methods: [
        {
          title: "v-t グラフの面積と微分積分による導出",
          steps: [
            {
              text: "加速度 a が一定のとき、傾き a・切片 v₀ の直線 v(t) = v₀ + at を時間 0 から t まで積分する（台形の面積に等しい）。",
              math: "x = \\int_0^t (v_0 + a\\tau)\\,d\\tau = v_0 t + \\frac{1}{2}a t^2 = \\frac{v_0 + v}{2} t"
            },
            {
              text: "第 1 式から t = (v - v₀)/a を消去すると時間 t を含まない第 3 式（エネルギー式と同形）が得られる。",
              math: "x = \\frac{v + v_0}{2}\\cdot\\frac{v - v_0}{a} \\implies v^2 - v_0^2 = 2 a x"
            }
          ]
        }
      ],
      tips: [
        {
          title: "最初に正の向きを 1 つ決め、v₀, a, x の符号を統一する",
          text: "鉛直投げ上げなら「上向き正」で a = -g、「下向き正」で v₀ < 0, a = +g と統一すれば、落下点が発射点より下でも x < 0 として 1 本の式で解ける。"
        },
        {
          title: "次元チェックと「欠けている文字」による公式選択",
          text: "問題文に登場しない物理量を見る：x が不要なら v = v₀ + at、v が不要なら x = v₀t + ½at²、t が不要なら v² - v₀² = 2ax を選ぶ。",
          math: "[v_0 t] = \\mathrm{m}, \\quad [\\tfrac{1}{2}a t^2] = (\\mathrm{m/s^2})\\mathrm{s^2} = \\mathrm{m}, \\quad [2ax] = \\mathrm{m^2/s^2} = [v^2]"
        }
      ]
    },

    "physics-newton-second-law": {
      primaryTitle: "運動方程式 ma = F の適用",
      methods: [
        {
          title: "運動量の時間変化率としての表現（一般形）",
          steps: [
            {
              text: "ニュートンの本来の定式化では、力は運動量 p = mv の時間微分に等しい。",
              math: "\\vec{F} = \\frac{d\\vec{p}}{dt} = \\frac{d(m\\vec{v})}{dt}"
            },
            {
              text: "質量 m が一定の物体では m を微分の外に出せて ma = F となる（ロケットのように質量が変わる系では元の d(mv)/dt 形を使う）。",
              math: "\\vec{F} = m\\frac{d\\vec{v}}{dt} = m\\vec{a}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "立式 4 ステップ：着目物体 → 接触力＋遠隔力 → 座標軸 → 分解",
          text: "①注目する物体を 1 つ選ぶ、②重力など遠隔力と触れている面・糸からの力だけを描く、③加速度方向を正の軸にとる、④左辺に ma、右辺にその軸方向の力の和を書く。"
        },
        {
          title: "2 物体を「系全体」で見る検算ワザ",
          text: "同じ加速度 a で動く連結 2 物体では、2 本の運動方程式を足すと張力 T や垂直抗力 N など内力が消え、(m₁ + m₂)a = F_外 ですぐ加速度を検算できる。",
          math: "[m a] = \\mathrm{kg\\cdot m/s^2} = \\mathrm{N}"
        }
      ]
    },

    "physics-friction-threshold": {
      primaryTitle: "静止摩擦力と最大摩擦力・動摩擦力",
      methods: [
        {
          title: "摩擦角による斜面すべり出し条件の導出",
          steps: [
            {
              text: "傾角 θ の粗い斜面上の物体が静止しているとき、斜面平行・垂直方向の力のつり合いから静止摩擦力 f と垂直抗力 N が定まる。",
              math: "f = m g \\sin\\theta, \\qquad N = m g \\cos\\theta"
            },
            {
              text: "すべり出さない条件 f ≤ μN に代入すると質量 m と重力加速度 g が消え、傾角と静止摩擦係数だけの関係 tan θ ≤ μ が得られる。",
              math: "m g \\sin\\theta \\le \\mu m g \\cos\\theta \\implies \\tan\\theta \\le \\mu"
            }
          ]
        }
      ],
      tips: [
        {
          title: "静止中は f = μN ではなく「つり合いで決まる f (≤ μN)」",
          text: "静止している物体にいきなり μN を代入するのが最頻出ミス。μN は「すべり出す直前」の上限値であり、静止中はつり合い式から f を求める。"
        },
        {
          title: "無次元数の確認と垂直抗力 N の注意点",
          text: "摩擦係数 μ, μ' は無次元（[f]/[N] = N/N = 1）。斜め引き上げや加速度運動では N ≠ mg となるため、必ず垂直方向のつり合いから N を求め直す。",
          math: "\\mu = \\frac{f_{\\max}}{N} \\;(\\text{無次元}), \\qquad \\mu' < \\mu"
        }
      ]
    },

    "physics-mechanical-energy": {
      primaryTitle: "力学的エネルギー保存則",
      methods: [
        {
          title: "運動方程式の空間積分（仕事とエネルギーの定理）からの導出",
          steps: [
            {
              text: "保存力 F(x) = -dU/dx のみがはたらく 1 次元運動で、運動方程式 m(dv/dt) = F(x) の両辺に速度 v = dx/dt を掛ける。",
              math: "m v\\frac{dv}{dt} = F(x)\\frac{dx}{dt} = -\\frac{dU}{dx}\\frac{dx}{dt}"
            },
            {
              text: "両辺を時刻 t₁ から t₂ まで積分（または時間微分形にまとめる）と、運動エネルギーと位置エネルギーの和が一定であることが導かれる。",
              math: "\\frac{d}{dt}\\left(\\frac{1}{2}m v^2 + U(x)\\right) = 0 \\implies \\frac{1}{2}m v^2 + U(x) = \\text{一定}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "非保存力が仕事をする場合は「後の E − 前の E ＝ 非保存力の仕事」",
          text: "動摩擦力や手で引く力がはたらくときは保存則を諦めるのではなく、Δ(K + U) = W_非保存 と一般化すれば同じ枠組みで解ける。",
          math: "\\left(K_2 + U_2\\right) - \\left(K_1 + U_1\\right) = W_{\\text{非保存}}"
        },
        {
          title: "位置エネルギーの基準点は計算が楽な 1 か所に固定する",
          text: "最下点を重力位置エネルギーの基準 h = 0、自然長をばねの基準 x = 0 にとると式が簡潔になる。すべての項の次元が [J] = kg·m²/s² であることを確認しよう。"
        }
      ]
    },

    "physics-hooke-spring-energy": {
      primaryTitle: "フックの法則と弾性エネルギー",
      methods: [
        {
          title: "F-x グラフの三角形面積による弾性エネルギーの導出",
          steps: [
            {
              text: "ばねを自然長 x = 0 から伸び x までゆっくり引き伸ばすのに必要な外力は F_外(x) = kx である。",
              math: "W_{\\text{外}} = \\int_0^x k\\xi\\,d\\xi = \\frac{1}{2}k x^2"
            },
            {
              text: "この面積は底辺 x・高さ kx の直角三角形の面積に等しく、蓄えられた弾性力による位置エネルギー U = ½kx² に一致する。"
            }
          ]
        }
      ],
      tips: [
        {
          title: "鉛直ばねでは「つり合いの位置」を原点にすると重力項が消える",
          text: "自然長から x₀ = mg/k 伸びたつり合い位置を新原点 X = x - x₀ にとると、重力と弾性力の合成位置エネルギーが ½kX² + 定数 になり水平ばねと完全に同形になる。",
          math: "\\frac{1}{2}k(x_0 + X)^2 - m g(x_0 + X) = \\frac{1}{2}k X^2 - \\frac{m^2 g^2}{2k}"
        },
        {
          title: "次元チェック",
          text: "ばね定数 k の単位は N/m なので、½kx² の単位は (N/m)·m² = N·m = J。"
        }
      ]
    },

    "physics-standing-string": {
      primaryTitle: "弦の固有振動数と波の速さ",
      methods: [
        {
          title: "次元解析による弦の波速 v = √(S/ρ) の検証",
          steps: [
            {
              text: "弦を伝わる横波の速さ v は張力 S [N = kg·m/s²] と線密度 ρ [kg/m] だけで決まるとし、v ∝ S^α ρ^β とおく。",
              math: "\\mathrm{m\\cdot s^{-1}} = (\\mathrm{kg\\cdot m\\cdot s^{-2}})^\\alpha (\\mathrm{kg\\cdot m^{-1}})^\\beta = \\mathrm{kg}^{\\alpha+\\beta}\\mathrm{m}^{\\alpha-\\beta}\\mathrm{s}^{-2\\alpha}"
            },
            {
              text: "指数を比較すると -2α = -1 より α = 1/2、α + β = 0 より β = -1/2 となり、v = √(S/ρ) の形が一意に定まる。",
              math: "v = \\sqrt{\\frac{S}{\\rho}}, \\qquad f_n = \\frac{v}{\\lambda_n} = \\frac{n}{2l}\\sqrt{\\frac{S}{\\rho}}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "n 倍振動は「腹の個数が n 個、長さ l に半波長が n 個」",
          text: "公式を丸暗記せず、両端が節の図を描いて l = n·(λ_n/2) から λ_n = 2l/n を毎回 3 秒で導くのが確実。"
        },
        {
          title: "線密度 ρ の単位は kg/m（体積密度 kg/m³ ではない）",
          text: "1 m あたりの質量が g/m で与えられたら 10⁻³ を掛けて kg/m に直す。張力 S もおもりの質量 m なら S = mg に直すのを忘れない。"
        }
      ]
    },

    "physics-air-column-resonance": {
      primaryTitle: "開管・閉管の共鳴条件",
      methods: [
        {
          title: "境界条件（開口端＝腹・閉口端＝節）からの統一導出",
          steps: [
            {
              text: "開管は両端が腹なので、腹–腹の間隔 λ/2 の整数倍が管長 l（開口端補正 Δl を含めれば l + 2Δl）に等しい。",
              math: "l = n\\frac{\\lambda_n}{2} \\implies f_n = n\\frac{V}{2l} \\quad (n = 1, 2, 3, \\dots)"
            },
            {
              text: "閉管は一端が節・他端が腹なので、節–腹の λ/4 の奇数倍が管長 l（補正込みで l + Δl）に等しく、奇数倍振動しか現れない。",
              math: "l = (2m - 1)\\frac{\\lambda_m}{4} \\implies f_m = (2m - 1)\\frac{V}{4l} \\quad (m = 1, 2, 3, \\dots)"
            }
          ]
        }
      ],
      tips: [
        {
          title: "開口端補正 Δl は「隣り合う共鳴長の差」で消去する",
          text: "気柱共鳴装置で水面を下げたときの隣り合う共鳴位置の差 l₂ - l₁ は正確に λ/2 になり、開口端補正 Δl が相殺される。",
          math: "l_2 - l_1 = \\frac{\\lambda}{2}, \\qquad \\Delta l = \\frac{\\lambda}{4} - l_1"
        },
        {
          title: "変位と圧力変化は腹と節が逆になる",
          text: "通常は「媒質の変位」で開端＝腹・閉端＝節と覚えるが、圧力変動（疎密）は逆に開端＝節（大気圧一定）・閉端＝腹になる点に注意。"
        }
      ]
    },

    // ==================== 高校物理：力学 ====================
    "physics-uniform-gravity-projectile": {
      primaryTitle: "斜方投射の運動と軌道",
      methods: [
        {
          title: "時間 t 消去による放物線軌道と水平到達距離の最大化",
          steps: [
            {
              text: "水平 x = (v₀ cos θ)t より t = x / (v₀ cos θ) を鉛直式 y = (v₀ sin θ)t - ½gt² へ代入すると、x の 2 次関数（放物線）が得られる。",
              math: "y = x\\tan\\theta - \\frac{g}{2 v_0^2 \\cos^2\\theta} x^2"
            },
            {
              text: "y = 0（x > 0）を解くと水平到達距離 R が 2 倍角公式でまとまり、θ = 45° で最大値 v₀²/g をとることが一目でわかる。",
              math: "R = \\frac{2 v_0^2 \\sin\\theta\\cos\\theta}{g} = \\frac{v_0^2 \\sin 2\\theta}{g}"
            }
          ]
        },
        {
          title: "重力方向の等加速度成分と初速度方向ベクトルの合成（モンキーハンティング法）",
          steps: [
            {
              text: "時刻 t の位置ベクトルは「無重力なら進む距離 v₀t」と「自由落下距離 ½gt²」のベクトル和で書ける。",
              math: "\\vec{r}(t) = \\vec{v}_0 t + \\frac{1}{2}\\vec{g} t^2"
            },
            {
              text: "照準線上の標的も同時に ½gt² だけ自由落下するため、発射方向が標的を向いていれば初速度の大きさによらず必ず衝突する。"
            }
          ]
        }
      ],
      tips: [
        {
          title: "最高点では「速さ 0」ではなく「鉛直速度 v_y = 0」",
          text: "最高点でも水平速度 v_x = v₀ cos θ は残る。最高点到達時刻 t₁ = (v₀ sin θ)/g、水平面への落下時刻はその 2 倍の 2t₁（対称性）。"
        },
        {
          title: "斜面上への投射は「斜面に平行・垂直」に座標軸を傾ける",
          text: "斜面傾角 φ なら、斜面垂直方向の加速度を -g cos φ として y' = 0 を解くと衝突時刻がすぐ出る。"
        }
      ]
    },

    "physics-torque-equilibrium": {
      primaryTitle: "剛体のつり合い（力と力のモーメント）",
      methods: [
        {
          title: "回転軸の選び方による未知力の消去法",
          steps: [
            {
              text: "静止している剛体では、空間の「どの点」を回転軸にとっても力のモーメントの和は 0 になる。",
              math: "\\sum F_x = 0, \\qquad \\sum F_y = 0, \\qquad \\sum M_O = 0"
            },
            {
              text: "未知の力（例：床からの垂直抗力と静止摩擦力の両方）が通る接点を回転軸 O に選べば、それらの腕の長さが 0 になり 1 本の式で目的の力が求まる。"
            }
          ]
        }
      ],
      tips: [
        {
          title: "腕の長さ l は「軸から力の作用線に下ろした垂線の長さ」",
          text: "力を分解する（l sin θ）代わりに作用線へ垂線を下ろしてもよい。反時計回りを正、時計回りを負と符号を明示して足し合わせる。",
          math: "M = F \\cdot (r\\sin\\theta) = (F\\sin\\theta) \\cdot r, \\qquad [M] = \\mathrm{N\\cdot m}"
        },
        {
          title: "3 力のつり合いは「作用線が 1 点で交わる」幾何検算が強力",
          text: "剛体に 3 つの平行でない力がはたらいてつり合うとき、3 本の作用線は必ず 1 点で交わる（交点まわりのモーメント 0 より即座に言える）。"
        }
      ]
    },

    "physics-elastic-collision": {
      primaryTitle: "1 次元弾性衝突の連立解法",
      methods: [
        {
          title: "重心系（重心速度 V_G）による暗算レベルの別解",
          steps: [
            {
              text: "2 物体の重心速度 V_G は衝突前後で一定である。重心から見た各物体の相対速度 u₁ = v₁ - V_G, u₂ = v₂ - V_G を考える。",
              math: "V_G = \\frac{m_1 v_1 + m_2 v_2}{m_1 + m_2}"
            },
            {
              text: "反発係数 e の衝突では重心系での速度が単純に -e 倍（弾性衝突 e = 1 では完全反転）になるため、静止系へ戻すだけで衝突後の速度が一発で求まる。",
              math: "v_1' = V_G - e(v_1 - V_G), \\qquad v_2' = V_G - e(v_2 - V_G)"
            }
          ]
        }
      ],
      tips: [
        {
          title: "連立は「運動量保存」＋「反発係数 e = 1」の 1 次式どうしで解く",
          text: "運動エネルギー保存式（2 次式）を直接連立すると計算が煩雑になる。1 次式どうしの連立で解いた後に極限チェックすると速くて正確。",
          math: "m_1 v_1 + m_2 v_2 = m_1 v_1' + m_2 v_2', \\qquad v_2' - v_1' = v_1 - v_2"
        },
        {
          title: "3 つの極限ケースで即検算",
          text: "① m₁ = m₂ なら速度が完全交換（v₁' = v₂, v₂' = v₁）、② m₂ ≫ m₁（静止壁）なら v₁' = -v₁、③ m₁ ≫ m₂ なら重い物体はほぼ減速せず軽い物体は 2v₁ で飛ぶ。"
        }
      ]
    },

    "physics-circular-motion": {
      primaryTitle: "等速円運動の加速度と運動方程式",
      methods: [
        {
          title: "位置ベクトルの 2 回微分による向心加速度の導出",
          steps: [
            {
              text: "半径 r・角速度 ω の等速円運動の位置ベクトルを成分表示する。",
              math: "\\vec{r}(t) = (r\\cos\\omega t,\\; r\\sin\\omega t)"
            },
            {
              text: "時刻 t で 1 回微分して速度、2 回微分して加速度を求めると、位置ベクトルとちょうど逆向き（中心向き）で大きさ rω² のベクトルになる。",
              math: "\\vec{v} = (-r\\omega\\sin\\omega t,\\; r\\omega\\cos\\omega t), \\qquad \\vec{a} = -\\omega^2\\vec{r} \\implies |\\vec{a}| = r\\omega^2 = \\frac{v^2}{r}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "鉛直面内の非等速円運動は「エネルギー保存」＋「中心方向運動方程式」",
          text: "速さ v が位置で変わっても、ある瞬間の中心向き加速度は常に v²/r である。最高点を通過する条件は張力 T ≥ 0（または垂直抗力 N ≥ 0）であり、v = 0 ではない（軽い棒の場合のみ v ≥ 0）。",
          math: "m\\frac{v^2}{r} = T + m g \\cos\\theta"
        },
        {
          title: "次元と単位（rad は無次元）",
          text: "角速度 ω の単位は rad/s（実質 s⁻¹）なので、[rω²] = m·s⁻²、[v²/r] = (m²/s²)/m = m·s⁻²。"
        }
      ]
    },

    "physics-shm-kinematics": {
      primaryTitle: "単振動の変位・速度・加速度と周期",
      methods: [
        {
          title: "等速円運動の正射影からの導出",
          steps: [
            {
              text: "半径 A・角速度 ω の等速円運動の x 座標を射影すると x(t) = A sin(ωt + φ) となる。",
              math: "v = \\frac{dx}{dt} = A\\omega\\cos(\\omega t + \\varphi), \\qquad a = \\frac{dv}{dt} = -A\\omega^2\\sin(\\omega t + \\varphi) = -\\omega^2 x"
            },
            {
              text: "復元力 F = -Kx と運動方程式 ma = -Kx を比較することで角振動数 ω = √(K/m) と周期 T = 2π√(m/K) が直ちに決まる。",
              math: "\\omega = \\sqrt{\\frac{K}{m}}, \\qquad T = \\frac{2\\pi}{\\omega} = 2\\pi\\sqrt{\\frac{m}{K}}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "単振動の 3 ステップ：中心(F = 0) → ω(a = -ω²X) → 振幅 A",
          text: "①合力が 0 になるつり合い位置（振動中心）を探す、②任意の位置で運動方程式を書いて a = -ω²(x - x₀) の形にし ω と T を読む、③初条件またはエネルギー保存から振幅 A を決める。"
        },
        {
          title: "周期 T は振幅 A や重力 g によらない（等時性）",
          text: "ばねの単振動では鉛直吊るしでも斜面でも一定外力が加わっても「振動中心がずれるだけ」で周期 T = 2π√(m/k) は変わらない。"
        }
      ]
    },

    "physics-gravitation": {
      primaryTitle: "万有引力の法則と位置エネルギー",
      methods: [
        {
          title: "地表の重力加速度 g との対応（GM = gR² の書き換え）",
          steps: [
            {
              text: "地球の半径を R、質量を M とすると、地表（r = R）で質量 m の物体にはたらく万有引力と重力 mg が等しい（自転の遠心力を無視）。",
              math: "G\\frac{M m}{R^2} = m g \\implies G M = g R^2"
            },
            {
              text: "これにより、未知の G や地球質量 M を与えられていない問題でも、GM を gR² に置換して軌道速度や周期を求められる。"
            }
          ]
        }
      ],
      tips: [
        {
          title: "万有引力位置エネルギーの「マイナス符号」と無限遠基準",
          text: "無限遠を U(∞) = 0 とするため、有限距離 r では必ず U(r) = -GMm/r < 0 になる。物体が遠ざかる（r が増える）と U は負の値が 0 に近づくので「増加」する。",
          math: "U(r) = -\\frac{G M m}{r} < 0, \\qquad [G] = \\frac{\\mathrm{N\\cdot m^2}}{\\mathrm{kg^2}} = \\mathrm{m^3\\cdot kg^{-1}\\cdot s^{-2}}"
        },
        {
          title: "円軌道では全エネルギー E = -K = U/2",
          text: "万有引力による等速円運動では K = +GMm/(2r)、U = -GMm/r より E = K + U = -GMm/(2r)。軌道半径 r が大きいほど速さ v は遅く、全エネルギー E は大きい。"
        }
      ]
    },

    "physics-escape-speed": {
      primaryTitle: "第二宇宙速度（脱出速度）の導出",
      methods: [
        {
          title: "第一宇宙速度 v₁ との比による導出と記憶法",
          steps: [
            {
              text: "地表すれすれの円軌道速度（第一宇宙速度 v₁）は向心力と万有引力の等式から v₁ = √(GM/R) = √(gR)。",
              math: "m\\frac{v_1^2}{R} = \\frac{G M m}{R^2} \\implies v_1 = \\sqrt{\\frac{G M}{R}} = \\sqrt{g R} \\approx 7.9\\,\\mathrm{km/s}"
            },
            {
              text: "無限遠で速さ 0 に達する脱出条件 ½mv₂² - GMm/R = 0 より、第二宇宙速度 v₂ はちょうど第一宇宙速度の √2 倍になる。",
              math: "v_2 = \\sqrt{\\frac{2 G M}{R}} = \\sqrt{2 g R} = \\sqrt{2}\\,v_1 \\approx 11.2\\,\\mathrm{km/s}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "脱出速度は発射する物体の質量 m にも発射角度にもよらない",
          text: "エネルギー保存則で質量 m が両辺から約分され、運動エネルギーはスカラー量なので（地面に衝突しない限り）発射方向によらず最小脱出速度は同じ √(2gR) である。"
        },
        {
          title: "次元チェック",
          text: "[√(gR)] = √((m/s²)·m) = m/s。E < 0 なら束縛（楕円・円軌道）、E = 0 なら放物線脱出、E > 0 なら双曲線脱出に対応する。"
        }
      ]
    },

    // ==================== 高校物理：熱力学 ====================
    "physics-ideal-gas": {
      primaryTitle: "理想気体の状態方程式 PV = nRT",
      methods: [
        {
          title: "ボイル・シャルルの法則とアボガドロの法則の統合",
          steps: [
            {
              text: "物質量 n 一定の気体では PV/T = 一定（ボイル・シャルルの法則）。同温・同圧で体積 V は物質量 n に比例する（アボガドロの法則）。",
              math: "\\frac{P V}{n T} = R \\;(\\text{気体定数 } 8.31\\,\\mathrm{J/(mol\\cdot K)})"
            },
            {
              text: "分子総数 N = n N_A とボルツマン定数 k_B = R / N_A を使えば、分子 1 個あたりの形 PV = N k_B T にも書き換えられる。",
              math: "P V = n R T = N k_B T"
            }
          ]
        }
      ],
      tips: [
        {
          title: "気体の移動・混合は「物質量保存 n = n₁ + n₂」に直す",
          text: "コックを開いて 2 容器を接続する問題では、P₁V₁/(RT₁) + P₂V₂/(RT₂) = P'(V₁+V₂)/(RT') のように n = PV/(RT) で足し合わせるのが王道。"
        },
        {
          title: "SI 単位系チェック（体積 m³・圧力 Pa・絶対温度 K）",
          text: "[PV] = Pa·m³ = (N/m²)·m³ = N·m = J、[nRT] = mol·(J/(mol·K))·K = J。L や atm を使う化学計算と混同せず、物理では SI 単位へ統一しよう。"
        }
      ]
    },

    "physics-kinetic-pressure": {
      primaryTitle: "気体分子運動論による圧力と並進運動エネルギー",
      methods: [
        {
          title: "等方性 ⟨v_x²⟩ = ⟨v_y²⟩ = ⟨v_z²⟩ = v̄²/3 を用いた球形容器でも成り立つ導出",
          steps: [
            {
              text: "1 辺 L の立方体で x 軸に垂直な壁に 1 分子が衝突すると力積 2m|v_x| を与え、往復時間 2L/|v_x| ごとに衝突するので平均力 f_x = m v_x² / L。",
              math: "F_x = \\sum_{i=1}^N \\frac{m v_{ix}^2}{L} = \\frac{N m \\overline{v_x^2}}{L}"
            },
            {
              text: "運動方向の等方性 v̄_x² = v̄²/3 と体積 V = L³ より、圧力 P = F_x / L² が導かれ、PV = nRT と比較して平均並進運動エネルギーが温度のみで決まることが示される。",
              math: "P = \\frac{N m \\overline{v^2}}{3 V} \\implies \\frac{1}{2}m\\overline{v^2} = \\frac{3}{2} k_B T"
            }
          ]
        }
      ],
      tips: [
        {
          title: "「1 回の衝突の力積 2mv_x」と「単位時間あたりの衝突回数 v_x/(2L)」の掛け算",
          text: "係数 2 が約分されて mv_x²/L になる構造と、3 次元の等方性から係数 1/3 が出る流れを押さえると、球形容器や斜め衝突の入試誘導にも迷わない。"
        },
        {
          title: "同じ温度なら軽い分子ほど二乗平均速度が大きい",
          text: "v_rms = √(3RT/M) より、同じ T で水素は酸素より質量が 1/16 なので平均速度は 4 倍になる（モル質量 M は kg/mol で代入する！）。"
        }
      ]
    },

    "physics-polyatomic-internal-energy": {
      primaryTitle: "エネルギー等分配則による多原子分子の内部エネルギー",
      methods: [
        {
          title: "自由度 f による単原子・二原子・非直線多原子の統一整理",
          steps: [
            {
              text: "古典統計力学のエネルギー等分配則では、2 次形式で書ける運動自由度 1 つあたり ½k_B T（1 mol あたり ½RT）のエネルギーが分配される。",
              math: "U = \\frac{f}{2} n R T, \\qquad C_V = \\frac{f}{2} R, \\qquad C_P = C_V + R = \\frac{f + 2}{2} R"
            },
            {
              text: "常温では並進 3 自由度に加え、二原子分子は回転 2 自由度（計 f = 5、C_V = 5R/2）、非直線多原子分子は回転 3 自由度（計 f = 6、C_V = 3R）が寄与する。",
              math: "\\gamma = \\frac{C_P}{C_V} = 1 + \\frac{2}{f} \\quad \\left(f=3:\\frac{5}{3},\\; f=5:\\frac{7}{5},\\; f=6:\\frac{4}{3}\\right)"
            }
          ]
        }
      ],
      tips: [
        {
          title: "問題文の「単原子分子」か「二原子分子」かの読み落としに注意",
          text: "単原子なら U = (3/2)nRT, C_V = (3/2)R, C_P = (5/2)R だが、常温の二原子分子（O₂, N₂, 空気）では U = (5/2)nRT, C_V = (5/2)R, C_P = (7/2)R になる。"
        },
        {
          title: "マイヤーの関係 C_P - C_V = R は分子の種類によらず常に成立",
          text: "理想気体なら単原子でも多原子でも定圧モル比熱と定積モル比熱の差は気体定数 R に等しい（定圧膨張時の外部への仕事 PΔV = nRΔT に由来）。"
        }
      ]
    },

    "physics-first-law": {
      primaryTitle: "熱力学第一法則 ΔU = Q - W（Q = ΔU + W）",
      methods: [
        {
          title: "4 つの基本状態変化への系統的当てはめ",
          steps: [
            {
              text: "「気体が吸収した熱 Q」「内部エネルギー増加 ΔU」「気体が外部にした仕事 W_out」を基本形 Q = ΔU + W_out で揃える。",
              math: "Q = \\Delta U + W_{\\text{out}} = n C_V \\Delta T + \\int P\\,dV"
            },
            {
              text: "定積なら W_out = 0 より Q = ΔU、等温なら ΔU = 0 より Q = W_out、断熱なら Q = 0 より ΔU = -W_out、定圧なら Q = n(C_V + R)ΔT = nC_PΔT とすべて 1 式から即座に出る。"
            }
          ]
        }
      ],
      tips: [
        {
          title: "仕事の符号規約（された仕事 vs した仕事）を最初に確認",
          text: "教科書・問題文によって ΔU = Q + W（W＝気体が外部からされた仕事）と Q = ΔU + W'（W'＝気体が外部にした仕事）の 2 流儀がある。体積が増えたら気体は外部に正の仕事をする（エネルギーが減る方向）と物理的意味で毎回確認しよう。"
        },
        {
          title: "状態量（ΔU）は経路によらず、経路量（Q, W）は経路に依存する",
          text: "始点 A と終点 B が同じならどんな経路を通っても ΔU は等しいが、W（グラフ下面積）が異なるので Q = ΔU + W も経路ごとに変わる。"
        }
      ]
    },

    "physics-adiabatic-poisson": {
      primaryTitle: "断熱変化のポアソンの法則 PV^γ = 一定",
      methods: [
        {
          title: "第一法則の微小変化形からの微分方程式導出",
          steps: [
            {
              text: "準静的断熱変化では dQ = 0 なので、nC_V dT + P dV = 0。状態方程式の微分 P dV + V dP = nR dT から dT を消去する。",
              math: "C_V\\frac{P\\,dV + V\\,dP}{R} + P\\,dV = 0 \\implies C_V V\\,dP + (C_V + R)P\\,dV = 0"
            },
            {
              text: "C_V + R = C_P と γ = C_P/C_V を用い、γ を一定として積分するとポアソンの法則が得られる。",
              math: "\\frac{dP}{P} + \\gamma\\frac{dV}{V} = 0 \\implies \\ln P + \\gamma\\ln V = \\text{一定} \\implies P V^\\gamma = \\text{一定}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "T–V 形と T–P 形の変換を自在に",
          text: "PV = nRT を掛け合わせるだけで TV^(γ-1) = 一定、P^(1-γ) T^γ = 一定 へ即変換できる。断熱膨張では V 増加に伴い必ず温度 T が下がる。",
          math: "P V^\\gamma = \\text{一定} \\iff T V^{\\gamma - 1} = \\text{一定}"
        },
        {
          title: "P-V グラフの傾きは断熱曲線が等温曲線の γ 倍急",
          text: "等温線の傾きは -P/V、断熱線の傾きは -γP/V（γ > 1）なので、交点では必ず断熱線の方が急勾配になる。"
        }
      ]
    },

    "physics-pv-cycle-work": {
      primaryTitle: "熱サイクルの正味の仕事と P-V 面積",
      methods: [
        {
          title: "1 サイクル全体のエネルギー収支による検算",
          steps: [
            {
              text: "1 サイクルで元の状態に戻るため、状態量である内部エネルギーの 1 周変化は必ず ΔU_cycle = 0 である。",
              math: "\\Delta U_{\\text{cycle}} = 0 \\implies W_{\\text{net}} = Q_{\\text{net}} = Q_{\\text{in}} - Q_{\\text{out}}"
            },
            {
              text: "よって各過程の吸収熱・放出熱を個別に計算して得た Q_in - Q_out が、P-V 図の閉ループ面積 W_net と一致するかを検算に使える。"
            }
          ]
        }
      ],
      tips: [
        {
          title: "時計回りループは熱機関（W_net > 0）、反時計回りは冷凍機（W_net < 0）",
          text: "P-V グラフ（縦軸 P・横軸 V）上で膨張が高圧側・圧縮が低圧側になる時計回りなら正味の仕事が正となる。"
        },
        {
          title: "熱効率の分母は「Q_net」ではなく「吸熱過程だけの総和 Q_in」",
          text: "放熱過程の負の熱を分母に足してしまうミスが非常に多い。各過程ごとに Q > 0 か Q < 0 かを判定し、Q > 0 の項だけを分母 Q_in に集める。"
        }
      ]
    },

    "physics-carnot-efficiency": {
      primaryTitle: "カルノーサイクルの最大熱効率",
      methods: [
        {
          title: "2 つの等温変化と 2 つの断熱変化からの厳密導出",
          steps: [
            {
              text: "高温 T_H の等温膨張（V₁ → V₂）の吸熱は Q_H = nRT_H ln(V₂/V₁)、低温 T_L の等温圧縮（V₃ → V₄）の放熱は Q_L = nRT_L ln(V₃/V₄)。",
              math: "Q_H = n R T_H \\ln\\frac{V_2}{V_1}, \\qquad Q_L = n R T_L \\ln\\frac{V_3}{V_4}"
            },
            {
              text: "2 本の断熱過程に TV^(γ-1) = 一定を適用すると T_H V₂^(γ-1) = T_L V₃^(γ-1) および T_H V₁^(γ-1) = T_L V₄^(γ-1) より V₂/V₁ = V₃/V₄ が成り立ち、対数項が完全に約分される。",
              math: "e_{\\text{Carnot}} = 1 - \\frac{Q_L}{Q_H} = 1 - \\frac{T_L}{T_H}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "必ず絶対温度 T [K] で計算する（℃ の比は誤り）",
          text: "たとえば 227 ℃（500 K）と 27 ℃（300 K）なら e = 1 - 300/500 = 0.40（40%）。セルシウス温度のまま 1 - 27/227 とすると大誤算になる。"
        },
        {
          title: "すべての可逆熱機関の効率上限",
          text: "作業物質が単原子気体でも多原子気体でも、2 熱源 T_H, T_L の間で動くあらゆる熱機関の効率は 1 - T_L/T_H を超えられない。"
        }
      ]
    },

    // ==================== 高校物理：波動・光 ====================
    "physics-sound-doppler": {
      primaryTitle: "音のドップラー効果の一般式",
      methods: [
        {
          title: "1 秒間の波の個数と波長圧縮からの 2 段階導出",
          steps: [
            {
              text: "音源 S が観測者 O へ速さ v_s で動くとき、1 秒間に出た f₀ 個の波が長さ V - v_s に押し込められるため、前方の波長が λ' = (V - v_s)/f₀ に縮む。",
              math: "\\lambda' = \\frac{V - v_s}{f_0}"
            },
            {
              text: "観測者 O が音源から遠ざかる向き（音の進行方向）へ速さ v_o で動くと、観測者に対する音の相対速さが V - v_o になるため、1 秒間に受け取る波数 f は次の通りとなる。",
              math: "f = \\frac{V - v_o}{\\lambda'} = \\frac{V - v_o}{V - v_s} f_0"
            }
          ]
        }
      ],
      tips: [
        {
          title: "符号の絶対ルール：「音源 → 観測者」の向きを正にとる",
          text: "音が進む向き（S → O）を正と定義すれば、公式 f = ((V - v_o)/(V - v_s)) f₀ の分子・分母が両方マイナス形で統一され、符号ミスが激減する。風速 w があるときは音速 V を V + w（追い風正）に置き換えるだけ。"
        },
        {
          title: "反射板（壁）が動くときは「観測者→音源」の 2 ステップ",
          text: "反射板が受け取る振動数 f₁ をまず求め、次に反射板を振動数 f₁ の移動音源とみなして観測者の聞く f₂ を求める。斜め方向なら「S と O を結ぶ直線方向の速度成分」を使う。"
        }
      ]
    },

    "physics-refraction": {
      primaryTitle: "屈折の法則（スネルの法則）",
      methods: [
        {
          title: "フェルマーの原理（光路長最小の原理）からの導出",
          steps: [
            {
              text: "点 A(0, y₁)（媒質 1、光速 v₁）から境界面上の点 (x, 0) を経て点 B(L, -y₂)（媒質 2、光速 v₂）へ至る所要時間 t(x) を最小化する。",
              math: "t(x) = \\frac{\\sqrt{x^2 + y_1^2}}{v_1} + \\frac{\\sqrt{(L - x)^2 + y_2^2}}{v_2}"
            },
            {
              text: "dt/dx = 0 を解くと sin θ₁ / v₁ = sin θ₂ / v₂ が得られ、n = c/v を掛けると対称形 n₁ sin θ₁ = n₂ sin θ₂ になる。",
              math: "\\frac{\\sin\\theta_1}{v_1} = \\frac{\\sin\\theta_2}{v_2} \\iff n_1\\sin\\theta_1 = n_2\\sin\\theta_2"
            }
          ]
        }
      ],
      tips: [
        {
          title: "対称形 n₁ sin θ₁ = n₂ sin θ₂ で覚えると上下逆転ミスがゼロ",
          text: "比の形 sin θ₁ / sin θ₂ = n₂ / n₁ は添字を取り違えやすい。同じ媒質の屈折率と正弦を同じ辺に並べる対称形が最強。波の振動数 f は媒質が変わっても不変なので v と λ だけが 1/n 倍になる。",
          math: "n_1\\sin\\theta_1 = n_2\\sin\\theta_2, \\qquad v = \\frac{c}{n}, \\quad \\lambda = \\frac{\\lambda_0}{n}, \\quad f = \\text{一定}"
        },
        {
          title: "全反射は「n₁ > n₂（密から疎）」のときのみ起きる",
          text: "臨界角 θ_c は n₁ sin θ_c = n₂ sin 90° より sin θ_c = n₂/n₁。空気からガラスでは全反射しない。"
        }
      ]
    },

    "physics-thin-lens": {
      primaryTitle: "薄肉レンズの写像公式と倍率",
      methods: [
        {
          title: "相似三角形（光軸上の 2 組）からの幾何導出",
          steps: [
            {
              text: "高さ h の物体を焦点距離 f の凸レンズの前方距離 a（> f）に置くと、レンズ中心を通る光線の相似より像の高さ h' に対して h'/h = b/a。",
              math: "\\frac{h'}{h} = \\frac{b}{a}"
            },
            {
              text: "光軸に平行に入射し後方焦点 F' を通る光線の相似より h'/h = (b - f)/f。両式を等置して両辺を b で割ると写像公式が得られる。",
              math: "\\frac{b}{a} = \\frac{b - f}{f} = \\frac{b}{f} - 1 \\implies \\frac{1}{a} + \\frac{1}{b} = \\frac{1}{f}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "符号規約を 1 パターンに統一（凸 f > 0・凹 f < 0、実像 b > 0・虚像 b < 0）",
          text: "この規約を守れば凸レンズの実像・虚像も凹レンズの虚像もすべて 1 本の式 1/a + 1/b = 1/f と倍率 m = |b/a| で統一計算できる。組合せレンズでは第 1 レンズの像が第 2 レンズの物体になる（後方なら仮想物体 a < 0）。"
        },
        {
          title: "次元と極限チェック",
          text: "全項の次元は [L⁻¹]（ジオプター m⁻¹）。a → ∞ のとき b = f（平行光が焦点に集まる）、a = 2f のとき b = 2f（等倍倒立実像）、a = f のとき b → ∞（像ができない）。"
        }
      ]
    },

    "physics-double-slit": {
      primaryTitle: "ヤングの複スリット干渉実験",
      methods: [
        {
          title: "二乗根の一次近似（二項展開）による経路差の導出",
          steps: [
            {
              text: "スリット間隔 d、スクリーン距離 L（L ≫ d, |x|）のとき、2 スリットからスクリーン位置 x までの距離の差を近似展開する。",
              math: "L_1 = \\sqrt{L^2 + \\left(x - \\frac{d}{2}\\right)^2} \\approx L + \\frac{(x - d/2)^2}{2L}"
            },
            {
              text: "同様に L₂ ≈ L + (x + d/2)²/(2L) をとって差を引くと、経路差 ΔL = d x / L が厳密に得られる。",
              math: "|L_2 - L_1| \\approx \\frac{(x + d/2)^2 - (x - d/2)^2}{2L} = \\frac{d x}{L}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "明線間隔 Δx = Lλ/d のパラメータ依存性を感覚で検算",
          text: "スリット間隔 d が狭いほど、波長 λ が長い（赤色＞青色）ほど、スクリーン距離 L が遠いほど干渉縞は広がる。",
          math: "\\Delta x = \\frac{L\\lambda}{d}, \\qquad [\\Delta x] = \\frac{\\mathrm{m\\cdot m}}{\\mathrm{m}} = \\mathrm{m}"
        },
        {
          title: "薄膜挿入や媒質浸漬では「光学距離 nL」で経路差を計算",
          text: "屈折率 n の媒質で全体を満たすと波長が λ/n になり Δx が 1/n 倍になる。片方のスリットに厚さ t のガラス板を置くと光学距離が (n - 1)t 増え、その側へ縞が平行移動する。"
        }
      ]
    },

    "physics-thin-film-normal": {
      primaryTitle: "薄膜の干渉（光学距離と反射位相変化）",
      methods: [
        {
          title: "斜め入射を含む一般の薄膜経路差 2nd cos r の導出",
          steps: [
            {
              text: "屈折率 n・厚さ d の薄膜へ屈折角 r で入った光が裏面で反射して出てくるまでの光学経路差を幾何学的に整理すると、余弦項がまとまり 2nd cos r となる。",
              math: "\\Delta_{\\text{opt}} = \\frac{2 n d}{\\cos r} - 2 d\\tan r \\cdot n\\sin r = 2 n d \\frac{1 - \\sin^2 r}{\\cos r} = 2 n d \\cos r"
            },
            {
              text: "垂直入射では r = 0 より cos r = 1 となり、2nd に帰着する。"
            }
          ]
        }
      ],
      tips: [
        {
          title: "最重要：反射時の位相のずれ（固定端反射＝π ずれ）の回数を数える",
          text: "屈折率が「小 → 大」の境界での反射は位相が π ずれる（半波長分のずれ）。「大 → 小」の反射は位相がずれない。2 本の反射光の位相ずれ回数の差が奇数回（シャボン玉・水上の油膜）なら 2nd = (m + ½)λ が強め合い、偶数回（反射防止膜 n_空 < n_膜 < n_ガラス）なら 2nd = mλ が強め合いになる。",
          math: "\\text{ずれ差 1 回：} 2nd\\cos r = \\left(m + \\frac{1}{2}\\right)\\lambda\\;(\\text{明}), \\qquad \\text{ずれ差 0/2 回：} 2nd\\cos r = m\\lambda\\;(\\text{明})"
        },
        {
          title: "光学距離 2nd を使うときは必ず「真空中の波長 λ」を使う",
          text: "薄膜中の波長 λ/n を使うなら幾何距離 2d と比較する（2d = m(λ/n) ⇔ 2nd = mλ）。n を二重に掛けないよう注意。"
        }
      ]
    },

    // ==================== 高校物理：電磁気 ====================
    "physics-coulomb": {
      primaryTitle: "クーロンの法則と電場の定義",
      methods: [
        {
          title: "ガウスの法則（球対称電気力線）からの逆二乗則の導出",
          steps: [
            {
              text: "点電荷 Q を中心とする半径 r の球面（表面積 4πr²）を貫く電気力線の総数は Q/ε₀ 本である。",
              math: "E \\cdot 4\\pi r^2 = \\frac{Q}{\\varepsilon_0} \\implies E = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{r^2} = k\\frac{Q}{r^2}"
            },
            {
              text: "この電場中に試験電荷 q を置くと静電気力 F = qE がはたらき、クーロンの法則が得られる。",
              math: "F = q E = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q q}{r^2}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "大きさは絶対値 |q₁q₂| で計算し、向き（斥力・引力）は図で決める",
          text: "同符号なら斥力、異符号なら引力。3 電荷の合成力などでは符号を公式にそのまま入れると向きを誤りやすいので、大きさ k|q₁q₂|/r² と矢印の向きを分離して処理する。"
        },
        {
          title: "電場 E・力 F はベクトル、電位 V・位置エネルギー U はスカラー",
          text: "複数の点電荷がつくる電位は正負の符号を含めてそのまま足し算（V = Σ kq_i/r_i）できるため、ベクトル分解が必要な電場より計算が圧倒的に楽になる場面が多い。"
        }
      ]
    },

    "physics-capacitor": {
      primaryTitle: "平行板コンデンサーの電気容量 C = εS/d",
      methods: [
        {
          title: "ガウスの法則による極板間電場からの導出",
          steps: [
            {
              text: "面積 S の極板に +Q, -Q を帯電させると、+Q の面から両側へ半分ずつ電気力線が出て -Q へ向かうため、極板間には一様な電場 E = Q/(εS) が生じる（極板外は打ち消し合って 0）。",
              math: "E = \\frac{Q}{2\\varepsilon S} + \\frac{Q}{2\\varepsilon S} = \\frac{Q}{\\varepsilon S}"
            },
            {
              text: "極板間隔 d の電位差 V = Ed を Q = CV と比べると、電気容量 C = εS/d が得られる。",
              math: "V = E d = \\frac{Q d}{\\varepsilon S} \\implies C = \\frac{Q}{V} = \\varepsilon\\frac{S}{d}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "操作問題では「スイッチ開（Q 一定）」か「スイッチ閉（V 一定）」かを真っ先に確認",
          text: "極板間隔 d や誘電体を変えたとき、孤立極板なら Q 一定（E も真空のまま d 変化では不変！）、電池接続中なら V 一定（E = V/d が変化）と状況が真逆になる。"
        },
        {
          title: "複数コンデンサーの回路は「孤立部分の電荷保存」＋「閉回路の電位差」",
          text: "複雑に見える回路も、電池から切り離された島（孤立導体部分）の電荷総和保存と、各閉ループの電位和 0 を連立すれば必ず解ける。"
        }
      ]
    },

    "physics-capacitor-stored-energy": {
      primaryTitle: "コンデンサーの静電エネルギー U = ½QV",
      methods: [
        {
          title: "微小電荷 dq の移動仕事の積分と、充電時の 1/2 損失の意味",
          steps: [
            {
              text: "極板に電荷 q が蓄えられているとき電位差は v = q/C。微小電荷 dq を運ぶ仕事は dW = v dq = (q/C)dq なので 0 から Q まで積分する。",
              math: "U = \\int_0^Q \\frac{q}{C}\\,dq = \\frac{Q^2}{2C} = \\frac{1}{2}Q V = \\frac{1}{2}C V^2"
            },
            {
              text: "一方、起電力 V の電池が電荷 Q を送り出す仕事は W_電池 = QV なので、ちょうど半分の ½QV が回路抵抗でのジュール熱として失われる（抵抗値 R によらない！）。",
              math: "W_{\\text{電池}} = Q V = U + Q_{\\text{熱}} \\implies Q_{\\text{熱}} = \\frac{1}{2} Q V"
            }
          ]
        }
      ],
      tips: [
        {
          title: "不変量に合わせて 3 形を使い分ける",
          text: "V 一定（電池接続中）なら U = ½CV²、Q 一定（孤立状態）なら U = Q²/(2C) を使うと、C の変化に対する増減が一瞬で判定できる。"
        },
        {
          title: "極板間引力 F = QE/2 = Q²/(2εS) の導出（仮想仕事）",
          text: "Q 一定で間隔を Δd 広げたときのエネルギー増加 ΔU = (Q²/(2εS))Δd = FΔd より、極板間引力には係数 1/2 が付く（自分自身の電場からは力を受けないため）。"
        }
      ]
    },

    "physics-kirchhoff-laws": {
      primaryTitle: "キルヒホッフの第一法則・第二法則",
      methods: [
        {
          title: "電位法（節点電位法）による未知数削減テクニック",
          steps: [
            {
              text: "回路の基準点（通常は電源の負極やアース）を電位 0 V と定め、分岐点の未知電位を φ₁, φ₂ とおく。",
              math: "I_{ab} = \\frac{\\varphi_a - \\varphi_b}{R_{ab}}"
            },
            {
              text: "各分岐点で流出入電流の和 = 0（第一法則）を立てると、枝電流を大量に置かずに少ない未知数で一気に回路を解ける。"
            }
          ]
        }
      ],
      tips: [
        {
          title: "第二法則の符号チェック：「電位が上がるか下がるか」で 1 周たどる",
          text: "電池を負極→正極へ横切れば +E、抵抗を仮定電流と同じ向きに横切れば -IR、逆向きなら +IR と「電位の高低」で追って 1 周の和を 0 にする。解いて I < 0 が出たら仮定と逆向きなだけで計算は正しい。",
          math: "\\sum I_{\\text{in}} = \\sum I_{\\text{out}}, \\qquad \\sum (\\text{起電力}) = \\sum R I"
        },
        {
          title: "物理的背景：電荷保存則とエネルギー保存則",
          text: "第一法則は分岐点に電荷が溜まらないこと（電荷保存）、第二法則は静電場の保存力性により 1 周すると電位が元に戻ること（エネルギー保存）の表現である。"
        }
      ]
    },

    "physics-lorentz-force": {
      primaryTitle: "ローレンツ力 F = q(E + v × B)",
      methods: [
        {
          title: "導線の電流が磁場から受ける力 F = IBl との対応導出",
          steps: [
            {
              text: "長さ l・断面積 S の導線中を数密度 n の電荷 q が速さ v で動くと、電流は I = qnSv、導線内の荷電粒子総数は N = nSl である。",
              math: "F_{\\text{導線}} = I B l \\sin\\theta = (q n S v) B l \\sin\\theta = (n S l)(q v B \\sin\\theta)"
            },
            {
              text: "粒子総数 N = nSl で割ると 1 粒子あたりの磁気ローレンツ力 f = qvB sin θ が得られる。",
              math: "f = q v B \\sin\\theta"
            }
          ]
        }
      ],
      tips: [
        {
          title: "負電荷（電子など q < 0）はフレミング左手の電流向きを「逆向き」にとる",
          text: "電子が右へ動けば電流は左向き。向きの符号ミスが最頻出なので、電荷の符号を最初に丸で囲む癖をつけよう。"
        },
        {
          title: "磁気ローレンツ力は常に速度に垂直なため「仕事をしない」",
          text: "F_B ⊥ v より仕事率 F_B·v = 0。磁場だけでは荷電粒子の速さ（運動エネルギー）は変わらず、一様磁場中では等速円運動（半径 r = mv/(|q|B)、周期 T = 2πm/(|q|B) は速さによらない！）を行う。",
          math: "[q v B] = \\mathrm{C\\cdot (m/s)\\cdot (N/(A\\cdot m))} = \\mathrm{N}"
        }
      ]
    },

    "physics-faraday": {
      primaryTitle: "ファラデーの電磁誘導の法則 V = -N dΦ/dt",
      methods: [
        {
          title: "磁束 Φ = BS cos θ の 3 つの変化要因の分解",
          steps: [
            {
              text: "磁束 Φ = B S cos θ を積の微分で展開すると、電磁誘導が起きる 3 つの仕組み（磁場変化・面積変化・コイル回転）が 1 式に現れる。",
              math: "V = -N\\frac{d(B S \\cos\\theta)}{dt} = -N\\left(\\frac{dB}{dt}S\\cos\\theta + B\\frac{dS}{dt}\\cos\\theta - B S\\sin\\theta\\frac{d\\theta}{dt}\\right)"
            },
            {
              text: "第 3 項（一定角速度 ω で回転）は交流発電機の起電力 V = NBSω sin ωt を直接与える。"
            }
          ]
        }
      ],
      tips: [
        {
          title: "大きさは |N ΔΦ/Δt|、向きはレンツの法則で別々に判定する",
          text: "符号の解釈で混乱するより、まず大きさ V = N|ΔΦ/Δt| を求め、次に「増えた磁束を打ち消す（減った磁束を補う）磁場をつくる向き」を右ねじの法則で決め、コイルを電池に置き換えるのが最速。"
        },
        {
          title: "通過電気量 ΔQ = N|ΔΦ|/R は「動かす速さによらない」",
          text: "I = V/R = -(N/R)(dΦ/dt) を時間積分すると ΔQ = N|ΔΦ|/R。ゆっくり動かしても速く動かしても、回路を流れる総電荷量は磁束変化の総量だけで決まる。",
          math: "\\Delta Q = \\int I\\,dt = \\frac{N |\\Delta \\Phi|}{R}"
        }
      ]
    },

    "physics-motional-emf": {
      primaryTitle: "導体棒の誘導起電力 V = vBl",
      methods: [
        {
          title: "導体棒内の自由電子にはたらくローレンツ力からの導出",
          steps: [
            {
              text: "磁束密度 B に垂直に速さ v で動く導体棒内の自由電子（電荷 -e）には、棒に沿う向きにローレンツ力 f_B = evB がはたらき、一端に電子が集まる。",
              math: "f_B = e v B"
            },
            {
              text: "両端の電荷偏りによる一様な電場 E = V/l の静電気力 f_E = eE がローレンツ力とつり合ったとき電荷移動が止まり、起電力 V = vBl が確立する。",
              math: "e\\frac{V}{l} = e v B \\implies V = v B l"
            }
          ]
        }
      ],
      tips: [
        {
          title: "「電池とみなしたときの正極」は仮想正電荷のローレンツ力向き",
          text: "導体棒が電流を流すと棒自身にも磁場から電磁力 F = IBl が運動を妨げる向きにはたらく。外力の仕事率 F_外 v = (IBl)v = (vBl)I = VI = RI² となり、エネルギー保存則で必ず検算できる。"
        },
        {
          title: "終端速度は「電磁力と重力（または外力）のつり合い」で決まる",
          text: "斜めレールを滑り落ちる導体棒では、v の増加とともに I = vBl/R と電磁力が増し、mg sin θ = B²l²v_終/R となった瞬間に等速運動へ落ち着く。",
          math: "[v B l] = (\\mathrm{m/s})\\cdot\\mathrm{T}\\cdot\\mathrm{m} = \\mathrm{Wb/s} = \\mathrm{V}"
        }
      ]
    },

    "physics-series-rlc-impedance": {
      primaryTitle: "RLC 直列交流回路のインピーダンスと共振",
      methods: [
        {
          title: "ベクトル図（フェーザ図）による位相と振幅の幾何導出",
          steps: [
            {
              text: "直列回路では共通の電流 I を水平軸（位相 0）にとる。抵抗電圧 V_R = RI は右向き、コイル電圧 V_L = ωLI は上向き（+π/2）、コンデンサー電圧 V_C = I/(ωC) は下向き（-π/2）になる。",
              math: "V_R = R I, \\qquad V_L = \\omega L I, \\qquad V_C = \\frac{1}{\\omega C} I"
            },
            {
              text: "上下の V_L と V_C は正反対なので差し引き (ωL - 1/(ωC))I となり、水平成分 V_R と三平方の定理で合成するとインピーダンス Z と位相差 φ が得られる。",
              math: "Z = \\sqrt{R^2 + \\left(\\omega L - \\frac{1}{\\omega C}\\right)^2}, \\qquad \\tan\\varphi = \\frac{\\omega L - 1/(\\omega C)}{R}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "共振条件 ωL = 1/(ωC) では Z が最小（Z = R）になり電流最大",
          text: "共振角周波数 ω₀ = 1/√(LC)、共振周波数 f₀ = 1/(2π√(LC)) のとき V_L と V_C が完全に打ち消し合い、電源電圧がそのまま抵抗にかかり消費電力も最大になる。",
          math: "f_0 = \\frac{1}{2\\pi\\sqrt{LC}}, \\qquad [\\omega L] = [(\\omega C)^{-1}] = \\Omega"
        },
        {
          title: "直列は「電流共通で電圧をベクトル合成」、並列は「電圧共通で電流をベクトル合成」",
          text: "RLC 並列回路で同じ公式を誤用しないこと。並列では I_L が遅れ、I_C が進みなのでアドミタンス 1/Z = √((1/R)² + (ωC - 1/(ωL))²) になる。"
        }
      ]
    },

    // ==================== 高校物理：原子 ====================
    "physics-photoelectric": {
      primaryTitle: "アインシュタインの光電効果の式",
      methods: [
        {
          title: "光電管の I-V 特性曲線と阻止電圧 V₀ の読み取り",
          steps: [
            {
              text: "陽極に負の電圧 -V をかけると、飛び出した光電子は静電気力で減速され、運動エネルギーの最大値 K_max が eV₀ と等しくなった阻止電圧 V₀ で光電流がちょうど 0 になる。",
              math: "e V_0 = K_{\\max} = h\\nu - W = \\frac{h c}{\\lambda} - W"
            },
            {
              text: "縦軸 V₀・横軸 ν のグラフを描くと傾き h/e の直線になり、ミリカンはこの測定からプランク定数 h を精密に検証した。"
            }
          ]
        }
      ],
      tips: [
        {
          title: "単位変換（eV と J）とよく使う定数積 hc",
          text: "1 eV = 1.60 × 10⁻¹⁹ J。エネルギーを eV、波長を nm で扱うときは hc ≈ 1240 eV·nm を知っておくと桁ズレの検算に非常に役立つ。",
          math: "h\\nu = \\frac{h c}{\\lambda} \\approx \\frac{1240\\,\\mathrm{eV\\cdot nm}}{\\lambda\\,[\\mathrm{nm}]}"
        },
        {
          title: "振動数 ν と光の強さ（明るさ）の役割を混同しない",
          text: "ν を上げると阻止電圧 V₀（最大運動エネルギー）が大きくなる。ν を固定して光を強くすると飽和光電流（単位時間の電子数）が増えるだけで V₀ は変わらない。"
        }
      ]
    },

    "physics-compton-shift": {
      primaryTitle: "コンプトン散乱の波長変化 Δλ",
      methods: [
        {
          title: "相対論的エネルギー・運動量保存からの導出の要点",
          steps: [
            {
              text: "入射光子（波長 λ）が静止電子（質量 m）と衝突し、散乱角 θ で波長 λ' の光子と運動量 p の反跳電子になるとする。運動量保存のベクトル式から p² を消去する。",
              math: "p^2 = \\left(\\frac{h}{\\lambda}\\right)^2 + \\left(\\frac{h}{\\lambda'}\\right)^2 - 2\\frac{h^2}{\\lambda\\lambda'}\\cos\\theta"
            },
            {
              text: "相対論的エネルギー保存 hc/λ + mc² = hc/λ' + √(p²c² + m²c⁴) の両辺を移項・二乗して p² を比較すると、m²c⁴ と (h/λ)² 等がすべて消えコンプトンシフト式が残る。",
              math: "\\lambda' - \\lambda = \\frac{h}{m c}(1 - \\cos\\theta)"
            }
          ]
        }
      ],
      tips: [
        {
          title: "波長変化 Δλ は「入射波長 λ によらず散乱角 θ だけで決まる」",
          text: "コンプトン波長 λ_C = h/(mc) ≈ 2.43 × 10⁻¹² m。θ = 0° で Δλ = 0、θ = 90° で λ_C、θ = 180°（後方散乱）で最大 2λ_C。電子がエネルギーを持ち去るので必ず λ' ≥ λ になる。",
          math: "\\left[\\frac{h}{m c}\\right] = \\frac{\\mathrm{J\\cdot s}}{\\mathrm{kg\\cdot (m/s)}} = \\mathrm{m}"
        },
        {
          title: "なぜ可視光ではなく X 線で観測されるのか",
          text: "λ_C ≈ 2.4 pm は X 線の波長（数 10 pm）に対して数%以上の大きな相対変化になるが、可視光（500 nm）に対しては 10⁻⁵ 程度しかなく観測しにくいため。"
        }
      ]
    },

    "physics-bohr-hydrogen": {
      primaryTitle: "ボーアの水素原子模型（軌道半径とエネルギー準位）",
      methods: [
        {
          title: "ド・ブロイ物質波の定常波条件からの量子条件導出",
          steps: [
            {
              text: "円軌道周長 2πr に電子のド・ブロイ波長 λ = h/(mv) が整数 n 個ぴったり収まる定常波条件を立てると、ボーアの量子条件 2πr·mv = nh が自然に導かれる。",
              math: "2\\pi r = n\\lambda = n\\frac{h}{m v} \\iff m v r = n\\frac{h}{2\\pi}"
            },
            {
              text: "円運動の運動方程式 mv²/r = ke²/r² と連立して v を消去すると軌道半径 r_n ∝ n² が得られ、全エネルギー E_n = ½mv² - ke²/r = -ke²/(2r_n) ∝ -1/n² が導かれる。",
              math: "r_n = \\frac{h^2}{4\\pi^2 k m e^2} n^2 = a_0 n^2, \\qquad E_n = -\\frac{2\\pi^2 k^2 m e^4}{h^2}\\cdot\\frac{1}{n^2} \\approx -\\frac{13.6\\,\\mathrm{eV}}{n^2}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "比例関係（r_n ∝ n²、v_n ∝ 1/n、E_n ∝ -1/n²）と代表値 -13.6 eV を押さえる",
          text: "n = 1: -13.6 eV、n = 2: -3.40 eV、n = 3: -1.51 eV、n = ∞: 0 eV（電離）。遷移の振動数条件 hν = E_上 - E_下 は常に正の差をとる。"
        },
        {
          title: "スペクトル系列の対応（ライマン＝紫外・バルマー＝可視・パッシェン＝赤外）",
          text: "n' = 1 へ落ちるライマン系列はエネルギー差が大きく紫外線、n' = 2 へ落ちるバルマー系列が可視光領域（Hα は n = 3 → 2）になる。"
        }
      ]
    },

    "physics-mass-defect-binding": {
      primaryTitle: "質量欠損と結合エネルギー E = Δm c²",
      methods: [
        {
          title: "原子質量（電子質量込み）を使った実務計算のコツ",
          steps: [
            {
              text: "データ表には「原子核の質量」ではなく「中性原子の質量 M_atom（電子 Z 個込み）」が与えられることが多い。陽子質量 m_p の代わりに水素原子質量 m_H (= m_p + m_e) を使うと、電子 Z 個の質量が正確に相殺される。",
              math: "\\Delta m = Z m_{\\mathrm{H}} + (A - Z) m_n - M_{\\text{atom}}"
            },
            {
              text: "統一原子質量単位 1 u ≈ 1.6605 × 10⁻²⁷ kg に対して 1 u·c² ≈ 931.5 MeV を使うと計算が大幅に短縮できる。",
              math: "E_B = \\Delta m\\,c^2 \\approx \\Delta m\\,[\\mathrm{u}] \\times 931.5\\,\\mathrm{MeV}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "「バラバラの核子の質量和 ＞ 結合した原子核の質量」の不等号を忘れない",
          text: "原子核が結合するときエネルギーを外部へ放出するため、結合後の方が質量が軽くなる（Δm > 0）。核反応の放出エネルギー Q は「反応前の質量和 − 反応後の質量和」に c² を掛ける。",
          math: "Q = (\\sum m_{\\text{前}} - \\sum m_{\\text{後}})c^2 = \\sum E_{B,\\text{後}} - \\sum E_{B,\\text{前}}"
        },
        {
          title: "次元チェック",
          text: "[Δm c²] = kg·(m/s)² = J。1 MeV = 10⁶ eV ≈ 1.60 × 10⁻¹³ J。"
        }
      ]
    },

    // ==================== 追加 5 公式（計 40 公式カバー） ====================
    "physics-simple-pendulum": {
      primaryTitle: "単振り子の周期 T = 2π√(l/g)",
      methods: [
        {
          title: "微小角近似 sin θ ≈ θ とエネルギー保存からの導出",
          steps: [
            {
              text: "振れ角 θ が小さいとき、円弧に沿う変位 s = lθ に対して接線方向の復元力は F = -mg sin θ ≈ -mgθ = -(mg/l)s となる。",
              math: "m\\frac{d^2 s}{dt^2} = -\\frac{m g}{l} s \\implies \\omega = \\sqrt{\\frac{g}{l}}"
            },
            {
              text: "周期 T = 2π/ω より、おもりの質量 m にも微小振幅にもよらない等時性の式が得られる。",
              math: "T = 2\\pi\\sqrt{\\frac{l}{g}}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "加速度運動するエレベーターや電車内では「見かけの重力加速度 g'」に置き換える",
          text: "上向きに加速度 a で上昇中なら g' = g + a、水平加速度 a なら g' = √(g² + a²) をそのまま g の位置に代入すれば一発で周期が出る。",
          math: "T' = 2\\pi\\sqrt{\\frac{l}{g'}}"
        },
        {
          title: "次元チェック",
          text: "[√(l/g)] = √(m / (m/s²)) = √(s²) = s。長さを 4 倍にすると周期は 2 倍になる。"
        }
      ]
    },

    "physics-de-broglie-wavelength": {
      primaryTitle: "ド・ブロイ波長（物質波）λ = h/p",
      methods: [
        {
          title: "光子の運動量 p = h/λ の物質粒子への拡張",
          steps: [
            {
              text: "光量子では E = hν と E = pc より運動量と波長が p = h/λ で結ばれる。ド・ブロイは電子など質量 m の粒子にも同じ関係が成り立つと提案した。",
              math: "\\lambda = \\frac{h}{p} = \\frac{h}{m v}"
            },
            {
              text: "電位差 V で静止から加速された電子では ½mv² = eV なので p = √(2meV) を代入し、加速電圧 V から直接波長を計算できる。",
              math: "\\lambda = \\frac{h}{\\sqrt{2 m e V}}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "日常物体で波動性が見えない理由をオーダー見積もりで確認",
          text: "質量 0.1 kg・速さ 10 m/s のボールでは λ ≈ 6.6 × 10⁻³⁴ m と原子核より遥かに小さく回折しないが、100 V で加速した電子では λ ≈ 0.12 nm と結晶の原子間隔に一致して明瞭な回折環を生じる。"
        }
      ]
    },

    "physics-half-life": {
      primaryTitle: "放射性崩壊の法則と半減期",
      methods: [
        {
          title: "崩壊定数 λ による指数関数表現と微分方程式",
          steps: [
            {
              text: "単位時間あたりの崩壊数がそのときの原子核数 N に比例する（dN/dt = -λN）と解は指数減衰 N(t) = N₀ e^(-λt) となる。",
              math: "N(t) = N_0 e^{-\\lambda t} = N_0 \\left(\\frac{1}{2}\\right)^{t/T}"
            },
            {
              text: "t = T で N = N₀/2 となる条件から、半減期 T と崩壊定数 λ の換算式 T = (ln 2)/λ ≈ 0.693/λ が得られる。",
              math: "e^{-\\lambda T} = \\frac{1}{2} \\implies T = \\frac{\\ln 2}{\\lambda}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "放射能 A = |dN/dt| = λN も同じ半減期 T で半分になる",
          text: "残存個数 N だけでなく 1 秒あたりの崩壊数（ベクレル）も (1/2)^(t/T) で減衰する。一方、「崩壊した個数」を問われたときは N₀ - N(t) を計算する点に注意。"
        }
      ]
    },

    "physics-reflection": {
      primaryTitle: "光の反射の法則と平面鏡の像",
      methods: [
        {
          title: "鏡面対称による作図と最短経路（フェルマーの原理）",
          steps: [
            {
              text: "物体 P の鏡面に対する対称点 P'（虚像の位置）をとり、P' と観測者の目 E を直線で結ぶと、鏡面との交点 M が反射点になる。",
              math: "\\angle i = \\angle r \\iff \\overline{PM} + \\overline{ME} = \\overline{P'M} + \\overline{ME} \\text{ が最小}"
            },
            {
              text: "三角形の合同より入射角と反射角が等しく、光路長 PM + ME が最小になることも同時に示される。"
            }
          ]
        }
      ],
      tips: [
        {
          title: "全身を映す鏡の最小高さは「身長のちょうど半分」",
          text: "鏡からの距離によらず、頭頂と足元の虚像を結ぶ相似三角形の比 1:2 より、身長 H の人の全身を映す最小の鏡の高さは H/2 である。"
        }
      ]
    },

    "physics-middle-convex-lens-rays": {
      primaryTitle: "凸レンズの 3 本の基本光線と実像・虚像",
      methods: [
        {
          title: "2 本の作図だけで像の位置を決め、3 本目で検算する",
          steps: [
            {
              text: "①光軸に平行に入って後方焦点を通る光線、②レンズ中心を直進する光線、③前方焦点を通って光軸に平行に出る光線のうち 2 本の交点が像の先端になる。",
              math: "a > 2f:\\text{縮小倒立実像}, \\quad a = 2f:\\text{等倍}, \\quad f < a < 2f:\\text{拡大倒立実像}, \\quad a < f:\\text{拡大正立虚像}"
            },
            {
              text: "a < f（焦点より内側）では 2 光線がレンズの後方で広がるため、逆向きに点線で延長した交点に拡大正立虚像ができる（虫眼鏡の原理）。"
            }
          ]
        }
      ],
      tips: [
        {
          title: "レンズの上半分を黒い紙で隠しても「像は欠けずに全体が暗くなるだけ」",
          text: "物体の 1 点から出た光はレンズ全面を通って像の 1 点に集まる。下半分を通る光だけで全部分の像が結ばれるため、像の形や大きさは変わらず明るさだけが半分になる。"
        }
      ]
    }
  });
}

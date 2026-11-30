"use strict";
{
  globalThis.FormulaGuides = globalThis.FormulaGuides || {};

  Object.assign(globalThis.FormulaGuides, {
    "chemistry-density": {
      primaryTitle: "定義式 d = m / V からの直接計算",
      methods: [
        {
          title: "単位をそろえた比例計算（1 cm³ あたりの質量）",
          steps: [
            {
              text: "密度 d [g/cm³] を「体積 1 cm³ あたり d g」という換算比とみなし、既知の体積 V に掛けて質量を求める。",
              math: "m = d\\,[\\mathrm{g/cm^3}] \\times V\\,[\\mathrm{cm^3}]"
            },
            {
              text: "質量から体積を求めるときは逆数 1/d [cm³/g] を掛けると、掛け算か割り算かの迷いを防げる。",
              math: "V = m\\,[\\mathrm{g}] \\times \\frac{1}{d}\\,[\\mathrm{cm^3/g}]"
            }
          ]
        }
      ],
      tips: [
        {
          title: "1 mL = 1 cm³ と 1 L = 1000 cm³ の換算ミス防止",
          text: "溶液や気体の問題では体積が L・mL・cm³ で混在する。密度が g/cm³ のときは、まず L を ×1000 して cm³（= mL）に統一してから掛ける。"
        },
        {
          title: "混合物・合金の平均密度は体積基準で考える",
          text: "2 物質を混ぜた密度は単純な相加平均ではなく、合計質量 ÷ 合計体積で求める。質量比が与えられたら各体積を m₁/d₁, m₂/d₂ と表して合計する。",
          math: "d_{\\text{平均}} = \\frac{m_1 + m_2}{\\frac{m_1}{d_1} + \\frac{m_2}{d_2}}"
        }
      ]
    },

    "chemistry-solubility": {
      primaryTitle: "飽和水溶液の質量比による基本計算",
      methods: [
        {
          title: "溶媒 100 g 基準に引き戻す方法",
          steps: [
            {
              text: "与えられた飽和水溶液 W [g] の中の溶質 x [g] と溶媒 (W − x) [g] を分け、溶媒を 100 g に換算する。",
              math: "\\frac{x}{W - x} = \\frac{S}{100}"
            },
            {
              text: "冷却による析出量 y [g] は、冷却後の残存溶液 (W − y) [g] も飽和であることから、分母を (100 + S₂) として直接比例式を立てられる。",
              math: "\\frac{x - y}{W - y} = \\frac{S_2}{100 + S_2}"
            }
          ]
        },
        {
          title: "水和物が析出する場合の無水塩収支",
          steps: [
            {
              text: "CuSO₄·5H₂O のように水和物が析出するときは、結晶水も溶液から奪われる点に注意する。水和物 y [g] 中の無水塩質量は y·(M_無水 / M_水和) である。",
              math: "\\frac{x - y\\frac{M_{\\text{無水}}}{M_{\\text{水和}}}}{W - y} = \\frac{S_2}{100 + S_2}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "分母は「100」か「100 + S」かを必ず確認",
          text: "溶質 / 溶媒 なら S / 100、溶質 / 飽和溶液 なら S / (100 + S)。問題文が「水 100 g に溶かした」のか「飽和水溶液 100 g を冷やした」のかを読み違えないことが最重要。"
        },
        {
          title: "質量パーセント濃度との即座の変換",
          text: "飽和溶液の質量パーセント濃度は w = 100 S / (100 + S) [%] であり、S = 100 w / (100 − w) と互いに変換できる。",
          math: "w = \\frac{100 S}{100 + S}\\%, \\qquad S = \\frac{100 w}{100 - w}"
        }
      ]
    },

    "chemistry-avogadro": {
      primaryTitle: "アボガドロ定数 N_A による粒子数と物質量の変換",
      methods: [
        {
          title: "mol を中心ハブにした 3 方向変換（質量・体積・粒子数）",
          steps: [
            {
              text: "粒子数 N や質量 m から物質量 n に換算してから目的の量へ移る。気体の体積 V は、0 ℃・1 atmで理想気体として扱うとき、22.4 L/mol で割って n を近似できる。",
              math: "n = \\frac{N}{N_A} = \\frac{m}{M},\\qquad n \\approx \\frac{V}{22.4\\,\\mathrm{L/mol}}"
            },
            {
              text: "分子中の「原子の総数」や「イオンの総数」を問われたら、分子 1 個あたりの構成個数 k を最後に掛ける。",
              math: "N_{\\text{原子}} = k \\cdot n \\cdot N_A"
            }
          ]
        }
      ],
      tips: [
        {
          title: "「分子数」と「原子数」の読み違いに注意",
          text: "例えば CH₄ 1 mol に含まれる分子数は N_A 個だが、H 原子数は 4 N_A 個、全原子数は 5 N_A 個となる。単位の後ろの主語に下線を引く癖をつける。"
        },
        {
          title: "指数計算の桁ズレ防止",
          text: "N_A = 6.0 × 10²³ /mol のように仮数部と 10 の累乗を分離して計算し、最後に 1.0 ≤ a < 10 の科学表記へ整える。"
        }
      ]
    },

    "chemistry-molarity": {
      primaryTitle: "モル濃度の定義 c = n / V",
      methods: [
        {
          title: "ミリモル（mmol）と mL をそのまま使う速算法",
          steps: [
            {
              text: "mol/L は mmol/mL と数値が完全に等しいため、体積が mL のままでも n [mmol] = c [mol/L] × V [mL] として計算できる。",
              math: "n\\,[\\mathrm{mmol}] = c\\,[\\mathrm{mol/L}] \\times V\\,[\\mathrm{mL}]"
            },
            {
              text: "最後に 1 mmol = 10⁻³ mol で戻せば、途中の 1000 で割る手間と桁ミスを減らせる。",
              math: "n\\,[\\mathrm{mol}] = c V\\,[\\mathrm{mL}] \\times 10^{-3}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "分母は「溶媒の体積」ではなく「溶液全体の体積」",
          text: "水 1.0 L に溶質を溶かすと体積が変化するため、メスフラスコで標線まで水を加えて「溶液を 1.0 L」にするのが正しい調製法。"
        },
        {
          title: "電解質のイオン濃度には価数を掛ける",
          text: "0.10 mol/L の Na₂SO₄ 水溶液では [Na⁺] = 0.20 mol/L、[SO₄²⁻] = 0.10 mol/L。完全電離する強電解質は化学式の添字に注意。"
        }
      ]
    },

    "chemistry-mass-percent-to-molarity": {
      primaryTitle: "溶液 1 L を仮定した濃度変換",
      methods: [
        {
          title: "公式 c = 10 d w / M の次元解析による導出",
          steps: [
            {
              text: "溶液 1 L（= 1000 cm³）の質量は 1000 d [g]、そのうち溶質質量は 1000 d × (w / 100) = 10 d w [g] である。",
              math: "m_{\\text{溶質}} = 1000\\,d \\times \\frac{w}{100} = 10\\,d\\,w\\,[\\mathrm{g}]"
            },
            {
              text: "これをモル質量 M [g/mol] で割ると 1 L あたりの物質量（すなわちモル濃度 c）になる。",
              math: "c = \\frac{10\\,d\\,w}{M}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "公式を丸暗記せず「1 L = 1000 d [g]」から 5 秒で再現",
          text: "10 か 1000 か迷ったときは「1 L とる → 1000 d g → w/100 掛ける → M で割る」をその場で書けば絶対に間違えない。"
        },
        {
          title: "質量モル濃度 m との変換では溶媒質量 [kg] を引く",
          text: "溶液 1 L 中の溶媒質量は (1000 d − 10 d w) [g] = d(1 − w/100) [kg]。溶液質量と溶媒質量を混同しないこと。",
          math: "m = \\frac{10\\,d\\,w / M}{d(1 - w/100)} = \\frac{1000\\,w}{M(100 - w)}"
        }
      ]
    },

    "chemistry-stoichiometry": {
      primaryTitle: "化学反応式の係数比 = 物質量変化の比",
      methods: [
        {
          title: "反応前・変化量・反応後（ICE 表）の整理法",
          steps: [
            {
              text: "反応式の下に「反応前」「変化量」「反応後」の 3 行を書き、変化量の行に係数比どおり −ax, −bx, +cx, +dx を並べる。",
              math: "\\Delta n_A : \\Delta n_B : \\Delta n_C = (-a) : (-b) : (+c)"
            },
            {
              text: "質量や体積が与えられていても表の中はすべて mol（理想気体どうしを同温・同圧で比べる場合は体積でも可）に統一する。",
              math: "\\frac{|\\Delta n_A|}{a} = \\frac{|\\Delta n_B|}{b} = \\frac{|\\Delta n_C|}{c}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "係数の比は「質量比」ではない",
          text: "係数比と一致するのは「物質量比」「分子数比」、および同温・同圧での理想気体どうしの「体積比」のみ。質量は必ずモル質量 M を経由して変換する。"
        },
        {
          title: "連続反応は途中物質を消去して 1 式にまとめる",
          text: "オストワルト法や接触法のような多段階反応では、中間生成物の係数をそろえて足し合わせると全体の mol 比が一目でわかる。"
        }
      ]
    },

    "chemistry-limiting-reactant": {
      primaryTitle: "係数で割った値による限定反応物の判定",
      methods: [
        {
          title: "反応進行度 ξ = min(n_A/a, n_B/b) を導入する方法",
          steps: [
            {
              text: "各反応物の初期物質量を反応式の係数で割り、その最小値を最大反応進行度 ξ_max とおく。",
              math: "\\xi_{\\max} = \\min\\left(\\frac{n_{A,0}}{a},\\ \\frac{n_{B,0}}{b}\\right)"
            },
            {
              text: "反応後のすべての成分の物質量は、初期値に ±(係数 × ξ_max) を足すだけで一括算出できる。",
              math: "n_A = n_{A,0} - a\\xi_{\\max},\\quad n_B = n_{B,0} - b\\xi_{\\max},\\quad n_C = c\\xi_{\\max}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "「質量が小さい方」が不足するとは限らない",
          text: "モル質量や反応式の係数が異なるため、必ず mol に直したうえで「mol ÷ 係数」の大小で比較する。"
        },
        {
          title: "反応後の気体全圧・全体積では余剰反応物を忘れずに足す",
          text: "限定反応物が 0 になっても、過剰側の反応物が容器内に残る。反応後の全物質量は「生成物 + 余った反応物」の合計になる。"
        }
      ]
    },

    "chemistry-reaction-yield": {
      primaryTitle: "実収量 ÷ 理論収量 × 100% の直接計算",
      methods: [
        {
          title: "多段階合成の通算収率（積の法則）",
          steps: [
            {
              text: "第 1 段階の収率が r₁、第 2 段階が r₂ のとき、全体の通算収率はそれぞれの小数表示の積になる。",
              math: "r_{\\text{通算}} = r_1 \\times r_2 \\times \\cdots \\times 100\\%"
            },
            {
              text: "目標とする最終生成物の実収量から必要な原料量を逆算するときは、理論必要量を収率（小数）で割る。",
              math: "n_{\\text{原料}} = \\frac{n_{\\text{目標実収量}}}{r_{\\text{通算}}}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "収率は 100% を超えない（検算チェック）",
          text: "もし計算で 100% を超えたら、限定反応物の取り違えか、実収量と理論収量の分母分子の逆転を疑う。"
        },
        {
          title: "原料の「純度」と反応の「収率」を区別する",
          text: "純度 p の原料を収率 r で反応させると、最終的な実収量は理論値に p × r を掛けた値になる。"
        }
      ]
    },

    "chemistry-ph": {
      primaryTitle: "pH = −log₁₀[H⁺] による対数計算",
      methods: [
        {
          title: "塩基性水溶液は pOH を経由して pH = 14 − pOH で求める",
          steps: [
            {
              text: "水酸化物イオンの活量を用いて pOH を定義する。25 ℃の希薄水溶液では pH + pOH ≈ 14.00。",
              math: "\\mathrm{pOH}=-\\log_{10}a(\\mathrm{OH^-})\\approx-\\log_{10}\\!\\left(\\frac{[\\mathrm{OH^-}]}{1\\,\\mathrm{mol/L}}\\right)"
            },
            {
              text: "[OH⁻] から直接 pOH を求め、14 から引くと逆数計算のミスが激減する。",
              math: "\\mathrm{pH} = 14 - \\mathrm{pOH}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "[H⁺] = a × 10⁻ⁿ は pH = n − log₁₀ a と暗算する",
          text: "例えば [H⁺] = 2.0 × 10⁻⁵ mol/L なら pH = 5 − log₁₀ 2 = 5 − 0.30 = 4.70。符号をプラスにしてしまうミスを防ぐ。",
          math: "[\\mathrm{H^+}] = a\\times 10^{-n} \\implies \\mathrm{pH} = n - \\log_{10} a"
        },
        {
          title: "極希薄な強酸（10⁻⁷ mol/L 以下）では水の電離を無視できない",
          text: "10⁻⁸ mol/L の塩酸の pH は 8 ではなく約 6.98（酸性）。酸をいくら水で薄めても 25 ℃ で pH が 7 を超えることはない。"
        }
      ]
    },

    "chemistry-neutralization-equivalence": {
      primaryTitle: "価数 × モル濃度 × 体積の等式 a c_a V_a = b c_b V_b",
      methods: [
        {
          title: "複数成分・逆滴定への一般化（総 H⁺ = 総 OH⁻）",
          steps: [
            {
              text: "酸が複数種類ある場合や逆滴定では、すべての酸が出す H⁺ の合計とすべての塩基が出す OH⁻ の合計を等置する。",
              math: "\\sum a_i c_{a,i} V_{a,i} = \\sum b_j c_{b,j} V_{b,j}"
            },
            {
              text: "固体や気体の酸・塩基が混ざるときは、その項だけ (価数 × 物質量 n) として同じ式に組み込む。",
              math: "a\\,n_{\\text{酸}} + a'c_a'V_a' = b\\,n_{\\text{塩基}} + b'c_b'V_b'"
            }
          ]
        }
      ],
      tips: [
        {
          title: "体積の単位は両辺でそろっていれば mL のままでよい",
          text: "a c_a V_a = b c_b V_b は両辺に体積が 1 次で入るので、両辺とも mL なら ÷1000 を省略できる。ただし単独の mol を足し引きするときは L（または mmol）に統一する。"
        },
        {
          title: "弱酸・弱塩基でも中和点の量的関係に電離度 α は不要",
          text: "中和が進むとルシャトリエの原理で弱酸・弱塩基も完全に電離して反応するため、a c_a V_a = b c_b V_b に α は掛けない。pH 計算と混同しないこと。"
        }
      ]
    },

    "chemistry-oxidation-number": {
      primaryTitle: "優先順位ルールによる酸化数の割り当て",
      methods: [
        {
          title: "構造式（電気陰性度の差）から直接求める方法",
          steps: [
            {
              text: "有機化合物や過酸化物（H₂O₂）・チオ硫酸イオン（S₂O₃²⁻）では、共有電子対を電気陰性度の大きい原子側にすべて帰属させる。",
              math: "\\text{酸化数} = (\\text{中性原子の価電子数}) - (\\text{帰属した電子数})"
            },
            {
              text: "同じ元素どうしの結合（C−C や O−O）は電子を 1 個ずつ均等に分けるため、酸化数への寄与は 0 になる。",
              math: "\\mathrm{H_2O_2}:\\ \\mathrm{H-O-O-H} \\implies \\mathrm{O\\text{ の酸化数は } -1}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "例外パターン 3 つを最優先でチェック",
          text: "① 過酸化物（H₂O₂, Na₂O₂）の O は −1、② 金属水素化物（NaH, CaH₂）の H は −1、③ OF₂ の O は +2（F が最優先で −1）。"
        },
        {
          title: "平均酸化数が分数になっても正しい",
          text: "Fe₃O₄ の Fe は +8/3（Fe²⁺ 1個と Fe³⁺ 2個）、S₄O₆²⁻ の S は +2.5 のように、化学式から求めた平均酸化数は分数になり得る。"
        }
      ]
    },

    "chemistry-unit-cell-count": {
      primaryTitle: "頂点・辺・面・内部の共有割合の総和",
      methods: [
        {
          title: "イオン結晶（NaCl 型・CsCl 型・ZnS 型）の組成確認法",
          steps: [
            {
              text: "陽イオンと陰イオンを別々に数え、頂点 1/8・辺の中点 1/4・面の中心 1/2・格子内部 1 の重みで足し合わせる。",
              math: "Z = \\frac{N_{\\text{頂点}}}{8} + \\frac{N_{\\text{辺}}}{4} + \\frac{N_{\\text{面}}}{2} + N_{\\text{内部}}"
            },
            {
              text: "NaCl 型では Cl⁻ が 8×(1/8)+6×(1/2)=4、Na⁺ が 12×(1/4)+1=4 となり、単位格子中に NaCl 4 組（Z = 4）が含まれる。",
              math: "Z(\\mathrm{Na^+}) : Z(\\mathrm{Cl^-}) = 4 : 4 = 1 : 1"
            }
          ]
        }
      ],
      tips: [
        {
          title: "六方最密構造（hcp）の単位格子は六角柱の 1/3",
          text: "六角柱全体には 12×(1/6) + 2×(1/2) + 3 = 6 個の原子が含まれ、その 1/3 の平行六面体（真の単位格子）には 2 個が含まれる。問題がどちらを指すか図で確認する。"
        },
        {
          title: "共有割合の覚え方は「何個の立方体がその点に集まるか」",
          text: "頂点には 8 個、辺には 4 個、面には 2 個の単位格子が接するので、逆数 1/8, 1/4, 1/2 がそのまま寄与になる。"
        }
      ]
    },

    "chemistry-crystal-contact-packing": {
      primaryTitle: "最近接方向（体対角線・面対角線）の幾何関係",
      methods: [
        {
          title: "配位数と限界半径比（イオン結晶）への応用",
          steps: [
            {
              text: "金属結晶では bcc が体対角線 √3 a = 4r（配位数 8、充填率 68%）、fcc が面対角線 √2 a = 4r（配位数 12、充填率 74%）で接する。",
              math: "\\text{bcc: } \\frac{\\sqrt{3}\\pi}{8}\\approx 68.0\\%, \\qquad \\text{fcc: } \\frac{\\sqrt{2}\\pi}{6}\\approx 74.0\\%"
            },
            {
              text: "イオン結晶の限界半径比 r₊/r₋ は、陰イオンどうしが接すると同時に陽イオンとも接する幾何条件から導かれる。",
              math: "\\text{NaCl型: } \\frac{r_+}{r_-} \\ge \\sqrt{2}-1 \\approx 0.414, \\qquad \\text{CsCl型: } \\frac{r_+}{r_-} \\ge \\sqrt{3}-1 \\approx 0.732"
            }
          ]
        }
      ],
      tips: [
        {
          title: "切断面の長方形を描くと 100% 間違えない",
          text: "bcc では 1 辺 a と面の対角線 √2 a からなる長方形断面を描けば体対角線 √3 a = 4r が自明。fcc は正方形の面そのもので √2 a = 4r。"
        },
        {
          title: "ダイヤモンド型（ZnS 型）は小立方体の体対角線で接する",
          text: "1 辺 a/2 の小立方体の中心と頂点で接するため、最近接原子間距離は (√3 / 4) a = 2r、つまり √3 a = 8r（充填率 約 34%）となる。"
        }
      ]
    },

    "chemistry-crystal-density": {
      primaryTitle: "d = Z M / (N_A a³) による結晶密度の算出",
      methods: [
        {
          title: "アボガドロ定数 N_A や原子量 M の逆算フォーム",
          steps: [
            {
              text: "X 線回折で求めた格子定数 a と実測密度 d から N_A または M を逆算する入試定番パターンでは、まず文字式のまま変形してから数値を代入する。",
              math: "N_A = \\frac{Z M}{d a^3}, \\qquad M = \\frac{d N_A a^3}{Z}"
            },
            {
              text: "10 の累乗だけ先にまとめる。a が cm なら (10⁻⁸)³ = 10⁻²⁴ となり、N_A の 10²³ と掛けて 10⁻¹ にきれいに相殺される。",
              math: "10^{23} \\times (10^{-8})^3 = 10^{-1}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "長さの単位換算（pm・nm・Å → cm）が最大の落とし穴",
          text: "密度は g/cm³ なので a は必ず cm に直す。1 nm = 10⁻⁷ cm、1 pm = 10⁻¹⁰ cm、1 Å = 10⁻⁸ cm。特に pm を 10⁻¹² cm と誤るミスに要注意（1 pm = 10⁻¹² m = 10⁻¹⁰ cm）。"
        },
        {
          title: "3 乗計算は概算で桁チェックを挟む",
          text: "金属密度は概ね 1〜22 g/cm³（Al ≈ 2.7, Fe ≈ 7.9, Cu ≈ 8.9, Ag ≈ 10.5, Au ≈ 19.3）の範囲に収まる。桁が 10 倍以上ずれたら単位換算を見直す。"
        }
      ]
    },

    "chemistry-ideal-gas": {
      primaryTitle: "状態方程式 PV = nRT の標準適用",
      methods: [
        {
          title: "連結容器（コック開閉）は「総物質量保存」で解く",
          steps: [
            {
              text: "2 つの容器 A, B をつないでコックを開いたとき、反応がなければ気体の総物質量 n_全 = n_A + n_B が保存される。",
              math: "\\frac{P_A V_A}{R T_A} + \\frac{P_B V_B}{R T_B} = \\frac{P' V_A}{R T_A'} + \\frac{P' V_B}{R T_B'}"
            },
            {
              text: "両辺の R を消去でき、温度が等しく不変なら P'(V_A + V_B) = P_A V_A + P_B V_B という単純な加重平均になる。",
              math: "P' = \\frac{P_A V_A + P_B V_B}{V_A + V_B}\\quad (T\\text{ 一定のとき})"
            }
          ]
        }
      ],
      tips: [
        {
          title: "R の単位セットに P, V, T を完全一致させる",
          text: "R = 8.31 × 10³ Pa·L/(K·mol) なら P は Pa、V は L、T は K。kPa のまま代入したり mL を L に直し忘れるミスが最多。"
        },
        {
          title: "圧力・体積・温度の比だけなら R を使わず PV/T = 一定",
          text: "物質量 n が一定の状態変化ではボイル・シャルルの法則 P₁V₁/T₁ = P₂V₂/T₂ を使えば R の掛け算を省略でき、計算誤差も減る。"
        }
      ]
    },

    "chemistry-partial-pressure": {
      primaryTitle: "ドルトンの分圧の法則とモル分率 P_i = x_i P_全",
      methods: [
        {
          title: "成分ごとに独立した状態方程式を立てる方法",
          steps: [
            {
              text: "混合気体中の各成分 i は、他の気体が存在しないかのように容器全体 V を単独で占めるとして分圧 P_i を直接計算する。",
              math: "P_i = \\frac{n_i R T}{V}, \\qquad P_{\\text{全}} = \\sum P_i"
            },
            {
              text: "体積一定の反応前後で全圧変化を追うときは、分圧が物質量に比例する（P_i ∝ n_i）ことを利用して圧力の ICE 表を作ると速い。",
              math: "\\frac{P_{\\text{後}}}{P_{\\text{前}}} = \\frac{n_{\\text{後}}}{n_{\\text{前}}}\\quad (V, T\\text{ 一定})"
            }
          ]
        }
      ],
      tips: [
        {
          title: "「分圧」と「分体積」の使い分け",
          text: "定積容器では分圧 P_i = x_i P_全、定圧容器（自由ピストン）では分体積 V_i = x_i V_全 が成り立つ。どちらも比率はモル分率 x_i で等しい。"
        },
        {
          title: "混合気体の平均分子量はモル分率の加重平均",
          text: "空気（N₂ 80%, O₂ 20%）の平均分子量は 28×0.8 + 32×0.2 = 28.8。体積比 = モル比 = 分圧比なので、どれでもそのまま加重平均できる。",
          math: "\\overline{M} = \\sum x_i M_i"
        }
      ]
    },

    "chemistry-water-vapor-correction": {
      primaryTitle: "水上置換と飽和蒸気圧の補正 P_気 = P_全 − P_H₂O",
      methods: [
        {
          title: "凝縮判定の 2 ステップ手順（仮定法）",
          steps: [
            {
              text: "容器内の水がすべて気体と仮定して P_仮 = n(H₂O)RT / V を計算し、その温度の飽和蒸気圧 P_飽 と比較する。",
              math: "\\begin{cases} P_{\\text{仮}} \\le P_{\\text{飽}} & \\Rightarrow \\text{すべて気体、} P(\\mathrm{H_2O}) = P_{\\text{仮}} \\\\ P_{\\text{仮}} > P_{\\text{飽}} & \\Rightarrow \\text{一部凝縮、} P(\\mathrm{H_2O}) = P_{\\text{飽}} \\end{cases}"
            },
            {
              text: "凝縮が起きた場合は、残る水蒸気の物質量を n_気 = P_飽 V / (RT) で求め、初期量との差から液体量を計算する。",
              math: "n_{\\text{液}} = n_{\\text{全}}(\\mathrm{H_2O}) - \\frac{P_{\\text{飽}} V}{RT}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "水上置換で水面が一致していないときは水柱圧も補正",
          text: "捕集びんの内側の水面が外側より h だけ高い場合、びん内の全圧は大気圧より水柱圧 ρgh 分だけ低い。",
          math: "P_{\\text{気体}} = P_{\\text{大気}} - P_{\\mathrm{H_2O}} - \\rho g h"
        },
        {
          title: "気液平衡にある水蒸気にはボイルの法則を直接適用しない",
          text: "液体が共存している間は体積を変えても水蒸気圧は一定（P_飽）に保たれる。ボイルの法則が使えるのは不凝縮気体（N₂, O₂ 等）と液体が完全に消えた後のみ。"
        }
      ]
    },

    "chemistry-henry-law": {
      primaryTitle: "溶解物質量（質量）が分圧に比例するヘンリーの法則",
      methods: [
        {
          title: "「物質量で計算してから最後に体積へ換算」する安全手順",
          steps: [
            {
              text: "温度一定のもと、溶媒量 V_溶 と気体の分圧 P に比例する溶解物質量 n_溶 をまず求める。",
              math: "n_{\\text{溶}} = k_H \\cdot P \\cdot V_{\\text{溶}}"
            },
            {
              text: "問われているのが「標準状態での体積」か「その圧力 P での体積」かを確認してから体積へ変換する。",
              math: "V_0 = 22.4\\,n_{\\text{溶}}, \\qquad V_P = \\frac{n_{\\text{溶}} R T}{P} = k_H R T V_{\\text{溶}}\\ (P\\text{ に無関係!})"
            }
          ]
        }
      ],
      tips: [
        {
          title: "「その圧力 P における溶解気体の体積は圧力に依存しない」",
          text: "溶解物質量は P 倍になるが、圧力 P では気体 1 mol の体積が 1/P 倍になるため相殺される。問題文が「標準状態換算の体積」か「その圧力での体積」かを必読！"
        },
        {
          title: "混合気体では全圧ではなく対象気体の分圧 P_i を使う",
          text: "空気（N₂ : O₂ = 4 : 1）を水に溶かす問題では、N₂ の分圧 0.8 P_全、O₂ の分圧 0.2 P_全 をそれぞれ独立に当てはめる。"
        }
      ]
    },

    "chemistry-freezing-point-depression": {
      primaryTitle: "ΔT_f = i K_f m による凝固点降下の計算",
      methods: [
        {
          title: "溶質分子量 M の直接算出フォーム",
          steps: [
            {
              text: "溶媒質量 W [g] に非電解質溶質 w [g] を溶かしたとき、質量モル濃度 m = (w/M) / (W/1000) を代入して M を直接求める。",
              math: "\\Delta T_f = K_f \\cdot \\frac{w/M}{W/1000} \\implies M = \\frac{1000\\,K_f\\,w}{W\\,\\Delta T_f}"
            },
            {
              text: "電解質や会合する溶質（ベンゼン中の酢酸など）では、粒子数の倍率（ファントホッフ係数 i）を掛ける。",
              math: "i = 1 + (\\nu - 1)\\alpha\\quad (\\text{電離}), \\qquad i = 1 - \\frac{\\beta}{2}\\quad (\\text{二量体会合})"
            }
          ]
        }
      ],
      tips: [
        {
          title: "冷却曲線で凝固が始まると温度がさらに下がり続ける理由",
          text: "純溶媒は凝固中温度一定だが、希薄溶液は溶媒の氷だけが析出して残りの溶液が濃くなるため、凝固点がさらに低下し冷却曲線が右下がりになる。"
        },
        {
          title: "過冷却の底ではなく直線部分の外挿交点を凝固点と読む",
          text: "グラフ読み取り問題では、液相の冷却直線と凝固中の直線を延長した交点の温度を凝固点とし、一時的に下がり過ぎた過冷却の極小値と混同しない。"
        }
      ]
    },

    "chemistry-boiling-point-elevation": {
      primaryTitle: "ΔT_b = i K_b m による沸点上昇の計算",
      methods: [
        {
          title: "不揮発性溶質の蒸気圧曲線シフトから理解する",
          steps: [
            {
              text: "不揮発性溶質を溶かすとどの温度でも蒸気圧が低下するため、大気圧（1.013 × 10⁵ Pa）に達する温度が純溶媒より ΔT_b だけ高くなる。",
              math: "\\Delta T_b = i\\,K_b\\,m = i\\,K_b\\,\\frac{1000\\,w}{M W}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "K_b は溶質の種類によらず「溶媒の種類」だけで決まる",
          text: "同じ水溶媒なら、グルコースでもスクロースでも質量モル濃度 m が等しければ ΔT_b は等しい（束一的性質）。"
        },
        {
          title: "揮発性溶質（エタノールなど）にはそのまま使えない",
          text: "沸点上昇の式は溶質が不揮発性であることを前提としている。一方、凝固点降下は純溶媒の固体が析出する限り揮発性溶質でも成り立つ。"
        }
      ]
    },

    "chemistry-osmotic-pressure": {
      primaryTitle: "ファントホッフの法則 Π = i c R T",
      methods: [
        {
          title: "液面差 h から浸透圧 Π を求めて高分子の分子量を算出",
          steps: [
            {
              text: "U 字管の液面差 h [cm] と溶液密度 d [g/cm³]（希薄なら水と同じ 1.0 g/cm³）を水銀柱 76 cm = 1.013 × 10⁵ Pa と比較して Π [Pa] に直す。",
              math: "\\Pi = 1.013\\times 10^5 \\times \\frac{h\\,d}{76\\times 13.6}\\,[\\mathrm{Pa}]\\quad (\\text{または } \\Pi = \\rho g h)"
            },
            {
              text: "Π = (w / (MV)) RT を M について解くと、微小なモル濃度でも大きな液面差が得られるため高分子の分子量測定に適する。",
              math: "M = \\frac{w R T}{\\Pi V}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "U 字管の液面差で濃度が薄まる（希釈補正）問題に注意",
          text: "液面が移動した後の平衡状態では、溶液側の体積が V₀ + ΔV に増えている。体積変化が無視できない設問では平衡後の体積で c を計算する。"
        },
        {
          title: "電解質は全イオンのモル濃度の和を使う",
          text: "0.010 mol/L の CaCl₂ 水溶液は完全電離で粒子濃度が 3 倍（0.030 mol/L）になるため、浸透圧も非電解質の 3 倍になる。"
        }
      ]
    },

    "chemistry-hess": {
      primaryTitle: "エンタルピー準位図（エネルギー図）と連立加減",
      methods: [
        {
          title: "生成エンタルピー Δ_f H による一発公式",
          steps: [
            {
              text: "単体（標準状態）を基準 0 として、生成物の生成エンタルピーの総和から反応物の生成エンタルピーの総和を引く。",
              math: "\\Delta H = \\sum \\nu_i\\,\\Delta_f H(\\text{生成物}) - \\sum \\nu_j\\,\\Delta_f H(\\text{反応物})"
            }
          ]
        },
        {
          title: "燃焼エンタルピー Δ_c H による一発公式",
          steps: [
            {
              text: "完全燃焼生成物（CO₂, H₂O(l) など）を共通の終点とすると、反応物の燃焼エンタルピーの総和から生成物の燃焼エンタルピーの総和を引く（符号の順序が生成エンタルピーと逆！）。",
              math: "\\Delta H = \\sum \\nu_j\\,\\Delta_c H(\\text{反応物}) - \\sum \\nu_i\\,\\Delta_c H(\\text{生成物})"
            }
          ]
        }
      ],
      tips: [
        {
          title: "「生成は後 − 前、燃焼・結合は前 − 後」の符号チェック",
          text: "丸暗記で符号を逆にしやすい。迷ったら必ず 3 段のエンタルピー準位図を描き、矢印の向き（発熱は下向き ΔH < 0、吸熱は上向き ΔH > 0）で確認する。"
        },
        {
          title: "H₂O(l) と H₂O(g) の状態表記を見落とさない",
          text: "液体の水と水蒸気では蒸発エンタルピー約 44 kJ/mol の差がある。与えられた式の状態 (s), (l), (g) を必ずそろえる。"
        }
      ]
    },

    "chemistry-average-bond-enthalpy": {
      primaryTitle: "切断結合の総和 − 生成結合の総和",
      methods: [
        {
          title: "変化する結合だけを数える短縮法",
          steps: [
            {
              text: "有機反応などで骨格の大部分が変わらない場合、反応前後で共通する結合を相殺し、切れる結合と新しくできる結合だけを拾う。",
              math: "\\Delta H = \\sum E(\\text{切断された結合のみ}) - \\sum E(\\text{新設された結合のみ})"
            },
            {
              text: "例えば CH₂=CH₂ + H₂ → CH₃−CH₃ では、C=C と H−H が切れて C−C と C−H 2 本ができるとみなせる。",
              math: "\\Delta H = (E_{\\mathrm{C=C}} + E_{\\mathrm{H-H}}) - (E_{\\mathrm{C-C}} + 2E_{\\mathrm{C-H}})"
            }
          ]
        }
      ],
      tips: [
        {
          title: "結合エンタルピーが使えるのは「すべて気体分子」のとき",
          text: "反応物や生成物に固体・液体（黒鉛 C(s) や水 H₂O(l) など）が含まれる場合は、昇華エンタルピーや蒸発エンタルピーを必ず経由して気体に直してから適用する。"
        },
        {
          title: "二重結合の結合エンタルピーは単結合の 2 倍ではない",
          text: "C=C（約 612 kJ/mol）は C−C（約 348 kJ/mol）の 2 倍より小さい。二重結合の切断と単結合の生成を勝手に 1 本分と相殺してはいけない。"
        }
      ]
    },

    "chemistry-gibbs-free-energy": {
      primaryTitle: "ΔG = ΔH − TΔS による自発性の定量判定",
      methods: [
        {
          title: "ΔH と ΔS の符号 4 象限による即答法",
          steps: [
            {
              text: "① ΔH < 0, ΔS > 0 なら全温度で自発（ΔG < 0）、② ΔH > 0, ΔS < 0 なら全温度で非自発（ΔG > 0）。",
              math: "\\Delta H < 0,\\ \\Delta S > 0 \\implies \\forall T,\\ \\Delta G < 0"
            },
            {
              text: "③ 同符号の場合、近似が成り立つ温度範囲に境界があれば、境界温度 T = ΔH / ΔS より高温側（両正）または低温側（両負）で自発となる。",
              math: "T_{\\text{境界}} = \\frac{\\Delta H}{\\Delta S}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "ΔH は kJ/mol、ΔS は J/(K·mol) という単位の罠",
          text: "問題文では ΔH が kJ、ΔS が J で与えられることがほとんど。ΔS を ×10⁻³ して kJ/(K·mol) に直さないと桁が 1000 倍ずれる！"
        },
        {
          title: "ΔS の符号は「気体分子数の増減」で直感的に検算",
          text: "気体は液体・固体より桁違いにエントロピーが大きい。反応で気体の mol 数が増えれば ΔS > 0、減れば ΔS < 0 と見当がつく。"
        }
      ]
    },

    "chemistry-faraday": {
      primaryTitle: "電気量 Q = It から電子の物質量 n(e⁻) = Q / F を経由する計算法",
      methods: [
        {
          title: "直列電解槽は「各極の当量比」で一括比例計算",
          steps: [
            {
              text: "直列につながれた全電解槽では n(e⁻) が共通なので、Ag・Cu・H₂・O₂ などの生成物質量は半反応式の電子係数 z の逆比になる。",
              math: "n(\\mathrm{Ag}) : n(\\mathrm{Cu}) : n(\\mathrm{H_2}) : n(\\mathrm{O_2}) = 1 : \\frac{1}{2} : \\frac{1}{2} : \\frac{1}{4}"
            }
          ]
        },
        {
          title: "二段階析出（途中でイオンが枯渇する場合）の分割法",
          steps: [
            {
              text: "Cu²⁺ が途中で尽きて H₂ 発生へ切り替わる設問では、全 n(e⁻) を「Cu 析出に使われた分」と「残りの H₂ 発生分」に引き算で分ける。",
              math: "n(\\mathrm{e^-})_{\\text{全}} = 2\\,n(\\mathrm{Cu^{2+}})_0 + 2\\,n(\\mathrm{H_2})"
            }
          ]
        }
      ],
      tips: [
        {
          title: "時間 t は必ず「秒（s）」に直す",
          text: "「16 分 5 秒」なら 16×60 + 5 = 965 s のように、F = 9.65 × 10⁴ C/mol と約分しやすい数値になっていることが多い。まず秒に直して約分を探す。"
        },
        {
          title: "陽極の材質（Pt・C か、Cu・Ag か）を最初に確認",
          text: "陽極が Pt・C 以外の金属（Cu, Ag など）の場合は、陰イオンや水より先に陽極金属自体が溶け出す（Cu → Cu²⁺ + 2e⁻）。"
        }
      ]
    },

    "chemistry-rate-law": {
      primaryTitle: "実験データの比較（初速度法）による反応次数の決定",
      methods: [
        {
          title: "1 成分の濃度だけ変えた 2 実験の比をとる方法",
          steps: [
            {
              text: "v = k [A]ˣ [B]ʸ で [B] が同じ 2 つの実験の比をとると、k と [B]ʸ が消えて反応次数 x が求まる。",
              math: "\\frac{v_2}{v_1} = \\left(\\frac{[\\mathrm{A}]_2}{[\\mathrm{A}]_1}\\right)^x"
            },
            {
              text: "x, y が決まったら任意の 1 実験の値を代入して速度定数 k の数値と単位を算出する。",
              math: "k = \\frac{v}{[\\mathrm{A}]^x [\\mathrm{B}]^y}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "反応次数は化学反応式の係数とは限らない",
          text: "多段階の素反応を含む場合、反応速度式は律速段階によって決まるため、必ず実験データ（初速度や半減期）から次数を決定する。"
        },
        {
          title: "速度定数 k の単位は全体の反応次数 n = x + y で変わる",
          text: "1 次反応なら s⁻¹、2 次反応なら L/(mol·s)、3 次反応なら L²/(mol²·s)。単位を問う入試問題が多いので次元確認を必ず行う。",
          math: "[k] = (\\mathrm{mol/L})^{1-n}\\,\\mathrm{s}^{-1}"
        }
      ]
    },

    "chemistry-equilibrium-constant": {
      primaryTitle: "ICE 表と質量作用の法則 K = [C]^c[D]^d / ([A]^a[B]^b)",
      methods: [
        {
          title: "反応の前後で総物質量が変わらないときは体積 V を省略",
          steps: [
            {
              text: "H₂ + I₂ ⇌ 2HI のように Δn = (c + d) − (a + b) = 0 の反応では、体積 V が分子・分母で完全に相殺されるため物質量 n をそのまま代入できる。",
              math: "K = \\frac{(n_{\\mathrm{HI}}/V)^2}{(n_{\\mathrm{H_2}}/V)(n_{\\mathrm{I_2}}/V)} = \\frac{n_{\\mathrm{HI}}^2}{n_{\\mathrm{H_2}}\\,n_{\\mathrm{I_2}}}"
            },
            {
              text: "Δn ≠ 0 の反応では必ず各物質量を V で割ってから代入する（例：N₂O₄ ⇌ 2NO₂ なら V が分母に 1 個残る）。",
              math: "K = \\frac{(n_{\\mathrm{NO_2}}/V)^2}{n_{\\mathrm{N_2O_4}}/V} = \\frac{n_{\\mathrm{NO_2}}^2}{n_{\\mathrm{N_2O_4}}\\,V}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "純固体・純液体は平衡定数 K の式に含めない",
          text: "CaCO₃(s) ⇌ CaO(s) + CO₂(g) では固体濃度が一定とみなされるため K = [CO₂]（圧平衡定数は K_p = P(CO₂)）のみとなる。"
        },
        {
          title: "平衡定数 K が変化するのは「温度」を変えたときだけ",
          text: "濃度・圧力・体積・触媒を変えても温度が一定なら K は不変。平衡が移動しても最終的な比は同じ K に戻る。"
        }
      ]
    },

    "chemistry-kp-kc": {
      primaryTitle: "状態方程式 P_i = c_i RT による K_p と K_c の換算",
      methods: [
        {
          title: "解離度 α と全圧 P による圧平衡定数 K_p の表現",
          steps: [
            {
              text: "N₂O₄ ⇌ 2NO₂ で解離度 α のとき、平衡時の総物質量は (1 + α)n₀。各モル分率に全圧 P を掛けて分圧を表す。",
              math: "P(\\mathrm{N_2O_4}) = \\frac{1-\\alpha}{1+\\alpha}P, \\qquad P(\\mathrm{NO_2}) = \\frac{2\\alpha}{1+\\alpha}P"
            },
            {
              text: "これらを K_p に代入すると、全圧 P を大きくしたとき α が減少することが式から直接わかる。",
              math: "K_p = \\frac{P(\\mathrm{NO_2})^2}{P(\\mathrm{N_2O_4})} = \\frac{4\\alpha^2}{1-\\alpha^2}P"
            }
          ]
        }
      ],
      tips: [
        {
          title: "Δn = (生成気体の係数和) − (反応気体の係数和) の符号に注意",
          text: "K_p = K_c (RT)^{Δn} で、固体・液体は Δn に数えない。N₂ + 3H₂ ⇌ 2NH₃ なら Δn = 2 − 4 = −2 となる。",
          math: "K_p = K_c (RT)^{\\Delta n}"
        },
        {
          title: "K_p と K_c の単位整合（Pa か atm か）",
          text: "K_c の濃度が mol/L で K_p の圧力が Pa のとき、R は 8.31 × 10³ Pa·L/(K·mol) を用いる。"
        }
      ]
    },

    "chemistry-weak-acid": {
      primaryTitle: "近似式 [H⁺] ≈ √(c K_a) による弱酸の pH 計算",
      methods: [
        {
          title: "近似が使えない（α > 0.05）ときの厳密 2 次方程式",
          steps: [
            {
              text: "x = [H⁺] とおくと [HA] = c − x, [A⁻] = x より x² / (c − x) = K_a。整理して x² + K_a x − c K_a = 0 を解の公式で解く。",
              math: "[\\mathrm{H^+}] = \\frac{-K_a + \\sqrt{K_a^2 + 4 c K_a}}{2}"
            },
            {
              text: "目安として c / K_a ≥ 400（すなわち α ≤ 0.05）なら近似 [H⁺] ≈ √(c K_a) の誤差は 2.5% 以内に収まる。",
              math: "\\frac{c}{K_a} \\ge 400 \\iff \\alpha \\le 0.05"
            }
          ]
        }
      ],
      tips: [
        {
          title: "弱酸を 10 倍に薄めても pH は 1 増えず +0.5 増える",
          text: "[H⁺] ≈ √(c K_a) なので c が 1/10 になると [H⁺] は 1/√10 倍、つまり pH は +0.5 だけ増える（強酸は +1.0）。選択問題の定番ひっかけ。"
        },
        {
          title: "2 段階電離する弱酸（H₂S, H₂CO₃ など）は K_{a1} ≫ K_{a2} を活用",
          text: "[H⁺] はほぼ第 1 電離だけで決まり、[S²⁻] などの第 2 陰イオン濃度は K_{a1} K_{a2} = [H⁺]²[S²⁻]/[H₂S] の積の式から一気に求める。"
        }
      ]
    },

    "chemistry-ostwald-dilution": {
      primaryTitle: "K_a = cα² / (1 − α) による電離度と濃度の関係解析",
      methods: [
        {
          title: "2 つの濃度における電離度の比を瞬時に求める方法",
          steps: [
            {
              text: "温度一定なら K_a が一定なので、α ≪ 1 の範囲では c₁ α₁² = c₂ α₂² が成り立つ。",
              math: "\\frac{\\alpha_2}{\\alpha_1} = \\sqrt{\\frac{c_1}{c_2}}"
            },
            {
              text: "例えば濃度を 1/4 に希釈すると電離度は 2 倍、1/100 に希釈すると 10 倍になる（ただし α が大きくなったら 1 − α を復活させて検算する）。",
              math: "c_2 = \\frac{c_1}{k} \\implies \\alpha_2 \\approx \\sqrt{k}\\,\\alpha_1"
            }
          ]
        }
      ],
      tips: [
        {
          title: "「薄めると電離度 α は増えるが、[H⁺] = cα は減る」",
          text: "c が 1/k 倍、α が √k 倍なので、積 cα は 1/√k 倍に減少する。電離が進むのに酸性が弱くなる直感的な逆説を式で押さえておく。"
        },
        {
          title: "電離度が 1 に近づく極限では 1 − α を省略してはいけない",
          text: "近似式 α ≈ √(K_a / c) に極小の c を入れると α > 1 となり破綻する。必ず 0 < α < 1 と α ≤ 0.05 を確認する。"
        }
      ]
    },

    "chemistry-buffer-ph": {
      primaryTitle: "K_a の式を変形した [H⁺] = K_a ([HA]/[A⁻]) とヘンダーソン・ハッセルバルヒ式",
      methods: [
        {
          title: "pH = pK_a + log₁₀(n_塩基 / n_酸) による対数形式",
          steps: [
            {
              text: "[H⁺] = K_a · (n_HA / n_A⁻) の両辺の負の常用対数をとると、体積 V を書かずに物質量比だけで pH が求まる。",
              math: "\\mathrm{pH} = \\mathrm{p}K_a + \\log_{10}\\frac{n(\\mathrm{A^-})}{n(\\mathrm{HA})}"
            },
            {
              text: "特に半中和点（n_HA = n_A⁻）では log₁₀ 1 = 0 となり、pH = pK_a がそのまま成立する。",
              math: "n(\\mathrm{HA}) = n(\\mathrm{A^-}) \\implies \\mathrm{pH} = \\mathrm{p}K_a"
            }
          ]
        }
      ],
      tips: [
        {
          title: "強酸・強塩基を少量加えたときは「100% 反応後の mol」を代入",
          text: "強酸 Δn を加えたら n(HA) を +Δn、n(A⁻) を −Δn。強塩基 Δn を加えたら n(HA) を −Δn、n(A⁻) を +Δn して比率を更新するだけ。"
        },
        {
          title: "緩衝液を水で薄めても（ある程度まで）pH はほぼ変わらない",
          text: "n(HA) と n(A⁻) の比は希釈しても変わらないため、[H⁺] = K_a (n_HA / n_A⁻) が一定に保たれる。"
        }
      ]
    },

    "chemistry-salt-hydrolysis": {
      primaryTitle: "加水分解定数 K_h = K_w / K_a と [OH⁻] ≈ √(c K_h)",
      methods: [
        {
          title: "弱酸の塩（CH₃COONa）と弱塩基の塩（NH₄Cl）の対称解法",
          steps: [
            {
              text: "弱酸の塩（共役塩基 A⁻）は塩基性を示し、K_h = K_w / K_a を使って [OH⁻] ≈ √(c K_w / K_a) を求める。",
              math: "[\\mathrm{OH^-}] \\approx \\sqrt{c\\frac{K_w}{K_a}} \\implies [\\mathrm{H^+}] = \\frac{K_w}{[\\mathrm{OH^-}]} \\approx \\sqrt{\\frac{K_w K_a}{c}}"
            },
            {
              text: "弱塩基の塩（共役酸 NH₄⁺）は酸性を示し、K_h = K_w / K_b を使って [H⁺] ≈ √(c K_w / K_b) を求める。",
              math: "[\\mathrm{H^+}] \\approx \\sqrt{c\\frac{K_w}{K_b}}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "弱酸＋強塩基の中和点では「希釈後の塩濃度 c」を使う",
          text: "0.10 mol/L 酢酸 20 mL と 0.10 mol/L NaOH 20 mL を混ぜた中和点では、体積が 40 mL と 2 倍になっているため塩の濃度は 0.050 mol/L になる！濃度の半減を忘れがち。"
        },
        {
          title: "加水分解度 h ≪ 1 だから通常の塩では近似が極めて正確",
          text: "例えば 0.10 mol/L CH₃COONa では K_h ≈ 5.6 × 10⁻¹⁰、h ≈ 7.5 × 10⁻⁵ であり、近似誤差は無視できるほど小さい。"
        }
      ]
    },

    "chemistry-ksp-solubility-common-ion": {
      primaryTitle: "K_sp への共通イオン濃度代入と近似解法",
      methods: [
        {
          title: "純水中と共通イオン共存下の溶解度比の比較",
          steps: [
            {
              text: "1:1 塩 AB の純水中のモル溶解度は s₀ = √K_sp。一方、共通イオン B⁻ が濃度 c₀（c₀ ≫ s）で存在すると [B⁻] ≈ c₀ と近似でき、s ≈ K_sp / c₀ と激減する。",
              math: "s_0 = \\sqrt{K_{\\mathrm{sp}}}, \\qquad s \\approx \\frac{K_{\\mathrm{sp}}}{c_0}"
            },
            {
              text: "1:2 塩（Ag₂CrO₄ や Ca(OH)₂ など）では化学量論係数の 2 乗・係数 2 を忘れないように s を設定する。",
              math: "K_{\\mathrm{sp}}(\\mathrm{A_2B}) = (2s)^2(s) = 4s^3"
            }
          ]
        }
      ],
      tips: [
        {
          title: "2 溶液を混合した直後の濃度は必ず希釈補正する",
          text: "等体積の AgNO₃ と NaCl を混ぜると各イオンの混合直後濃度は半分になる。イオン積 Q を計算する前に体積和で割ること。"
        },
        {
          title: "A₂B 型の K_sp = 4s³ と AB 型の K_sp = s² を単純比較しない",
          text: "K_sp の数値が小さくても型が異なるとモル溶解度 s の大小が逆転することがある（例：AgCl と Ag₂CrO₄）。必ず同じ条件の溶解度や [Ag⁺] に直して比べる。"
        }
      ]
    },

    "chemistry-degree-of-unsaturation": {
      primaryTitle: "分子式からの不飽和度 U = (2n_C + 2 − n_H + n_N − n_X) / 2",
      methods: [
        {
          title: "飽和アルカン C_n H_{2n+2} との H 原子数不足から暗算する方法",
          steps: [
            {
              text: "酸素 O は無視し、ハロゲン X は H と同じ 1 価として H に足し、窒素 N は 1 個につき H を 1 個引いてから飽和値 (2n_C + 2) と比べる。",
              math: "U = \\frac{(2n_{\\mathrm{C}} + 2) - (n_{\\mathrm{H}} + n_{\\mathrm{X}} - n_{\\mathrm{N}})}{2}"
            },
            {
              text: "U ≥ 4 ならベンゼン環（環 1 + 二重結合 3 = 4）の存在を真っ先に疑い、残りの不飽和度 (U − 4) を側鎖の二重結合やカルボニル基に割り振る。",
              math: "\\text{ベンゼン環 } = 4,\\quad \\mathrm{C=O}\\text{ や }\\mathrm{C=C} = 1,\\quad \\mathrm{C\\equiv C} = 2"
            }
          ]
        }
      ],
      tips: [
        {
          title: "酸素原子 O の個数は不飽和度に影響しない",
          text: "エーテル（−O−）やヒドロキシ基（−OH）は飽和鎖に挿入しても H 数が変わらないため、式に n_O は入らない。ただしカルボニル基（C=O）は H が 2 個減るため U = 1 として現れる。"
        },
        {
          title: "U が整数にならなければ分子式の計算ミス",
          text: "中性の閉殻有機分子の不飽和度は必ず 0 以上の整数。半整数になったら元素分析の組成式・分子量を見直すサインになる。"
        }
      ]
    },

    "chemistry-combustion-elemental-analysis": {
      primaryTitle: "吸収管の質量増加から C, H, O の質量と組成式を求める標準法",
      methods: [
        {
          title: "12/44 と 2/18 を既約分数 3/11, 1/9 にして計算を短縮",
          steps: [
            {
              text: "CO₂ 吸収管の増加量 m(CO₂) に 3/11 を掛けると C の質量、H₂O 吸収管の増加量 m(H₂O) に 1/9 を掛けると H の質量になる。",
              math: "m(\\mathrm{C}) = \\frac{3}{11}\\,m(\\mathrm{CO_2}), \\qquad m(\\mathrm{H}) = \\frac{1}{9}\\,m(\\mathrm{H_2O})"
            },
            {
              text: "O の質量は燃焼に外部の O₂ を使うため直接測れず、必ず「試料質量 − (C 質量 + H 質量)」の引き算で求める。",
              math: "m(\\mathrm{O}) = m_{\\text{試料}} - \\{m(\\mathrm{C}) + m(\\mathrm{H})\\}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "吸収管の接続順は「必ず塩化カルシウム管（H₂O）が先、ソーダ石灰管（CO₂）が後」",
          text: "ソーダ石灰は水も二酸化炭素も両方吸収してしまうため、先に塩化カルシウム管で水だけを除かないと両者の質量が分離できない。記述問題で超頻出。"
        },
        {
          title: "物質量比の最小値で割って端数が出たら 2, 3, 4 倍する",
          text: "C : H : O = 1.5 : 3 : 1 や 1.33 : 2.67 : 1 のような比になったら、分母を払って最小の整数比（3 : 6 : 2 や 4 : 8 : 3）にする。"
        }
      ]
    },

    "chemistry-amino-acid-isoelectric-point": {
      primaryTitle: "2 段階の酸解離定数から等電点 pI = (pK_{a1} + pK_{a2}) / 2 を導く",
      methods: [
        {
          title: "K₁ K₂ の積から [H⁺] = √(K₁ K₂) を直接導出する方法",
          steps: [
            {
              text: "中性アミノ酸の陽イオン A⁺、双性イオン A±、陰イオン A⁻ に対し、第 1・第 2 電離定数の積をとる。",
              math: "K_1 K_2 = \\frac{[\\mathrm{H^+}][\\mathrm{A^\\pm}]}{[\\mathrm{A^+}]} \\cdot \\frac{[\\mathrm{H^+}][\\mathrm{A^-}]}{[\\mathrm{A^\\pm}]} = [\\mathrm{H^+}]^2 \\frac{[\\mathrm{A^-}]}{[\\mathrm{A^+}]}"
            },
            {
              text: "等電点では平均電荷が 0、すなわち [A⁺] = [A⁻] なので、比が 1 となり [H⁺] = √(K₁ K₂) が得られる。",
              math: "[\\mathrm{H^+}]_{\\mathrm{pI}} = \\sqrt{K_1 K_2} \\implies \\mathrm{pI} = \\frac{\\mathrm{p}K_{a1} + \\mathrm{p}K_{a2}}{2}"
            }
          ]
        }
      ],
      tips: [
        {
          title: "酸性・塩基性アミノ酸（3 つの pK_a）は「双性イオンを挟む 2 つ」を平均する",
          text: "グルタミン酸（酸性）は低い 2 つの平均（pI ≈ 3.2）、リシン（塩基性）は高い 2 つの平均（pI ≈ 9.7）。電荷 +1 → 0 → −1 の「0」を挟む 2 つの電離段を選ぶと覚える。"
        },
        {
          title: "電気泳動の移動方向は「pH と pI の大小比較」で即決",
          text: "pH < pI（より酸性）では H⁺ が余分に付いて陽イオン優位 → 陰極へ移動。pH > pI（より塩基性）では H⁺ を失って陰イオン優位 → 陽極へ移動。"
        }
      ]
    }
  });
}

"use strict";
{
  globalThis.FormulaData = globalThis.FormulaData || [];
  globalThis.FormulaExamQuestions = globalThis.FormulaExamQuestions || [];

  // ==================== 入試向け追加公式（化学 3件） ====================
  globalThis.FormulaData.push(
    {
      id: "chemistry-gibbs-free-energy",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "反応エンタルピー・光化学",
      advanced: true,
      title: "ギブズ自由エネルギー変化と反応の自発性",
      formula: "\\Delta G = \\Delta H - T\\Delta S",
      summary: "一定温度・一定圧力のもとで、反応エンタルピー変化 ΔH とエントロピー変化 ΔS から化学反応が自発的に進む向きを判定する基本式。",
      conditions: "定温・定圧条件下。ΔG：ギブズ自由エネルギー変化 [kJ/mol]、ΔH：反応エンタルピー変化 [kJ/mol]、T：絶対温度 [K]、ΔS：エントロピー変化 [kJ/(K·mol)]。ΔG < 0 で正反応が自発的、ΔG = 0 で平衡、ΔG > 0 で逆反応が自発的。 符号判定には現在の組成での反応ギブズエネルギーを用いる。標準値と組成の関係は第8部［補10］を参照。",
      keywords: "ギブズ自由エネルギー 自発性 エントロピー エンタルピー ΔG ΔH ΔS 熱力学 平衡 大学入試",
      steps: [
        {
          text: "定温・定圧を保ち、膨張・圧縮以外の仕事をしないとき、系と外界を合わせた全エントロピー変化 ΔS_全 が正の向き（ΔS_全 > 0）に反応が自発的に進む。外界が受け取る熱量は −ΔH なので、外界のエントロピー変化は −ΔH / T である。",
          math: "\\Delta S_{\\text{全}} = \\Delta S_{\\text{系}} + \\Delta S_{\\text{外界}} = \\Delta S - \\frac{\\Delta H}{T} > 0"
        },
        {
          text: "両辺に −T（T > 0）を掛けると不等号の向きが反転し、ギブズ自由エネルギー変化 ΔG の定義式が得られる。",
          math: "\\Delta G = -T\\Delta S_{\\text{全}} = \\Delta H - T\\Delta S < 0"
        },
        {
          text: "ΔH と ΔS をほぼ一定とみなせる温度範囲では、両者の符号の組合せにより、自発性の温度依存性が 4 通りに分類される。特に ΔH > 0, ΔS > 0（吸熱かつ乱雑さ増加）では高温で、ΔH < 0, ΔS < 0（発熱かつ乱雑さ減少）では低温で自発的となる。",
          math: "T_{\\text{境界}} = \\frac{\\Delta H}{\\Delta S}"
        }
      ],
      example: {
        question: "炭酸カルシウムの熱分解 CaCO₃(s) → CaO(s) + CO₂(g) について、ΔH° = +178 kJ/mol、ΔS° = +160 J/(K·mol) を温度によらず一定と近似する。標準状態で正方向が熱力学的に有利となる温度範囲を求めよ。",
        math: "\\Delta S^{\\circ} = +0.160\\,\\mathrm{kJ/(K\\cdot mol)} \\quad \\Delta G^{\\circ} = 178 - 0.160\\,T < 0 \\implies T > \\frac{178}{0.160} = 1112.5\\,\\mathrm{K}",
        answer: "この標準状態の近似では T > 1112.5 K（およそ 1.11 × 10³ Kを超える温度）で正方向が有利になる。実際の反応方向は CO₂ の分圧にも依存する。"
      },
      curriculumNote: "高校化学の反応エンタルピーの発展内容。大学入試では気体の発生を伴う熱分解やアンモニア合成の自発性判定として頻出する。"
    },
    {
      id: "chemistry-ostwald-dilution",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "電離平衡・溶解度積",
      advanced: true,
      title: "オストワルトの希釈律と電離度",
      formula: "K_a = \\frac{c\\alpha^2}{1-\\alpha}",
      summary: "1価の弱酸（または弱塩基）の電離定数・モル濃度・電離度の関係を結び、希釈するほど電離度 α が大きくなることを示す法則。",
      conditions: "1価弱酸 HA の初濃度を c [mol/L]、電離度を α（0 < α < 1）、酸解離定数を K_a [mol/L] とする。α ≪ 1（目安として α ≤ 0.05）のとき 1 − α ≈ 1 と近似して α ≈ √(K_a / c) が成り立つ。",
      keywords: "オストワルト 希釈律 電離度 電離定数 弱酸 弱塩基 近似 2次方程式 Ka c α",
      steps: [
        {
          text: "1価弱酸 HA の電離平衡 HA ⇌ H⁺ + A⁻ において、初濃度 c、電離度 α の平衡時の各濃度は [HA] = c(1 − α)、[H⁺] = [A⁻] = cα である。",
          math: "\\mathrm{HA} \\rightleftharpoons \\mathrm{H^+} + \\mathrm{A^-}, \\quad [\\mathrm{HA}]=c(1-\\alpha),\\ [\\mathrm{H^+}]=c\\alpha,\\ [\\mathrm{A^-}]=c\\alpha"
        },
        {
          text: "これらを電離定数 K_a の定義式に代入して整理すると、オストワルトの希釈律が得られる。",
          math: "K_a = \\frac{[\\mathrm{H^+}][\\mathrm{A^-}]}{[\\mathrm{HA}]} = \\frac{(c\\alpha)(c\\alpha)}{c(1-\\alpha)} = \\frac{c\\alpha^2}{1-\\alpha}"
        },
        {
          text: "α ≪ 1 のときは 1 − α ≈ 1 と近似でき、α は √c に反比例して希釈するほど増大することがわかる。α > 0.05 となる希薄領域では 2 次方程式を厳密に解く。",
          math: "\\alpha \\approx \\sqrt{\\frac{K_a}{c}}, \\qquad \\text{厳密解: } \\alpha = \\frac{-K_a + \\sqrt{K_a^2 + 4cK_a}}{2c}"
        }
      ],
      example: {
        question: "25 ℃ で電離定数 K_a = 1.8 × 10⁻⁵ mol/L の酢酸水溶液の濃度を 0.18 mol/L から 9 倍希釈して 0.020 mol/L にしたとき、希釈前後の電離度 α₁, α₂ を求めよ。",
        math: "\\alpha_1 \\approx \\sqrt{\\frac{1.8\\times 10^{-5}}{0.18}} = 1.0\\times 10^{-2}, \\quad \\alpha_2 \\approx \\sqrt{\\frac{1.8\\times 10^{-5}}{0.020}} = 3.0\\times 10^{-2}",
        answer: "α₁ = 0.010、α₂ = 0.030（いずれも α ≤ 0.05 で近似妥当、電離度は 3 倍）"
      },
      curriculumNote: "化学の電離平衡における弱酸・弱塩基の濃度変化を定量的に扱う重要法則。近似の適否判断が難関大入試で問われる。"
    },
    {
      id: "chemistry-reaction-yield",
      subject: "chemistry",
      level: "high",
      course: "chemistry-basic",
      unit: "物質量と溶液・量的関係",
      advanced: true,
      title: "理論収量と収率（パーセント収率）",
      formula: "\\text{収率} = \\frac{\\text{実収量}}{\\text{理論収量}} \\times 100\\%",
      summary: "化学反応式と限定反応物から求めた理論収量に対する、実際に得られた生成物の量（実収量）の割合を百分率で表す式。",
      conditions: "実収量と理論収量は同じ単位（g または mol）にそろえる。複数の反応物がある場合は、必ず限定反応物（律速反応物）から理論収量を計算する。多段階反応の通算収率は各段階の収率の積となる。",
      keywords: "収率 パーセント収率 理論収量 実収量 限定反応物 量的関係 合成 化学基礎",
      steps: [
        {
          text: "化学反応式の係数比と各反応物の物質量を比べ、最初に使い切られる限定反応物（不足する物質）を特定する。",
          math: "n_{\\text{反応進行}} = \\min\\left(\\frac{n_A}{a},\\ \\frac{n_B}{b}\\right)"
        },
        {
          text: "限定反応物が 100% 反応したと仮定したときの生成物の物質量・質量を計算し、これを理論収量とする。",
          math: "m_{\\text{理論}} = c \\cdot n_{\\text{反応進行}} \\cdot M_{\\text{生成物}}"
        },
        {
          text: "実際に単離・回収された実収量を理論収量で割り、100 を掛けて収率（%）を求める。",
          math: "\\text{収率} = \\frac{m_{\\text{実}}}{m_{\\text{理論}}} \\times 100\\% = \\frac{n_{\\text{実}}}{n_{\\text{理論}}} \\times 100\\%"
        }
      ],
      example: {
        question: "エタノール（分子量 46）9.2 g と酢酸（分子量 60）18.0 g を酸触媒下で反応させ、酢酸エチル（分子量 88）13.2 g を得た。この反応の収率は何 % か。",
        math: "n(\\mathrm{EtOH}) = \\frac{9.2}{46}=0.20\\,\\mathrm{mol} < n(\\mathrm{AcOH})=\\frac{18.0}{60}=0.30\\,\\mathrm{mol} \\\\ m_{\\text{理論}} = 0.20\\times 88 = 17.6\\,\\mathrm{g}, \\quad \\text{収率} = \\frac{13.2}{17.6}\\times 100\\% = 75\\%",
        answer: "75%"
      },
      curriculumNote: "化学基礎の量的関係の発展として位置づけられ、有機合成・高分子合成・工業化学の入試計算で繰り返し用いられる。"
    }
  );

  // ==================== 化学 入試演習問題（9問：標準 5・発展 4） ====================
  globalThis.FormulaExamQuestions.push(
    {
      id: "exam-chemistry-01",
      subject: "chemistry",
      course: "chemistry-basic",
      unit: "酸と塩基・中和",
      difficulty: "standard",
      title: "アンモニア吸収の逆滴定による塩化アンモニウムの純度決定",
      question: "不純物を含む塩化アンモニウム NH₄Cl（式量 53.5）の試料 1.25 g に十分量の水酸化カルシウムを加えて加熱し、発生したアンモニア NH₃ をすべて 0.200 mol/L 希硫酸 100 mL に完全に吸収させた。残った硫酸を中和するために 0.250 mol/L 水酸化ナトリウム水溶液で滴定したところ、80.0 mL を要した。不純物は反応に関与しないものとして、この試料中の NH₄Cl の純度（質量パーセント）を有効数字3桁で求めよ。",
      givenMath: "2\\,\\mathrm{NH_4Cl} + \\mathrm{Ca(OH)_2} \\longrightarrow \\mathrm{CaCl_2} + 2\\,\\mathrm{H_2O} + 2\\,\\mathrm{NH_3}\\uparrow",
      steps: [
        {
          text: "希硫酸（2価の酸）が供給できる H⁺ の総物質量と、逆滴定で加えた NaOH（1価の塩基）の OH⁻ の物質量をそれぞれ求める。",
          math: "n(\\mathrm{H^+}) = 2 \\times 0.200 \\times \\frac{100}{1000} = 0.0400\\,\\mathrm{mol}, \\qquad n(\\mathrm{OH^-}) = 1 \\times 0.250 \\times \\frac{80.0}{1000} = 0.0200\\,\\mathrm{mol}"
        },
        {
          text: "中和の量的関係より、硫酸の H⁺ は NH₃（1価の塩基）と NaOH の両方でちょうど中和されたので、吸収された NH₃ の物質量を求める。",
          math: "n(\\mathrm{H^+}) = 1\\cdot n(\\mathrm{NH_3}) + n(\\mathrm{OH^-}) \\implies n(\\mathrm{NH_3}) = 0.0400 - 0.0200 = 0.0200\\,\\mathrm{mol}"
        },
        {
          text: "化学反応式の係数比より NH₄Cl と NH₃ の物質量比は 1 : 1 なので、試料中の NH₄Cl の質量と純度（質量パーセント）を算出する。",
          math: "m(\\mathrm{NH_4Cl}) = 0.0200\\,\\mathrm{mol} \\times 53.5\\,\\mathrm{g/mol} = 1.07\\,\\mathrm{g} \\\\ \\text{純度} = \\frac{1.07}{1.25} \\times 100\\% = 85.6\\%"
        }
      ],
      answer: "85.6%",
      related: [
        "chemistry-neutralization-equivalence",
        "chemistry-molarity",
        "chemistry-stoichiometry",
        "chemistry-molar-mass"
      ]
    },
    {
      id: "exam-chemistry-02",
      subject: "chemistry",
      course: "chemistry-course",
      unit: "気体の法則・混合気体",
      difficulty: "standard",
      title: "混合気体の等温圧縮と水蒸気の凝縮判定",
      question: "温度 27 ℃ に保たれたピストン付き容器に、窒素 N₂ 0.0500 mol と水 H₂O（分子量 18.0）0.00560 mol を入れ、体積を 4.98 L にしたところ、水はすべて水蒸気として存在していた。次に、温度を 27 ℃ に保ったまま体積を 2.49 L までゆっくり圧縮した。圧縮後の容器内の全圧は何 Pa か。また、凝縮して液体となった水の質量は何 g か。ただし、27 ℃ における水の飽和蒸気圧を 3.60 × 10³ Pa、気体定数 R = 8.30 × 10³ Pa·L/(K·mol)、T = t + 273 とし、液体の水の体積は無視できるものとする。",
      givenMath: "T = 27 + 273 = 300\\,\\mathrm{K}, \\quad P_{\\text{飽}}(\\mathrm{H_2O}) = 3.60\\times 10^3\\,\\mathrm{Pa}",
      steps: [
        {
          text: "まず圧縮後の体積 V₂ = 2.49 L で水がすべて気体のままと仮定した分圧 P_仮(H₂O) を求め、飽和蒸気圧と比較して凝縮の有無を判定する。",
          math: "P_{\\text{仮}}(\\mathrm{H_2O}) = \\frac{nRT}{V_2} = \\frac{0.00560 \\times 8.30\\times 10^3 \\times 300}{2.49} = 5.60\\times 10^3\\,\\mathrm{Pa} > 3.60\\times 10^3\\,\\mathrm{Pa}"
        },
        {
          text: "仮定した分圧が飽和蒸気圧を超えるため一部の水蒸気が凝縮し、実際の水蒸気圧は飽和蒸気圧 P(H₂O) = 3.60 × 10³ Pa に保たれる。窒素の分圧を求め、ドルトンの分圧の法則から全圧を算出する。",
          math: "P(\\mathrm{N_2}) = \\frac{0.0500 \\times 8.30\\times 10^3 \\times 300}{2.49} = 5.00\\times 10^4\\,\\mathrm{Pa} \\\\ P_{\\text{全}} = P(\\mathrm{N_2}) + P(\\mathrm{H_2O}) = 5.00\\times 10^4 + 3.60\\times 10^3 = 5.36\\times 10^4\\,\\mathrm{Pa}"
        },
        {
          text: "気体として残る水蒸気の物質量を状態方程式から求め、最初の物質量との差から凝縮した液体の水の質量を計算する。",
          math: "n_{\\text{気}}(\\mathrm{H_2O}) = \\frac{3.60\\times 10^3 \\times 2.49}{8.30\\times 10^3 \\times 300} = 0.00360\\,\\mathrm{mol} \\\\ n_{\\text{液}} = 0.00560 - 0.00360 = 0.00200\\,\\mathrm{mol}, \\quad m_{\\text{液}} = 0.00200 \\times 18.0 = 0.0360\\,\\mathrm{g}"
        }
      ],
      answer: "全圧：5.36 × 10⁴ Pa、凝縮した水の質量：3.60 × 10⁻² g（0.0360 g）",
      related: [
        "chemistry-ideal-gas",
        "chemistry-partial-pressure",
        "chemistry-water-vapor-correction",
        "chemistry-gas-state-ratios"
      ]
    },
    {
      id: "exam-chemistry-03",
      subject: "chemistry",
      course: "chemistry-course",
      unit: "状態変化・結晶格子",
      difficulty: "standard",
      title: "面心立方格子（銅）の原子半径・結晶密度・充填率",
      question: "銅 Cu（原子量 63.5）は面心立方格子をとる。単位格子の 1 辺の長さを a = 3.60 × 10⁻⁸ cm、アボガドロ定数を N_A = 6.02 × 10²³ /mol とするとき、(1) 銅の原子半径 r [cm]、(2) 銅の結晶密度 d [g/cm³]、(3) 単位格子中の原子の充填率 [%] を有効数字 3 桁で求めよ。ただし、√2 = 1.414、π = 3.142、3.60³ = 46.66 とする。",
      givenMath: "Z = 8\\times\\frac{1}{8} + 6\\times\\frac{1}{2} = 4, \\qquad 4r = \\sqrt{2}\\,a",
      steps: [
        {
          text: "面心立方格子では単位格子の面の対角線上で原子どうしが接するので、√2 a = 4r から原子半径 r を求める。",
          math: "r = \\frac{\\sqrt{2}}{4}\\,a = \\frac{1.414}{4}\\times 3.60\\times 10^{-8} = 1.2726\\times 10^{-8} \\approx 1.27\\times 10^{-8}\\,\\mathrm{cm}"
        },
        {
          text: "単位格子中の原子数 Z = 4 を用い、単位格子 1 個の質量を体積 a³ で割って密度 d を計算する。",
          math: "d = \\frac{Z M}{N_A a^3} = \\frac{4 \\times 63.5}{6.02\\times 10^{23} \\times (3.60\\times 10^{-8})^3} = \\frac{254}{6.02 \\times 4.666} = \\frac{254}{28.09} \\approx 9.04\\,\\mathrm{g/cm^3}"
        },
        {
          text: "単位格子の体積 a³ に対する原子 4 個分の球の体積の割合を r = (√2/4)a を代入して計算し、充填率を求める。",
          math: "\\text{充填率} = \\frac{4 \\times \\frac{4}{3}\\pi r^3}{a^3} \\times 100\\% = \\frac{16\\pi}{3}\\left(\\frac{\\sqrt{2}}{4}\\right)^3 \\times 100\\% = \\frac{\\sqrt{2}\\pi}{6}\\times 100\\% = \\frac{1.414\\times 3.142}{6}\\times 100\\% \\approx 74.0\\%"
        }
      ],
      answer: "(1) 1.27 × 10⁻⁸ cm、(2) 9.04 g/cm³、(3) 74.0%",
      related: [
        "chemistry-unit-cell-count",
        "chemistry-crystal-contact-packing",
        "chemistry-crystal-density",
        "chemistry-avogadro"
      ]
    },
    {
      id: "exam-chemistry-04",
      subject: "chemistry",
      course: "chemistry-course",
      unit: "反応エンタルピー・光化学",
      difficulty: "standard",
      title: "結合エンタルピーとヘスの法則によるアンモニア合成の ΔH と自発性判定",
      question: "窒素と水素からアンモニアを合成する反応 N₂(g) + 3H₂(g) → 2NH₃(g) について、結合エンタルピーが N≡N：945 kJ/mol、H−H：436 kJ/mol、N−H：391 kJ/mol、またこの反応（N₂ 1 mol あたり）のエントロピー変化が ΔS = −200 J/(K·mol) と与えられている。(1) この反応の反応エンタルピー ΔH と NH₃(g) の生成エンタルピー Δ_f H を求めよ。(2) 300 K と 600 K でのギブズ自由エネルギー変化 ΔG を求め、標準状態で正方向が熱力学的に有利となる絶対温度 T の範囲を答えよ。ΔH と ΔS を温度によらない標準反応量の近似値として扱う。",
      givenMath: "\\mathrm{N_2(g)} + 3\\,\\mathrm{H_2(g)} \\longrightarrow 2\\,\\mathrm{NH_3(g)}, \\qquad \\Delta G^{\\circ} = \\Delta H^{\\circ} - T\\Delta S^{\\circ}",
      steps: [
        {
          text: "ヘスの法則より、反応物の結合をすべて切断して気体原子にする吸熱過程と、生成物の結合を形成する発熱過程の和から ΔH を求める。",
          math: "\\Delta H = \\sum E_{\\text{切断}} - \\sum E_{\\text{生成}} = (945 + 3\\times 436) - (6\\times 391) = 2253 - 2346 = -93\\,\\mathrm{kJ}"
        },
        {
          text: "生成エンタルピーは目的物質 1 mol の生成あたりの値なので、2 mol 分の ΔH を 2 で割る。",
          math: "\\Delta_f H(\\mathrm{NH_3, g}) = \\frac{-93}{2} = -46.5\\,\\mathrm{kJ/mol}"
        },
        {
          text: "ΔS の単位を kJ/(K·mol) にそろえて ΔS = −0.200 kJ/(K·mol) とし、300 K・600 K の ΔG° と標準状態で正方向が有利となる条件 ΔG° < 0 の温度範囲を求める。",
          math: "\\Delta G^{\\circ}(300\\,\\mathrm{K}) = -93 - 300(-0.200) = -33\\,\\mathrm{kJ/mol} < 0 \\\\ \\Delta G^{\\circ}(600\\,\\mathrm{K}) = -93 - 600(-0.200) = +27\\,\\mathrm{kJ/mol} > 0 \\\\ -93 + 0.200\\,T < 0 \\implies T < \\frac{93}{0.200} = 465\\,\\mathrm{K}"
        }
      ],
      answer: "(1) ΔH ≈ −93 kJ（N₂ 1 mol が反応するとき）、Δ_f H ≈ −46.5 kJ/mol、(2) ΔG° は 300 K で約 −33 kJ/mol、600 K で約 +27 kJ/mol。標準状態で正方向が有利な範囲は T < 465 K。この近似モデルでは T = 465 K で ΔG° = 0。",
      related: [
        "chemistry-hess",
        "chemistry-average-bond-enthalpy",
        "chemistry-gibbs-free-energy"
      ]
    },
    {
      id: "exam-chemistry-05",
      subject: "chemistry",
      course: "chemistry-course",
      unit: "電池と電気分解",
      difficulty: "standard",
      title: "直列電解槽における金属析出量と陽極発生気体の合計体積",
      question: "白金電極を用いた 2 つの電解槽 A（十分量の AgNO₃ 水溶液）と電解槽 B（十分量の CuSO₄ 水溶液）を直列につなぎ、一定の電流 0.965 A で 2000 s 間電気分解した。ファラデー定数 F = 9.65 × 10⁴ C/mol、原子量 Ag = 108、Cu = 63.5、0 ℃・1 atmの理想気体のモル体積を 22.4 L/mol とするとき、(1) 槽 A の陰極に析出した銀の質量、(2) 槽 B の陰極に析出した銅の質量、(3) 両槽の陽極で発生した酸素 O₂ の0 ℃・1 atmでの合計体積を求めよ。",
      givenMath: "Q = I t, \\qquad n(\\mathrm{e^-}) = \\frac{Q}{F}",
      steps: [
        {
          text: "直列接続なので両槽に同じ電気量 Q が流れる。流れた電子の物質量 n(e⁻) をファラデーの法則から求める。",
          math: "Q = 0.965 \\times 2000 = 1930\\,\\mathrm{C}, \\qquad n(\\mathrm{e^-}) = \\frac{1930}{9.65\\times 10^4} = 0.0200\\,\\mathrm{mol}"
        },
        {
          text: "槽 A・槽 B の陰極半反応式から、それぞれ析出する銀と銅の質量を求める。",
          math: "\\mathrm{Ag^+} + \\mathrm{e^-} \\to \\mathrm{Ag}: \\quad m(\\mathrm{Ag}) = 0.0200 \\times 108 = 2.16\\,\\mathrm{g} \\\\ \\mathrm{Cu^{2+}} + 2\\,\\mathrm{e^-} \\to \\mathrm{Cu}: \\quad m(\\mathrm{Cu}) = \\frac{0.0200}{2} \\times 63.5 = 0.635\\,\\mathrm{g}"
        },
        {
          text: "白金陽極で NO₃⁻・SO₄²⁻ は酸化されず水が酸化される。各槽で e⁻ の 1/4 倍の O₂ が発生するため、2 槽分の合計物質量から0 ℃・1 atmでの体積を求める。",
          math: "2\\,\\mathrm{H_2O} \\to \\mathrm{O_2} + 4\\,\\mathrm{H^+} + 4\\,\\mathrm{e^-} \\\\ n_{\\text{合計}}(\\mathrm{O_2}) = 2 \\times \\frac{0.0200}{4} = 0.0100\\,\\mathrm{mol}, \\quad V(\\mathrm{O_2}) = 0.0100 \\times 22.4 = 0.224\\,\\mathrm{L}\\ (224\\,\\mathrm{mL})"
        }
      ],
      answer: "(1) 2.16 g、(2) 0.635 g、(3) 0.224 L（224 mL）",
      related: [
        "chemistry-faraday",
        "chemistry-redox-electron-accounting",
        "chemistry-gas-molar-volume",
        "chemistry-stoichiometry"
      ]
    },
    {
      id: "exam-chemistry-06",
      subject: "chemistry",
      course: "chemistry-course",
      unit: "電離平衡・溶解度積",
      difficulty: "advanced",
      title: "酢酸水溶液の電離度・半中和緩衝液の pH と強酸添加後の緩衝作用",
      question: "25 ℃ における酢酸 CH₃COOH の電離定数を K_a = 2.0 × 10⁻⁵ mol/L、log₁₀ 2 = 0.30、log₁₀ 3 = 0.48 とする。(1) 0.050 mol/L 酢酸水溶液 100 mL の電離度 α と pH を求めよ（α ≪ 1 と近似してよい）。(2) この酢酸水溶液 100 mL に 0.10 mol/L 水酸化ナトリウム水溶液 25 mL を加えた混合溶液の pH を求めよ。(3) さらに (2) の溶液に、体積変化が無視できる少量の塩化水素ガス 5.0 × 10⁻⁴ mol を溶かした後の pH を求めよ。",
      givenMath: "K_a = \\frac{[\\mathrm{H^+}][\\mathrm{CH_3COO^-}]}{[\\mathrm{CH_3COOH}]} = 2.0\\times 10^{-5}\\,\\mathrm{mol/L}",
      steps: [
        {
          text: "(1) オストワルトの希釈律の近似式 α ≈ √(K_a / c) から電離度 α を求め、α ≤ 0.05 を確認して [H⁺] = cα と pH を計算する。",
          math: "\\alpha \\approx \\sqrt{\\frac{2.0\\times 10^{-5}}{0.050}} = \\sqrt{4.0\\times 10^{-4}} = 2.0\\times 10^{-2} \\\\ [\\mathrm{H^+}] = 0.050 \\times 2.0\\times 10^{-2} = 1.0\\times 10^{-3}\\,\\mathrm{mol/L} \\implies \\mathrm{pH} = 3.0"
        },
        {
          text: "(2) 中和後の CH₃COOH と CH₃COO⁻ の物質量を求め、緩衝液の式に代入する。体積 V は分子・分母で相殺されるため物質量比をそのまま使える。",
          math: "n_0(\\mathrm{CH_3COOH}) = 5.0\\times 10^{-3}\\,\\mathrm{mol}, \\quad n(\\mathrm{NaOH}) = 2.5\\times 10^{-3}\\,\\mathrm{mol} \\\\ n(\\mathrm{CH_3COOH}) = 2.5\\times 10^{-3}\\,\\mathrm{mol}, \\quad n(\\mathrm{CH_3COO^-}) = 2.5\\times 10^{-3}\\,\\mathrm{mol} \\\\ [\\mathrm{H^+}] = K_a\\frac{n(\\mathrm{CH_3COOH})}{n(\\mathrm{CH_3COO^-})} = 2.0\\times 10^{-5}\\,\\mathrm{mol/L} \\implies \\mathrm{pH} = 5 - \\log_{10} 2 = 4.70"
        },
        {
          text: "(3) 加えた強酸の H⁺（0.50 × 10⁻³ mol）はほぼ完全に CH₃COO⁻ と反応して CH₃COOH に変わる。新しい物質量比から pH を求める。",
          math: "n'(\\mathrm{CH_3COOH}) = 3.0\\times 10^{-3}\\,\\mathrm{mol}, \\quad n'(\\mathrm{CH_3COO^-}) = 2.0\\times 10^{-3}\\,\\mathrm{mol} \\\\ [\\mathrm{H^+}] = 2.0\\times 10^{-5}\\times\\frac{3.0}{2.0} = 3.0\\times 10^{-5}\\,\\mathrm{mol/L} \\implies \\mathrm{pH} = 5 - \\log_{10} 3 = 4.52"
        }
      ],
      answer: "(1) α = 0.020、pH = 3.0、(2) pH = 4.70、(3) pH = 4.52（強酸を加えても ΔpH = −0.18 に抑えられる）",
      related: [
        "chemistry-ostwald-dilution",
        "chemistry-weak-acid",
        "chemistry-buffer-ph",
        "chemistry-ph",
        "chemistry-neutralization-equivalence"
      ]
    },
    {
      id: "exam-chemistry-07",
      subject: "chemistry",
      course: "chemistry-course",
      unit: "電離平衡・溶解度積",
      difficulty: "advanced",
      title: "溶解度積を用いた AgCl と Ag₂CrO₄ の分別沈殿（モール法の原理）",
      question: "25 ℃ において、Cl⁻ 0.010 mol/L と CrO₄²⁻ 0.010 mol/L を含む混合水溶液に、体積変化が無視できる少量の AgNO₃ を少しずつ加えていく。溶解度積を K_sp(AgCl) = 1.8 × 10⁻¹⁰ (mol/L)²、K_sp(Ag₂CrO₄) = 4.0 × 10⁻¹² (mol/L)³ とするとき、(1) 先に沈殿し始めるのは AgCl と Ag₂CrO₄ のどちらか、各々の沈殿開始時の [Ag⁺] を示して答えよ。(2) 2 番目の沈殿が生じ始めるとき、水溶液中に残っている最初の陰イオンの濃度 [mol/L] と、元の濃度の何 % が沈殿として除かれたかを求めよ。",
      givenMath: "K_{\\mathrm{sp}}(\\mathrm{AgCl}) = [\\mathrm{Ag^+}][\\mathrm{Cl^-}], \\qquad K_{\\mathrm{sp}}(\\mathrm{Ag_2CrO_4}) = [\\mathrm{Ag^+}]^2[\\mathrm{CrO_4^{2-}}]",
      steps: [
        {
          text: "(1) それぞれの溶解度積の式に [Cl⁻] = 0.010、[CrO₄²⁻] = 0.010 を代入し、沈殿が生じ始める最小の [Ag⁺] を比較する。Ag₂CrO₄ は [Ag⁺] の 2 乗である点に注意する。",
          math: "[\\mathrm{Ag^+}]_{\\mathrm{AgCl}} = \\frac{1.8\\times 10^{-10}}{1.0\\times 10^{-2}} = 1.8\\times 10^{-8}\\,\\mathrm{mol/L} \\\\ [\\mathrm{Ag^+}]_{\\mathrm{Ag_2CrO_4}} = \\sqrt{\\frac{4.0\\times 10^{-12}}{1.0\\times 10^{-2}}} = \\sqrt{4.0\\times 10^{-10}} = 2.0\\times 10^{-5}\\,\\mathrm{mol/L}"
        },
        {
          text: "1.8 × 10⁻⁸ < 2.0 × 10⁻⁵ より、より低い [Ag⁺] でイオン積が K_sp に達する AgCl（白色）が先に沈殿する。",
          math: "[\\mathrm{Ag^+}]_{\\mathrm{AgCl}} < [\\mathrm{Ag^+}]_{\\mathrm{Ag_2CrO_4}}"
        },
        {
          text: "(2) Ag₂CrO₄（赤褐色）が沈殿し始める瞬間は [Ag⁺] = 2.0 × 10⁻⁵ mol/L であり、AgCl も溶解平衡を保っている。残存 [Cl⁻] と沈殿除去率を求める。",
          math: "[\\mathrm{Cl^-}]_{\\text{残}} = \\frac{1.8\\times 10^{-10}}{2.0\\times 10^{-5}} = 9.0\\times 10^{-6}\\,\\mathrm{mol/L} \\\\ \\text{除去率} = \\left(1 - \\frac{9.0\\times 10^{-6}}{1.0\\times 10^{-2}}\\right)\\times 100\\% = (1 - 0.00090)\\times 100\\% = 99.91\\%"
        }
      ],
      answer: "(1) AgCl が先に沈殿（AgCl：1.8 × 10⁻⁸ mol/L、Ag₂CrO₄：2.0 × 10⁻⁵ mol/L）、(2) 残存 [Cl⁻] = 9.0 × 10⁻⁶ mol/L、除去率 99.91%（約 99.9%）",
      related: [
        "chemistry-ksp-saturation",
        "chemistry-ksp-solubility-common-ion",
        "chemistry-chloride-ion-precipitate",
        "chemistry-molarity"
      ]
    },
    {
      id: "exam-chemistry-08",
      subject: "chemistry",
      course: "chemistry-course",
      unit: "脂肪族炭化水素・酸素化合物",
      difficulty: "advanced",
      title: "元素分析・気体状態方程式・不飽和度と加水分解反応によるエステルの構造決定",
      question: "C, H, O のみからなる鎖状エステル A の構造決定のため次の実験を行った。原子量 H = 1.0, C = 12, O = 16、気体定数 R = 8.30 × 10³ Pa·L/(K·mol) とする。実験1：A 44.0 mg を完全燃焼させたところ、CO₂ 88.0 mg と H₂O 36.0 mg が生じた。実験2：A 0.440 g を容積 0.332 L の容器に入れ 127 ℃ で完全に気化させたところ、圧力は 5.00 × 10⁴ Pa であった。実験3：A を希硫酸で加水分解するとカルボン酸 B とアルコール C が生じた。B は銀鏡反応を示し、C を穏やかに酸化して得られる化合物 D は銀鏡反応を示さず、ヨードホルム反応を示した。(1) A の組成式・分子式・不飽和度を求めよ。(2) A の構造式と名称を答えよ。",
      givenMath: "M = \\frac{wRT}{PV}, \\qquad U = \\frac{2n_{\\mathrm{C}} + 2 - n_{\\mathrm{H}}}{2}",
      steps: [
        {
          text: "実験 1 の CO₂・H₂O の質量から試料中の C, H, O の質量と物質量比を求め、組成式を決定する。",
          math: "m(\\mathrm{C}) = 88.0\\times\\frac{12}{44}=24.0\\,\\mathrm{mg},\\quad m(\\mathrm{H}) = 36.0\\times\\frac{2.0}{18}=4.0\\,\\mathrm{mg},\\quad m(\\mathrm{O}) = 44.0 - 28.0 = 16.0\\,\\mathrm{mg} \\\\ \\mathrm{C:H:O} = \\frac{24.0}{12}:\\frac{4.0}{1.0}:\\frac{16.0}{16} = 2:4:1 \\implies \\text{組成式 } \\mathrm{C_2H_4O}\\ (\\text{式量 } 44)"
        },
        {
          text: "実験 2 に理想気体の状態方程式を適用して分子量 M を求め、組成式量と比較して分子式と不飽和度 U を決定する。",
          math: "M = \\frac{0.440 \\times 8.30\\times 10^3 \\times (127+273)}{5.00\\times 10^4 \\times 0.332} = 88.0 \\\\ \\frac{88.0}{44} = 2 \\implies \\text{分子式 } \\mathrm{C_4H_8O_2}, \\qquad U = \\frac{2\\times 4 + 2 - 8}{2} = 1"
        },
        {
          text: "実験 3 より、銀鏡反応を示すカルボン酸 B はギ酸 HCOOH（C1）のみ。残る C3 のアルコール C の酸化生成物 D が銀鏡反応陰性（ケトン）かつヨードホルム反応陽性なので、D はアセトン CH₃COCH₃、C は 2-プロパノール CH₃CH(OH)CH₃ と決まる。",
          math: "\\mathrm{HCOOH} + \\mathrm{CH_3CH(OH)CH_3} \\rightleftharpoons \\mathrm{HCOOCH(CH_3)_2} + \\mathrm{H_2O}"
        }
      ],
      answer: "(1) 組成式：C₂H₄O、分子式：C₄H₈O₂、不飽和度：1、(2) HCOOCH(CH₃)₂（ギ酸イソプロピル／ギ酸 1-メチルエチル）",
      related: [
        "chemistry-combustion-elemental-analysis",
        "chemistry-empirical-formula",
        "chemistry-ideal-gas",
        "chemistry-degree-of-unsaturation",
        "chemistry-alcohol-oxidation-accounting",
        "chemistry-esterification-equilibrium"
      ]
    },
    {
      id: "exam-chemistry-09",
      subject: "chemistry",
      course: "chemistry-course",
      unit: "高分子・糖・タンパク質・繊維",
      difficulty: "advanced",
      title: "PET の縮合重合における限定反応物・収率・平均重合度と脱離水質量",
      question: "テレフタル酸 C₆H₄(COOH)₂（分子量 166）83.0 g とエチレングリコール HOCH₂CH₂OH（分子量 62.0）37.2 g を縮合重合させ、ポリエチレンテレフタレート（PET）76.8 g を得た。原子量 H = 1.0, C = 12, O = 16 とし、高分子末端基の質量は無視できるものとする。(1) PET の繰り返し単位の式量、理論収量 [g]、および収率 [%] を求めよ。(2) 得られた PET の平均分子量が 2.88 × 10⁴ のとき、平均重合度 n を求めよ。(3) PET 76.8 g の生成に伴い脱離した水 H₂O（分子量 18.0）の質量は何 g か。",
      givenMath: "n\\,\\mathrm{C_6H_4(COOH)_2} + n\\,\\mathrm{HOCH_2CH_2OH} \\longrightarrow \\mathrm{[-OC\\text{-}C_6H_4\\text{-}CO\\text{-}O\\text{-}CH_2CH_2\\text{-}O-]}_n + 2n\\,\\mathrm{H_2O}",
      steps: [
        {
          text: "(1) 繰り返し単位の式量は両単量体の分子量の和から脱離する H₂O 2 分子分を引いて求める。各単量体の物質量を比較して限定反応物を決める。",
          math: "M_{\\text{単位}} = 166 + 62.0 - 2\\times 18.0 = 192 \\\\ n(\\text{テレフタル酸}) = \\frac{83.0}{166} = 0.500\\,\\mathrm{mol} < n(\\text{エチレングリコール}) = \\frac{37.2}{62.0} = 0.600\\,\\mathrm{mol}"
        },
        {
          text: "限定反応物であるテレフタル酸 0.500 mol から理論収量と収率を求める。",
          math: "m_{\\text{理論}} = 0.500 \\times 192 = 96.0\\,\\mathrm{g}, \\qquad \\text{収率} = \\frac{76.8}{96.0}\\times 100\\% = 80.0\\%"
        },
        {
          text: "(2) 平均分子量を繰り返し単位の式量で割って平均重合度 n を求める。(3) 実際に生成した繰り返し単位の物質量の 2 倍が脱離した水の物質量となる。",
          math: "n = \\frac{2.88\\times 10^4}{192} = 150 \\\\ n_{\\text{単位}} = \\frac{76.8}{192} = 0.400\\,\\mathrm{mol} \\implies m(\\mathrm{H_2O}) = (2\\times 0.400)\\times 18.0 = 14.4\\,\\mathrm{g}"
        }
      ],
      answer: "(1) 繰り返し単位の式量：192、理論収量：96.0 g、収率：80.0%、(2) 平均重合度：150、(3) 14.4 g",
      related: [
        "chemistry-pet-condensation-mass",
        "chemistry-limiting-reactant",
        "chemistry-reaction-yield",
        "chemistry-stoichiometry"
      ]
    }
  );
}

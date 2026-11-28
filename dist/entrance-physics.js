"use strict";
{
  globalThis.FormulaData = globalThis.FormulaData || [];
  globalThis.FormulaExamQuestions = globalThis.FormulaExamQuestions || [];

  const formulas = [
    // =========================================================================
    // Part 2A: 高校「物理」残り30公式（電磁気・原子・物理学と未来）
    // =========================================================================

    // --- 電場・電位・コンデンサー（2件） ---
    {
      id: "physics-capacitor-dielectric",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "電場・電位・コンデンサー",
      title: "誘電体を挿入したコンデンサーの電気容量",
      formula: "C = \\varepsilon_r C_0 = \\varepsilon_r \\varepsilon_0 \\frac{S}{d}",
      summary: "平行板コンデンサーの極板間を比誘電率 ε_r の誘電体で満たすと、誘電分極によって内部電場が 1/ε_r 倍に弱まり、電気容量は ε_r 倍になる。",
      conditions: "C：誘電体挿入後の電気容量 [F]、C₀：真空時の電気容量 [F]、ε_r：比誘電率（無次元、ε_r ≥ 1）、ε₀：真空の誘電率 [F/m]、S：極板面積 [m²]、d：極板間隔 [m]。極板間にすき間なく一様に挿入した場合。",
      steps: [
        {
          text: "極板に電気量 ±Q を与えると、真空時の内部電場はガウスの法則より E₀ = Q / (ε₀ S) である。",
          math: "E_0 = \\frac{Q}{\\varepsilon_0 S}"
        },
        {
          text: "誘電体を挿入すると誘電分極により表面に逆符号の分極電荷が現れ、内部の電場は 1/ε_r 倍に弱まる。",
          math: "E = \\frac{E_0}{\\varepsilon_r} = \\frac{Q}{\\varepsilon_r \\varepsilon_0 S}"
        },
        {
          text: "極板間の電位差は V = Ed なので、電気容量 C = Q/V を計算すると ε_r 倍になる。",
          math: "V = Ed = \\frac{Qd}{\\varepsilon_r \\varepsilon_0 S} \\implies C = \\frac{Q}{V} = \\varepsilon_r \\varepsilon_0 \\frac{S}{d} = \\varepsilon_r C_0"
        },
        {
          text: "極板間の一部だけ誘電体を入れる場合は、極板に平行な境界なら直列接続、垂直な境界なら並列接続の合成容量として扱う。",
          math: "\\frac{1}{C_{\\text{直}}} = \\frac{1}{C_1} + \\frac{1}{C_2},\\quad C_{\\text{並}} = C_1 + C_2"
        }
      ],
      example: {
        question: "真空時の電気容量が C₀ = 6.0 μF の平行板コンデンサーの極板間に、厚さ d/2・比誘電率 ε_r = 3.0 の誘電体板を極板に平行に挿入したときの電気容量 C を求めよ。",
        math: "C_1 = \\varepsilon_0 \\frac{S}{d/2} = 2C_0 = 12\\,\\mu\\text{F},\\quad C_2 = \\varepsilon_r \\varepsilon_0 \\frac{S}{d/2} = 2\\varepsilon_r C_0 = 36\\,\\mu\\text{F}\\\\ \\frac{1}{C} = \\frac{1}{12} + \\frac{1}{36} = \\frac{4}{36} = \\frac{1}{9.0} \\implies C = 9.0\\,\\mu\\text{F}",
        answer: "9.0 μF"
      },
      keywords: "コンデンサー 誘電体 比誘電率 誘電分極 電気容量 平行板 直列 並列",
      curriculumNote: "高校「物理」の電磁気で、電池を接続したまま（V一定）か切り離したか（Q一定）によるエネルギー変化と併せて頻出。"
    },
    {
      id: "physics-rc-time-constant",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "電場・電位・コンデンサー",
      title: "RC回路の充放電と時定数",
      formula: "q(t) = CE\\left(1 - e^{-t/(RC)}\\right),\\quad \\tau = RC",
      summary: "抵抗 R とコンデンサー C の直列回路を起電力 E の電源につなぐと、電荷 q(t) は時定数 τ = RC の目安で指数関数的に最終値 CE へ近づく。",
      conditions: "q(t)：時刻 t におけるコンデンサーの電気量 [C]、C：電気容量 [F]、R：電気抵抗 [Ω]、E：電源の起電力 [V]、τ = RC：時定数 [s]。t = 0 で未充電（q(0) = 0）の状態から充電を始める場合。",
      steps: [
        {
          text: "充電中の時刻 t で流れる電流を I = dq/dt とすると、キルヒホッフの第2法則より回路方程式が成り立つ。",
          math: "E = R\\frac{dq}{dt} + \\frac{q}{C}"
        },
        {
          text: "変数分離して t = 0 で q = 0 の初期条件のもとで積分する。",
          math: "\\int_0^q \\frac{dq'}{CE - q'} = \\int_0^t \\frac{dt'}{RC} \\implies -\\ln\\frac{CE - q}{CE} = \\frac{t}{RC}"
        },
        {
          text: "q(t) について解き、電流 I(t) = dq/dt も求める。放電時は q(t) = Q₀ e^(-t/(RC)) となる。",
          math: "q(t) = CE\\left(1 - e^{-t/(RC)}\\right),\\quad I(t) = \\frac{E}{R}e^{-t/(RC)}"
        },
        {
          text: "t = τ = RC のとき充電率は 1 − e⁻¹ ≈ 63.2% に達し、回路の応答の速さを特徴づける。",
          math: "\\tau = RC\\quad [\\Omega\\cdot\\text{F} = \\text{s}]"
        }
      ],
      example: {
        question: "R = 2.0 kΩ の抵抗と C = 50 μF の未充電コンデンサーを起電力 E = 10 V の電源に直列接続した。時定数 τ、スイッチを閉じた直後の電流 I₀、十分時間が経った後の電気量 Q を求めよ。",
        math: "\\tau = RC = (2.0 \\times 10^3)(50 \\times 10^{-6}) = 0.10\\,\\text{s}\\\\ I_0 = \\frac{E}{R} = \\frac{10}{2.0 \\times 10^3} = 5.0 \\times 10^{-3}\\,\\text{A},\\quad Q = CE = (50 \\times 10^{-6})(10) = 5.0 \\times 10^{-4}\\,\\text{C}",
        answer: "τ = 0.10 s、I₀ = 5.0 mA（5.0×10⁻³ A）、Q = 5.0×10⁻⁴ C"
      },
      keywords: "RC回路 過渡現象 充電 放電 時定数 指数関数 コンデンサー 微分方程式",
      curriculumNote: "スイッチ投入直後はコンデンサーが導線、十分時間後は断線とみなせる性質は入試回路問題の定石。"
    },

    // --- 直流回路・半導体（3件） ---
    {
      id: "physics-kirchhoff-laws",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "直流回路・半導体",
      title: "キルヒホッフの法則（電流則・電圧則）",
      formula: "\\sum I_{\\text{in}} = \\sum I_{\\text{out}},\\quad \\sum E = \\sum RI",
      summary: "複雑な直流回路でも、分岐点での電荷保存（第1法則）と閉回路一周の電位の一意性（第2法則）を連立すればすべての電流と電位が求まる。",
      conditions: "I_in, I_out：分岐点に流れ込む・流れ出す電流 [A]、E：閉回路をたどる向きに沿った起電力の代数和 [V]、RI：同じ向きに沿った抵抗での電圧降下の代数和 [V]。定常電流の直流回路で成り立つ。",
      steps: [
        {
          text: "【第1法則（電流則）】分岐点に電荷はたまらないため、流入電流の和と流出電流の和は等しい。",
          math: "\\sum I_{\\text{in}} = \\sum I_{\\text{out}}"
        },
        {
          text: "【第2法則（電圧則）】任意の閉回路を一周して元の点に戻ると電位は元に戻るため、起電力の総和と電圧降下の総和は等しい。",
          math: "\\sum E = \\sum RI"
        },
        {
          text: "未知電流を仮の向きに置き、独立な分岐点と閉回路について連立一次方程式を解く。解が負なら実際の電流は仮定と逆向きである。",
          math: "I < 0 \\implies \\text{実際の電流は仮定した向きと逆}"
        }
      ],
      example: {
        question: "起電力 E₁ = 12 V（直列抵抗 R₁ = 2.0 Ω）の枝と、起電力 E₂ = 6.0 V（直列抵抗 R₂ = 2.0 Ω）の枝を並列につなぎ、共通の抵抗 R₃ = 4.0 Ω に接続した。E₁, E₂ から流れ出す向きを正とする電流 I₁, I₂ と R₃ を流れる電流 I₃ を求めよ。",
        math: "I_3 = I_1 + I_2\\\\ \\begin{cases} 12 = 2.0 I_1 + 4.0(I_1 + I_2) \\implies 3I_1 + 2I_2 = 6 \\\\ 6.0 = 2.0 I_2 + 4.0(I_1 + I_2) \\implies 2I_1 + 3I_2 = 3 \\end{cases}\\\\ \\implies I_1 = 2.4\\,\\text{A},\\quad I_2 = -0.60\\,\\text{A},\\quad I_3 = 1.8\\,\\text{A}",
        answer: "I₁ = 2.4 A、I₂ = −0.60 A（E₂ へ 0.60 A が逆流）、I₃ = 1.8 A"
      },
      keywords: "キルヒホッフの法則 第1法則 第2法則 閉回路 分岐点 直流回路 連立方程式",
      curriculumNote: "複雑な回路網・コンデンサーを含む回路・RL回路など、高校電磁気のあらゆる回路解析の基礎となる。"
    },
    {
      id: "physics-battery-internal-resistance",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "直流回路・半導体",
      title: "電池の起電力・内部抵抗と端子電圧",
      formula: "V = E - rI",
      summary: "実際の電池には内部抵抗 r があり、電流 I を流すと内部で rI だけ電圧降下が生じるため、端子電圧 V は起電力 E より小さくなる。",
      conditions: "V：電池の端子電圧 [V]、E：電池の起電力（開放電圧）[V]、r：内部抵抗 [Ω]、I：電池から流れ出す電流 [A]。外部抵抗 R をつないだとき I = E/(R + r)。",
      steps: [
        {
          text: "電池を理想電源 E と内部抵抗 r の直列接続とみなし、外部抵抗 R をつないだ閉回路にキルヒホッフの第2法則を適用する。",
          math: "E = rI + RI = (R + r)I \\implies I = \\frac{E}{R + r}"
        },
        {
          text: "外部抵抗にかかる電圧が電池の端子電圧 V = RI なので、E − rI と表せる。",
          math: "V = RI = E - rI"
        },
        {
          text: "外部抵抗の消費電力 P = RI² = E² R / (R + r)² は、R = r のとき最大値 E² / (4r) をとる（最大電力供給の条件）。",
          math: "P = \\frac{E^2 R}{(R + r)^2} = \\frac{E^2}{(\\sqrt{R} - r/\\sqrt{R})^2 + 4r} \\le \\frac{E^2}{4r}"
        }
      ],
      example: {
        question: "起電力 E = 6.0 V、内部抵抗 r = 1.0 Ω の電池に R = 5.0 Ω の抵抗をつないだときの電流 I と端子電圧 V を求めよ。",
        math: "I = \\frac{E}{R + r} = \\frac{6.0}{5.0 + 1.0} = 1.0\\,\\text{A}\\\\ V = E - rI = 6.0 - 1.0 \\times 1.0 = 5.0\\,\\text{V}",
        answer: "I = 1.0 A、V = 5.0 V"
      },
      keywords: "起電力 内部抵抗 端子電圧 電池 最大電力 直流回路",
      curriculumNote: "V-I グラフの切片が起電力 E、傾きの大きさが内部抵抗 r を与える実験問題として共通テストでよく出題される。"
    },
    {
      id: "physics-semiconductor-diode",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "直流回路・半導体",
      title: "非オーム抵抗・ダイオードの特性曲線と動作点",
      formula: "I = -\\frac{1}{R}V + \\frac{E}{R},\\quad I = f(V)",
      summary: "豆電球や半導体ダイオードのようにオームの法則に従わない素子は、素子の I-V 特性曲線と回路方程式の直線（負荷線）との交点から動作点を求める。",
      conditions: "E：電源の起電力 [V]、R：直列に接続された既知抵抗 [Ω]、V：非直線素子にかかる電圧 [V]、I：素子を流れる電流 [A]、f(V)：素子の電圧-電流特性曲線。",
      steps: [
        {
          text: "起電力 E の電源に抵抗 R と非直線素子（ダイオードや電球）を直列につなぎ、キルヒホッフの第2法則を立てる。",
          math: "E = V + RI"
        },
        {
          text: "I を V の一次関数として表すと、V 切片が E、I 切片が E/R、傾きが −1/R の直線（負荷線）が得られる。",
          math: "I = -\\frac{1}{R}V + \\frac{E}{R}"
        },
        {
          text: "素子の特性曲線 I = f(V) のグラフ上にこの負荷線を描き、交点 (V, I) を読み取ることで回路の動作点が決まる。",
          math: "f(V) = -\\frac{1}{R}V + \\frac{E}{R}"
        }
      ],
      example: {
        question: "あるダイオードを起電力 E = 5.0 V の電源と抵抗 R = 100 Ω に順方向で直列接続した。特性曲線と負荷線の交点を調べたところ、電圧 V = 1.0 V の点で一致した。このとき回路に流れる電流 I とダイオードの消費電力 P を求めよ。",
        math: "I = \\frac{E - V}{R} = \\frac{5.0 - 1.0}{100} = 0.040\\,\\text{A} = 40\\,\\text{mA}\\\\ P = VI = 1.0 \\times 0.040 = 0.040\\,\\text{W}",
        answer: "I = 40 mA（0.040 A）、P = 0.040 W"
      },
      keywords: "非オーム抵抗 ダイオード 半導体 特性曲線 負荷線 動作点 整流作用 pn接合",
      curriculumNote: "電球の非直線抵抗やダイオードの整流回路を図式解法（負荷線）で解く問題は入試の定番テーマ。"
    },

    // --- 磁場・電磁誘導・交流（12件） ---
    {
      id: "physics-magnetic-field-current",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "磁場・電磁誘導・交流",
      title: "電流がつくる磁場（直線・円形・ソレノイド）",
      formula: "H_{\\text{直線}} = \\frac{I}{2\\pi r},\\quad H_{\\text{円}} = \\frac{I}{2r},\\quad H_{\\text{ソ}} = nI",
      summary: "電流の周囲には右ねじの法則に従う磁場が生じ、無限長直線電流・円形電流の中心・無限長ソレノイド内部でそれぞれ簡潔な式で与えられる。",
      conditions: "H：磁場の強さ [A/m]、I：電流 [A]、r：直線電流からの距離または円形コイルの半径 [m]、n：ソレノイドの単位長さあたりの巻数 [巻/m]。磁束密度は透磁率 μ を用いて B = μH [T]。",
      steps: [
        {
          text: "無限に長い直線電流 I から距離 r の点では、円周 2πr に沿って一様な磁場が右ねじの向きに生じる。",
          math: "H_{\\text{直線}} = \\frac{I}{2\\pi r},\\quad B = \\frac{\\mu I}{2\\pi r}"
        },
        {
          text: "半径 r の1回巻き円形コイルに電流 I を流すと、中心の磁場はコイル面に垂直な向きに次の大きさとなる（N回巻きなら N 倍）。",
          math: "H_{\\text{円}} = \\frac{I}{2r}\\quad \\left(N\\text{回巻き}: H = \\frac{NI}{2r}\\right)"
        },
        {
          text: "単位長さあたり n 回巻いた十分長いソレノイド内部では、軸に平行な一様磁場ができる。",
          math: "H_{\\text{ソ}} = nI,\\quad B = \\mu nI"
        }
      ],
      example: {
        question: "十分に長い直線導線に I = 4.0 A の電流が流れているとき、導線から r = 0.10 m 離れた点の磁場の強さ H₁ と、n = 500 巻/m の長いソレノイドに I = 2.0 A を流したときの内部の磁場の強さ H₂ を求めよ。",
        math: "H_1 = \\frac{4.0}{2\\pi \\times 0.10} = \\frac{20}{\\pi} \\approx 6.4\\,\\text{A/m}\\\\ H_2 = nI = 500 \\times 2.0 = 1.0 \\times 10^3\\,\\text{A/m}",
        answer: "H₁ ≈ 6.4 A/m、H₂ = 1.0×10³ A/m"
      },
      keywords: "電流のつくる磁場 右ねじの法則 直線電流 円形電流 ソレノイド 磁束密度 透磁率",
      curriculumNote: "複数の電流がつくる磁場の重ね合わせや、平行2導線間に働く力の導出の出発点となる。"
    },
    {
      id: "physics-magnetic-force-wire",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "磁場・電磁誘導・交流",
      title: "電流が磁場から受ける力（アンペールの力）",
      formula: "F = IBl\\sin\\theta",
      summary: "磁束密度 B の磁場中に置かれた長さ l の導線に電流 I が流れると、電流と磁場の両方に垂直な向きに大きさ IBl sinθ の力を受ける。",
      conditions: "F：電流が磁場から受ける力の大きさ [N]、I：電流 [A]、B：磁束密度の大きさ [T]、l：磁場中の導線の長さ [m]、θ：電流の向きと磁束密度の向きがなす角。向きはフレミングの左手の法則に従う。",
      steps: [
        {
          text: "導線内の自由電子1個（電荷 −e、平均の速さ v）が磁場から受けるローレンツ力の大きさは evB sinθ である。",
          math: "f = evB\\sin\\theta"
        },
        {
          text: "断面積 S、単位体積あたりの自由電子数を n とすると、長さ l の導線内の総電子数は N = nSl であり、電流は I = en v S で表される。",
          math: "N = nSl,\\quad I = envS"
        },
        {
          text: "全電子が受ける力の合力 F = Nf を I で書き換えると、アンペールの力が導かれる。",
          math: "F = (nSl)(evB\\sin\\theta) = (envS)Bl\\sin\\theta = IBl\\sin\\theta"
        }
      ],
      example: {
        question: "磁束密度 B = 0.40 T の一様な磁場と 30° の角をなす向きに置かれた長さ l = 0.50 m の直線導線に、I = 3.0 A の電流を流したとき、導線が受ける力の大きさ F を求めよ。",
        math: "F = IBl\\sin\\theta = 3.0 \\times 0.40 \\times 0.50 \\times \\sin 30^\\circ = 0.60 \\times 0.50 = 0.30\\,\\text{N}",
        answer: "0.30 N"
      },
      keywords: "アンペールの力 電磁力 フレミングの左手の法則 磁束密度 電流 導体棒",
      curriculumNote: "平行電流間の引力・斥力や、レール上を動く導体棒の運動方程式を立てる際の必須公式。"
    },
    {
      id: "physics-lorentz-force",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "磁場・電磁誘導・交流",
      title: "ローレンツ力",
      formula: "f = |q|vB\\sin\\theta,\\quad \\vec{F} = q\\left(\\vec{E} + \\vec{v} \\times \\vec{B}\\right)",
      summary: "電場 E と磁場 B の中を速度 v で運動する電荷 q の粒子が受ける力。磁場による力は常に速度に垂直なため仕事をしない。",
      conditions: "f：磁気ローレンツ力の大きさ [N]、q：粒子の電気量 [C]、v：速さ [m/s]、B：磁束密度 [T]、θ：速度と磁場のなす角、E：電場 [V/m]。負電荷（電子など）の向きは正電荷と逆になる。",
      steps: [
        {
          text: "電流の定義 I = qv/l をアンペールの力 F = IBl sinθ に適用すると、単一の荷電粒子が磁場から受ける力の大きさが得られる。",
          math: "f = \\left(\\frac{|q|v}{l}\\right)Bl\\sin\\theta = |q|vB\\sin\\theta"
        },
        {
          text: "磁場による力 q(v × B) は速度ベクトル v と常に直交するため、運動エネルギーを変化させず進行方向のみを曲げる。",
          math: "\\vec{F}_B \\cdot \\vec{v} = 0 \\implies \\text{磁場は仕事をしない}"
        },
        {
          text: "電場 E も同時に存在する場合、静電気力 qE との合力が一般のローレンツ力となる。直交電磁場では qE = qvB で粒子が直進する（速度選択器）。",
          math: "\\vec{F} = q\\vec{E} + q(\\vec{v} \\times \\vec{B}),\\quad qE = qvB \\implies v = \\frac{E}{B}"
        }
      ],
      example: {
        question: "磁束密度 B = 0.50 T の一様磁場に垂直な向きに、陽子（電気量 q = 1.6×10⁻¹⁹ C）が速さ v = 2.0×10⁶ m/s で入射したとき、陽子が受けるローレンツ力の大きさ f を求めよ。",
        math: "f = qvB\\sin 90^\\circ = (1.6 \\times 10^{-19})(2.0 \\times 10^6)(0.50) = 1.6 \\times 10^{-13}\\,\\text{N}",
        answer: "1.6×10⁻¹³ N"
      },
      keywords: "ローレンツ力 荷電粒子 速度選択器 電場 磁場 フレミング 外積",
      curriculumNote: "サイクロトロン、質量分析器、ホール効果、誘導起電力の微視的理解まで貫く電磁気の核心公式。"
    },
    {
      id: "physics-cyclotron-radius-period",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "磁場・電磁誘導・交流",
      title: "一様磁場中の荷電粒子の等速円運動（サイクロトロン運動）",
      formula: "r = \\frac{mv}{|q|B},\\quad T = \\frac{2\\pi m}{|q|B}",
      summary: "一様磁場に垂直に入射した荷電粒子はローレンツ力を向心力として等速円運動を行い、その周期 T は粒子の速さ v や軌道半径 r によらない。",
      conditions: "m：粒子の質量 [kg]、q：電気量 [C]、v：磁場に垂直な速さ [m/s]、B：磁束密度 [T]、r：円軌道の半径 [m]、T：周期 [s]。相対論的効果が無視できる速さで成り立つ。",
      steps: [
        {
          text: "磁場に垂直に入射した粒子には、常に速度と垂直な大きさ |q|vB のローレンツ力が働くため、速さは一定のまま等速円運動をする。",
          math: "m\\frac{v^2}{r} = |q|vB"
        },
        {
          text: "両辺を v (> 0) で割って軌道半径 r を求める。",
          math: "r = \\frac{mv}{|q|B}"
        },
        {
          text: "1周の長さ 2πr を速さ v で割ると周期 T が得られ、v が約分されて一定値（サイクロトロン周期）となる。",
          math: "T = \\frac{2\\pi r}{v} = \\frac{2\\pi m}{|q|B},\\quad f = \\frac{|q|B}{2\\pi m}"
        }
      ],
      example: {
        question: "電子（m = 9.1×10⁻³¹ kg、e = 1.6×10⁻¹⁹ C）が磁束密度 B = 9.1×10⁻⁴ T の一様磁場に垂直に速さ v = 3.2×10⁶ m/s で入射したときの軌道半径 r と周期 T を求めよ。",
        math: "r = \\frac{mv}{eB} = \\frac{(9.1 \\times 10^{-31})(3.2 \\times 10^6)}{(1.6 \\times 10^{-19})(9.1 \\times 10^{-4})} = 2.0 \\times 10^{-2}\\,\\text{m}\\\\ T = \\frac{2\\pi r}{v} = \\frac{2\\pi \\times 2.0 \\times 10^{-2}}{3.2 \\times 10^6} = \\frac{\\pi}{8} \\times 10^{-7} \\approx 3.9 \\times 10^{-8}\\,\\text{s}",
        answer: "r = 2.0×10⁻² m（2.0 cm）、T ≈ 3.9×10⁻⁸ s"
      },
      keywords: "サイクロトロン 等速円運動 軌道半径 周期 ローレンツ力 らせん運動 質量分析器",
      curriculumNote: "周期が速さによらない性質がサイクロトロン加速器の動作原理。斜め入射のらせん運動への応用も重要。"
    },
    {
      id: "physics-faraday",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "磁場・電磁誘導・交流",
      title: "ファラデーの電磁誘導の法則",
      formula: "V = -N\\frac{\\Delta \\Phi}{\\Delta t},\\quad \\Phi = BS\\cos\\theta",
      summary: "コイルを貫く磁束 Φ が時間変化すると、その変化を妨げる向き（レンツの法則）に巻数 N と磁束の時間変化率の積に等しい誘導起電力が生じる。",
      conditions: "V：誘導起電力 [V]、N：コイルの巻数、Φ：1巻きを貫く磁束 [Wb]、ΔΦ/Δt：磁束の時間変化率 [Wb/s]、B：磁束密度 [T]、S：コイル断面積 [m²]、θ：磁場とコイル法線のなす角。",
      steps: [
        {
          text: "面積 S の面を貫く磁束 Φ は、面に垂直な磁束密度成分 B cosθ と面積 S の積で定義される。",
          math: "\\Phi = B_{\\perp} S = BS\\cos\\theta"
        },
        {
          text: "時間 Δt の間に磁束が ΔΦ だけ変化すると、1巻きあたり |ΔΦ/Δt|、N 回巻きでは N 倍の誘導起電力が発生する。",
          math: "|V| = N\\left|\\frac{\\Delta \\Phi}{\\Delta t}\\right|"
        },
        {
          text: "負号はレンツの法則を表し、誘導電流がつくる磁束が元の磁束変化 ΔΦ を打ち消す向きに起電力が生じる。",
          math: "V = -N\\frac{\\Delta \\Phi}{\\Delta t} \\quad \\left(\\text{瞬間値}: V = -N\\frac{d\\Phi}{dt}\\right)"
        }
      ],
      example: {
        question: "断面積 S = 5.0×10⁻³ m²、巻数 N = 200 のコイルに垂直な磁束密度を 0.10 s の間に 0.20 T から 0.80 T まで一定の割合で増加させた。このときコイルに生じる誘導起電力の大きさ |V| を求めよ。",
        math: "\\Delta \\Phi = (0.80 - 0.20) \\times 5.0 \\times 10^{-3} = 3.0 \\times 10^{-3}\\,\\text{Wb}\\\\ |V| = N\\frac{\\Delta \\Phi}{\\Delta t} = 200 \\times \\frac{3.0 \\times 10^{-3}}{0.10} = 6.0\\,\\text{V}",
        answer: "6.0 V"
      },
      keywords: "ファラデーの法則 電磁誘導 レンツの法則 磁束 誘導起電力 誘導電流 コイル",
      curriculumNote: "コイルの回転による交流発電、導体棒の移動、自己誘導・相互誘導のすべてを統一する基本法則。"
    },
    {
      id: "physics-motional-emf",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "磁場・電磁誘導・交流",
      title: "磁場を横切る導体棒の誘導起電力",
      formula: "V = vBl",
      summary: "磁束密度 B の一様磁場に垂直な長さ l の導体棒が速さ v で磁力線を垂直に横切るとき、両端に大きさ vBl の誘導起電力が生じる。",
      conditions: "V：導体棒両端の誘導起電力 [V]、v：導体棒の速さ [m/s]、B：磁束密度 [T]、l：導体棒の長さ [m]。v, B, l が互いに直交する場合。",
      steps: [
        {
          text: "【ファラデーの法則からの導出】時間 Δt に導体棒が距離 vΔt だけ進むと、回路が掃く面積の増加は ΔS = l(vΔt) となる。",
          math: "\\Delta \\Phi = B \\Delta S = Blv\\Delta t \\implies |V| = \\frac{\\Delta \\Phi}{\\Delta t} = vBl"
        },
        {
          text: "【ローレンツ力からの導出】棒内の自由電子（電荷 −e）は磁場から大きさ evB のローレンツ力を棒の軸方向に受けて偏る。",
          math: "f_B = evB"
        },
        {
          text: "電荷の偏りによる棒内部の一様電場 E = V/l の静電気力 eE がローレンツ力とつり合ったとき、起電力 V = vBl が確定する。",
          math: "eE = evB \\implies \\frac{V}{l} = vB \\implies V = vBl"
        }
      ],
      example: {
        question: "磁束密度 B = 0.50 T の鉛直上向き一様磁場中で、間隔 l = 0.40 m の平行レール上の導体棒を右向きに速さ v = 3.0 m/s で動かした。回路全体の抵抗が R = 2.0 Ω のとき、誘導起電力 V、電流 I、棒が受ける電磁力の大きさ F を求めよ。",
        math: "V = vBl = 3.0 \\times 0.50 \\times 0.40 = 0.60\\,\\text{V}\\\\ I = \\frac{V}{R} = \\frac{0.60}{2.0} = 0.30\\,\\text{A},\\quad F = IBl = 0.30 \\times 0.50 \\times 0.40 = 0.060\\,\\text{N}",
        answer: "V = 0.60 V、I = 0.30 A、F = 0.060 N"
      },
      keywords: "導体棒 誘導起電力 vBl レール 電磁誘導 ローレンツ力 電磁ブレーキ",
      curriculumNote: "力学（運動方程式・終端速度・仕事とジュール熱）と融合した入試頻出の「レール上の導体棒」問題の中核。"
    },
    {
      id: "physics-self-inductance-energy",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "磁場・電磁誘導・交流",
      title: "自己誘導の起電力とコイルに蓄えられる磁気エネルギー",
      formula: "V = -L\\frac{\\Delta I}{\\Delta t},\\quad U = \\frac{1}{2}LI^2",
      summary: "コイルに流れる電流 I が変化すると自身の磁束変化を妨げる自己誘導起電力が生じ、電流 I が流れているコイルには (1/2)LI² の磁気エネルギーが蓄えられる。",
      conditions: "V：自己誘導起電力 [V]、L：自己インダクタンス [H]、ΔI/Δt：電流の時間変化率 [A/s]、U：コイルの磁気エネルギー [J]、I：電流 [A]。L はコイルの形状と鉄心で決まる定数。",
      steps: [
        {
          text: "コイルを貫く全磁束 NΦ は電流 I に比例し、比例定数を自己インダクタンス L として NΦ = LI と定義する。",
          math: "N\\Phi = LI"
        },
        {
          text: "ファラデーの法則 V = −N(ΔΦ/Δt) に代入すると、自己誘導起電力の式が得られる。",
          math: "V = -\\frac{\\Delta(N\\Phi)}{\\Delta t} = -L\\frac{\\Delta I}{\\Delta t}"
        },
        {
          text: "電流を 0 から I まで増やす間に電源が逆起電力 L(dI/dt) に逆らってする仕事が磁気エネルギー U として蓄えられる。",
          math: "U = \\int_0^t \\left(L\\frac{dI'}{dt'}\\right) I'\\,dt' = \\int_0^I LI'\\,dI' = \\frac{1}{2}LI^2"
        }
      ],
      example: {
        question: "自己インダクタンス L = 0.40 H のコイルの電流を 0.20 s の間に 0 A から 3.0 A まで一定の割合で増加させた。この間に生じる自己誘導起電力の大きさ |V| と、3.0 A に達したときの磁気エネルギー U を求めよ。",
        math: "|V| = L\\frac{\\Delta I}{\\Delta t} = 0.40 \\times \\frac{3.0 - 0}{0.20} = 6.0\\,\\text{V}\\\\ U = \\frac{1}{2}LI^2 = \\frac{1}{2} \\times 0.40 \\times 3.0^2 = 1.8\\,\\text{J}",
        answer: "|V| = 6.0 V、U = 1.8 J"
      },
      keywords: "自己誘導 自己インダクタンス ヘンリー 磁気エネルギー コイル 逆起電力",
      curriculumNote: "コンデンサーの静電エネルギー (1/2)CV² と対をなし、LC振動回路やRL過渡現象のエネルギー保存に用いる。"
    },
    {
      id: "physics-mutual-induction",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "磁場・電磁誘導・交流",
      title: "相互誘導の起電力",
      formula: "V_2 = -M\\frac{\\Delta I_1}{\\Delta t}",
      summary: "近接する2つのコイルで一方（1次コイル）の電流 I₁ が変化すると、他方（2次コイル）を貫く磁束が変化し、相互インダクタンス M に比例する起電力 V₂ が誘導される。",
      conditions: "V₂：2次コイルに生じる誘導起電力 [V]、M：相互インダクタンス [H]、ΔI₁/Δt：1次コイルの電流の時間変化率 [A/s]。2つのコイルの役割を入れ替えても同じ M が成り立つ。",
      steps: [
        {
          text: "1次コイルに電流 I₁ が流れると、2次コイル（巻数 N₂）を貫く全磁束 N₂Φ₂ は I₁ に比例する。この比例定数を相互インダクタンス M とおく。",
          math: "N_2 \\Phi_2 = M I_1"
        },
        {
          text: "2次コイルにファラデーの電磁誘導の法則を適用すると相互誘導起電力 V₂ が導かれる。",
          math: "V_2 = -N_2\\frac{\\Delta \\Phi_2}{\\Delta t} = -M\\frac{\\Delta I_1}{\\Delta t}"
        },
        {
          text: "鉄心などで磁束漏れがない場合（結合係数 k = 1）、自己インダクタンス L₁, L₂ との間に M = √(L₁L₂) の関係が成り立つ。",
          math: "M = \\mu n_1 n_2 S l = \\sqrt{L_1 L_2}\\quad (\\text{漏れ磁束なしのとき})"
        }
      ],
      example: {
        question: "相互インダクタンス M = 0.25 H の2つのコイルがあり、1次コイルの電流を 0.050 s の間に 4.0 A から 0 A まで一様に減少させたとき、2次コイルに生じる誘導起電力の大きさ |V₂| を求めよ。",
        math: "V_2 = -M\\frac{\\Delta I_1}{\\Delta t} = -0.25 \\times \\frac{0 - 4.0}{0.050} = 20\\,\\text{V}",
        answer: "20 V"
      },
      keywords: "相互誘導 相互インダクタンス 1次コイル 2次コイル 変圧器 ワイヤレス給電",
      curriculumNote: "変圧器（トランス）や非接触充電の動作原理につながる重要な法則。"
    },
    {
      id: "physics-ac-rms-power",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "磁場・電磁誘導・交流",
      title: "交流の実効値と平均消費電力",
      formula: "V_{\\text{e}} = \\frac{V_0}{\\sqrt{2}},\\quad I_{\\text{e}} = \\frac{I_0}{\\sqrt{2}},\\quad \\bar{P} = V_{\\text{e}} I_{\\text{e}} \\cos\\varphi",
      summary: "正弦波交流の電圧・電流の実効値は最大値の 1/√2 倍であり、位相差 φ がある回路の平均消費電力は実効値の積に力率 cosφ を掛けた値になる。",
      conditions: "V_e, I_e：電圧・電流の実効値 [V, A]、V₀, I₀：最大値（振幅）[V, A]、φ：電圧と電流の位相差 [rad]、P̄：1周期平均の消費電力 [W]。正弦波交流で成り立つ。",
      steps: [
        {
          text: "抵抗 R に正弦波交流 V = V₀ sin(ωt)、I = I₀ sin(ωt) を流したときの瞬間消費電力は P(t) = V₀ I₀ sin²(ωt) である。",
          math: "P(t) = V_0 I_0 \\sin^2(\\omega t) = \\frac{1}{2}V_0 I_0 (1 - \\cos 2\\omega t)"
        },
        {
          text: "cos(2ωt) の1周期平均は 0 なので、平均消費電力は (1/2)V₀ I₀ となり、直流と同じ形 V_e I_e で表すために実効値を 1/√2 倍と定義する。",
          math: "\\bar{P} = \\frac{1}{2}V_0 I_0 = \\frac{V_0}{\\sqrt{2}}\\cdot\\frac{I_0}{\\sqrt{2}} = V_{\\text{e}} I_{\\text{e}}"
        },
        {
          text: "コイルやコンデンサーを含み電流が電圧より φ だけ遅れる（I = I₀ sin(ωt − φ)）場合、積和の公式で1周期平均をとると力率 cosφ が現れる。",
          math: "\\bar{P} = \\overline{V_0 I_0 \\sin(\\omega t)\\sin(\\omega t - \\varphi)} = \\frac{1}{2}V_0 I_0 \\cos\\varphi = V_{\\text{e}} I_{\\text{e}} \\cos\\varphi"
        }
      ],
      example: {
        question: "最大値 V₀ = 100√2 V の交流電源に回路をつないだところ、最大値 I₀ = 2.0√2 A で電圧より位相が 60° 遅れた電流が流れた。電圧・電流の実効値 V_e, I_e と平均消費電力 P̄ を求めよ。",
        math: "V_{\\text{e}} = \\frac{100\\sqrt{2}}{\\sqrt{2}} = 100\\,\\text{V},\\quad I_{\\text{e}} = \\frac{2.0\\sqrt{2}}{\\sqrt{2}} = 2.0\\,\\text{A}\\\\ \\bar{P} = V_{\\text{e}} I_{\\text{e}} \\cos 60^\\circ = 100 \\times 2.0 \\times \\frac{1}{2} = 100\\,\\text{W}",
        answer: "V_e = 100 V、I_e = 2.0 A、P̄ = 100 W"
      },
      keywords: "交流 実効値 最大値 平均消費電力 力率 位相差 正弦波交流",
      curriculumNote: "コイルとコンデンサー単体では位相差が π/2 のため cos(π/2) = 0 となり平均消費電力は 0 になる。"
    },
    {
      id: "physics-series-rlc-impedance",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "磁場・電磁誘導・交流",
      title: "RLC直列交流回路のインピーダンスと共振周波数",
      formula: "Z = \\sqrt{R^2 + \\left(\\omega L - \\frac{1}{\\omega C}\\right)^2},\\quad f_0 = \\frac{1}{2\\pi\\sqrt{LC}}",
      summary: "抵抗 R・コイル L・コンデンサー C を直列にした交流回路では、各電圧の位相差を考慮した合成抵抗がインピーダンス Z となり、ωL = 1/(ωC) のとき共振して電流が最大になる。",
      conditions: "Z：インピーダンス [Ω]、R：電気抵抗 [Ω]、L：自己インダクタンス [H]、C：電気容量 [F]、ω = 2πf：角周波数 [rad/s]、f₀：共振周波数 [Hz]。V_e = Z I_e が成り立つ。",
      steps: [
        {
          text: "共通の電流 I = I₀ sin(ωt) に対し、抵抗の電圧は同位相 R I₀、コイルは π/2 進み ωL I₀、コンデンサーは π/2 遅れ I₀/(ωC) である。",
          math: "V_R = RI_0\\sin(\\omega t),\\quad V_L = \\omega L I_0\\cos(\\omega t),\\quad V_C = -\\frac{I_0}{\\omega C}\\cos(\\omega t)"
        },
        {
          text: "全体の電圧 V = V_R + V_L + V_C を三角関数の合成（またはベクトル図）でまとめると、最大値の比 V₀/I₀ = Z が求まる。",
          math: "V_0 = I_0\\sqrt{R^2 + \\left(\\omega L - \\frac{1}{\\omega C}\\right)^2} \\implies Z = \\sqrt{R^2 + \\left(\\omega L - \\frac{1}{\\omega C}\\right)^2}"
        },
        {
          text: "誘導リアクタンス ωL と容量リアクタンス 1/(ωC) が等しいとき Z は最小値 R をとり、電流が最大となる（直列共振）。",
          math: "\\omega_0 L = \\frac{1}{\\omega_0 C} \\implies \\omega_0 = \\frac{1}{\\sqrt{LC}},\\quad f_0 = \\frac{1}{2\\pi\\sqrt{LC}}"
        }
      ],
      example: {
        question: "抵抗 R = 30 Ω、誘導リアクタンス ωL = 80 Ω、容量リアクタンス 1/(ωC) = 40 Ω を直列につなぎ、実効電圧 V_e = 100 V の交流電源に接続した。インピーダンス Z と実効電流 I_e を求めよ。",
        math: "Z = \\sqrt{30^2 + (80 - 40)^2} = \\sqrt{900 + 1600} = 50\\,\\Omega\\\\ I_{\\text{e}} = \\frac{V_{\\text{e}}}{Z} = \\frac{100}{50} = 2.0\\,\\text{A}",
        answer: "Z = 50 Ω、I_e = 2.0 A"
      },
      keywords: "RLC直列回路 インピーダンス リアクタンス 共振周波数 位相差 ベクトル図 交流回路",
      curriculumNote: "位相差 φ は tanφ = (ωL − 1/(ωC))/R で与えられ、ラジオの同調回路などの応用例として重要。"
    },
    {
      id: "physics-ideal-transformer",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "磁場・電磁誘導・交流",
      title: "理想変圧器の電圧・電流と巻数比",
      formula: "\\frac{V_1}{V_2} = \\frac{N_1}{N_2} = \\frac{I_2}{I_1}",
      summary: "エネルギー損失や磁束漏れがない理想変圧器では、1次・2次コイルの電圧比は巻数比に等しく、電力保存より電流比はその逆比になる。",
      conditions: "V₁, V₂：1次・2次コイルの電圧実効値 [V]、N₁, N₂：1次・2次コイルの巻数、I₁, I₂：1次・2次コイルの電流実効値 [A]。鉄心内の磁束漏れ・ジュール熱・渦電流損がない理想変圧器で成り立つ。",
      steps: [
        {
          text: "閉じた鉄心を通る1巻きあたりの磁束 Φ は1次側と2次側で共通なので、ファラデーの法則より各コイルの電圧は巻数に比例する。",
          math: "V_1 = N_1\\left|\\frac{\\Delta \\Phi}{\\Delta t}\\right|,\\quad V_2 = N_2\\left|\\frac{\\Delta \\Phi}{\\Delta t}\\right| \\implies \\frac{V_1}{V_2} = \\frac{N_1}{N_2}"
        },
        {
          text: "変圧器内部でのエネルギー損失がゼロであるため、1次側への入力電力と2次側からの出力電力は等しい。",
          math: "V_1 I_1 = V_2 I_2 \\implies \\frac{I_2}{I_1} = \\frac{V_1}{V_2} = \\frac{N_1}{N_2}"
        },
        {
          text: "交流送電では変圧器で電圧を n 倍に昇圧すると送電電流が 1/n 倍になり、送電線での発熱損 R I² を 1/n² 倍に抑えられる。",
          math: "P_{\\text{損}} = rI^2 = r\\left(\\frac{P}{V}\\right)^2"
        }
      ],
      example: {
        question: "1次コイルの巻数 N₁ = 500、2次コイルの巻数 N₂ = 100 の理想変圧器の1次側に V₁ = 200 V の交流電圧を加え、2次側に抵抗 R = 20 Ω を接続した。2次電圧 V₂、2次電流 I₂、1次電流 I₁ を求めよ。",
        math: "V_2 = V_1\\frac{N_2}{N_1} = 200 \\times \\frac{100}{500} = 40\\,\\text{V}\\\\ I_2 = \\frac{V_2}{R} = \\frac{40}{20} = 2.0\\,\\text{A},\\quad I_1 = I_2\\frac{N_2}{N_1} = 2.0 \\times \\frac{100}{500} = 0.40\\,\\text{A}",
        answer: "V₂ = 40 V、I₂ = 2.0 A、I₁ = 0.40 A"
      },
      keywords: "変圧器 トランス 巻数比 昇圧 降圧 交流送電 電力保存",
      curriculumNote: "物理基礎の「高圧送電」と高校物理の「電磁誘導・交流」を結びつける実用的公式。"
    },
    {
      id: "physics-optical-fiber-delay",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "磁場・電磁誘導・交流",
      title: "電磁波の速さと光ファイバー内の伝搬時間",
      formula: "c = \\frac{1}{\\sqrt{\\varepsilon_0 \\mu_0}} = f\\lambda,\\quad t = \\frac{nL}{c}",
      summary: "真空中の電磁波（光）は速さ c = 1/√(ε₀μ₀) で伝わり、屈折率 n の光ファイバー（長さ L）内では速さ c/n に低下するため伝搬時間は nL/c となる。",
      conditions: "c：真空中の光速（約 3.0×10⁸ m/s）、ε₀：真空の誘電率、μ₀：真空の透磁率、f：振動数 [Hz]、λ：波長 [m]、n：ファイバーコアの絶対屈折率、L：光路長（ファイバー長）[m]、t：伝搬時間 [s]。",
      steps: [
        {
          text: "マクスウェル方程式によれば、電場と磁場が互いに誘導し合って空間を伝わる横波（電磁波）の真空中の速さは c = 1/√(ε₀μ₀) となる。",
          math: "c = \\frac{1}{\\sqrt{\\varepsilon_0 \\mu_0}} \\approx 3.00 \\times 10^8\\,\\text{m/s}"
        },
        {
          text: "屈折率 n の媒質（光ファイバーのコアなど）中では光の速さが v = c/n に減少する。",
          math: "v = \\frac{c}{n}"
        },
        {
          text: "全反射を繰り返しながらファイバー軸方向に長さ L を伝わる最短伝搬時間（軸方向光線）は t = L/v = nL/c で求められる。",
          math: "t = \\frac{L}{v} = \\frac{nL}{c}"
        }
      ],
      example: {
        question: "コアの屈折率 n = 1.5、長さ L = 6.0 km の光ファイバー中を光信号が軸に沿って伝搬するとき、ファイバー内の光速 v と伝搬時間 t を求めよ（c = 3.0×10⁸ m/s）。",
        math: "v = \\frac{c}{n} = \\frac{3.0 \\times 10^8}{1.5} = 2.0 \\times 10^8\\,\\text{m/s}\\\\ t = \\frac{nL}{c} = \\frac{1.5 \\times 6.0 \\times 10^3}{3.0 \\times 10^8} = 3.0 \\times 10^{-5}\\,\\text{s} = 30\\,\\mu\\text{s}",
        answer: "v = 2.0×10⁸ m/s、t = 3.0×10⁻⁵ s（30 μs）"
      },
      keywords: "電磁波 光速 光ファイバー 伝搬時間 遅延 屈折率 マクスウェル 全反射",
      curriculumNote: "電磁波の性質（光が電磁波の一種であること）と現代の光通信・全反射の応用を結びつける項目。"
    },

    // --- 光と電子・X線（6件） ---
    {
      id: "physics-photoelectric",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "光と電子・X線",
      title: "光電効果のアインシュタインの関係式",
      formula: "K_{\\max} = h\\nu - W = eV_0,\\quad W = h\\nu_0",
      summary: "金属に振動数 ν の光を当てると、電子1個が光子1個のエネルギー hν を吸収し、仕事関数 W を差し引いた残りが光電子の最大運動エネルギー K_max となる。",
      conditions: "K_max：光電子の運動エネルギーの最大値 [J]、h：プランク定数（6.63×10⁻³⁴ J·s）、ν：光の振動数 [Hz]、W：金属の仕事関数 [J]、ν₀：限界振動数 [Hz]、e：電気素量 [C]、V₀：阻止電圧 [V]。ν > ν₀ のとき光電子が飛び出す。",
      steps: [
        {
          text: "アインシュタインの光量子仮説により、振動数 ν の光はエネルギー E = hν をもつ粒子（光子）の流れとみなす。",
          math: "E = h\\nu = \\frac{hc}{\\lambda}"
        },
        {
          text: "金属表面から電子1個を取り出す最小エネルギー（仕事関数 W）を差し引いたものが、飛び出す電子の最大運動エネルギーになる。",
          math: "K_{\\max} = h\\nu - W"
        },
        {
          text: "K_max = 0 となる境目の振動数が限界振動数 ν₀ = W/h であり、電子を止める逆電圧（阻止電圧 V₀）との間に K_max = eV₀ が成り立つ。",
          math: "eV_0 = h\\nu - h\\nu_0 \\implies V_0 = \\frac{h}{e}\\nu - \\frac{W}{e}"
        }
      ],
      example: {
        question: "仕事関数 W = 2.2 eV の金属板に、光子1個あたりのエネルギーが hν = 5.0 eV の紫外線を照射したとき、飛び出す光電子の最大運動エネルギー K_max [eV] と阻止電圧 V₀ [V] を求めよ。",
        math: "K_{\\max} = h\\nu - W = 5.0 - 2.2 = 2.8\\,\\text{eV}\\\\ eV_0 = K_{\\max} = 2.8\\,\\text{eV} \\implies V_0 = 2.8\\,\\text{V}",
        answer: "K_max = 2.8 eV、V₀ = 2.8 V"
      },
      keywords: "光電効果 アインシュタイン 光量子仮説 仕事関数 限界振動数 阻止電圧 光電子",
      curriculumNote: "V₀-ν グラフの傾き h/e は金属の種類によらず一定である点、光の強さを増すと光電流は増えるが V₀ は不変である点が頻出。"
    },
    {
      id: "physics-photon-energy-momentum",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "光と電子・X線",
      title: "光子のエネルギーと運動量",
      formula: "E = h\\nu = \\frac{hc}{\\lambda},\\quad p = \\frac{h}{\\lambda} = \\frac{E}{c}",
      summary: "質量が 0 の光子も粒子としてエネルギー E = hν だけでなく、波長に反比例する運動量 p = h/λ をもち、物体に放射圧を及ぼす。",
      conditions: "E：光子1個のエネルギー [J]、p：光子1個の運動量の大きさ [kg·m/s]、h：プランク定数 [J·s]、ν：振動数 [Hz]、c：真空中の光速 [m/s]、λ：真空中の波長 [m]。",
      steps: [
        {
          text: "波の基本式 c = νλ を光量子仮説 E = hν に代入し、エネルギーを波長で表す。",
          math: "E = h\\nu = \\frac{hc}{\\lambda}"
        },
        {
          text: "相対論的エネルギー運動量関係 E² = (pc)² + (m₀ c²)² で光子の静止質量 m₀ = 0 とおくと、p = E/c が導かれる。",
          math: "p = \\frac{E}{c} = \\frac{h\\nu}{c} = \\frac{h}{\\lambda}"
        },
        {
          text: "単位時間あたり N 個の光子が面に垂直に入射して完全吸収されると力 F = Np、完全反射されると力 F = 2Np を受ける（光圧）。",
          math: "F_{\\text{吸収}} = N\\frac{h}{\\lambda},\\quad F_{\\text{反射}} = 2N\\frac{h}{\\lambda}"
        }
      ],
      example: {
        question: "波長 λ = 6.6×10⁻⁷ m の赤色光の光子1個のエネルギー E と運動量 p を求めよ（h = 6.6×10⁻³⁴ J·s、c = 3.0×10⁸ m/s）。",
        math: "E = \\frac{hc}{\\lambda} = \\frac{(6.6 \\times 10^{-34})(3.0 \\times 10^8)}{6.6 \\times 10^{-7}} = 3.0 \\times 10^{-19}\\,\\text{J}\\\\ p = \\frac{h}{\\lambda} = \\frac{6.6 \\times 10^{-34}}{6.6 \\times 10^{-7}} = 1.0 \\times 10^{-27}\\,\\text{kg}\\cdot\\text{m/s}",
        answer: "E = 3.0×10⁻¹⁹ J、p = 1.0×10⁻²⁷ kg·m/s"
      },
      keywords: "光子 フォトン エネルギー 運動量 プランク定数 光圧 放射圧 粒子性",
      curriculumNote: "コンプトン効果・光圧・太陽帆（ソーラーセイル）など、光の粒子性を扱うすべての問題の土台。"
    },
    {
      id: "physics-de-broglie-wavelength",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "光と電子・X線",
      title: "ド・ブロイ波長（物質波）",
      formula: "\\lambda = \\frac{h}{p} = \\frac{h}{mv}",
      summary: "電子や原子などのすべての物質粒子も波動性をもち、その波長（ド・ブロイ波長）はプランク定数 h を運動量 p で割った値で与えられる。",
      conditions: "λ：物質波の波長 [m]、h：プランク定数 [J·s]、p：粒子の運動量 [kg·m/s]、m：質量 [kg]、v：速さ [m/s]。加速電圧 V で加速された電荷 e の粒子では λ = h/√(2meV)。",
      steps: [
        {
          text: "光子の運動量関係 p = h/λ を物質粒子にも拡張し、運動量 p = mv をもつ粒子に波長 λ = h/p を対応させる（ド・ブロイの仮説）。",
          math: "\\lambda = \\frac{h}{p} = \\frac{h}{mv}"
        },
        {
          text: "静止状態から電圧 V で加速された電子は (1/2)mv² = eV を満たすため、運動量は p = √(2meV) となる。",
          math: "\\frac{p^2}{2m} = eV \\implies p = \\sqrt{2meV}"
        },
        {
          text: "これをド・ブロイの式に代入すると、加速電圧 V から直接電子線の波長を求められる。",
          math: "\\lambda = \\frac{h}{\\sqrt{2meV}}"
        }
      ],
      example: {
        question: "速さ v = 1.0×10⁷ m/s で運動する電子（質量 m = 9.1×10⁻³¹ kg）のド・ブロイ波長 λ を求めよ（h = 6.6×10⁻³⁴ J·s）。",
        math: "\\lambda = \\frac{h}{mv} = \\frac{6.6 \\times 10^{-34}}{(9.1 \\times 10^{-31})(1.0 \\times 10^7)} \\approx 7.3 \\times 10^{-11}\\,\\text{m}",
        answer: "約 7.3×10⁻¹¹ m"
      },
      keywords: "ド・ブロイ波長 物質波 電子線回折 波動性 二重性 量子力学 ボーア",
      curriculumNote: "電子線回折実験で検証され、ボーア模型の量子条件（円周が波長の整数倍）に物理的解釈を与えた。"
    },
    {
      id: "physics-compton-shift",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "光と電子・X線",
      title: "コンプトン効果（波長の変化）",
      formula: "\\lambda' - \\lambda = \\frac{h}{m_e c}(1 - \\cos\\theta)",
      summary: "X線光子を静止した自由電子に衝突させると、電子がエネルギーの一部を受け取って反跳するため、散乱角 θ 方向のX線の波長は λ' に長くなる。",
      conditions: "λ：入射X線の波長 [m]、λ'：散乱X線の波長 [m]、θ：散乱角（入射方向となす角）、h：プランク定数、m_e：電子の質量、c：光速。h/(m_e c) ≈ 2.43×10⁻¹² m をコンプトン波長という。",
      steps: [
        {
          text: "入射光子（波長 λ）と静止電子の衝突前後のエネルギー保存則を立てる（電子の反跳運動エネルギーを K とする）。",
          math: "\\frac{hc}{\\lambda} = \\frac{hc}{\\lambda'} + K"
        },
        {
          text: "入射方向とそれに垂直な方向の運動量保存則を立て、電子の反跳運動量 p_e を余弦定理でまとめる。",
          math: "p_e^2 = \\left(\\frac{h}{\\lambda}\\right)^2 + \\left(\\frac{h}{\\lambda'}\\right)^2 - 2\\frac{h^2}{\\lambda\\lambda'}\\cos\\theta"
        },
        {
          text: "非相対論近似 K ≈ p_e²/(2m_e)（または厳密な相対論関係）を用いて p_e を消去し、λ' ≈ λ の近似整理を行うと波長の変化式が得られる。",
          math: "\\lambda' - \\lambda = \\frac{h}{m_e c}(1 - \\cos\\theta)"
        }
      ],
      example: {
        question: "X線が静止電子によって θ = 90° および θ = 180° の方向に散乱されたときの波長の伸び Δλ = λ' − λ をそれぞれ求めよ。ただしコンプトン波長 h/(m_e c) = 2.4×10⁻¹² m とする。",
        math: "\\theta = 90^\\circ:\\quad \\Delta\\lambda = 2.4 \\times 10^{-12}(1 - \\cos 90^\\circ) = 2.4 \\times 10^{-12}\\,\\text{m}\\\\ \\theta = 180^\\circ:\\quad \\Delta\\lambda = 2.4 \\times 10^{-12}(1 - \\cos 180^\\circ) = 4.8 \\times 10^{-12}\\,\\text{m}",
        answer: "θ = 90° で 2.4×10⁻¹² m、θ = 180° で 4.8×10⁻¹² m"
      },
      keywords: "コンプトン効果 コンプトン散乱 コンプトン波長 X線 光子 運動量保存 反跳電子",
      curriculumNote: "波長の伸びが入射波長 λ によらず散乱角 θ のみで決まる点が重要。光子が運動量をもつ決定的証拠。"
    },
    {
      id: "physics-electrons-xray-limit",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "光と電子・X線",
      title: "連続X線の最短波長（デュエイン・ハントの法則）",
      formula: "eV = \\frac{hc}{\\lambda_{\\min}} \\iff \\lambda_{\\min} = \\frac{hc}{eV}",
      summary: "X線管で加速電圧 V により加速された電子が陽極で急減速されると連続X線が発生し、電子の全運動エネルギーが1個の光子に変わるとき最短波長 λ_min となる。",
      conditions: "e：電気素量 [C]、V：X線管の加速電圧 [V]、h：プランク定数 [J·s]、c：真空中の光速 [m/s]、λ_min：連続X線の最短波長 [m]。陽極金属の種類によらず V のみで決まる。",
      steps: [
        {
          text: "陰極から出た電子が加速電圧 V で加速されると、陽極に達する直前の運動エネルギーは K = eV である。",
          math: "K = eV"
        },
        {
          text: "電子が陽極原子の電場で急減速（制動放射）されるとX線光子を放出し、光子エネルギーは最大で電子の運動エネルギー eV 以下になる。",
          math: "h\\nu = \\frac{hc}{\\lambda} \\le eV"
        },
        {
          text: "等号成立時（電子が1回の衝突で全エネルギーを光子に変えたとき）に波長は最小値 λ_min をとる。",
          math: "\\lambda_{\\min} = \\frac{hc}{eV}"
        }
      ],
      example: {
        question: "加速電圧 V = 4.0×10⁴ V のX線管から発生する連続X線の最短波長 λ_min を求めよ（h = 6.6×10⁻³⁴ J·s、c = 3.0×10⁸ m/s、e = 1.6×10⁻¹⁹ C）。",
        math: "\\lambda_{\\min} = \\frac{hc}{eV} = \\frac{(6.6 \\times 10^{-34})(3.0 \\times 10^8)}{(1.6 \\times 10^{-19})(4.0 \\times 10^4)} = \\frac{19.8 \\times 10^{-26}}{6.4 \\times 10^{-15}} \\approx 3.1 \\times 10^{-11}\\,\\text{m}",
        answer: "約 3.1×10⁻¹¹ m"
      },
      keywords: "X線 連続X線 最短波長 制動放射 加速電圧 固有X線 デュエイン・ハント",
      curriculumNote: "連続X線の最短波長は加速電圧 V のみに依存し、固有X線のピーク波長は陽極金属の種類のみに依存する対比が頻出。"
    },
    {
      id: "physics-bragg-diffraction",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "光と電子・X線",
      title: "ブラッグの反射条件（X線回折）",
      formula: "2d\\sin\\theta = n\\lambda \\quad (n = 1, 2, 3, \\dots)",
      summary: "間隔 d で並んだ結晶の格子面に角度 θ（面となす角）で波長 λ のX線を入射すると、隣り合う格子面での反射波の光路差が 2d sinθ となり、波長の整数倍で強め合う。",
      conditions: "d：結晶の格子面間隔 [m]、θ：結晶面と入射X線（および反射X線）がなす角（ブラッグ角）、λ：X線の波長 [m]、n：回折次数（正の整数）。θ は法線との角ではない点に注意。",
      steps: [
        {
          text: "隣り合う2つの結晶格子面（間隔 d）で反射される2本のX線光線を考える。",
          math: "\\text{格子面間隔} = d,\\quad \\text{結晶面とのなす角} = \\theta"
        },
        {
          text: "下の格子面で反射する光線は、上の格子面で反射する光線より入射側と反射側でそれぞれ d sinθ だけ余計に進む。",
          math: "\\Delta L = d\\sin\\theta + d\\sin\\theta = 2d\\sin\\theta"
        },
        {
          text: "反射波どうしが強め合う条件は光路差が波長 λ の自然数倍になることである。",
          math: "2d\\sin\\theta = n\\lambda \\quad (n = 1, 2, 3, \\dots)"
        }
      ],
      example: {
        question: "格子面間隔 d = 2.8×10⁻¹⁰ m の結晶にX線を照射したところ、結晶面となす角 θ = 30° で1次（n = 1）の強い反射が観測された。このX線の波長 λ を求めよ。",
        math: "\\lambda = \\frac{2d\\sin\\theta}{n} = \\frac{2 \\times (2.8 \\times 10^{-10}) \\times \\sin 30^\\circ}{1} = 2.8 \\times 10^{-10}\\,\\text{m}",
        answer: "2.8×10⁻¹⁰ m"
      },
      keywords: "ブラッグの条件 ブラッグ反射 X線回折 結晶構造 格子面間隔 ラウエ斑点 干渉",
      curriculumNote: "角度 θ が入射角（法線との角）ではなく「結晶面となす角」である点と、n = 1 のときの λ ≤ 2d の制約がよく問われる。"
    },

    // --- 原子構造・原子核・素粒子（6件） ---
    {
      id: "physics-bohr-hydrogen",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "原子構造・原子核・素粒子",
      title: "ボーアの水素原子模型（量子条件とエネルギー準位）",
      formula: "2\\pi r_n = n\\frac{h}{mv_n},\\quad r_n = n^2 r_1,\\quad E_n = -\\frac{E_0}{n^2}",
      summary: "水素原子内の電子は円周がド・ブロイ波長の整数倍となる定常状態のみを許され、軌道半径は n² に比例し、エネルギー準位は −1/n² に比例して離散化する。",
      conditions: "n：量子数（n = 1, 2, 3, …）、r_n：第 n 軌道の半径 [m]（r₁ ≈ 5.3×10⁻¹¹ m）、E_n：第 n 準位のエネルギー（E₀ ≈ 13.6 eV）、m：電子の質量、e：電気素量、k：クーロンの比例定数、h：プランク定数。",
      steps: [
        {
          text: "陽子と電子間のクーロン力を向心力とする等速円運動の運動方程式を立てる。",
          math: "m\\frac{v_n^2}{r_n} = k\\frac{e^2}{r_n^2}"
        },
        {
          text: "ボーアの量子条件（軌道円周がド・ブロイ波長の整数倍、すなわち角運動量 m v_n r_n = n h/(2π)）を連立して v_n を消去すると、半径 r_n が求まる。",
          math: "2\\pi r_n = n\\frac{h}{mv_n} \\implies r_n = \\frac{h^2}{4\\pi^2 k m e^2}\\,n^2 = n^2 r_1"
        },
        {
          text: "全エネルギー E_n = (1/2)m v_n² − k e²/r_n は運動方程式より −k e²/(2r_n) となり、離散的なエネルギー準位が得られる。",
          math: "E_n = -\\frac{ke^2}{2r_n} = -\\frac{2\\pi^2 k^2 m e^4}{h^2}\\cdot\\frac{1}{n^2} \\approx -\\frac{13.6}{n^2}\\,\\text{eV}"
        }
      ],
      example: {
        question: "水素原子の基底状態（n = 1）の軌道半径を r₁ = 5.3×10⁻¹¹ m、エネルギーを E₁ = −13.6 eV とするとき、第1励起状態（n = 2）の軌道半径 r₂ とエネルギー準位 E₂ を求めよ。",
        math: "r_2 = 2^2 r_1 = 4 \\times 5.3 \\times 10^{-11} \\approx 2.1 \\times 10^{-10}\\,\\text{m}\\\\ E_2 = -\\frac{13.6}{2^2} = -3.40\\,\\text{eV}",
        answer: "r₂ ≈ 2.1×10⁻¹⁰ m、E₂ = −3.40 eV"
      },
      keywords: "ボーア模型 水素原子 量子条件 定常状態 エネルギー準位 ボーア半径 基底状態 励起状態",
      curriculumNote: "「運動方程式＋量子条件→ r_n, v_n, E_n の導出」は国公立二次試験における原子分野最頻出の導出問題。"
    },
    {
      id: "physics-hydrogen-spectral-transition",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "原子構造・原子核・素粒子",
      title: "ボーアの振動数条件とエネルギー準位間の遷移",
      formula: "h\\nu = \\frac{hc}{\\lambda} = E_n - E_m \\quad (n > m)",
      summary: "原子が高いエネルギー準位 E_n から低い準位 E_m へ遷移すると、準位差に等しいエネルギー hν の光子1個を放出し、逆遷移では同エネルギーの光子を吸収する。",
      conditions: "E_n, E_m：遷移前後のエネルギー準位 [J]（n > m）、h：プランク定数 [J·s]、ν：放出・吸収される光子の振動数 [Hz]、λ：その波長 [m]。",
      steps: [
        {
          text: "定常状態にある電子は電磁波を放射せず、準位 E_n から E_m へ移るときに限りエネルギー差に等しい光子を放出する（ボーアの振動数条件）。",
          math: "h\\nu = E_n - E_m"
        },
        {
          text: "波長 λ を求めるには c = νλ を代入して λ = hc / (E_n − E_m) とする。",
          math: "\\lambda = \\frac{hc}{E_n - E_m}"
        },
        {
          text: "エネルギーが eV 単位で与えられている場合、hc ≈ 1.24×10⁻⁶ eV·m を用いると波長を見通しよく計算できる。",
          math: "\\lambda \\approx \\frac{1.24 \\times 10^{-6}\\,\\text{eV}\\cdot\\text{m}}{(E_n - E_m)\\,[\\text{eV}]}"
        }
      ],
      example: {
        question: "水素原子が n = 3（E₃ = −1.51 eV）から n = 2（E₂ = −3.40 eV）へ遷移するとき放出される光子のエネルギー ΔE [eV] と波長 λ [m] を求めよ（hc = 1.24×10⁻⁶ eV·m）。",
        math: "\\Delta E = E_3 - E_2 = -1.51 - (-3.40) = 1.89\\,\\text{eV}\\\\ \\lambda = \\frac{hc}{\\Delta E} = \\frac{1.24 \\times 10^{-6}}{1.89} \\approx 6.56 \\times 10^{-7}\\,\\text{m}",
        answer: "ΔE = 1.89 eV、λ ≈ 6.56×10⁻⁷ m（656 nm、赤色光）"
      },
      keywords: "振動数条件 遷移 発光スペクトル 吸収スペクトル 線スペクトル エネルギー準位 水素原子",
      curriculumNote: "原子がとびとびの線スペクトル（輝線・吸収線）を示す理由を直接説明する量子論の基本式。"
    },
    {
      id: "physics-half-life",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "原子構造・原子核・素粒子",
      title: "放射性崩壊の半減期と残存原子核数",
      formula: "N(t) = N_0 \\left(\\frac{1}{2}\\right)^{t/T}",
      summary: "不安定な放射性同位体の原子核は一定の確率で崩壊し、半減期 T が経過するごとに残存する原子核の数 N(t) は半分になる。",
      conditions: "N(t)：時刻 t に残存する放射性原子核の数、N₀：時刻 t = 0 での初期原子核数、T：半減期 [s, 日, 年など]、t：経過時間（T と同じ単位）。崩壊定数 λ を用いると N(t) = N₀ e^(−λt)、T = (ln 2)/λ。",
      steps: [
        {
          text: "微小時間 Δt に崩壊する原子核数 −ΔN は、その瞬間に存在する原子核数 N に比例する（比例定数 λ は崩壊定数）。",
          math: "\\frac{dN}{dt} = -\\lambda N \\implies N(t) = N_0 e^{-\\lambda t}"
        },
        {
          text: "原子核数が半分 N₀/2 になる時間（半減期 T）を代入すると、e^(−λT) = 1/2 となる。",
          math: "\\frac{1}{2}N_0 = N_0 e^{-\\lambda T} \\implies e^{-\\lambda} = \\left(\\frac{1}{2}\\right)^{1/T}"
        },
        {
          text: "したがって任意の時刻 t における残存原子核数は半減期 T を用いて表される。",
          math: "N(t) = N_0 \\left(\\frac{1}{2}\\right)^{t/T}"
        }
      ],
      example: {
        question: "半減期 T = 8.0 日の放射性ヨウ素 ¹³¹I の原子核が最初 N₀ = 1.6×10¹² 個あった。24 日後に崩壊せずに残っている原子核数 N を求めよ。",
        math: "N = N_0\\left(\\frac{1}{2}\\right)^{t/T} = 1.6 \\times 10^{12} \\times \\left(\\frac{1}{2}\\right)^{24/8.0} = 1.6 \\times 10^{12} \\times \\frac{1}{8} = 2.0 \\times 10^{11}\\,\\text{個}",
        answer: "2.0×10¹¹ 個"
      },
      keywords: "半減期 放射性崩壊 崩壊定数 放射性同位体 炭素14 年代測定 放射能 ベクレル",
      curriculumNote: "¹⁴C による放射性炭素年代測定や、放射能（単位時間あたりの崩壊数 A = λN）の計算に応用される。"
    },
    {
      id: "physics-mass-defect-binding",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "原子構造・原子核・素粒子",
      title: "質量とエネルギーの等価性・質量欠損と結合エネルギー",
      formula: "E = \\Delta m c^2,\\quad \\Delta m = Z m_p + (A - Z) m_n - M",
      summary: "原子核の質量 M は構成する陽子と中性子の質量の和より小さく、その差（質量欠損 Δm）に c² を掛けた値が核子を結びつける結合エネルギーになる。",
      conditions: "E：結合エネルギー [J]、Δm：質量欠損 [kg]、c：真空中の光速（約 3.00×10⁸ m/s）、Z：陽子数（原子番号）、A：質量数、m_p, m_n：陽子・中性子の質量、M：原子核の質量。",
      steps: [
        {
          text: "アインシュタインの特殊相対性理論によれば、質量 m は静止エネルギー E = m c² と等価である。",
          math: "E = mc^2"
        },
        {
          text: "陽子 Z 個と中性子 (A − Z) 個が結合して原子核をつくるとき、質量の合計は Δm だけ減少する（質量欠損）。",
          math: "\\Delta m = Z m_p + (A - Z) m_n - M > 0"
        },
        {
          text: "失われた質量 Δm に相当するエネルギー B = Δm c² が結合エネルギーであり、1核子あたりの結合エネルギー B/A が大きいほど原子核は安定である（鉄 ⁵⁶Fe 付近で最大）。",
          math: "B = \\Delta m c^2,\\quad 1\\,\\text{u} \\cdot c^2 \\approx 931.5\\,\\text{MeV}"
        }
      ],
      example: {
        question: "ヘリウム原子核 ⁴₂He の質量欠損が Δm = 0.0304 u であるとき、結合エネルギー B と1核子あたりの結合エネルギー B/A を MeV 単位で求めよ（1 u·c² = 931.5 MeV）。",
        math: "B = 0.0304 \\times 931.5 \\approx 28.3\\,\\text{MeV}\\\\ \\frac{B}{A} = \\frac{28.3}{4} \\approx 7.08\\,\\text{MeV}",
        answer: "B ≈ 28.3 MeV、1核子あたり約 7.08 MeV"
      },
      keywords: "質量欠損 結合エネルギー 質量とエネルギーの等価性 E=mc2 原子質量単位 核力 安定性",
      curriculumNote: "原子の質量表が与えられたとき電子の質量が反応前後で相殺されるか確認することが計算ミス防止のコツ。"
    },
    {
      id: "physics-nuclear-balance-particles",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "原子構造・原子核・素粒子",
      title: "原子核反応とα・β・γ崩壊の保存則",
      formula: "\\sum A_{\\text{前}} = \\sum A_{\\text{後}},\\quad \\sum Z_{\\text{前}} = \\sum Z_{\\text{後}}",
      summary: "すべての原子核反応と放射性崩壊において、反応前後で質量数 A（核子数）の和と原子番号 Z（電気量）の和が厳密に保存される。",
      conditions: "A：質量数（陽子数＋中性子数）、Z：原子番号（電荷数）。α粒子は ⁴₂He、β⁻粒子は ⁰₋₁e、陽子は ¹₁p、中性子は ¹₀n、γ線は ⁰₀γ。",
      steps: [
        {
          text: "【α崩壊】ヘリウム原子核 ⁴₂He を放出するため、質量数は 4 減り、原子番号は 2 減る。",
          math: "{}^{A}_{Z}\\text{X} \\to {}^{A-4}_{Z-2}\\text{Y} + {}^{4}_{2}\\text{He}"
        },
        {
          text: "【β⁻崩壊】核内の中性子が陽子・電子・反電子ニュートリノに変わるため、質量数は変わらず原子番号が 1 増える。",
          math: "{}^{A}_{Z}\\text{X} \\to {}^{A}_{Z+1}\\text{Y} + {}^{0}_{-1}\\text{e} + \\bar{\\nu}_e"
        },
        {
          text: "【γ崩壊】励起状態の原子核が電磁波（γ線光子）を放出して安定化する過程であり、A も Z も変化しない。",
          math: "{}^{A}_{Z}\\text{X}^* \\to {}^{A}_{Z}\\text{X} + \\gamma"
        }
      ],
      example: {
        question: "ウラン ²³⁸₉₂U が複数回の α 崩壊と β⁻ 崩壊を経て安定な鉛 ²⁰⁶₈₂Pb になった。α 崩壊の回数 x と β⁻ 崩壊の回数 y を求めよ。",
        math: "\\text{質量数の保存}:\\; 238 = 206 + 4x \\implies 4x = 32 \\implies x = 8\\\\ \\text{原子番号の保存}:\\; 92 = 82 + 2x - y \\implies y = 82 + 16 - 92 = 6",
        answer: "α崩壊 8 回、β⁻崩壊 6 回"
      },
      keywords: "α崩壊 β崩壊 γ崩壊 原子核反応 質量数保存 電荷保存 ニュートリノ 崩壊系列",
      curriculumNote: "未知粒子の同定や崩壊回数の決定は共通テスト・二次試験ともに基本得点源となる重要単元。"
    },
    {
      id: "physics-nuclear-reactions-solar-energy",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "原子構造・原子核・素粒子",
      title: "核分裂・核融合の反応エネルギー（Q値）",
      formula: "Q = \\left(\\sum m_{\\text{前}} - \\sum m_{\\text{後}}\\right)c^2 = \\sum B_{\\text{後}} - \\sum B_{\\text{前}}",
      summary: "核分裂や太陽の核融合では、反応後の総質量が反応前より減少する（結合エネルギーの和が増加する）ことで、莫大なエネルギー Q が放出される。",
      conditions: "Q：核反応エネルギー（Q > 0 で発熱反応、Q < 0 で吸熱反応）[J または MeV]、m_前, m_後：反応前後の静止質量、B_前, B_後：反応前後の原子核の結合エネルギー。",
      steps: [
        {
          text: "反応前後の総エネルギー（静止エネルギー＋運動エネルギー）の保存から、運動エネルギーの増加量 Q は質量の減少分に c² を掛けた値に等しい。",
          math: "Q = \\left(\\sum m_{\\text{前}} - \\sum m_{\\text{後}}\\right)c^2"
        },
        {
          text: "各原子核の質量を核子質量と結合エネルギー B で M = Z m_p + (A − Z)m_n − B/c² と書き換えると、核子数の保存により B の差で表せる。",
          math: "Q = \\sum B_{\\text{後}} - \\sum B_{\\text{前}}"
        },
        {
          text: "軽い核どうしの核融合（太陽の陽子-陽子連鎖反応や D-T 反応）と、重い核（²³⁵U など）の核分裂は、いずれも 1 核子あたり結合エネルギーが増える発熱反応である。",
          math: "{}^{2}_{1}\\text{H} + {}^{3}_{1}\\text{H} \\to {}^{4}_{2}\\text{He} + {}^{1}_{0}\\text{n} + 17.6\\,\\text{MeV}"
        }
      ],
      example: {
        question: "D-T 核融合反応 ²₁H + ³₁H → ⁴₂He + ¹₀n で放出されるエネルギー Q [MeV] を求めよ。質量は ²₁H: 2.01410 u、³₁H: 3.01605 u、⁴₂He: 4.00260 u、¹₀n: 1.00866 u、1 u·c² = 931.5 MeV とする。",
        math: "\\Delta m = (2.01410 + 3.01605) - (4.00260 + 1.00866) = 0.01889\\,\\text{u}\\\\ Q = 0.01889 \\times 931.5 \\approx 17.6\\,\\text{MeV}",
        answer: "約 17.6 MeV"
      },
      keywords: "核融合 核分裂 反応エネルギー Q値 太陽エネルギー ウラン 結合エネルギー 質量差",
      curriculumNote: "質量比較では「前 − 後」、結合エネルギー比較では「後 − 前」と符号が逆になる点に注意。"
    },

    // --- 物理学と未来（1件） ---
    {
      id: "physics-model-time-step-validation",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "物理学と未来",
      title: "数値シミュレーションのオイラー法とモデル検証",
      formula: "v_{n+1} = v_n + a_n \\Delta t,\\quad x_{n+1} = x_n + v_n \\Delta t",
      summary: "空気抵抗や多体問題のように解析解が得にくい運動方程式も、微小時間 Δt ごとに速度と位置を逐次更新する数値計算で予測し、観測データと比較してモデルを検証できる。",
      conditions: "x_n, v_n, a_n：時刻 t_n = nΔt における位置・速度・加速度（a_n = F(x_n, v_n, t_n)/m）、Δt：時間刻み幅 [s]。Δt を小さくするほど離散化誤差は減るが計算回数が増える。",
      steps: [
        {
          text: "対象の物理モデル（重力・空気抵抗・万有引力など）から運動方程式を立て、現時刻の加速度 a_n = F_n / m を計算する。",
          math: "a_n = \\frac{F(x_n, v_n, t_n)}{m}"
        },
        {
          text: "短い時間刻み Δt の間は加速度・速度が一定と近似し、次ステップの速度と位置を更新する（前進オイラー法）。",
          math: "v_{n+1} = v_n + a_n \\Delta t,\\quad x_{n+1} = x_n + v_n \\Delta t"
        },
        {
          text: "時間刻み Δt を半分にしたときの収束性を確認し、理論解や実験測定値との残差（誤差）を評価してモデルの妥当性を検証する。",
          math: "\\text{相対誤差} = \\frac{|x_{\\text{計算}} - x_{\\text{実測}}|}{|x_{\\text{実測}}|}"
        }
      ],
      example: {
        question: "初速度 v₀ = 0、初期位置 x₀ = 0 から自由落下（a = g = 9.8 m/s² 一定）する物体を、時間刻み Δt = 0.10 s のオイラー法で時刻 t = 0.20 s（n = 2）まで計算し、厳密解 x = (1/2)gt² と比較せよ。",
        math: "n=1\\,(t=0.10\\,\\text{s}):\\; v_1 = 0 + 9.8(0.10) = 0.98\\,\\text{m/s},\\; x_1 = 0 + 0(0.10) = 0\\,\\text{m}\\\\ n=2\\,(t=0.20\\,\\text{s}):\\; v_2 = 0.98 + 9.8(0.10) = 1.96\\,\\text{m/s},\\; x_2 = 0 + 0.98(0.10) = 0.098\\,\\text{m}\\\\ x_{\\text{厳密}} = \\frac{1}{2}(9.8)(0.20)^2 = 0.196\\,\\text{m} \\implies \\text{誤差 } 0.098\\,\\text{m}",
        answer: "オイラー法：x₂ = 0.098 m、v₂ = 1.96 m/s（厳密解 0.196 m より 0.098 m 小さい。Δt をさらに小さくすると厳密解へ収束する）"
      },
      keywords: "数値シミュレーション オイラー法 時間刻み モデル検証 誤差 離散化 物理学と未来 探究",
      curriculumNote: "新学習指導要領「物理学が築く未来」に対応。モデル化・数値計算・観測比較の探究サイクルを体験する。"
    },

    // =========================================================================
    // Part 2B: 入試発展・重要応用 16公式（すべて advanced: true）
    // =========================================================================

    {
      id: "physics-conical-pendulum",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "円運動・単振動・万有引力",
      title: "円錐振り子の周期と張力",
      formula: "T = 2\\pi\\sqrt{\\frac{l\\cos\\theta}{g}},\\quad S = \\frac{mg}{\\cos\\theta}",
      summary: "長さ l の糸につるしたおもりが鉛直と角 θ を保って水平面内で等速円運動するとき、周期は天井から円運動面までの高さ h = l cosθ のみで決まる。",
      conditions: "T：周期 [s]、S：糸の張力 [N]、l：糸の長さ [m]、θ：糸と鉛直線のなす角（0 < θ < π/2）、m：おもりの質量 [kg]、g：重力加速度 [m/s²]。角速度は ω > √(g/l) のとき θ > 0 が成立。",
      steps: [
        {
          text: "おもりに働く張力 S の鉛直成分が重力 mg とつり合うことから、張力 S が定まる。",
          math: "S\\cos\\theta = mg \\implies S = \\frac{mg}{\\cos\\theta}"
        },
        {
          text: "張力の水平成分 S sinθ が半径 r = l sinθ の等速円運動の向心力となる。",
          math: "m(l\\sin\\theta)\\omega^2 = S\\sin\\theta = mg\\tan\\theta"
        },
        {
          text: "sinθ (> 0) を両辺から約分して角速度 ω と周期 T = 2π/ω を求める。",
          math: "\\omega = \\sqrt{\\frac{g}{l\\cos\\theta}} \\implies T = \\frac{2\\pi}{\\omega} = 2\\pi\\sqrt{\\frac{l\\cos\\theta}{g}}"
        }
      ],
      example: {
        question: "長さ l = 0.50 m の糸の端に質量 m = 0.50 kg のおもりをつけ、鉛直と θ = 60° の角を保って円錐振り子として回転させた。糸の張力 S と周期 T を求めよ（g = 9.8 m/s²）。",
        math: "S = \\frac{mg}{\\cos 60^\\circ} = \\frac{0.50 \\times 9.8}{0.50} = 9.8\\,\\text{N}\\\\ T = 2\\pi\\sqrt{\\frac{0.50 \\times 0.50}{9.8}} = \\frac{\\pi}{\\sqrt{9.8}} \\approx 1.0\\,\\text{s}",
        answer: "S = 9.8 N、T ≈ 1.0 s"
      },
      keywords: "円錐振り子 等速円運動 向心力 張力 周期 鉛直つり合い 発展",
      curriculumNote: "水平面内の円運動の典型モデル。微小角（cosθ ≈ 1）では単振り子の周期 2π√(l/g) に一致する。",
      advanced: true
    },
    {
      id: "physics-atwood-machine",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "平面運動・剛体・運動量",
      title: "アトウッドの器械の加速度と張力",
      formula: "a = \\frac{m_1 - m_2}{m_1 + m_2}g,\\quad T = \\frac{2m_1 m_2}{m_1 + m_2}g",
      summary: "軽くなめらかな定滑車に掛けた糸の両端に質量 m₁, m₂ のおもりを結ぶと、重力差 (m₁ − m₂)g が全質量 (m₁ + m₂) を加速させ、滑車を支える力は 2T になる。",
      conditions: "a：加速度の大きさ [m/s²]（m₁ > m₂ のとき m₁ が下降・m₂ が上昇）、T：糸の張力 [N]、m₁, m₂：おもりの質量 [kg]、g：重力加速度 [m/s²]。糸と滑車の質量および摩擦は無視する。",
      steps: [
        {
          text: "m₁ の下向きと m₂ の上向きを正として、共通の加速度 a と共通の張力 T で2つの運動方程式を立てる。",
          math: "\\begin{cases} m_1 a = m_1 g - T \\\\ m_2 a = T - m_2 g \\end{cases}"
        },
        {
          text: "2式を辺々加えて張力 T を消去し、加速度 a を求める。",
          math: "(m_1 + m_2)a = (m_1 - m_2)g \\implies a = \\frac{m_1 - m_2}{m_1 + m_2}g"
        },
        {
          text: "得られた a を第2式に代入して張力 T を求める。なお 2T ≤ (m₁ + m₂)g なので滑車の軸にかかる力は静止時より小さくなる。",
          math: "T = m_2(g + a) = m_2\\left(1 + \\frac{m_1 - m_2}{m_1 + m_2}\\right)g = \\frac{2m_1 m_2}{m_1 + m_2}g"
        }
      ],
      example: {
        question: "軽くなめらかな定滑車に質量 m₁ = 3.0 kg と m₂ = 2.0 kg のおもりを糸で結んで静かに放した。おもりの加速度の大きさ a と糸の張力 T を求めよ（g = 9.8 m/s²）。",
        math: "a = \\frac{3.0 - 2.0}{3.0 + 2.0} \\times 9.8 = 1.96 \\approx 2.0\\,\\text{m/s}^2\\\\ T = \\frac{2 \\times 3.0 \\times 2.0}{3.0 + 2.0} \\times 9.8 = 2.4 \\times 9.8 = 23.52 \\approx 24\\,\\text{N}",
        answer: "a ≈ 2.0 m/s²（1.96 m/s²）、T ≈ 24 N（23.5 N）"
      },
      keywords: "アトウッドの器械 定滑車 連結物体 運動方程式 張力 加速度 動滑車 発展",
      curriculumNote: "2物体の連立運動方程式の基本形。動滑車を組み合わせた2段アトウッド問題や慣性力問題へ発展する。",
      advanced: true
    },
    {
      id: "physics-banked-curve",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "円運動・単振動・万有引力",
      title: "傾斜角のあるカーブの標準速さと最大速さ",
      formula: "v_0 = \\sqrt{gr\\tan\\theta},\\quad v_{\\max} = \\sqrt{gr\\frac{\\sin\\theta + \\mu\\cos\\theta}{\\cos\\theta - \\mu\\sin\\theta}}",
      summary: "角度 θ だけ内側に傾いたバンク（傾斜カーブ）では、摩擦なしでも垂直抗力の水平成分により速さ v₀ = √(gr tanθ) で曲がれ、静止摩擦係数 μ があると最大速さ v_max まで耐えられる。",
      conditions: "v₀：摩擦力 0 で曲がれる標準速さ [m/s]、v_max：外側に滑らずに曲がれる最大速さ [m/s]、r：カーブの半径 [m]、θ：路面の傾斜角、μ：静止摩擦係数（μ tanθ < 1 が必要）、g：重力加速度 [m/s²]。",
      steps: [
        {
          text: "摩擦がない場合、垂直抗力 N の鉛直成分が重力とつり合い、水平成分が向心力を担う。",
          math: "N\\cos\\theta = mg,\\quad N\\sin\\theta = m\\frac{v_0^2}{r} \\implies \\tan\\theta = \\frac{v_0^2}{gr} \\implies v_0 = \\sqrt{gr\\tan\\theta}"
        },
        {
          text: "v > v₀ では外側に滑り出そうとするため、斜面に沿って下向きに最大静止摩擦力 μN が働く。鉛直方向のつり合いと水平方向の運動方程式を立てる。",
          math: "\\begin{cases} N\\cos\\theta - \\mu N\\sin\\theta = mg \\\\ N\\sin\\theta + \\mu N\\cos\\theta = m\\dfrac{v_{\\max}^2}{r} \\end{cases}"
        },
        {
          text: "第2式を第1式で割って N を消去すると最大速さ v_max が導かれる。",
          math: "\\frac{v_{\\max}^2}{gr} = \\frac{\\sin\\theta + \\mu\\cos\\theta}{\\cos\\theta - \\mu\\sin\\theta} \\implies v_{\\max} = \\sqrt{gr\\frac{\\sin\\theta + \\mu\\cos\\theta}{\\cos\\theta - \\mu\\sin\\theta}}"
        }
      ],
      example: {
        question: "半径 r = 100 m のカーブの路面が tanθ = 0.20 だけ内側に傾いている。横方向の摩擦力が 0 のまま安全に通過できる標準速さ v₀ を求めよ（g = 9.8 m/s²）。",
        math: "v_0 = \\sqrt{gr\\tan\\theta} = \\sqrt{9.8 \\times 100 \\times 0.20} = \\sqrt{196} = 14\\,\\text{m/s}",
        answer: "14 m/s（時速約 50 km/h）"
      },
      keywords: "バンク カーブ 傾斜角 遠心力 向心力 静止摩擦係数 等速円運動 発展",
      curriculumNote: "座標軸を斜面方向ではなく「水平・鉛直」にとる方が向心加速度を分解せずに済み、計算ミスが激減する。",
      advanced: true
    },
    {
      id: "physics-two-body-reduced-mass",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "円運動・単振動・万有引力",
      title: "二体問題の換算質量と相対単振動",
      formula: "\\mu = \\frac{m_1 m_2}{m_1 + m_2},\\quad T = 2\\pi\\sqrt{\\frac{\\mu}{k}}",
      summary: "ばね定数 k で結ばれた2物体（質量 m₁, m₂）の自由運動は、重心の等速運動と換算質量 μ の1物体による相対単振動に完全分離できる。",
      conditions: "μ：換算質量 [kg]、m₁, m₂：2物体の質量 [kg]、k：ばね定数 [N/m]、T：相対単振動の周期 [s]。外力が働かないなめらかな水平面上などで成り立つ。",
      steps: [
        {
          text: "2物体の位置を x₁, x₂、ばねの自然長を l₀、伸びを X = (x₂ − x₁) − l₀ として各物体の運動方程式を立てる。",
          math: "m_1 a_1 = kX,\\quad m_2 a_2 = -kX"
        },
        {
          text: "それぞれの両辺を m₁, m₂ で割って辺々引くと、相対加速度 A = a₂ − a₁ に関する単振動の方程式が得られる。",
          math: "a_2 - a_1 = -\\left(\\frac{1}{m_1} + \\frac{1}{m_2}\\right)kX \\implies \\mu\\frac{d^2 X}{dt^2} = -kX\\quad \\left(\\frac{1}{\\mu} = \\frac{1}{m_1} + \\frac{1}{m_2}\\right)"
        },
        {
          text: "したがって換算質量 μ = m₁m₂/(m₁ + m₂) をもつ単振動となり、周期 T と相対運動エネルギーが簡潔に表せる。",
          math: "T = 2\\pi\\sqrt{\\frac{\\mu}{k}},\\quad K_{\\text{全}} = \\frac{1}{2}(m_1 + m_2)v_G^2 + \\frac{1}{2}\\mu(v_2 - v_1)^2"
        }
      ],
      example: {
        question: "なめらかな水平面上で質量 m₁ = 2.0 kg と m₂ = 6.0 kg の物体をばね定数 k = 600 N/m の軽いばねで結んで振動させたときの周期 T を求めよ。",
        math: "\\mu = \\frac{m_1 m_2}{m_1 + m_2} = \\frac{2.0 \\times 6.0}{2.0 + 6.0} = 1.5\\,\\text{kg}\\\\ T = 2\\pi\\sqrt{\\frac{1.5}{600}} = 2\\pi\\sqrt{\\frac{1}{400}} = \\frac{\\pi}{10} \\approx 0.31\\,\\text{s}",
        answer: "π/10 s（約 0.31 s）"
      },
      keywords: "二体問題 換算質量 相対単振動 重心系 ばね 運動量保存 エネルギー分離 発展",
      curriculumNote: "難関大力学の定番手法。重心から見た運動エネルギー分離 K = (1/2)M v_G² + (1/2)μ v_rel² は衝突のエネルギー損失計算にも威力絶大。",
      advanced: true
    },
    {
      id: "physics-kepler-third-law",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "円運動・単振動・万有引力",
      title: "ケプラーの第3法則と楕円軌道の周期",
      formula: "\\frac{T^2}{a^3} = \\frac{4\\pi^2}{GM} = \\text{一定}",
      summary: "質量 M の中心天体の周囲を楕円軌道で公転する天体では、公転周期 T の2乗と長半径 a の3乗の比が中心天体の質量 M のみで決まる定数になる。",
      conditions: "T：公転周期 [s]、a：楕円軌道の長半径（近日点距離 r_min と遠日点距離 r_max の平均 a = (r_min + r_max)/2）[m]、G：万有引力定数、M：中心天体の質量 [kg]（M ≫ m）。",
      steps: [
        {
          text: "まず半径 a の円軌道では、万有引力が向心力となる運動方程式から T²/a³ が得られる。",
          math: "m a\\left(\\frac{2\\pi}{T}\\right)^2 = G\\frac{Mm}{a^2} \\implies \\frac{T^2}{a^3} = \\frac{4\\pi^2}{GM}"
        },
        {
          text: "一般の楕円軌道（長半径 a、短半径 b）でも、面積速度一定と力学的エネルギー保存 E = −GMm/(2a) から面積速度 h_s = (1/2)√(GMa(1−e²)) = (b/(2a))√(GMa) が導かれる。",
          math: "E = -G\\frac{Mm}{2a},\\quad \\frac{\\Delta S}{\\Delta t} = \\frac{b}{2a}\\sqrt{GMa}"
        },
        {
          text: "楕円の全面積 πab を面積速度で割ると周期 T が得られ、短半径 b が消えて円軌道と同一の法則が成り立つ。",
          math: "T = \\frac{\\pi ab}{\\Delta S/\\Delta t} = 2\\pi\\sqrt{\\frac{a^3}{GM}} \\implies \\frac{T^2}{a^3} = \\frac{4\\pi^2}{GM}"
        }
      ],
      example: {
        question: "地球の公転軌道半径を 1.0 AU、公転周期を 1.0 年とする。近日点距離が 1.0 AU、遠日点距離が 7.0 AU の楕円軌道で太陽を周回する小天体の公転周期 T を求めよ。",
        math: "a = \\frac{1.0 + 7.0}{2} = 4.0\\,\\text{AU}\\\\ \\frac{T^2}{4.0^3} = \\frac{1.0^2}{1.0^3} \\implies T = \\sqrt{64} = 8.0\\,\\text{年}",
        answer: "8.0 年"
      },
      keywords: "ケプラーの第3法則 調和の法則 楕円軌道 長半径 公転周期 万有引力 ホーマン遷移軌道 発展",
      curriculumNote: "ホーマン遷移軌道（近日点から遠日点まで T/2 で移動）の到達時間計算など宇宙力学の入試問題で頻出。",
      advanced: true
    },
    {
      id: "physics-isothermal-work",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "熱力学第一法則・熱機関",
      title: "理想気体の等温変化における仕事",
      formula: "W = nRT\\ln\\frac{V_2}{V_1} = nRT\\ln\\frac{p_1}{p_2}",
      summary: "理想気体を温度 T 一定のまま体積 V₁ から V₂ へ準静的に変化させると、気体が外部にする仕事 W は自然対数を含む nRT ln(V₂/V₁) となり、吸収した熱量 Q に等しい。",
      conditions: "W：気体が外部にした仕事 [J]、n：物質量 [mol]、R：気体定数 [J/(mol·K)]、T：絶対温度 [K]、V₁, V₂：変化前後の体積 [m³]、p₁, p₂：変化前後の圧力 [Pa]。等温準静的変化で ΔU = 0。",
      steps: [
        {
          text: "状態方程式より等温変化では p(V) = nRT/V であり、微小体積変化 dV の仕事は dW = p dV である。",
          math: "W = \\int_{V_1}^{V_2} p\\,dV = \\int_{V_1}^{V_2} \\frac{nRT}{V}\\,dV"
        },
        {
          text: "nRT は定数なので積分の外に出し、1/V を積分する。",
          math: "W = nRT\\Big[\\ln V\\Big]_{V_1}^{V_2} = nRT\\ln\\frac{V_2}{V_1}"
        },
        {
          text: "ボイルの法則 p₁V₁ = p₂V₂ より V₂/V₁ = p₁/p₂ と書き換えられ、等温変化では ΔU = 0 なので熱力学第一法則より吸熱量 Q = W となる。",
          math: "Q = \\Delta U + W = 0 + nRT\\ln\\frac{V_2}{V_1} = nRT\\ln\\frac{p_1}{p_2}"
        }
      ],
      example: {
        question: "n = 2.0 mol の理想気体を絶対温度 T = 300 K に保ったまま、体積をゆっくり 2 倍に膨張させた。気体が外部にした仕事 W を求めよ（R = 8.31 J/(mol·K)、ln 2 = 0.693）。",
        math: "W = nRT\\ln\\frac{2V_1}{V_1} = 2.0 \\times 8.31 \\times 300 \\times 0.693 \\approx 3.46 \\times 10^3\\,\\text{J}",
        answer: "約 3.5×10³ J（3.46×10³ J）"
      },
      keywords: "等温変化 仕事 自然対数 積分 理想気体 カルノーサイクル 熱力学第一法則 発展",
      curriculumNote: "数Ⅲの積分 ∫(1/V)dV = ln V を用いるため、難関大のカルノーサイクル効率導出や等温・断熱比較で出題される。",
      advanced: true
    },
    {
      id: "physics-molar-heat-mix",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "熱力学第一法則・熱機関",
      title: "混合気体の定積モル比熱と内部エネルギー",
      formula: "C_V = \\frac{n_1 C_{V1} + n_2 C_{V2}}{n_1 + n_2},\\quad U = (n_1 C_{V1} + n_2 C_{V2})T",
      summary: "異なる2種類の理想気体を混ぜた混合気体の内部エネルギーは各成分の和になり、全体の定積モル比熱 C_V は物質量による加重平均で表される。",
      conditions: "C_V：混合気体の定積モル比熱 [J/(mol·K)]、n₁, n₂：各気体の物質量 [mol]、C_V1, C_V2：各成分の定積モル比熱（単原子は (3/2)R、二原子は (5/2)R）、T：混合気体の絶対温度 [K]。",
      steps: [
        {
          text: "理想気体どうしの混合では分子間相互作用がないため、全内部エネルギー U は各気体の内部エネルギーの和になる。",
          math: "U = U_1 + U_2 = n_1 C_{V1} T + n_2 C_{V2} T = (n_1 C_{V1} + n_2 C_{V2})T"
        },
        {
          text: "全物質量 n = n₁ + n₂ に対して U = n C_V T と比較することで、混合気体の定積モル比熱 C_V が求まる。",
          math: "C_V = \\frac{n_1 C_{V1} + n_2 C_{V2}}{n_1 + n_2}"
        },
        {
          text: "マイヤーの関係より混合気体の定圧モル比熱は C_p = C_V + R、比熱比は γ = C_p / C_V として断熱変化などにも適用できる。",
          math: "C_p = C_V + R,\\quad \\gamma = \\frac{C_p}{C_V} = 1 + \\frac{R}{C_V}"
        }
      ],
      example: {
        question: "単原子分子理想気体 2.0 mol（C_V1 = (3/2)R）と二原子分子理想気体 3.0 mol（C_V2 = (5/2)R）の混合気体の定積モル比熱 C_V と定圧モル比熱 C_p を気体定数 R で表せ。",
        math: "C_V = \\frac{2.0 \\cdot \\frac{3}{2}R + 3.0 \\cdot \\frac{5}{2}R}{2.0 + 3.0} = \\frac{3.0R + 7.5R}{5.0} = 2.1R = \\frac{21}{10}R\\\\ C_p = C_V + R = 3.1R = \\frac{31}{10}R",
        answer: "C_V = 2.1R（21R/10）、C_p = 3.1R（31R/10）"
      },
      keywords: "混合気体 定積モル比熱 定圧モル比熱 内部エネルギー 加重平均 比熱比 熱混合 発展",
      curriculumNote: "断熱容器内の仕切りを外して異なる気体を混合する問題で、全内部エネルギー保存から平衡温度を求める際に必須。",
      advanced: true
    },
    {
      id: "physics-doppler-wind-reflector",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "正弦波・ドップラー効果",
      title: "風・反射板がある場合のドップラー効果",
      formula: "f' = \\frac{V + w - v_o}{V + w - v_s}f,\\quad f_{\\text{反射}} = \\frac{V + u}{V - u}f",
      summary: "音源から観測者向きに風速 w の風があるときは音速 V を V + w に置き換え、速さ u で近づく反射板による反射音は2段階のドップラー効果として計算する。",
      conditions: "f：元の振動数 [Hz]、V：無風時の音速 [m/s]、w：音源→観測者向きの風速 [m/s]、v_s, v_o：音源→観測者向きを正とした音源・観測者の速度 [m/s]。反射式は静止音源・静止観測者に対し反射板が速さ u で近づく無風時。",
      steps: [
        {
          text: "風速 w の風が音源から観測者へ向かって吹いているとき、地面に対する音波の伝わる速さは V + w になる。",
          math: "\\lambda' = \\frac{V + w - v_s}{f},\\quad f' = \\frac{V + w - v_o}{\\lambda'} = \\frac{V + w - v_o}{V + w - v_s}f"
        },
        {
          text: "速さ u で近づく反射板の場合、まず反射板を「速さ u で近づく観測者」とみなして受け取る振動数 f₁ を求める。",
          math: "f_1 = \\frac{V + u}{V}f"
        },
        {
          text: "次に反射板を「振動数 f₁ を出しながら速さ u で近づく音源」とみなして、静止観測者が聞く反射音の振動数を得る。",
          math: "f_{\\text{反射}} = \\frac{V}{V - u}f_1 = \\frac{V + u}{V - u}f"
        }
      ],
      example: {
        question: "無風時の音速を V = 340 m/s とする。音源から静止観測者へ向かって風速 w = 10 m/s の風が吹く中、振動数 f = 660 Hz の音源が速さ v_s = 20 m/s で観測者に近づくとき、観測者が聞く振動数 f' を求めよ。",
        math: "f' = \\frac{V + w - 0}{V + w - v_s}f = \\frac{340 + 10}{340 + 10 - 20} \\times 660 = \\frac{350}{330} \\times 660 = 700\\,\\text{Hz}",
        answer: "700 Hz"
      },
      keywords: "ドップラー効果 風 反射板 2段階ドップラー うなり 音速 振動数 発展",
      curriculumNote: "風と反射板が同時にある場合は、行き（+w）と帰り（−w）で風の符号が反転する点に注意すると完全攻略できる。",
      advanced: true
    },
    {
      id: "physics-wedge-air-film",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "光の屈折・レンズ・干渉",
      title: "くさび形空気層とニュートンリングの干渉条件",
      formula: "2d = \\left(m + \\frac{1}{2}\\right)\\lambda\\;\\text{（反射明線）},\\quad r_m = \\sqrt{\\left(m + \\frac{1}{2}\\right)R\\lambda}",
      summary: "2枚のガラス間の薄い空気層（厚さ d）での反射光干渉では、下面（空気→ガラス）の反射で位相が π ずれるため、2d = (m + 1/2)λ が明線条件となる。",
      conditions: "d：空気層の厚さ [m]、λ：光の波長 [m]、m = 0, 1, 2, …：干渉次数、R：平凸レンズの球面半径 [m]、r_m：ニュートンリングの反射明環半径 [m]（r ≪ R）。空気層を屈折率 n の液体で満たすと 2nd になる。",
      steps: [
        {
          text: "空気層上面（ガラス→空気）は自由端反射（位相ずれ 0）、下面（空気→ガラス）は固定端反射（位相ずれ π、光路差 λ/2 相当）となる。",
          math: "\\text{実効光路差} = 2d + \\frac{\\lambda}{2}"
        },
        {
          text: "したがって反射光の強め合い（明線）と弱め合い（暗線）の条件は次のようになる（d = 0 の接点は暗くなる）。",
          math: "\\text{明線}:\\; 2d = \\left(m + \\frac{1}{2}\\right)\\lambda,\\quad \\text{暗線}:\\; 2d = m\\lambda\\quad (m = 0, 1, 2, \\dots)"
        },
        {
          text: "ニュートンリングでは三平方の定理 R² = r² + (R − d)² から d² ≪ 2Rd の近似で d ≈ r²/(2R) となるため、2d = r²/R を代入して半径を得る。",
          math: "\\frac{r_m^2}{R} = \\left(m + \\frac{1}{2}\\right)\\lambda \\implies r_m = \\sqrt{\\left(m + \\frac{1}{2}\\right)R\\lambda}"
        }
      ],
      example: {
        question: "曲率半径 R = 2.5 m の平凸レンズを平面ガラス上に置き、波長 λ = 6.4×10⁻⁷ m の単色光を真上から当てた。m = 2 の反射明環（中心から3番目の明環）の半径 r₂ を求めよ。",
        math: "r_2 = \\sqrt{\\left(2 + \\frac{1}{2}\\right)R\\lambda} = \\sqrt{2.5 \\times 2.5 \\times 6.4 \\times 10^{-7}} = \\sqrt{4.0 \\times 10^{-6}} = 2.0 \\times 10^{-3}\\,\\text{m}",
        answer: "2.0×10⁻³ m（2.0 mm）"
      },
      keywords: "くさび形空気層 ニュートンリング 薄膜干渉 固定端反射 位相のずれ 曲率半径 明環 暗環 発展",
      curriculumNote: "透過光では下面・上面とも反射回数の偶奇が変わり明暗が逆転すること、液浸時の変化も頻出ポイント。",
      advanced: true
    },
    {
      id: "physics-gauss-electric-flux",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "電場・電位・コンデンサー",
      title: "ガウスの法則と対称な電場",
      formula: "N = \\sum E_{\\perp} \\Delta S = 4\\pi k Q = \\frac{Q}{\\varepsilon_0}",
      summary: "任意の閉曲面を内側から外側へ貫く電気力線の総本数（電束）N は、閉曲面内部に含まれる総電気量 Q を真空の誘電率 ε₀ で割った値に等しい。",
      conditions: "N：閉曲面を貫く電気力線の総本数 [V·m]、E_⊥：閉曲面に垂直な外向き電場成分 [V/m]、ΔS：微小面積 [m²]、Q：閉曲面内部の総電気量 [C]、k = 1/(4πε₀)：クーロンの比例定数、ε₀：真空の誘電率 [F/m]。",
      steps: [
        {
          text: "点電荷 Q を中心とする半径 r の球面上では E = kQ/r² が一様かつ垂直なので、電気力線本数は面積 4πr² を掛けて 4πkQ = Q/ε₀ となる。",
          math: "N = E \\cdot 4\\pi r^2 = \\frac{kQ}{r^2}\\cdot 4\\pi r^2 = 4\\pi kQ = \\frac{Q}{\\varepsilon_0}"
        },
        {
          text: "【無限平面電荷（面密度 σ）】両側へ対称に電気力線が抜ける円柱閉曲面をとると、2ES = σS/ε₀ より距離によらない一様電場が得られる。",
          math: "E_{\\text{平面}} = \\frac{\\sigma}{2\\varepsilon_0}\\quad \\left(\\text{コンデンサー極板間}: E = \\frac{\\sigma}{\\varepsilon_0}\\right)"
        },
        {
          text: "【球対称・円筒対称】球殻内部（Q_in = 0）では E = 0、球外部では全電荷が中心に集まった点電荷と同じ E = Q/(4πε₀ r²) となる。",
          math: "E_{\\text{球外}} = \\frac{Q}{4\\pi\\varepsilon_0 r^2},\\quad E_{\\text{無限直線}} = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}"
        }
      ],
      example: {
        question: "十分に広い平面導体ではない薄い平面に面電荷密度 σ = 1.77×10⁻⁸ C/m² で一様に正電荷が分布しているとき、平面の近くにつくられる電場の強さ E を求めよ（ε₀ = 8.85×10⁻¹² F/m）。",
        math: "E = \\frac{\\sigma}{2\\varepsilon_0} = \\frac{1.77 \\times 10^{-8}}{2 \\times 8.85 \\times 10^{-12}} = \\frac{1.77 \\times 10^{-8}}{1.77 \\times 10^{-11}} = 1.0 \\times 10^3\\,\\text{V/m}",
        answer: "1.0×10³ V/m"
      },
      keywords: "ガウスの法則 電気力線 電束 閉曲面 面電荷密度 一様電場 球対称 発展",
      curriculumNote: "コンデンサーの電場 E = Q/(ε₀S) や球形コンデンサー・同軸ケーブルの電気容量導出を一気に可能にする強力な法則。",
      advanced: true
    },
    {
      id: "physics-wheatstone-bridge",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "直流回路・半導体",
      title: "ホイートストンブリッジの平衡条件",
      formula: "\\frac{R_1}{R_2} = \\frac{R_3}{R_4} \\iff R_1 R_4 = R_2 R_3",
      summary: "4つの抵抗をひし形に組んだブリッジ回路で、中央の検流計に電流が流れない（平衡する）とき、向かい合う抵抗の積 R₁R₄ と R₂R₃ が等しくなる。",
      conditions: "R₁, R₂, R₃, R₄：ブリッジを構成する4つの抵抗 [Ω]（上辺に R₁, R₃、下辺に R₂, R₄、中央の橋に検流計 G を配置）。コンデンサーのブリッジ回路では C₁C₄ = C₂C₃ が平衡条件。",
      steps: [
        {
          text: "中央の検流計 G に電流が流れないとき、橋の両端の点 C と点 D の電位は等しく（V_C = V_D）、上枝に共通の電流 I₁、下枝に共通の電流 I₂ が流れる。",
          math: "I_G = 0 \\implies V_C = V_D"
        },
        {
          text: "左側の電位降下どうし、右側の電位降下どうしがそれぞれ等しい。",
          math: "R_1 I_1 = R_2 I_2,\\quad R_3 I_1 = R_4 I_2"
        },
        {
          text: "2式の辺々を割って電流 I₁, I₂ を消去すると平衡条件が導かれる。平衡時は中央の抵抗を外しても短絡しても回路状態は変わらない。",
          math: "\\frac{R_1}{R_3} = \\frac{R_2}{R_4} \\iff R_1 R_4 = R_2 R_3"
        }
      ],
      example: {
        question: "ホイートストンブリッジで R₁ = 10 Ω、R₂ = 15 Ω、R₃ = 20 Ω のとき検流計の針が 0 を示した。未知抵抗 R₄ の値を求めよ。",
        math: "R_1 R_4 = R_2 R_3 \\implies 10 R_4 = 15 \\times 20 \\implies R_4 = 30\\,\\Omega",
        answer: "30 Ω"
      },
      keywords: "ホイートストンブリッジ 平衡条件 検流計 メートルブリッジ 未知抵抗 直流回路 発展",
      curriculumNote: "対称回路の合成抵抗を瞬時に見抜く道具であり、メートルブリッジによる未知抵抗測定実験としても出題される。",
      advanced: true
    },
    {
      id: "physics-solenoid-magnetic-field",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "磁場・電磁誘導・交流",
      title: "無限長ソレノイド内部の磁場と自己インダクタンス",
      formula: "B = \\mu n I,\\quad L = \\mu n^2 S l = \\frac{\\mu N^2 S}{l}",
      summary: "単位長さあたりの巻数 n、断面積 S、長さ l の長いソレノイドの自己インダクタンス L は、透磁率 μ・巻数密度の2乗 n²・体積 Sl の積で決まる。",
      conditions: "B：内部の一様磁束密度 [T]、μ：内部の透磁率 [N/A²]（真空では μ₀ = 4π×10⁻⁷）、n = N/l：単位長さあたりの巻数 [巻/m]、N：総巻数、S：断面積 [m²]、l：長さ [m]、L：自己インダクタンス [H]。端の効果を無視できる十分長いソレノイド。",
      steps: [
        {
          text: "ソレノイド内部の磁束密度は B = μnI なので、1巻きを貫く磁束は Φ = BS = μnIS である。",
          math: "\\Phi = BS = \\mu n S I"
        },
        {
          text: "総巻数 N = nl のソレノイド全体を貫く全磁束鎖交数 NΦ を計算する。",
          math: "N\\Phi = (nl)(\\mu n S I) = \\mu n^2 S l I"
        },
        {
          text: "自己インダクタンスの定義 NΦ = LI と比較すると L の幾何学的表式が得られ、磁気エネルギー密度 u_B = B²/(2μ) も導かれる。",
          math: "L = \\mu n^2 S l = \\frac{\\mu N^2 S}{l},\\quad u_B = \\frac{\\frac{1}{2}LI^2}{Sl} = \\frac{B^2}{2\\mu}"
        }
      ],
      example: {
        question: "単位長さあたりの巻数 n = 1.0×10³ 巻/m、断面積 S = 4.0×10⁻⁴ m²、長さ l = 0.50 m の十分長い空芯ソレノイドの自己インダクタンス L を求めよ（μ₀ = 4π×10⁻⁷ N/A²）。",
        math: "L = \\mu_0 n^2 S l = (4\\pi \\times 10^{-7})(1.0 \\times 10^3)^2(4.0 \\times 10^{-4})(0.50) = 8.0\\pi \\times 10^{-5} \\approx 2.5 \\times 10^{-4}\\,\\text{H}",
        answer: "約 2.5×10⁻⁴ H（0.25 mH）"
      },
      keywords: "ソレノイド 自己インダクタンス 透磁率 磁束鎖交数 磁気エネルギー密度 鉄心 発展",
      curriculumNote: "コンデンサーの静電エネルギー密度 (1/2)ε₀ E² との対比（磁気エネルギー密度 B²/(2μ₀)）も美しい重要関係。",
      advanced: true
    },
    {
      id: "physics-lc-oscillation",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "磁場・電磁誘導・交流",
      title: "LC振動回路の固有周期とエネルギー保存",
      formula: "T = 2\\pi\\sqrt{LC},\\quad \\frac{Q^2}{2C} + \\frac{1}{2}LI^2 = \\text{一定}",
      summary: "抵抗のない LC 閉回路では、コンデンサーの静電エネルギーとコイルの磁気エネルギーが互いに変換を繰り返し、角周波数 ω = 1/√(LC) で単振動（電気振動）する。",
      conditions: "T：固有周期 [s]、L：自己インダクタンス [H]、C：電気容量 [F]、Q：コンデンサーの電気量 [C]、I = dQ/dt：電流 [A]。回路抵抗や電磁波放射による損失を無視できる理想 LC 回路。",
      steps: [
        {
          text: "コンデンサーの電気量を q、放電方向の電流を I = −dq/dt（または充電方向 I = dq/dt）としてキルヒホッフの第2法則を立てる。",
          math: "L\\frac{dI}{dt} + \\frac{q}{C} = 0 \\implies \\frac{d^2 q}{dt^2} = -\\frac{1}{LC}q"
        },
        {
          text: "これは角振動数 ω = 1/√(LC) の単振動の微分方程式そのものであり、固有周期 T と固有周波数 f が決まる。",
          math: "\\omega = \\frac{1}{\\sqrt{LC}},\\quad T = \\frac{2\\pi}{\\omega} = 2\\pi\\sqrt{LC},\\quad f = \\frac{1}{2\\pi\\sqrt{LC}}"
        },
        {
          text: "回路方程式に I = dq/dt を掛けて時間積分すると、静電エネルギーと磁気エネルギーの和が一定に保たれることがわかる。",
          math: "\\frac{q^2}{2C} + \\frac{1}{2}LI^2 = \\frac{Q_0^2}{2C} = \\frac{1}{2}LI_{\\max}^2 \\implies I_{\\max} = \\frac{Q_0}{\\sqrt{LC}}"
        }
      ],
      example: {
        question: "L = 40 mH のコイルと C = 1.0 μF のコンデンサーで LC 振動回路をつくり、最初に電気量 Q₀ = 2.0×10⁻⁵ C を蓄えてスイッチを閉じた。固有周期 T と電流の最大値 I_max を求めよ。",
        math: "\\sqrt{LC} = \\sqrt{(4.0 \\times 10^{-2})(1.0 \\times 10^{-6})} = 2.0 \\times 10^{-4}\\,\\text{s}\\\\ T = 2\\pi\\sqrt{LC} = 4.0\\pi \\times 10^{-4} \\approx 1.3 \\times 10^{-3}\\,\\text{s},\\quad I_{\\max} = \\frac{Q_0}{\\sqrt{LC}} = \\frac{2.0 \\times 10^{-5}}{2.0 \\times 10^{-4}} = 0.10\\,\\text{A}",
        answer: "T ≈ 1.3×10⁻³ s（4.0π×10⁻⁴ s）、I_max = 0.10 A"
      },
      keywords: "LC振動回路 電気振動 固有周期 固有周波数 エネルギー保存 単振動との対応 発展",
      curriculumNote: "力学のばね振り子（m ↔ L、k ↔ 1/C、x ↔ q、v ↔ I）との完全対応を意識すると、電源付き LC 回路も単振動として即解できる。",
      advanced: true
    },
    {
      id: "physics-rl-transient",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "磁場・電磁誘導・交流",
      title: "RL直列回路の過渡現象と時定数",
      formula: "I(t) = \\frac{E}{R}\\left(1 - e^{-Rt/L}\\right),\\quad \\tau = \\frac{L}{R}",
      summary: "抵抗 R とコイル L を直列にして直流電源 E をつなぐと、自己誘導のため電流は 0 から立ち上がり、時定数 τ = L/R の目安で定常電流 E/R へ漸近する。",
      conditions: "I(t)：時刻 t の電流 [A]、E：電源の起電力 [V]、R：電気抵抗 [Ω]、L：自己インダクタンス [H]、τ = L/R：時定数 [s]。t = 0 でスイッチを閉じた場合（I(0) = 0）。",
      steps: [
        {
          text: "スイッチを閉じた後の時刻 t についてキルヒホッフの第2法則を立てる。",
          math: "E = RI + L\\frac{dI}{dt}"
        },
        {
          text: "スイッチ投入直後（t = 0）は I = 0 のため全電圧 E がコイルにかかり、電流の時間変化率は最大値 dI/dt = E/L をとる。",
          math: "I(0) = 0,\\quad \\left.\\frac{dI}{dt}\\right|_{t=0} = \\frac{E}{L}"
        },
        {
          text: "微分方程式を変数分離して解くと、時定数 τ = L/R で指数関数的に定常値 I_∞ = E/R（コイルは単なる導線とみなせる）へ近づく。",
          math: "I(t) = \\frac{E}{R}\\left(1 - e^{-Rt/L}\\right),\\quad \\tau = \\frac{L}{R}"
        }
      ],
      example: {
        question: "起電力 E = 12 V の電池に抵抗 R = 6.0 Ω と自己インダクタンス L = 0.30 H のコイルを直列接続した。時定数 τ、スイッチ投入直後の電流の時間変化率 (dI/dt)₀、十分時間が経った後の電流 I_∞ を求めよ。",
        math: "\\tau = \\frac{L}{R} = \\frac{0.30}{6.0} = 0.050\\,\\text{s},\\quad \\left.\\frac{dI}{dt}\\right|_{t=0} = \\frac{E}{L} = \\frac{12}{0.30} = 40\\,\\text{A/s}\\\\ I_\\infty = \\frac{E}{R} = \\frac{12}{6.0} = 2.0\\,\\text{A}",
        answer: "τ = 0.050 s、(dI/dt)₀ = 40 A/s、I_∞ = 2.0 A"
      },
      keywords: "RL回路 過渡現象 時定数 自己誘導 立ち上がり 定常状態 微分方程式 発展",
      curriculumNote: "「投入直後はコイルが断線・十分時間後は導線」という極限挙動（RC回路とちょうど逆）が入試回路問題の決め手。",
      advanced: true
    },
    {
      id: "physics-hall-effect",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "磁場・電磁誘導・交流",
      title: "ホール効果とホール電圧",
      formula: "V_H = vBd = \\frac{IB}{neh}",
      summary: "電流 I が流れる導体・半導体に垂直に磁場 B を加えると、ローレンツ力によってキャリアが側面に偏り、電流と磁場の両方に垂直な向きにホール電圧 V_H が生じる。",
      conditions: "V_H：ホール電圧 [V]、v：キャリアの平均移動速度 [m/s]、B：磁束密度 [T]、d：磁場と電流の両方に垂直な幅 [m]、h：磁場に平行な厚さ [m]、I：電流 [A]、n：キャリア密度 [m⁻³]、e：電気素量 [C]。",
      steps: [
        {
          text: "電流に垂直な断面積 S = dh の試料を流れる電流は、キャリアの電荷の大きさ e、密度 n、平均の速さ v を用いて I = nevdh と表せる。",
          math: "I = nevS = nevdh \\implies v = \\frac{I}{nedh}"
        },
        {
          text: "キャリアはローレンツ力 evB で側面へ偏り、生じた横電場 E_H = V_H / d による静電気力 e E_H とつり合って定常状態に達する。",
          math: "e\\frac{V_H}{d} = evB \\implies V_H = vBd"
        },
        {
          text: "v を消去するとホール電圧 V_H = IB/(neh) が得られ、電圧の符号からキャリアが正孔（p型）か電子（n型）かを判別できる。",
          math: "V_H = \\left(\\frac{I}{nedh}\\right)Bd = \\frac{IB}{neh}"
        }
      ],
      example: {
        question: "磁場方向の厚さ h = 1.0×10⁻³ m、キャリア密度 n = 1.0×10²² m⁻³ の半導体板に I = 2.0 A の電流を流し、垂直に B = 0.50 T の磁場を加えたとき、生じるホール電圧 V_H を求めよ（e = 1.6×10⁻¹⁹ C）。",
        math: "V_H = \\frac{IB}{neh} = \\frac{2.0 \\times 0.50}{(1.0 \\times 10^{22})(1.6 \\times 10^{-19})(1.0 \\times 10^{-3})} = \\frac{1.0}{1.6} = 0.625\\,\\text{V}",
        answer: "約 0.63 V（0.625 V）"
      },
      keywords: "ホール効果 ホール電圧 ローレンツ力 半導体 p型 n型 キャリア密度 磁気センサー 発展",
      curriculumNote: "同じ向きの電流でも電子と正孔ではローレンツ力の向きは同じ（側面の電荷符号が逆）になり電位の高低が反転する点が超頻出。",
      advanced: true
    },
    {
      id: "physics-rydberg-hydrogen-lines",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "原子構造・原子核・素粒子",
      title: "リュードベリ定数と水素原子のスペクトル系列",
      formula: "\\frac{1}{\\lambda} = R\\left(\\frac{1}{m^2} - \\frac{1}{n^2}\\right),\\quad R = \\frac{2\\pi^2 k^2 m_e e^4}{ch^3}",
      summary: "水素原子が放出する線スペクトルの波長の逆数は、終状態の量子数 m と始状態 n（n > m）とリュードベリ定数 R（約 1.10×10⁷ m⁻¹）で統一的に表される。",
      conditions: "λ：放出光子の波長 [m]、R：リュードベリ定数（約 1.097×10⁷ m⁻¹）、m, n：主量子数（n > m ≥ 1）。m = 1 がライマン系列（紫外線）、m = 2 がバルマー系列（可視光域を含む）、m = 3 がパッシェン系列（赤外線）。",
      steps: [
        {
          text: "ボーア模型のエネルギー準位 E_n = −(2π² k² m_e e⁴ / h²) · (1/n²) を振動数条件 hc/λ = E_n − E_m に代入する。",
          math: "\\frac{hc}{\\lambda} = \\frac{2\\pi^2 k^2 m_e e^4}{h^2}\\left(\\frac{1}{m^2} - \\frac{1}{n^2}\\right)"
        },
        {
          text: "両辺を hc で割り、定数部分をまとめてリュードベリ定数 R と定義する。",
          math: "\\frac{1}{\\lambda} = R\\left(\\frac{1}{m^2} - \\frac{1}{n^2}\\right),\\quad R = \\frac{2\\pi^2 k^2 m_e e^4}{ch^3} \\approx 1.097 \\times 10^7\\,\\text{m}^{-1}"
        },
        {
          text: "各系列の最短波長（系列限界）は n → ∞ で 1/λ_min = R/m²、最長波長は n = m + 1 で与えられる。",
          math: "\\lambda_{\\min} = \\frac{m^2}{R},\\quad \\lambda_{\\max} = \\frac{m^2(m+1)^2}{(2m+1)R}"
        }
      ],
      example: {
        question: "リュードベリ定数を R = 1.10×10⁷ m⁻¹ とするとき、水素原子のバルマー系列（m = 2）における最短波長 λ_min を求めよ。",
        math: "\\frac{1}{\\lambda_{\\min}} = R\\left(\\frac{1}{2^2} - \\frac{1}{\\infty^2}\\right) = \\frac{R}{4}\\\\ \\lambda_{\\min} = \\frac{4}{R} = \\frac{4}{1.10 \\times 10^7} \\approx 3.64 \\times 10^{-7}\\,\\text{m}",
        answer: "約 3.64×10⁻⁷ m（364 nm）"
      },
      keywords: "リュードベリ定数 バルマー系列 ライマン系列 パッシェン系列 水素スペクトル 系列限界 ボーア模型 発展",
      curriculumNote: "実験式として発見されたバルマーの式をボーア理論が見事に理論導出した歴史的意義も含め、入試でよく問われる。",
      advanced: true
    }
  ];

  // ===========================================================================
  // Part 2C: 複数の公式を組み合わせる物理 入試演習 9問（標準5問・発展4問）
  // ===========================================================================
  const examQuestions = [
    // --- 標準 1 ---
    {
      id: "exam-physics-inclined-energy-friction",
      subject: "physics",
      course: "physics-basic",
      unit: "仕事とエネルギー",
      difficulty: "standard",
      title: "なめらかな斜面から粗い水平面へ進む小物体の停止距離",
      question: "傾角 30° のなめらかな斜面の高さ h = 2.5 m の位置から、質量 m = 2.0 kg の小物体を静かに放した。斜面を下りきった後、小物体は動摩擦係数 μ' = 0.25 の粗い水平面を直進して静止した。重力加速度の大きさを g = 9.8 m/s² とするとき、(1) 水平面に入った直後の速さ v、(2) 水平面上で静止するまでに進んだ距離 L を求めよ。",
      givenMath: "h = 2.5\\,\\text{m},\\quad m = 2.0\\,\\text{kg},\\quad \\mu' = 0.25,\\quad g = 9.8\\,\\text{m/s}^2",
      steps: [
        {
          text: "なめらかな斜面では垂直抗力が仕事をしないため力学的エネルギーが保存される。最下点（水平面）を位置エネルギーの基準とすると、mgh = (1/2)mv² が成り立つ。",
          math: "mgh = \\frac{1}{2}mv^2 \\implies v = \\sqrt{2gh} = \\sqrt{2 \\times 9.8 \\times 2.5} = \\sqrt{49} = 7.0\\,\\text{m/s}"
        },
        {
          text: "粗い水平面上では垂直抗力 N = mg より、大きさ f' = μ'mg の動摩擦力が進行方向と逆向きに働き、距離 L 進む間に負の仕事 −μ'mgL をする。",
          math: "W_f = -f'L = -\\mu' mgL"
        },
        {
          text: "仕事と運動エネルギーの関係（またはエネルギー保存則）より、運動エネルギーの変化が動摩擦力の仕事に等しい。",
          math: "0 - \\frac{1}{2}mv^2 = -\\mu' mgL \\implies L = \\frac{v^2}{2\\mu' g} = \\frac{h}{\\mu'} = \\frac{2.5}{0.25} = 10\\,\\text{m}"
        }
      ],
      answer: "(1) v = 7.0 m/s、(2) L = 10 m",
      related: [
        "physics-mechanical-energy",
        "physics-kinetic-energy",
        "physics-friction-threshold",
        "physics-constant-force-work",
        "physics-newton-second-law"
      ]
    },

    // --- 標準 2 ---
    {
      id: "exam-physics-ballistic-pendulum-spring",
      subject: "physics",
      course: "physics-course",
      unit: "平面運動・剛体・運動量",
      difficulty: "standard",
      title: "完全非弾性衝突とばねの最大縮み",
      question: "なめらかな水平面上で、ばね定数 k = 300 N/m の軽いばねの一端を壁に固定し、他端に質量 M = 2.0 kg の木片 B をつないで静止させてある。そこへ質量 m = 1.0 kg の小物体 A が速さ v₀ = 6.0 m/s で水平に衝突し、一体となってばねを押し縮めた。(1) 衝突直後の一体となった速さ V、(2) ばねの最大の縮み x_max、(3) 衝突によって失われた力学的エネルギー ΔE を求めよ。",
      givenMath: "k = 300\\,\\text{N/m},\\quad M = 2.0\\,\\text{kg},\\quad m = 1.0\\,\\text{kg},\\quad v_0 = 6.0\\,\\text{m/s}",
      steps: [
        {
          text: "衝突は極めて短時間のためばねの変位は無視でき、水平方向の運動量保存則が成り立つ（完全非弾性衝突なので反発係数 e = 0）。",
          math: "mv_0 = (m + M)V \\implies V = \\frac{mv_0}{m + M} = \\frac{1.0 \\times 6.0}{1.0 + 2.0} = 2.0\\,\\text{m/s}"
        },
        {
          text: "衝突後は外力の仕事がないため、一体となった質量 (m + M) の物体とばねの系で力学的エネルギーが保存される。最大縮み x_max では速さが 0 になる。",
          math: "\\frac{1}{2}(m + M)V^2 = \\frac{1}{2}k x_{\\max}^2 \\implies x_{\\max} = V\\sqrt{\\frac{m + M}{k}} = 2.0\\sqrt{\\frac{3.0}{300}} = 0.20\\,\\text{m}"
        },
        {
          text: "衝突前後で失われた力学的エネルギー ΔE は、衝突前の運動エネルギーから衝突直後の運動エネルギーを引いて求める。",
          math: "\\Delta E = \\frac{1}{2}mv_0^2 - \\frac{1}{2}(m + M)V^2 = \\frac{1}{2}(1.0)(6.0)^2 - \\frac{1}{2}(3.0)(2.0)^2 = 18 - 6.0 = 12\\,\\text{J}"
        }
      ],
      answer: "(1) V = 2.0 m/s、(2) x_max = 0.20 m、(3) ΔE = 12 J",
      related: [
        "physics-momentum-conservation",
        "physics-restitution-ratio",
        "physics-hooke-spring-energy",
        "physics-mechanical-energy"
      ]
    },

    // --- 標準 3 ---
    {
      id: "exam-physics-thermo-cycle-efficiency",
      subject: "physics",
      course: "physics-course",
      unit: "熱力学第一法則・熱機関",
      difficulty: "standard",
      title: "単原子分子理想気体の長方形サイクルと熱効率",
      question: "単原子分子理想気体を、p-V 図上で状態 A(p₀, V₀) → B(3p₀, V₀) → C(3p₀, 3V₀) → D(p₀, 3V₀) → A の順に定積変化と定圧変化で1サイクルさせた。(1) 1サイクルで気体が外部にする正味の仕事 W、(2) 気体が熱を吸収する過程での総吸熱量 Q_in、(3) この熱機関の熱効率 e を求めよ。",
      givenMath: "A(p_0, V_0) \\to B(3p_0, V_0) \\to C(3p_0, 3V_0) \\to D(p_0, 3V_0) \\to A",
      steps: [
        {
          text: "1サイクルで気体が外部にする正味の仕事 W は、時計回りサイクルの p-V 図が囲む長方形の面積に等しい。",
          math: "W = (3p_0 - p_0)(3V_0 - V_0) = 2p_0 \\cdot 2V_0 = 4p_0 V_0"
        },
        {
          text: "単原子分子理想気体の内部エネルギーは U = (3/2)nRT = (3/2)pV である。各過程の熱量 Q = ΔU + W を計算し、Q > 0 の吸熱過程を特定する。",
          math: "\\begin{aligned} Q_{AB} &= \\Delta U_{AB} + 0 = \\frac{3}{2}(3p_0 V_0 - p_0 V_0) = 3p_0 V_0 > 0 \\\\ Q_{BC} &= \\frac{3}{2}(9p_0 V_0 - 3p_0 V_0) + 3p_0(3V_0 - V_0) = 9p_0 V_0 + 6p_0 V_0 = 15p_0 V_0 > 0 \\\\ Q_{CD} &= \\frac{3}{2}(3p_0 V_0 - 9p_0 V_0) = -9p_0 V_0 < 0,\\quad Q_{DA} = -5p_0 V_0 < 0 \\end{aligned}"
        },
        {
          text: "総吸熱量は Q_in = Q_AB + Q_BC = 18 p₀V₀ であり（検算：Q_in − Q_out = 18 − 14 = 4p₀V₀ = W）、熱効率 e = W / Q_in を求める。",
          math: "Q_{\\text{in}} = 3p_0 V_0 + 15p_0 V_0 = 18p_0 V_0,\\quad e = \\frac{W}{Q_{\\text{in}}} = \\frac{4p_0 V_0}{18p_0 V_0} = \\frac{2}{9}"
        }
      ],
      answer: "(1) W = 4p₀V₀、(2) Q_in = 18p₀V₀、(3) e = 2/9",
      related: [
        "physics-ideal-gas",
        "physics-internal-energy-monatomic",
        "physics-first-law",
        "physics-pv-cycle-work",
        "physics-heat-engine-efficiency"
      ]
    },

    // --- 標準 4 ---
    {
      id: "exam-physics-doppler-beats-reflector",
      subject: "physics",
      course: "physics-course",
      unit: "正弦波・ドップラー効果",
      difficulty: "standard",
      title: "近づく反射板からの反射音とうなりの振動数",
      question: "振動数 f₀ = 676 Hz の音を出す静止した音源の前方を、大きな反射板が速さ u = 2.0 m/s で音源に向かって近づいている。無風で音速を V = 340 m/s とするとき、(1) 反射板が受け取る音波の振動数 f₁ を文字式で表し、音源の位置にいる静止観測者が聞く反射音の振動数 f₂ の数値を求めよ。(2) この観測者が直接音と反射音を同時に聞くとき、1秒あたりのうなりの回数 f_b を求めよ。",
      givenMath: "f_0 = 676\\,\\text{Hz},\\quad u = 2.0\\,\\text{m/s},\\quad V = 340\\,\\text{m/s}",
      steps: [
        {
          text: "まず反射板を「静止音源へ速さ u で近づく観測者」とみなして、反射板が受け取る振動数 f₁ を求める。",
          math: "f_1 = \\frac{V + u}{V}f_0"
        },
        {
          text: "次に反射板を「振動数 f₁ の音を出しながら速さ u で静止観測者へ近づく音源」とみなして、反射音の振動数 f₂ を計算する。",
          math: "f_2 = \\frac{V}{V - u}f_1 = \\frac{V + u}{V - u}f_0 = \\frac{340 + 2.0}{340 - 2.0} \\times 676 = \\frac{342}{338} \\times 676 = 684\\,\\text{Hz}"
        },
        {
          text: "静止観測者は直接音 f₀ と反射音 f₂ を同時に聞くので、1秒あたりのうなりの回数は2つの振動数の差の絶対値となる。",
          math: "f_b = |f_2 - f_0| = |684 - 676| = 8\\,\\text{Hz（回/s）}"
        }
      ],
      answer: "(1) f₁ = ((V + u)/V) f₀、f₂ = 684 Hz、(2) f_b = 8 回/s",
      related: [
        "physics-sound-doppler",
        "physics-doppler-wind-reflector",
        "physics-sound-beats",
        "physics-wave-speed"
      ]
    },

    // --- 標準 5 ---
    {
      id: "exam-physics-capacitor-switch-energy",
      subject: "physics",
      course: "physics-course",
      unit: "電場・電位・コンデンサー",
      difficulty: "standard",
      title: "誘電体入りコンデンサーの並列接続替えとジュール熱",
      question: "電気容量 C₁ = 4.0 μF のコンデンサーを起電力 V₀ = 60 V の電源で十分に充電した後、電源から切り離した。次に、真空時の電気容量 C₂ = 2.0 μF で未充電のコンデンサーの極板間に比誘電率 ε_r = 4.0 の誘電体をすき間なく挿入し、これを C₁ と並列に接続して十分時間を置いた。(1) 接続後の共通の電位差 V、(2) 各コンデンサーに蓄えられた電気量 Q₁', Q₂'、(3) 接続時に導線抵抗で発生したジュール熱 J を求めよ。",
      givenMath: "C_1 = 4.0\\,\\mu\\text{F},\\quad V_0 = 60\\,\\text{V},\\quad C_2 = 2.0\\,\\mu\\text{F},\\quad \\varepsilon_r = 4.0",
      steps: [
        {
          text: "初期の蓄電量 Q₀ = C₁ V₀ と、誘電体を挿入したコンデンサーの電気容量 C₂' = ε_r C₂ を求める。",
          math: "Q_0 = C_1 V_0 = (4.0 \\times 10^{-6})(60) = 2.4 \\times 10^{-4}\\,\\text{C},\\quad C_2' = \\varepsilon_r C_2 = 4.0 \\times 2.0 = 8.0\\,\\mu\\text{F}"
        },
        {
          text: "並列接続後は孤立部分の総電気量が保存され、合成容量 C = C₁ + C₂' に共通電圧 V がかかる。",
          math: "Q_0 = (C_1 + C_2')V \\implies V = \\frac{2.4 \\times 10^{-4}}{(4.0 + 8.0) \\times 10^{-6}} = 20\\,\\text{V}"
        },
        {
          text: "各電気量 Q₁' = C₁ V、Q₂' = C₂' V を求め、接続前後の静電エネルギー差から発生したジュール熱 J を計算する。",
          math: "\\begin{aligned} Q_1' &= 4.0 \\times 10^{-6} \\times 20 = 8.0 \\times 10^{-5}\\,\\text{C},\\quad Q_2' = 8.0 \\times 10^{-6} \\times 20 = 1.6 \\times 10^{-4}\\,\\text{C} \\\\ U_{\\text{前}} &= \\frac{1}{2}C_1 V_0^2 = 7.2 \\times 10^{-3}\\,\\text{J},\\quad U_{\\text{後}} = \\frac{1}{2}(C_1 + C_2')V^2 = 2.4 \\times 10^{-3}\\,\\text{J} \\\\ J &= U_{\\text{前}} - U_{\\text{後}} = 4.8 \\times 10^{-3}\\,\\text{J} \\end{aligned}"
        }
      ],
      answer: "(1) V = 20 V、(2) Q₁' = 8.0×10⁻⁵ C、Q₂' = 1.6×10⁻⁴ C、(3) J = 4.8×10⁻³ J",
      related: [
        "physics-capacitor",
        "physics-capacitor-dielectric",
        "physics-capacitor-combination",
        "physics-capacitor-stored-energy"
      ]
    },

    // --- 発展 1 ---
    {
      id: "exam-physics-two-body-spring-oscillation",
      subject: "physics",
      course: "physics-course",
      unit: "円運動・単振動・万有引力",
      difficulty: "advanced",
      title: "ばねで結ばれた2物体の重心運動と相対単振動",
      question: "なめらかな水平面上で、質量 m₁ = 1.0 kg の物体 A と質量 m₂ = 3.0 kg の物体 B が、ばね定数 k = 75 N/m の軽いばね（自然長）で結ばれて静止している。時刻 t = 0 に A にだけ B へ向かう向き（正の向き）に初速度 v₀ = 4.0 m/s を与えた。(1) 重心の速度 v_G、(2) ばねが最も縮んだときの縮み d とその時刻 t₁、(3) その後の運動における物体 B の速さの最大値 v_Bmax を求めよ。",
      givenMath: "m_1 = 1.0\\,\\text{kg},\\quad m_2 = 3.0\\,\\text{kg},\\quad k = 75\\,\\text{N/m},\\quad v_0 = 4.0\\,\\text{m/s}",
      steps: [
        {
          text: "水平方向に外力が働かないため全運動量が保存され、重心は一定の速度 v_G で等速直線運動する。",
          math: "v_G = \\frac{m_1 v_0 + m_2 \\cdot 0}{m_1 + m_2} = \\frac{1.0 \\times 4.0}{1.0 + 3.0} = 1.0\\,\\text{m/s}"
        },
        {
          text: "換算質量 μ = m₁m₂/(m₁ + m₂) を用いると、相対運動は角振動数 ω = √(k/μ) の単振動となる。最大縮み d では相対速度が 0（2物体とも速度 v_G）になり、相対エネルギー保存より d が求まる。",
          math: "\\mu = \\frac{1.0 \\times 3.0}{1.0 + 3.0} = 0.75\\,\\text{kg},\\quad \\omega = \\sqrt{\\frac{k}{\\mu}} = \\sqrt{\\frac{75}{0.75}} = 10\\,\\text{rad/s}\\\\ \\frac{1}{2}\\mu v_0^2 = \\frac{1}{2}kd^2 \\implies d = \\frac{v_0}{\\omega} = \\frac{4.0}{10} = 0.40\\,\\text{m}"
        },
        {
          text: "t = 0 は自然長（単振動の振動中心）なので、最初に最大縮みに達するのは 1/4 周期後である。",
          math: "T = \\frac{2\\pi}{\\omega} = \\frac{\\pi}{5}\\,\\text{s} \\implies t_1 = \\frac{T}{4} = \\frac{\\pi}{20}\\,\\text{s}"
        },
        {
          text: "重心から見た B の初速度は u_B0 = 0 − v_G = −1.0 m/s（振動中心での速さ＝相対最大速さ 1.0 m/s）。半周期後に再び自然長へ戻るとき重心に対する B の速度は +1.0 m/s となり、地面に対する速さが最大になる。",
          math: "v_{B\\max} = v_G + |u_{B0}| = 1.0 + 1.0 = 2.0\\,\\text{m/s}"
        }
      ],
      answer: "(1) v_G = 1.0 m/s、(2) d = 0.40 m、t₁ = π/20 s、(3) v_Bmax = 2.0 m/s",
      related: [
        "physics-center-of-mass",
        "physics-momentum-conservation",
        "physics-two-body-reduced-mass",
        "physics-shm-kinematics",
        "physics-hooke-spring-energy"
      ]
    },

    // --- 発展 2 ---
    {
      id: "exam-physics-rail-conductor-capacitor",
      subject: "physics",
      course: "physics-course",
      unit: "磁場・電磁誘導・交流",
      difficulty: "advanced",
      title: "磁場中のレール上を動く導体棒とコンデンサーの終端速度",
      question: "磁束密度 B の一様な鉛直上向きの磁場中に、間隔 l のなめらかで抵抗の無視できる平行金属レールを水平に置き、左端に電気容量 C の未充電コンデンサーを接続した。質量 m、電気抵抗 R の導体棒をレールに垂直に置き、時刻 t = 0 に右向きに初速度 v₀ を与えた。自己誘導は無視できるものとする。(1) 導体棒の速さが v、コンデンサーの電気量が q のときの回路方程式と電流 I、(2) 十分時間が経過した後の導体棒の一定の速さ v_∞、(3) それまでに導体棒の抵抗 R で発生した総ジュール熱 J を求めよ。",
      givenMath: "B,\\; l,\\; C,\\; m,\\; R,\\; v_0 \\quad (q(0) = 0)",
      steps: [
        {
          text: "導体棒に生じる誘導起電力は V = vBl であり、コンデンサーを充電する向きに電流 I が流れる。キルヒホッフの第2法則より回路方程式を得る。",
          math: "vBl = RI + \\frac{q}{C} \\implies I = \\frac{vBl - q/C}{R}"
        },
        {
          text: "導体棒は進行と逆向きに電磁力 IBl を受ける。微小時間 Δt の運動量変化は mΔv = −IBlΔt = −BlΔq（I = Δq/Δt）となるため、t = 0 から t → ∞ まで足し合わせる。",
          math: "m(v_\\infty - v_0) = -Bl q_\\infty \\iff m(v_0 - v_\\infty) = Bl q_\\infty"
        },
        {
          text: "十分時間後は電流 I → 0 となり、誘導起電力とコンデンサーの電圧がつり合う（v_∞ Bl = q_∞ / C）。これを連立して v_∞ を求める。",
          math: "q_\\infty = CBl v_\\infty \\implies m(v_0 - v_\\infty) = CB^2 l^2 v_\\infty \\implies v_\\infty = \\frac{m}{m + CB^2 l^2}v_0"
        },
        {
          text: "エネルギー保存則より、初期運動エネルギーから最終の運動エネルギーと静電エネルギーを引いた差が総ジュール熱 J（R によらない）となる。",
          math: "\\begin{aligned} E_{\\text{後}} &= \\frac{1}{2}mv_\\infty^2 + \\frac{1}{2}C(v_\\infty Bl)^2 = \\frac{1}{2}(m + CB^2 l^2)v_\\infty^2 = \\frac{m^2}{2(m + CB^2 l^2)}v_0^2 \\\\ J &= \\frac{1}{2}mv_0^2 - E_{\\text{後}} = \\frac{mCB^2 l^2}{2(m + CB^2 l^2)}v_0^2 \\end{aligned}"
        }
      ],
      answer: "(1) vBl = RI + q/C、I = (vBl − q/C)/R、(2) v_∞ = m v₀ / (m + CB²l²)、(3) J = mCB²l² v₀² / (2(m + CB²l²))",
      related: [
        "physics-motional-emf",
        "physics-magnetic-force-wire",
        "physics-impulse-momentum",
        "physics-capacitor",
        "physics-capacitor-stored-energy",
        "physics-kirchhoff-laws"
      ]
    },

    // --- 発展 3 ---
    {
      id: "exam-physics-lorentz-cyclotron-mass-spectrometer",
      subject: "physics",
      course: "physics-course",
      unit: "磁場・電磁誘導・交流",
      difficulty: "advanced",
      title: "速度選択器と一様磁場を組み合わせた質量分析器",
      question: "イオン源からさまざまな速さで放出された電気量 q (> 0) の陽イオンを、互いに直交する一様電場 E と一様磁場 B₁ の領域（速度選択器）へ垂直に入射させたところ、特定の速さ v のイオンだけが直進してスリットを通過した。スリットを出たイオンは磁束密度 B₂ の一様磁場領域へ垂直に入射し、半円を描いて乾板に到達する。(1) 速度選択器を直進する速さ v、(2) 質量 m のイオンについてスリットから乾板上の到達点までの距離 d と磁場 B₂ 内の所要時間 t、(3) 同じ電気量 q で質量が m₁, m₂（m₂ > m₁）の2種類の同位体が同時にスリットを通過したとき、到達位置の差 Δd と到達時刻の差 Δt を求めよ。",
      givenMath: "q > 0,\\quad E \\perp B_1,\\quad B_2,\\quad m_2 > m_1",
      steps: [
        {
          text: "速度選択器内では静電気力 qE と磁気ローレンツ力 qvB₁ が逆向きにつり合う粒子のみが直進する。",
          math: "qE = qvB_1 \\implies v = \\frac{E}{B_1}"
        },
        {
          text: "磁場 B₂ 中ではローレンツ力が向心力となって等速円運動をする。到達距離 d は軌道直径 2r、所要時間 t は半周期 T/2 である。",
          math: "m\\frac{v^2}{r} = qvB_2 \\implies r = \\frac{mv}{qB_2} = \\frac{mE}{qB_1 B_2},\\quad d = 2r = \\frac{2mE}{qB_1 B_2}\\\\ t = \\frac{\\pi r}{v} = \\frac{\\pi m}{qB_2}"
        },
        {
          text: "2種類の同位体はいずれも同じ速さ v = E/B₁ でスリットを出るため、d と t の差は質量差 (m₂ − m₁) に直接比例する。",
          math: "\\Delta d = d_2 - d_1 = \\frac{2(m_2 - m_1)E}{qB_1 B_2},\\quad \\Delta t = t_2 - t_1 = \\frac{\\pi(m_2 - m_1)}{qB_2}"
        }
      ],
      answer: "(1) v = E/B₁、(2) d = 2mE/(qB₁B₂)、t = πm/(qB₂)、(3) Δd = 2(m₂ − m₁)E/(qB₁B₂)、Δt = π(m₂ − m₁)/(qB₂)",
      related: [
        "physics-lorentz-force",
        "physics-uniform-electric-field",
        "physics-cyclotron-radius-period",
        "physics-circular-motion"
      ]
    },

    // --- 発展 4 ---
    {
      id: "exam-physics-bohr-photoelectric-chain",
      subject: "physics",
      course: "physics-course",
      unit: "原子構造・原子核・素粒子",
      difficulty: "advanced",
      title: "水素原子の発光スペクトルと光電効果・阻止電圧の連動",
      question: "水素原子のエネルギー準位は E_n = −13.6 / n² [eV]（n = 1, 2, 3, …）で与えられる。(1) n = 2 の励起状態にある水素原子が基底状態 n = 1 へ遷移するときに放出される光子のエネルギー E [eV] と波長 λ [m] を求めよ（ただし hc = 1.24×10⁻⁶ eV·m とする）。(2) この光を仕事関数 W = 4.2 eV の金属板に照射したとき、飛び出す光電子の運動エネルギーの最大値 K_max [eV] と阻止電圧 V₀ [V] を求めよ。(3) 一方、n = 4 → n = 2 の遷移（バルマー系列）で放出される光を同じ金属板に照射したとき、光電子は飛び出すか理由とともに答えよ。",
      givenMath: "E_n = -\\frac{13.6}{n^2}\\,[\\text{eV}],\\quad hc = 1.24 \\times 10^{-6}\\,\\text{eV}\\cdot\\text{m},\\quad W = 4.2\\,\\text{eV}",
      steps: [
        {
          text: "ボーアの振動数条件より、n = 2（E₂ = −3.40 eV）から n = 1（E₁ = −13.6 eV）への遷移で放出される光子のエネルギーと波長を求める。",
          math: "E = E_2 - E_1 = -\\frac{13.6}{2^2} - (-13.6) = -3.40 + 13.6 = 10.2\\,\\text{eV}\\\\ \\lambda = \\frac{hc}{E} = \\frac{1.24 \\times 10^{-6}}{10.2} \\approx 1.22 \\times 10^{-7}\\,\\text{m}"
        },
        {
          text: "光電効果の式 K_max = E − W に代入し、K_max = eV₀ から阻止電圧 V₀ を求める。",
          math: "K_{\\max} = E - W = 10.2 - 4.2 = 6.0\\,\\text{eV} \\implies V_0 = 6.0\\,\\text{V}"
        },
        {
          text: "n = 4（E₄ = −13.6/16 = −0.85 eV）から n = 2（E₂ = −3.40 eV）への遷移光子のエネルギーを仕事関数 W と比較する。",
          math: "E_{4\\to 2} = E_4 - E_2 = -0.85 - (-3.40) = 2.55\\,\\text{eV} < W = 4.2\\,\\text{eV}"
        },
        {
          text: "光子1個のエネルギーが仕事関数 W に満たないため、光の強さにかかわらず光電子は飛び出さない。",
          math: "h\\nu < W \\implies \\text{光電効果は起こらない}"
        }
      ],
      answer: "(1) E = 10.2 eV、λ ≈ 1.22×10⁻⁷ m、(2) K_max = 6.0 eV、V₀ = 6.0 V、(3) 飛び出さない（放出光子のエネルギー 2.55 eV が仕事関数 4.2 eV より小さいため）",
      related: [
        "physics-bohr-hydrogen",
        "physics-hydrogen-spectral-transition",
        "physics-rydberg-hydrogen-lines",
        "physics-photon-energy-momentum",
        "physics-photoelectric"
      ]
    }
  ];

  globalThis.FormulaData.push(...formulas);
  globalThis.FormulaExamQuestions.push(...examQuestions);
}

"use strict";
{
  const tex = String.raw;
  (globalThis.FormulaData ??= []).push(
    // ==================== 状態変化・結晶格子（3件） ====================
    {
      id: "chemistry-unit-cell-count",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "状態変化・結晶格子",
      title: "単位格子中の原子数（粒子数）",
      formula: tex`N = \frac{1}{8}\,n_{\text{頂点}} + \frac{1}{4}\,n_{\text{辺}} + \frac{1}{2}\,n_{\text{面}} + n_{\text{内部}}`,
      summary: "結晶の最小の繰り返し単位である単位格子に正味いくつ分の原子・イオンが含まれるかを、隣接する単位格子との共有数から求める式。",
      conditions: "頂点の粒子は8個、辺上の粒子は4個、面上の粒子は2個の単位格子で共有され、格子内部の粒子は1個の単位格子にのみ属する。体心立方格子は2個、面心立方格子は4個、NaCl型はNa⁺とCl⁻が4組、CsCl型は1組。",
      steps: [
        {
          text: "立方体の単位格子を空間にすき間なく敷き詰めると、1つの頂点には8個、1つの辺には4個、1つの面には2個の単位格子が集まる。",
          math: tex`\text{寄与：頂点}=\frac{1}{8},\quad \text{辺}=\frac{1}{4},\quad \text{面}=\frac{1}{2},\quad \text{内部}=1`
        },
        {
          text: "体心立方格子（bcc）では頂点に8個・中心に1個、面心立方格子（fcc）では頂点に8個・各面の中心に6個の原子が配置される。",
          math: tex`N_{\text{bcc}} = 8\times\frac{1}{8} + 1 = 2, \qquad N_{\text{fcc}} = 8\times\frac{1}{8} + 6\times\frac{1}{2} = 4`
        },
        {
          text: "イオン結晶では陽イオンと陰イオンを別々に数え、その比が組成式と一致することを確認する（NaCl型ではCl⁻が面心配置、Na⁺が12辺の中点と体心）。",
          math: tex`N(\mathrm{Cl^-}) = 8\times\frac{1}{8} + 6\times\frac{1}{2} = 4, \qquad N(\mathrm{Na^+}) = 12\times\frac{1}{4} + 1 = 4`
        }
      ],
      example: {
        question: "面心立方格子（fcc）の単位格子に含まれる原子数 N と、NaCl型結晶の単位格子に含まれる Na⁺・Cl⁻ の組数を求めよ。",
        math: tex`\begin{aligned}
N_{\text{fcc}} &= 8\times\frac{1}{8} + 6\times\frac{1}{2} = 1 + 3 = 4 \\
N(\mathrm{Cl^-}) &= 8\times\frac{1}{8} + 6\times\frac{1}{2} = 4,\quad N(\mathrm{Na^+}) = 12\times\frac{1}{4} + 1 = 4
\end{aligned}`,
        answer: "面心立方格子は 4 個、NaCl型結晶は Na⁺・Cl⁻ が 4 組"
      },
      keywords: "単位格子 原子数 粒子数 結晶格子 体心立方格子 面心立方格子 NaCl型 CsCl型 配位数 共有"
    },
    {
      id: "chemistry-crystal-contact-packing",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "状態変化・結晶格子",
      title: "結晶格子の原子半径と充填率",
      formula: tex`\text{体心立方：}\sqrt{3}\,a = 4r,\;\eta = \frac{\sqrt{3}\,\pi}{8} \approx 68\% \qquad \text{面心立方：}\sqrt{2}\,a = 4r,\;\eta = \frac{\sqrt{2}\,\pi}{6} \approx 74\%`,
      summary: "原子を剛体球とみなしたとき、最近接原子どうしが接する方向から格子定数 a と原子半径 r の関係および充填率 η を導く式。",
      conditions: "a は単位格子の1辺の長さ（格子定数）、r は原子半径、η は単位格子の体積に対する原子の占有体積の割合（充填率）。六方最密構造（hcp）の充填率も面心立方格子と同じ約74%、ダイヤモンド型は √3 a = 8r で約34%。",
      steps: [
        {
          text: "体心立方格子（bcc、原子数2）では立方体の体対角線（長さ √3 a）上で3個の原子が接するため、半径4個分が √3 a に等しい。",
          math: tex`\sqrt{3}\,a = 4r \implies r = \frac{\sqrt{3}}{4}\,a, \qquad \eta_{\text{bcc}} = \frac{2 \times \frac{4}{3}\pi r^3}{a^3} = \frac{\sqrt{3}\,\pi}{8} \approx 0.680`
        },
        {
          text: "面心立方格子（fcc、原子数4）では正方形の面対角線（長さ √2 a）上で3個の原子が接するため、半径4個分が √2 a に等しい。",
          math: tex`\sqrt{2}\,a = 4r \implies r = \frac{\sqrt{2}}{4}\,a, \qquad \eta_{\text{fcc}} = \frac{4 \times \frac{4}{3}\pi r^3}{a^3} = \frac{\sqrt{2}\,\pi}{6} \approx 0.740`
        },
        {
          text: "イオン結晶（NaCl型など）では辺上で陽イオンと陰イオンが接するため a = 2(r₊ + r₋) となり、限界半径比から配位数の安定条件が導かれる。",
          math: tex`\text{NaCl型：} a = 2(r_+ + r_-),\qquad \text{CsCl型：}\sqrt{3}\,a = 2(r_+ + r_-)`
        }
      ],
      example: {
        question: "格子定数 a = 4.0×10⁻⁸ cm の面心立方格子をとる金属の原子半径 r と充填率 η を求めよ（√2 = 1.41、π = 3.14 とする）。",
        math: tex`\begin{aligned}
r &= \frac{\sqrt{2}}{4}\,a = \frac{1.41}{4}\times 4.0\times 10^{-8} = 1.41\times 10^{-8}\;\mathrm{cm} \\
\eta &= \frac{\sqrt{2}\,\pi}{6}\times 100\% = \frac{1.41\times 3.14}{6}\times 100\% \approx 73.8\% \approx 74\%
\end{aligned}`,
        answer: "r = 1.4×10⁻⁸ cm、η = 74%"
      },
      keywords: "充填率 原子半径 格子定数 体心立方格子 面心立方格子 六方最密構造 最密充填 対角線"
    },
    {
      id: "chemistry-crystal-density",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "状態変化・結晶格子",
      title: "結晶の密度とアボガドロ定数",
      formula: tex`d = \frac{n M}{N_{\mathrm{A}}\,a^3}`,
      summary: "単位格子1個に含まれる粒子の質量を単位格子の体積で割ることで、結晶の密度 d・モル質量 M・アボガドロ定数 Nₐ・格子定数 a を結びつける式。",
      conditions: "d は密度 [g/cm³]、n は単位格子中の原子数（または組成式の組数）、M はモル質量 [g/mol]、Nₐ はアボガドロ定数 [mol⁻¹]、a は単位格子の1辺の長さ [cm]。a が nm や pm で与えられた場合は cm へ換算する（1 nm = 10⁻⁷ cm、1 pm = 10⁻¹⁰ cm）。",
      steps: [
        {
          text: "粒子1個（または組成式1組）の質量は、1 mol の質量 M をアボガドロ定数 Nₐ で割った値になる。",
          math: tex`m_1 = \frac{M}{N_{\mathrm{A}}}\;[\mathrm{g}]`
        },
        {
          text: "単位格子には粒子が n 個含まれるので、単位格子1個の質量は nM / Nₐ、体積は a³ である。",
          math: tex`m_{\text{格子}} = \frac{n M}{N_{\mathrm{A}}}, \qquad V_{\text{格子}} = a^3`
        },
        {
          text: "密度 d = m_格子 / V_格子 に代入し、未知量（d, M, Nₐ, a など）に応じて式変形する。",
          math: tex`d = \frac{n M}{N_{\mathrm{A}}\,a^3} \iff N_{\mathrm{A}} = \frac{n M}{d\,a^3}`
        }
      ],
      example: {
        question: "アルミニウム Al（原子量 27、面心立方格子）の格子定数を a = 4.0×10⁻⁸ cm、アボガドロ定数を Nₐ = 6.0×10²³ /mol とするとき、密度 d を求めよ。",
        math: tex`d = \frac{4 \times 27}{6.0\times 10^{23} \times (4.0\times 10^{-8})^3} = \frac{108}{6.0\times 64\times 10^{-1}} = \frac{108}{38.4} = 2.8125 \approx 2.8\;\mathrm{g/cm^3}`,
        answer: "2.8 g/cm³"
      },
      keywords: "結晶の密度 アボガドロ定数 単位格子 格子定数 モル質量 面心立方格子 体心立方格子"
    },

    // ==================== 気体の法則・混合気体（6件） ====================
    {
      id: "chemistry-gas-state-ratios",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "気体の法則・混合気体",
      title: "ボイル・シャルルの法則",
      formula: tex`\frac{P_1 V_1}{T_1} = \frac{P_2 V_2}{T_2} = \text{一定}`,
      summary: "一定物質量の気体において、圧力 P・体積 V の積を絶対温度 T で割った値が状態変化の前後で一定に保たれる法則。",
      conditions: "気体の物質量 n が一定（気体の出入りや反応による分子数変化がない）の理想気体で成立。T は絶対温度 [K]（T = t + 273）。温度一定ではボイルの法則 P₁V₁ = P₂V₂、圧力一定ではシャルルの法則 V₁/T₁ = V₂/T₂ に帰着する。",
      steps: [
        {
          text: "温度が一定のとき体積は圧力に反比例する（ボイルの法則）。",
          math: tex`P V = \text{一定} \quad (T,\,n\text{ 一定})`
        },
        {
          text: "圧力が一定のとき体積は絶対温度に比例する（シャルルの法則）。セルシウス温度 t [℃] は必ず T = t + 273 [K] に直す。",
          math: tex`\frac{V}{T} = \text{一定} \quad (P,\,n\text{ 一定})`
        },
        {
          text: "両法則を組み合わせると、圧力・体積・温度が同時に変化しても PV/T が保存される。",
          math: tex`V_2 = V_1 \cdot \frac{P_1}{P_2} \cdot \frac{T_2}{T_1}`
        }
      ],
      example: {
        question: "27 ℃、1.0×10⁵ Pa で体積 6.0 L の気体を、127 ℃、2.0×10⁵ Pa にしたときの体積 V₂ を求めよ。",
        math: tex`T_1 = 27 + 273 = 300\;\mathrm{K},\quad T_2 = 127 + 273 = 400\;\mathrm{K} \\
V_2 = 6.0 \times \frac{1.0\times 10^5}{2.0\times 10^5} \times \frac{400}{300} = 4.0\;\mathrm{L}`,
        answer: "4.0 L"
      },
      keywords: "ボイルの法則 シャルルの法則 ボイル・シャルルの法則 絶対温度 圧力 体積 理想気体"
    },
    {
      id: "chemistry-ideal-gas",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "気体の法則・混合気体",
      title: "理想気体の状態方程式",
      formula: tex`P V = n R T = \frac{w}{M}\,R T`,
      summary: "理想気体の圧力 P・体積 V・物質量 n・絶対温度 T を気体定数 R で関係づける基本方程式。",
      conditions: "P [Pa]、V [L]、n [mol]、T [K] を用いるとき、気体定数は R = 8.31×10³ Pa·L/(mol·K)（V を m³ にすれば R = 8.31 J/(mol·K)）。w は気体の質量 [g]、M はモル質量 [g/mol]。高温・低圧ほど実在気体は理想気体に近づく。",
      steps: [
        {
          text: "ボイル・シャルルの法則より PV/T は物質量 n に比例し、比例定数を気体定数 R と定める。",
          math: tex`\frac{P V}{T} = n R \implies P V = n R T`
        },
        {
          text: "0 ℃（273.15 K）・1 atm（101.325 kPa）での理想気体1 molの体積の近似値22.4 L を代入すると R の値が求まる。",
          math: tex`R = \frac{1.013\times 10^5 \times 22.4}{1 \times 273.15} \approx 8.31\times 10^3\;\mathrm{Pa\cdot L/(mol\cdot K)}`
        },
        {
          text: "物質量 n = w/M を代入すれば、質量 w や分子量 M の計算に直接使える。",
          math: tex`P V = \frac{w}{M}\,R T`
        }
      ],
      example: {
        question: "27 ℃、1.5×10⁵ Pa で体積 8.31 L を占める酸素 O₂（M = 32 g/mol）の物質量 n と質量 w を求めよ（R = 8.31×10³ Pa·L/(mol·K)）。",
        math: tex`\begin{aligned}
T &= 27 + 273 = 300\;\mathrm{K} \\
n &= \frac{P V}{R T} = \frac{1.5\times 10^5 \times 8.31}{8.31\times 10^3 \times 300} = 0.50\;\mathrm{mol} \\
w &= n M = 0.50 \times 32 = 16\;\mathrm{g}
\end{aligned}`,
        answer: "n = 0.50 mol、w = 16 g"
      },
      keywords: "気体の状態方程式 理想気体 気体定数 PV=nRT 物質量 実在気体 圧縮率因子"
    },
    {
      id: "chemistry-gas-density-molar-mass",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "気体の法則・混合気体",
      title: "気体の密度と分子量の関係",
      formula: tex`M = \frac{w R T}{P V} = \frac{d R T}{P} \qquad \left(d = \frac{w}{V}\right)`,
      summary: "理想気体の状態方程式を密度 d = w/V を用いて変形し、任意の温度・圧力における気体の密度から分子量 M を求める式。",
      conditions: "d は気体の密度 [g/L]、M はモル質量（分子量）[g/mol]、P は圧力 [Pa]、T は絶対温度 [K]、R = 8.31×10³ Pa·L/(mol·K)。理想気体では同温・同圧で密度 d がモル質量 M に比例する。0 ℃・1 atmでは、M [g/mol] の数値は d [g/L] の約22.4倍。",
      steps: [
        {
          text: "状態方程式 PV = (w/M)RT を M について解く。",
          math: tex`M = \frac{w R T}{P V}`
        },
        {
          text: "気体の密度 d = w/V [g/L] を代入すると、体積と質量を個別に知らなくても M が求まる。",
          math: tex`M = \frac{d R T}{P} \iff d = \frac{P M}{R T}`
        },
        {
          text: "同温・同圧の2種の気体では RT/P が共通するため、密度比（相対密度）は分子量比に等しい。",
          math: tex`\frac{d_1}{d_2} = \frac{M_1}{M_2}`
        }
      ],
      example: {
        question: "27 ℃、8.31×10⁴ Pa におけるある気体の密度が 1.60 g/L であった。この気体の分子量 M を求めよ（R = 8.31×10³ Pa·L/(mol·K)）。",
        math: tex`M = \frac{d R T}{P} = \frac{1.60 \times 8.31\times 10^3 \times (27 + 273)}{8.31\times 10^4} = 1.60 \times 30 = 48`,
        answer: "48"
      },
      keywords: "気体の密度 分子量 デュマ法 状態方程式 相対密度 モル質量"
    },
    {
      id: "chemistry-partial-pressure",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "気体の法則・混合気体",
      title: "ドルトンの分圧の法則とモル分率",
      formula: tex`P = P_1 + P_2 + \cdots + P_k, \qquad P_i = x_i P = \frac{n_i}{n_{\text{全}}}\,P`,
      summary: "互いに反応しない混合気体の全圧が各成分気体の分圧の和に等しく、各分圧は全圧にモル分率を掛けた値になる法則。",
      conditions: "互いに反応しない理想気体の混合気体で成立。P は全圧、Pᵢ は成分 i が単独で全体積 V を占めたときの圧力（分圧）、xᵢ = nᵢ / n_全 はモル分率（Σxᵢ = 1）。コックを開いて2容器を混合するときは、各気体ごとにボイルの法則で分圧を求めて足し合わせる。",
      steps: [
        {
          text: "全体積 V・温度 T の容器内で、各成分気体 i が単独で存在するときの分圧 Pᵢ は状態方程式を満たす。",
          math: tex`P_i V = n_i R T`
        },
        {
          text: "全成分について和をとると、全圧 P は分圧の和に等しくなる（ドルトンの分圧の法則）。",
          math: tex`P V = (n_1 + n_2 + \cdots + n_k) R T = n_{\text{全}} R T \implies P = \sum_{i=1}^{k} P_i`
        },
        {
          text: "PᵢV = nᵢRT を PV = n_全RT で割ると、分圧と全圧の比がモル分率に等しいことがわかる。",
          math: tex`\frac{P_i}{P} = \frac{n_i}{n_{\text{全}}} = x_i \implies P_i = x_i P`
        }
      ],
      example: {
        question: "コックでつながれた体積 2.0 L の容器A（N₂、3.0×10⁵ Pa）と体積 3.0 L の容器B（O₂、1.0×10⁵ Pa）のコックを開いて同温で十分混合したとき、各気体の分圧と全圧を求めよ。",
        math: tex`\begin{aligned}
V_{\text{全}} &= 2.0 + 3.0 = 5.0\;\mathrm{L} \\
P_{\mathrm{N_2}} &= 3.0\times 10^5 \times \frac{2.0}{5.0} = 1.2\times 10^5\;\mathrm{Pa} \\
P_{\mathrm{O_2}} &= 1.0\times 10^5 \times \frac{3.0}{5.0} = 0.60\times 10^5\;\mathrm{Pa} \\
P_{\text{全}} &= 1.2\times 10^5 + 0.60\times 10^5 = 1.8\times 10^5\;\mathrm{Pa}
\end{aligned}`,
        answer: "P(N₂) = 1.2×10⁵ Pa、P(O₂) = 6.0×10⁴ Pa、全圧 1.8×10⁵ Pa"
      },
      keywords: "ドルトンの分圧の法則 分圧 全圧 モル分率 混合気体 コック 連結容器"
    },
    {
      id: "chemistry-water-vapor-correction",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "気体の法則・混合気体",
      title: "水上置換と飽和蒸気圧の補正",
      formula: tex`P_{\text{気体}} = P_{\text{全}} - P_{\mathrm{H_2O}}(T) \quad (\text{液体の水が存在するとき})`,
      summary: "水上置換で捕集した気体や水と共存する容器内から、水蒸気の分圧（飽和蒸気圧）を差し引いて目的気体の分圧を求める式。",
      conditions: "液体の水が共存する気液平衡下では、水蒸気の分圧は温度 T のみで決まる飽和蒸気圧 P_{H₂O}(T) に等しい。捕集容器内外の水面を一致させると P_全 = P_大気 となる。密閉容器で水がすべて蒸発した場合は P_計算 < P_飽和 となり、状態方程式で求めた圧力を水蒸気圧とする。",
      steps: [
        {
          text: "水上置換で捕集した気体には飽和水蒸気が混じっているため、ドルトンの分圧の法則より全圧は気体分圧と水蒸気圧の和になる。",
          math: tex`P_{\text{全}} = P_{\text{気体}} + P_{\mathrm{H_2O}}(T)`
        },
        {
          text: "容器内外の水面を等しくすると内部の全圧が大気圧に等しくなる（水面差 h がある場合は水柱圧 ρgh を加減する）。",
          math: tex`P_{\text{気体}} = P_{\text{大気}} - P_{\mathrm{H_2O}}(T)`
        },
        {
          text: "求めた乾燥気体の分圧 P_気体 を状態方程式に代入すれば、捕集した気体の物質量 n が正確に得られる。",
          math: tex`n_{\text{気体}} = \frac{P_{\text{気体}}\,V}{R T}`
        }
      ],
      example: {
        question: "27 ℃、大気圧 1.01×10⁵ Pa のもとで水上置換により酸素を捕集し、内外の水面を一致させた。27 ℃における水の飽和蒸気圧を 3.6×10³ Pa として、捕集した乾燥酸素の分圧を求めよ。",
        math: tex`P_{\mathrm{O_2}} = 1.01\times 10^5 - 3.6\times 10^3 = 9.74\times 10^4\;\mathrm{Pa} \approx 9.7\times 10^4\;\mathrm{Pa}`,
        answer: "9.7×10⁴ Pa"
      },
      keywords: "水上置換 飽和蒸気圧 水蒸気圧 気液平衡 蒸気圧曲線 分圧 補正"
    },
    {
      id: "chemistry-gas-mixture-molar-mass",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "気体の法則・混合気体",
      title: "混合気体の平均分子量",
      formula: tex`\overline{M} = \sum_{i} x_i M_i = \frac{n_1 M_1 + n_2 M_2 + \cdots + n_k M_k}{n_1 + n_2 + \cdots + n_k}`,
      summary: "複数の気体が混ざった混合気体を1種類の気体とみなしたときの1 molあたりの質量（見かけの分子量）をモル分率の加重平均で求める式。",
      conditions: "xᵢ = nᵢ / n_全 は成分 i のモル分率（理想気体では同温同圧での体積比や分圧比に等しい）、Mᵢ は成分 i の分子量。平均分子量を用いると、混合気体全体でも PV = (w_全 / M̄)RT および d = P M̄ / (RT) がそのまま成り立つ。",
      steps: [
        {
          text: "混合気体の総質量 w_全 は各成分の質量 nᵢMᵢ の和であり、総物質量 n_全 は各成分の物質量 nᵢ の和である。",
          math: tex`w_{\text{全}} = \sum_{i} n_i M_i, \qquad n_{\text{全}} = \sum_{i} n_i`
        },
        {
          text: "総質量を総物質量で割ることで 1 mol あたりの平均質量（平均分子量 M̄）が得られる。",
          math: tex`\overline{M} = \frac{w_{\text{全}}}{n_{\text{全}}} = \sum_{i} \frac{n_i}{n_{\text{全}}}\,M_i = \sum_{i} x_i M_i`
        },
        {
          text: "2成分混合気体（モル分率 x と 1 - x）では、平均分子量 M̄ から逆に成分比 x を求めることもできる。",
          math: tex`\overline{M} = x M_1 + (1 - x) M_2 \implies x = \frac{\overline{M} - M_2}{M_1 - M_2}`
        }
      ],
      example: {
        question: "乾燥空気を窒素 N₂（M = 28）80%、酸素 O₂（M = 32）20%（体積比）の混合気体とみなすとき、空気の平均分子量 M̄ を求めよ。",
        math: tex`\overline{M} = 28 \times 0.80 + 32 \times 0.20 = 22.4 + 6.4 = 28.8`,
        answer: "28.8"
      },
      keywords: "平均分子量 混合気体 モル分率 空気の平均分子量 見かけの分子量 体積比"
    },

    // ==================== 溶解度・希薄溶液・コロイド（7件） ====================
    {
      id: "chemistry-hydrate-water-number",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "溶解度・希薄溶液・コロイド",
      title: "水和物の水和数と析出量の計算",
      formula: tex`n = \frac{w_{\mathrm{H_2O}}/18}{w_{\text{無水}}/M_{\text{無水}}}, \qquad \frac{w_{\text{無水}} - x\,\dfrac{M_{\text{無水}}}{M_{\text{水和}}}}{w_{\text{水}} - x\,\dfrac{18n}{M_{\text{水和}}}} = \frac{S}{100}`,
      summary: "加熱脱水による質量減少から水和物の結晶水の数 n を求め、また水和物結晶が析出するときの溶媒水の減少を考慮して析出量 x を求める式。",
      conditions: "水和物 A·nH₂O の式量は M_水和 = M_無水 + 18n。溶解度 S は水 100 g に溶ける「無水塩」の質量 [g] で表されるため、水和物 x [g] が析出すると無水塩だけでなく結晶水 x·(18n/M_水和) [g] も溶媒の水から失われる点に注意する。",
      steps: [
        {
          text: "水和物を加熱して無水塩にしたとき、減少した質量が結晶水の質量 w_{H₂O} であり、無水塩と水の物質量比が 1 : n になる。",
          math: tex`n_{\text{無水}} : n_{\mathrm{H_2O}} = \frac{w_{\text{無水}}}{M_{\text{無水}}} : \frac{w_{\mathrm{H_2O}}}{18} = 1 : n`
        },
        {
          text: "飽和溶液を冷却して水和物が x [g] 析出するとき、析出結晶中に含まれる無水塩と結晶水の質量を式量比で分ける。",
          math: tex`\Delta w_{\text{無水}} = x\,\frac{M_{\text{無水}}}{M_{\text{水和}}}, \qquad \Delta w_{\text{水}} = x\,\frac{18n}{M_{\text{水和}}}`
        },
        {
          text: "析出後に残った溶液は冷却後の温度の飽和溶液なので、（残存無水塩）/（残存溶媒水）= S / 100 の方程式を立てて x を解く。",
          math: tex`\frac{w_{\text{無水}} - x\,\frac{M_{\text{無水}}}{M_{\text{水和}}}}{w_{\text{水}} - x\,\frac{18n}{M_{\text{水和}}}} = \frac{S}{100}`
        }
      ],
      example: {
        question: "硫酸銅(Ⅱ)水和物 CuSO₄·nH₂O 25.0 g を十分に加熱して無水塩 CuSO₄（式量 160）にしたところ、質量が 16.0 g になった。水和数 n を求めよ（H₂O = 18）。",
        math: tex`\begin{aligned}
w_{\mathrm{H_2O}} &= 25.0 - 16.0 = 9.0\;\mathrm{g} \\
n &= \frac{9.0 / 18}{16.0 / 160} = \frac{0.50}{0.10} = 5
\end{aligned}`,
        answer: "n = 5（CuSO₄·5H₂O）"
      },
      keywords: "水和物 結晶水 水和数 析出量 溶解度 硫酸銅五水和物 無水塩 再結晶"
    },
    {
      id: "chemistry-henry-law",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "溶解度・希薄溶液・コロイド",
      title: "ヘンリーの法則",
      formula: tex`n = k P V_{\text{溶媒}} \qquad \bigl(\text{一定温度で } n \propto P,\; w \propto P,\; V_{\text{同圧}} = \text{一定}\bigr)`,
      summary: "溶解度の小さい気体が一定温度で一定量の溶媒に溶ける物質量（および質量・標準状態換算体積）はその気体の分圧に比例するという法則。",
      conditions: "水との反応性が小さく溶解度の低い気体（O₂, N₂, CO₂ など）で成立（NH₃ や HCl のように溶解度が非常に大きい気体には適用できない）。溶解させたときの圧力 P で測った気体の体積 V_同圧 は、ボイルの法則により P によらず一定になる。",
      steps: [
        {
          text: "一定温度では、溶媒に溶ける気体の物質量 n と質量 w は、その気体の分圧 P と溶媒の体積 V_溶媒 に比例する。",
          math: tex`\frac{n_2}{n_1} = \frac{P_2}{P_1}\cdot\frac{V_{\text{溶媒},2}}{V_{\text{溶媒},1}}`
        },
        {
          text: "標準状態（一定圧力 P₀・一定温度 T₀）に換算した体積 V₀ は n に比例するため、やはり分圧 P に比例する。",
          math: tex`V_0 \propto n \propto P`
        },
        {
          text: "一方、溶解時の圧力 P における体積 V_同圧 は状態方程式 V_同圧 = nRT/P = (kPV_溶媒)RT/P = kRTV_溶媒 となり、圧力 P に依存せず一定となる。",
          math: tex`V_{\text{同圧}} = \frac{n R T}{P} = k R T V_{\text{溶媒}} = \text{一定}`
        }
      ],
      example: {
        question: "0 ℃、1.0×10⁵ Pa で水 1.0 L に酸素 O₂（M = 32）が 2.0×10⁻³ mol 溶ける。0 ℃、3.0×10⁵ Pa で水 2.0 L に溶ける O₂ の物質量 n と質量 w を求めよ。",
        math: tex`\begin{aligned}
n &= 2.0\times 10^{-3} \times \frac{3.0\times 10^5}{1.0\times 10^5} \times \frac{2.0}{1.0} = 1.2\times 10^{-2}\;\mathrm{mol} \\
w &= 1.2\times 10^{-2} \times 32 = 0.384 \approx 0.38\;\mathrm{g}
\end{aligned}`,
        answer: "n = 1.2×10⁻² mol、w = 0.38 g"
      },
      keywords: "ヘンリーの法則 気体の溶解度 分圧 溶媒 一定体積 標準状態 物質量"
    },
    {
      id: "chemistry-molality-and-mole-fraction",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "溶解度・希薄溶液・コロイド",
      title: "質量モル濃度とモル分率",
      formula: tex`m = \frac{n_{\text{溶質}}}{W_{\text{溶媒}}\;[\mathrm{kg}]}, \qquad x_{\text{溶質}} = \frac{n_{\text{溶質}}}{n_{\text{溶媒}} + n_{\text{溶質}}}`,
      summary: "温度変化の影響を受けない濃度表現として、溶媒 1 kg あたりの溶質の物質量（質量モル濃度）と全物質量に対する溶質の割合（モル分率）を定義する式。",
      conditions: "質量モル濃度 m の単位は mol/kg で、分母は「溶液」ではなく「溶媒」の質量 [kg] である。モル分率 x は無次元量で、x_溶媒 + x_溶質 = 1 を満たす。沸点上昇・凝固点降下では m、蒸気圧降下では x を用いる。",
      steps: [
        {
          text: "溶質の質量 w [g] をモル質量 M [g/mol] で割り、溶質の物質量 n_溶質 を求める。",
          math: tex`n_{\text{溶質}} = \frac{w}{M}`
        },
        {
          text: "溶媒の質量を kg 単位に換算した W_溶媒 [kg] で n_溶質 を割ると質量モル濃度 m が得られる。",
          math: tex`m = \frac{n_{\text{溶質}}}{W_{\text{溶媒}}} = \frac{w / M}{W_{\text{溶媒}}}`
        },
        {
          text: "溶媒の物質量 n_溶媒 を求め、全物質量 n_溶媒 + n_溶質 で n_溶質 を割るとモル分率 x_溶質 になる。",
          math: tex`x_{\text{溶質}} = \frac{n_{\text{溶質}}}{n_{\text{溶媒}} + n_{\text{溶質}}}, \qquad x_{\text{溶媒}} = 1 - x_{\text{溶質}}`
        }
      ],
      example: {
        question: "尿素 CO(NH₂)₂（M = 60）10.8 g を水（M = 18）180 g に溶かした水溶液の質量モル濃度 m と尿素のモル分率 x を求めよ。",
        math: tex`\begin{aligned}
n_{\text{尿素}} &= \frac{10.8}{60} = 0.18\;\mathrm{mol}, \qquad n_{\text{水}} = \frac{180}{18} = 10\;\mathrm{mol} \\
m &= \frac{0.18}{0.180} = 1.0\;\mathrm{mol/kg} \\
x &= \frac{0.18}{10 + 0.18} = \frac{0.18}{10.18} \approx 1.8\times 10^{-2}
\end{aligned}`,
        answer: "m = 1.0 mol/kg、x = 1.8×10⁻²"
      },
      keywords: "質量モル濃度 モル分率 濃度 溶媒 kg 希薄溶液 束一的性質"
    },
    {
      id: "chemistry-raoult-vapor-lowering",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "溶解度・希薄溶液・コロイド",
      title: "ラウールの法則（蒸気圧降下）",
      formula: tex`P = P_0\,x_{\text{溶媒}}, \qquad \Delta P = P_0 - P = P_0\,x_{\text{溶質}}`,
      summary: "不揮発性溶質を溶かした希薄溶液では、蒸気圧が純溶媒より低下し、蒸気圧降下 ΔP が溶質のモル分率に比例することを示す法則。",
      conditions: "不揮発性・非電解質の希薄溶液で成立。P₀ は同温における純溶媒の飽和蒸気圧、P は溶液の蒸気圧、ΔP = P₀ - P は蒸気圧降下。電解質の場合は電離後の全溶質粒子の物質量を用いてモル分率を求める。",
      steps: [
        {
          text: "液面に不揮発性の溶質粒子が存在すると溶媒分子の蒸発が妨げられ、溶液の蒸気圧 P は純溶媒の蒸気圧 P₀ と溶媒のモル分率 x_溶媒 の積になる。",
          math: tex`P = P_0\,x_{\text{溶媒}}`
        },
        {
          text: "x_溶媒 = 1 - x_溶質 を代入して整理すると、蒸気圧降下 ΔP が溶質のモル分率に比例する形が得られる。",
          math: tex`\Delta P = P_0 - P = P_0(1 - x_{\text{溶媒}}) = P_0\,x_{\text{溶質}}`
        },
        {
          text: "溶液の蒸気圧曲線が純溶媒より下にずれることで、沸点上昇と凝固点降下が同時に説明できる。",
          math: tex`\frac{\Delta P}{P_0} = x_{\text{溶質}} = \frac{n_{\text{溶質}}}{n_{\text{溶媒}} + n_{\text{溶質}}}`
        }
      ],
      example: {
        question: "ある温度で純水の飽和蒸気圧が 3.20×10³ Pa である。水 171 g（9.5 mol）に不揮発性・非電解質の溶質 0.50 mol を溶かした水溶液の蒸気圧降下 ΔP と蒸気圧 P を求めよ。",
        math: tex`\begin{aligned}
x_{\text{溶質}} &= \frac{0.50}{9.5 + 0.50} = 0.050 \\
\Delta P &= 3.20\times 10^3 \times 0.050 = 1.6\times 10^2\;\mathrm{Pa} \\
P &= 3.20\times 10^3 - 0.16\times 10^3 = 3.04\times 10^3\;\mathrm{Pa}
\end{aligned}`,
        answer: "ΔP = 1.6×10² Pa、P = 3.04×10³ Pa"
      },
      keywords: "蒸気圧降下 ラウールの法則 不揮発性 飽和蒸気圧 モル分率 希薄溶液 束一的性質"
    },
    {
      id: "chemistry-freezing-point-depression",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "溶解度・希薄溶液・コロイド",
      title: "凝固点降下",
      formula: tex`\Delta T_{\mathrm{f}} = i K_{\mathrm{f}} m = i K_{\mathrm{f}}\,\frac{w / M}{W}`,
      summary: "希薄溶液の凝固点が純溶媒より低下する大きさ ΔT_f が、溶質粒子の質量モル濃度に比例することを示す式。",
      conditions: "希薄溶液で溶媒のみが結晶として析出するとき成立。ΔT_f = T_{f0} - T_f [K]、K_f は溶媒固有のモル凝固点降下 [K·kg/mol]（水は 1.85 K·kg/mol）、m は質量モル濃度 [mol/kg]、W は溶媒質量 [kg]、i は粒子数倍率（非電解質は i = 1、完全電離の NaCl は i = 2、CaCl₂ は i = 3）。",
      steps: [
        {
          text: "蒸気圧降下により溶液の蒸気圧曲線が下がり、固体の蒸気圧曲線との交点（凝固点）が低温側へ移動する。",
          math: tex`\Delta T_{\mathrm{f}} = T_{\mathrm{f}0} - T_{\mathrm{f}} > 0`
        },
        {
          text: "希薄溶液では凝固点降下度 ΔT_f は溶質の種類によらず、粒子全体の質量モル濃度 i·m に比例する。",
          math: tex`\Delta T_{\mathrm{f}} = i K_{\mathrm{f}} m`
        },
        {
          text: "非電解質（i = 1）の凝固点降下度を測定すれば、m = (w/M)/W の関係から溶質の分子量 M を決定できる。",
          math: tex`M = \frac{K_{\mathrm{f}}\,w}{W\,\Delta T_{\mathrm{f}}}`
        }
      ],
      example: {
        question: "非電解質 9.0 g を水 100 g に溶かした水溶液の凝固点が -0.925 ℃ であった。水のモル凝固点降下を K_f = 1.85 K·kg/mol として、この溶質の分子量 M を求めよ。",
        math: tex`\begin{aligned}
\Delta T_{\mathrm{f}} &= 0 - (-0.925) = 0.925\;\mathrm{K} \\
m &= \frac{\Delta T_{\mathrm{f}}}{K_{\mathrm{f}}} = \frac{0.925}{1.85} = 0.50\;\mathrm{mol/kg} \\
M &= \frac{w}{m W} = \frac{9.0}{0.50 \times 0.100} = 180
\end{aligned}`,
        answer: "M = 180"
      },
      keywords: "凝固点降下 モル凝固点降下 冷却曲線 過冷却 分子量測定 ファントホッフ係数 希薄溶液"
    },
    {
      id: "chemistry-boiling-point-elevation",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "溶解度・希薄溶液・コロイド",
      title: "沸点上昇",
      formula: tex`\Delta T_{\mathrm{b}} = i K_{\mathrm{b}} m = i K_{\mathrm{b}}\,\frac{w / M}{W}`,
      summary: "不揮発性溶質を溶かした希薄溶液の沸点が純溶媒より上昇する大きさ ΔT_b が、溶質粒子の質量モル濃度に比例することを示す式。",
      conditions: "不揮発性溶質を含む希薄溶液で成立。ΔT_b = T_b - T_{b0} [K]、K_b は溶媒固有のモル沸点上昇 [K·kg/mol]（水は 0.52 K·kg/mol）、m は質量モル濃度 [mol/kg]。電解質が1分子から ν 個のイオンに電離度 α で電離するとき i = 1 + (ν - 1)α。",
      steps: [
        {
          text: "溶液の蒸気圧は純溶媒より低いため、蒸気圧が大気圧に達して沸騰する温度 T_b は純溶媒の沸点 T_{b0} より高くなる。",
          math: tex`\Delta T_{\mathrm{b}} = T_{\mathrm{b}} - T_{\mathrm{b}0} > 0`
        },
        {
          text: "溶質粒子の総質量モル濃度 i·m と溶媒固有の定数 K_b の積で沸点上昇度が与えられる。",
          math: tex`\Delta T_{\mathrm{b}} = i K_{\mathrm{b}} m`
        },
        {
          text: "電解質では電離によって生じる全イオンの合計モル濃度を使う（例：CaCl₂ → Ca²⁺ + 2Cl⁻ なら完全電離で i = 3）。",
          math: tex`i = 1 + (\nu - 1)\alpha`
        }
      ],
      example: {
        question: "塩化カルシウム CaCl₂（式量 111、完全電離とする）11.1 g を水 200 g に溶かした水溶液の沸点（1.013×10⁵ Pa）を求めよ（水の K_b = 0.52 K·kg/mol）。",
        math: tex`\begin{aligned}
m &= \frac{11.1 / 111}{0.200} = 0.50\;\mathrm{mol/kg}, \qquad i = 3 \\
\Delta T_{\mathrm{b}} &= 3 \times 0.52 \times 0.50 = 0.78\;\mathrm{K} \\
T_{\mathrm{b}} &= 100 + 0.78 = 100.78\;^\circ\mathrm{C}
\end{aligned}`,
        answer: "100.8 ℃（100.78 ℃）"
      },
      keywords: "沸点上昇 モル沸点上昇 蒸気圧降下 電解質 質量モル濃度 束一的性質"
    },
    {
      id: "chemistry-osmotic-pressure",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "溶解度・希薄溶液・コロイド",
      title: "ファントホッフの法則（浸透圧）",
      formula: tex`\Pi V = i n R T \iff \Pi = i c R T = i\,\frac{w}{M V}\,R T`,
      summary: "半透膜を隔てた希薄溶液の浸透圧 Π が、理想気体の状態方程式と同じ形で溶質粒子のモル濃度と絶対温度に比例することを示す法則。",
      conditions: "希薄溶液で成立。Π は浸透圧 [Pa]、V は溶液の体積 [L]、c = n/V はモル濃度 [mol/L]、T は絶対温度 [K]、R = 8.31×10³ Pa·L/(mol·K)、i は粒子数倍率（非電解質では i = 1）。微少なモル濃度でも測定しやすい液柱差を生じるため、高分子の分子量測定に最適。",
      steps: [
        {
          text: "半透膜は溶媒分子のみを通すため、純溶媒から溶液側へ溶媒が移動（浸透）する。これを止めるのに必要な圧力が浸透圧 Π である。",
          math: tex`\Pi = i c R T \qquad \left(c = \frac{n}{V}\right)`
        },
        {
          text: "n = w/M を代入して M について解くと、質量 w・体積 V・温度 T・浸透圧 Π から平均分子量 M が求まる。",
          math: tex`M = \frac{i w R T}{\Pi V}`
        },
        {
          text: "液柱の高さ h [m] で測ったときは、溶液密度 ρ [kg/m³] と重力加速度 g [m/s²] から Π = ρgh で圧力へ換算する。",
          math: tex`\Pi = \rho g h`
        }
      ],
      example: {
        question: "27 ℃ で非電解質の高分子 1.50 g を水に溶かして 100 mL とした水溶液の浸透圧が 2.49×10³ Pa であった。この高分子の平均分子量 M を求めよ（R = 8.3×10³ Pa·L/(mol·K)）。",
        math: tex`\begin{aligned}
T &= 27 + 273 = 300\;\mathrm{K},\quad V = 0.100\;\mathrm{L} \\
M &= \frac{w R T}{\Pi V} = \frac{1.50 \times 8.3\times 10^3 \times 300}{2.49\times 10^3 \times 0.100} = \frac{1.50 \times 2.49\times 10^6}{2.49\times 10^2} = 1.5\times 10^4
\end{aligned}`,
        answer: "1.5×10⁴"
      },
      keywords: "浸透圧 ファントホッフの法則 半透膜 高分子 分子量測定 等張液 希薄溶液"
    },

    // ==================== 反応エンタルピー・光化学（3件） ====================
    {
      id: "chemistry-calorimetry",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "反応エンタルピー・光化学",
      title: "熱量測定と反応エンタルピー",
      formula: tex`Q = (m c + C)\,\Delta T, \qquad \Delta H = -\frac{Q}{n}`,
      summary: "定圧下の化学反応に伴う溶液・熱量計の温度変化 ΔT から発生（または吸収）熱量 Q を求め、1 mol あたりの反応エンタルピー ΔH へ換算する式。",
      conditions: "発熱反応では温度が上昇し ΔT > 0・Q > 0 となるため、系のエンタルピーは減少し ΔH < 0（負）となる。吸熱反応では ΔT < 0 となり ΔH > 0（正）。m は溶液の質量 [g]、c は比熱 [J/(g·K)]、C は熱量計の熱容量 [J/K]、n は反応した注目物質の物質量 [mol]。",
      steps: [
        {
          text: "溶液と熱量計が受け取った熱量 Q [J] を、質量・比熱・熱容量と温度変化 ΔT = T_後 - T_前 から計算する。",
          math: tex`Q = (m c + C)\,\Delta T`
        },
        {
          text: "反応した注目物質の物質量 n [mol] を求める（中和反応では生成した水 H₂O の物質量）。",
          math: tex`n = c_{\text{濃度}}\,V`
        },
        {
          text: "定圧変化では反応系が放出した熱量がそのままエンタルピー減少に等しいため、負号をつけて 1 mol あたり（kJ/mol）に直す。",
          math: tex`\Delta H = -\frac{Q}{n}`
        }
      ],
      example: {
        question: "熱容量を無視できる容器で 1.0 mol/L 塩酸 50 mL と 1.0 mol/L NaOH 水溶液 50 mL を混合したところ、液温が 20.0 ℃ から 26.7 ℃ に上昇した。溶液の密度を 1.0 g/mL、比熱を 4.2 J/(g·K) として中和エンタルピー ΔH を求めよ。",
        math: tex`\begin{aligned}
m &= 100\;\mathrm{g},\quad \Delta T = 26.7 - 20.0 = 6.7\;\mathrm{K},\quad n(\mathrm{H_2O}) = 1.0 \times 0.050 = 0.050\;\mathrm{mol} \\
Q &= 100 \times 4.2 \times 6.7 = 2814\;\mathrm{J} = 2.814\;\mathrm{kJ} \\
\Delta H &= -\frac{2.814}{0.050} = -56.28 \approx -56\;\mathrm{kJ/mol}
\end{aligned}`,
        answer: "ΔH = -56 kJ/mol"
      },
      keywords: "反応エンタルピー 熱量測定 中和エンタルピー 溶解エンタルピー 発熱反応 吸熱反応 比熱 熱容量"
    },
    {
      id: "chemistry-hess",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "反応エンタルピー・光化学",
      title: "ヘスの法則と生成・燃焼エンタルピー",
      formula: tex`\Delta H = \sum \Delta_{\mathrm{f}} H^{\circ}(\text{生成物}) - \sum \Delta_{\mathrm{f}} H^{\circ}(\text{反応物}) = \sum \Delta_{\mathrm{c}} H^{\circ}(\text{反応物}) - \sum \Delta_{\mathrm{c}} H^{\circ}(\text{生成物})`,
      summary: "化学反応の反応エンタルピー ΔH は途中の経路によらず反応前後の状態だけで決まるというヘスの法則と、生成エンタルピー・燃焼エンタルピーによる計算法。",
      conditions: "単体の標準生成エンタルピー Δ_f H° は 0 kJ/mol と定義する。生成エンタルピーを使うときは「生成物 − 反応物」、燃焼エンタルピーを使うときは「反応物 − 生成物」と引き算の向きが逆になる点に注意する。発熱は負（ΔH < 0）、吸熱は正（ΔH > 0）。",
      steps: [
        {
          text: "生成エンタルピーは「単体 → 化合物」の ΔH なので、反応物→単体（符号反転）→生成物の経路をたどると「生成物 − 反応物」になる。",
          math: tex`\Delta H = \sum \Delta_{\mathrm{f}} H^{\circ}(\text{生成物}) - \sum \Delta_{\mathrm{f}} H^{\circ}(\text{反応物})`
        },
        {
          text: "燃焼エンタルピーは「化合物＋O₂ → 燃焼生成物」の ΔH なので、反応物→燃焼生成物→生成物（符号反転）の経路から「反応物 − 生成物」になる。",
          math: tex`\Delta H = \sum \Delta_{\mathrm{c}} H^{\circ}(\text{反応物}) - \sum \Delta_{\mathrm{c}} H^{\circ}(\text{生成物})`
        },
        {
          text: "与えられた複数の反応式を定数倍して足し引きし、目的の反応式を作るときは、各 ΔH も同じ倍率で足し引きする。",
          math: tex`\text{式}(1) + k\times\text{式}(2) \implies \Delta H = \Delta H_1 + k\,\Delta H_2`
        }
      ],
      example: {
        question: "CH₄(g)、CO₂(g)、H₂O(l) の標準生成エンタルピーがそれぞれ -75 kJ/mol、-394 kJ/mol、-286 kJ/mol のとき、メタンの燃焼 CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l) の反応エンタルピー ΔH を求めよ。",
        math: tex`\begin{aligned}
\Delta H &= \bigl[\Delta_{\mathrm{f}} H^{\circ}(\mathrm{CO_2}) + 2\,\Delta_{\mathrm{f}} H^{\circ}(\mathrm{H_2O})\bigr] - \bigl[\Delta_{\mathrm{f}} H^{\circ}(\mathrm{CH_4}) + 2\,\Delta_{\mathrm{f}} H^{\circ}(\mathrm{O_2})\bigr] \\
&= \bigl[(-394) + 2\times(-286)\bigr] - \bigl[(-75) + 0\bigr] \\
&= -966 + 75 = -891\;\mathrm{kJ/mol}
\end{aligned}`,
        answer: "ΔH = -891 kJ/mol"
      },
      keywords: "ヘスの法則 総熱量保存の法則 生成エンタルピー 燃焼エンタルピー エネルギー図 反応エンタルピー"
    },
    {
      id: "chemistry-average-bond-enthalpy",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "反応エンタルピー・光化学",
      title: "結合エネルギーと反応エンタルピー",
      formula: tex`\Delta H = \sum E_{\text{結合}}(\text{反応物}) - \sum E_{\text{結合}}(\text{生成物})`,
      summary: "気体分子間の化学反応について、反応物の共有結合を切断するための吸熱と生成物の結合形成による発熱の差から反応エンタルピー ΔH を求める式。",
      conditions: "すべての反応物・生成物が気体状態のときに適用する（固体や液体が含まれる場合は昇華エンタルピーや蒸発エンタルピーを別途加える）。結合エネルギー E_結合 は結合 1 mol を切断して気体原子にするのに必要な正の値 [kJ/mol] である。",
      steps: [
        {
          text: "反応物と生成物の構造式を書き、含まれる共有結合の種類と本数をすべて数える。",
          math: tex`\text{例：}\mathrm{H-H} + \mathrm{Cl-Cl} \longrightarrow 2\,\mathrm{H-Cl}`
        },
        {
          text: "反応物の結合をすべて切断してバラバラの気体原子にする過程は吸熱（+ΣE(反応物)）、気体原子から生成物の結合をつくる過程は発熱（-ΣE(生成物)）となる。",
          math: tex`\Delta H = \bigl(+\sum E_{\text{結合}}(\text{反応物})\bigr) + \bigl(-\sum E_{\text{結合}}(\text{生成物})\bigr)`
        },
        {
          text: "生成物の結合が強い（ΣE(生成物) が大きい）ほど ΔH は負に大きくなり、強い発熱反応になる。",
          math: tex`\Delta H = \sum E_{\text{結合}}(\text{反応物}) - \sum E_{\text{結合}}(\text{生成物})`
        }
      ],
      example: {
        question: "H–H、Cl–Cl、H–Cl の結合エネルギーがそれぞれ 436、243、432 kJ/mol のとき、反応 H₂(g) + Cl₂(g) → 2HCl(g) の反応エンタルピー ΔH を求めよ。",
        math: tex`\begin{aligned}
\Delta H &= \bigl(E_{\mathrm{H-H}} + E_{\mathrm{Cl-Cl}}\bigr) - 2\,E_{\mathrm{H-Cl}} \\
&= (436 + 243) - 2 \times 432 = 679 - 864 = -185\;\mathrm{kJ}
\end{aligned}`,
        answer: "ΔH = -185 kJ（HCl 1 mol あたり -92.5 kJ/mol）"
      },
      keywords: "結合エネルギー 解離エンタルピー 反応エンタルピー 共有結合 ヘスの法則 気体原子"
    },

    // ==================== 電池と電気分解（3件） ====================
    {
      id: "chemistry-cell-voltage",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "電池と電気分解",
      title: "電池の起電力と標準電極電位",
      formula: tex`E_{\text{電池}} = E_{\text{正極}} - E_{\text{負極}}`,
      summary: "正極（還元側）と負極（酸化側）それぞれの電極電位の差から、電池の起電力 E_電池 を求める式。",
      conditions: "電極電位は還元半反応に対して表す。標準状態では標準水素電極を基準とした E° を比較する。任意の組成では、その条件での還元電位 E を比較する（第8部のネルンストの式）。還元電位が高い側が放電時の正極となる。半反応を定数倍しても電位を定数倍しない。",
      steps: [
        {
          text: "標準状態なら2つの標準還元電位 E° を比較する。標準状態以外なら、それぞれの組成での還元電位 E を比較する。大きい方が放電時の正極となる。",
          math: tex`E^{\circ}_{\text{正極}} > E^{\circ}_{\text{負極}}`
        },
        {
          text: "負極では酸化反応（還元式の逆向き）、正極では還元反応が起こるように電子数をそろえて全反応式をつくる。",
          math: tex`\text{負極：}\mathrm{Zn} \to \mathrm{Zn^{2+}} + 2\mathrm{e^-},\qquad \text{正極：}\mathrm{Cu^{2+}} + 2\mathrm{e^-} \to \mathrm{Cu}`
        },
        {
          text: "正極の電位から負極の電位を引くと電池の標準起電力が得られる。",
          math: tex`E^{\circ}_{\text{電池}} = E^{\circ}_{\text{正極}} - E^{\circ}_{\text{負極}}`
        }
      ],
      example: {
        question: "標準電極電位が Cu²⁺ + 2e⁻ ⇌ Cu で +0.34 V、Zn²⁺ + 2e⁻ ⇌ Zn で -0.76 V のとき、ダニエル電池の正極・負極と標準起電力 E°_電池 を求めよ。",
        math: tex`E^{\circ}_{\text{電池}} = E^{\circ}(\mathrm{Cu^{2+}/Cu}) - E^{\circ}(\mathrm{Zn^{2+}/Zn}) = (+0.34) - (-0.76) = 1.10\;\mathrm{V}`,
        answer: "正極 Cu、負極 Zn、E°_電池 = 1.10 V"
      },
      keywords: "起電力 標準電極電位 ダニエル電池 正極 負極 イオン化傾向 標準水素電極"
    },
    {
      id: "chemistry-electrical-work-cell",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "電池と電気分解",
      title: "電気量と電池の電気的仕事",
      formula: tex`Q = I t = n_{\mathrm{e^-}}\,F, \qquad W = Q E = n_{\mathrm{e^-}}\,F E`,
      summary: "電池を流れる電子の物質量 n_{e⁻} から電気量 Q と、電池が外部回路に対して行う電気的仕事（電力量）W を求める式。",
      conditions: "Q [C] は流れた電気量、I [A] は電流、t [s] は経過時間、F ≈ 9.65 × 10⁴ C/mol はファラデー定数。V は放電中の端子電圧、E は可逆起電力で、いずれも単位は V。電流・端子電圧が時間で変わるときは Q = ∫ I dt、W = ∫ VI dt。",
      steps: [
        {
          text: "負極または正極の半反応式から、消費・生成した物質量と移動した電子の物質量 n_{e⁻} の比を確認する。",
          math: tex`\text{例（燃料電池負極）：}\mathrm{H_2} \longrightarrow 2\mathrm{H^+} + 2\mathrm{e^-} \implies n_{\mathrm{e^-}} = 2\,n(\mathrm{H_2})`
        },
        {
          text: "電子の物質量にファラデー定数 F を掛けて電気量 Q [C] を求める。",
          math: tex`Q = n_{\mathrm{e^-}}\,F = I t`
        },
        {
          text: "端子電圧 V が一定なら、外部回路に対する電気的仕事は QV。可逆起電力 E が一定なら、可逆極限で取り出せる最大仕事は QE。",
          math: tex`W = Q E = n_{\mathrm{e^-}}\,F E`
        }
      ],
      example: {
        question: "水素–酸素燃料電池の可逆起電力を1.20 Vで一定とみなす。水素 H₂ が0.50 mol消費されたとき、流れた電気量 Q と可逆極限で取り出せる最大電気的仕事 W_max を求めよ（F = 9.65×10⁴ C/mol）。",
        math: tex`\begin{aligned}
n_{\mathrm{e^-}} &= 2 \times 0.50 = 1.0\;\mathrm{mol} \\
Q &= 1.0 \times 9.65\times 10^4 = 9.65\times 10^4\;\mathrm{C} \\
W &= 9.65\times 10^4 \times 1.20 = 1.158\times 10^5\;\mathrm{J} \approx 1.2\times 10^2\;\mathrm{kJ}
\end{aligned}`,
        answer: "Q = 9.7×10⁴ C、W_max = 1.2×10² kJ"
      },
      keywords: "電気量 ファラデー定数 電気的仕事 電力量 燃料電池 鉛蓄電池 電子の物質量"
    },
    {
      id: "chemistry-faraday",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "電池と電気分解",
      title: "ファラデーの電気分解の法則",
      formula: tex`n_{\mathrm{e^-}} = \frac{I t}{F}, \qquad n_{\text{物質}} = \frac{n_{\mathrm{e^-}}}{z} = \frac{I t}{z F}, \qquad w = \frac{I t}{z F}\,M`,
      summary: "電気分解で電極に析出・発生する物質の物質量や質量が、通じた電気量 It に比例し、物質 1 mol の変化に必要な電子数 z に反比例する法則。",
      conditions: "I は電流 [A]、t は通電時間 [s]（分・時間は必ず秒に換算）、F = 9.65×10⁴ C/mol、z は電極反応式における目的物質 1 mol あたりの電子の係数、M はモル質量 [g/mol]。直列接続された複数の電解槽では、すべての電極で流れる電子の物質量 n_{e⁻} が等しい。",
      steps: [
        {
          text: "電流 I [A] と通電時間 t [s] の積をファラデー定数 F で割り、回路を流れた電子の物質量 n_{e⁻} を求める。",
          math: tex`n_{\mathrm{e^-}} = \frac{I t}{F}`
        },
        {
          text: "陽極（酸化）・陰極（還元）の半反応式を正しく書き、目的物質 1 mol あたりの電子数 z を読み取る。",
          math: tex`\text{陰極：}\mathrm{Cu^{2+}} + 2\mathrm{e^-} \to \mathrm{Cu}\;(z=2),\qquad \text{陽極：}2\mathrm{H_2O} \to \mathrm{O_2} + 4\mathrm{H^+} + 4\mathrm{e^-}\;(z=4)`
        },
        {
          text: "n_物質 = n_{e⁻} / z から物質量を求め、モル質量 M や標準状態モル体積 22.4 L/mol を掛けて質量や体積に直す。",
          math: tex`w = \frac{n_{\mathrm{e^-}}}{z}\,M, \qquad V_0 = \frac{n_{\mathrm{e^-}}}{z}\times 22.4\;\mathrm{L}`
        }
      ],
      example: {
        question: "硫酸銅(Ⅱ)水溶液を白金電極で 2.00 A の電流により 965 秒間電気分解した。陰極に析出する Cu（M = 63.5）の質量 w と陽極に発生する O₂ の標準状態での体積 V を求めよ（F = 9.65×10⁴ C/mol）。",
        math: tex`\begin{aligned}
n_{\mathrm{e^-}} &= \frac{2.00 \times 965}{9.65\times 10^4} = 0.0200\;\mathrm{mol} \\
w(\mathrm{Cu}) &= \frac{0.0200}{2} \times 63.5 = 0.635\;\mathrm{g} \\
V(\mathrm{O_2}) &= \frac{0.0200}{4} \times 22.4 = 0.112\;\mathrm{L}
\end{aligned}`,
        answer: "Cu 0.635 g、O₂ 0.112 L（112 mL）"
      },
      keywords: "ファラデーの法則 電気分解 陽極 陰極 析出量 ファラデー定数 電解精錬 イオン交換膜法"
    },

    // ==================== 反応速度・化学平衡（7件） ====================
    {
      id: "chemistry-average-rate",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "反応速度・化学平衡",
      title: "平均の反応速度と化学量論係数",
      formula: tex`v = -\frac{1}{a}\frac{\Delta [\mathrm{A}]}{\Delta t} = -\frac{1}{b}\frac{\Delta [\mathrm{B}]}{\Delta t} = \frac{1}{c}\frac{\Delta [\mathrm{C}]}{\Delta t} = \frac{1}{d}\frac{\Delta [\mathrm{D}]}{\Delta t}`,
      summary: "一定時間 Δt の間の濃度変化から平均の反応速度を求め、化学反応式の係数比を使って各物質の分解速度・生成速度を換算する式。",
      conditions: "化学反応 aA + bB → cC + dD が一定体積で起こり、式に示した化学量論比で反応するときに成立。中間体や副生成物の蓄積によって反応式からのずれが生じる場合は、各物質の速度を個別に扱う。反応物は時間とともに減少するため Δ[A] < 0 となり、負号を付けて正の分解速度とする。各物質の速度の比は化学反応式の係数比 a : b : c : d に等しい。",
      steps: [
        {
          text: "反応物 A の平均分解速度は濃度減少量 -Δ[A] を経過時間 Δt で割って求める。",
          math: tex`v_{\mathrm{A}} = -\frac{[\mathrm{A}]_2 - [\mathrm{A}]_1}{t_2 - t_1} = -\frac{\Delta [\mathrm{A}]}{\Delta t}`
        },
        {
          text: "生成物 C の平均生成速度は濃度増加量 Δ[C] を経過時間 Δt で割って求める。",
          math: tex`v_{\mathrm{C}} = \frac{\Delta [\mathrm{C}]}{\Delta t}`
        },
        {
          text: "化学反応式の係数比 a : b : c : d より、各物質の速度をそれぞれの係数で割った値はすべて一致する。",
          math: tex`v_{\mathrm{A}} : v_{\mathrm{B}} : v_{\mathrm{C}} : v_{\mathrm{D}} = a : b : c : d`
        }
      ],
      example: {
        question: "反応 2H₂O₂ → 2H₂O + O₂ において、0 s から 20 s の間に [H₂O₂] が 0.80 mol/L から 0.50 mol/L に減少した。この間の H₂O₂ の平均分解速度と O₂ の平均生成速度を求めよ。 反応液の体積は一定とし、O₂ の生成速度は反応液の単位体積あたりの生成量を時間で割って表す。",
        math: tex`\begin{aligned}
v(\mathrm{H_2O_2}) &= -\frac{0.50 - 0.80}{20 - 0} = \frac{0.30}{20} = 1.5\times 10^{-2}\;\mathrm{mol/(L\cdot s)} \\
v(\mathrm{O_2}) &= \frac{1}{2}\,v(\mathrm{H_2O_2}) = 7.5\times 10^{-3}\;\mathrm{mol/(L\cdot s)}
\end{aligned}`,
        answer: "v(H₂O₂) = 1.5×10⁻² mol/(L·s)、v(O₂) = 7.5×10⁻³ mol/(L·s)"
      },
      keywords: "反応速度 平均の反応速度 分解速度 生成速度 係数比 過酸化水素"
    },
    {
      id: "chemistry-rate-law",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "反応速度・化学平衡",
      title: "反応速度式と反応次数",
      formula: tex`v = k\,[\mathrm{A}]^m [\mathrm{B}]^n`,
      summary: "反応速度 v と反応物のモル濃度の関係を、速度定数 k と反応次数 m, n で表す実験式。",
      conditions: "速度定数 k は温度と触媒の有無で決まり、反応物の濃度によらない。反応次数 m, n は一般に化学反応式の係数とは一致せず、実験データ（初速度法など）から決定する（全体の反応次数は m + n）。k の単位は反応次数によって変わる。",
      steps: [
        {
          text: "一方の反応物濃度を固定して他方を何倍かに変えたときの速度比から、各成分の反応次数を求める。",
          math: tex`\frac{v_2}{v_1} = \left(\frac{[\mathrm{A}]_2}{[\mathrm{A}]_1}\right)^m \quad ([\mathrm{B}]\text{ 一定})`
        },
        {
          text: "すべての次数 m, n が決まったら、任意の1組の実験値を速度式に代入して速度定数 k を計算する。",
          math: tex`k = \frac{v}{[\mathrm{A}]^m [\mathrm{B}]^n}`
        },
        {
          text: "多段階反応では最も遅い素反応（律速段階）が全体の反応速度式を支配する。",
          math: tex`[k] = (\mathrm{mol/L})^{1 - (m+n)}\,\mathrm{s^{-1}}`
        }
      ],
      example: {
        question: "反応 A + 2B → C で、初期濃度 ([A], [B]) が (0.10, 0.10) のとき v = 2.0×10⁻³、(0.20, 0.10) で v = 4.0×10⁻³、(0.10, 0.20) で v = 8.0×10⁻³ mol/(L·s) であった。反応速度式と速度定数 k を求めよ。",
        math: tex`\begin{aligned}
[\mathrm{A}]\text{ が }2\text{倍で }v\text{ が }2\text{倍} &\implies m = 1 \\
[\mathrm{B}]\text{ が }2\text{倍で }v\text{ が }4\text{倍} &\implies n = 2 \\
k &= \frac{2.0\times 10^{-3}}{0.10 \times 0.10^2} = 2.0\;\mathrm{L^2/(mol^2\cdot s)}
\end{aligned}`,
        answer: "v = k[A][B]²、k = 2.0 L²/(mol²·s)"
      },
      keywords: "反応速度式 反応速度定数 反応次数 初速度法 律速段階 素反応"
    },
    {
      id: "chemistry-arrhenius-plot",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "反応速度・化学平衡",
      title: "アレニウスの式と活性化エネルギー",
      formula: tex`k = A\,e^{-\frac{E_{\mathrm{a}}}{R T}}, \qquad \ln k = -\frac{E_{\mathrm{a}}}{R}\cdot\frac{1}{T} + \ln A`,
      summary: "反応速度定数 k の温度依存性を表すアレニウスの式と、ln k 対 1/T の直線プロットから活性化エネルギー Eₐ を求める式。",
      conditions: "A は頻度因子、Eₐ は活性化エネルギー [J/mol]、R = 8.31 J/(mol·K)、T は絶対温度 [K]。温度 T が上がると k は指数関数的に増大し、触媒は別の反応経路を与えて Eₐ を下げることで k を大きくする。",
      steps: [
        {
          text: "アレニウスの式の両辺の自然対数をとると、ln k は 1/T の一次関数になる。",
          math: tex`\ln k = -\frac{E_{\mathrm{a}}}{R}\cdot\frac{1}{T} + \ln A`
        },
        {
          text: "横軸 1/T、縦軸 ln k のグラフ（アレニウスプロット）の傾きは -Eₐ / R であり、傾きから活性化エネルギーを算出できる。",
          math: tex`\text{傾き} = -\frac{E_{\mathrm{a}}}{R} \implies E_{\mathrm{a}} = -R \times (\text{傾き})`
        },
        {
          text: "2つの絶対温度 T₁, T₂ における速度定数 k₁, k₂ の比からも Eₐ を求められる。",
          math: tex`\ln\frac{k_2}{k_1} = -\frac{E_{\mathrm{a}}}{R}\left(\frac{1}{T_2} - \frac{1}{T_1}\right)`
        }
      ],
      example: {
        question: "ある反応のアレニウスプロット（縦軸 ln k、横軸 1/T）の傾きが -6.0×10³ K であった。この反応の活性化エネルギー Eₐ を求めよ（R = 8.31 J/(mol·K)）。",
        math: tex`E_{\mathrm{a}} = -R \times (\text{傾き}) = -8.31 \times (-6.0\times 10^3) = 4.986\times 10^4\;\mathrm{J/mol} \approx 50\;\mathrm{kJ/mol}`,
        answer: "50 kJ/mol"
      },
      keywords: "アレニウスの式 アレニウスプロット 活性化エネルギー 速度定数 温度依存性 触媒"
    },
    {
      id: "chemistry-first-order-kinetics",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "反応速度・化学平衡",
      title: "一次反応の濃度変化と半減期",
      formula: tex`[\mathrm{A}] = [\mathrm{A}]_0\,e^{-k t} \iff \ln\frac{[\mathrm{A}]_0}{[\mathrm{A}]} = k t, \qquad t_{1/2} = \frac{\ln 2}{k}`,
      summary: "一次反応における時間 t と残存濃度 [A] の指数関数的減衰と、初濃度によらず一定となる半減期 t_{1/2} の関係式。",
      conditions: "反応速度式が v = -d[A]/dt = k[A] で表される一次反応（例：H₂O₂ や N₂O₅ の分解）で成立。[A]₀ は初濃度、k は一次速度定数 [s⁻¹ または min⁻¹]、ln 2 ≈ 0.693。半減期 t_{1/2} が初濃度に依存しないことが一次反応の重要な特徴である。",
      steps: [
        {
          text: "一次反応の微分方程式 d[A]/dt = -k[A] を変数分離して t = 0 から t まで積分する。",
          math: tex`\int_{[\mathrm{A}]_0}^{[\mathrm{A}]} \frac{d[\mathrm{A}]}{[\mathrm{A}]} = -\int_0^t k\,dt \implies \ln\frac{[\mathrm{A}]}{[\mathrm{A}]_0} = -k t`
        },
        {
          text: "濃度が初濃度の半分 [A] = [A]₀ / 2 になる時刻 t = t_{1/2} を代入すると、初濃度が消えて半減期の式が得られる。",
          math: tex`\ln 2 = k\,t_{1/2} \implies t_{1/2} = \frac{\ln 2}{k} \approx \frac{0.693}{k}`
        },
        {
          text: "経過時間が半減期の m 倍（t = m·t_{1/2}）のとき、残存濃度は初濃度の (1/2)ᵐ 倍になる。",
          math: tex`[\mathrm{A}] = [\mathrm{A}]_0\left(\frac{1}{2}\right)^{t / t_{1/2}}`
        }
      ],
      example: {
        question: "一次反応 2N₂O₅ → 4NO₂ + O₂ のある温度における半減期が 10 分である。初濃度 0.80 mol/L の N₂O₅ が 30 分後に残る濃度と速度定数 k を求めよ（ln 2 = 0.693）。",
        math: tex`\begin{aligned}
[\mathrm{N_2O_5}] &= 0.80 \times \left(\frac{1}{2}\right)^{30/10} = 0.80 \times \frac{1}{8} = 0.10\;\mathrm{mol/L} \\
k &= \frac{\ln 2}{t_{1/2}} = \frac{0.693}{10} = 6.93\times 10^{-2}\;\mathrm{min^{-1}} \approx 1.2\times 10^{-3}\;\mathrm{s^{-1}}
\end{aligned}`,
        answer: "残存濃度 0.10 mol/L、k = 6.9×10⁻² min⁻¹（1.2×10⁻³ s⁻¹）"
      },
      keywords: "一次反応 半減期 指数減衰 反応速度定数 過酸化水素 五酸化二窒素"
    },
    {
      id: "chemistry-equilibrium-constant",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "反応速度・化学平衡",
      title: "質量作用の法則と濃度平衡定数",
      formula: tex`K_c = \frac{[\mathrm{C}]^c [\mathrm{D}]^d}{[\mathrm{A}]^a [\mathrm{B}]^b} \qquad \bigl(a\mathrm{A} + b\mathrm{B} \rightleftharpoons c\mathrm{C} + d\mathrm{D}\bigr)`,
      summary: "可逆反応が化学平衡に達したとき、生成物と反応物の平衡モル濃度を反応式の係数乗した比 K_c が温度一定の条件で一定値をとる法則。",
      conditions: "K_c は温度のみで決まり、初濃度・圧力・触媒の有無によっては変化しない。不均一平衡では純固体や大過剰の溶媒（純液体）の濃度は定数とみなして K_c の式に含めない。反応式を逆向きにすると平衡定数は 1/K_c、全体を n 倍すると K_cⁿ となる。",
      steps: [
        {
          text: "平衡状態では正反応速度 v_正 と逆反応速度 v_逆 が等しくなる（動的平衡）。",
          math: tex`v_{\text{正}} = k_1 [\mathrm{A}]^a [\mathrm{B}]^b = k_2 [\mathrm{C}]^c [\mathrm{D}]^d = v_{\text{逆}}`
        },
        {
          text: "速度定数の比 k₁/k₂ を濃度平衡定数 K_c と定義すると、質量作用の法則が得られる。",
          math: tex`K_c = \frac{k_1}{k_2} = \frac{[\mathrm{C}]^c [\mathrm{D}]^d}{[\mathrm{A}]^a [\mathrm{B}]^b}`
        },
        {
          text: "計算では「初期・変化・平衡」の3行表（物質量または濃度）を作り、体積 V で割って平衡濃度を K_c に代入する。",
          math: tex`[\mathrm{X}]_{\text{平衡}} = \frac{n_{\mathrm{X},\text{平衡}}}{V}`
        }
      ],
      example: {
        question: "体積 1.0 L の容器に H₂ 1.0 mol と I₂ 1.0 mol を入れて一定温度に保ち、H₂ + I₂ ⇌ 2HI が平衡に達したところ HI が 1.6 mol 生成していた。この温度の濃度平衡定数 K_c を求めよ。",
        math: tex`\begin{aligned}
[\mathrm{HI}] &= 1.6\;\mathrm{mol/L},\quad [\mathrm{H_2}] = [\mathrm{I_2}] = 1.0 - \frac{1.6}{2} = 0.20\;\mathrm{mol/L} \\
K_c &= \frac{[\mathrm{HI}]^2}{[\mathrm{H_2}][\mathrm{I_2}]} = \frac{1.6^2}{0.20 \times 0.20} = \frac{2.56}{0.040} = 64
\end{aligned}`,
        answer: "K_c = 64"
      },
      keywords: "化学平衡 質量作用の法則 平衡定数 濃度平衡定数 可逆反応 動的平衡 ヨウ化水素"
    },
    {
      id: "chemistry-reaction-quotient",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "反応速度・化学平衡",
      title: "反応商 Q と反応の進行方向",
      formula: tex`Q = \frac{[\mathrm{C}]^c [\mathrm{D}]^d}{[\mathrm{A}]^a [\mathrm{B}]^b}, \qquad Q < K \Rightarrow \text{正反応},\quad Q = K \Rightarrow \text{平衡},\quad Q > K \Rightarrow \text{逆反応}`,
      summary: "任意の状態の濃度（または分圧）を平衡定数と同じ形の式に代入した反応商 Q と平衡定数 K の大小を比較して、反応が進む向きを判定する方法。",
      conditions: "Q と K は同じ反応式・同じ温度・同じ単位（濃度ベースなら Q_c と K_c、分圧ベースなら Q_p と K_p）で比較する。ルシャトリエの原理による平衡移動の向きも、条件変化直後の Q と K の大小関係で定量的に確かめられる。",
      steps: [
        {
          text: "与えられた時点の濃度を平衡定数と同じ形の式に代入して反応商 Q を計算する。",
          math: tex`Q = \frac{[\mathrm{C}]^c [\mathrm{D}]^d}{[\mathrm{A}]^a [\mathrm{B}]^b}`
        },
        {
          text: "Q < K のときは生成物が平衡より少ないため、Q が K に近づくように正反応（右向き）が進む。",
          math: tex`Q < K \implies \text{生成物が増加し正反応が進行}`
        },
        {
          text: "Q > K のときは生成物が平衡より多いため、Q が小さくなるように逆反応（左向き）が進む。",
          math: tex`Q > K \implies \text{反応物が増加し逆反応が進行}`
        }
      ],
      example: {
        question: "濃度平衡定数 K_c = 50 の温度で、H₂ + I₂ ⇌ 2HI の容器内濃度が [H₂] = 0.20 mol/L、[I₂] = 0.20 mol/L、[HI] = 2.0 mol/L であった。反応はどちら向きに進むか。",
        math: tex`Q = \frac{[\mathrm{HI}]^2}{[\mathrm{H_2}][\mathrm{I_2}]} = \frac{2.0^2}{0.20 \times 0.20} = \frac{4.0}{0.040} = 100 > K_c = 50`,
        answer: "Q > K_c のため逆反応（左向き）に進む"
      },
      keywords: "反応商 Q 平衡定数 進行方向 平衡移動 ルシャトリエの原理 非平衡"
    },
    {
      id: "chemistry-kp-kc",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "反応速度・化学平衡",
      title: "圧平衡定数と濃度平衡定数の関係",
      formula: tex`K_p = \frac{P_{\mathrm{C}}^{\,c}\,P_{\mathrm{D}}^{\,d}}{P_{\mathrm{A}}^{\,a}\,P_{\mathrm{B}}^{\,b}} = K_c\,(R T)^{\Delta n} \qquad \bigl(\Delta n = (c + d) - (a + b)\bigr)`,
      summary: "気体反応の分圧で定義される圧平衡定数 K_p と濃度平衡定数 K_c を、気体分子数の変化 Δn を通じて相互に変換する式。",
      conditions: "すべての関与気体が理想気体として振る舞うとき成立。Δn は（生成物の気体係数和）−（反応物の気体係数和）。濃度に mol/L・圧力に Pa を用いる場合は R = 8.31×10³ Pa·L/(mol·K) を使用する。Δn = 0 の反応では K_p = K_c となり無次元になる。",
      steps: [
        {
          text: "各成分気体の分圧は理想気体の状態方程式よりモル濃度 [X] を使って P_X = [X]RT と表される。",
          math: tex`P_{\mathrm{A}} = [\mathrm{A}]RT,\quad P_{\mathrm{B}} = [\mathrm{B}]RT,\quad P_{\mathrm{C}} = [\mathrm{C}]RT,\quad P_{\mathrm{D}} = [\mathrm{D}]RT`
        },
        {
          text: "これらを K_p の定義式に代入し、RT の累乗をまとめる。",
          math: tex`K_p = \frac{([\mathrm{C}]RT)^c ([\mathrm{D}]RT)^d}{([\mathrm{A}]RT)^a ([\mathrm{B}]RT)^b} = K_c\,(R T)^{(c+d)-(a+b)}`
        },
        {
          text: "解離平衡 N₂O₄ ⇌ 2NO₂（解離度 α、全圧 P）では分圧をモル分率と全圧で表すと K_p = 4α²P / (1 - α²) となる。",
          math: tex`K_p = \frac{\left(\frac{2\alpha}{1+\alpha}P\right)^2}{\frac{1-\alpha}{1+\alpha}P} = \frac{4\alpha^2}{1-\alpha^2}\,P`
        }
      ],
      example: {
        question: "N₂O₄(g) ⇌ 2NO₂(g) において、全圧 P = 1.0×10⁵ Pa で平衡時の解離度が α = 0.60 であった。この温度における圧平衡定数 K_p を求めよ。",
        math: tex`K_p = \frac{4\alpha^2}{1 - \alpha^2}\,P = \frac{4 \times 0.60^2}{1 - 0.60^2} \times 1.0\times 10^5 = \frac{1.44}{0.64} \times 1.0\times 10^5 = 2.25\times 10^5\;\mathrm{Pa}`,
        answer: "K_p = 2.3×10⁵ Pa（2.25×10⁵ Pa）"
      },
      keywords: "圧平衡定数 濃度平衡定数 Kp Kc 解離度 四酸化二窒素 二酸化窒素 気体平衡"
    },

    // ==================== 電離平衡・溶解度積（8件） ====================
    {
      id: "chemistry-water-ion-product",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "電離平衡・溶解度積",
      title: "水のイオン積と pH・pOH",
      formula: tex`K_{\mathrm{w}} = [\mathrm{H^+}][\mathrm{OH^-}] = 1.0\times 10^{-14}\;(\mathrm{mol/L})^2\;(25\,^\circ\mathrm{C}), \qquad \mathrm{pH} + \mathrm{pOH} = 14`,
      summary: "純水および希薄水溶液中で常に成り立つ [H⁺] と [OH⁻] の積の一定性（水のイオン積 K_w）と、pH・pOH の関係式。",
      conditions: "酸性・中性・塩基性のいずれの希薄水溶液でも成立。K_w は温度のみで決まり、水の電離 H₂O ⇌ H⁺ + OH⁻ は吸熱反応（ΔH > 0）のため、温度が高いほど K_w は大きくなり、中性の pH は 7 より小さくなる。",
      steps: [
        {
          text: "水の電離平衡 H₂O ⇌ H⁺ + OH⁻ において、水自身の濃度 [H₂O] はほぼ一定なので平衡定数とまとめて K_w と定義する。",
          math: tex`K_{\mathrm{w}} = K[\mathrm{H_2O}] = [\mathrm{H^+}][\mathrm{OH^-}]`
        },
        {
          text: "両辺の常用対数に負号をつけて pH = -log₁₀[H⁺]、pOH = -log₁₀[OH⁻]、pK_w = -log₁₀K_w とおく。",
          math: tex`-\log_{10} K_{\mathrm{w}} = -\log_{10}[\mathrm{H^+}] - \log_{10}[\mathrm{OH^-}] \implies \mathrm{pH} + \mathrm{pOH} = \mathrm{p}K_{\mathrm{w}} = 14\;(25\,^\circ\mathrm{C})`
        },
        {
          text: "塩基性水溶液ではまず [OH⁻]（または pOH）を求め、K_w または pH = 14 - pOH を使って pH を算出する。",
          math: tex`[\mathrm{H^+}] = \frac{K_{\mathrm{w}}}{[\mathrm{OH^-}]}, \qquad \mathrm{pH} = 14 - \mathrm{pOH}`
        }
      ],
      example: {
        question: "25 ℃ の 5.0×10⁻³ mol/L 水酸化バリウム Ba(OH)₂ 水溶液（完全電離）の [OH⁻]、[H⁺]、pH を求めよ（K_w = 1.0×10⁻¹⁴ (mol/L)²）。",
        math: tex`\begin{aligned}
[\mathrm{OH^-}] &= 2 \times 5.0\times 10^{-3} = 1.0\times 10^{-2}\;\mathrm{mol/L} \\
[\mathrm{H^+}] &= \frac{1.0\times 10^{-14}}{1.0\times 10^{-2}} = 1.0\times 10^{-12}\;\mathrm{mol/L} \\
\mathrm{pH} &= -\log_{10}(1.0\times 10^{-12}) = 12.0
\end{aligned}`,
        answer: "[OH⁻] = 1.0×10⁻² mol/L、[H⁺] = 1.0×10⁻¹² mol/L、pH = 12.0"
      },
      keywords: "水のイオン積 Kw pH pOH 水素イオン濃度 水酸化物イオン濃度 温度依存性"
    },
    {
      id: "chemistry-weak-acid",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "電離平衡・溶解度積",
      title: "弱酸の電離定数と電離度・水素イオン濃度",
      formula: tex`K_{\mathrm{a}} = \frac{[\mathrm{H^+}][\mathrm{A^-}]}{[\mathrm{HA}]} = \frac{c\alpha^2}{1 - \alpha}, \qquad \alpha \ll 1\text{ のとき }\alpha \approx \sqrt{\frac{K_{\mathrm{a}}}{c}},\; [\mathrm{H^+}] = c\alpha \approx \sqrt{c K_{\mathrm{a}}}`,
      summary: "1価弱酸の電離平衡における酸電離定数 Kₐ と、電離度 α が十分小さいときの電離度・水素イオン濃度の近似式。",
      conditions: "1価弱酸 HA ⇌ H⁺ + A⁻（初濃度 c、電離度 α）について成立。目安として α ≦ 0.05（5%以下）であれば 1 - α ≈ 1 と近似できる。α が大きい（極端に薄い）場合は二次方程式 cα² + Kₐα - Kₐ = 0 を直接解く。また希釈するほど α は大きくなる（オストワルトの希釈律）。",
      steps: [
        {
          text: "初濃度 c [mol/L]、電離度 α の平衡濃度は [HA] = c(1 - α)、[H⁺] = [A⁻] = cα である。",
          math: tex`K_{\mathrm{a}} = \frac{(c\alpha)(c\alpha)}{c(1 - \alpha)} = \frac{c\alpha^2}{1 - \alpha}`
        },
        {
          text: "α ≪ 1 より 1 - α ≈ 1 と近似すると Kₐ ≈ cα² となり、電離度 α が求まる。",
          math: tex`\alpha \approx \sqrt{\frac{K_{\mathrm{a}}}{c}}`
        },
        {
          text: "得られた α を [H⁺] = cα に代入すると [H⁺] ≈ √(cKₐ) となり、pH = -log₁₀[H⁺] が求められる（近似の妥当性 α ≪ 1 を必ず確認する）。",
          math: tex`[\mathrm{H^+}] = c\alpha \approx \sqrt{c K_{\mathrm{a}}}`
        }
      ],
      example: {
        question: "25 ℃ で 0.040 mol/L の酢酸水溶液（Kₐ = 1.6×10⁻⁵ mol/L）の電離度 α、[H⁺]、pH を求めよ（log₁₀ 2 = 0.30）。",
        math: tex`\begin{aligned}
\alpha &\approx \sqrt{\frac{K_{\mathrm{a}}}{c}} = \sqrt{\frac{1.6\times 10^{-5}}{4.0\times 10^{-2}}} = \sqrt{4.0\times 10^{-4}} = 2.0\times 10^{-2} \ll 1 \\
[\mathrm{H^+}] &= c\alpha = 4.0\times 10^{-2} \times 2.0\times 10^{-2} = 8.0\times 10^{-4}\;\mathrm{mol/L} \\
\mathrm{pH} &= -\log_{10}(8.0\times 10^{-4}) = 4 - 3\log_{10} 2 = 4 - 0.90 = 3.10
\end{aligned}`,
        answer: "α = 2.0×10⁻²、[H⁺] = 8.0×10⁻⁴ mol/L、pH = 3.1"
      },
      keywords: "弱酸 電離定数 Ka 電離度 酢酸 オストワルトの希釈律 水素イオン濃度 電離平衡"
    },
    {
      id: "chemistry-weak-base-conjugate",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "電離平衡・溶解度積",
      title: "弱塩基の電離定数と共役酸塩基の関係",
      formula: tex`K_{\mathrm{b}} = \frac{[\mathrm{BH^+}][\mathrm{OH^-}]}{[\mathrm{B}]}, \qquad K_{\mathrm{a}}\,K_{\mathrm{b}} = K_{\mathrm{w}} \quad (\mathrm{p}K_{\mathrm{a}} + \mathrm{p}K_{\mathrm{b}} = 14\;\text{at }25\,^\circ\mathrm{C})`,
      summary: "1価弱塩基の塩基電離定数 K_b と、共役酸・共役塩基の電離定数の積が水のイオン積 K_w に等しくなる基本関係。",
      conditions: "弱塩基 B + H₂O ⇌ BH⁺ + OH⁻（例：NH₃ + H₂O ⇌ NH₄⁺ + OH⁻）について成立。α ≪ 1 なら [OH⁻] ≈ √(cK_b)。強い酸の共役塩基ほど弱く、弱い塩基の共役酸ほど強い（KₐK_b = K_w の反比例関係）。",
      steps: [
        {
          text: "弱塩基 B の電離定数 K_b と、その共役酸 BH⁺ の酸電離定数 Kₐ（BH⁺ ⇌ B + H⁺）を書き並べる。",
          math: tex`K_{\mathrm{b}} = \frac{[\mathrm{BH^+}][\mathrm{OH^-}]}{[\mathrm{B}]}, \qquad K_{\mathrm{a}} = \frac{[\mathrm{B}][\mathrm{H^+}]}{[\mathrm{BH^+}]}`
        },
        {
          text: "両式を掛け合わせると [B] と [BH⁺] が約分され、水のイオン積 K_w に一致する。",
          math: tex`K_{\mathrm{a}}\,K_{\mathrm{b}} = [\mathrm{H^+}][\mathrm{OH^-}] = K_{\mathrm{w}}`
        },
        {
          text: "弱塩基水溶液の pH は α ≪ 1 の近似で [OH⁻] ≈ √(cK_b) を求め、K_w から [H⁺] へ換算して求める。",
          math: tex`[\mathrm{OH^-}] \approx \sqrt{c K_{\mathrm{b}}}, \qquad [\mathrm{H^+}] = \frac{K_{\mathrm{w}}}{[\mathrm{OH^-}]}`
        }
      ],
      example: {
        question: "25 ℃ でアンモニアの電離定数が K_b = 2.0×10⁻⁵ mol/L のとき、共役酸 NH₄⁺ の酸電離定数 Kₐ と、0.050 mol/L アンモニア水の pH を求めよ（K_w = 1.0×10⁻¹⁴ (mol/L)²）。",
        math: tex`\begin{aligned}
K_{\mathrm{a}}(\mathrm{NH_4^+}) &= \frac{K_{\mathrm{w}}}{K_{\mathrm{b}}} = \frac{1.0\times 10^{-14}}{2.0\times 10^{-5}} = 5.0\times 10^{-10}\;\mathrm{mol/L} \\
[\mathrm{OH^-}] &\approx \sqrt{c K_{\mathrm{b}}} = \sqrt{5.0\times 10^{-2} \times 2.0\times 10^{-5}} = 1.0\times 10^{-3}\;\mathrm{mol/L}\;(\alpha = 0.020 \ll 1) \\
[\mathrm{H^+}] &= \frac{1.0\times 10^{-14}}{1.0\times 10^{-3}} = 1.0\times 10^{-11}\;\mathrm{mol/L} \implies \mathrm{pH} = 11.0
\end{aligned}`,
        answer: "Kₐ(NH₄⁺) = 5.0×10⁻¹⁰ mol/L、pH = 11.0"
      },
      keywords: "弱塩基 電離定数 Kb 共役酸 共役塩基 アンモニア アンモニウムイオン KaKb=Kw"
    },
    {
      id: "chemistry-buffer-ph",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "電離平衡・溶解度積",
      title: "緩衝液の水素イオン濃度（ヘンダーソン・ハッセルバルヒの式）",
      formula: tex`[\mathrm{H^+}] = K_{\mathrm{a}}\,\frac{[\mathrm{HA}]}{[\mathrm{A^-}]} \approx K_{\mathrm{a}}\,\frac{c_{\text{酸}}}{c_{\text{塩}}}, \qquad \mathrm{pH} = \mathrm{p}K_{\mathrm{a}} + \log_{10}\frac{[\mathrm{A^-}]}{[\mathrm{HA}]}`,
      summary: "弱酸とその塩（または弱塩基とその塩）を混合した緩衝液の水素イオン濃度と pH を、酸と共役塩基の物質量比から直接求める式。",
      conditions: "弱酸 HA とその塩（共役塩基 A⁻）を同程度含む溶液で成立。共通イオン効果により弱酸の電離と塩の加水分解がともに強く抑えられるため、[HA] ≈ c_酸、[A⁻] ≈ c_塩 とみなせ、体積が共通なので物質量比 n_酸 / n_塩 をそのまま代入できる。弱塩基系では [OH⁻] ≈ K_b (c_塩基 / c_塩)。",
      steps: [
        {
          text: "弱酸 HA の電離定数 Kₐ の式を [H⁺] について解き、緩衝液では [HA] ≈ c_酸 = n_酸/V、[A⁻] ≈ c_塩 = n_塩/V を代入する。",
          math: tex`[\mathrm{H^+}] = K_{\mathrm{a}}\,\frac{[\mathrm{HA}]}{[\mathrm{A^-}]} \approx K_{\mathrm{a}}\,\frac{n_{\text{酸}}}{n_{\text{塩}}}`
        },
        {
          text: "両辺の -log₁₀ をとるとヘンダーソン・ハッセルバルヒの式が得られる（n_酸 = n_塩 のとき pH = pKₐ）。",
          math: tex`\mathrm{pH} = \mathrm{p}K_{\mathrm{a}} + \log_{10}\frac{n_{\text{塩}}}{n_{\text{酸}}}`
        },
        {
          text: "少量の強酸（H⁺）を加えると A⁻ + H⁺ → HA、少量の強塩基（OH⁻）を加えると HA + OH⁻ → A⁻ + H₂O が定量的に進むため、反応後の n_酸・n_塩 を更新して代入する。",
          math: tex`\text{強塩基 }x\text{ mol 添加後：}\frac{n_{\text{酸}} - x}{n_{\text{塩}} + x}, \qquad \text{強酸 }x\text{ mol 添加後：}\frac{n_{\text{酸}} + x}{n_{\text{塩}} - x}`
        }
      ],
      example: {
        question: "0.20 mol/L 酢酸 100 mL と 0.20 mol/L 酢酸ナトリウム 100 mL の緩衝液（Kₐ = 2.0×10⁻⁵ mol/L）の pH と、これに固体 NaOH 0.010 mol を加えた後の pH を求めよ（log₁₀ 2 = 0.30、log₁₀ 3 = 0.48）。",
        math: tex`\begin{aligned}
\text{添加前：}&n_{\text{酸}} = 0.020,\; n_{\text{塩}} = 0.020 \implies [\mathrm{H^+}] = 2.0\times 10^{-5} \implies \mathrm{pH} = 5 - 0.30 = 4.70 \\
\text{添加後：}&n_{\text{酸}} = 0.010,\; n_{\text{塩}} = 0.030 \implies [\mathrm{H^+}] = 2.0\times 10^{-5}\times\frac{0.010}{0.030} = \frac{2}{3}\times 10^{-5} \\
&\mathrm{pH} = 5 - (0.30 - 0.48) = 5.18
\end{aligned}`,
        answer: "添加前 pH = 4.70、NaOH 添加後 pH = 5.18"
      },
      keywords: "緩衝液 緩衝作用 ヘンダーソン・ハッセルバルヒ 共通イオン効果 酢酸 酢酸ナトリウム pKa"
    },
    {
      id: "chemistry-salt-hydrolysis",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "電離平衡・溶解度積",
      title: "塩の加水分解定数と pH",
      formula: tex`K_{\mathrm{h}} = \frac{[\mathrm{HA}][\mathrm{OH^-}]}{[\mathrm{A^-}]} = \frac{K_{\mathrm{w}}}{K_{\mathrm{a}}}, \qquad [\mathrm{OH^-}] = c h \approx \sqrt{c K_{\mathrm{h}}} = \sqrt{\frac{c K_{\mathrm{w}}}{K_{\mathrm{a}}}}`,
      summary: "弱酸と強塩基の塩（例：CH₃COONa）が水と反応して塩基性を示す加水分解平衡の定数 K_h と、[OH⁻]・pH を求める式。",
      conditions: "加水分解度 h ≪ 1（1 - h ≈ 1）の希薄水溶液で成立。強酸と弱塩基の塩（例：NH₄Cl、NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺）では K_h = K_w / K_b となり、[H⁺] = ch ≈ √(cK_w / K_b) で酸性を示す。",
      steps: [
        {
          text: "塩 NaA は水中で完全電離し、弱酸の陰イオン A⁻ が水から H⁺ を受け取る加水分解平衡 A⁻ + H₂O ⇌ HA + OH⁻ を生じる。",
          math: tex`K_{\mathrm{h}} = \frac{[\mathrm{HA}][\mathrm{OH^-}]}{[\mathrm{A^-}]}`
        },
        {
          text: "分子・分母に [H⁺] を掛けると、K_w = [H⁺][OH⁻] と 1/Kₐ = [HA]/([H⁺][A⁻]) の積になり K_h = K_w / Kₐ が導かれる。",
          math: tex`K_{\mathrm{h}} = \frac{[\mathrm{HA}]}{[\mathrm{H^+}][\mathrm{A^-}]}\cdot[\mathrm{H^+}][\mathrm{OH^-}] = \frac{K_{\mathrm{w}}}{K_{\mathrm{a}}}`
        },
        {
          text: "初濃度 c、加水分解度 h（≪ 1）とおくと K_h = ch² / (1 - h) ≈ ch² より [OH⁻] = ch ≈ √(cK_h) が得られ、K_w から pH を求める。",
          math: tex`[\mathrm{OH^-}] \approx \sqrt{\frac{c K_{\mathrm{w}}}{K_{\mathrm{a}}}}, \qquad [\mathrm{H^+}] = \frac{K_{\mathrm{w}}}{[\mathrm{OH^-}]}`
        }
      ],
      example: {
        question: "25 ℃ の 0.20 mol/L 酢酸ナトリウム水溶液の加水分解定数 K_h、加水分解度 h、および pH を求めよ（Kₐ = 2.0×10⁻⁵ mol/L、K_w = 1.0×10⁻¹⁴ (mol/L)²）。",
        math: tex`\begin{aligned}
K_{\mathrm{h}} &= \frac{K_{\mathrm{w}}}{K_{\mathrm{a}}} = \frac{1.0\times 10^{-14}}{2.0\times 10^{-5}} = 5.0\times 10^{-10}\;\mathrm{mol/L} \\
[\mathrm{OH^-}] &\approx \sqrt{c K_{\mathrm{h}}} = \sqrt{0.20 \times 5.0\times 10^{-10}} = 1.0\times 10^{-5}\;\mathrm{mol/L} \\
h &= \frac{1.0\times 10^{-5}}{0.20} = 5.0\times 10^{-5} \ll 1, \qquad [\mathrm{H^+}] = 1.0\times 10^{-9}\;\mathrm{mol/L} \implies \mathrm{pH} = 9.0
\end{aligned}`,
        answer: "K_h = 5.0×10⁻¹⁰ mol/L、h = 5.0×10⁻⁵、pH = 9.0"
      },
      keywords: "塩の加水分解 加水分解定数 Kh 加水分解度 酢酸ナトリウム 塩化アンモニウム 塩の液性"
    },
    {
      id: "chemistry-titration-strong-curve",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "電離平衡・溶解度積",
      title: "中和滴定曲線の各点における pH",
      formula: tex`[\mathrm{H^+}]_{\text{過剰酸}} = \frac{c_{\mathrm{a}} V_{\mathrm{a}} - c_{\mathrm{b}} V_{\mathrm{b}}}{V_{\mathrm{a}} + V_{\mathrm{b}}}, \qquad [\mathrm{OH^-}]_{\text{過剰塩基}} = \frac{c_{\mathrm{b}} V_{\mathrm{b}} - c_{\mathrm{a}} V_{\mathrm{a}}}{V_{\mathrm{a}} + V_{\mathrm{b}}}`,
      summary: "1価強酸と1価強塩基の中和滴定で、中和点前後に残る過剰の H⁺ または OH⁻ の濃度から滴定曲線の各点の pH を計算する式。",
      conditions: "1価強酸（濃度 cₐ、体積 Vₐ）に 1価強塩基（濃度 c_b、滴下量 V_b）を加える場合（混合体積は Vₐ + V_b）。中和点（cₐVₐ = c_bV_b）では pH = 7.0 となり、その前後で pH ジャンプが生じる。弱酸＋強塩基滴定では半当量点で pH = pKₐ（緩衝領域）、当量点では加水分解により pH > 7 となる。",
      steps: [
        {
          text: "酸と塩基の物質量 cₐVₐ と c_bV_b を比較し、未反応で残る H⁺ または OH⁻ の物質量を求める。",
          math: tex`\Delta n = |c_{\mathrm{a}} V_{\mathrm{a}} - c_{\mathrm{b}} V_{\mathrm{b}}|`
        },
        {
          text: "混合後の全体積 Vₐ + V_b で割り、過剰の [H⁺] または [OH⁻] を算出して pH を求める（中和点直前・直後では 0.1 mL の差で pH が大きく跳ね上がる）。",
          math: tex`\mathrm{pH} = -\log_{10}[\mathrm{H^+}] \quad \text{または} \quad \mathrm{pH} = 14 + \log_{10}[\mathrm{OH^-}]`
        },
        {
          text: "指示薬は中和点付近の pH ジャンプの変色域に収まるものを選ぶ（強酸＋強塩基はメチルオレンジ・フェノールフタレイン両方可、弱酸＋強塩基はフェノールフタレイン、強酸＋弱塩基はメチルオレンジ）。",
          math: tex`\text{半当量点（弱酸＋強塩基）：}\mathrm{pH} = \mathrm{p}K_{\mathrm{a}}`
        }
      ],
      example: {
        question: "0.10 mol/L 塩酸 10.0 mL に 0.10 mol/L NaOH 水溶液を滴下するとき、(1) 9.9 mL、(2) 10.0 mL、(3) 10.1 mL 滴下後の pH を求めよ（log₁₀ 2 = 0.30）。",
        math: tex`\begin{aligned}
(1)\;&[\mathrm{H^+}] = \frac{0.10\times 10.0 - 0.10\times 9.9}{10.0 + 9.9} = \frac{0.010}{19.9} \approx 5.0\times 10^{-4} \implies \mathrm{pH} = 4 - 0.70 = 3.3 \\
(2)\;&\text{中和点（強酸＋強塩基）} \implies \mathrm{pH} = 7.0 \\
(3)\;&[\mathrm{OH^-}] = \frac{0.10\times 10.1 - 0.10\times 10.0}{10.0 + 10.1} = \frac{0.010}{20.1} \approx 5.0\times 10^{-4} \implies \mathrm{pH} = 14 - 3.3 = 10.7
\end{aligned}`,
        answer: "(1) pH = 3.3、(2) pH = 7.0、(3) pH = 10.7"
      },
      keywords: "中和滴定 滴定曲線 pHジャンプ 指示薬 フェノールフタレイン メチルオレンジ 当量点 半当量点"
    },
    {
      id: "chemistry-ksp-saturation",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "電離平衡・溶解度積",
      title: "溶解度積と沈殿生成の判定",
      formula: tex`K_{\mathrm{sp}} = [\mathrm{M}^{n+}]^p [\mathrm{X}^{m-}]^q, \qquad Q_{\mathrm{sp}} > K_{\mathrm{sp}} \implies \text{沈殿生成}`,
      summary: "難溶性イオン結晶の飽和水溶液で一定値をとる溶解度積 K_{sp} と、混合直後のイオン積 Q_{sp} を比較して沈殿が生じるか判定する式。",
      conditions: "溶解平衡 M_pX_q(s) ⇌ pMⁿ⁺(aq) + qXᵐ⁻(aq) について成立。K_{sp} は温度のみで決まる定数。Q_{sp} > K_{sp} で沈殿生成、Q_{sp} = K_{sp} で飽和、Q_{sp} < K_{sp} で不飽和（沈殿なし）。2溶液を混合したときは体積増加による希釈を必ず反映してから Q_{sp} を計算する。",
      steps: [
        {
          text: "2つの水溶液を混合した直後の全体積 V_全 = V₁ + V₂ を用いて、沈殿しないとした仮定での各イオン濃度を計算する。",
          math: tex`[\mathrm{M}^{n+}]_0 = \frac{c_1 V_1}{V_1 + V_2}, \qquad [\mathrm{X}^{m-}]_0 = \frac{c_2 V_2}{V_1 + V_2}`
        },
        {
          text: "仮定濃度を溶解度積と同じ形の式に代入してイオン積 Q_{sp} を求める。",
          math: tex`Q_{\mathrm{sp}} = [\mathrm{M}^{n+}]_0^{\,p}\,[\mathrm{X}^{m-}]_0^{\,q}`
        },
        {
          text: "Q_{sp} と同温の K_{sp} を比較し、Q_{sp} > K_{sp} なら沈殿が生じ、平衡時には [Mⁿ⁺]^p[Xᵐ⁻]^q = K_{sp} まで濃度が下がる。",
          math: tex`Q_{\mathrm{sp}} > K_{\mathrm{sp}} \implies \text{沈殿が生じる},\qquad Q_{\mathrm{sp}} \le K_{\mathrm{sp}} \implies \text{沈殿しない}`
        }
      ],
      example: {
        question: "2.0×10⁻⁵ mol/L の AgNO₃ 水溶液 50 mL と 2.0×10⁻⁵ mol/L の NaCl 水溶液 50 mL を混合したとき、AgCl の沈殿は生じるか（K_{sp}(AgCl) = 1.8×10⁻¹⁰ (mol/L)²）。",
        math: tex`\begin{aligned}
[\mathrm{Ag^+}]_0 &= 2.0\times 10^{-5}\times\frac{50}{100} = 1.0\times 10^{-5}\;\mathrm{mol/L}, \quad [\mathrm{Cl^-}]_0 = 1.0\times 10^{-5}\;\mathrm{mol/L} \\
Q_{\mathrm{sp}} &= [\mathrm{Ag^+}]_0[\mathrm{Cl^-}]_0 = 1.0\times 10^{-10}\;(\mathrm{mol/L})^2 < K_{\mathrm{sp}} = 1.8\times 10^{-10}\;(\mathrm{mol/L})^2
\end{aligned}`,
        answer: "Q_{sp} < K_{sp} のため、沈殿は生じない"
      },
      keywords: "溶解度積 Ksp 溶解平衡 沈殿生成 イオン積 分別沈殿 塩化銀"
    },
    {
      id: "chemistry-ksp-solubility-common-ion",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "電離平衡・溶解度積",
      title: "溶解度積からのモル溶解度と共通イオン効果",
      formula: tex`s_{\text{純水}} = \sqrt{K_{\mathrm{sp}}}\;(\text{1:1型}), \qquad s_{\text{共通イオン}} \approx \frac{K_{\mathrm{sp}}}{c_{\text{共通}}}\quad (s \ll c_{\text{共通}})`,
      summary: "溶解度積 K_{sp} から難溶性塩の純水中におけるモル溶解度 s を求め、さらに共通イオンを含む溶液中での溶解度の著しい低下を計算する式。",
      conditions: "1:1型塩 MX(s) ⇌ M⁺ + X⁻ で成立（1:2型塩 MX₂ では K_{sp} = s(2s)² = 4s³ より s = (K_{sp}/4)^{1/3}）。共通イオン X⁻ が初濃度 c_共通 で存在すると [X⁻] = c_共通 + s ≈ c_共通 となり、ルシャトリエの原理（共通イオン効果）により溶解度が大きく低下する。",
      steps: [
        {
          text: "純水中で MX が s [mol/L] 溶けて飽和したとき [M⁺] = [X⁻] = s なので、K_{sp} = s² から純水中のモル溶解度が求まる。",
          math: tex`K_{\mathrm{sp}} = s^2 \implies s_{\text{純水}} = \sqrt{K_{\mathrm{sp}}}`
        },
        {
          text: "濃度 c_共通 の共通イオン（例：NaCl 由来の Cl⁻）を含む溶液では、[M⁺] = s、[X⁻] = c_共通 + s を K_{sp} に代入する。",
          math: tex`K_{\mathrm{sp}} = s\,(c_{\text{共通}} + s)`
        },
        {
          text: "s ≪ c_共通 の近似により c_共通 + s ≈ c_共通 とおくと、共通イオン存在下のモル溶解度が直ちに求まる。",
          math: tex`s_{\text{共通イオン}} \approx \frac{K_{\mathrm{sp}}}{c_{\text{共通}}}`
        }
      ],
      example: {
        question: "K_{sp}(AgCl) = 1.8×10⁻¹⁰ (mol/L)² とするとき、(1) 純水中、(2) 0.010 mol/L NaCl 水溶液中における AgCl のモル溶解度 s [mol/L] を求めよ（√1.8 = 1.34）。",
        math: tex`\begin{aligned}
(1)\;&s_1 = \sqrt{1.8\times 10^{-10}} = 1.34\times 10^{-5} \approx 1.3\times 10^{-5}\;\mathrm{mol/L} \\
(2)\;&s_2(0.010 + s_2) = 1.8\times 10^{-10} \implies s_2 \approx \frac{1.8\times 10^{-10}}{1.0\times 10^{-2}} = 1.8\times 10^{-8}\;\mathrm{mol/L}
\end{aligned}`,
        answer: "(1) 1.3×10⁻⁵ mol/L、(2) 1.8×10⁻⁸ mol/L（約740分の1に減少）"
      },
      keywords: "モル溶解度 溶解度積 共通イオン効果 難溶性塩 塩化銀 沈殿平衡"
    },

    // ==================== 非金属元素（6件） ====================
    {
      id: "chemistry-chloride-ion-precipitate",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "非金属元素",
      title: "ハロゲン化物イオンの沈殿と銀塩の反応",
      formula: tex`\mathrm{Ag^+} + \mathrm{X^-} \longrightarrow \mathrm{AgX}\downarrow \quad (\mathrm{X}=\mathrm{Cl}:\text{白},\;\mathrm{Br}:\text{淡黄},\;\mathrm{I}:\text{黄})`,
      summary: "硝酸銀水溶液によるハロゲン化物イオン（Cl⁻, Br⁻, I⁻）の定量沈殿反応と、生成したハロゲン化銀のアンモニア水・チオ硫酸イオンへの溶解性の違い。",
      conditions: "AgF は水に可溶。AgCl（白）・AgBr（淡黄）・AgI（黄）はいずれも水に難溶かつ希硝酸に不溶で、AgCl は過剰の NH₃ 水に [Ag(NH₃)₂]⁺ として溶けるが AgI は溶けない（AgBr は濃 NH₃ 水にわずかに溶け、いずれも Na₂S₂O₃ 水溶液には [Ag(S₂O₃)₂]³⁻ として溶ける）。AgCl, AgBr は光分解する（感光性）。",
      steps: [
        {
          text: "ハロゲン化物イオンを含む溶液に希硝酸で酸性にしたのち AgNO₃ 水溶液を加えると、1 : 1 の物質量比で AgX が沈殿する（希硝酸は Ag₂CO₃ などの妨害沈殿を防ぐ）。",
          math: tex`\mathrm{Ag^+} + \mathrm{Cl^-} \longrightarrow \mathrm{AgCl}\downarrow\;(\text{白})`
        },
        {
          text: "AgCl 沈殿に過剰のアンモニア水を加えると、直線形のジアンミン銀(Ⅰ)イオンを形成して再溶解する。",
          math: tex`\mathrm{AgCl} + 2\mathrm{NH_3} \longrightarrow [\mathrm{Ag(NH_3)_2}]^+ + \mathrm{Cl^-}`
        },
        {
          text: "写真の定着などに使われるチオ硫酸ナトリウム水溶液では、AgBr や AgI も錯イオンをつくって溶解する。",
          math: tex`\mathrm{AgBr} + 2\mathrm{S_2O_3^{2-}} \longrightarrow [\mathrm{Ag(S_2O_3)_2}]^{3-} + \mathrm{Br^-}`
        }
      ],
      example: {
        question: "濃度不明の NaCl 水溶液 20.0 mL に十分量の AgNO₃ 水溶液を加えたところ、白色沈殿が乾燥質量で 0.287 g 生じた。もとの NaCl 水溶液のモル濃度を求めよ（AgCl = 143.5）。",
        math: tex`\begin{aligned}
n(\mathrm{Cl^-}) &= n(\mathrm{AgCl}) = \frac{0.287}{143.5} = 2.00\times 10^{-3}\;\mathrm{mol} \\
c &= \frac{2.00\times 10^{-3}}{0.0200} = 0.100\;\mathrm{mol/L}
\end{aligned}`,
        answer: "0.100 mol/L"
      },
      keywords: "ハロゲン ハロゲン化銀 塩化銀 臭化銀 ヨウ化銀 ジアンミン銀 チオ硫酸イオン 沈殿"
    },
    {
      id: "chemistry-carbon-allotrope-coordination",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "非金属元素",
      title: "炭素の同素体の配位数と共有結合数",
      formula: tex`N_{\text{結合}}(\text{ダイヤ}) = \frac{4}{2}\,N_{\mathrm{C}} = 2 N_{\mathrm{C}}, \qquad N_{\sigma}(\text{黒鉛}) = \frac{3}{2}\,N_{\mathrm{C}}\;\;(\text{自由移動電子 }1\text{個/原子})`,
      summary: "ダイヤモンドと黒鉛の配位数（4配位・3配位）から、炭素原子数に対する共有結合の本数と電気伝導性・昇華エンタルピーの関係を定量化する式。",
      conditions: "ダイヤモンドは各炭素原子が正四面体方向に4本の単結合（結合角 109.5°）をつくる立体網目状の共有結合の結晶（電気不導体・極めて硬い）。黒鉛は平面正六角形の層内で各炭素が3本の共有結合（120°）をつくり、残る1個の価電子が層内を自由に動くため電気伝導性があり、層間は弱い分子間力ではがれやすい。",
      steps: [
        {
          text: "共有結合1本は2個の炭素原子で共有されるため、炭素原子1個あたり4本の結合手をもつダイヤモンドでは C–C 結合の総数は炭素原子数の 4/2 = 2 倍になる。",
          math: tex`n_{\mathrm{C-C}}(\text{ダイヤ}) = \frac{4}{2}\,n_{\mathrm{C}} = 2\,n_{\mathrm{C}}`
        },
        {
          text: "ダイヤモンド 1 mol を気体炭素原子 1 mol に昇華させるには C–C 結合を 2 mol 切断する必要があるため、昇華エンタルピーは結合エネルギーの約2倍になる。",
          math: tex`\Delta_{\text{昇華}} H(\text{ダイヤ}) \approx 2\,E_{\mathrm{C-C}}`
        },
        {
          text: "黒鉛は1原子あたり3配位で σ 結合が (3/2)N_C 本あり、残る1個の価電子が層全体で非局在化（π電子）して電気を導く。",
          math: tex`\text{黒鉛の配位数 }Z = 3,\qquad \text{ダイヤモンドの配位数 }Z = 4`
        }
      ],
      example: {
        question: "ダイヤモンド 1.2 g（C = 12）に含まれる C–C 共有結合の本数と、すべて切断して気体炭素原子にするのに必要なエネルギーを求めよ（Nₐ = 6.0×10²³ /mol、E(C–C) = 348 kJ/mol）。",
        math: tex`\begin{aligned}
n_{\mathrm{C}} &= \frac{1.2}{12} = 0.10\;\mathrm{mol} \implies n_{\mathrm{C-C}} = 2 \times 0.10 = 0.20\;\mathrm{mol} \\
N_{\mathrm{C-C}} &= 0.20 \times 6.0\times 10^{23} = 1.2\times 10^{23}\;\text{本} \\
\Delta H &= 0.20 \times 348 = 69.6 \approx 70\;\mathrm{kJ}
\end{aligned}`,
        answer: "結合数 1.2×10²³ 本、必要なエネルギー 70 kJ（69.6 kJ）"
      },
      keywords: "炭素 同素体 ダイヤモンド 黒鉛 フラーレン 配位数 共有結合の結晶 昇華エンタルピー"
    },
    {
      id: "chemistry-carbon-dioxide-limewater",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "非金属元素",
      title: "二酸化炭素と石灰水の二段階反応",
      formula: tex`\mathrm{Ca(OH)_2} + \mathrm{CO_2} \longrightarrow \mathrm{CaCO_3}\downarrow + \mathrm{H_2O}, \qquad \mathrm{CaCO_3} + \mathrm{H_2O} + \mathrm{CO_2} \rightleftharpoons \mathrm{Ca(HCO_3)_2}`,
      summary: "石灰水に二酸化炭素を通じたときの白色沈殿生成と、さらに過剰の二酸化炭素を通じたときの再溶解を定量的に扱う二段階反応式。",
      conditions: "第1段階で難溶性の CaCO₃（白濁）が生じ、Ca(OH)₂ と等物質量の CO₂ を通じたときに沈殿量が最大となる。さらに CO₂ を通じると水溶性の炭酸水素カルシウム Ca(HCO₃)₂ に変わって沈殿が減少し、Ca(OH)₂ の2倍物質量で完全に透明になる。加熱すると逆反応で CaCO₃ が再析出する。",
      steps: [
        {
          text: "0 ≦ n(CO₂) ≦ n₀（n₀ は初めの Ca(OH)₂ の物質量）の範囲では、通じた CO₂ と同物質量の CaCO₃ が生成する。",
          math: tex`n(\mathrm{CaCO_3}) = n(\mathrm{CO_2}) \qquad \bigl(0 \le n(\mathrm{CO_2}) \le n_0\bigr)`
        },
        {
          text: "n₀ < n(CO₂) ≦ 2n₀ の範囲では、超過分 n(CO₂) - n₀ が第2段階の反応で CaCO₃ を溶かすため、残存沈殿量が直線的に減少する。",
          math: tex`n(\mathrm{CaCO_3}) = n_0 - \bigl(n(\mathrm{CO_2}) - n_0\bigr) = 2 n_0 - n(\mathrm{CO_2}) \qquad \bigl(n_0 < n(\mathrm{CO_2}) \le 2n_0\bigr)`
        },
        {
          text: "n(CO₂) ≧ 2n₀ ではすべての CaCO₃ が Ca(HCO₃)₂ として溶解し、沈殿は 0 になる（鍾乳石・石灰洞の生成原理）。",
          math: tex`\mathrm{Ca(OH)_2} + 2\mathrm{CO_2} \longrightarrow \mathrm{Ca(HCO_3)_2}`
        }
      ],
      example: {
        question: "0.10 mol/L の石灰水 100 mL に二酸化炭素を標準状態で (1) 112 mL、(2) 224 mL、(3) 336 mL 通じたとき、生成する CaCO₃（式量 100）の質量をそれぞれ求めよ。",
        math: tex`\begin{aligned}
n_0 &= n(\mathrm{Ca(OH)_2}) = 0.10 \times 0.100 = 0.010\;\mathrm{mol} \\
(1)\;&n(\mathrm{CO_2}) = 0.0050\;\mathrm{mol} \implies w = 0.0050 \times 100 = 0.50\;\mathrm{g} \\
(2)\;&n(\mathrm{CO_2}) = 0.010\;\mathrm{mol} \implies w = 0.010 \times 100 = 1.0\;\mathrm{g} \\
(3)\;&n(\mathrm{CO_2}) = 0.015\;\mathrm{mol} \implies n(\mathrm{CaCO_3}) = 2(0.010) - 0.015 = 0.0050 \implies w = 0.50\;\mathrm{g}
\end{aligned}`,
        answer: "(1) 0.50 g、(2) 1.0 g、(3) 0.50 g"
      },
      keywords: "二酸化炭素 石灰水 炭酸カルシウム 炭酸水素カルシウム 白濁 再溶解 鍾乳洞"
    },
    {
      id: "chemistry-nitrogen-content-fertilizer",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "非金属元素",
      title: "窒素肥料の窒素含有率とアンモニア・硝酸の工業製法",
      formula: tex`w_{\mathrm{N}}(\%) = \frac{14.0\,n_{\mathrm{N}}}{M}\times 100, \qquad \mathrm{N_2} + 3\mathrm{H_2} \rightleftharpoons 2\mathrm{NH_3}\;(\Delta H < 0)`,
      summary: "尿素・硫安など窒素肥料の窒素質量百分率の計算と、ハーバー・ボッシュ法およびオストワルト法の量的関係。",
      conditions: "n_N は化学式中の窒素原子数、M は式量（分子量）。ハーバー・ボッシュ法は Fe₃O₄ 系触媒・高温高圧で行う発熱反応（ΔH = -92 kJ）。オストワルト法は Pt 触媒下で 4NH₃ + 5O₂ → 4NO + 6H₂O、2NO + O₂ → 2NO₂、3NO₂ + H₂O → 2HNO₃ + NO を経て、生成 NO を循環させると全反応 NH₃ + 2O₂ → HNO₃ + H₂O となる。",
      steps: [
        {
          text: "肥料の化学式から1式量（または1分子量）M 中の窒素原子の質量 14.0 n_N を求め、百分率に換算する。",
          math: tex`w_{\mathrm{N}}(\%) = \frac{14.0\,n_{\mathrm{N}}}{M}\times 100`
        },
        {
          text: "ハーバー・ボッシュ法では N₂ 1 mol と H₂ 3 mol から NH₃ 2 mol が生成する（分子数減少・発熱反応のため低温高圧ほど平衡収率が高いが、反応速度確保のため約400〜500 ℃・高圧・触媒下で運転する）。",
          math: tex`\mathrm{N_2} + 3\mathrm{H_2} \rightleftharpoons 2\mathrm{NH_3} \qquad \Delta H = -92\;\mathrm{kJ}`
        },
        {
          text: "オストワルト法で NO を完全に回収・循環させると窒素原子が保存され、NH₃ 1 mol から HNO₃ 1 mol が得られる。",
          math: tex`\mathrm{NH_3} + 2\mathrm{O_2} \longrightarrow \mathrm{HNO_3} + \mathrm{H_2O}`
        }
      ],
      example: {
        question: "尿素 CO(NH₂)₂（M = 60）と硫酸アンモニウム (NH₄)₂SO₄（M = 132）の窒素含有率（質量%）を求め、どちらが高いか比較せよ（N = 14）。",
        math: tex`\begin{aligned}
w_{\mathrm{N}}(\text{尿素}) &= \frac{2 \times 14}{60}\times 100 = 46.7\% \\
w_{\mathrm{N}}(\text{硫安}) &= \frac{2 \times 14}{132}\times 100 = 21.2\%
\end{aligned}`,
        answer: "尿素 46.7%、硫酸アンモニウム 21.2%（尿素の方が高い）"
      },
      keywords: "窒素肥料 窒素含有率 尿素 硫酸アンモニウム ハーバー・ボッシュ法 オストワルト法 アンモニア 硝酸"
    },
    {
      id: "chemistry-oxygen-combustion-observation",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "非金属元素",
      title: "酸素・オゾンの反応と酸化物の性質",
      formula: tex`3\mathrm{O_2} \rightleftharpoons 2\mathrm{O_3}\;(\Delta H > 0), \qquad \mathrm{O_3} + 2\mathrm{KI} + \mathrm{H_2O} \longrightarrow \mathrm{O_2} + \mathrm{I_2} + 2\mathrm{KOH}`,
      summary: "酸素からのオゾン生成に伴う体積減少と、オゾンによるヨウ化カリウム酸化の量的関係、および非金属・金属酸化物の酸塩基性。",
      conditions: "無声放電や紫外線で 3O₂ → 2O₃ が起こると、O₃ が 2x 生成するごとに全体の気体物質量（同温同圧での体積）が x 減少する。オゾンは強い酸化剤であり、KI 水溶液から等物質量の I₂ を遊離する（ヨウ化カリウムデンプン紙を青紫色にする）。また非金属酸化物（CO₂, SO₂, P₄O₁₀）は酸性酸化物、金属酸化物（Na₂O, CaO, MgO）は塩基性酸化物となる。",
      steps: [
        {
          text: "無声放電で O₂ の一部が O₃ に変わると、3 mol → 2 mol となるため体積減少量 ΔV の2倍が生成した O₃ の体積になる。",
          math: tex`3\mathrm{O_2} \longrightarrow 2\mathrm{O_3} \implies V(\mathrm{O_3}) = 2\,\Delta V = 2(V_{\text{前}} - V_{\text{後}})`
        },
        {
          text: "オゾンは湿った KI と 1 : 1 の物質量比で I₂ を遊離するため、生成した I₂ をチオ硫酸ナトリウムで滴定してオゾン量を定量できる。",
          math: tex`\mathrm{O_3} + 2\mathrm{I^-} + \mathrm{H_2O} \longrightarrow \mathrm{O_2} + \mathrm{I_2} + 2\mathrm{OH^-}`
        },
        {
          text: "酸素中での燃焼生成物は、非金属では水と反応してオキソ酸（酸性）、金属では水酸化物（塩基性）を生じる。",
          math: tex`\mathrm{P_4O_{10}} + 6\mathrm{H_2O} \longrightarrow 4\mathrm{H_3PO_4}, \qquad \mathrm{CaO} + \mathrm{H_2O} \longrightarrow \mathrm{Ca(OH)_2}`
        }
      ],
      example: {
        question: "標準状態で酸素 O₂ 200 mL 中で無声放電を行ったところ、同温同圧での全体積が 188.8 mL になった。生成したオゾン O₃ の体積と、この気体を過剰の KI 水溶液に通じたときに遊離する I₂ の物質量を求めよ。",
        math: tex`\begin{aligned}
\Delta V &= 200 - 188.8 = 11.2\;\mathrm{mL} \\
V(\mathrm{O_3}) &= 2 \times 11.2 = 22.4\;\mathrm{mL} \\
n(\mathrm{I_2}) &= n(\mathrm{O_3}) = \frac{22.4\times 10^{-3}}{22.4} = 1.00\times 10^{-3}\;\mathrm{mol}
\end{aligned}`,
        answer: "O₃ 22.4 mL、遊離する I₂ は 1.00×10⁻³ mol"
      },
      keywords: "酸素 オゾン 無声放電 ヨウ化カリウムデンプン紙 酸性酸化物 塩基性酸化物 燃焼"
    },
    {
      id: "chemistry-sulfur-oxide-sulfate",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "非金属元素",
      title: "硫黄酸化物と接触法（硫酸の製造）",
      formula: tex`\mathrm{S} \xrightarrow{+\mathrm{O_2}} \mathrm{SO_2} \xrightarrow{+\frac{1}{2}\mathrm{O_2},\;\mathrm{V_2O_5}} \mathrm{SO_3} \xrightarrow{+\mathrm{H_2O}} \mathrm{H_2SO_4}`,
      summary: "硫黄または黄鉄鉱から SO₂・SO₃ を経て濃硫酸を工業生産する接触法の反応経路と、硫黄原子保存による量的計算。",
      conditions: "接触法では五酸化二バナジウム V₂O₅ を触媒として 2SO₂ + O₂ ⇌ 2SO₃（発熱反応）を進め、SO₃ を直接水ではなく濃硫酸に吸収させて発煙硫酸としたのち希硫酸で希釈する。SO₂（酸化数 +4）は通常は還元剤だが、H₂S（-2）に対しては酸化剤となり SO₂ + 2H₂S → 3S↓ + 2H₂O を起こす。",
      steps: [
        {
          text: "原料の硫黄（または黄鉄鉱 4FeS₂ + 11O₂ → 2Fe₂O₃ + 8SO₂）を燃焼して SO₂ を得る。",
          math: tex`\mathrm{S} + \mathrm{O_2} \longrightarrow \mathrm{SO_2}`
        },
        {
          text: "V₂O₅ 触媒下で SO₂ を酸化して SO₃ とし、最終的に水と反応して H₂SO₄ になる。",
          math: tex`2\mathrm{SO_2} + \mathrm{O_2} \rightleftharpoons 2\mathrm{SO_3}, \qquad \mathrm{SO_3} + \mathrm{H_2O} \longrightarrow \mathrm{H_2SO_4}`
        },
        {
          text: "すべての硫黄原子が硫酸へ転化するとき（収率 r）、硫黄原子の保存より n(H₂SO₄) = r·n(S) が成り立つ。",
          math: tex`w_{\text{濃硫酸}} = \frac{98\,r\,n(\mathrm{S})}{(\text{質量\%}/100)}`
        }
      ],
      example: {
        question: "接触法により純度 100% の硫黄 S（原子量 32）64 kg から 98% 濃硫酸（H₂SO₄ = 98）を収率 100% で製造するとき、得られる濃硫酸の質量を求めよ。",
        math: tex`\begin{aligned}
n(\mathrm{H_2SO_4}) &= n(\mathrm{S}) = \frac{64\times 10^3}{32} = 2.0\times 10^3\;\mathrm{mol} \\
w(\mathrm{H_2SO_4}) &= 2.0\times 10^3 \times 98 = 1.96\times 10^5\;\mathrm{g} = 196\;\mathrm{kg} \\
w_{\text{濃硫酸}} &= \frac{196}{0.98} = 200\;\mathrm{kg}
\end{aligned}`,
        answer: "200 kg（2.0×10² kg）"
      },
      keywords: "接触法 濃硫酸 二酸化硫黄 三酸化硫黄 五酸化二バナジウム 発煙硫酸 黄鉄鉱 硫化水素"
    },

    // ==================== 典型金属元素（2件） ====================
    {
      id: "chemistry-sulfate-carbonate-distinction",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "典型金属元素",
      title: "2族金属の硫酸塩・炭酸塩の沈殿と酸による区別",
      formula: tex`\mathrm{M^{2+}} + \mathrm{SO_4^{2-}} \longrightarrow \mathrm{MSO_4}\downarrow\;(\mathrm{Ca,Sr,Ba}), \qquad \mathrm{MCO_3} + 2\mathrm{H^+} \longrightarrow \mathrm{M^{2+}} + \mathrm{H_2O} + \mathrm{CO_2}\uparrow`,
      summary: "アルカリ土類金属イオンが作る白色沈殿のうち、強酸に不溶な硫酸塩と弱酸の遊離で溶ける炭酸塩を区別・定量する反応式。",
      conditions: "Ca²⁺, Sr²⁺, Ba²⁺ は SO₄²⁻・CO₃²⁻ のいずれとも白色沈殿をつくる（MgSO₄ は水溶性）。BaSO₄ などの硫酸塩は強酸（希塩酸・希硝酸）に溶けないが、BaCO₃, CaCO₃ などの炭酸塩は希酸と反応して CO₂ を発生しながら溶ける。また1族の工業製法であるアンモニアソーダ法の全反応は 2NaCl + CaCO₃ → Na₂CO₃ + CaCl₂。",
      steps: [
        {
          text: "硫酸塩 MSO₄ は強酸 H₂SO₄ の塩であるため、希塩酸や希硝酸を加えても反応せず沈殿のまま残る。",
          math: tex`\mathrm{BaSO_4} + \mathrm{H^+} \longrightarrow \text{反応しない（不溶）}`
        },
        {
          text: "炭酸塩 MCO₃ は弱酸 H₂CO₃ の塩であるため、強酸を加えると弱酸の遊離が起こり、等物質量の CO₂ 気体を発生して完全に溶ける。",
          math: tex`\mathrm{BaCO_3} + 2\mathrm{HCl} \longrightarrow \mathrm{BaCl_2} + \mathrm{H_2O} + \mathrm{CO_2}\uparrow`
        },
        {
          text: "発生した CO₂ の物質量から混合物中の炭酸塩量を求め、全質量との差から硫酸塩量を定量できる。",
          math: tex`n(\mathrm{MCO_3}) = n(\mathrm{CO_2}), \qquad w(\mathrm{MSO_4}) = w_{\text{全}} - w(\mathrm{MCO_3})`
        }
      ],
      example: {
        question: "BaSO₄（式量 233）と BaCO₃（式量 197）の混合白色沈殿 4.30 g に過剰の希塩酸を加えたところ、標準状態で 224 mL の気体が発生し一部が不溶で残った。それぞれの質量を求めよ。",
        math: tex`\begin{aligned}
n(\mathrm{BaCO_3}) &= n(\mathrm{CO_2}) = \frac{0.224}{22.4} = 0.0100\;\mathrm{mol} \\
w(\mathrm{BaCO_3}) &= 0.0100 \times 197 = 1.97\;\mathrm{g} \\
w(\mathrm{BaSO_4}) &= 4.30 - 1.97 = 2.33\;\mathrm{g}
\end{aligned}`,
        answer: "BaCO₃ 1.97 g、BaSO₄ 2.33 g"
      },
      keywords: "アルカリ土類金属 2族元素 硫酸バリウム 炭酸バリウム 白色沈殿 弱酸の遊離 炎色反応 アンモニアソーダ法"
    },
    {
      id: "chemistry-amphoteric-hydroxide",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "典型金属元素",
      title: "両性金属・両性水酸化物の酸および強塩基との反応",
      formula: tex`\mathrm{Al(OH)_3} + 3\mathrm{H^+} \longrightarrow \mathrm{Al^{3+}} + 3\mathrm{H_2O}, \qquad \mathrm{Al(OH)_3} + \mathrm{OH^-} \longrightarrow [\mathrm{Al(OH)_4}]^-`,
      summary: "Al・Zn・Sn・Pb の両性元素とその水酸化物・酸化物が、酸だけでなく過剰の強塩基とも反応して錯イオンとなり溶解する反応式。",
      conditions: "両性金属単体（Al, Zn 等）は酸にも強塩基にも水素 H₂ を発生して溶ける。Al(OH)₃ は過剰の NaOH 水溶液には [Al(OH)₄]⁻ として溶けるが過剰の NH₃ 水には溶けない一方、Zn(OH)₂ は過剰の NaOH（[Zn(OH)₄]²⁻）にも過剰の NH₃ 水（[Zn(NH₃)₄]²⁺）にも溶ける点が分離の鍵となる。",
      steps: [
        {
          text: "Al(OH)₃ は酸とは塩基として中和反応し、強塩基とは酸としてヒドロキシド錯イオン（テトラヒドロキシドアルミン酸イオン）を生成して溶ける。",
          math: tex`\mathrm{Al(OH)_3} + 3\mathrm{H^+} \longrightarrow \mathrm{Al^{3+}} + 3\mathrm{H_2O}, \qquad \mathrm{Al(OH)_3} + \mathrm{OH^-} \longrightarrow [\mathrm{Al(OH)_4}]^-`
        },
        {
          text: "単体金属 Al・Zn が強塩基水溶液に溶けるときは酸化還元反応を伴い、水素ガスが発生する（酸化数変化 Al: 0→+3、Zn: 0→+2）。",
          math: tex`2\mathrm{Al} + 2\mathrm{OH^-} + 6\mathrm{H_2O} \longrightarrow 2[\mathrm{Al(OH)_4}]^- + 3\mathrm{H_2}\uparrow`
        },
        {
          text: "亜鉛単体および水酸化亜鉛(Ⅱ)も同様に2価のテトラヒドロキシド亜鉛(Ⅱ)酸イオンをつくる。",
          math: tex`\mathrm{Zn} + 2\mathrm{OH^-} + 2\mathrm{H_2O} \longrightarrow [\mathrm{Zn(OH)_4}]^{2-} + \mathrm{H_2}\uparrow, \qquad \mathrm{Zn(OH)_2} + 2\mathrm{OH^-} \longrightarrow [\mathrm{Zn(OH)_4}]^{2-}`
        }
      ],
      example: {
        question: "アルミニウム Al（原子量 27）2.7 g を過剰の NaOH 水溶液に完全に溶かしたとき、発生する水素 H₂ の標準状態での体積を求めよ。",
        math: tex`\begin{aligned}
n(\mathrm{Al}) &= \frac{2.7}{27} = 0.10\;\mathrm{mol} \\
n(\mathrm{H_2}) &= \frac{3}{2}\,n(\mathrm{Al}) = 0.15\;\mathrm{mol} \\
V(\mathrm{H_2}) &= 0.15 \times 22.4 = 3.36 \approx 3.4\;\mathrm{L}
\end{aligned}`,
        answer: "3.4 L（3.36 L）"
      },
      keywords: "両性金属 両性水酸化物 両性酸化物 アルミニウム 亜鉛 テトラヒドロキシドアルミン酸イオン 錯イオン"
    },

    // ==================== 遷移金属・錯イオン・イオン分離（2件） ====================
    {
      id: "chemistry-iron-hydroxide-valence",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "遷移金属・錯イオン・イオン分離",
      title: "鉄(Ⅱ)・鉄(Ⅲ)イオンの水酸化物と検出反応",
      formula: tex`\mathrm{Fe^{2+}} + 2\mathrm{OH^-} \longrightarrow \mathrm{Fe(OH)_2}\downarrow\;(\text{緑白}), \qquad \mathrm{Fe^{3+}} + 3\mathrm{OH^-} \longrightarrow \mathrm{Fe(OH)_3}\downarrow\;(\text{赤褐})`,
      summary: "複数の酸化数（+2, +3）をとる鉄イオンの水酸化物沈殿の色・酸化反応および検出試薬による判別法。",
      conditions: "Fe²⁺（淡緑色）から生じる Fe(OH)₂（緑白色）は空気中で速やかに酸化され赤褐色の Fe(OH)₃ になる（4Fe(OH)₂ + O₂ + 2H₂O → 4Fe(OH)₃）。検出反応：Fe²⁺ は K₃[Fe(CN)₆] で濃青色沈殿、Fe³⁺ は K₄[Fe(CN)₆] で濃青色沈殿・KSCN 水溶液で血赤色溶液を生じる。",
      steps: [
        {
          text: "Fe²⁺ 水溶液に塩基を加えると緑白色の Fe(OH)₂ が沈殿し、空気中の酸素と水によって容易に Fe(OH)₃ へ酸化される。",
          math: tex`4\mathrm{Fe(OH)_2} + \mathrm{O_2} + 2\mathrm{H_2O} \longrightarrow 4\mathrm{Fe(OH)_3}`
        },
        {
          text: "Fe²⁺ は酸性条件下で KMnO₄ などの酸化剤により定量的に Fe³⁺ へ酸化される（酸化還元滴定で Fe²⁺ を定量できる）。",
          math: tex`5\mathrm{Fe^{2+}} + \mathrm{MnO_4^-} + 8\mathrm{H^+} \longrightarrow 5\mathrm{Fe^{3+}} + \mathrm{Mn^{2+}} + 4\mathrm{H_2O}`
        },
        {
          text: "Fe³⁺ はチオシアン酸カリウム KSCN 水溶液を加えると錯イオンを形成して血赤色を呈するため、微量の Fe³⁺ を高感度に検出できる。",
          math: tex`\mathrm{Fe^{3+}} + \mathrm{SCN^-} \rightleftharpoons [\mathrm{Fe(SCN)}]^{2+}\;(\text{血赤色})`
        }
      ],
      example: {
        question: "0.10 mol/L の FeSO₄ 水溶液 20 mL に過剰の NaOH 水溶液を加えて Fe(OH)₂ を沈殿させ、空気中で完全に酸化して Fe(OH)₃（式量 107）とした。得られる Fe(OH)₃ の質量と消費された O₂ の物質量を求めよ。",
        math: tex`\begin{aligned}
n(\mathrm{Fe(OH)_3}) &= n(\mathrm{Fe^{2+}}) = 0.10 \times 0.020 = 2.0\times 10^{-3}\;\mathrm{mol} \\
w(\mathrm{Fe(OH)_3}) &= 2.0\times 10^{-3} \times 107 = 0.214 \approx 0.21\;\mathrm{g} \\
n(\mathrm{O_2}) &= \frac{1}{4}\,n(\mathrm{Fe(OH)_3}) = 5.0\times 10^{-4}\;\mathrm{mol}
\end{aligned}`,
        answer: "Fe(OH)₃ 0.21 g、O₂ 5.0×10⁻⁴ mol"
      },
      keywords: "鉄イオン 遷移金属 水酸化鉄 酸化数 濃青色沈殿 血赤色 チオシアン酸カリウム ヘキサシアニド鉄酸カリウム"
    },
    {
      id: "chemistry-copper-complex",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "遷移金属・錯イオン・イオン分離",
      title: "銅(Ⅱ)イオンの沈殿と錯イオン形成",
      formula: tex`\mathrm{Cu^{2+}} + 2\mathrm{OH^-} \longrightarrow \mathrm{Cu(OH)_2}\downarrow\;(\text{青白}) \xrightarrow{+4\mathrm{NH_3}} [\mathrm{Cu(NH_3)_4}]^{2+}\;(\text{深青}) + 2\mathrm{OH^-}`,
      summary: "銅(Ⅱ)イオンが少量のアンモニア水で青白色沈殿をつくり、さらに過剰のアンモニア水で深青色の錯イオンとして再溶解する反応式。",
      conditions: "Cu²⁺ 水溶液は [Cu(H₂O)₄]²⁺ として青色を呈する。少量の NH₃ 水や NaOH 水溶液で青白色の Cu(OH)₂ が沈殿する。過剰の NH₃ 水では配位数4・正方形構造のテトラアンミン銅(Ⅱ)イオン [Cu(NH₃)₄]²⁺ を生じて深青色溶液となるが、過剰の NaOH には溶けず、加熱すると脱水して黒色の CuO となる。",
      steps: [
        {
          text: "少量のアンモニア水または NaOH 水溶液を加えると、Cu²⁺ と 2 個の OH⁻ が結びついて青白色沈殿 Cu(OH)₂ を生じる。",
          math: tex`\mathrm{Cu^{2+}} + 2\mathrm{OH^-} \longrightarrow \mathrm{Cu(OH)_2}\downarrow`
        },
        {
          text: "さらに過剰のアンモニア水を加えると、NH₃ 分子4個が Cu²⁺ に配位結合し、深青色の正方形錯イオンとなって再溶解する。",
          math: tex`\mathrm{Cu(OH)_2} + 4\mathrm{NH_3} \longrightarrow [\mathrm{Cu(NH_3)_4}]^{2+} + 2\mathrm{OH^-}`
        },
        {
          text: "Cu(OH)₂ の懸濁液を加熱すると脱水反応が起こり、黒色の酸化銅(Ⅱ) CuO に変化する。",
          math: tex`\mathrm{Cu(OH)_2} \xrightarrow{\text{加熱}} \mathrm{CuO}\downarrow\;(\text{黒}) + \mathrm{H_2O}`
        }
      ],
      example: {
        question: "0.10 mol/L 硫酸銅(Ⅱ)水溶液 50 mL にアンモニア水を十分に加えてすべて [Cu(NH₃)₄]²⁺ とした。錯イオン中に配位している NH₃ の物質量と、それに相当する 1.0 mol/L アンモニア水の最小体積を求めよ。",
        math: tex`\begin{aligned}
n(\mathrm{Cu^{2+}}) &= 0.10 \times 0.050 = 5.0\times 10^{-3}\;\mathrm{mol} \\
n(\mathrm{NH_3}) &= 4\,n(\mathrm{Cu^{2+}}) = 2.0\times 10^{-2}\;\mathrm{mol} \\
V &= \frac{2.0\times 10^{-2}}{1.0} = 0.020\;\mathrm{L} = 20\;\mathrm{mL}
\end{aligned}`,
        answer: "NH₃ 2.0×10⁻² mol（1.0 mol/L アンモニア水 20 mL 相当）"
      },
      keywords: "銅イオン 錯イオン テトラアンミン銅 水酸化銅 深青色 正方形 配位数 イオン分離"
    },

    // ==================== 脂肪族炭化水素・酸素化合物（9件） ====================
    {
      id: "chemistry-degree-of-unsaturation",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "脂肪族炭化水素・酸素化合物",
      title: "不飽和度（水素不足指数）",
      formula: tex`\mathrm{DU} = \frac{2c + 2 + n - h - x}{2} \qquad \bigl(\mathrm{C}_c\mathrm{H}_h\mathrm{O}_o\mathrm{N}_n\mathrm{X}_x\bigr)`,
      summary: "分子式から同じ炭素数の飽和鎖式化合物に比べて水素原子が何対（H₂ 何個分）不足しているかを求め、二重結合・三重結合・環の総数を推定する式。",
      conditions: "C_c H_h O_o N_n X_x（X はハロゲン F, Cl, Br, I）に適用。酸素原子数 o（および硫黄）は不飽和度に影響しない。DU =（環の数）+（二重結合の数）+ 2×（三重結合の数）。ベンゼン環1個は DU = 4（環1＋二重結合3相当）。",
      steps: [
        {
          text: "炭素数 c の飽和鎖式炭化水素の水素数は 2c + 2 であり、ハロゲン X は H と同じ1価なので h + x として数え、窒素 N（3価）1個あたり飽和水素数が1増える。",
          math: tex`h_{\text{飽和}} = 2c + 2 + n`
        },
        {
          text: "飽和水素数と実際の1価原子数 (h + x) の差を 2 で割ると不飽和度 DU が得られる。",
          math: tex`\mathrm{DU} = \frac{(2c + 2 + n) - (h + x)}{2}`
        },
        {
          text: "DU = 0 なら飽和鎖式、DU = 1 なら二重結合1個（C=C または C=O）または環1個、DU ≧ 4 ならベンゼン環（DU = 4）の存在をまず検討する。",
          math: tex`\mathrm{DU} = (\text{環}) + (\text{二重結合}) + 2\times(\text{三重結合})`
        }
      ],
      example: {
        question: "分子式 C₈H₈O₂ の芳香族化合物の不飽和度 DU を求め、ベンゼン環を1個もつとき側鎖に存在する二重結合または環の数を答えよ。",
        math: tex`\mathrm{DU} = \frac{2\times 8 + 2 - 8}{2} = \frac{10}{2} = 5, \qquad 5 - 4(\text{ベンゼン環}) = 1`,
        answer: "DU = 5、側鎖の二重結合（例：C=O や C=C）または環の数は 1 個"
      },
      keywords: "不飽和度 水素不足指数 構造決定 分子式 二重結合 三重結合 環 ベンゼン環"
    },
    {
      id: "chemistry-stereoisomer-upper-bound",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "脂肪族炭化水素・酸素化合物",
      title: "立体異性体の最大個数",
      formula: tex`N_{\max} = 2^{k + m}`,
      summary: "不斉炭素原子の個数 k とシス–トランス（幾何）異性を示す二重結合の個数 m から、立体異性体数の上限を求める式。",
      conditions: "k は4つの異なる原子団が結合した不斉炭素原子（C*）の数、m は二重結合の両端炭素にそれぞれ異なる2種の原子団が結合している二重結合の数。分子内に対称面をもつメソ体（例：酒石酸）が存在する場合は重複が生じるため N < 2^{k+m} となる。",
      steps: [
        {
          text: "不斉炭素原子1個ごとに立体配置（右手型・左手型）が2通りあるため、k 個の不斉炭素原子から最大 2ᵏ 個の光学異性体が生じる。",
          math: tex`N_{\text{光学}} \le 2^k`
        },
        {
          text: "シス–トランス異性が可能な二重結合1個ごとに cis / trans の2通りがあるため、m 個の二重結合から 2ᵐ 通りが生じる。",
          math: tex`N_{\text{幾何}} = 2^m`
        },
        {
          text: "両者が独立に存在し対称性による重複（メソ体）がないとき、立体異性体の総数は積 2^{k+m} となる。",
          math: tex`N_{\max} = 2^k \times 2^m = 2^{k+m}`
        }
      ],
      example: {
        question: "(1) 2-クロロ-3-ヒドロキシブタン CH₃–CH(Cl)–CH(OH)–CH₃ と、(2) 3-ペンテン-2-オール CH₃–CH=CH–CH(OH)–CH₃ の立体異性体の数をそれぞれ求めよ。",
        math: tex`\begin{aligned}
(1)\;&k = 2,\; m = 0\;(\text{対称面なし}) \implies N = 2^2 = 4\;\text{種類} \\
(2)\;&k = 1,\; m = 1 \implies N = 2^{1+1} = 4\;\text{種類}
\end{aligned}`,
        answer: "(1) 4 種類、(2) 4 種類"
      },
      keywords: "立体異性体 光学異性体 鏡像異性体 不斉炭素原子 シス・トランス異性体 幾何異性体 メソ体"
    },
    {
      id: "chemistry-combustion-elemental-analysis",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "脂肪族炭化水素・酸素化合物",
      title: "元素分析（燃焼法）による組成式・分子式の決定",
      formula: tex`w_{\mathrm{C}} = w_{\mathrm{CO_2}}\times\frac{12}{44}, \qquad w_{\mathrm{H}} = w_{\mathrm{H_2O}}\times\frac{2}{18}, \qquad w_{\mathrm{O}} = w_{\text{試料}} - (w_{\mathrm{C}} + w_{\mathrm{H}})`,
      summary: "有機化合物を完全燃焼して得た CO₂ と H₂O の質量から各構成元素の質量と物質量比（組成式）を求め、分子量から分子式を決定する式。",
      conditions: "C, H, O のみからなる試料に適用。吸収管は必ず「塩化カルシウム管（H₂O 吸収）→ ソーダ石灰管（CO₂ 吸収）」の順に接続する（逆順だとソーダ石灰が H₂O も吸収してしまい測定できない）。C = 12, H = 1, O = 16 より CO₂ = 44、H₂O = 18。",
      steps: [
        {
          text: "ソーダ石灰管の増加質量 w_{CO₂} から炭素質量 w_C を、塩化カルシウム管の増加質量 w_{H₂O} から水素質量 w_H を求める。",
          math: tex`w_{\mathrm{C}} = w_{\mathrm{CO_2}}\times\frac{12}{44}, \qquad w_{\mathrm{H}} = w_{\mathrm{H_2O}}\times\frac{2}{18}`
        },
        {
          text: "試料質量から w_C + w_H を引いて酸素質量 w_O を求め、各質量を原子量で割って最も簡単な整数比（組成式）を求める。",
          math: tex`n_{\mathrm{C}} : n_{\mathrm{H}} : n_{\mathrm{O}} = \frac{w_{\mathrm{C}}}{12} : \frac{w_{\mathrm{H}}}{1} : \frac{w_{\mathrm{O}}}{16}`
        },
        {
          text: "与えられた分子量 M を組成式量 M_組成 で割った整数倍を組成式の各添字に掛けて分子式を得る。",
          math: tex`k = \frac{M}{M_{\text{組成}}}`
        }
      ],
      example: {
        question: "C, H, O からなる有機化合物 30 mg を完全燃焼させたところ、CO₂ 44 mg と H₂O 18 mg が得られた。組成式と、分子量 60 のときの分子式を求めよ（C = 12, H = 1, O = 16）。",
        math: tex`\begin{aligned}
w_{\mathrm{C}} &= 44\times\frac{12}{44} = 12\;\mathrm{mg},\quad w_{\mathrm{H}} = 18\times\frac{2}{18} = 2.0\;\mathrm{mg},\quad w_{\mathrm{O}} = 30 - 14 = 16\;\mathrm{mg} \\
n_{\mathrm{C}} : n_{\mathrm{H}} : n_{\mathrm{O}} &= \frac{12}{12} : \frac{2.0}{1} : \frac{16}{16} = 1 : 2 : 1 \implies \text{組成式 }\mathrm{CH_2O}\;(\text{式量 }30) \\
k &= \frac{60}{30} = 2 \implies \text{分子式 }\mathrm{C_2H_4O_2}
\end{aligned}`,
        answer: "組成式 CH₂O、分子式 C₂H₄O₂"
      },
      keywords: "元素分析 燃焼法 組成式 分子式 塩化カルシウム管 ソーダ石灰管 構造決定"
    },
    {
      id: "chemistry-alkanes",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "脂肪族炭化水素・酸素化合物",
      title: "炭化水素の一般式と完全燃焼の化学反応式",
      formula: tex`\mathrm{C}_n\mathrm{H}_m + \left(n + \frac{m}{4}\right)\mathrm{O_2} \longrightarrow n\mathrm{CO_2} + \frac{m}{2}\mathrm{H_2O}`,
      summary: "任意の炭化水素 C_n H_m の完全燃焼における酸素消費量と CO₂・H₂O 生成量を一般化した化学反応式。",
      conditions: "鎖式飽和炭化水素（アルカン）は C_n H_{2n+2}（O₂ 係数は (3n+1)/2）、アルケンおよびシクロアルカンは C_n H_{2n}（O₂ 係数は 3n/2）、アルキンは C_n H_{2n-2}（O₂ 係数は (3n-1)/2）。不完全燃焼では CO やすす（C）が生じる。",
      steps: [
        {
          text: "炭素原子保存から CO₂ の係数を n、水素原子保存から H₂O の係数を m/2 と決める。",
          math: tex`\mathrm{C}_n\mathrm{H}_m + x\,\mathrm{O_2} \longrightarrow n\mathrm{CO_2} + \frac{m}{2}\mathrm{H_2O}`
        },
        {
          text: "右辺の酸素原子数の合計 2n + m/2 を 2 で割って、左辺の O₂ の係数 x = n + m/4 を得る。",
          math: tex`2x = 2n + \frac{m}{2} \implies x = n + \frac{m}{4}`
        },
        {
          text: "アルカン C_n H_{2n+2} に適用すると、生成した CO₂ と H₂O の物質量の差が常にアルカンの物質量に等しくなる（(n+1) - n = 1）。",
          math: tex`\mathrm{C}_n\mathrm{H}_{2n+2} + \frac{3n+1}{2}\,\mathrm{O_2} \longrightarrow n\mathrm{CO_2} + (n+1)\mathrm{H_2O}`
        }
      ],
      example: {
        question: "プロパン C₃H₈ 1.0 mol を完全燃焼させるのに必要な O₂ の物質量と、生成する CO₂・H₂O の物質量を求めよ。",
        math: tex`\mathrm{C_3H_8} + \left(3 + \frac{8}{4}\right)\mathrm{O_2} \longrightarrow 3\mathrm{CO_2} + \frac{8}{2}\mathrm{H_2O} \iff \mathrm{C_3H_8} + 5\mathrm{O_2} \longrightarrow 3\mathrm{CO_2} + 4\mathrm{H_2O}`,
        answer: "O₂ 5.0 mol、CO₂ 3.0 mol、H₂O 4.0 mol"
      },
      keywords: "アルカン アルケン アルキン シクロアルカン 炭化水素 完全燃焼 一般式"
    },
    {
      id: "chemistry-hydrocarbon-hydrogen-addition",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "脂肪族炭化水素・酸素化合物",
      title: "不飽和炭化水素への水素付加と不飽和結合数",
      formula: tex`\mathrm{C}_n\mathrm{H}_{2n+2-2r-2d-4t} + (d + 2t)\,\mathrm{H_2} \longrightarrow \mathrm{C}_n\mathrm{H}_{2n+2-2r}`,
      summary: "不飽和炭化水素へ触媒下で水素を完全付加したときの消費 H₂ 物質量から、分子内の C=C・C≡C の数と環の数 r を区別する式。",
      conditions: "n は炭素数、r は環の数、d は C=C 二重結合数、t は C≡C 三重結合数。通常の接触水素化（Ni, Pt 触媒）では C=C 1個に H₂ 1 mol、C≡C 1個に H₂ 2 mol が付加するが、環構造は切断されない（不飽和度 DU = r + d + 2t との差が環の数 r になる）。",
      steps: [
        {
          text: "分子式から不飽和度 DU = r + d + 2t を求める。",
          math: tex`\mathrm{DU} = \frac{2n + 2 - h}{2} = r + d + 2t`
        },
        {
          text: "試料 1 mol に完全付加した H₂ の物質量（または臭素 Br₂ の付加物質量）が多重結合の総水素当量 d + 2t に等しい。",
          math: tex`d + 2t = \frac{n(\mathrm{H_2})}{n_{\text{炭化水素}}}`
        },
        {
          text: "DU から付加した H₂ の当量 (d + 2t) を差し引くと、分子内の環の数 r が一意に定まる。",
          math: tex`r = \mathrm{DU} - (d + 2t)`
        }
      ],
      example: {
        question: "分子式 C₅H₈ の炭化水素 0.10 mol に白金触媒下で水素を完全に付加させたところ、H₂ が 0.10 mol 消費された。この炭化水素に含まれる環の数 r と二重結合の数 d を求めよ。",
        math: tex`\begin{aligned}
\mathrm{DU} &= \frac{2\times 5 + 2 - 8}{2} = 2 = r + d + 2t \\
d + 2t &= \frac{0.10}{0.10} = 1 \implies t = 0,\; d = 1 \\
r &= 2 - 1 = 1
\end{aligned}`,
        answer: "環の数 r = 1、二重結合の数 d = 1（シクロペンテンなど）"
      },
      keywords: "水素付加 接触還元 不飽和炭化水素 二重結合 三重結合 環の数 シクロアルケン 臭素付加"
    },
    {
      id: "chemistry-alcohol-oxidation-accounting",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "脂肪族炭化水素・酸素化合物",
      title: "アルコールの級数と段階的酸化の量的関係",
      formula: tex`\text{第1級：}\mathrm{RCH_2OH} \xrightarrow{[\mathrm{O}]} \mathrm{RCHO} \xrightarrow{[\mathrm{O}]} \mathrm{RCOOH}, \qquad \text{第2級：}\mathrm{R_1CH(OH)R_2} \xrightarrow{[\mathrm{O}]} \mathrm{R_1COR_2}`,
      summary: "アルコールの級数による酸化生成物の違いと、酸化剤との反応で授受される電子数・分子量変化を整理する関係式。",
      conditions: "第1級アルコールはアルデヒド（-2H、電子2個放出）を経てカルボン酸（+O、合計電子4個放出）へ酸化され、第2級アルコールはケトン（-2H、電子2個放出）で止まる。第3級アルコールは通常の条件では酸化されない。還元性のあるアルデヒドは銀鏡反応・フェーリング反応に陽性。",
      steps: [
        {
          text: "アルコール → アルデヒド（またはケトン）の1段階酸化では水素原子2個が脱離し、1 mol あたり電子 2 mol を放出する（分子量 -2）。",
          math: tex`\mathrm{RCH_2OH} \longrightarrow \mathrm{RCHO} + 2\mathrm{H^+} + 2\mathrm{e^-}`
        },
        {
          text: "第1級アルコール → カルボン酸の2段階酸化では水 1 mol を取り込んで合計電子 4 mol を放出する（分子量 +14）。",
          math: tex`\mathrm{RCH_2OH} + \mathrm{H_2O} \longrightarrow \mathrm{RCOOH} + 4\mathrm{H^+} + 4\mathrm{e^-}`
        },
        {
          text: "硫酸酸性二クロム酸カリウム（Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O、橙赤→緑）などとの量的関係は電子収支で求める。",
          math: tex`3\mathrm{RCH_2OH} + 2\mathrm{Cr_2O_7^{2-}} + 16\mathrm{H^+} \longrightarrow 3\mathrm{RCOOH} + 4\mathrm{Cr^{3+}} + 11\mathrm{H_2O}`
        }
      ],
      example: {
        question: "エタノール C₂H₅OH 0.30 mol を硫酸酸性 K₂Cr₂O₇ 水溶液で完全に酢酸 CH₃COOH まで酸化するのに必要な K₂Cr₂O₇ の物質量を求めよ。",
        math: tex`\begin{aligned}
n_{\mathrm{e^-}}(\text{放出}) &= 4 \times 0.30 = 1.20\;\mathrm{mol} \\
n(\mathrm{K_2Cr_2O_7}) &= \frac{1.20}{6} = 0.20\;\mathrm{mol}
\end{aligned}`,
        answer: "0.20 mol"
      },
      keywords: "アルコール 級数 第1級アルコール 第2級アルコール 第3級アルコール 酸化 アルデヒド ケトン カルボン酸 二クロム酸カリウム"
    },
    {
      id: "chemistry-esterification-equilibrium",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "脂肪族炭化水素・酸素化合物",
      title: "エステル化平衡と平衡定数",
      formula: tex`\mathrm{RCOOH} + \mathrm{R'OH} \rightleftharpoons \mathrm{RCOOR'} + \mathrm{H_2O}, \qquad K = \frac{n_{\text{エステル}}\,n_{\text{水}}}{n_{\text{酸}}\,n_{\text{アルコール}}}`,
      summary: "カルボン酸とアルコールからエステルと水が生じる可逆反応の化学平衡を、物質量だけで表した平衡定数 K で解く式。",
      conditions: "酸触媒（濃硫酸など）は平衡到達を速めるが平衡定数 K の値は変えない。左辺・右辺ともに分子数が2で等しいため、溶液体積 V が約分されて物質量のまま K を計算できる（酢酸＋エタノールでは K ≈ 4.0）。強塩基によるけん化は不可逆的に進む。",
      steps: [
        {
          text: "濃度平衡定数 K_c に各モル濃度 [X] = n_X / V を代入すると、分子・分母の V² が相殺されて物質量のみの式になる。",
          math: tex`K = \frac{(n_{\text{エステル}}/V)(n_{\text{水}}/V)}{(n_{\text{酸}}/V)(n_{\text{アルコール}}/V)} = \frac{n_{\text{エステル}}\,n_{\text{水}}}{n_{\text{酸}}\,n_{\text{アルコール}}}`
        },
        {
          text: "反応したカルボン酸（＝生成したエステル）を x [mol] とおき、初期量から平衡時の4成分の物質量を表す。",
          math: tex`K = \frac{(n_{\text{E}0} + x)(n_{\text{W}0} + x)}{(n_{\text{A}0} - x)(n_{\text{B}0} - x)}`
        },
        {
          text: "エステルの収率を上げるには、一方の反応物を過剰に加えるか、生成する水（またはエステル）を系外へ除去して平衡を右へ移動させる。",
          math: tex`\text{収率} = \frac{x}{\min(n_{\text{A}0},\,n_{\text{B}0})} \times 100\%`
        }
      ],
      example: {
        question: "酢酸 1.0 mol とエタノール 1.0 mol に少量の濃硫酸を加えて加熱し、平衡に達したときの酢酸エチルの生成量を求めよ（平衡定数 K = 4.0）。",
        math: tex`\begin{aligned}
\frac{x^2}{(1.0 - x)^2} &= 4.0 \implies \frac{x}{1.0 - x} = 2.0 \quad (0 < x < 1.0) \\
x &= 2.0(1.0 - x) \implies 3x = 2.0 \implies x = \frac{2}{3} \approx 0.67\;\mathrm{mol}
\end{aligned}`,
        answer: "0.67 mol（2/3 mol）"
      },
      keywords: "エステル化 化学平衡 加水分解 酢酸エチル 平衡定数 けん化 カルボン酸 アルコール"
    },
    {
      id: "chemistry-saponification-value",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "脂肪族炭化水素・酸素化合物",
      title: "けん化価と油脂の平均分子量",
      formula: tex`\text{けん化価} = \frac{3 \times 56.1 \times 10^3}{M_{\text{油脂}}}\;[\mathrm{mg/g}]`,
      summary: "油脂 1 g の完全けん化に必要な水酸化カリウム KOH の質量 [mg]（けん化価）から、油脂の平均分子量 M を求める式。",
      conditions: "油脂（グリセリンと高級脂肪酸3分子のトリエステル）1 mol のけん化には KOH（式量 56.1）が 3 mol 必要。けん化価と油脂の分子量は反比例するため、構成脂肪酸の炭素鎖が短い油脂ほどけん化価は大きくなる。",
      steps: [
        {
          text: "油脂 1.0 g の物質量は 1 / M_油脂 [mol] であり、エステル結合を3個もつため完全けん化に必要な KOH は 3 / M_油脂 [mol] となる。",
          math: tex`n(\mathrm{KOH}) = \frac{3}{M_{\text{油脂}}}\;[\mathrm{mol}]`
        },
        {
          text: "KOH の式量 56.1 g/mol を掛けてグラム質量とし、さらに 10³ 倍してミリグラム [mg] に換算するとけん化価が得られる。",
          math: tex`\text{けん化価} = \frac{3 \times 56.1 \times 10^3}{M_{\text{油脂}}} = \frac{1.683\times 10^5}{M_{\text{油脂}}}`
        },
        {
          text: "逆にけん化価の実測値から油脂の平均分子量 M_油脂、さらには構成脂肪酸の平均分子量を逆算できる。",
          math: tex`M_{\text{油脂}} = \frac{3 \times 56.1 \times 10^3}{\text{けん化価}}, \qquad M_{\text{油脂}} = 3\overline{M}_{\text{脂肪酸}} + 92 - 54`
        }
      ],
      example: {
        question: "ある油脂のけん化価が 190 であった（油脂 1.0 g の完全けん化に KOH 190 mg を要した）。この油脂の平均分子量 M を求めよ（KOH = 56.1）。",
        math: tex`M_{\text{油脂}} = \frac{3 \times 56.1 \times 10^3}{190} = \frac{168300}{190} \approx 886`,
        answer: "886（8.9×10²）"
      },
      keywords: "けん化価 油脂 トリグリセリド 水酸化カリウム KOH けん化 セッケン 平均分子量 高級脂肪酸"
    },
    {
      id: "chemistry-iodine-value",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "脂肪族炭化水素・酸素化合物",
      title: "ヨウ素価と油脂中の C=C 二重結合数",
      formula: tex`\text{ヨウ素価} = \frac{100}{M_{\text{油脂}}} \times n_{\mathrm{C=C}} \times 254\;[\mathrm{g/100\,g}]`,
      summary: "油脂 100 g に付加するヨウ素 I₂ の質量 [g]（ヨウ素価）から、油脂1分子中に含まれる C=C 二重結合の平均個数を求める式。",
      conditions: "C=C 二重結合1個に対して I₂（分子量 254）1分子が付加する。飽和脂肪酸のみからなる油脂（トリステアリン等）のヨウ素価は 0。ヨウ素価が大きいほど不飽和度が高く融点が低い（乾性油 > 130、半乾性油 100〜130、不乾性油 < 100）。",
      steps: [
        {
          text: "油脂 100 g の物質量は 100 / M_油脂 [mol] であり、1分子に C=C 二重結合が n_{C=C} 個あれば付加する I₂ は (100/M_油脂)·n_{C=C} [mol] となる。",
          math: tex`n(\mathrm{I_2}) = \frac{100}{M_{\text{油脂}}}\,n_{\mathrm{C=C}}`
        },
        {
          text: "これに I₂ の分子量 254 g/mol を掛けるとヨウ素価の定義式が得られる。",
          math: tex`\text{ヨウ素価} = \frac{100}{M_{\text{油脂}}}\,n_{\mathrm{C=C}} \times 254`
        },
        {
          text: "けん化価から求めた M_油脂 とヨウ素価を組み合わせれば、未知油脂1分子中の C=C 二重結合数を決定できる。",
          math: tex`n_{\mathrm{C=C}} = \frac{\text{ヨウ素価} \times M_{\text{油脂}}}{100 \times 254}`
        }
      ],
      example: {
        question: "分子量 884 の油脂（トリオレイン）のヨウ素価が 86.2 であった。この油脂1分子中に含まれる C=C 二重結合の数 n_{C=C} を求めよ（I₂ = 254）。",
        math: tex`n_{\mathrm{C=C}} = \frac{86.2 \times 884}{100 \times 254} = \frac{76200.8}{25400} \approx 3.00`,
        answer: "3 個"
      },
      keywords: "ヨウ素価 油脂 不飽和脂肪酸 二重結合 乾性油 半乾性油 不乾性油 トリオレイン"
    },

    // ==================== 芳香族化合物（1件） ====================
    {
      id: "chemistry-benzene-position-isomers",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "芳香族化合物",
      title: "ベンゼン置換体の位置異性体の数（o・m・p 位）",
      formula: tex`\mathrm{C_6H_4X_2}\text{・}\mathrm{C_6H_4XY}: 3\text{種}\;(\text{o, m, p}), \quad \mathrm{C_6H_3X_3}: 3\text{種}, \quad \mathrm{C_6H_3X_2Y}: 6\text{種}, \quad \mathrm{C_6H_3XYZ}: 10\text{種}`,
      summary: "正六角形平面構造をもつベンゼン環の対称性から、二置換体および三置換体の位置異性体の個数を系統的に数える公式。",
      conditions: "ベンゼン環の6個の炭素原子と6本の C–C 結合はすべて等価（単結合と二重結合の中間、結合角 120°）。回転および裏返しで重なる構造は同一異性体とみなす。二置換体の3異性体は、さらに1個置換して生じる三置換体の個数（o: 2種、m: 3種、p: 1種）の違いから構造を決定できる（ケルナー法）。",
      steps: [
        {
          text: "二置換体では1つ目の置換基を1位に固定すると、2つ目の位置は 2位（=6位：オルト o-）、3位（=5位：メタ m-）、4位（パラ p-）の3種類になる。",
          math: tex`o\text{-}(1,2),\quad m\text{-}(1,3),\quad p\text{-}(1,4) \implies 3\text{種類}`
        },
        {
          text: "C₆H₃X₂Y は、o-, m-, p-C₆H₄X₂ の各異性体の空いた炭素に Y を1個導入したときの非等価な位置を数え上げて合計する。",
          math: tex`o\text{-}:\,2\text{種}\;(1,2,3;\,1,2,4),\quad m\text{-}:\,3\text{種}\;(1,2,3;\,1,2,4;\,1,3,5),\quad p\text{-}:\,1\text{種}\;(1,2,4) \implies 2 + 3 + 1 = 6\text{種}`
        },
        {
          text: "C₆H₃X₃ は (1,2,3), (1,2,4), (1,3,5) の3種、3つの置換基がすべて異なる C₆H₃XYZ は X–Y が o 位で4種、m 位で4種、p 位で2種の計10種となる。",
          math: tex`4 + 4 + 2 = 10\text{種}`
        }
      ],
      example: {
        question: "キシレン C₆H₄(CH₃)₂ の o-, m-, p- 3異性体それぞれについて、ベンゼン環の水素1個を Cl で置換した一塩素置換体 C₆H₃Cl(CH₃)₂ は何種類ずつ生じるか。また合計何種類か。",
        math: tex`o\text{-キシレン}: 2\text{種},\quad m\text{-キシレン}: 3\text{種},\quad p\text{-キシレン}: 1\text{種}, \qquad \text{合計 } 2 + 3 + 1 = 6\text{種}`,
        answer: "o-体から 2 種類、m-体から 3 種類、p-体から 1 種類（合計 6 種類）"
      },
      keywords: "ベンゼン 位置異性体 オルト メタ パラ キシレン 二置換体 三置換体 芳香族炭化水素"
    },

    // ==================== 高分子・糖・タンパク質・繊維（7件） ====================
    {
      id: "chemistry-addition-polymer-degree",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "高分子・糖・タンパク質・繊維",
      title: "付加重合の重合度と平均分子量",
      formula: tex`M_{\text{高分子}} = n\,M_{\text{単量体}} \iff n = \frac{M_{\text{高分子}}}{M_{\text{単量体}}}`,
      summary: "二重結合が開いて低分子の脱離なしに結合する付加重合において、平均分子量と平均重合度 n を単量体の分子量で結ぶ式。",
      conditions: "ポリエチレン、ポリプロピレン、ポリ塩化ビニル、ポリスチレン、ポリアクリロニトリル、ポリ酢酸ビニルなどの付加重合体に適用。低分子が脱離しないため繰り返し単位の式量＝単量体の分子量 M_単量体 となる（末端基の質量は n が大きいため無視する）。",
      steps: [
        {
          text: "単量体（モノマー）の分子式から分子量 M_単量体 を求める（例：エチレン C₂H₄ = 28、塩化ビニル C₂H₃Cl = 62.5、スチレン C₈H₈ = 104）。",
          math: tex`n\,\mathrm{CH_2=CHX} \longrightarrow \mathrm{[-CH_2-CHX-]}_n`
        },
        {
          text: "付加重合では質量が減らないため、重合度 n の高分子1分子の分子量は単量体分子量の n 倍になる。",
          math: tex`M_{\text{高分子}} = n\,M_{\text{単量体}}`
        },
        {
          text: "浸透圧などで測定した平均分子量を M_単量体 で割ると平均重合度 n が得られる。",
          math: tex`n = \frac{M_{\text{高分子}}}{M_{\text{単量体}}}`
        }
      ],
      example: {
        question: "平均分子量が 8.4×10⁴ のポリエチレン（単量体エチレン C₂H₄、M = 28）の平均重合度 n を求めよ。",
        math: tex`n = \frac{8.4\times 10^4}{28} = 3.0\times 10^3`,
        answer: "n = 3.0×10³"
      },
      keywords: "付加重合 重合度 平均分子量 ポリエチレン 単量体 モノマー 高分子化合物"
    },
    {
      id: "chemistry-polysaccharide-hydrolysis-mass",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "高分子・糖・タンパク質・繊維",
      title: "多糖の組成式と加水分解による質量増加",
      formula: tex`\mathrm{(C_6H_{10}O_5)}_n + n\mathrm{H_2O} \longrightarrow n\mathrm{C_6H_{12}O_6}, \qquad w_{\text{グルコース}} = w_{\text{多糖}}\times\frac{180}{162} = \frac{10}{9}\,w_{\text{多糖}}`,
      summary: "デンプンやセルロースなどの多糖を加水分解して単糖（グルコース）にすると、水の付加分だけ質量が 10/9 倍に増加する関係式。",
      conditions: "デンプン（α-グルコースの縮合重合体）およびセルロース（β-グルコースの縮合重合体）に適用。繰り返し単位 C₆H₁₀O₅ の式量は 180 - 18 = 162、グルコース C₆H₁₂O₆ の分子量は 180。重合度 n が大きいため末端の水1分子は無視する。",
      steps: [
        {
          text: "グルコース（M = 180）がグリコシド結合をつくって縮合重合する際、1単位あたり水1分子（M = 18）が脱離するため、繰り返し単位 C₆H₁₀O₅ の式量は 162 になる。",
          math: tex`M(\mathrm{C_6H_{10}O_5}) = 180 - 18 = 162`
        },
        {
          text: "完全加水分解では繰り返し単位 1 mol（162 g）ごとに水 1 mol（18 g）が付加してグルコース 1 mol（180 g）が生じる。",
          math: tex`n(\mathrm{C_6H_{12}O_6}) = \frac{w_{\text{多糖}}}{162}`
        },
        {
          text: "したがって生成するグルコースの質量は多糖質量の 180/162 = 10/9 倍となる（アルコール発酵 C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂ とも組み合わせて使う）。",
          math: tex`w_{\text{グルコース}} = \frac{w_{\text{多糖}}}{162}\times 180 = \frac{10}{9}\,w_{\text{多糖}}`
        }
      ],
      example: {
        question: "デンプン 81.0 g を完全に加水分解したときに得られるグルコースの質量と、それを完全にアルコール発酵させたときに得られるエタノール（M = 46）の質量を求めよ。",
        math: tex`\begin{aligned}
w_{\text{グルコース}} &= 81.0 \times \frac{180}{162} = 90.0\;\mathrm{g} \quad \left(n = \frac{90.0}{180} = 0.500\;\mathrm{mol}\right) \\
w_{\text{エタノール}} &= 2 \times 0.500 \times 46 = 46.0\;\mathrm{g}
\end{aligned}`,
        answer: "グルコース 90.0 g、エタノール 46.0 g"
      },
      keywords: "多糖 デンプン セルロース グルコース 加水分解 質量増加 グリコシド結合 アルコール発酵"
    },
    {
      id: "chemistry-amino-acid-amphoterism",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "高分子・糖・タンパク質・繊維",
      title: "アミノ酸の両性イオン平衡",
      formula: tex`\mathrm{H_3N^+-R-COOH} \underset{+\mathrm{H^+}}{\overset{K_1}{\rightleftharpoons}} \mathrm{H_3N^+-R-COO^-} + \mathrm{H^+} \underset{+\mathrm{H^+}}{\overset{K_2}{\rightleftharpoons}} \mathrm{H_2N-R-COO^-} + 2\mathrm{H^+}`,
      summary: "α-アミノ酸が水中で陽イオン A⁺・双性イオン A±・陰イオン A⁻ の3形態で2段階の電離平衡を保つ関係と、pH による存在比の決定式。",
      conditions: "側鎖に解離基をもたない中性 α-アミノ酸について成立。第1電離定数 K₁ = [A±][H⁺]/[A⁺]（カルボキシ基の電離）、第2電離定数 K₂ = [A⁻][H⁺]/[A±]（アンモニウム基の電離）。低 pH（強酸性）では A⁺、等電点付近では A±、高 pH（強塩基性）では A⁻ が主成分となる。",
      steps: [
        {
          text: "第1電離平衡 A⁺ ⇌ A± + H⁺ の定数 K₁ から、双性イオンと陽イオンの存在比が [H⁺] の関数として表される。",
          math: tex`K_1 = \frac{[\mathrm{A^\pm}][\mathrm{H^+}]}{[\mathrm{A^+}]} \implies \frac{[\mathrm{A^\pm}]}{[\mathrm{A^+}]} = \frac{K_1}{[\mathrm{H^+}]}`
        },
        {
          text: "第2電離平衡 A± ⇌ A⁻ + H⁺ の定数 K₂ から、陰イオンと双性イオンの存在比が得られる。",
          math: tex`K_2 = \frac{[\mathrm{A^-}][\mathrm{H^+}]}{[\mathrm{A^\pm}]} \implies \frac{[\mathrm{A^-}]}{[\mathrm{A^\pm}]} = \frac{K_2}{[\mathrm{H^+}]}`
        },
        {
          text: "2式を掛けると陽イオンと陰イオンの直接の存在比が得られ、溶液の pH に応じた主要なイオン種が定量的にわかる。",
          math: tex`\frac{[\mathrm{A^-}]}{[\mathrm{A^+}]} = \frac{K_1 K_2}{[\mathrm{H^+}]^2}`
        }
      ],
      example: {
        question: "グリシンの2段階電離定数を K₁ = 4.0×10⁻³ mol/L、K₂ = 2.5×10⁻¹⁰ mol/L とするとき、pH = 3.0 の水溶液中での存在比 [A±]/[A⁺] を求めよ。",
        math: tex`\begin{aligned}
[\mathrm{H^+}] &= 1.0\times 10^{-3}\;\mathrm{mol/L} \\
\frac{[\mathrm{A^\pm}]}{[\mathrm{A^+}]} &= \frac{K_1}{[\mathrm{H^+}]} = \frac{4.0\times 10^{-3}}{1.0\times 10^{-3}} = 4.0
\end{aligned}`,
        answer: "[A±] / [A⁺] = 4.0（A⁺ : A± = 1 : 4）"
      },
      keywords: "アミノ酸 両性イオン 双性イオン 陽イオン 陰イオン 電離平衡 グリシン 存在比"
    },
    {
      id: "chemistry-amino-acid-isoelectric-point",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "高分子・糖・タンパク質・繊維",
      title: "アミノ酸の等電点",
      formula: tex`[\mathrm{H^+}]_{\text{等電点}} = \sqrt{K_1 K_2} \iff \mathrm{pI} = \frac{\mathrm{p}K_1 + \mathrm{p}K_2}{2}`,
      summary: "アミノ酸水溶液中で陽イオン濃度と陰イオン濃度が等しくなり、正味の電荷が 0 になる等電点 pI を電離定数 K₁, K₂ から求める式。",
      conditions: "中性アミノ酸（グリシン、アラニンなど）で厳密に成立。pH = pI では電気泳動してもどちらの電極にも移動せず、水への溶解度も最小になる。pH < pI では陽イオン優位のため陰極側へ、pH > pI では陰イオン優位のため陽極側へ移動する。酸性アミノ酸の pI は約 3、塩基性アミノ酸の pI は約 10。",
      steps: [
        {
          text: "2段階の電離定数 K₁, K₂ を掛け合わせると双性イオン濃度 [A±] が消去される。",
          math: tex`K_1 K_2 = \frac{[\mathrm{A^\pm}][\mathrm{H^+}]}{[\mathrm{A^+}]}\cdot\frac{[\mathrm{A^-}][\mathrm{H^+}]}{[\mathrm{A^\pm}]} = \frac{[\mathrm{A^-}]}{[\mathrm{A^+}]}\,[\mathrm{H^+}]^2`
        },
        {
          text: "等電点では正負の電荷がつり合うため [A⁺] = [A⁻] となり、[H⁺]² = K₁K₂ が導かれる。",
          math: tex`[\mathrm{A^+}] = [\mathrm{A^-}] \implies [\mathrm{H^+}]_{\text{等電点}} = \sqrt{K_1 K_2}`
        },
        {
          text: "両辺の -log₁₀ をとると、等電点 pI が pK₁ と pK₂ の相加平均になることがわかる。",
          math: tex`\mathrm{pI} = -\log_{10}\sqrt{K_1 K_2} = \frac{\mathrm{p}K_1 + \mathrm{p}K_2}{2}`
        }
      ],
      example: {
        question: "アラニンの電離定数が K₁ = 4.0×10⁻³ mol/L、K₂ = 2.5×10⁻¹⁰ mol/L のとき、等電点 pI を求めよ。また、pH = 7.0 の緩衝液中で電気泳動を行うとどちらの電極に移動するか。",
        math: tex`\begin{aligned}
[\mathrm{H^+}]_{\text{等電点}} &= \sqrt{(4.0\times 10^{-3})(2.5\times 10^{-10})} = \sqrt{1.0\times 10^{-12}} = 1.0\times 10^{-6}\;\mathrm{mol/L} \\
\mathrm{pI} &= 6.0, \qquad \mathrm{pH} = 7.0 > \mathrm{pI}\;(\text{陰イオン優位}) \implies \text{陽極へ移動}
\end{aligned}`,
        answer: "pI = 6.0、pH = 7.0 では陽極側へ移動する"
      },
      keywords: "等電点 pI アミノ酸 電気泳動 陽極 陰極 酸性アミノ酸 塩基性アミノ酸"
    },
    {
      id: "chemistry-peptide-amide-count",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "高分子・糖・タンパク質・繊維",
      title: "ペプチド結合の数と鎖状ペプチドの分子量",
      formula: tex`N_{\text{ペプチド}} = n - 1, \qquad M_{\text{ペプチド}} = \sum_{i=1}^{n} M_i - 18(n - 1)`,
      summary: "n 個の α-アミノ酸が脱水縮合して鎖状ペプチドをつくときのペプチド結合（アミド結合）の個数と分子量を求める式。",
      conditions: "1本の鎖状ペプチドについて成立（環状ペプチドでは結合数・脱離水分子数ともに n 個）。ペプチド結合 1 個の形成ごとに H₂O（M = 18）1 分子が脱離する。N末端（-NH₂）と C末端（-COOH）が区別されるため、異なる k 種のアミノ酸を1個ずつ並べた鎖状ペプチドの配列異性体は k! 種類存在する。",
      steps: [
        {
          text: "n 個のアミノ酸を一列につなぐすき間は n - 1 か所なので、ペプチド結合（–CO–NH–）は n - 1 個でき、水も n - 1 分子脱離する。",
          math: tex`N_{\text{ペプチド}} = N_{\mathrm{H_2O}} = n - 1`
        },
        {
          text: "構成アミノ酸の分子量の総和から脱離した水の質量 18(n - 1) を差し引いてペプチドの分子量を求める。",
          math: tex`M_{\text{ペプチド}} = \sum_{i=1}^{n} M_i - 18(n - 1)`
        },
        {
          text: "逆にペプチドを完全加水分解すると、もとのペプチド 1 mol あたり (n - 1) mol の水を消費し、生成アミノ酸の総質量は 18(n - 1) だけ増える。",
          math: tex`\text{配列異性体数（異なる }k\text{ 種を1個ずつ）} = k!`
        }
      ],
      example: {
        question: "グリシン（M = 75）、アラニン（M = 89）、セリン（M = 105）が各1分子ずつ脱水縮合した鎖状トリペプチドのペプチド結合数、分子量、および配列異性体の数を求めよ。",
        math: tex`\begin{aligned}
N_{\text{ペプチド}} &= 3 - 1 = 2\;\text{個} \\
M &= (75 + 89 + 105) - 18 \times 2 = 269 - 36 = 233 \\
\text{配列異性体数} &= 3! = 6\;\text{種類}
\end{aligned}`,
        answer: "ペプチド結合 2 個、分子量 233、配列異性体 6 種類"
      },
      keywords: "ペプチド結合 アミド結合 ジペプチド トリペプチド ポリペプチド タンパク質 脱水縮合 N末端 C末端"
    },
    {
      id: "chemistry-nylon-repeat-unit",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "高分子・糖・タンパク質・繊維",
      title: "ナイロン6,6の縮合重合と繰り返し単位の式量",
      formula: tex`n\,\mathrm{H_2N(CH_2)_6NH_2} + n\,\mathrm{HOOC(CH_2)_4COOH} \longrightarrow \mathrm{[-NH(CH_2)_6NH-CO(CH_2)_4CO-]}_n + 2n\,\mathrm{H_2O}`,
      summary: "ヘキサメチレンジアミンとアジピン酸の縮合重合で得られるナイロン6,6の反応式と、繰り返し単位の式量（226）を用いた質量・重合度計算。",
      conditions: "ヘキサメチレンジアミン（C₆H₁₆N₂, M = 116）とアジピン酸（C₆H₁₀O₄, M = 146）の炭素数がいずれも6であるためナイロン6,6と呼ぶ。1繰り返し単位あたりアミド結合を2個つくり H₂O を2分子（36）脱離するため、繰り返し単位の式量は 116 + 146 - 36 = 226 となる（末端基は無視）。",
      steps: [
        {
          text: "2種類の単量体（ジアミンとジカルボン酸）が交互に結合し、1組あたり2個のアミド結合（–CONH–）と2分子の水を生じる。",
          math: tex`M_{\text{単位}} = 116 + 146 - 2\times 18 = 226`
        },
        {
          text: "単量体各 x [mol] が完全に縮合重合すると、繰り返し単位 x [mol]（質量 226x g）のナイロン6,6と水 2x [mol]（質量 36x g）が得られる。",
          math: tex`w_{\text{ナイロン}} = 226\,x, \qquad w_{\mathrm{H_2O}} = 36\,x`
        },
        {
          text: "平均分子量 M_高分子 を繰り返し単位の式量 226 で割ると平均重合度 n が求まる。",
          math: tex`n = \frac{M_{\text{高分子}}}{226}`
        }
      ],
      example: {
        question: "アジピン酸（M = 146）14.6 g と十分量のヘキサメチレンジアミンを完全に縮合重合させてナイロン6,6を得た。生成したナイロン6,6の質量と、平均分子量が 2.26×10⁴ のときの重合度 n を求めよ。",
        math: tex`\begin{aligned}
x &= \frac{14.6}{146} = 0.100\;\mathrm{mol} \implies w_{\text{ナイロン}} = 0.100 \times 226 = 22.6\;\mathrm{g} \\
n &= \frac{2.26\times 10^4}{226} = 1.00\times 10^2
\end{aligned}`,
        answer: "質量 22.6 g、平均重合度 n = 100"
      },
      keywords: "ナイロン6,6 ポリアミド 縮合重合 アミド結合 ヘキサメチレンジアミン アジピン酸 合成繊維 繰り返し単位"
    },
    {
      id: "chemistry-pet-condensation-mass",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "高分子・糖・タンパク質・繊維",
      title: "ポリエチレンテレフタラート（PET）の縮合重合と質量計算",
      formula: tex`n\,\mathrm{HOOC-C_6H_4-COOH} + n\,\mathrm{HO(CH_2)_2OH} \longrightarrow \mathrm{[-CO-C_6H_4-COO(CH_2)_2O-]}_n + 2n\,\mathrm{H_2O}`,
      summary: "テレフタル酸とエチレングリコールの縮合重合によるポリエステル（PET）の生成反応と、繰り返し単位の式量（192）による質量計算。",
      conditions: "テレフタル酸（C₈H₆O₄, M = 166）とエチレングリコール（C₂H₆O₂, M = 62）から 1 繰り返し単位あたりエステル結合 2 個と水 2 分子（36）が生じる。繰り返し単位 C₁₀H₈O₄ の式量は 166 + 62 - 36 = 192（重合度 n に対する分子量は約 192n）。",
      steps: [
        {
          text: "ジカルボン酸とジオールの1組がエステル結合を2個つくって縮合し、水2分子（36）が脱離する。",
          math: tex`M_{\text{単位}} = 166 + 62 - 2\times 18 = 192`
        },
        {
          text: "反応した単量体の物質量を x [mol]（少ない方の単量体で決まる）とすると、生成 PET は 192x [g]、脱離する水は 36x [g] となる。",
          math: tex`w_{\mathrm{PET}} = 192\,x, \qquad w_{\mathrm{H_2O}} = 36\,x`
        },
        {
          text: "反応前後の質量保存則 w_テレフタル酸 + w_エチレングリコール = w_PET + w_{H₂O} で計算結果の検算ができる。",
          math: tex`166\,x + 62\,x = 228\,x = 192\,x + 36\,x`
        }
      ],
      example: {
        question: "テレフタル酸（M = 166）16.6 kg とエチレングリコール（M = 62）6.2 kg を完全に縮合重合させたとき、得られる PET の質量と脱離する水の質量を求めよ。",
        math: tex`\begin{aligned}
x &= \frac{16.6\times 10^3}{166} = \frac{6.2\times 10^3}{62} = 100\;\mathrm{mol} \\
w_{\mathrm{PET}} &= 100 \times 192 = 1.92\times 10^4\;\mathrm{g} = 19.2\;\mathrm{kg} \\
w_{\mathrm{H_2O}} &= 2 \times 100 \times 18 = 3.6\times 10^3\;\mathrm{g} = 3.6\;\mathrm{kg}
\end{aligned}`,
        answer: "PET 19.2 kg、脱離する水 3.6 kg"
      },
      keywords: "ポリエチレンテレフタラート PET ポリエステル 縮合重合 エステル結合 テレフタル酸 エチレングリコール 合成繊維 合成樹脂"
    },

    // ==================== 化学と人間生活（1件） ====================
    {
      id: "chemistry-limestone-desulfurization",
      subject: "chemistry",
      level: "high",
      course: "chemistry-course",
      unit: "化学と人間生活",
      title: "石灰石–石こう法による排煙脱硫の量的関係",
      formula: tex`\mathrm{CaCO_3} + \mathrm{SO_2} + \frac{1}{2}\mathrm{O_2} + 2\mathrm{H_2O} \longrightarrow \mathrm{CaSO_4\cdot 2H_2O} + \mathrm{CO_2}`,
      summary: "火力発電所などの排ガスに含まれる二酸化硫黄 SO₂ を石灰石 CaCO₃ で吸収・酸化し、無害な石こう CaSO₄·2H₂O として回収する脱硫反応の量的関係。",
      conditions: "酸性雨の原因となる SO₂（M = 64）を除去し、副生する石こう CaSO₄·2H₂O（式量 172）を建材（石こうボード）などに再利用する代表的な環境保全・資源循環プロセス。SO₂ : CaCO₃ : CaSO₄·2H₂O = 1 : 1 : 1 の物質量比で反応する。",
      steps: [
        {
          text: "まず排ガス中の SO₂ を石灰石（CaCO₃）スラリーに吸収させて亜硫酸カルシウム CaSO₃ を生成する。",
          math: tex`\mathrm{CaCO_3} + \mathrm{SO_2} \longrightarrow \mathrm{CaSO_3} + \mathrm{CO_2}`
        },
        {
          text: "続いて空気（酸素）を吹き込んで酸化し、安定な二水和物である石こう（硫酸カルシウム二水和物）へ変える。",
          math: tex`\mathrm{CaSO_3} + \frac{1}{2}\mathrm{O_2} + 2\mathrm{H_2O} \longrightarrow \mathrm{CaSO_4\cdot 2H_2O}`
        },
        {
          text: "2式を足し合わせた全反応式より、除去する SO₂ と同じ物質量の CaCO₃（式量 100）が必要で、同物質量の石こう（式量 172）が回収される。",
          math: tex`n(\mathrm{SO_2}) = n(\mathrm{CaCO_3}) = n(\mathrm{CaSO_4\cdot 2H_2O})`
        }
      ],
      example: {
        question: "排ガス中の二酸化硫黄 SO₂（M = 64）32 kg を石灰石–石こう法ですべて除去するとき、必要な炭酸カルシウム CaCO₃（式量 100）の最小質量と、副生する石こう CaSO₄·2H₂O（式量 172）の質量を求めよ。",
        math: tex`\begin{aligned}
n(\mathrm{SO_2}) &= \frac{32\times 10^3}{64} = 5.0\times 10^2\;\mathrm{mol} \\
w(\mathrm{CaCO_3}) &= 5.0\times 10^2 \times 100 = 5.0\times 10^4\;\mathrm{g} = 50\;\mathrm{kg} \\
w(\mathrm{CaSO_4\cdot 2H_2O}) &= 5.0\times 10^2 \times 172 = 8.6\times 10^4\;\mathrm{g} = 86\;\mathrm{kg}
\end{aligned}`,
        answer: "CaCO₃ 50 kg、石こう CaSO₄·2H₂O 86 kg"
      },
      keywords: "排煙脱硫 石灰石 石こう法 二酸化硫黄 酸性雨 資源循環 環境化学 硫酸カルシウム二水和物"
    }
  );
}

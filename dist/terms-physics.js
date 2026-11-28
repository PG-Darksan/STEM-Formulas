"use strict";
{
  globalThis.FormulaTerms = globalThis.FormulaTerms || [];

  globalThis.FormulaTerms.push(
    // ==================== 1. 中学・高校 必須10用語（manifest由来） ====================
    {
      id: "term-physics-normal-and-angles",
      subject: "physics",
      level: "middle",
      course: "middle-1",
      unit: "光と音（中学）",
      title: "法線・入射角・反射角・屈折角",
      keywords: "法線 入射角 反射角 屈折角 光 反射 屈折 境界面 垂線 角度",
      summary: "光の反射や屈折で測る角度は、境界面そのものではなく境界面に垂直な「法線」を基準にする。",
      definition: "法線とは、光が当たる鏡やガラスなどの境界面に対して、入射点から垂直に引いた仮想の直線のことである。入射光線・反射光線・屈折光線がそれぞれ法線となす角を、入射角・反射角・屈折角という。",
      points: [
        {
          text: "鏡の面や水面と光線がつくる角ではなく、必ず法線（境界面に垂直な線）との間の角を測る。境界面との角が与えられたときは 90° から引いて直す。",
          math: "\\theta_{\\text{入射}} = 90^\\circ - \\theta_{\\text{境界面}}"
        },
        {
          text: "反射の法則では入射角と反射角は常に等しく、入射光線・反射光線・法線は同一平面上にある。",
          math: "i = r"
        },
        {
          text: "光が空気から水・ガラスへ入るときは屈折角は入射角より小さく（法線に近づき）、水・ガラスから空気へ出るときは屈折角は入射角より大きく（法線から遠ざかる）なる。"
        }
      ],
      example: {
        question: "光が平面鏡の表面と 35° の角をなして入射した。入射角と反射角はそれぞれ何度か。",
        math: "i = 90^\\circ - 35^\\circ = 55^\\circ, \\qquad r = i = 55^\\circ",
        answer: "入射角 55°、反射角 55°"
      },
      related: ["physics-reflection", "physics-middle-light-bending", "physics-refraction"],
      curriculumNote: "中1「光の反射・屈折」で導入され、高校物理の「スネルの法則」「全反射」まで同じ角度の定義が一貫して使われる。",
      diagram: {
        caption: "入射角 i・反射角 r・屈折角 θ₂ はすべて境界面に垂直な法線から測る。",
        shapes: [
          ["line", 40, 120, 440, 120, "muted"],
          ["rect", 40, 120, 400, 82, "transparent", "blue-fill"],
          ["dash", 240, 22, 240, 200, "dim"],
          ["text", 252, 30, "法線", "muted", 13, "left"],
          ["arrow", 125, 36, 236, 117, "amber"],
          ["arrow", 240, 120, 355, 36, "green"],
          ["arrow", 240, 120, 302, 196, "blue"],
          ["path", "M 212 100 A 35 35 0 0 1 240 85", "amber", "transparent"],
          ["path", "M 240 85 A 35 35 0 0 1 268 100", "green", "transparent"],
          ["path", "M 240 162 A 42 42 0 0 0 266 153", "blue", "transparent"],
          ["text", 220, 74, "i", "amber", 15, "center"],
          ["text", 260, 74, "r", "green", 15, "center"],
          ["text", 256, 174, "θ₂", "blue", 14, "center"],
          ["text", 92, 46, "入射光", "amber", 13, "center"],
          ["text", 386, 46, "反射光", "green", 13, "center"],
          ["text", 342, 186, "屈折光", "blue", 13, "center"],
          ["text", 64, 108, "空気", "muted", 12, "left"],
          ["text", 64, 136, "ガラス・水", "blue", 12, "left"]
        ]
      }
    },

    {
      id: "term-physics-electric-potential-difference",
      subject: "physics",
      level: "middle",
      course: "middle-2",
      unit: "電流と回路・磁界（中学）",
      title: "電圧（電位差）",
      keywords: "電圧 電位差 ボルト V 電流を流そうとするはたらき 電圧計 並列",
      summary: "回路の 2 点間に電流を流そうとするはたらきの大きさ。水の流れにおける高さの差（落差）に対応する。",
      definition: "電圧（電位差）とは、電気回路の 2 点間の電気的な位置エネルギーの差であり、単位電荷あたりに回路がなし得る仕事として表される物理量である。単位はボルト（V）を用いる。",
      points: [
        {
          text: "電圧は「1 点の値」ではなく必ず「2 点の間の差」として測る。そのため電圧計は測りたい抵抗や電源に並列につなぐ。"
        },
        {
          text: "1 V は、1 C の電荷が移動するときに 1 J の仕事をする電位差に等しい。",
          math: "1\\,\\mathrm{V} = 1\\,\\mathrm{J/C}"
        },
        {
          text: "抵抗の両端にかかる電圧 V と流れる電流 I は比例し（オームの法則）、比例定数が電気抵抗 R である。",
          math: "V = R I"
        }
      ],
      example: {
        question: "抵抗 20 Ω の電熱線に 0.30 A の電流が流れている。電熱線の両端の電圧は何 V か。",
        math: "V = R I = 20 \\times 0.30 = 6.0\\,\\mathrm{V}",
        answer: "6.0 V"
      },
      related: ["physics-middle-circuit-meters", "physics-ohm", "physics-electrical-power"],
      curriculumNote: "中2「電流とその利用」で電圧として学び、高校物理では 1 C あたりの静電気による位置エネルギー（電位 V）の差として厳密化される。"
    },

    {
      id: "term-physics-series-and-parallel",
      subject: "physics",
      level: "middle",
      course: "middle-2",
      unit: "電流と回路・磁界（中学）",
      title: "直列回路と並列回路",
      keywords: "直列回路 並列回路 一本道 枝分かれ 電流 電圧 合成抵抗",
      summary: "部品を一本道につなぐのが直列回路、枝分かれさせて並べるのが並列回路で、電流・電圧の規則が対照的になる。",
      definition: "直列回路は電源と複数の抵抗などが分かれ道のない 1 つの輪をつくる回路、並列回路は導線が途中で枝分かれして各抵抗が同じ 2 点間に並ぶ回路である。",
      points: [
        {
          text: "直列回路：どこを流れる電流も等しく、電源の電圧は各抵抗にかかる電圧の和になる。合成抵抗は和となる。",
          math: "I = I_1 = I_2, \\quad V = V_1 + V_2, \\quad R = R_1 + R_2"
        },
        {
          text: "並列回路：各枝にかかる電圧が等しく、全体の電流は各枝の電流の和になる。合成抵抗の逆数が各抵抗の逆数の和となる。",
          math: "V = V_1 = V_2, \\quad I = I_1 + I_2, \\quad \\frac{1}{R} = \\frac{1}{R_1} + \\frac{1}{R_2}"
        },
        {
          text: "家庭のコンセントは並列接続になっているため、どの器具にも 100 V がかかり、1 つを消しても他の器具が使える。"
        }
      ],
      example: {
        question: "6 Ω と 3 Ω の抵抗を並列につないだときの合成抵抗を求めよ。",
        math: "\\frac{1}{R} = \\frac{1}{6} + \\frac{1}{3} = \\frac{1 + 2}{6} = \\frac{1}{2} \\implies R = 2\\,\\Omega",
        answer: "2 Ω"
      },
      related: ["physics-series-resistance", "physics-parallel-resistance", "physics-ohm"],
      curriculumNote: "中2の回路計算の土台であり、高校物理のキルヒホッフの法則・コンデンサーの直並列接続でも同じトポロジーの考え方が活きる。"
    },

    {
      id: "term-physics-force-balance",
      subject: "physics",
      level: "middle",
      course: "middle-3",
      unit: "運動と力学的エネルギー",
      title: "力のつり合いと作用・反作用の違い",
      keywords: "力のつり合い 作用反作用 ニュートン第3法則 同一物体 2物体 合力0 垂直抗力",
      summary: "大きさが等しく向きが反対でも、「1 つの物体にはたらく 2 力」が力のつり合い、「2 物体の間でお互いに及ぼし合う 2 力」が作用・反作用である。",
      definition: "力のつり合いとは、1 つの物体にはたらく 2 つの力が同一直線上で大きさが等しく向きが反対で合力が 0 になる状態を指す。一方、作用・反作用の法則とは、物体 A が物体 B に力を及ぼすとき、同時に B が A に同じ大きさ・反対向き・同一直線上の力を及ぼす法則である。",
      points: [
        {
          text: "見分け方の決定打は「力を受けている物体が何個か」である。つり合いは同じ 1 物体に 2 力がはたらくので打ち消し合うが、作用・反作用は別の 2 物体にはたらくので合成できない。"
        },
        {
          text: "机の上のリンゴの場合：「地球がリンゴを引く重力」と「机がリンゴを押し上げる垂直抗力」はどちらもリンゴにはたらくので【つり合い】。"
        },
        {
          text: "同じ場面で「リンゴが机を押す力」と「机がリンゴを押し上げる垂直抗力」は主語と目的語が入れ替わっており【作用・反作用】である。加速中でも作用・反作用は常に成り立つ。",
          math: "\\vec{F}_{\\text{A}\\to\\text{B}} = -\\vec{F}_{\\text{B}\\to\\text{A}}"
        }
      ],
      example: {
        question: "エレベーターが上向きに加速度 a で上昇しているとき、床の上の質量 m の人について「重力 mg と垂直抗力 N」と「人が床を押す力 N' と垂直抗力 N」はそれぞれ等しいか。",
        math: "m a = N - m g \\implies N = m(g + a) > m g, \\qquad N' = N \\text{（作用・反作用）}",
        answer: "N と mg はつり合わず N > mg。一方、N' と N は作用・反作用のため常に等しい。"
      },
      related: ["physics-middle-force-components", "physics-middle-newton-pairs", "physics-newton-second-law"],
      curriculumNote: "中3で学習し、物理基礎・物理で運動方程式を立てるときに最も誤りやすい「どの物体が受けている力だけを描くか」の核心となる。"
    },

    {
      id: "term-physics-average-and-instantaneous-speed",
      subject: "physics",
      level: "middle",
      course: "middle-3",
      unit: "運動と力学的エネルギー",
      title: "平均の速さと瞬間の速さ",
      keywords: "平均の速さ 瞬間の速さ 記録タイマー 接線の傾き 割線 微分 v-t x-t",
      summary: "ある区間の移動距離を経過時間で割ったのが平均の速さ、時間間隔をごく短くした極限がその時刻の瞬間の速さである。",
      definition: "平均の速さはある時間間隔 Δt の間の移動距離 Δs を Δt で割った値であり、瞬間の速さは Δt を 0 に限りなく近づけた極限の値として定義される。自動車のスピードメーターが示すのは瞬間の速さである。",
      points: [
        {
          text: "平均の速さは途中での加速や減速をならした値であり、距離–時間グラフ（x-t グラフ）上の 2 点を結ぶ直線（割線）の傾きに対応する。",
          math: "\\bar{v} = \\frac{\\Delta x}{\\Delta t}"
        },
        {
          text: "瞬間の速さは x-t グラフのある点における接線の傾きに一致し、記録タイマーではごく短い時間（例：0.1 秒）ごとのテープの長さから近似する。",
          math: "v = \\lim_{\\Delta t \\to 0} \\frac{\\Delta x}{\\Delta t} = \\frac{dx}{dt}"
        },
        {
          text: "等加速度直線運動では、時刻 t₁ から t₂ までの平均の速さは、ちょうど中央時刻 (t₁+t₂)/2 における瞬間の速さに等しくなる。"
        }
      ],
      example: {
        question: "物体が x = 2t²（m）に従って運動するとき、t = 1 s から t = 3 s までの平均の速さを求めよ。",
        math: "\\bar{v} = \\frac{x(3) - x(1)}{3 - 1} = \\frac{18 - 2}{2} = 8.0\\,\\mathrm{m/s}",
        answer: "8.0 m/s（ちょうど t = 2 s での瞬間の速さ 4×2 = 8.0 m/s に一致）"
      },
      related: ["physics-average-speed", "physics-middle-ticker-inertia", "physics-uniform-acceleration"],
      curriculumNote: "中3の記録タイマー実験から始まり、物理基礎の「平均の速度・瞬間の速度」、さらには数学Ⅱ・Ⅲの微分係数へと直接つながる。"
    },

    {
      id: "term-physics-inertial-frame",
      subject: "physics",
      level: "high",
      course: "physics-basic",
      unit: "運動の表し方と法則",
      title: "慣性の法則と慣性系",
      keywords: "慣性の法則 慣性系 非慣性系 運動の第1法則 等速直線運動 慣性力 座標系",
      summary: "物体に力がはたらかないとき静止または等速直線運動を続けるのが慣性の法則であり、この法則が成り立つ座標系を慣性系と呼ぶ。",
      definition: "慣性の法則（ニュートンの運動の第 1 法則）は、合力が 0 の物体は静止し続けるか等速直線運動を続けるという法則である。この法則が成立する観測者の座標系を慣性系といい、慣性系に対して加速度運動する座標系を非慣性系という。",
      points: [
        {
          text: "慣性の法則は単なる ma = F の F = 0 の場合ではなく、「運動方程式がそのまま成り立つ基準座標系（慣性系）が存在する」ことを宣言する法則である。"
        },
        {
          text: "ある慣性系に対して一定の速度で等速直線運動する別の座標系もまた慣性系であり、両者で加速度は等しい。",
          math: "\\vec{v}' = \\vec{v} - \\vec{V}_{0}\\;(\\text{一定}) \\implies \\vec{a}' = \\vec{a}"
        },
        {
          text: "急発進する電車や回転台のような非慣性系から物体の運動を記述するときは、見かけの力である慣性力（-mα）を追加する必要がある。",
          math: "m\\vec{a}' = \\vec{F} - m\\vec{\\alpha}"
        }
      ],
      example: {
        question: "一定の速度 20 m/s で水平に走る電車内で、天井から小球を静かに落とした。電車内の観測者と地上の観測者から見て小球はどのように落ちるか。",
        math: "\\text{車内：初速度 } 0\\text{ の自由落下} \\quad / \\quad \\text{地上：初速度 } 20\\,\\mathrm{m/s}\\text{ の水平投射}",
        answer: "車内では真下に自由落下し、地上からは放物線を描いて落ちる（どちらも慣性系なので同じ重力のみで説明できる）。"
      },
      related: ["physics-newton-second-law", "physics-relative-velocity", "physics-accelerating-frame"],
      curriculumNote: "物理基礎「運動の法則」で学び、物理の「慣性力」「遠心力」において観測座標系を区別する基礎となる。"
    },

    {
      id: "term-physics-thermal-equilibrium",
      subject: "physics",
      level: "high",
      course: "physics-basic",
      unit: "熱と温度・比熱",
      title: "熱平衡と絶対温度",
      keywords: "熱平衡 熱力学第0法則 絶対温度 ケルビン K セルシウス温度 絶対零度 熱運動",
      summary: "高温物体と低温物体を接触させて十分に時間がたち、正味の熱移動が止まって温度が一致した状態が熱平衡である。",
      definition: "熱平衡とは、接触した複数の物体間で巨視的な熱のやり取りがなくなり、すべての部分の温度が等しく落ち着いた状態である。また、分子の熱運動が最も小さくなる絶対零度（-273.15 ℃）を 0 K とする温度目盛りを絶対温度という。",
      points: [
        {
          text: "温度は構成粒子の熱運動の激しさを表す指標であり、熱は必ず高温側から低温側へ自然に移動して熱平衡に達する。"
        },
        {
          text: "絶対温度 T [K] とセルシウス温度 t [℃] の関係は目盛り幅が等しく、基準点だけ 273.15 ずれている（高校計算では 273 を使うことが多い）。",
          math: "T\\,[\\mathrm{K}] = t\\,[^\\circ\\mathrm{C}] + 273.15, \\qquad \\Delta T = \\Delta t"
        },
        {
          text: "熱量保存則 Q_失 = Q_得 は、外部との熱の出入りがない断熱系で熱平衡に達したときに成り立つ。"
        }
      ],
      example: {
        question: "27 ℃ の気体を 127 ℃ まで加熱した。絶対温度は何倍になったか。",
        math: "T_1 = 27 + 273 = 300\\,\\mathrm{K}, \\quad T_2 = 127 + 273 = 400\\,\\mathrm{K} \\implies \\frac{T_2}{T_1} = \\frac{400}{300} = \\frac{4}{3}\\text{倍}",
        answer: "4/3 倍（約 1.33 倍。セルシウス温度の比 127/27 にしてはいけない）"
      },
      related: ["physics-thermal-equilibrium-calorimetry", "physics-specific-heat", "physics-ideal-gas"],
      curriculumNote: "物理基礎「熱と温度」の出発点であり、ボイル・シャルルの法則や気体分子運動論では必ず絶対温度 T を使う。"
    },

    {
      id: "term-physics-standing-wave-nodes",
      subject: "physics",
      level: "high",
      course: "physics-basic",
      unit: "波の性質と音",
      title: "定常波（定在波）の腹と節",
      keywords: "定常波 定在波 腹 節 逆向き 合成波 半波長 固定端 自由端 固有振動",
      summary: "同じ振幅・波長・速さの 2 つの波が逆向きに進んで重なると、波形が進まずその場で振動する定常波ができ、全く動かない節と最大振幅の腹が交互に並ぶ。",
      definition: "定常波（定在波）とは、振幅・周期・波長が等しい 2 つの進行波が互いに逆向きに進んで重ね合わさることで生じる、見かけ上進行しない波である。常に変位が 0 の点を「節」、最大の振幅（元の波の 2 倍）で振動する点を「腹」という。",
      points: [
        {
          text: "隣り合う節と節の間隔、および隣り合う腹と腹の間隔は、もとの進行波の半波長 λ/2 である。隣り合う節と腹の間隔は λ/4 である。",
          math: "\\Delta x_{\\text{節–節}} = \\Delta x_{\\text{腹–腹}} = \\frac{\\lambda}{2}, \\qquad \\Delta x_{\\text{節–腹}} = \\frac{\\lambda}{4}"
        },
        {
          text: "1 つの節を挟んだ左右の媒質は常に逆位相（一方が上なら他方は下）で振動し、同じ 2 つの節に挟まれた区間内の媒質はすべて同位相で振動する。",
          math: "y(x,t) = 2A\\cos\\left(\\frac{2\\pi x}{\\lambda}\\right)\\sin\\left(\\frac{2\\pi t}{T}\\right)"
        },
        {
          text: "弦の両端は固定端なので「節」、閉管の閉口端は「節」、開口端は「腹」になることが固有振動の条件を決める。"
        }
      ],
      example: {
        question: "振動数 200 Hz、波長 0.80 m の正弦波が逆向きに重なって定常波をつくっている。隣り合う節と腹の距離、および腹の振動周期を求めよ。",
        math: "\\Delta x_{\\text{節–腹}} = \\frac{\\lambda}{4} = \\frac{0.80}{4} = 0.20\\,\\mathrm{m}, \\qquad T = \\frac{1}{f} = \\frac{1}{200} = 5.0 \\times 10^{-3}\\,\\mathrm{s}",
        answer: "距離 0.20 m、周期 5.0 × 10⁻³ s"
      },
      related: ["physics-standing-string", "physics-pulse-end-reflection", "physics-air-column-resonance"],
      curriculumNote: "物理基礎「波の性質と音」の弦・気柱の共鳴の鍵概念であり、高校物理の干渉縞や原子のド・ブロイ定常波（ボーアの量子条件）にも直結する。"
    },

    {
      id: "term-physics-radiation-types",
      subject: "physics",
      level: "high",
      course: "physics-basic",
      unit: "電気・磁気とエネルギー（基礎）",
      title: "放射線の種類と透過力・電離作用",
      keywords: "放射線 α線 β線 γ線 X線 中性子線 透過力 電離作用 ベクレル グレイ シーベルト",
      summary: "不安定な原子核の崩壊などで放出される高エネルギーの粒子線や電磁波が放射線であり、種類によって正体・透過力・電離作用が大きく異なる。",
      definition: "放射線とは、放射性同位体の原子核崩壊や核反応に伴って放出される、物質を電離させる能力（電離作用）をもつ高速粒子や短波長電磁波の総称である。代表的なものに α 線・β 線・γ 線・X 線・中性子線がある。",
      points: [
        {
          text: "α 線（ヘリウム原子核 ⁴₂He）：正電荷 +2e をもち質量が大きいため、電離作用が最も強いが透過力は紙 1 枚で止まるほど弱い。"
        },
        {
          text: "β 線（高速の電子 e⁻）：負電荷 -e をもち、アルミニウム板数 mm で遮蔽できる。磁場中で α 線と逆向きに大きく曲がる。"
        },
        {
          text: "γ 線（波長の極めて短い電磁波）：電荷をもたないため電場・磁場で曲がらず、透過力が非常に高く鉛や厚いコンクリートで遮蔽する。"
        },
        {
          text: "放射能の強さはベクレル（Bq = 1 秒あたりの崩壊数）、人体への影響を加味した線量当量はシーベルト（Sv）で表す。",
          math: "1\\,\\mathrm{Bq} = 1\\,\\mathrm{s}^{-1}, \\qquad H\\,[\\mathrm{Sv}] = w_R \\cdot D\\,[\\mathrm{Gy}]"
        }
      ],
      example: {
        question: "α 線・β 線・γ 線を一様な磁場に垂直に入射させたとき、直進する放射線はどれか。また、紙 1 枚で遮蔽できるものはどれか。",
        math: "\\text{ローレンツ力 } F = q v B \\implies q = 0\\text{ の } \\gamma\\text{ 線は直進}",
        answer: "直進するのは γ 線。紙 1 枚で遮蔽できるのは α 線。"
      },
      related: ["physics-middle-radiation-uses", "physics-half-life", "physics-nuclear-balance-particles"],
      curriculumNote: "中3・物理基礎で放射線の性質と安全利用を学び、高校物理の原子核崩壊（α崩壊・β崩壊・γ崩壊）で定量的に扱う。"
    },

    {
      id: "term-physics-quasi-static-process",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "熱力学第一法則・熱機関",
      title: "準静的過程",
      keywords: "準静的過程 じゅんせいてきかてい 熱平衡 可逆過程 P-Vグラフ 仕事 状態変化 熱力学",
      summary: "系がすべての瞬間で熱平衡を保ちながら無限にゆっくり進行する理想的な状態変化。P-V グラフ上に滑らかな曲線を描け、仕事の面積評価が可能になる。",
      definition: "準静的過程（準平衡過程）とは、気体などの熱力学系に対して圧力や温度の変化を極めてゆっくり行い、途中のあらゆる瞬間において系全体がほぼ熱平衡状態（圧力 P・温度 T が一様）にあるとみなせる理想的な状態変化の過程である。",
      points: [
        {
          text: "すべての瞬間で熱平衡を保つため、状態変数 (P, V, T) が途中の各点でも明確に定義され、P-V グラフ上に途切れのない 1 本の滑らかな曲線として表すことができる。"
        },
        {
          text: "ピストンを急激に引く自由膨張や衝撃波を伴う急圧縮では気体内部に圧力・温度のむらが生じるため準静的過程にならず、P-V 曲線で途中経路を描けない。"
        },
        {
          text: "準静的過程では気体の圧力 P が常に外圧とつり合っているため、気体が外部にする仕事 W は P-V グラフの曲線下の面積として厳密に求められる。",
          math: "W = \\int_{V_1}^{V_2} P(V)\\,dV"
        },
        {
          text: "摩擦や熱損失がなければ、準静的過程はわずかな操作の反転で逆向きに同じ経路をたどれる「可逆過程」の理想モデルとなり、カルノーサイクルなどの理論限界を与える。"
        }
      ],
      example: {
        question: "物質量 n の理想気体を温度 T 一定の熱浴に接したまま、ピストン上の砂粒を 1 粒ずつ取り除いて体積を V₁ から V₂ へ準静的に膨張させた。気体が外部にする仕事 W を求めよ。",
        math: "P(V) = \\frac{n R T}{V} \\implies W = \\int_{V_1}^{V_2} \\frac{n R T}{V}\\,dV = n R T \\ln\\frac{V_2}{V_1}",
        answer: "W = nRT ln(V₂ / V₁)（各瞬間に PV = nRT が成り立つため積分できる）"
      },
      related: ["physics-first-law", "physics-gas-boundary-work", "physics-adiabatic-poisson", "physics-pv-cycle-work", "physics-carnot-efficiency"],
      curriculumNote: "高校物理の熱力学で「等温変化・断熱変化・定圧変化を P-V グラフの曲線として描き、面積を仕事とする」操作の理論的根拠となる重要概念。",
      diagram: {
        caption: "準静的過程では途中の各状態も平衡点(●)として定まり、P-V グラフ上に滑らかな曲線と仕事 W の面積が描ける。",
        shapes: [
          ["arrow", 56, 186, 444, 186, "muted"],
          ["arrow", 56, 186, 56, 20, "muted"],
          ["text", 452, 186, "V", "text", 15, "left"],
          ["text", 56, 12, "P", "text", 15, "center"],
          ["path", "M 116 58 Q 204 136 376 154 L 376 186 L 116 186 Z", "transparent", "blue-fill"],
          ["path", "M 116 58 Q 204 136 376 154", "blue", "transparent"],
          ["arrow", 206, 118, 224, 126, "blue"],
          ["circle", 116, 58, 5, "blue", "blue"],
          ["circle", 164, 94, 3.5, "green", "green"],
          ["circle", 220, 124, 3.5, "green", "green"],
          ["circle", 292, 144, 3.5, "green", "green"],
          ["circle", 376, 154, 5, "blue", "blue"],
          ["dash", 116, 58, 116, 186, "dim"],
          ["dash", 376, 154, 376, 186, "dim"],
          ["text", 116, 202, "V₁", "muted", 13, "center"],
          ["text", 376, 202, "V₂", "muted", 13, "center"],
          ["text", 104, 46, "状態 A", "blue", 13, "center"],
          ["text", 392, 142, "状態 B", "blue", 13, "center"],
          ["text", 248, 168, "仕事 W = ∫P dV", "amber", 13, "center"],
          ["text", 300, 62, "各瞬間が熱平衡点(●)", "green", 13, "center"],
          ["text", 300, 82, "→ P-V 曲線が一意に定まる", "muted", 12, "center"]
        ]
      }
    },

    // ==================== 2. 追加必須16用語 ====================
    {
      id: "term-physics-displacement-distance",
      subject: "physics",
      level: "high",
      course: "physics-basic",
      unit: "運動の表し方と法則",
      title: "変位と移動距離",
      keywords: "変位 移動距離 ベクトル スカラー 位置の変化 速度 速さ 符号",
      summary: "出発点から到着点への向きを含めた位置の変化が「変位」、実際に通った経路の全長が「移動距離」である。",
      definition: "変位とは、物体の始点の位置から終点の位置へ向かう有向線分（ベクトル量）であり、1 次元運動では Δx = x₂ - x₁ と符号付きで表す。一方、移動距離（道のり）とは、物体が実際にたどった軌道全体の長さ（非負のスカラー量）である。",
      points: [
        {
          text: "1 次元運動でも途中で折り返すと、変位の大きさ |Δx| は移動距離より小さくなる。元の位置に戻れば変位は 0 だが移動距離は 0 ではない。",
          math: "\\Delta \\vec{r} = \\vec{r}_2 - \\vec{r}_1, \\qquad |\\Delta \\vec{r}| \\le \\text{移動距離}"
        },
        {
          text: "変位を経過時間で割ったものが「速度（ベクトル）」、移動距離を経過時間で割ったものが「速さ（スカラー）」に対応する。"
        },
        {
          text: "v-t グラフでは、t 軸より下の面積を負として足し合わせた「符号付き面積」が変位、すべて正の絶対値で足し合わせた面積が移動距離になる。"
        }
      ],
      example: {
        question: "数直線上を原点から正の向きに 12 m 進み、折り返して負の向きに 5 m 進んだ。変位と移動距離を求めよ。",
        math: "\\Delta x = (+12) + (-5) = +7\\,\\mathrm{m}, \\qquad L = 12 + 5 = 17\\,\\mathrm{m}",
        answer: "変位 +7 m、移動距離 17 m"
      },
      related: ["physics-uniform-acceleration", "physics-relative-velocity", "physics-vertical-free-fall"],
      curriculumNote: "物理基礎の冒頭でスカラーとベクトルの違いを実感する最重要の対比概念。"
    },

    {
      id: "term-physics-conservative-force",
      subject: "physics",
      level: "high",
      course: "physics-basic",
      unit: "仕事とエネルギー",
      title: "保存力と非保存力",
      keywords: "保存力 非保存力 経路によらない 位置エネルギー 重力 弾性力 静電気力 摩擦力 力学的エネルギー保存",
      summary: "始点と終点だけで仕事が決まり位置エネルギーを定義できる力が保存力、経路によって仕事が変わる摩擦力などが非保存力である。",
      definition: "保存力とは、物体を点 A から点 B へ運ぶときにその力がする仕事が途中の経路によらず始点と終点の位置のみで決まる力である。経路に依存して仕事が変わる力を非保存力という。",
      points: [
        {
          text: "高校物理の代表的な保存力は、重力・ばねの弾性力・万有引力・静電気力（クーロン力）の 4 つであり、それぞれに対応する位置エネルギー U が定義できる。",
          math: "W_{\\text{保存力}} = U_A - U_B = -\\Delta U"
        },
        {
          text: "保存力のみが仕事をする（または非保存力の仕事が 0 の）とき、運動エネルギーと位置エネルギーの和である力学的エネルギーが保存される。",
          math: "\\Delta (K + U) = W_{\\text{非保存力}}"
        },
        {
          text: "動摩擦力や空気抵抗は常に運動と逆向きにはたらいて負の仕事をし、力学的エネルギーを熱エネルギーに変える代表的な非保存力である。一方、垂直抗力や張力は非保存力でも変位に垂直なら仕事をしない。"
        }
      ],
      example: {
        question: "粗い斜面を滑り降りる物体にはたらく重力・垂直抗力・動摩擦力を保存力と非保存力に分類し、力学的エネルギー変化に関係する力を答えよ。",
        math: "\\Delta(K + U) = W_{\\text{垂直抗力}} + W_{\\text{動摩擦}} = 0 + (-\\mu' N L) < 0",
        answer: "重力：保存力。垂直抗力・動摩擦力：非保存力。垂直抗力は仕事 0 なので、力学的エネルギーを減少させるのは動摩擦力のみ。"
      },
      related: ["physics-mechanical-energy", "physics-constant-force-work", "physics-hooke-spring-energy", "physics-friction-threshold"],
      curriculumNote: "「いつ力学的エネルギー保存則を使ってよいか」を判断する唯一の基準であり、入試力学の立式ミスを防ぐ核心。"
    },

    {
      id: "term-physics-impulse-momentum",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "平面運動・剛体・運動量",
      title: "力積と運動量",
      keywords: "力積 運動量 mv Ft ベクトル 内力 外力 運動量保存則 衝突 F-tグラフ",
      summary: "運動の勢いを表すベクトル量「運動量 mv」と、力が時間 Δt の間に与えた効果「力積 FΔt」は直接等しい（力積＝運動量の変化）。",
      definition: "質量 m の物体が速度 v で運動するときの運動量を p = mv と定義し、力 F が時間 Δt の間にはたらくときの積 I = FΔt（時間変化する力では ∫F dt）を力積と定義する。いずれも向きをもつベクトル量である。",
      points: [
        {
          text: "運動方程式 ma = F の両辺を時間で積分すると「運動量の変化＝受けた力積」が得られる。これは衝突など短時間の大きな力を扱うのに強力である。",
          math: "m\\vec{v}' - m\\vec{v} = \\vec{I} = \\int_{t_1}^{t_2} \\vec{F}\\,dt"
        },
        {
          text: "力積の大きさは F-t グラフの曲線と時間軸が囲む面積に等しい。同じ運動量変化でも衝突時間 Δt を長くすると平均の衝撃力 F を小さくできる（エアバッグの原理）。"
        },
        {
          text: "物体どうしが衝突・分裂するとき、互いに及ぼし合う内力の力積は作用・反作用により打ち消し合うため、外力の力積が 0 の方向には系全体の運動量の和が保存される。"
        }
      ],
      example: {
        question: "質量 0.20 kg のボールが右向き 10 m/s で壁に垂直に当たり、左向き 8.0 m/s ではね返った。ボールが壁から受けた力積の大きさと向きを求めよ。",
        math: "I = m v' - m v = 0.20 \\times (-8.0) - 0.20 \\times 10 = -3.6\\,\\mathrm{N\\cdot s}",
        answer: "左向きに 3.6 N·s（符号に注意し、速さの差ではなくベクトル差をとる）"
      },
      related: ["physics-impulse-momentum", "physics-momentum-conservation", "physics-restitution-ratio", "physics-elastic-collision"],
      curriculumNote: "エネルギー保存則が「力×距離（仕事）」に基づくのに対し、運動量保存則は「力×時間（力積）」に基づく対の法則である。"
    },

    {
      id: "term-physics-centripetal-centrifugal",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "円運動・単振動・万有引力",
      title: "向心力と遠心力",
      keywords: "向心力 遠心力 円運動 慣性力 回転座標系 中心向き 外向き mv2/r mrω2",
      summary: "静止系から見て円運動をさせる実在の合力が「向心力」、回転系に乗った観測者から見て外向きにはたらく見かけの慣性力が「遠心力」である。",
      definition: "向心力とは、等速円運動をする物体に円の中心向きにはたらいて速度の向きを変え続ける合力（重力・張力・静電気力など実在の力の合力）である。遠心力とは、物体とともに回転する非慣性系から見たとき、中心から遠ざかる向きにはたらくように見える慣性力である。",
      points: [
        {
          text: "向心力と遠心力は「同じ座標系に同時に描いてはいけない」。静止系（慣性系）なら中心向きの加速度運動として ma = F_中心 を立て、回転系なら遠心力 mrω² を加えて力のつり合いを立てる。"
        },
        {
          text: "向心力の大きさと遠心力の大きさはいずれも等しく、質量 m・半径 r・速さ v（角速度 ω）を用いて表される。",
          math: "F = m\\frac{v^2}{r} = m r \\omega^2"
        },
        {
          text: "向心力は新たな種類の力ではなく役割の名称である。円錐振り子なら張力の水平成分、人工衛星なら万有引力が向心力を担う。"
        }
      ],
      example: {
        question: "半径 2.0 m の円周上を質量 0.50 kg の小球が速さ 4.0 m/s で等速円運動している。向心力の大きさを求めよ。",
        math: "F = m\\frac{v^2}{r} = 0.50 \\times \\frac{4.0^2}{2.0} = 4.0\\,\\mathrm{N}",
        answer: "4.0 N（回転系から見れば外向き 4.0 N の遠心力と張力などがつり合う）"
      },
      related: ["physics-circular-motion", "physics-accelerating-frame", "physics-satellite-circular-orbit"],
      curriculumNote: "円運動の立式で最も多い誤り「運動方程式に遠心力を二重計上するミス」を根絶するための必須用語。"
    },

    {
      id: "term-physics-ideal-gas-model",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "気体の分子運動・内部エネルギー",
      title: "理想気体と状態変化",
      keywords: "理想気体 分子間力 分子の体積 定積変化 定圧変化 等温変化 断熱変化 状態方程式",
      summary: "分子自身の体積と分子間力を無視した理想モデルが理想気体であり、定積・定圧・等温・断熱の 4 つの基本状態変化で熱力学を整理する。",
      definition: "理想気体とは、気体分子自身の体積と分子間に働く引力・斥力（分子間力）を 0 とみなし、あらゆる温度・圧力で状態方程式 PV = nRT に厳密に従う仮想的な気体である。高温・低圧になるほど実在気体は理想気体に近づく。",
      points: [
        {
          text: "理想気体では分子間の位置エネルギーが存在しないため、内部エネルギー U は体積 V や圧力 P によらず絶対温度 T のみの関数になる。",
          math: "U = U(T) = n C_V T \\quad (\\text{単原子分子では } \\frac{3}{2} n R T)"
        },
        {
          text: "4 つの基本状態変化の特徴：定積（V 一定・W = 0）、定圧（P 一定・W = PΔV）、等温（T 一定・ΔU = 0）、断熱（Q = 0・PV^γ = 一定）。"
        },
        {
          text: "低温・高圧では分子間力や分子体積の無視ができなくなり、液化や理想気体からのずれ（ファンデルワールスの状態方程式で補正）が顕著になる。"
        }
      ],
      example: {
        question: "単原子分子理想気体を等温膨張させたとき、内部エネルギー変化 ΔU・気体がする仕事 W・吸収熱 Q の符号をそれぞれ答えよ。",
        math: "T\\text{ 一定} \\implies \\Delta U = 0, \\quad V\\text{ 増加} \\implies W > 0, \\quad Q = \\Delta U + W = W > 0",
        answer: "ΔU = 0、W > 0、Q > 0（吸収した熱がすべて仕事に変わる）"
      },
      related: ["physics-ideal-gas", "physics-kinetic-pressure", "physics-gas-law-constraints", "physics-internal-energy-monatomic"],
      curriculumNote: "物理の熱力学全体を支える前提モデル。化学の「実在気体と理想気体」とも横断的につながる。"
    },

    {
      id: "term-physics-entropy-irreversibility",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "熱力学第一法則・熱機関",
      title: "不可逆過程と熱力学第二法則",
      keywords: "不可逆過程 可逆過程 熱力学第二法則 エントロピー 熱効率 100%不可能 拡散 摩擦",
      summary: "自然現象には一方通行の向き（不可逆性）があり、熱をすべて仕事に変える熱機関や、低温から高温へ自発的に熱を移す現象は不可能である。",
      definition: "不可逆過程とは、外部に何の変化も残さずに元の状態へ自然に戻すことができない現象（熱伝導・気体の自由膨張・摩擦による発熱など）である。熱力学第二法則は、自然変化の向きを制限し、熱エネルギーを 100% 仕事へ変換し続けるサイクルが存在しないことを述べる基本法則である。",
      points: [
        {
          text: "トムソン（ケルビン）の表現：1 つの熱源から熱を受け取り、それをすべて仕事に変えるだけで他に何の変化も残さない熱機関はつくれない（熱効率 e < 1）。",
          math: "e = \\frac{W}{Q_{\\text{in}}} = 1 - \\frac{Q_{\\text{out}}}{Q_{\\text{in}}} < 1"
        },
        {
          text: "クラウジウスの表現：外部から仕事をせずに、低温物体から高温物体へ熱を移すことはできない（エアコンや冷蔵庫には必ず外部からの仕事が必要）。"
        },
        {
          text: "孤立系では乱雑さの尺度であるエントロピー S は不可逆過程で必ず増大し、理想的な可逆過程でのみ一定に保たれる（ΔS ≥ 0）。"
        }
      ],
      example: {
        question: "高温熱源 600 K、低温熱源 300 K の間で動作する熱機関の熱効率は 60% にできるか。理由とともに答えよ。",
        math: "e_{\\max} = 1 - \\frac{T_L}{T_H} = 1 - \\frac{300}{600} = 0.50 = 50\\% < 60\\%",
        answer: "できない。熱力学第二法則から導かれるカルノー効率の上限 50% を超えるため。"
      },
      related: ["physics-heat-engine-efficiency", "physics-carnot-efficiency", "physics-first-law", "physics-pv-cycle-work"],
      curriculumNote: "エネルギー保存を述べる第一法則と対をなし、「エネルギーの質」と自然変化の方向性を定める物理学の根幹法則。"
    },

    {
      id: "term-physics-transverse-longitudinal",
      subject: "physics",
      level: "high",
      course: "physics-basic",
      unit: "波の性質と音",
      title: "横波と縦波・疎密",
      keywords: "横波 縦波 疎密波 疎 密 振動方向 進行方向 音波 電磁波 地震波 P波 S波",
      summary: "媒質の振動方向が波の進行方向に垂直なのが「横波」、平行で疎と密が伝わるのが「縦波（疎密波）」である。",
      definition: "横波とは媒質の振動方向が波の進行方向と垂直な波（弦の波・光などの電磁波・地震の S 波）、縦波とは媒質の振動方向が進行方向と平行な波（音波・ばねの伸縮波・地震の P 波）である。縦波では媒質が集まる「密」と広がる「疎」が交互に伝わる。",
      points: [
        {
          text: "縦波の変位を進行方向を正として y 軸に書き直した「横波表示」では、元の変位が 0 の位置のうち「右下がり（傾き負）」の点が密、「右上がり（傾き正）」の点が疎に対応する。"
        },
        {
          text: "横波表示で山（正の最大変位）と谷（負の最大変位）の点では、縦波の媒質密度は平常と変わらず疎でも密でもない。"
        },
        {
          text: "流体（気体・液体）は横方向のずれに対する復元力をもたないため、空気中を伝わる音波は縦波のみとなる。"
        }
      ],
      example: {
        question: "右向きに進む縦波を横波表示したグラフで、変位 y = 0 かつグラフが右下がりになっている位置は「密」「疎」のどちらか。",
        math: "\\text{左側で } y > 0\\;(\\text{右へ変位}), \\quad \\text{右側で } y < 0\\;(\\text{左へ変位}) \\implies \\text{媒質が集中（密）}",
        answer: "密（両側から媒質が集まるため）"
      },
      related: ["physics-basic-wave-displacements", "physics-wave-speed", "physics-traveling-sine"],
      curriculumNote: "物理基礎の縦波の横波表示は共通テスト頻出。媒質の左右変位を矢印で描くと暗記に頼らず判定できる。"
    },

    {
      id: "term-physics-huygens-diffraction",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "正弦波・ドップラー効果",
      title: "ホイヘンスの原理・回折・干渉",
      keywords: "ホイヘンスの原理 素元波 包絡面 波面 回折 干渉 経路差 位相差 強め合い 弱め合い",
      summary: "波面上の各点から広がる素元波の共通接面が次の波面をつくる（ホイヘンスの原理）。これにより波の回り込み（回折）や重ね合わせの明暗（干渉）が統一的に説明できる。",
      definition: "ホイヘンスの原理とは、ある時刻の波面上のすべての点が新たな波源となって球面状の素元波を出し、それらの共通の包絡面が次の時刻の波面をつくるという原理である。障害物の裏へ波が回り込む現象を回折、複数の波が重なって強め合い・弱め合いの模様をつくる現象を干渉という。",
      points: [
        {
          text: "回折は障害物や隙間の幅が波長 λ と同程度かそれより小さいほど顕著に起きる（音は光より波長が長いため塀の向こうでもよく聞こえる）。"
        },
        {
          text: "同位相の 2 波源から出る波の干渉では、経路差 |L₁ - L₂| が波長の整数倍で強め合い、半波長の奇数倍で弱め合う。",
          math: "|L_1 - L_2| = m\\lambda\\;(\\text{強め合い}), \\qquad |L_1 - L_2| = \\left(m + \\frac{1}{2}\\right)\\lambda\\;(\\text{弱め合い})"
        },
        {
          text: "ホイヘンスの原理から、波の反射の法則や異なる媒質間での屈折の法則（スネルの法則）を幾何学的に導出できる。"
        }
      ],
      example: {
        question: "同位相で振動する 2 波源 S₁, S₂（波長 λ = 4.0 cm）から点 P までの距離が S₁P = 18 cm, S₂P = 28 cm のとき、点 P は強め合うか弱め合うか。",
        math: "|S_2 P - S_1 P| = 10\\,\\mathrm{cm} = 2.5\\lambda = \\left(2 + \\frac{1}{2}\\right)\\lambda",
        answer: "弱め合う（経路差が半波長の奇数倍のため）"
      },
      related: ["physics-huygens-diffraction-polarization", "physics-wave-path-phase", "physics-double-slit", "physics-diffraction-grating"],
      curriculumNote: "水面波・音波・光波・さらには電子波や X 線結晶回折まで、波動現象全般に共通する基本原理。"
    },

    {
      id: "term-physics-polarization",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "光の屈折・レンズ・干渉",
      title: "偏光と横波の証拠",
      keywords: "偏光 偏光板 直線偏光 自然光 横波 電場 振動面 ブリュースター角 液晶",
      summary: "光の電場の振動方向が特定の向きにそろった光が偏光であり、偏光現象の存在は光が横波であることの決定的な証拠である。",
      definition: "偏光とは、波の進行方向に垂直な面内での振動方向が特定の 1 方向（直線偏光など）に偏った状態を指す。自然光（無偏光）はあらゆる方向の振動が均等に混ざっているが、偏光板を通過させると透過軸方向の成分だけが残る。",
      points: [
        {
          text: "縦波である音波は進行方向と平行にしか振動しないため、進行軸まわりの向きによる区別（偏光）が起こらない。したがって偏光は横波特有の性質である。"
        },
        {
          text: "2 枚の偏光板の透過軸を直交（90°）させると光は遮断される。透過軸のなす角が θ のとき、通過する光の強度は cos²θ に比例する（マリュスの法則）。",
          math: "I = I_0 \\cos^2\\theta"
        },
        {
          text: "水面やガラス面で反射した光は水平方向に偏光しやすく、偏光サングラスや液晶ディスプレイに広く応用されている。"
        }
      ],
      example: {
        question: "偏光板 1 を通って強度 I₀ になった直線偏光を、透過軸が 60° 傾いた偏光板 2 に通すと強度は何倍になるか。",
        math: "I = I_0 \\cos^2 60^\\circ = I_0 \\left(\\frac{1}{2}\\right)^2 = \\frac{1}{4} I_0",
        answer: "1/4 倍"
      },
      related: ["physics-huygens-diffraction-polarization", "physics-refraction", "physics-critical-angle"],
      curriculumNote: "光が電磁波（電場と磁場が進行方向に垂直に振動する横波）であることを実験的に確認する重要単元。"
    },

    {
      id: "term-physics-electric-field-lines",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "電場・電位・コンデンサー",
      title: "電気力線と等電位面",
      keywords: "電気力線 等電位面 電場 電位 ガウスの法則 接線 垂直 密度 静電遮蔽",
      summary: "電場の向きと強さを視覚化する線が「電気力線」、電位が等しい点を結んだ面が「等電位面」であり、両者は常に直交する。",
      definition: "電気力線とは、正電荷から出て負電荷（または無限遠）に入り、各点の接線方向が電場の向き、単位面積あたりの本数（密度）が電場の強さ E を表す仮想的な曲線である。等電位面とは電位 V が等しい点の集合であり、地形図の等高線に対応する。",
      points: [
        {
          text: "電気力線は途中で枝分かれ・交差せず、電位の高い方から低い方へ向かう。等電位面とはすべての交点で垂直に交わる。",
          math: "\\vec{E} \\perp \\text{等電位面}, \\qquad E = -\\frac{dV}{dx}"
        },
        {
          text: "ガウスの法則により、電気量 Q の電荷からは 4πkQ = Q/ε₀ 本の電気力線が出る（閉曲面を貫く正味の本数が内部電荷に比例する）。",
          math: "N = 4\\pi k Q = \\frac{Q}{\\varepsilon_0}"
        },
        {
          text: "静電平衡にある導体の内部は電場が 0 であり、導体全体が等電位（表面は等電位面）となるため電気力線は導体表面に垂直に出入りする。"
        }
      ],
      example: {
        question: "一様な電場 E = 2.0 × 10³ V/m の向きに沿って 0.050 m 移動したとき、電位は何 V 下がるか。また等電位面に沿って移動したときの仕事はいくらか。",
        math: "\\Delta V = E d = (2.0 \\times 10^3) \\times 0.050 = 100\\,\\mathrm{V}, \\qquad W_{\\text{等電位}} = q\\Delta V = 0",
        answer: "電位は 100 V 下がる。等電位面に沿う移動での静電気力の仕事は 0 J。"
      },
      related: ["physics-coulomb", "physics-field-superposition", "physics-electric-potential-energy", "physics-uniform-electric-field"],
      curriculumNote: "電場（ベクトル）と電位（スカラー）の幾何学的対応をつかむことで、点電荷・平行板・導体球の問題を一気に見通せるようになる。"
    },

    {
      id: "term-physics-dielectric-polarization",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "電場・電位・コンデンサー",
      title: "誘電分極と比誘電率",
      keywords: "誘電分極 比誘電率 誘電体 不導体 分極電荷 コンデンサー 電気容量 電場弱める",
      summary: "不導体（誘電体）を電場中に置くと内部の電荷がわずかに偏って逆向きの電場をつくり、結果として内部電場が 1/ε_r 倍に弱まり電気容量が ε_r 倍になる。",
      definition: "誘電分極とは、不導体（誘電体）を外部電場の中に置いたとき、自由電子の移動は起きないものの原子・分子内の正負の電荷がわずかにずれて表面に正負の分極電荷が現れる現象である。真空に比べて電場を何分の 1 に弱めるかの比を比誘電率 ε_r（≥ 1）という。",
      points: [
        {
          text: "導体の「静電誘導」では自由電子が移動して内部電場が完全に 0 になるが、不導体の「誘電分極」では電荷のずれに限りがあるため内部電場は 0 にならず 1/ε_r 倍に弱まる。",
          math: "E = \\frac{E_0}{\\varepsilon_r}, \\qquad \\varepsilon = \\varepsilon_r \\varepsilon_0"
        },
        {
          text: "平行板コンデンサーの極板間を比誘電率 ε_r の誘電体で満たすと、同じ電荷 Q でも電位差 V が 1/ε_r 倍に下がるため、電気容量 C は ε_r 倍に増加する。",
          math: "C = \\varepsilon_r C_0 = \\varepsilon_r \\varepsilon_0 \\frac{S}{d}"
        },
        {
          text: "電源につないだまま誘電体を挿入すると V 一定で Q・U が ε_r 倍になり、電源を外してから挿入すると Q 一定で V・U が 1/ε_r 倍になる（引き込み仕事に注意）。"
        }
      ],
      example: {
        question: "電気容量 4.0 μF の空気コンデンサーを 10 V で充電後、電池を切り離して比誘電率 2.5 の誘電体を極板間に完全に満たした。極板間電圧 V' と静電エネルギー U' を求めよ。",
        math: "C' = 2.5 \\times 4.0 = 10\\,\\mu\\mathrm{F}, \\quad V' = \\frac{V}{2.5} = 4.0\\,\\mathrm{V}, \\quad U' = \\frac{1}{2}C'V'^2 = 8.0 \\times 10^{-5}\\,\\mathrm{J}",
        answer: "電圧 4.0 V、静電エネルギー 8.0 × 10⁻⁵ J（元の 2.0 × 10⁻⁴ J の 1/2.5 倍）"
      },
      related: ["physics-capacitor", "physics-capacitor-dielectric", "physics-capacitor-stored-energy"],
      curriculumNote: "「導体板の挿入（静電誘導）」と「誘電体の挿入（誘電分極）」の比較は大学入試コンデンサー問題の最頻出テーマ。"
    },

    {
      id: "term-physics-lenz-eddy-current",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "磁場・電磁誘導・交流",
      title: "レンツの法則と渦電流",
      keywords: "レンツの法則 渦電流 電磁誘導 磁束の変化を妨げる 誘導電流 誘導ブレーキ IH",
      summary: "誘導電流は常に「磁束の変化を妨げる向き」に流れ（レンツの法則）、金属板内部に渦状に流れる誘導電流を渦電流と呼ぶ。",
      definition: "レンツの法則とは、電磁誘導によって生じる誘導起電力・誘導電流は、コイルを貫く磁束の変化を妨げる向きに生じるという法則である。また、金属塊や金属板を貫く磁束が変化するときに金属内部に渦状に流れる誘導電流を渦電流という。",
      points: [
        {
          text: "レンツの法則はファラデーの電磁誘導の法則のマイナス符号に表れており、本質はエネルギー保存則の現れである（もし変化を助長する向きなら永久機関ができてしまう）。",
          math: "V = -N\\frac{\\Delta \\Phi}{\\Delta t}"
        },
        {
          text: "磁石をコイルに近づけると反発する極をつくり、遠ざけると引き止める極をつくる。つまり常に相対運動を妨げる向きに力がはたらく。"
        },
        {
          text: "渦電流は金属板の運動を止める電磁ブレーキ（新幹線の渦電流ブレーキ）や、ジュール熱で鍋自体を加熱する IH 調理器に利用される。一方、変圧器の鉄心では損失を防ぐため薄い絶縁鋼板を積層する。"
        }
      ],
      example: {
        question: "アルミ円板の上方で磁石の N 極を近づけると、上から見て円板には時計回り・反時計回りのどちら向きに渦電流が流れるか。",
        math: "\\text{下向き磁束が増加} \\implies \\text{上向き磁場をつくる向き（右ねじの法則）}",
        answer: "反時計回り（上向きの誘導磁場をつくって N 極の接近を妨げる）"
      },
      related: ["physics-faraday", "physics-motional-emf", "physics-self-inductance-energy", "physics-basic-electromagnetic-generation"],
      curriculumNote: "誘導起電力の「向き」と「エネルギー収支（外力の仕事＝ジュール熱）」を一貫して理解するための要となる法則。"
    },

    {
      id: "term-physics-ac-rms-phase",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "磁場・電磁誘導・交流",
      title: "交流の実効値と位相差",
      keywords: "交流 実効値 最大値 √2 位相差 進み 遅れ コイル コンデンサー リアクタンス 消費電力",
      summary: "同じ平均消費電力を与える直流値に換算した大きさが「実効値」、コイルやコンデンサーで生じる電流と電圧のタイミングのずれが「位相差」である。",
      definition: "交流の実効値とは、抵抗で消費される 1 周期あたりの平均電力が等しくなる直流の電圧・電流の値である。位相差とは、同じ角周波数 ω で振動する電圧と電流の波の位相のずれを指す。",
      points: [
        {
          text: "正弦波交流では、実効値は最大値を √2 で割った値になる。日本の家庭用電源 100 V は実効値であり、最大値は約 141 V である。",
          math: "V_e = \\frac{V_0}{\\sqrt{2}}, \\quad I_e = \\frac{I_0}{\\sqrt{2}}, \\quad \\bar{P} = V_e I_e \\cos\\varphi"
        },
        {
          text: "抵抗 R では電圧と電流は同位相（位相差 0）。コイル L では電圧が電流より π/2 進み、コンデンサー C では電圧が電流より π/2 遅れる（電流が π/2 進む）。"
        },
        {
          text: "位相差が ±π/2 の純粋なコイル・コンデンサーでは cos(±π/2) = 0 となるため、1 周期の平均消費電力は 0 W でありエネルギーを貯蔵・放出するだけである。"
        }
      ],
      example: {
        question: "最大電圧 141 V（= 100√2 V）の正弦波交流電源に 50 Ω の抵抗をつないだ。電流の実効値と平均消費電力を求めよ。",
        math: "V_e = \\frac{100\\sqrt{2}}{\\sqrt{2}} = 100\\,\\mathrm{V}, \\quad I_e = \\frac{100}{50} = 2.0\\,\\mathrm{A}, \\quad \\bar{P} = V_e I_e = 200\\,\\mathrm{W}",
        answer: "実効電流 2.0 A、平均消費電力 200 W"
      },
      related: ["physics-ac-rms-power", "physics-series-rlc-impedance", "physics-ideal-transformer"],
      curriculumNote: "RLC 回路のベクトル図（フェーザ図）とインピーダンス計算の前提となる交流の基礎概念。"
    },

    {
      id: "term-physics-work-function-threshold",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "光と電子・X線",
      title: "仕事関数と限界振動数",
      keywords: "仕事関数 限界振動数 限界波長 光電効果 光量子仮説 阻止電圧 W hν0",
      summary: "金属から電子を 1 個引き抜くのに必要な最小エネルギーが「仕事関数」、光電効果を起こすために必要な光の最小振動数が「限界振動数」である。",
      definition: "仕事関数 W とは、金属内部の自由電子を金属表面から外部へ取り出すために必要な最小限の仕事（エネルギー）であり、金属の種類ごとに固有の値をとる。光電効果が生じる光の最小の振動数を限界振動数 ν₀（対応する最大波長を限界波長 λ₀）という。",
      points: [
        {
          text: "光子 1 個のエネルギー hν が仕事関数 W 以上でなければ、どれほど強い光（明るさ）を長時間当てても光電子は 1 個も飛び出さない。",
          math: "W = h\\nu_0 = \\frac{h c}{\\lambda_0}"
        },
        {
          text: "限界振動数を超える光を当てたとき、飛び出す光電子の運動エネルギーの最大値 K_max は振動数 ν の 1 次関数になり、傾きは金属によらずプランク定数 h に一致する。",
          math: "K_{\\max} = e V_0 = h\\nu - W = h(\\nu - \\nu_0)"
        },
        {
          text: "光の強さ（単位時間あたりの光子数）を増すと飛び出す光電子の個数（光電流）は増えるが、K_max と阻止電圧 V₀ は変化しない。これが波動説では説明できない光量子仮説の証拠である。"
        }
      ],
      example: {
        question: "仕事関数 W = 2.0 eV の金属にエネルギー 3.5 eV の光子を照射した。飛び出す光電子の最大運動エネルギーと阻止電圧を求めよ。",
        math: "K_{\\max} = h\\nu - W = 3.5 - 2.0 = 1.5\\,\\mathrm{eV} \\implies V_0 = 1.5\\,\\mathrm{V}",
        answer: "最大運動エネルギー 1.5 eV、阻止電圧 1.5 V"
      },
      related: ["physics-photoelectric", "physics-photon-energy-momentum", "physics-electrons-xray-limit"],
      curriculumNote: "アインシュタインの光量子仮説の核心。K_max–ν グラフの傾き h・横軸切片 ν₀・縦軸切片 -W の読み取りが頻出。"
    },

    {
      id: "term-physics-wave-particle-duality",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "光と電子・X線",
      title: "光と電子の粒子性・波動性の二重性",
      keywords: "二重性 粒子性 波動性 光量子 物質波 ド・ブロイ波 コンプトン効果 電子線回折",
      summary: "光も電子も「波」の性質と「粒子」の性質をあわせもち、プランク定数 h がエネルギー・運動量（粒子）と振動数・波長（波）を結びつける。",
      definition: "粒子性と波動性の二重性とは、光（電磁波）が干渉・回折といった波動性だけでなく光子としての粒子性を示し、逆に電子などの物質粒子も回折・干渉といった波動性（物質波・ド・ブロイ波）を示すという量子力学の基本的性質である。",
      points: [
        {
          text: "光と物質粒子のいずれにも共通して、プランク定数 h を介したエネルギーと振動数、運動量と波長の関係が成り立つ。",
          math: "E = h\\nu, \\qquad p = \\frac{h}{\\lambda} \\iff \\lambda = \\frac{h}{p} = \\frac{h}{m v}"
        },
        {
          text: "光の波動性の証拠：ヤングの干渉実験・回折格子・偏光。光の粒子性の証拠：光電効果・コンプトン効果（X 線光子と電子の弾性衝突）。"
        },
        {
          text: "電子の波動性の証拠：結晶や金属薄膜による電子線回折（デビソン・ガーマーの実験、G.P.トムソンの実験）、およびボーア原子模型の定常波条件 2πr = nλ。"
        }
      ],
      example: {
        question: "電圧 V で加速された質量 m・電気量 e の電子のド・ブロイ波長 λ を表せ。",
        math: "\\frac{p^2}{2m} = e V \\implies p = \\sqrt{2 m e V} \\implies \\lambda = \\frac{h}{\\sqrt{2 m e V}}",
        answer: "λ = h / √(2meV)（加速電圧 V を高くするほど波長が短くなり、電子顕微鏡の分解能が上がる）"
      },
      related: ["physics-photoelectric", "physics-compton-shift", "physics-de-broglie-wavelength", "physics-bragg-diffraction"],
      curriculumNote: "古典物理学（力学＝粒子、電磁気・光学＝波）の枠を超えて現代量子物理学へ橋渡しする最重要テーマ。"
    },

    {
      id: "term-physics-binding-energy-nucleon",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "原子構造・原子核・素粒子",
      title: "核子1個あたりの結合エネルギーと核安定性",
      keywords: "結合エネルギー 核子1個あたり 質量欠損 鉄56 核融合 核分裂 核力 原子核の安定性",
      summary: "原子核をバラバラの核子に分けるのに必要な結合エネルギーを質量数 A で割った値が大きいほど原子核は安定であり、鉄 56 付近で最大になる。",
      definition: "結合エネルギーとは、原子核を構成する陽子と中性子（核子）を互いに無限遠まで引き離すのに必要なエネルギーであり、質量欠損 Δm に対して E_B = Δm c² で与えられる。これを質量数 A で割った値 E_B / A を「核子 1 個あたりの結合エネルギー」といい、原子核の安定性の指標となる。",
      points: [
        {
          text: "核子 1 個あたりの結合エネルギーが大きいほど、1 個あたりの質量が小さく深く束縛された安定な原子核である。",
          math: "\\frac{E_B}{A} = \\frac{\\Delta m\\,c^2}{A}, \\qquad \\Delta m = Z m_p + (A - Z) m_n - M_{\\text{核}}"
        },
        {
          text: "E_B / A は質量数 A ≈ 56（鉄 ⁵⁶Fe 付近）で約 8.8 MeV の最大値をとる。軽い核（⁴He は突出して安定）や重い核（²³⁵U など）はそれより小さい。"
        },
        {
          text: "軽い核どうしが合体する「核融合」でも、重い核が 2 つに割れる「核分裂」でも、反応後の核の方が E_B / A が大きくなる（より安定になる）ため、差分のエネルギーが放出される。",
          math: "Q = \\sum E_{B,\\text{後}} - \\sum E_{B,\\text{前}} = (\\sum m_{\\text{前}} - \\sum m_{\\text{後}}) c^2 > 0"
        }
      ],
      example: {
        question: "核子 1 個あたりの結合エネルギーが重水素 ²H で 1.1 MeV、三重水素 ³H で 2.8 MeV、ヘリウム ⁴He で 7.1 MeV のとき、²H + ³H → ⁴He + n で放出されるエネルギーを求めよ（単独の中性子 n の結合エネルギーは 0）。",
        math: "E_{B,\\text{前}} = 2(1.1) + 3(2.8) = 10.6\\,\\mathrm{MeV}, \\quad E_{B,\\text{後}} = 4(7.1) = 28.4\\,\\mathrm{MeV} \\implies Q = 28.4 - 10.6 = 17.8\\,\\mathrm{MeV}",
        answer: "約 17.8 MeV"
      },
      related: ["physics-mass-defect-binding", "physics-nuclear-reactions-solar-energy", "physics-nuclear-balance-particles", "physics-half-life"],
      curriculumNote: "「なぜ核融合と核分裂のどちらからもエネルギーが出るのか」を 1 枚のグラフで統一的に理解できる原子核物理の要。"
    }
  );
}

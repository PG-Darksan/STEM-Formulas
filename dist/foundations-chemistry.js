"use strict";
{
  const tex = String.raw;
  (globalThis.FormulaData ??= []).push(
    {
      id: "chemistry-density",
      subject: "chemistry",
      level: "middle",
      course: "middle-1",
      unit: "身のまわりの物質（中学）",
      title: "密度の定義",
      formula: tex`d = \frac{m}{V}`,
      summary: "単位体積（1 cm³）あたりの質量を表す物質固有の量。同じ温度・圧力なら、大きさや形が変わっても純物質の密度は一定になる。",
      conditions: "d は密度 [g/cm³]、m は物質の質量 [g]、V は体積 [cm³]（V > 0）。温度や圧力によって体積が変わるため、同じ条件で比較する。",
      steps: [
        {
          text: "電子てんびんや上皿てんびんで物質の質量 m [g] を測定する。"
        },
        {
          text: "定規による計算、またはメスシリンダーの水面の増加量から体積 V [cm³]（1 mL = 1 cm³）を求める。"
        },
        {
          text: "質量を体積で割って 1 cm³ あたりの質量を求め、既知の物質の密度表と照合して物質を区別する。",
          math: tex`d = \frac{m}{V}, \qquad m = dV, \qquad V = \frac{m}{d}`
        }
      ],
      example: {
        question: "ある金属片の質量が 54.0 g、水を入れたメスシリンダーに沈めたときの水面の増加量が 20.0 cm³ であった。この金属の密度を求め、アルミニウム（2.70 g/cm³）か鉄（7.87 g/cm³）かを判定せよ。",
        math: tex`d = \frac{54.0\,\mathrm{g}}{20.0\,\mathrm{cm^3}} = 2.70\,\mathrm{g/cm^3}`,
        answer: "密度は 2.70 g/cm³ であり、アルミニウムと判定できる。"
      },
      keywords: "密度 質量 体積 g/cm3 メスシリンダー アルミニウム 鉄 物質の区別 浮き沈み"
    },
    {
      id: "chemistry-mass-percent",
      subject: "chemistry",
      level: "middle",
      course: "middle-1",
      unit: "身のまわりの物質（中学）",
      title: "質量パーセント濃度",
      formula: tex`w = \frac{m_{\text{溶質}}}{m_{\text{溶液}}} \times 100 = \frac{m_{\text{溶質}}}{m_{\text{溶媒}} + m_{\text{溶質}}} \times 100`,
      summary: "溶液全体の質量に対して、溶けている溶質の質量が何％を占めるかを表す濃度。分母は溶媒だけでなく「溶媒＋溶質」の溶液全体の質量である点に注意する。",
      conditions: "w は質量パーセント濃度 [%]、m_溶質 は溶質の質量 [g]、m_溶媒 は溶媒（水など）の質量 [g]、m_溶液 = m_溶媒 + m_溶質 > 0。",
      steps: [
        {
          text: "溶質（溶けている物質）の質量と溶媒（溶かしている液体）の質量を区別し、足し合わせて溶液全体の質量を求める。",
          math: tex`m_{\text{溶液}} = m_{\text{溶媒}} + m_{\text{溶質}}`
        },
        {
          text: "溶液全体に対する溶質の割合に 100 を掛けて百分率 [%] にする。",
          math: tex`w = \frac{m_{\text{溶質}}}{m_{\text{溶媒}} + m_{\text{溶質}}} \times 100`
        },
        {
          text: "濃度 w と溶液の質量から溶質の質量を求めるときは、式を変形して用いる。",
          math: tex`m_{\text{溶質}} = m_{\text{溶液}} \times \frac{w}{100}`
        }
      ],
      example: {
        question: "水 170 g に塩化ナトリウム 30 g を完全に溶かした水溶液の質量パーセント濃度を求めよ。また、この水溶液 80 g に含まれる塩化ナトリウムの質量は何 g か。",
        math: tex`\begin{aligned}
m_{\text{溶液}} &= 170 + 30 = 200\,\mathrm{g}, \qquad w = \frac{30}{200} \times 100 = 15\% \\
m_{\text{溶質}} &= 80 \times \frac{15}{100} = 12\,\mathrm{g}
\end{aligned}`,
        answer: "質量パーセント濃度は 15%、80 g 中の塩化ナトリウムは 12 g。"
      },
      keywords: "質量パーセント濃度 溶質 溶媒 溶液 水溶液 百分率 食塩水 濃度計算"
    },
    {
      id: "chemistry-solubility",
      subject: "chemistry",
      level: "middle",
      course: "middle-1",
      unit: "身のまわりの物質（中学）",
      title: "溶解度と再結晶の析出量",
      formula: tex`\frac{m_{\text{溶質}}}{m_{\text{水}}} = \frac{S}{100}, \qquad m_{\text{析出}} = m_{\text{溶質}} - m_{\text{水}} \times \frac{S'}{100}`,
      summary: "水 100 g に溶ける溶質の最大質量を溶解度といい、飽和水溶液では水と溶質の質量比が 100 : S になる。冷却して溶解度が下がると、溶けきれなくなった分が結晶として析出する。",
      conditions: "S は冷却前（または一定温度）の溶解度 [g / 水 100 g]、S' は冷却後の温度での溶解度 [g / 水 100 g]、m_水 は溶媒の水の質量 [g]。飽和水溶液の質量パーセント濃度は 100S / (100 + S) である。",
      steps: [
        {
          text: "一定温度の水 m_水 [g] に溶ける最大量（飽和溶質量）は、水 100 g に対する溶解度 S との比例関係で求める。",
          math: tex`m_{\text{飽和}} = m_{\text{水}} \times \frac{S}{100}`
        },
        {
          text: "飽和水溶液の質量は (100 + S) に比例するため、溶液全体の質量から溶質量を求めるときは比 S : (100 + S) を使う。",
          math: tex`w_{\text{飽和}} = \frac{S}{100 + S} \times 100`
        },
        {
          text: "冷却後の温度で水 m_水 [g] に溶け残れる最大量を求め、もともと溶けていた溶質量から差し引いて析出量（再結晶量）を得る。",
          math: tex`m_{\text{析出}} = m_{\text{溶質}} - m_{\text{水}} \times \frac{S'}{100}`
        }
      ],
      example: {
        question: "硝酸カリウムの溶解度は 60 ℃ で 110 g（水 100 g あたり）、20 ℃ で 32 g（水 100 g あたり）である。60 ℃ の水 50 g に硝酸カリウム 50 g を溶かし、20 ℃ まで冷却したとき、結晶は何 g 析出するか。",
        math: tex`\begin{aligned}
m_{60^\circ\mathrm{C},\max} &= 50 \times \frac{110}{100} = 55\,\mathrm{g} \ge 50\,\mathrm{g}\text{（全量溶解）} \\
m_{20^\circ\mathrm{C},\max} &= 50 \times \frac{32}{100} = 16\,\mathrm{g}, \qquad m_{\text{析出}} = 50 - 16 = 34\,\mathrm{g}
\end{aligned}`,
        answer: "34 g の硝酸カリウムの結晶が析出する。"
      },
      keywords: "溶解度 溶解度曲線 飽和水溶液 再結晶 析出量 硝酸カリウム 塩化ナトリウム 冷却"
    },
    {
      id: "chemistry-balancing-equation",
      subject: "chemistry",
      level: "middle",
      course: "middle-2",
      unit: "化学変化と質量（中学）",
      title: "化学反応式の係数合わせ（原子数の保存）",
      formula: tex`\sum_{\text{反応物}} \nu_i N_{i, X} = \sum_{\text{生成物}} \nu_j N_{j, X} \quad (\text{各元素 } X \text{ について成立})`,
      summary: "化学変化では原子が新しく生まれたり消えたりせず、組み合わせが変わるだけである。左辺と右辺で各元素の原子の総数が等しくなるよう、化学式の前の係数だけを調整する。",
      conditions: "ν_i, ν_j は最も簡単な正の整数比（係数 1 は省略）。N_{i, X} は 1 単位の化学式中に含まれる元素 X の原子数。化学式中の右下の添字は物質の種類が変わるため決して書き換えない。",
      steps: [
        {
          text: "反応物（左辺）と生成物（右辺）の正しい化学式を矢印（→）で結んで書く。"
        },
        {
          text: "両辺の各元素の原子数を数え、原子数が一致していない元素について化学式の前の係数（整数）を調整する。"
        },
        {
          text: "係数が分数になった場合は全体に最小公倍数を掛けて最も簡単な整数比にし、すべての元素で左辺と右辺の原子数が一致することを確かめる。",
          math: tex`2\mathrm{H_2} + \mathrm{O_2} \longrightarrow 2\mathrm{H_2O} \quad (\mathrm{H}: 4 = 4,\ \mathrm{O}: 2 = 2)`
        }
      ],
      example: {
        question: "メタン（CH₄）が酸素（O₂）と完全に燃焼して二酸化炭素（CO₂）と水（H₂O）ができる化学反応式の係数を求めよ。",
        math: tex`\begin{aligned}
\mathrm{C}:\ & 1 = 1 \implies \mathrm{CH_4},\ \mathrm{CO_2}\text{ の係数を } 1 \\
\mathrm{H}:\ & 4 = 2 \times 2 \implies \mathrm{H_2O}\text{ の係数を } 2 \\
\mathrm{O}:\ & \text{右辺は } 2 + 2 \times 1 = 4 \implies \mathrm{O_2}\text{ の係数を } 2 \\
&\therefore\ \mathrm{CH_4} + 2\mathrm{O_2} \longrightarrow \mathrm{CO_2} + 2\mathrm{H_2O}
\end{aligned}`,
        answer: "CH₄ + 2O₂ → CO₂ + 2H₂O"
      },
      keywords: "化学反応式 係数合わせ 原子数保存 化学式 反応物 生成物 燃焼 化合 分解"
    },
    {
      id: "chemistry-mass-conservation",
      subject: "chemistry",
      level: "middle",
      course: "middle-2",
      unit: "化学変化と質量（中学）",
      title: "質量保存の法則",
      formula: tex`\sum m_{\text{反応前}} = \sum m_{\text{反応後}}`,
      summary: "化学変化の前後では原子の種類と総数が変わらないため、反応に関係したすべての物質の質量の合計は等しくなる。",
      conditions: "気体が発生する反応や空気中の酸素と結びつく反応では、気体が出入りしない密閉容器で測定するか、発生・吸収した気体の質量も含めて合計する必要がある。",
      steps: [
        {
          text: "化学反応に関わるすべての反応物（空気中の酸素を含む）と生成物（発生する気体を含む）を漏れなく列挙する。"
        },
        {
          text: "反応前の総質量と反応後の総質量を等号で結ぶ。",
          math: tex`m_{\text{反応物1}} + m_{\text{反応物2}} = m_{\text{生成物1}} + m_{\text{生成物2}}`
        },
        {
          text: "開放容器で質量が減った場合は逃げた気体の質量、質量が増えた場合は空気中から結びついた酸素などの気体の質量とみなす。",
          math: tex`m_{\text{発生気体}} = m_{\text{反応前}} - m_{\text{反応後（開放）}}`
        }
      ],
      example: {
        question: "炭酸水素ナトリウムと薄い塩酸を入れた容器全体の質量が 125.0 g であった。ふたを開けたまま混ぜて完全に反応させたところ、容器全体の質量は 123.9 g になった。発生して空気中に逃げた二酸化炭素の質量は何 g か。",
        math: tex`m_{\mathrm{CO_2}} = 125.0\,\mathrm{g} - 123.9\,\mathrm{g} = 1.1\,\mathrm{g}`,
        answer: "1.1 g"
      },
      keywords: "質量保存の法則 ラボアジエ 密閉容器 開放容器 気体発生 沈殿 炭酸水素ナトリウム 酸化"
    },
    {
      id: "chemistry-definite-proportions",
      subject: "chemistry",
      level: "middle",
      course: "middle-2",
      unit: "化学変化と質量（中学）",
      title: "定比例の法則（反応する物質の質量比）",
      formula: tex`m_{\mathrm{A}} : m_{\mathrm{B}} : m_{\mathrm{AB}} = a : b : (a + b)`,
      summary: "一定量の物質と過不足なく反応するもう一方の物質の質量には、物質の組み合わせごとに決まった簡単な整数比がある。",
      conditions: "m_A, m_B はちょうど過不足なく反応する物質 A, B の質量、m_AB = m_A + m_B は生成物の質量。一方を過剰に加えたときは、少ない側がすべて反応したところで反応が止まり、過剰分は未反応のまま残る。",
      steps: [
        {
          text: "代表的な金属の酸化では、銅 : 酸素 : 酸化銅 ＝ 4 : 1 : 5、マグネシウム : 酸素 : 酸化マグネシウム ＝ 3 : 2 : 5 の質量比が成り立つ。",
          math: tex`\mathrm{Cu} : \mathrm{O} : \mathrm{CuO} = 4 : 1 : 5, \qquad \mathrm{Mg} : \mathrm{O} : \mathrm{MgO} = 3 : 2 : 5`
        },
        {
          text: "反応する質量比を用いて比例式を立て、結びつく酸素や生成する酸化物の質量を計算する。"
        },
        {
          text: "加熱が不十分で未反応の金属が残っている場合は、増加した質量を結びついた酸素の質量とみなして、反応済みの金属量を逆算する。"
        }
      ],
      example: {
        question: "銅粉 2.0 g を空気中で十分に加熱してすべて酸化銅（CuO）にした。結びついた酸素の質量と、できた酸化銅の質量を求めよ。（銅 : 酸素 ＝ 4 : 1 とする）",
        math: tex`2.0 : m_{\mathrm{O}} = 4 : 1 \implies m_{\mathrm{O}} = 0.50\,\mathrm{g}, \qquad m_{\mathrm{CuO}} = 2.0 + 0.50 = 2.5\,\mathrm{g}`,
        answer: "結びついた酸素は 0.50 g、できた酸化銅は 2.5 g。"
      },
      keywords: "定比例の法則 質量比 銅 酸化銅 マグネシウム 酸化マグネシウム 4:1:5 3:2:5 未反応"
    },
    {
      id: "chemistry-ionic-compound",
      subject: "chemistry",
      level: "middle",
      course: "middle-3",
      unit: "原子・分子・イオン（中学）",
      title: "電離式とイオンの電荷のつり合い",
      formula: tex`\mathrm{A}_x\mathrm{B}_y \longrightarrow x\,\mathrm{A}^{m+} + y\,\mathrm{B}^{n-}, \qquad xm = yn`,
      summary: "電解質が水に溶けて陽イオンと陰イオンに分かれる変化を電離という。イオンからなる化合物全体では電気的に中性になるよう、陽イオンの正電荷の総和と陰イオンの負電荷の総和が必ず等しくなる。",
      conditions: "A^{m+} は m 価の陽イオン、B^{n-} は n 価の陰イオン、x, y は最も簡単な正の整数比（電荷の総和 xm = yn）。",
      steps: [
        {
          text: "陽イオンの価数 m と陰イオンの価数 n を確認する（例：Cu²⁺ は 2+、Cl⁻ は 1−）。"
        },
        {
          text: "正電荷の合計 xm と負電荷の合計 yn が等しくなる最も簡単な整数比 x : y を決めて組成式を作る。",
          math: tex`\mathrm{Cu^{2+}}\text{（}2+\text{）と }\mathrm{Cl^-}\text{（}1-\text{）} \implies 1 \times 2 = 2 \times 1 \implies \mathrm{CuCl_2}`
        },
        {
          text: "電解質が水中で分かれる様子を、右辺の総電荷が 0 になるように電離式で表す。",
          math: tex`\mathrm{CuCl_2} \longrightarrow \mathrm{Cu^{2+}} + 2\mathrm{Cl^-}`
        }
      ],
      example: {
        question: "水酸化バリウム（Ba(OH)₂）が水に溶けて電離する様子を電離式で表し、Ba(OH)₂ 1 単位から生じる陽イオンと陰イオンの個数比と電荷のつり合いを確認せよ。",
        math: tex`\mathrm{Ba(OH)_2} \longrightarrow \mathrm{Ba^{2+}} + 2\mathrm{OH^-}, \qquad (+2) \times 1 + (-1) \times 2 = 0`,
        answer: "Ba(OH)₂ → Ba²⁺ + 2OH⁻（陽イオン : 陰イオン ＝ 1 : 2 で総電荷 0）。"
      },
      keywords: "電離 電離式 電解質 非電解質 陽イオン 陰イオン 電荷のつり合い 電気的中性 組成式"
    },
    {
      id: "chemistry-ionic-neutralization",
      subject: "chemistry",
      level: "middle",
      course: "middle-3",
      unit: "原子・分子・イオン（中学）",
      title: "中和のイオン反応式と塩の生成",
      formula: tex`\mathrm{H^+} + \mathrm{OH^-} \longrightarrow \mathrm{H_2O}`,
      summary: "酸の水溶液とアルカリの水溶液を混ぜると、酸の水素イオン H⁺ とアルカリの水酸化物イオン OH⁻ が 1 : 1 で結びついて水ができ、たがいの性質を打ち消し合う。残った陰イオンと陽イオンの組み合わせが塩（えん）になる。",
      conditions: "酸とアルカリがちょうど過不足なく中和したとき、加えた H⁺ の個数と OH⁻ の個数が等しい。水中に残るイオン（Na⁺, Cl⁻ など）と、水に溶けにくい塩として沈殿するイオン（BaSO₄ など）を区別する。",
      steps: [
        {
          text: "酸とアルカリの電離式をそれぞれ書き、生じる H⁺ と OH⁻ の個数を確認する。",
          math: tex`\mathrm{HCl} \longrightarrow \mathrm{H^+} + \mathrm{Cl^-}, \qquad \mathrm{NaOH} \longrightarrow \mathrm{Na^+} + \mathrm{OH^-}`
        },
        {
          text: "H⁺ と OH⁻ が 1 個ずつ結びついて水分子 H₂O を作るため、中和反応の本質は酸・アルカリの種類によらず同じ式になる。",
          math: tex`\mathrm{H^+} + \mathrm{OH^-} \longrightarrow \mathrm{H_2O}`
        },
        {
          text: "酸の陰イオンとアルカリの陽イオンを電荷がつり合うように組み合わせて塩の化学式を書き、全体の化学反応式を完成させる。",
          math: tex`\mathrm{HCl} + \mathrm{NaOH} \longrightarrow \mathrm{NaCl} + \mathrm{H_2O}`
        }
      ],
      example: {
        question: "薄い硫酸（H₂SO₄）と水酸化バリウム水溶液（Ba(OH)₂）をちょうど中和させたときの化学反応式を書き、水溶液中に残るイオンがどうなるか答えよ。",
        math: tex`\begin{aligned}
\mathrm{H_2SO_4} + \mathrm{Ba(OH)_2} &\longrightarrow \mathrm{BaSO_4} + 2\mathrm{H_2O} \\
(2\mathrm{H^+} + 2\mathrm{OH^-} &\longrightarrow 2\mathrm{H_2O},\quad \mathrm{Ba^{2+}} + \mathrm{SO_4^{2-}} \longrightarrow \mathrm{BaSO_4}\text{（白色沈殿）})
\end{aligned}`,
        answer: "H₂SO₄ + Ba(OH)₂ → BaSO₄ + 2H₂O。水と白色沈殿の硫酸バリウムが生じるため、ちょうど中和した点では水溶液中のイオンがほとんどなくなり電流が流れにくくなる。"
      },
      keywords: "中和 イオン反応式 水素イオン 水酸化物イオン 塩 酸 アルカリ 塩酸 水酸化ナトリウム 硫酸 水酸化バリウム"
    }
  );
}

"use strict";
{
  const tex = String.raw;
  (globalThis.FormulaData ??= []).push(
    // ==================== 物理基礎：運動の表し方と法則（7件） ====================
    {
      id: "physics-measurement-unit-slope",
      subject: "physics",
      level: "high",
      course: "physics-basic",
      unit: "運動の表し方と法則",
      title: "有効数字の計算とグラフの傾き・面積",
      formula: tex`a = \frac{\Delta y}{\Delta x}, \qquad [\text{傾き}] = \frac{[y]}{[x]}, \qquad [\text{面積}] = [y]\cdot[x]`,
      summary: "測定値は有効数字の桁数をそろえて a × 10ⁿ の形で表し、物理グラフの傾き（単位の商）と横軸と囲む面積（単位の積）から新たな物理量を読み取る。",
      conditions: "有効数字は 1 ≦ a < 10 の科学表記 a × 10ⁿ で表す。乗除では有効数字の桁数が最も少ない値に桁数を合わせ、加減では末位の位が最も高い値に合わせる（途中計算は 1 桁多く残し最後に四捨五入）。SI 基本単位（m, s, kg など）に統一し、たとえば v-t グラフでは傾きが加速度（(m/s)/s = m/s²）、面積が変位（(m/s)·s = m）を表す。",
      steps: [
        {
          text: "測定値の有効数字の桁数を確認する（先頭の 0 は数えず、小数部の末尾の 0 は数える：例 0.0420 は 3 桁で 4.20 × 10⁻²）。"
        },
        {
          text: "乗除では桁数の最小値に、加減では末位の最も大きい位に最終結果を丸める。"
        },
        {
          text: "グラフの傾き Δy/Δx は縦軸単位÷横軸単位、横軸と囲む面積は縦軸単位×横軸単位の次元をもつ物理量に対応する。",
          math: tex`\text{傾き} = \frac{\Delta y}{\Delta x}, \qquad \text{面積（台形）} = \frac{1}{2}(y_1 + y_2)\Delta x`
        }
      ],
      example: {
        question: "横軸が時間 t〔s〕、縦軸が速度 v〔m/s〕の直線グラフが、(t, v) = (0.0, 2.0) と (4.0, 10.0) を通っている。この間の加速度（傾き）と移動距離（面積）を有効数字 2 桁で求めよ。",
        math: tex`\begin{aligned} a &= \frac{10.0 - 2.0}{4.0 - 0.0} = \frac{8.0}{4.0} = 2.0\text{ m/s}^2 \\ x &= \frac{1}{2}(2.0 + 10.0) \times 4.0 = 24\text{ m} = 2.4 \times 10^1\text{ m} \end{aligned}`,
        answer: "加速度 2.0 m/s²、移動距離 24 m（2.4 × 10¹ m）"
      },
      keywords: "有効数字 測定 科学表記 SI単位 グラフの傾き グラフの面積 v-tグラフ x-tグラフ 次元"
    },
    {
      id: "physics-relative-velocity",
      subject: "physics",
      level: "high",
      course: "physics-basic",
      unit: "運動の表し方と法則",
      title: "合成速度と相対速度",
      formula: tex`v_{\text{合成}} = v_1 + v_2, \qquad v_{AB} = v_B - v_A`,
      summary: "動く媒質上の物体の合成速度は 2 つの速度の和で表され、観測者 A から見た相手 B の相対速度は「相手の速度 − 観測者の速度」で求められる。",
      conditions: "v₁, v₂, v_A, v_B, v_{AB} は一直線上の速度（m/s）。あらかじめ正の向きを 1 つ定め、正の向きの運動は ＋、逆向きの運動は − の符号を付けて代入する。v_{AB} は「A に対する B の相対速度（A から見た B の速度）」。平面運動ではベクトル和・ベクトル差を用いる。古典力学の低速運動（光速より十分遅い速度）を前提とする。",
      steps: [
        {
          text: "運動する直線に沿って正の向きを定め、各物体の速度を符号付きで表す。"
        },
        {
          text: "川の流れに乗る船のように動く媒質上の運動では、静止系から見た合成速度は 2 つの速度の和になる。",
          math: tex`v_{\text{合成}} = v_{\text{船}} + v_{\text{川}}`
        },
        {
          text: "観測者 A から見た相手 B の相対速度は、相手 B の速度から自分 A の速度を引く。",
          math: tex`v_{AB} = v_B - v_A`
        }
      ],
      example: {
        question: "東向きを正とする。東向きに 15 m/s で走る車 A と、西向きに 10 m/s で走る車 B がすれ違うとき、車 A から見た車 B の相対速度を求めよ。",
        math: tex`v_A = +15\text{ m/s}, \quad v_B = -10\text{ m/s} \implies v_{AB} = v_B - v_A = -10 - 15 = -25\text{ m/s}`,
        answer: "西向きに 25 m/s（−25 m/s）"
      },
      keywords: "相対速度 合成速度 速度の合成 座標軸 正の向き 符号 すれ違い"
    },
    {
      id: "physics-uniform-acceleration",
      subject: "physics",
      level: "high",
      course: "physics-basic",
      unit: "運動の表し方と法則",
      title: "等加速度直線運動の3公式",
      formula: tex`v = v_0 + a t, \qquad x = v_0 t + \frac{1}{2} a t^2, \qquad v^2 - v_0^2 = 2 a x`,
      summary: "一直線上を一定の加速度 a で運動するとき、時刻 t での速度 v と変位 x は初速度 v₀ と加速度 a を用いた 3 つの公式で表される。",
      conditions: "v₀ は初速度（m/s）、v は時刻 t（s、t ≧ 0）における速度（m/s）、a は一定の加速度（m/s²）、x は時刻 0 からの変位（m）。直線上に正の向きを定め、速度・加速度・変位はすべて符号付きで代入する（減速は進行方向と逆符号の加速度）。加速度が途中で変化する場合は区間ごとに分けて適用する。",
      steps: [
        {
          text: "一定の加速度の定義 a = (v − v₀)/t を変形すると、第 1 公式が得られる。",
          math: tex`a = \frac{v - v_0}{t} \implies v = v_0 + a t`
        },
        {
          text: "v-t グラフの時刻 0 から t までの台形の面積が変位 x を表すことから、第 2 公式が得られる。",
          math: tex`x = \frac{1}{2}(v_0 + v) t = \frac{1}{2}(2 v_0 + a t) t = v_0 t + \frac{1}{2} a t^2`
        },
        {
          text: "第 1 公式から t = (v − v₀)/a を求めて第 2 公式に代入し t を消去すると、第 3 公式が得られる。",
          math: tex`x = \frac{v_0 + v}{2} \cdot \frac{v - v_0}{a} \implies v^2 - v_0^2 = 2 a x`
        }
      ],
      example: {
        question: "初速度 4.0 m/s で東向きに走る自転車が、東向きに 2.0 m/s² の一定の加速度で 5.0 秒間加速した。5.0 秒後の速度と、この間に進んだ距離を求めよ。",
        math: tex`\begin{aligned} v &= 4.0 + 2.0 \times 5.0 = 14\text{ m/s} \\ x &= 4.0 \times 5.0 + \frac{1}{2} \times 2.0 \times 5.0^2 = 20 + 25 = 45\text{ m} \end{aligned}`,
        answer: "速度 14 m/s（東向き）、移動距離 45 m"
      },
      keywords: "等加速度直線運動 加速度 初速度 変位 v-tグラフ 3公式 減速 制動距離"
    },
    {
      id: "physics-vertical-free-fall",
      subject: "physics",
      level: "high",
      course: "physics-basic",
      unit: "運動の表し方と法則",
      title: "自由落下・鉛直投げ下ろし・鉛直投げ上げ",
      formula: tex`\begin{aligned} \text{自由落下（下向き正）}:\;& v = g t, \quad y = \frac{1}{2} g t^2, \quad v^2 = 2 g y \\ \text{鉛直投げ上げ（上向き正）}:\;& v = v_0 - g t, \quad y = v_0 t - \frac{1}{2} g t^2, \quad v^2 - v_0^2 = -2 g y \end{aligned}`,
      summary: "空気抵抗を無視すると、重力だけを受けて落下・上昇する物体は質量によらず一定の重力加速度 g（約 9.8 m/s²）の等加速度直線運動をする。",
      conditions: "g は重力加速度の大きさ（m/s²、地表付近では約 9.8 m/s²）、v₀ は初速度の大きさ（m/s、v₀ ≧ 0）、t は経過時間（s、t ≧ 0）、y は出発点からの鉛直変位（m）。自由落下・投げ下ろしでは鉛直下向きを正（a = +g）、鉛直投げ上げでは鉛直上向きを正（a = −g）にとる。空気抵抗と高度による g の変化を無視した理想的な真空中の運動を前提とする。",
      steps: [
        {
          text: "等加速度直線運動の 3 公式で鉛直下向きを正とし v₀ = 0, a = +g とおくと自由落下の式、初速度 v₀ を残すと鉛直投げ下ろしの式が得られる。",
          math: tex`v = v_0 + g t, \qquad y = v_0 t + \frac{1}{2} g t^2`
        },
        {
          text: "鉛直投げ上げでは鉛直上向きを正にとるため加速度は a = −g となる。最高点では速度 v = 0 となるので、到達時間と最高点の高さが求まる。",
          math: tex`v = 0 \implies t_{\text{上}} = \frac{v_0}{g}, \qquad H = \frac{v_0^2}{2 g}`
        },
        {
          text: "元の高さ（y = 0）に戻る時刻は t = 2v₀/g であり、そのときの速度は v = −v₀（投げ上げたときと同じ速さで下向き）となる対称性をもつ。"
        }
      ],
      example: {
        question: "地上から初速度 19.6 m/s で小球を真上に投げ上げた（g = 9.8 m/s²、空気抵抗は無視）。最高点に達するまでの時間と最高点の高さ、および再び地上に戻るまでの時間を求めよ。",
        math: tex`\begin{aligned} t_{\text{上}} &= \frac{v_0}{g} = \frac{19.6}{9.8} = 2.0\text{ s} \\ H &= \frac{v_0^2}{2 g} = \frac{19.6^2}{2 \times 9.8} = 19.6\text{ m} \\ t_{\text{戻}} &= 2 t_{\text{上}} = 4.0\text{ s} \end{aligned}`,
        answer: "最高点までの時間 2.0 s、最高点の高さ 19.6 m、地上に戻るまでの時間 4.0 s"
      },
      keywords: "自由落下 鉛直投げ上げ 鉛直投げ下ろし 落体 重力加速度 g 最高点 対称性"
    },
    {
      id: "physics-basic-fluid-pressure",
      subject: "physics",
      level: "high",
      course: "physics-basic",
      unit: "運動の表し方と法則",
      title: "静止流体中の圧力（水圧）と浮力の公式",
      formula: tex`p = p_0 + \rho g h, \qquad F_{\text{浮}} = \rho V g`,
      summary: "密度 ρ の静止流体中では深さ h の圧力は水面の大気圧 p₀ に ρgh を加えた値となり、流体中の物体が受ける浮力は押しのけた流体の重さ ρVg に等しい。",
      conditions: "p は深さ h（m、h ≧ 0）における圧力（Pa）、p₀ は液面の大気圧（Pa、標準大気圧は約 1.013 × 10⁵ Pa）、ρ（ロー）は流体の密度（kg/m³、水は約 1.0 × 10³ kg/m³）、g は重力加速度の大きさ（m/s²、約 9.8 m/s²）、F_浮 は浮力（N、鉛直上向き）、V は物体が流体中に沈んでいる部分の体積（m³）。非圧縮性で密度一様な静止流体を前提とする。",
      steps: [
        {
          text: "断面積 S、深さ h の水柱の質量は ρSh、重さは ρShg である。水柱の力のつり合いから深さ h の圧力 p が得られる。",
          math: tex`p S = p_0 S + \rho S h g \implies p = p_0 + \rho g h`
        },
        {
          text: "断面積 S、高さ l の直方体を上面の深さ h₁、下面の深さ h₂ = h₁ + l に沈めると、上下の面が受ける力の差が浮力になる。",
          math: tex`F_{\text{浮}} = (p_0 + \rho g h_2) S - (p_0 + \rho g h_1) S = \rho g (h_2 - h_1) S = \rho V g`
        },
        {
          text: "物体が液面に浮かんで静止するときは、物体全体の重さ mg と沈んだ部分の体積 V_沈 による浮力 ρ V_沈 g がつり合う。"
        }
      ],
      example: {
        question: "密度 ρ = 1.0 × 10³ kg/m³ の水中に、体積 V = 2.0 × 10⁻⁴ m³（200 cm³）、質量 0.50 kg の金属ブロックを完全に沈めて糸でつるした（g = 9.8 m/s²）。ブロックが受ける浮力と、糸の張力を求めよ。",
        math: tex`\begin{aligned} F_{\text{浮}} &= \rho V g = (1.0 \times 10^3) \times (2.0 \times 10^{-4}) \times 9.8 = 1.96\text{ N} \approx 2.0\text{ N} \\ T &= m g - F_{\text{浮}} = 0.50 \times 9.8 - 1.96 = 4.9 - 1.96 = 2.94\text{ N} \approx 2.9\text{ N} \end{aligned}`,
        answer: "浮力 2.0 N（1.96 N）、糸の張力 2.9 N（2.94 N）"
      },
      keywords: "水圧 流体圧 大気圧 浮力 アルキメデスの原理 ρgh ρVg 力のつり合い 密度"
    },
    {
      id: "physics-newton-second-law",
      subject: "physics",
      level: "high",
      course: "physics-basic",
      unit: "運動の表し方と法則",
      title: "ニュートンの運動の法則（運動方程式）",
      formula: tex`m a = F`,
      summary: "質量 m の物体に生じる加速度 a は、その物体にはたらくすべての力の合力 F に比例し、質量 m に反比例する（運動の第二法則）。",
      conditions: "m は物体の質量（kg、m > 0）、a は加速度（m/s²）、F は注目物体だけにはたらくすべての力の合力（N）。正の向き（通常は加速度の向き）を定め、正の向きの力は ＋、逆向きの力は − として F を構成する。慣性系（静止または等速直線運動する座標系）を前提とする。合力 F = 0 ならば a = 0（慣性の法則：第一法則）。",
      steps: [
        {
          text: "注目する物体を 1 つ決め、その物体にはたらく力（重力・垂直抗力・張力・摩擦力など）を漏れなく図示する。"
        },
        {
          text: "扱いやすい向きを正にとり、力を座標軸方向に分解して合力 F と加速度 a を符号付きで表す。"
        },
        {
          text: "運動方程式 ma = F を立てる。糸や接触で結ばれた複数物体では物体ごとに式を立て、連立して加速度と内力（張力・垂直抗力）を求める。",
          math: tex`a = \frac{F}{m}`
        }
      ],
      example: {
        question: "なめらかな水平面上で質量 2.0 kg の物体 A と 3.0 kg の物体 B を軽い糸で結び、B を右向きに 15 N の力で引いた。全体の加速度 a と糸の張力 T を求めよ。",
        math: tex`\begin{aligned} \text{A}:\;& 2.0\, a = T, \qquad \text{B}:\; 3.0\, a = 15 - T \\ \text{2式の和}:\;& (2.0 + 3.0)\, a = 15 \implies a = \frac{15}{5.0} = 3.0\text{ m/s}^2 \\ T &= 2.0 \times 3.0 = 6.0\text{ N} \end{aligned}`,
        answer: "加速度 3.0 m/s²（右向き）、糸の張力 6.0 N"
      },
      keywords: "運動方程式 ニュートンの運動の法則 第二法則 ma=F 合力 質量 加速度 張力 2物体"
    },
    {
      id: "physics-friction-threshold",
      subject: "physics",
      level: "high",
      course: "physics-basic",
      unit: "運動の表し方と法則",
      title: "静止摩擦力・最大摩擦力・動摩擦力",
      formula: tex`f \leqq F_0 = \mu N, \qquad f' = \mu' N`,
      summary: "あらい面上の物体にはたらく静止摩擦力は外力とつり合う値 f（最大値 μN）をとり、すべり出した後の動摩擦力は速さによらず一定の大きさ μ'N となる。",
      conditions: "f は静止摩擦力（N、0 ≦ f ≦ μN）、F₀ は最大静止摩擦力（最大摩擦力、N）、f' は動摩擦力（N）、N は垂直抗力（N、N ≧ 0）、μ は静止摩擦係数、μ' は動摩擦係数（ともに無次元、一般に 0 < μ' < μ）。静止摩擦力は動こうとする向きと逆、動摩擦力はすべる向きと逆にはたらく。斜めから引く場合や斜面上では N ≠ mg となるため、必ず面に垂直な方向のつり合いから N を求める。",
      steps: [
        {
          text: "接触面に垂直な方向の力のつり合いから垂直抗力 N を求める（水平面で水平力のみなら N = mg、傾斜角 θ の斜面なら N = mg cosθ）。"
        },
        {
          text: "外力の面平行成分 F_外 と最大摩擦力 F₀ = μN を比較する。F_外 ≦ μN なら物体は静止し、静止摩擦力は μN ではなく外力と等しい f = F_外 である。",
          math: tex`F_{\text{外}} \leqq \mu N \implies \text{静止},\quad f = F_{\text{外}}`
        },
        {
          text: "F_外 > μN になるとすべり出し、以後は速度と逆向きに一定の動摩擦力 f' = μ'N がはたらくため、運動方程式で加速度を求める。",
          math: tex`m a = F_{\text{外}} - \mu' N`
        }
      ],
      example: {
        question: "あらい水平面上に置かれた質量 2.0 kg の箱（μ = 0.50、μ' = 0.25、g = 9.8 m/s²）を水平に引く。(1) 6.0 N で引いたときの静止摩擦力、(2) 14.7 N で引いたときの加速度をそれぞれ求めよ。",
        math: tex`\begin{aligned} N &= m g = 2.0 \times 9.8 = 19.6\text{ N}, \qquad F_0 = \mu N = 0.50 \times 19.6 = 9.8\text{ N} \\ (1)\;& 6.0\text{ N} < 9.8\text{ N} \implies \text{静止},\quad f = 6.0\text{ N} \\ (2)\;& 14.7\text{ N} > 9.8\text{ N} \implies \text{すべり出す},\quad f' = \mu' N = 0.25 \times 19.6 = 4.9\text{ N} \\ & 2.0\, a = 14.7 - 4.9 = 9.8 \implies a = 4.9\text{ m/s}^2 \end{aligned}`,
        answer: "(1) 静止摩擦力 6.0 N、(2) 加速度 4.9 m/s²"
      },
      keywords: "摩擦力 静止摩擦力 最大摩擦力 動摩擦力 静止摩擦係数 動摩擦係数 垂直抗力 μN"
    },

    // ==================== 物理基礎：仕事とエネルギー（4件） ====================
    {
      id: "physics-constant-force-work",
      subject: "physics",
      level: "high",
      course: "physics-basic",
      unit: "仕事とエネルギー",
      title: "斜めにはたらく一定の力の仕事と仕事率",
      formula: tex`W = F s \cos\theta, \qquad P = \frac{W}{t} = F v \cos\theta`,
      summary: "移動方向と角 θ をなす一定の力 F が距離 s の移動中にする仕事は移動方向成分 F cosθ と距離 s の積 F s cosθ であり、角 θ によって正・0・負の値をとる。",
      conditions: "W は仕事（J = N·m）、F は力の大きさ（N、F ≧ 0）、s は変位の大きさ（m、s ≧ 0）、θ は力の向きと変位の向きのなす角（0° ≦ θ ≦ 180°）、仕事率の単位は W = J/s。瞬時の仕事率の内積ではその時点の力と速度を用いる。0° ≦ θ < 90° で正の仕事、θ = 90° で仕事 0（垂直抗力や張力など）、90° < θ ≦ 180° で負の仕事（動摩擦力など）。力の大きさと向きが移動中つねに一定である場合を前提とする。",
      steps: [
        {
          text: "力 F を「移動方向に平行な成分 F cosθ」と「移動方向に垂直な成分 F sinθ」に分解する。"
        },
        {
          text: "垂直成分 F sinθ は移動方向に仕事をしないため、仕事は平行成分と距離の積になる。",
          math: tex`W = (F \cos\theta) s = F s \cos\theta`
        },
        {
          text: "動摩擦力のように移動と真逆（θ = 180°）にはたらく力は cos 180° = −1 となり負の仕事 W = −Fs をする。区間の平均仕事率は W/Δt。瞬時の仕事率はその時点での力と速度の内積である。",
          math: tex`W_{\text{逆向き}} = F s \cos 180^\circ = -F s`
        }
      ],
      example: {
        question: "水平な床の上の箱を、水平から上向きに 60° の角度をなす 20 N の力で 5.0 m 水平に引いた。この力が箱にした仕事は何 J か。また、この移動に 5.0 s かかったときの平均の仕事率は何 W か。",
        math: tex`\begin{aligned} W &= F s \cos 60^\circ = 20 \times 5.0 \times \frac{1}{2} = 50\text{ J} \\ P &= \frac{W}{t} = \frac{50}{5.0} = 10\text{ W} \end{aligned}`,
        answer: "仕事 50 J、平均の仕事率 10 W"
      },
      keywords: "仕事 Fscosθ 負の仕事 仕事が0 仕事率 ワット 成分分解 摩擦力"
    },
    {
      id: "physics-kinetic-energy",
      subject: "physics",
      level: "high",
      course: "physics-basic",
      unit: "仕事とエネルギー",
      title: "運動エネルギーと仕事の関係（エネルギー原理）",
      formula: tex`K = \frac{1}{2} m v^2, \qquad \Delta K = \frac{1}{2} m v^2 - \frac{1}{2} m v_0^2 = W_{\text{合}}`,
      summary: "質量 m、速さ v の物体がもつ運動エネルギーは (1/2)mv² であり、物体にはたらくすべての力がした仕事の和（合力の仕事）は運動エネルギーの変化に等しい。",
      conditions: "K は運動エネルギー（J = kg·m²/s²、K ≧ 0）、m は質量（kg、m > 0）、v₀・v は変化前・変化後の速さ（m/s）、W_合 は物体にはたらくすべての力の仕事の和（J、符号付き）。保存力だけでなく摩擦力や外力などの非保存力がはたらく場合でもつねに成り立つ。光速より十分遅い古典力学の質点モデルを前提とする。",
      steps: [
        {
          text: "一定の合力 F を受けて直線運動する物体について、運動方程式 ma = F と等加速度の式 v² − v₀² = 2ax を連立する。",
          math: tex`a = \frac{F}{m}, \qquad v^2 - v_0^2 = 2\left(\frac{F}{m}\right) x`
        },
        {
          text: "両辺に (1/2)m を掛けると、左辺が運動エネルギーの変化、右辺が合力の仕事 Fx になる。",
          math: tex`\frac{1}{2} m v^2 - \frac{1}{2} m v_0^2 = F x = W_{\text{合}}`
        },
        {
          text: "正の仕事をされると運動エネルギーが増加し、動摩擦力などの負の仕事をされると運動エネルギーが減少する。"
        }
      ],
      example: {
        question: "あらい水平面上を初速度 6.0 m/s で滑り出した質量 2.0 kg の物体が、大きさ 9.0 N の動摩擦力を受けて静止した。静止するまでに滑った距離 s を求めよ。",
        math: tex`\begin{aligned} \frac{1}{2} m v^2 - \frac{1}{2} m v_0^2 &= -f' s \\ 0 - \frac{1}{2} \times 2.0 \times 6.0^2 &= -9.0\, s \implies -36 = -9.0\, s \implies s = 4.0\text{ m} \end{aligned}`,
        answer: "4.0 m"
      },
      keywords: "運動エネルギー 仕事とエネルギー エネルギー原理 仕事の和 動摩擦力 制動距離 1/2mv²"
    },
    {
      id: "physics-mechanical-energy",
      subject: "physics",
      level: "high",
      course: "physics-basic",
      unit: "仕事とエネルギー",
      title: "重力による位置エネルギーと力学的エネルギー保存則",
      formula: tex`U = m g h, \qquad \frac{1}{2} m v^2 + m g h = \text{一定} \quad (\text{非保存力あり}:\; \Delta E = W_{\text{非保存}})`,
      summary: "重力や弾性力などの保存力だけが仕事をする（垂直抗力や張力の仕事が 0 の）とき、運動エネルギーと位置エネルギーの和（力学的エネルギー）はつねに一定に保たれる。",
      conditions: "U は重力による位置エネルギー（J）、m は質量（kg、m > 0）、g は重力加速度の大きさ（m/s²、約 9.8 m/s²）、h は任意に定めた基準面からの鉛直高さ（m、基準面より下なら負）、v は速さ（m/s）。摩擦や空気抵抗などの非保存力が仕事 W_非保存（符号付き）をするときは、力学的エネルギーの変化 E_後 − E_前 = W_非保存 が成り立つ。",
      steps: [
        {
          text: "高さの基準面（h = 0）を 1 つ決め、基準面から高さ h までゆっくり持ち上げる仕事として重力による位置エネルギーを定義する。",
          math: tex`U = m g h`
        },
        {
          text: "重力以外の力が仕事をしないとき（垂直抗力や糸の張力は運動方向に垂直で仕事 0）、重力の仕事 −(mgh₂ − mgh₁) を運動エネルギーの変化と等置する。",
          math: tex`\frac{1}{2} m v_2^2 - \frac{1}{2} m v_1^2 = -m g (h_2 - h_1)`
        },
        {
          text: "変化前を左辺、変化後を右辺に整理すると力学的エネルギー保存則が得られる。",
          math: tex`\frac{1}{2} m v_1^2 + m g h_1 = \frac{1}{2} m v_2^2 + m g h_2`
        }
      ],
      example: {
        question: "長さ 2.0 m の軽い糸につるした質量 0.50 kg のおもりを、最下点から高さ 0.40 m の位置で静かに放した（g = 9.8 m/s²、空気抵抗は無視）。最下点を通過するときの速さ v を求めよ。",
        math: tex`\begin{aligned} 0 + m g h &= \frac{1}{2} m v^2 + 0 \\ v &= \sqrt{2 g h} = \sqrt{2 \times 9.8 \times 0.40} = \sqrt{7.84} = 2.8\text{ m/s} \end{aligned}`,
        answer: "2.8 m/s"
      },
      keywords: "位置エネルギー mgh 力学的エネルギー保存則 保存力 非保存力 振り子 斜面 エネルギー保存"
    },
    {
      id: "physics-hooke-spring-energy",
      subject: "physics",
      level: "high",
      course: "physics-basic",
      unit: "仕事とエネルギー",
      title: "フックの法則と弾性力による位置エネルギー",
      formula: tex`F = k x, \qquad U_{\text{弾}} = \frac{1}{2} k x^2`,
      summary: "自然長から x だけ伸び縮みしたばねの弾性力の大きさは kx（フックの法則）であり、ばねに蓄えられる弾性力による位置エネルギーは (1/2)kx² である。",
      conditions: "F は弾性力の大きさ（N）、k はばね定数（N/m、k > 0）、x はばねの自然長からの伸びまたは縮み（m、自然長が基準 x = 0）、U_弾 は弾性力による位置エネルギー（J、つねに 0 以上）。弾性限界内で質量を無視できる理想ばねを前提とする。重力とばねが同時にはたらく鉛直ばねでは、自然長からの伸び縮み x を用いれば (1/2)mv² + mgh + (1/2)kx² = 一定 が成り立つ。",
      steps: [
        {
          text: "ばねを自然長（x = 0）から x までゆっくり伸ばすとき、必要な外力は F(x') = kx' と直線的に増加する。"
        },
        {
          text: "F-x グラフの原点から x までの三角形の面積が、ばねを伸ばす仕事＝弾性力による位置エネルギーになる。",
          math: tex`U_{\text{弾}} = \frac{1}{2} \times x \times (k x) = \frac{1}{2} k x^2`
        },
        {
          text: "摩擦のない水平面上でばねと物体が運動するとき、運動エネルギーと弾性エネルギーの和が保存される。",
          math: tex`\frac{1}{2} m v^2 + \frac{1}{2} k x^2 = \text{一定}`
        }
      ],
      example: {
        question: "ばね定数 k = 200 N/m の軽いばねを自然長から 0.10 m 縮め、先端に質量 0.50 kg の小球を当ててなめらかな水平面上で静かに放した。ばねが自然長に戻ったときの小球の速さ v を求めよ。",
        math: tex`\begin{aligned} \frac{1}{2} k x^2 &= \frac{1}{2} m v^2 \\ \frac{1}{2} \times 200 \times 0.10^2 &= \frac{1}{2} \times 0.50 \times v^2 \implies 1.0 = 0.25\, v^2 \implies v = 2.0\text{ m/s} \end{aligned}`,
        answer: "2.0 m/s"
      },
      keywords: "フックの法則 ばね定数 弾性力 弾性力による位置エネルギー 弾性エネルギー 自然長 1/2kx²"
    },

    // ==================== 物理基礎：熱と温度・比熱（4件） ====================
    {
      id: "physics-specific-heat",
      subject: "physics",
      level: "high",
      course: "physics-basic",
      unit: "熱と温度・比熱",
      title: "絶対温度・熱容量・比熱と熱量",
      formula: tex`T = t + 273, \qquad C = m c, \qquad Q = C \Delta T = m c \Delta T`,
      summary: "質量 m、比熱 c の物体の温度を ΔT だけ上げるのに必要な熱量は Q = mcΔT で表され、−273.15 ℃ を 0 K とする絶対温度 T とセルシウス温度 t は 1 目盛りの幅が等しい。",
      conditions: "T は絶対温度（K〔ケルビン〕、T ≧ 0）、t はセルシウス温度（℃、物理基礎では 273.15 を通常 273 と近似）、ΔT は温度変化（K または ℃、ΔT = Δt）。C は熱容量（J/K）、m は質量（g または kg、比熱の単位に合わせる）、c は比熱（J/(g·K) または J/(kg·K)、水は約 4.2 J/(g·K)）、Q は熱量（J）。加熱・冷却中に状態変化が起こらず、比熱 c が温度によらず一定とみなせる範囲を前提とする。",
      steps: [
        {
          text: "絶対温度 T〔K〕とセルシウス温度 t〔℃〕の換算では 273 を足し引きする。温度の「差」ΔT は K でも ℃ でも同じ値になる。",
          math: tex`T = t + 273, \qquad \Delta T = T_2 - T_1 = t_2 - t_1`
        },
        {
          text: "物質 1 g（または 1 kg）の温度を 1 K 上げる熱量が比熱 c なので、質量 m の物体全体の熱容量は C = mc である。"
        },
        {
          text: "温度を ΔT だけ変えるのに出入りする熱量 Q は、熱容量 C に温度変化 ΔT を掛けて求める。",
          math: tex`Q = C \Delta T = m c \Delta T`
        }
      ],
      example: {
        question: "比熱 0.90 J/(g·K) のアルミニウム 200 g を 20℃ から 70℃ まで温めるのに必要な熱量 Q は何 J か。また、20℃ と 70℃ はそれぞれ絶対温度で何 K か。",
        math: tex`\begin{aligned} T_1 &= 20 + 273 = 293\text{ K}, \qquad T_2 = 70 + 273 = 343\text{ K}, \qquad \Delta T = 50\text{ K} \\ Q &= m c \Delta T = 200\text{ g} \times 0.90\text{ J/(g}\cdot\text{K)} \times 50\text{ K} = 9.0 \times 10^3\text{ J} \end{aligned}`,
        answer: "熱量 9.0 × 10³ J（9.0 kJ）、絶対温度は 293 K と 343 K"
      },
      keywords: "絶対温度 ケルビン K 比熱 熱容量 熱量 Q=mcΔT 熱運動 絶対零度"
    },
    {
      id: "physics-thermal-equilibrium-calorimetry",
      subject: "physics",
      level: "high",
      course: "physics-basic",
      unit: "熱と温度・比熱",
      title: "熱量保存の法則（熱平衡・混合温度）",
      formula: tex`Q_{\text{失}} = Q_{\text{得}} \iff m_1 c_1 (t_1 - t) = m_2 c_2 (t - t_2)`,
      summary: "温度の異なる物体を接触させて外部との熱の出入りがないとき、高温物体が失った熱量と低温物体が得た熱量は等しく、やがて共通の平衡温度 t に達する。",
      conditions: "m₁, m₂ は高温・低温物体の質量（g または kg）、c₁, c₂ はそれぞれの比熱（J/(g·K) など、質量と単位を統一）、t₁, t₂ は初期温度（t₁ > t₂、℃ または K）、t は最終的な熱平衡温度（t₂ < t < t₁）。外部への熱の逃げがなく、容器の熱容量が無視できる（無視できない場合は低温側に C_容器(t − t₂) を加える）断熱系で、状態変化が起こらない場合を前提とする。",
      steps: [
        {
          text: "最終温度を t（t₂ < t < t₁）とおき、高温物体が失う熱量 Q_失 を正の値になるよう (t₁ − t) で表す。",
          math: tex`Q_{\text{失}} = m_1 c_1 (t_1 - t)`
        },
        {
          text: "低温物体（および必要なら容器）が得る熱量 Q_得 を正の値になるよう (t − t₂) で表す。",
          math: tex`Q_{\text{得}} = m_2 c_2 (t - t_2) \;\bigl(+\, C_{\text{容器}}(t - t_2)\bigr)`
        },
        {
          text: "熱量保存の法則 Q_失 = Q_得 を立て、t についての一次方程式を解く。"
        }
      ],
      example: {
        question: "20℃ の水 100 g（比熱 4.2 J/(g·K)）に、100℃ に熱した質量 250 g の金属球（比熱 0.42 J/(g·K)）を入れた。外部との熱の出入りがないとき、全体の最終温度 t は何℃ か。",
        math: tex`\begin{aligned} Q_{\text{失}} &= Q_{\text{得}} \\ 250 \times 0.42 \times (100 - t) &= 100 \times 4.2 \times (t - 20) \\ 105(100 - t) &= 420(t - 20) \implies 100 - t = 4(t - 20) \implies 5 t = 180 \implies t = 36^\circ\text{C} \end{aligned}`,
        answer: "36℃"
      },
      keywords: "熱量保存の法則 熱平衡 混合温度 熱量計 比熱の測定 カロリーメトリー"
    },
    {
      id: "physics-latent-heat",
      subject: "physics",
      level: "high",
      course: "physics-basic",
      unit: "熱と温度・比熱",
      title: "状態変化と潜熱（融解熱・蒸発熱）",
      formula: tex`Q = m L`,
      summary: "固体→液体（融解）や液体→気体（蒸発）の状態変化中は、加えた熱が分子間の結びつきを切るために使われるため温度が一定に保たれ、必要な熱量は質量 m と潜熱 L の積 mL になる。",
      conditions: "Q は状態変化に出入りする熱量（J）、m は状態変化する物質の質量（g または kg、m > 0）、L は物質固有の潜熱（融解熱または蒸発熱、J/g または J/kg）。1 気圧では氷の融解熱は約 334 J/g（≒ 3.3 × 10² J/g）、100℃ の水の蒸発熱は約 2260 J/g（≒ 2.3 × 10³ J/g）。融解・蒸発では熱を吸収し、凝固・凝縮では同量の熱を放出する。一定圧力下の純物質を前提とする。",
      steps: [
        {
          text: "温度が上昇する区間と、融点・沸点で温度が一定のまま状態変化する区間を切り分ける。"
        },
        {
          text: "温度上昇区間は Q = mcΔT、状態変化区間は Q = mL でそれぞれの熱量を計算する。",
          math: tex`Q_{\text{温度上昇}} = m c \Delta T, \qquad Q_{\text{状態変化}} = m L`
        },
        {
          text: "氷を融かしてさらに水温を上げる場合などは、各区間の熱量を合計する。"
        }
      ],
      example: {
        question: "0℃ の氷 50 g をすべて 0℃ の水にし、さらに 20℃ の水にするのに必要な熱量の合計は何 J か。氷の融解熱を 334 J/g、水の比熱を 4.2 J/(g·K) とする。",
        math: tex`\begin{aligned} Q_1 &= m L = 50 \times 334 = 16700\text{ J} \\ Q_2 &= m c \Delta T = 50 \times 4.2 \times (20 - 0) = 4200\text{ J} \\ Q &= Q_1 + Q_2 = 16700 + 4200 = 20900\text{ J} \approx 2.1 \times 10^4\text{ J} \end{aligned}`,
        answer: "2.1 × 10⁴ J（20900 J）"
      },
      keywords: "潜熱 融解熱 蒸発熱 状態変化 融点 沸点 氷 水蒸気 Q=mL"
    },
    {
      id: "physics-basic-thermal-work",
      subject: "physics",
      level: "high",
      course: "physics-basic",
      unit: "熱と温度・比熱",
      title: "熱力学第一法則（内部エネルギー）と熱機関の熱効率",
      formula: tex`\Delta U = Q + W, \qquad e = \frac{W'}{Q_{\text{in}}} = \frac{Q_{\text{in}} - Q_{\text{out}}}{Q_{\text{in}}} = 1 - \frac{Q_{\text{out}}}{Q_{\text{in}}}`,
      summary: "物体の内部エネルギーの変化 ΔU は吸収した熱量 Q と外部からされた仕事 W の和に等しく、熱機関が吸収した熱 Q_in のうち正味の仕事 W' に変えられる割合が熱効率 e である。",
      conditions: "ΔU は内部エネルギーの増加（J）、Q は物体が外部から吸収した熱量（J、放出なら負）、W は物体が外部からされた仕事（J、外部へ仕事をしたなら負；外部へした仕事 W' = −W）。熱機関 1 サイクルでは状態が元に戻り ΔU = 0 となるため W' = Q_in − Q_out。Q_in > 0 は高温熱源から吸収した熱量、Q_out > 0 は低温熱源へ放出した熱量（J）、e は熱効率（無次元、0 < e < 1）。熱力学第二法則により Q_out = 0（e = 1）の熱機関は実現できない。",
      steps: [
        {
          text: "内部エネルギー U は分子の熱運動エネルギーと分子間位置エネルギーの総和であり、熱の吸収 Q と外部からの仕事 W の和だけ変化する（エネルギー保存の法則）。",
          math: tex`\Delta U = Q + W`
        },
        {
          text: "熱機関 1 サイクルでは ΔU = 0 のため、高温熱源から得た熱 Q_in と低温熱源へ捨てた熱 Q_out の差が外部にした正味の仕事 W' になる。",
          math: tex`W' = Q_{\text{in}} - Q_{\text{out}}`
        },
        {
          text: "投入した熱量 Q_in に対する正味の仕事 W' の比が熱効率 e である。",
          math: tex`e = \frac{W'}{Q_{\text{in}}} = 1 - \frac{Q_{\text{out}}}{Q_{\text{in}}} < 1`
        }
      ],
      example: {
        question: "ある熱機関が 1 サイクルの間に高温熱源から 5.0 × 10³ J の熱を吸収し、低温熱源へ 3.5 × 10³ J の熱を放出した。この熱機関が外部にした正味の仕事 W' と熱効率 e を求めよ。",
        math: tex`\begin{aligned} W' &= Q_{\text{in}} - Q_{\text{out}} = 5.0 \times 10^3 - 3.5 \times 10^3 = 1.5 \times 10^3\text{ J} \\ e &= \frac{W'}{Q_{\text{in}}} = \frac{1.5 \times 10^3}{5.0 \times 10^3} = 0.30 \quad (30\%) \end{aligned}`,
        answer: "正味の仕事 1.5 × 10³ J、熱効率 0.30（30%）"
      },
      keywords: "熱力学第一法則 内部エネルギー 熱機関 熱効率 熱と仕事 ジュール実験 不可逆変化 第二法則"
    },

    // ==================== 物理基礎：波の性質と音（6件） ====================
    {
      id: "physics-basic-wave-displacements",
      subject: "physics",
      level: "high",
      course: "physics-basic",
      unit: "波の性質と音",
      title: "横波・縦波の波形読み取り（y-x グラフと y-t グラフ）",
      formula: tex`\text{縦波の横波表示}:\; \text{右変位}\leftrightarrow y > 0, \quad \text{密}:\; y = 0\text{ かつ傾き負}, \quad \text{疎}:\; y = 0\text{ かつ傾き正}`,
      summary: "y-x グラフからは波長 λ と瞬間の変位が、y-t グラフからは周期 T が読み取れ、縦波を横波表示にすると変位 0 の点のうち傾きが負の点が最も「密」、傾きが正の点が最も「疎」になる。",
      conditions: "y は媒質のつり合いの位置からの変位（m）、x は波の進行方向の位置（m）、t は時刻（s）、振幅 A（m、A > 0）は変位の最大値。横波では媒質の振動方向が進行方向と垂直、縦波（音波など）では平行。縦波の横波表示では、＋x 向き（右向き）の変位を ＋y（上向き）、−x 向き（左向き）の変位を −y（下向き）に 90° 回転させて表す約束を前提とする。",
      steps: [
        {
          text: "y-x グラフ（ある瞬間の波形）の 1 周期分の長さが波長 λ、y-t グラフ（1 点の振動記録）の 1 周期分の時間が周期 T である。"
        },
        {
          text: "進行波の直後の媒質の振動方向を知るには、y-x グラフを進行方向へわずかに平行移動し、同じ位置 x での y が増えるか減るかを読み取る。"
        },
        {
          text: "縦波の横波表示では、左側の右向き変位（y > 0）と右側の左向き変位（y < 0）が向かい合って集まる点（y = 0 で右下がり：傾き負）が最も「密」、離れ合う点（y = 0 で右上がり：傾き正）が最も「疎」になる。"
        }
      ],
      example: {
        question: "x 軸の正の向きに速さ 2.0 m/s で進む正弦波の y-x グラフで、x = 0 m で y = 0、x = 0.50 m で山（y = +0.10 m）、x = 1.0 m で y = 0、x = 1.5 m で谷（y = −0.10 m）、x = 2.0 m で再び y = 0 となっている。(1) 振幅 A と波長 λ、(2) x = 1.0 m の媒質は直後に正負どちら向きへ動くか、(3) この波が縦波の横波表示なら x = 1.0 m は最も密と最も疎のどちらか。",
        math: tex`\begin{aligned} (1)\;& A = 0.10\text{ m}, \qquad \lambda = 2.0\text{ m} \\ (2)\;& \text{波形を右へわずかにずらすと } x = 1.0\text{ m で } y > 0 \implies \text{正の向き（上向き）} \\ (3)\;& x = 1.0\text{ m は } y = 0 \text{ で右下がり（傾き負）} \implies \text{最も「密」} \end{aligned}`,
        answer: "(1) 振幅 0.10 m、波長 2.0 m、(2) 正の向き（上向き）、(3) 最も密"
      },
      keywords: "横波 縦波 疎密波 振幅 波長 周期 y-xグラフ y-tグラフ 密 疎 同位相 逆位相"
    },
    {
      id: "physics-wave-speed",
      subject: "physics",
      level: "high",
      course: "physics-basic",
      unit: "波の性質と音",
      title: "波の基本式（速さ・振動数・波長）",
      formula: tex`v = f \lambda = \frac{\lambda}{T}, \qquad f = \frac{1}{T}`,
      summary: "波の伝わる速さ v は、1 秒間に送り出される波の数（振動数 f）と波 1 個分の長さ（波長 λ）の積 fλ に等しい。",
      conditions: "v は波の速さ（m/s、v > 0）、f は振動数（Hz = 1/s、f > 0）、λ（ラムダ）は波長（m、λ > 0）、T は周期（s、T > 0）。波の速さ v は媒質の種類と状態（温度・弦の張力など）で決まり、振動数 f は波源で決まる。横波・縦波・音波・電磁波のいずれにも共通して成り立つ。",
      steps: [
        {
          text: "波源が 1 回振動する時間（周期 T〔s〕）の間に、波はちょうど 1 波長 λ〔m〕だけ進む。"
        },
        {
          text: "「速さ ＝ 距離 ÷ 時間」より、波の速さは波長を周期で割った値になる。",
          math: tex`v = \frac{\lambda}{T}`
        },
        {
          text: "振動数と周期の関係 f = 1/T を代入すると波の基本式 v = fλ が得られる。",
          math: tex`v = \frac{\lambda}{T} = f \lambda`
        }
      ],
      example: {
        question: "速さ 340 m/s で伝わる音波の振動数が 500 Hz のとき、この音波の波長 λ と周期 T を求めよ。",
        math: tex`\lambda = \frac{v}{f} = \frac{340\text{ m/s}}{500\text{ Hz}} = 0.68\text{ m}, \qquad T = \frac{1}{f} = \frac{1}{500\text{ Hz}} = 2.0 \times 10^{-3}\text{ s}`,
        answer: "波長 0.68 m、周期 2.0 × 10⁻³ s（0.0020 s）"
      },
      keywords: "波の基本式 v=fλ 波長 振動数 周期 波の速さ 音速"
    },
    {
      id: "physics-pulse-end-reflection",
      subject: "physics",
      level: "high",
      course: "physics-basic",
      unit: "波の性質と音",
      title: "波の重ね合わせの原理と自由端反射・固定端反射",
      formula: tex`y = y_1 + y_2, \qquad \text{自由端}:\; \text{位相変化 } 0, \qquad \text{固定端}:\; \text{位相反転（上下反転）}`,
      summary: "2 つの波が重なり合う点の変位は各波の変位の和 y₁ + y₂ に等しく（重ね合わせの原理）、端での反射波は自由端では左右折り返しのみ、固定端では左右折り返しのうえ上下も反転して戻る。",
      conditions: "y は合成波の変位（m）、y₁, y₂ は重なり合う 2 つの波の単独変位（m、符号付き）。媒質の変位が小さく線形性が保たれる理想的な波を前提とする。重なり合った後も 2 つの波は互いに影響を受けず元の形のまま進み続ける（波の独立性）。反射端が自由に動ける自由端は定常波の腹、固定された固定端は定常波の節になる。",
      steps: [
        {
          text: "端がないと仮定して入射波を端の向こう側までそのまま延長した「仮想の透過波」を描く。"
        },
        {
          text: "自由端反射では端を対称軸として仮想波を左右対称に折り返したものが反射波となる（山は山のまま返る）。",
          math: tex`y_{\text{反, 自由}}(x) = +y_{\text{透過}}(2 x_0 - x)`
        },
        {
          text: "固定端反射では端でつねに合成変位 y_入 + y_反 = 0 となるため、左右対称に折り返した後に上下も反転させる（山は谷になって返る）。",
          math: tex`y_{\text{反, 固定}}(x) = -y_{\text{透過}}(2 x_0 - x)`
        },
        {
          text: "実際の合成波の波形は、各位置 x で入射波と反射波の変位を足し合わせて求める（y = y_入 + y_反）。"
        }
      ],
      example: {
        question: "山の高さ +0.20 m のパルス波の頂点が反射端に達した瞬間、自由端と固定端では端の位置の合成変位はそれぞれ何 m か。また、入射波の山が反射された直後の反射波は山と谷のどちらか。",
        math: tex`\begin{aligned} \text{自由端}:\;& y = (+0.20) + (+0.20) = +0.40\text{ m（反射波は山）} \\ \text{固定端}:\;& y = (+0.20) + (-0.20) = 0\text{ m（反射波は谷）} \end{aligned}`,
        answer: "自由端：変位 +0.40 m・反射波は山。固定端：変位 0 m・反射波は谷。"
      },
      keywords: "重ね合わせの原理 波の独立性 自由端反射 固定端反射 合成波 反射波 腹 節 位相反転"
    },
    {
      id: "physics-standing-string",
      subject: "physics",
      level: "high",
      course: "physics-basic",
      unit: "波の性質と音",
      title: "定常波と弦の固有振動",
      formula: tex`L = m \frac{\lambda_m}{2} \iff \lambda_m = \frac{2 L}{m}, \qquad f_m = \frac{v}{\lambda_m} = m \frac{v}{2 L} \quad (m = 1, 2, 3, \dots)`,
      summary: "両端を固定した長さ L の弦には両端が節となる定常波が生じ、腹の個数 m（1, 2, 3, …）に応じて基本振動および整数倍の固有振動数で共振する。",
      conditions: "L は弦の長さ（m、L > 0）、m は正の整数（m = 1 が基本振動、m = 2 が 2 倍振動、…；腹の個数と一致）、λ_m は固有波長（m）、f_m は固有振動数（Hz）、v は弦を伝わる横波の速さ（m/s）。定常波の隣り合う節どうし（または腹どうし）の間隔は λ/2、節と腹の間隔は λ/4。両端が完全な固定端で一様な細い弦を前提とする。",
      steps: [
        {
          text: "同じ振幅・波長・速さの 2 つの波が逆向きに重なると波形が進まない定常波が生じ、隣り合う節どうしの間隔は半波長 λ/2 になる。"
        },
        {
          text: "弦の両端は固定端（節）なので、弦の長さ L の中に半波長（腹 1 個分）がちょうど整数 m 個並ぶ。",
          math: tex`L = m \cdot \frac{\lambda_m}{2} \implies \lambda_m = \frac{2 L}{m}`
        },
        {
          text: "波の基本式 v = f_m λ_m に代入すると、固有振動数 f_m は基本振動数 f₁ = v/(2L) の整数倍になる。",
          math: tex`f_m = \frac{v}{\lambda_m} = m \frac{v}{2 L} = m f_1`
        }
      ],
      example: {
        question: "長さ L = 0.60 m の弦を伝わる波の速さが v = 240 m/s のとき、基本振動（m = 1）および 3 倍振動（m = 3）の波長と固有振動数をそれぞれ求めよ。",
        math: tex`\begin{aligned} m = 1:\;& \lambda_1 = \frac{2 \times 0.60}{1} = 1.2\text{ m}, \qquad f_1 = \frac{240}{1.2} = 200\text{ Hz} \\ m = 3:\;& \lambda_3 = \frac{2 \times 0.60}{3} = 0.40\text{ m}, \qquad f_3 = 3 f_1 = 600\text{ Hz} \end{aligned}`,
        answer: "基本振動：波長 1.2 m・振動数 200 Hz、3 倍振動：波長 0.40 m・振動数 600 Hz"
      },
      keywords: "定常波 定在波 腹 節 弦の固有振動 基本振動 倍振動 共振 固有振動数"
    },
    {
      id: "physics-sound-beats",
      subject: "physics",
      level: "high",
      course: "physics-basic",
      unit: "波の性質と音",
      title: "音のうなり（1秒あたりのうなりの回数）",
      formula: tex`f_{\text{うなり}} = |f_1 - f_2|, \qquad T_{\text{うなり}} = \frac{1}{|f_1 - f_2|}`,
      summary: "振動数がわずかに異なる 2 つの音を同時に鳴らすと強め合いと弱め合いが周期的にくり返される「うなり」が生じ、1 秒あたりのうなりの回数は 2 つの振動数の差の絶対値に等しい。",
      conditions: "f_うなり は 1 秒あたりのうなりの回数（Hz、f_うなり ≧ 0）、f₁, f₂ は 2 つの音源の振動数（Hz、f₁, f₂ > 0）、T_うなり はうなりの周期（s）。同じ程度の振幅で振動数差が小さい（一般に 10 Hz 以下で聞き分けられる）2 つの正弦波が重なり合う場合を前提とする。うなりが消える（f_うなり = 0）と 2 つの振動数が一致している。",
      steps: [
        {
          text: "振動数 f₁, f₂ の 2 つの波が時刻 t = 0 で強め合った（山と山が重なった）とする。"
        },
        {
          text: "時間 T_うなり の間に 2 つの波の振動回数の差がちょうど 1 回になると再び強め合い、うなり 1 回が完了する。",
          math: tex`|f_1 - f_2|\, T_{\text{うなり}} = 1 \implies T_{\text{うなり}} = \frac{1}{|f_1 - f_2|}`
        },
        {
          text: "したがって 1 秒あたりのうなりの回数はその逆数 |f₁ − f₂| となる。",
          math: tex`f_{\text{うなり}} = \frac{1}{T_{\text{うなり}}} = |f_1 - f_2|`
        }
      ],
      example: {
        question: "振動数 440 Hz のおんさ A と振動数不明のおんさ B を同時に鳴らすと、2 秒間に 6 回のうなりが聞こえた。おんさ B の振動数として考えられる値をすべて求めよ。",
        math: tex`f_{\text{うなり}} = \frac{6}{2} = 3\text{ Hz}, \qquad |440 - f_B| = 3 \implies f_B = 437\text{ Hz} \;\text{または}\; 443\text{ Hz}`,
        answer: "437 Hz または 443 Hz"
      },
      keywords: "うなり 振動数の差 おんさ 音の三要素 共鳴 チューニング 絶対値"
    },
    {
      id: "physics-air-column-resonance",
      subject: "physics",
      level: "high",
      course: "physics-basic",
      unit: "波の性質と音",
      title: "気柱の共鳴（開管・閉管の固有振動）",
      formula: tex`\begin{aligned} \text{開管}:\;& \lambda_m = \frac{2 L}{m}, \quad f_m = m \frac{v}{2 L} \quad (m = 1, 2, 3, \dots) \\ \text{閉管}:\;& \lambda_m = \frac{4 L}{m}, \quad f_m = m \frac{v}{4 L} \quad (m = 1, 3, 5, \dots) \end{aligned}`,
      summary: "管内の空気柱に定常波ができて共鳴するとき、開いた口が変位の腹・閉じた底が変位の節となるため、開管ではすべての整数倍、閉管では奇数倍の固有振動数が生じる。",
      conditions: "L は管の長さ（m、開口端補正 Δl を考慮するときは開管で L + 2Δl、閉管で L + Δl を実効長とする）、v は音速（m/s）、λ_m は固有波長（m）、f_m は固有振動数（Hz）。m は開管ではすべての正の整数（1, 2, 3, …）、閉管では正の奇数（1, 3, 5, …；偶数倍振動は生じない）。一様な温度の空気を満たした細い円管を前提とする。",
      steps: [
        {
          text: "気柱の定常波では空気分子が自由に動ける開口端が「変位の腹」、壁に遮られる閉口端が「変位の節」になる。"
        },
        {
          text: "両端が開いた開管では両端が腹となるため、長さ L の中に半波長（λ/2）が整数 m 個入る。",
          math: tex`L = m \frac{\lambda_m}{2} \implies \lambda_m = \frac{2 L}{m}, \qquad f_m = m \frac{v}{2 L} \quad (m = 1, 2, 3, \dots)`
        },
        {
          text: "一端が閉じた閉管では片端が節・片端が腹となるため、長さ L の中に 1/4 波長（λ/4）が奇数 m 個入る。",
          math: tex`L = m \frac{\lambda_m}{4} \implies \lambda_m = \frac{4 L}{m}, \qquad f_m = m \frac{v}{4 L} \quad (m = 1, 3, 5, \dots)`
        },
        {
          text: "気柱共鳴装置で連続する共鳴位置 l₁, l₂ を測ると、開口端補正 Δl を消去して半波長 λ/2 = l₂ − l₁ を求められる。"
        }
      ],
      example: {
        question: "音速 v = 340 m/s のとき、長さ L = 0.50 m の閉管に生じる基本振動（m = 1）と 3 倍振動（m = 3）の振動数を求めよ（開口端補正は無視する）。",
        math: tex`\begin{aligned} m = 1:\;& \lambda_1 = 4 L = 2.0\text{ m}, \qquad f_1 = \frac{340}{2.0} = 170\text{ Hz} \\ m = 3:\;& \lambda_3 = \frac{4 L}{3} = \frac{2.0}{3}\text{ m}, \qquad f_3 = 3 f_1 = 510\text{ Hz} \end{aligned}`,
        answer: "基本振動 170 Hz、3 倍振動 510 Hz"
      },
      keywords: "気柱の共鳴 開管 閉管 固有振動数 基本振動 奇数倍振動 開口端補正 腹 節 定常波"
    },

    // ==================== 物理基礎：電気・磁気とエネルギー（基礎）（6件） ====================
    {
      id: "physics-basic-electric-charge-wave",
      subject: "physics",
      level: "high",
      course: "physics-basic",
      unit: "電気・磁気とエネルギー（基礎）",
      title: "電気量と電流の定義・電磁波の基本関係",
      formula: tex`I = \frac{q}{t}, \qquad q = N e, \qquad c = f \lambda`,
      summary: "電流 I は導線の断面を 1 秒あたりに通過する電気量 q/t であり、電気量は電気素量 e の整数倍をとる。また、真空中の電磁波（電波・光・X 線・γ 線など）はすべて光速 c で伝わり c = fλ を満たす。",
      conditions: "I は一定の電流（A = C/s）、q は時間 t（s、t > 0）に断面を通過する電気量（C〔クーロン〕）、N は通過した電子の個数（正の整数）、e は電気素量（e ≒ 1.6 × 10⁻¹⁹ C）。c は真空中の光速（c ≒ 3.0 × 10⁸ m/s）、f は電磁波の振動数（Hz）、λ は波長（m）。電磁波は波長の長い順に電波・赤外線・可視光線・紫外線・X 線・γ 線と分類され、振動数が高いほどエネルギー・透過力が大きい。",
      steps: [
        {
          text: "1 A は導線の断面を 1 秒間に 1 C の電気量が通過する電流の強さとして定義される。",
          math: tex`I = \frac{q}{t} \iff q = I t`
        },
        {
          text: "電子 1 個の電気量の大きさは電気素量 e ≒ 1.6 × 10⁻¹⁹ C なので、通過した電子の個数 N は q/e で求められる。",
          math: tex`N = \frac{q}{e} = \frac{I t}{e}`
        },
        {
          text: "電場と磁場の変化が空間を伝わる横波（電磁波）は、真空中をすべて同じ光速 c ≒ 3.0 × 10⁸ m/s で伝わり、波の基本式 c = fλ を満たす。",
          math: tex`\lambda = \frac{c}{f}`
        }
      ],
      example: {
        question: "(1) 導線に 0.32 A の電流が 10 秒間流れたとき、断面を通過した電気量と電子の個数を求めよ（e = 1.6 × 10⁻¹⁹ C）。(2) 振動数 1.0 × 10⁸ Hz（100 MHz）の FM 電波の真空中での波長を求めよ（c = 3.0 × 10⁸ m/s）。",
        math: tex`\begin{aligned} (1)\;& q = I t = 0.32 \times 10 = 3.2\text{ C}, \qquad N = \frac{3.2}{1.6 \times 10^{-19}} = 2.0 \times 10^{19}\text{ 個} \\ (2)\;& \lambda = \frac{c}{f} = \frac{3.0 \times 10^8}{1.0 \times 10^8} = 3.0\text{ m} \end{aligned}`,
        answer: "(1) 電気量 3.2 C、電子の個数 2.0 × 10¹⁹ 個、(2) 波長 3.0 m"
      },
      keywords: "電流の定義 電気量 クーロン 電気素量 自由電子 電磁波 光速 電波 可視光 X線 ガンマ線"
    },
    {
      id: "physics-resistivity",
      subject: "physics",
      level: "high",
      course: "physics-basic",
      unit: "電気・磁気とエネルギー（基礎）",
      title: "電気抵抗と抵抗率",
      formula: tex`R = \rho \frac{l}{S}`,
      summary: "一様な導体の電気抵抗 R は長さ l に比例し、断面積 S に反比例し、物質固有の比例定数である抵抗率 ρ を用いて R = ρ(l/S) と表される。",
      conditions: "R は電気抵抗（Ω）、ρ（ロー）は抵抗率（Ω·m、物質の種類と温度で決まる）、l は導体の長さ（m、l > 0）、S は断面積（m²、S > 0）。面積換算は 1 mm² = 10⁻⁶ m²、1 cm² = 10⁻⁴ m²。金属の抵抗率は温度上昇とともに増大し、半導体は減少するため、一定温度で断面一様な導体を前提とする。",
      steps: [
        {
          text: "同じ材質・太さの抵抗線を直列につなぐと長さ 2 倍で抵抗 2 倍になるため、抵抗 R は長さ l に比例する。"
        },
        {
          text: "同じ抵抗線を並列につなぐと断面積 2 倍で抵抗 1/2 になるため、抵抗 R は断面積 S に反比例する。"
        },
        {
          text: "材質ごとの比例定数を抵抗率 ρ〔Ω·m〕とおくと、R = ρ(l/S) が得られる。",
          math: tex`R = \rho \frac{l}{S} \iff \rho = \frac{R S}{l}`
        }
      ],
      example: {
        question: "抵抗率 ρ = 1.1 × 10⁻⁶ Ω·m、断面積 S = 0.50 mm²（5.0 × 10⁻⁷ m²）、長さ l = 5.0 m のニクロム線の電気抵抗 R は何 Ω か。",
        math: tex`R = \rho \frac{l}{S} = (1.1 \times 10^{-6}\ \Omega\cdot\text{m}) \times \frac{5.0\text{ m}}{5.0 \times 10^{-7}\text{ m}^2} = 11\ \Omega`,
        answer: "11 Ω"
      },
      keywords: "抵抗率 電気抵抗 ニクロム線 導体 半導体 絶縁体 断面積 温度変化 ρl/S"
    },
    {
      id: "physics-household-loads",
      subject: "physics",
      level: "high",
      course: "physics-basic",
      unit: "電気・磁気とエネルギー（基礎）",
      title: "消費電力・ジュール熱と家庭の並列配線",
      formula: tex`P = V I = R I^2 = \frac{V^2}{R}, \qquad Q = P t = V I t, \qquad I_{\text{合計}} = \sum_k \frac{P_k}{V}`,
      summary: "家庭の電気器具はすべて電源（100 V）に並列接続されるため、各器具の消費電力 P_k の合計から主幹ブレーカーを流れる総電流 I_合計 が決まり、許容電流を超えると遮断される。",
      conditions: "P, P_k は消費電力（W）、V は定格電圧（V、日本の家庭用コンセントは実効値 100 V）、I は電流（A）、R は抵抗（Ω）、Q はジュール熱（J）、t は時間（s、t ≧ 0）。電力量は 1 kWh = 1000 W × 3600 s = 3.6 × 10⁶ J。屋内配線の抵抗を無視し、すべての器具が定格電圧で並列運転される理想的な場合を前提とする。",
      steps: [
        {
          text: "オームの法則 V = RI と電力 P = VI を組み合わせると、電圧一定の並列では V²/R、電流一定の直列では RI² と使い分けられる。",
          math: tex`P = V I = R I^2 = \frac{V^2}{R}`
        },
        {
          text: "家庭のコンセントは並列接続なので各器具に同じ電圧 V（100 V）がかかり、全体の消費電力と総電流は各器具の和になる。",
          math: tex`P_{\text{合計}} = P_1 + P_2 + \cdots, \qquad I_{\text{合計}} = \frac{P_{\text{合計}}}{V}`
        },
        {
          text: "時間 t〔s〕の消費電力量（ジュール熱）は Q = Pt で計算し、電気料金で使う kWh は電力〔kW〕× 時間〔h〕で求める。"
        }
      ],
      example: {
        question: "100 V の家庭用コンセント（ブレーカー上限 15 A）に、100 V - 800 W の電子レンジと 100 V - 600 W のトースターを並列につないで同時に使った。合計電流は何 A か。また、さらに 100 V - 300 W の電気毛布を追加するとブレーカーはどうなるか。",
        math: tex`\begin{aligned} I_{\text{2台}} &= \frac{800 + 600}{100} = 14\text{ A} \leqq 15\text{ A} \\ I_{\text{3台}} &= \frac{800 + 600 + 300}{100} = 17\text{ A} > 15\text{ A} \implies \text{ブレーカーが落ちる} \end{aligned}`,
        answer: "2 台の合計電流は 14 A。電気毛布を追加すると 17 A となり上限 15 A を超えるためブレーカーが落ちる。"
      },
      keywords: "消費電力 ジュール熱 電力量 kWh 家庭の配線 並列接続 ブレーカー 定格電力 100V"
    },
    {
      id: "physics-basic-electromagnetic-generation",
      subject: "physics",
      level: "high",
      course: "physics-basic",
      unit: "電気・磁気とエネルギー（基礎）",
      title: "交流発電の仕組み・実効値と変圧器",
      formula: tex`V_e = \frac{V_0}{\sqrt{2}}, \qquad I_e = \frac{I_0}{\sqrt{2}}, \qquad \frac{V_2}{V_1} = \frac{N_2}{N_1} = \frac{I_1}{I_2}`,
      summary: "磁界中でコイルを回転させると電磁誘導により向きと大きさが周期的に変わる交流が生じ、交流の実効値は最大値の 1/√2、理想変圧器の電圧比は巻数比 N₂/N₁ に等しい。",
      conditions: "V₀, I₀ は交流電圧・電流の最大値（V, A）、V_e, I_e は実効値（V, A；同じ抵抗で同じ平均消費電力を生む直流の値）。日本の商用交流は東日本 50 Hz・西日本 60 Hz、家庭用 100 V は実効値（最大値 約 141 V）。N₁, N₂ は一次・二次コイルの巻数（正の整数）、V₁, V₂・I₁, I₂ は一次・二次電圧と電流の実効値。エネルギー損失のない理想変圧器（V₁I₁ = V₂I₂）を前提とする。直流では磁束が変化しないため変圧器は働かない。",
      steps: [
        {
          text: "正弦波交流の平均消費電力は (1/2)V₀I₀ なので、直流の P = V_e I_e と同じ形になるよう実効値を最大値の 1/√2 と定義する。",
          math: tex`\bar{P} = \frac{1}{2} V_0 I_0 = \frac{V_0}{\sqrt{2}} \cdot \frac{I_0}{\sqrt{2}} = V_e I_e`
        },
        {
          text: "変圧器では鉄心を共有する一次・二次コイルを同じ磁束変化が貫くため、電圧比は巻数比 N₂/N₁ に等しい。"
        },
        {
          text: "損失のない理想変圧器では一次側と二次側の電力が等しく、電圧を上げると電流はその逆比で小さくなる。",
          math: tex`V_1 I_1 = V_2 I_2 \implies \frac{I_1}{I_2} = \frac{V_2}{V_1} = \frac{N_2}{N_1}`
        }
      ],
      example: {
        question: "一次コイル 200 回、二次コイル 1000 回の理想変圧器の一次側に実効値 100 V の交流電圧を加え、二次側で 2.0 A（実効値）の電流を取り出した。二次側の電圧、一次側の電流、および二次側の電圧の最大値を求めよ（√2 ≒ 1.41）。",
        math: tex`\begin{aligned} V_2 &= V_1 \frac{N_2}{N_1} = 100 \times \frac{1000}{200} = 500\text{ V} \\ I_1 &= I_2 \frac{N_2}{N_1} = 2.0 \times \frac{1000}{200} = 10\text{ A} \\ V_{2,\max} &= \sqrt{2}\, V_2 \approx 1.41 \times 500 = 705\text{ V} \approx 7.1 \times 10^2\text{ V} \end{aligned}`,
        answer: "二次電圧 500 V（最大値 約 7.1 × 10² V）、一次電流 10 A"
      },
      keywords: "電磁誘導 交流 直流 実効値 最大値 変圧器 巻数比 50Hz 60Hz 発電機"
    },
    {
      id: "physics-power-transmission",
      subject: "physics",
      level: "high",
      course: "physics-basic",
      unit: "電気・磁気とエネルギー（基礎）",
      title: "高圧送電と送電線での電力損失",
      formula: tex`I = \frac{P}{V}, \qquad P_{\text{損}} = r I^2 = r \left(\frac{P}{V}\right)^2`,
      summary: "一定電力 P を送電電圧 V で送るとき、送電線の抵抗 r によるジュール熱損失 P_損 は送電電圧の 2 乗に反比例するため、変圧器で高電圧にして送電すると損失を大幅に減らせる。",
      conditions: "P は発電所から送り出す電力（W、P > 0）、V は送電電圧（V、実効値、V > 0）、I は送電線を流れる電流（A）、r は送電線往復全体の電気抵抗（Ω、r > 0）、P_損 は送電線で熱として失われる電力（W）。力率 1 で一定の送電電力 P を送る理想的な送電モデルを前提とする。送電電圧を n 倍にすると電流は 1/n 倍、損失電力は 1/n² 倍になる。",
      steps: [
        {
          text: "送り出す電力 P と送電電圧 V から、送電線を流れる電流 I を求める。",
          math: tex`P = V I \implies I = \frac{P}{V}`
        },
        {
          text: "抵抗 r の送電線で発生するジュール熱（電力損失）は P_損 = rI² である（送電電圧 V をそのまま V²/r に入れないよう注意：r にかかるのは電圧降下 rI のみ）。"
        },
        {
          text: "I = P/V を代入すると、損失電力が送電電圧 V の 2 乗に反比例することが導かれる。",
          math: tex`P_{\text{損}} = r I^2 = r \left(\frac{P}{V}\right)^2`
        }
      ],
      example: {
        question: "電力 1.0 × 10⁵ W（100 kW）を抵抗 r = 2.0 Ω の送電線で送るとき、送電電圧を (1) 1.0 × 10³ V、(2) 1.0 × 10⁴ V（10 倍）にした場合の電力損失をそれぞれ求めよ。",
        math: tex`\begin{aligned} (1)\;& I_1 = \frac{1.0 \times 10^5}{1.0 \times 10^3} = 100\text{ A}, \quad P_{\text{損}1} = 2.0 \times 100^2 = 2.0 \times 10^4\text{ W} \\ (2)\;& I_2 = \frac{1.0 \times 10^5}{1.0 \times 10^4} = 10\text{ A}, \quad P_{\text{損}2} = 2.0 \times 10^2 = 2.0 \times 10^2\text{ W} \end{aligned}`,
        answer: "(1) 2.0 × 10⁴ W（20 kW）、(2) 2.0 × 10² W（0.20 kW：電圧 10 倍で損失は 1/100）"
      },
      keywords: "高圧送電 送電損失 電力損失 ジュール熱 変圧器 交流送電 rI² 電圧降下"
    },
    {
      id: "physics-hydropower-output",
      subject: "physics",
      level: "high",
      course: "physics-basic",
      unit: "電気・磁気とエネルギー（基礎）",
      title: "水力発電の出力とエネルギー変換効率",
      formula: tex`P_{\text{位置}} = \rho Q g h, \qquad P_{\text{発電}} = \eta \rho Q g h`,
      summary: "有効落差 h から毎秒体積 Q の水が落下するときに失う位置エネルギーの仕事率 ρQgh に発電効率 η を掛けたものが、水力発電の電気出力になる。",
      conditions: "P_位置 は水が 1 秒あたりに失う位置エネルギー（W）、P_発電 は発電される電力（W）、ρ は水の密度（1.0 × 10³ kg/m³）、Q は流量（1 秒あたりに落下する水の体積、m³/s、Q > 0）、g は重力加速度の大きさ（m/s²、約 9.8 m/s²）、h は有効落差（m、h > 0）、η は発電効率（無次元、0 < η < 1；% 表記は 100 で割って代入）。定常な水流で水路の摩擦損失や発電機損失を総合効率 η にまとめたモデルを前提とする。",
      steps: [
        {
          text: "1 秒間に落下する水の体積は Q〔m³〕なので、1 秒あたりの水の質量は m = ρQ〔kg〕となる。"
        },
        {
          text: "この水が高さ h〔m〕だけ落下するときに 1 秒あたりに失う位置エネルギー（仕事率）を求める。",
          math: tex`P_{\text{位置}} = m g h = \rho Q g h`
        },
        {
          text: "そのうち割合 η が電気エネルギーに変換されるため、発電出力は η を掛けて求める。",
          math: tex`P_{\text{発電}} = \eta \rho Q g h`
        }
      ],
      example: {
        question: "有効落差 h = 50 m のダムで、毎秒 Q = 20 m³/s の水を落として水力発電を行う。水の密度 ρ = 1.0 × 10³ kg/m³、g = 9.8 m/s²、発電効率 η = 0.80（80%）のとき、発電出力は何 W（何 MW）か。",
        math: tex`\begin{aligned} P_{\text{位置}} &= (1.0 \times 10^3) \times 20 \times 9.8 \times 50 = 9.8 \times 10^6\text{ W} \\ P_{\text{発電}} &= 0.80 \times 9.8 \times 10^6 = 7.84 \times 10^6\text{ W} \approx 7.8\text{ MW} \end{aligned}`,
        answer: "7.8 × 10⁶ W（約 7.8 MW）"
      },
      keywords: "水力発電 発電出力 有効落差 流量 発電効率 位置エネルギー 再生可能エネルギー MW"
    }
  );
}

"use strict";
{
  const TEXTBOOK_SOURCE = {
    title: "実教出版『物理』",
    url: "https://www.jikkyo.co.jp/book/detail/23017323/"
  };

  const entries = [
    // ==================== 平面運動・剛体・運動量（0〜6） ====================
    {
      id: "physics-uniform-gravity-projectile",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "平面運動・剛体・運動量",
      title: "斜方投射と放物運動",
      formula: "x = (v_0\\cos\\theta)\\,t,\\quad y = (v_0\\sin\\theta)\\,t - \\frac{1}{2}gt^2",
      summary: "一様な重力のもとでの平面運動を、水平方向の等速直線運動と鉛直方向の鉛直投げ上げに分解して表す基本式。",
      conditions: "空気抵抗を無視し、鉛直下向きに一様な重力加速度 g [m/s²] のみがはたらく平面運動。原点 (0, 0) から初速度の大きさ v₀ [m/s]、水平面となす仰角 θ (0 ≤ θ ≤ π/2) で投げたとし、水平右向きを x 軸正、鉛直上向きを y 軸正、時刻を t ≥ 0 [s] とする。速度成分は v_x = v₀cosθ、v_y = v₀sinθ - gt [m/s]。",
      steps: [
        {
          text: "運動の独立性より、水平方向（加速度 a_x = 0）と鉛直方向（加速度 a_y = -g）に分けて速度成分を求める。",
          math: "v_x = v_0\\cos\\theta,\\qquad v_y = v_0\\sin\\theta - gt"
        },
        {
          text: "各方向の速度を時刻 0 から t まで積分（または等加速度直線運動の公式を適用）して位置 (x, y) を得る。",
          math: "x = (v_0\\cos\\theta)\\,t,\\qquad y = (v_0\\sin\\theta)\\,t - \\frac{1}{2}gt^2"
        },
        {
          text: "cosθ ≠ 0 のとき t = x / (v₀cosθ) を y の式に代入して時間を消去すると、放物線の軌道方程式が得られる。",
          math: "y = x\\tan\\theta - \\frac{g}{2v_0^2\\cos^2\\theta}\\,x^2"
        },
        {
          text: "最高点（v_y = 0）の時刻と高さ、および同じ高さ（y = 0）に戻る滞空時間と水平到達距離が求まる。",
          math: "t_1 = \\frac{v_0\\sin\\theta}{g},\\quad H = \\frac{v_0^2\\sin^2\\theta}{2g},\\quad T = 2t_1,\\quad R = \\frac{v_0^2\\sin 2\\theta}{g}"
        }
      ],
      example: {
        question: "水平面上の原点から、初速度の大きさ 19.6 m/s、仰角 30° で小球を斜め上方に投げた。空気抵抗を無視し、重力加速度の大きさを g = 9.8 m/s² として、最高点の高さ H と滞空時間 T、水平到達距離 R を求めよ。",
        math: "v_{0y} = 19.6\\sin 30^\\circ = 9.8\\,\\mathrm{m/s},\\quad v_{0x} = 19.6\\cos 30^\\circ = 9.8\\sqrt{3}\\,\\mathrm{m/s} \\\\ t_1 = \\frac{v_{0y}}{g} = \\frac{9.8}{9.8} = 1.0\\,\\mathrm{s},\\quad H = 9.8(1.0) - \\frac{1}{2}(9.8)(1.0)^2 = 4.9\\,\\mathrm{m} \\\\ T = 2t_1 = 2.0\\,\\mathrm{s},\\quad R = v_{0x}T = 9.8\\sqrt{3}\\times 2.0 = 19.6\\sqrt{3} \\approx 34\\,\\mathrm{m}",
        answer: "H = 4.9 m、T = 2.0 s、R = 19.6√3 m（約 34 m）"
      },
      keywords: "斜方投射 放物運動 水平投射 運動の独立性 軌道 最高点 水平到達距離 projectile",
      curriculumNote: "物理基礎の落体の運動を2次元へ拡張した内容であり、一様電場中の荷電粒子の放物運動にもそのまま応用される。",
      source: TEXTBOOK_SOURCE
    },
    {
      id: "physics-torque-equilibrium",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "平面運動・剛体・運動量",
      title: "力のモーメントと剛体のつり合い",
      formula: "M = Fl\\sin\\theta,\\quad \\sum F_x = 0,\\quad \\sum F_y = 0,\\quad \\sum M = 0",
      summary: "大きさのある変形しない物体（剛体）が並進も回転もしないための、合力と力のモーメントのつり合い条件。",
      conditions: "力の大きさ F [N]、回転軸から作用点までの距離 l [m]、位置ベクトルと力のなす角 θ、回転軸から力の作用線に下ろした垂線の長さ（腕の長さ）h = l sinθ [m]。モーメント M のSI単位は N·m。符号は反時計回りを正、時計回りを負と統一するのが標準（逆向きに統一してもよい）。剛体の並進・回転がともに静止し続けるための必要十分条件である。",
      steps: [
        {
          text: "回転軸 O から力の作用線までの垂直距離（腕の長さ）h = l sinθ に力の大きさ F を掛け、符号を付けて力のモーメントを定義する。",
          math: "M = \\pm Fh = \\pm Fl\\sin\\theta"
        },
        {
          text: "剛体が並進運動しない条件として、互いに垂直な2方向の力の合力が 0 であることを立てる。",
          math: "\\sum F_x = 0,\\qquad \\sum F_y = 0"
        },
        {
          text: "剛体が回転運動しない条件として、任意の点 O のまわりの力のモーメントの代数和が 0 であることを立てる。",
          math: "\\sum M_{\\mathrm{O}} = 0"
        },
        {
          text: "合力が 0 であるとき、モーメントの和は回転軸の選び方によらない。未知の力が集中する点を軸に選ぶと計算が簡単になる。",
          math: "\\sum M_{\\mathrm{O}'} = \\sum M_{\\mathrm{O}} - \\vec{r}_{\\mathrm{OO}'}\\times\\sum\\vec{F} = 0"
        }
      ],
      example: {
        question: "長さ 2.0 m、重さ 40 N の一様な棒を、左端から 0.50 m の点 P で水平に支え、左端に鉛直下向きの力 F を加えて水平に静止させた。力 F の大きさと、支点 P が棒に及ぼす垂直抗力 N の大きさを求めよ。",
        math: "\\text{P まわりのモーメント（反時計回り正）:}\\quad F\\times 0.50 - 40\\times(1.0 - 0.50) = 0 \\implies F = 40\\,\\mathrm{N} \\\\ \\text{鉛直方向のつり合い（上向き正）:}\\quad N - F - 40 = 0 \\implies N = 40 + 40 = 80\\,\\mathrm{N}",
        answer: "F = 40 N、N = 80 N"
      },
      keywords: "力のモーメント トルク 剛体のつり合い 腕の長さ 作用線 偶力 torque moment",
      curriculumNote: "質点のつり合い（物理基礎）に「回転のつり合い」を加えた剛体力学の基礎。立てかけたはしごや転倒条件の解析に使う。",
      source: TEXTBOOK_SOURCE
    },
    {
      id: "physics-center-of-mass",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "平面運動・剛体・運動量",
      title: "質点系と剛体の重心の座標",
      formula: "x_G = \\frac{m_1 x_1 + m_2 x_2 + \\cdots + m_n x_n}{m_1 + m_2 + \\cdots + m_n},\\quad y_G = \\frac{\\sum_{i=1}^{n} m_i y_i}{\\sum_{i=1}^{n} m_i}",
      summary: "物体各部にはたらく重力の合力の作用点（重心）を、質量による加重平均座標として求める公式。",
      conditions: "一様な重力場にある質量 m_i [kg]、位置座標 (x_i, y_i) [m] の質点系または分割可能な剛体。総質量 M = Σm_i > 0 [kg]。2質点の場合、重心は2点を結ぶ線分を質量の逆比 m₂ : m₁ に内分する点となる。密度が一様な板や立体では質量比を面積比・体積比で置き換えられ、くり抜き部分は負の質量として加算できる。",
      steps: [
        {
          text: "各質点にはたらく重力の大きさは m_i g、合力の大きさは Mg = (Σm_i)g である。",
          math: "W_{\\mathrm{total}} = \\sum_{i=1}^{n} m_i g = Mg"
        },
        {
          text: "重力の合力が重心 x_G に集中してはたらくときの原点まわりのモーメントが、各重力のモーメントの和と等しいとおく。",
          math: "\\left(\\sum_{i=1}^{n} m_i g\\right) x_G = \\sum_{i=1}^{n} (m_i g) x_i"
        },
        {
          text: "両辺を g ≠ 0 および総質量 Σm_i で割ると x_G が得られる。y 座標（空間では z 座標）も同様に定まる。",
          math: "x_G = \\frac{\\sum m_i x_i}{\\sum m_i},\\qquad y_G = \\frac{\\sum m_i y_i}{\\sum m_i}"
        }
      ],
      example: {
        question: "x 軸上の x₁ = 1.0 m の位置に質量 2.0 kg の小球、x₂ = 6.0 m の位置に質量 3.0 kg の小球がある。この2球の重心の座標 x_G を求めよ。",
        math: "x_G = \\frac{2.0\\times 1.0 + 3.0\\times 6.0}{2.0 + 3.0} = \\frac{2.0 + 18.0}{5.0} = \\frac{20.0}{5.0} = 4.0\\,\\mathrm{m}",
        answer: "x_G = 4.0 m"
      },
      keywords: "重心 質量中心 内分 くり抜き 剛体 center of mass gravity",
      curriculumNote: "一様な重力場では重心と質量中心は一致する。運動量保存の場面では、外力がなければ重心速度が一定に保たれる性質とも結びつく。",
      source: TEXTBOOK_SOURCE
    },
    {
      id: "physics-impulse-momentum",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "平面運動・剛体・運動量",
      title: "運動量と力積の関係",
      formula: "\\vec{p} = m\\vec{v},\\quad \\vec{I} = \\vec{F}\\Delta t = m\\vec{v}' - m\\vec{v}",
      summary: "物体が受けた力積（力と作用時間の積）が、その物体の運動量の変化に等しいことを表すベクトル関係式。",
      conditions: "質量 m [kg] が一定の物体に、時間 Δt [s] の間、一定の合力 F [N]（時間変化する力では平均の力、あるいは F-t グラフの符号付き面積 ∫F dt）がはたらき、速度が v から v' [m/s] へ変化するとき。運動量 p と力積 I はともにベクトル量で、SI単位は kg·m/s = N·s。一直線上の運動では正の向きを決め、符号付きで代入する。",
      steps: [
        {
          text: "一定の合力 F のもとでの運動方程式に、平均加速度 a = (v' - v)/Δt を代入する。",
          math: "m\\,\\frac{\\vec{v}' - \\vec{v}}{\\Delta t} = \\vec{F}"
        },
        {
          text: "両辺に作用時間 Δt を掛けると、運動量の変化と力積の等式が得られる。",
          math: "m\\vec{v}' - m\\vec{v} = \\vec{F}\\Delta t = \\vec{I}"
        },
        {
          text: "力が時間とともに変化する場合は、微小時間 dt の力積 F(t)dt を積分（F-t グラフの面積）して総力積を求める。",
          math: "\\vec{I} = \\int_{t_1}^{t_2} \\vec{F}(t)\\,dt = \\bar{\\vec{F}}\\,\\Delta t = \\Delta\\vec{p}"
        }
      ],
      example: {
        question: "質量 0.15 kg のボールが右向きに速さ 20 m/s で飛んできて、バットに打たれて左向きに速さ 30 m/s で跳ね返った。接触時間が 0.010 s のとき、ボールがバットから受けた力積と平均の力の向き・大きさを求めよ。",
        math: "\\text{右向きを正とすると } v = +20\\,\\mathrm{m/s},\\ v' = -30\\,\\mathrm{m/s} \\\\ I = mv' - mv = 0.15(-30) - 0.15(20) = -4.5 - 3.0 = -7.5\\,\\mathrm{N\\cdot s} \\\\ \\bar{F} = \\frac{I}{\\Delta t} = \\frac{-7.5}{0.010} = -7.5\\times 10^2\\,\\mathrm{N}",
        answer: "力積：左向きに 7.5 N·s、平均の力：左向きに 7.5×10² N"
      },
      keywords: "運動量 力積 ベクトル 衝撃力 F-tグラフ impulse momentum",
      curriculumNote: "運動方程式の時間積分にあたる基本法則。衝突・打撃の解析や、次の運動量保存則・気体分子運動論の圧力導出の土台となる。",
      source: TEXTBOOK_SOURCE
    },
    {
      id: "physics-momentum-conservation",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "平面運動・剛体・運動量",
      title: "運動量保存の法則",
      formula: "m_1\\vec{v}_1 + m_2\\vec{v}_2 = m_1\\vec{v}_1' + m_2\\vec{v}_2'",
      summary: "外力の合力が 0 の系では、物体どうしが衝突・分裂・合体をしても総運動量が常に一定に保たれる法則。",
      conditions: "質量 m₁, m₂ [kg] の2物体（または多体系）に外力がはたらかない、あるいは外力の合力が 0 のとき。ある1方向（例：水平方向）のみ外力成分が 0 なら、その方向の運動量成分のみが保存される。速度 v₁, v₂（変化前）と v₁', v₂'（変化後）[m/s] はベクトルであり、1次元では正の向きを定めて符号付きで扱う。非弾性衝突や爆発のように力学的エネルギーが保存しない現象でも成立する。",
      steps: [
        {
          text: "2物体が互いに及ぼし合う内力は、作用・反作用の法則により大きさが等しく向きが逆である。",
          math: "\\vec{F}_{12} = -\\vec{F}_{21}"
        },
        {
          text: "接触時間 Δt における各物体の運動量と力積の関係をそれぞれ立てる。",
          math: "m_1\\vec{v}_1' - m_1\\vec{v}_1 = \\vec{F}_{21}\\Delta t,\\qquad m_2\\vec{v}_2' - m_2\\vec{v}_2 = \\vec{F}_{12}\\Delta t"
        },
        {
          text: "2式を辺々加えると内力の力積が打ち消し合って 0 となり、総運動量が保存される。",
          math: "(m_1\\vec{v}_1' + m_2\\vec{v}_2') - (m_1\\vec{v}_1 + m_2\\vec{v}_2) = \\vec{0} \\implies m_1\\vec{v}_1 + m_2\\vec{v}_2 = m_1\\vec{v}_1' + m_2\\vec{v}_2'"
        }
      ],
      example: {
        question: "なめらかな水平面上で、右向きに速さ 4.0 m/s で進む質量 2.0 kg の小球 A が、静止している質量 3.0 kg の小球 B に正面衝突し、一体となって進んだ。衝突後の速さ V を求めよ。",
        math: "\\text{右向きを正として } 2.0\\times 4.0 + 3.0\\times 0 = (2.0 + 3.0)V \\\\ 8.0 = 5.0V \\implies V = 1.6\\,\\mathrm{m/s}",
        answer: "右向きに 1.6 m/s"
      },
      keywords: "運動量保存則 衝突 分裂 合体 内力 外力 conservation of momentum",
      curriculumNote: "力学だけでなく、原子物理の光電効果・コンプトン散乱や原子核反応の解析でも中心的な保存則として繰り返し登場する。",
      source: TEXTBOOK_SOURCE
    },
    {
      id: "physics-restitution-ratio",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "平面運動・剛体・運動量",
      title: "はね返り係数（反発係数）の式",
      formula: "e = -\\frac{v_1' - v_2'}{v_1 - v_2}\\quad (0 \\le e \\le 1)",
      summary: "衝突前後における2物体の相対速度の比で衝突のはね返りやすさを表す式。運動量保存則と連立して衝突後の速度を決める。",
      conditions: "一直線上の正面衝突における衝突前速度 v₁, v₂ [m/s] と衝突後速度 v₁', v₂' [m/s]（同じ正の向きによる符号付き、v₁ ≠ v₂）。はね返り係数 e は無次元量で 0 ≤ e ≤ 1（e = 1：弾性衝突、0 < e < 1：非弾性衝突、e = 0：完全非弾性衝突）。2次元斜め衝突では接触面の法線成分のみに適用し、滑らかな面なら接線成分の速度は変化しない。静止した床との衝突（v₂ = v₂' = 0）では e = |v₁'/v₁| = √(h'/h)。",
      steps: [
        {
          text: "衝突前の近づく相対速さ |v₁ - v₂| に対する、衝突後の遠ざかる相対速さ |v₁' - v₂'| の比として e を定義する。",
          math: "e = \\frac{|v_1' - v_2'|}{|v_1 - v_2|}"
        },
        {
          text: "1次元衝突では相対速度の符号が前後で必ず反転するため、負号を付けて符号付き速度で表す。",
          math: "v_1' - v_2' = -e(v_1 - v_2)"
        },
        {
          text: "運動量保存則 m₁v₁ + m₂v₂ = m₁v₁' + m₂v₂' と連立することで、衝突後の速度 v₁', v₂' が一意に求まる。",
          math: "v_1' = \\frac{(m_1 - em_2)v_1 + m_2(1 + e)v_2}{m_1 + m_2}"
        }
      ],
      example: {
        question: "なめらかな水平面上で、右向きに 6.0 m/s で進む質量 2.0 kg の球 A が、静止していた質量 2.0 kg の球 B と正面衝突した。反発係数が e = 0.50 のとき、衝突後の速度 v_A', v_B' を求めよ。",
        math: "\\text{運動量保存: } 2.0(6.0) + 0 = 2.0v_A' + 2.0v_B' \\implies v_A' + v_B' = 6.0 \\\\ \\text{反発係数: } v_A' - v_B' = -0.50(6.0 - 0) = -3.0 \\\\ 2v_A' = 3.0 \\implies v_A' = 1.5\\,\\mathrm{m/s},\\quad v_B' = 4.5\\,\\mathrm{m/s}",
        answer: "v_A' = 1.5 m/s、v_B' = 4.5 m/s（いずれも右向き）"
      },
      keywords: "はね返り係数 反発係数 非弾性衝突 完全非弾性衝突 相対速度 restitution coefficient",
      curriculumNote: "運動量保存則だけでは未知数2つ（v₁', v₂'）を決められないため、衝突の性質を表す第2の条件式として必須である。",
      source: TEXTBOOK_SOURCE
    },
    {
      id: "physics-elastic-collision",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "平面運動・剛体・運動量",
      title: "弾性衝突と運動エネルギーの保存",
      formula: "e = 1 \\iff \\frac{1}{2}m_1 v_1^2 + \\frac{1}{2}m_2 v_2^2 = \\frac{1}{2}m_1 v_1'^2 + \\frac{1}{2}m_2 v_2'^2",
      summary: "運動量保存が成り立つ一直線上の衝突において、反発係数 e = 1 であることと運動エネルギーの総和が保存されることが同値である関係。",
      conditions: "外力がはたらかず運動量が保存される2物体（質量 m₁, m₂ [kg]）の一直線上の衝突で、熱・音・変形へのエネルギー散逸がない場合。速度 v₁, v₂, v₁', v₂' [m/s] は符号付き。特に同質量（m₁ = m₂）の1次元弾性衝突では速度交換（v₁' = v₂, v₂' = v₁）が起こり、静止する同質量球への斜め弾性衝突では衝突後の速度ベクトルが直交する。",
      steps: [
        {
          text: "運動量保存則と運動エネルギー保存則をそれぞれ移項して整理する。",
          math: "m_1(v_1 - v_1') = m_2(v_2' - v_2),\\qquad m_1(v_1^2 - v_1'^2) = m_2(v_2'^2 - v_2^2)"
        },
        {
          text: "第2式を因数分解し、衝突が起こった場合（v₁ ≠ v₁' かつ v₂ ≠ v₂'）に第1式で辺々割る。",
          math: "v_1 + v_1' = v_2 + v_2' \\implies v_1' - v_2' = -(v_1 - v_2)"
        },
        {
          text: "これより e = 1 が導かれる。逆に e = 1 と運動量保存則を連立して解くと衝突後の一般解が得られる。",
          math: "v_1' = \\frac{(m_1 - m_2)v_1 + 2m_2 v_2}{m_1 + m_2},\\qquad v_2' = \\frac{2m_1 v_1 + (m_2 - m_1)v_2}{m_1 + m_2}"
        }
      ],
      example: {
        question: "なめらかな水平面上で、右向きに 6.0 m/s で進む質量 1.0 kg の球 A が、静止している質量 2.0 kg の球 B と一直線上で弾性衝突した。衝突後の速度 v_A', v_B' を求めよ。",
        math: "v_A' = \\frac{(1.0 - 2.0)(6.0) + 0}{1.0 + 2.0} = -2.0\\,\\mathrm{m/s},\\qquad v_B' = \\frac{2(1.0)(6.0) + 0}{1.0 + 2.0} = +4.0\\,\\mathrm{m/s} \\\\ \\text{検算: } K_{\\text{前}} = \\frac{1}{2}(1.0)(6.0)^2 = 18\\,\\mathrm{J},\\quad K_{\\text{後}} = \\frac{1}{2}(1.0)(-2.0)^2 + \\frac{1}{2}(2.0)(4.0)^2 = 2 + 16 = 18\\,\\mathrm{J}",
        answer: "A：左向きに 2.0 m/s、B：右向きに 4.0 m/s"
      },
      keywords: "弾性衝突 完全弾性衝突 運動エネルギー保存 速度交換 elastic collision",
      curriculumNote: "1次元弾性衝突では2次式のエネルギー保存則を直接解く代わりに、1次式の e = 1 を連立する方が計算ミスを大幅に減らせる。",
      source: TEXTBOOK_SOURCE
    },

    // ==================== 円運動・単振動・万有引力（7〜15） ====================
    {
      id: "physics-circular-motion",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "円運動・単振動・万有引力",
      title: "等速円運動の加速度と向心力",
      formula: "v = r\\omega,\\quad a = r\\omega^2 = \\frac{v^2}{r},\\quad F = mr\\omega^2 = m\\frac{v^2}{r}",
      summary: "一定の速さで円軌道を描く物体には常に円の中心向きの向心加速度が生じ、それを生み出す中心向きの合力（向心力）の大きさを与える式。",
      conditions: "半径 r > 0 [m] の円周上を一定の速さ v [m/s]（角速度 ω = 2π/T = 2πf [rad/s]、周期 T [s]、回転数 f [Hz]）で運動する質量 m [kg] の物体。向心加速度 a [m/s²] と向心力 F [N] は常に円の中心向き。向心力は特別な種類の力ではなく、張力・重力・静止摩擦力・垂直抗力・ローレンツ力などの合力の中心方向成分である。",
      steps: [
        {
          text: "微小時間 Δt の間に回転する中心角を Δθ = ωΔt とすると、進んだ弧長は rΔθ = vΔt なので速さと角速度の関係を得る。",
          math: "v = r\\omega,\\qquad T = \\frac{2\\pi r}{v} = \\frac{2\\pi}{\\omega}"
        },
        {
          text: "速さ一定で速度ベクトルが角 Δθ だけ回転すると、速度変化 Δv は円の中心を向き、その大きさは微小角近似で |Δv| ≈ vΔθ。",
          math: "a = \\lim_{\\Delta t \\to 0}\\frac{|\\Delta\\vec{v}|}{\\Delta t} = v\\omega = r\\omega^2 = \\frac{v^2}{r}"
        },
        {
          text: "円の中心向きを正として運動方程式 ma = F を立てると、必要な向心力の大きさが求まる。",
          math: "F = ma = mr\\omega^2 = m\\frac{v^2}{r}"
        }
      ],
      example: {
        question: "長さ 0.50 m の軽い糸の先に質量 0.20 kg の小球をつけ、なめらかな水平面上で速さ 3.0 m/s の等速円運動をさせた。角速度 ω と糸の張力 S の大きさを求めよ。",
        math: "\\omega = \\frac{v}{r} = \\frac{3.0}{0.50} = 6.0\\,\\mathrm{rad/s},\\qquad S = m\\frac{v^2}{r} = 0.20\\times\\frac{3.0^2}{0.50} = 3.6\\,\\mathrm{N}",
        answer: "ω = 6.0 rad/s、S = 3.6 N"
      },
      keywords: "等速円運動 角速度 向心加速度 向心力 周期 circular motion centripetal force",
      curriculumNote: "鉛直面内の非等速円運動でも、各瞬間の中心方向運動方程式には同じ m(v²/r) を適用し、エネルギー保存則と連立して解く。",
      source: TEXTBOOK_SOURCE
    },
    {
      id: "physics-accelerating-frame",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "円運動・単振動・万有引力",
      title: "慣性力と遠心力（非慣性系の運動方程式）",
      formula: "\\vec{F}_{\\mathrm{in}} = -m\\vec{a}_0,\\quad F_{\\mathrm{cf}} = mr\\omega^2 = m\\frac{v^2}{r}",
      summary: "加速度運動する観測者（非慣性系）から物体の運動を記述する際に導入する見かけの力（慣性力・遠心力）の公式。",
      conditions: "慣性系に対して加速度 a₀ [m/s²] で運動する座標系から、質量 m [kg] の物体を見るとき。慣性力 F_in [N] は観測者の加速度 a₀ と逆向き。角速度 ω [rad/s] で回転する座標系で回転軸から距離 r [m] に静止して見える物体には、中心から外向きに遠心力 F_cf [N] がはたらく。非慣性系では実在の力の合力 F に慣性力を加えて m a' = F - m a₀ を立てる（慣性系では慣性力を入れず、向心力との二重計上を避ける）。",
      steps: [
        {
          text: "慣性系での物体の加速度 a、観測者の加速度 a₀、観測者から見た相対加速度 a' の関係を書く。",
          math: "\\vec{a} = \\vec{a}_0 + \\vec{a}'"
        },
        {
          text: "慣性系で成り立つ運動方程式 m a = F に代入し、m a₀ を右辺へ移項する。",
          math: "m\\vec{a}' = \\vec{F} + (-m\\vec{a}_0) = \\vec{F} + \\vec{F}_{\\mathrm{in}}"
        },
        {
          text: "等速円運動する回転座標系では観測者の加速度が中心向き rω² なので、その逆向き（中心から遠ざかる向き）に遠心力 mrω² が現れる。",
          math: "\\vec{a}' = \\vec{0}\\ \\text{のとき}\\quad \\vec{F} + \\vec{F}_{\\mathrm{cf}} = \\vec{0},\\quad F_{\\mathrm{cf}} = mr\\omega^2"
        }
      ],
      example: {
        question: "鉛直上向きに加速度 a₀ = 2.2 m/s² で上昇するエレベーターの中で、質量 50 kg の人が床の上に立っている。床から受ける垂直抗力 N の大きさを求めよ（重力加速度 g = 9.8 m/s²）。",
        math: "\\text{エレベーター内の観測者から見ると人は静止し、下向きに慣性力 } ma_0 \\text{ がはたらく。} \\\\ N - mg - ma_0 = 0 \\implies N = m(g + a_0) = 50(9.8 + 2.2) = 50\\times 12.0 = 6.0\\times 10^2\\,\\mathrm{N}",
        answer: "N = 6.0×10² N"
      },
      keywords: "慣性力 遠心力 非慣性系 座標変換 見かけの力 エレベーター inertial force centrifugal",
      curriculumNote: "慣性系で運動方程式を立てる方法と、非慣性系で慣性力を加えてつり合いを立てる方法は数学的に同値である。視点の混同に注意。",
      source: TEXTBOOK_SOURCE
    },
    {
      id: "physics-shm-kinematics",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "円運動・単振動・万有引力",
      title: "単振動の変位・速度・加速度と復元力",
      formula: "x = A\\sin(\\omega t + \\phi),\\quad v = A\\omega\\cos(\\omega t + \\phi),\\quad a = -\\omega^2 x,\\quad F = -Kx",
      summary: "つり合いの位置からの変位に比例して中心向きにはたらく復元力のもとでの単振動を、変位・速度・加速度で表す基本式。",
      conditions: "振動中心（つり合いの位置）を原点 x = 0 とした1次元運動。振幅 A > 0 [m]、角振動数 ω = √(K/m) = 2π/T [rad/s]、初期位相 φ [rad]、復元力定数 K > 0 [N/m]、時刻 t [s]。最大速さは振動中心（x = 0）で v_max = Aω [m/s]、最大加速度は両端（x = ±A）で a_max = Aω² [m/s²]。単振動の力学的エネルギー E = (1/2)mv² + (1/2)Kx² = (1/2)KA² は保存される。",
      steps: [
        {
          text: "半径 A、角速度 ω の等速円運動の x 軸上への正射影として変位を記述する。",
          math: "x = A\\sin(\\omega t + \\phi)"
        },
        {
          text: "円運動の速度ベクトル（大きさ Aω）と向心加速度ベクトル（大きさ Aω²）の正射影（または時間微分）をとる。",
          math: "v = A\\omega\\cos(\\omega t + \\phi),\\qquad a = -A\\omega^2\\sin(\\omega t + \\phi) = -\\omega^2 x"
        },
        {
          text: "運動方程式 ma = F に a = -ω²x を代入すると、変位に比例する中心向きの復元力 F = -Kx が得られ、角振動数と周期が定まる。",
          math: "F = -m\\omega^2 x = -Kx \\implies \\omega = \\sqrt{\\frac{K}{m}},\\quad T = 2\\pi\\sqrt{\\frac{m}{K}}"
        }
      ],
      example: {
        question: "振幅 A = 0.10 m、周期 T = 0.40 s で単振動する物体の角振動数 ω、最大速さ v_max、最大加速度の大きさ a_max を求めよ（円周率 π ≈ 3.14）。",
        math: "\\omega = \\frac{2\\pi}{T} = \\frac{2\\pi}{0.40} = 5.0\\pi \\approx 16\\,\\mathrm{rad/s} \\\\ v_{\\max} = A\\omega = 0.10\\times 5.0\\pi = 0.50\\pi \\approx 1.6\\,\\mathrm{m/s} \\\\ a_{\\max} = A\\omega^2 = 0.10\\times (5.0\\pi)^2 = 2.5\\pi^2 \\approx 25\\,\\mathrm{m/s^2}",
        answer: "ω = 5.0π rad/s（約 16 rad/s）、v_max = 0.50π m/s（約 1.6 m/s）、a_max = 2.5π² m/s²（約 25 m/s²）"
      },
      keywords: "単振動 復元力 角振動数 振幅 位相 等速円運動の正射影 simple harmonic motion SHM",
      curriculumNote: "単振動の問題では、まず合力 F = 0 となる振動中心 x₀ を求め、そこから測った変位 X = x - x₀ で ma = -KX の形に帰着させるのが定石。",
      source: TEXTBOOK_SOURCE
    },
    {
      id: "physics-spring-period",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "円運動・単振動・万有引力",
      title: "ばね振り子の周期",
      formula: "T = 2\\pi\\sqrt{\\frac{m}{k}}",
      summary: "ばね定数 k のばねに質量 m のおもりを付けて単振動させるときの周期。重力下の鉛直・斜面振動でも同じ式が成り立つ。",
      conditions: "フックの法則に従う軽いばね（ばね定数 k > 0 [N/m]）、おもりの質量 m > 0 [kg]、摩擦や空気抵抗が無視できるとき。周期 T [s] は振幅によらず一定（等時性）。鉛直ばね振り子やなめらかな斜面上のばね振り子でも、重力はつり合いの位置をずらすだけで復元力定数 k を変えないため同じ周期となる。",
      steps: [
        {
          text: "鉛直ばね振り子で自然長からのつり合いの伸びを x₀ とすると、つり合い条件より kx₀ = mg。",
          math: "kx_0 = mg"
        },
        {
          text: "つり合いの位置を原点とし鉛直下向きに変位 x をとると、おもりの運動方程式では重力成分が相殺される。",
          math: "ma = mg - k(x_0 + x) = -kx \\implies a = -\\frac{k}{m}x"
        },
        {
          text: "単振動の式 a = -ω²x と比較して角振動数 ω = √(k/m) を得て、周期 T = 2π/ω に代入する。",
          math: "T = \\frac{2\\pi}{\\omega} = 2\\pi\\sqrt{\\frac{m}{k}}"
        }
      ],
      example: {
        question: "ばね定数 k = 40 N/m の軽いばねに質量 m = 0.40 kg のおもりを吊るして鉛直に単振動させた。この振動の周期 T を求めよ（π = 3.14）。",
        math: "T = 2\\pi\\sqrt{\\frac{m}{k}} = 2\\pi\\sqrt{\\frac{0.40}{40}} = 2\\pi\\sqrt{0.010} = 0.20\\pi \\approx 0.63\\,\\mathrm{s}",
        answer: "T = 0.20π s（約 0.63 s）"
      },
      keywords: "ばね振り子 周期 鉛直ばね振り子 ばね定数 等時性 spring pendulum",
      curriculumNote: "鉛直ばね振り子のエネルギー保存では、つり合いの位置を基準に重力と弾性力を合わせた (1/2)kx² を用いると計算が簡潔になる。",
      source: TEXTBOOK_SOURCE
    },
    {
      id: "physics-simple-pendulum",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "円運動・単振動・万有引力",
      title: "単振り子の周期",
      formula: "T = 2\\pi\\sqrt{\\frac{l}{g}}",
      summary: "振れ角が十分に小さい単振り子の周期。おもりの質量や振幅によらず、糸の長さと重力加速度だけで決まる（等時性）。",
      conditions: "伸びない軽い糸の長さ l > 0 [m]、大きさの無視できるおもり、一様な重力加速度 g [m/s²]、空気抵抗なし。振れ角 θ [rad] が十分小さく sinθ ≈ θ が成り立つ微小振動の近似条件が必要。加速度運動する乗り物内では g を見かけの重力加速度 g' の大きさに置き換える。",
      steps: [
        {
          text: "糸が鉛直となす角を θ、最下点から弧に沿った変位を s = lθ とすると、接線方向の復元力は重力の接線成分である。",
          math: "ma = -mg\\sin\\theta"
        },
        {
          text: "振れ角 θ が十分小さいとき近似 sinθ ≈ θ = s/l を用いると、変位 s に比例する復元力の形になる。",
          math: "a \\approx -g\\theta = -\\frac{g}{l}s"
        },
        {
          text: "単振動の加速度 a = -ω²s と比較して ω = √(g/l) を得て、周期 T = 2π/ω を求める。",
          math: "T = \\frac{2\\pi}{\\omega} = 2\\pi\\sqrt{\\frac{l}{g}}"
        }
      ],
      example: {
        question: "長さ l = 2.45 m の単振り子を、重力加速度 g = 9.8 m/s² の場所で小さく振動させたときの周期 T を求めよ（π = 3.14）。",
        math: "T = 2\\pi\\sqrt{\\frac{2.45}{9.8}} = 2\\pi\\sqrt{0.25} = 2\\pi\\times 0.50 = \\pi \\approx 3.14\\,\\mathrm{s}",
        answer: "T = π s（約 3.1 s）"
      },
      keywords: "単振り子 周期 等時性 微小角近似 見かけの重力加速度 simple pendulum",
      curriculumNote: "等時性の破れ（大振幅での周期の伸び）は sinθ < θ によって復元力が弱くなるため生じる。微小角近似の成立条件を意識したい。",
      source: TEXTBOOK_SOURCE
    },
    {
      id: "physics-gravitation",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "円運動・単振動・万有引力",
      title: "万有引力の法則と万有引力による位置エネルギー",
      formula: "F = G\\frac{Mm}{r^2},\\quad U = -G\\frac{Mm}{r}",
      summary: "質量をもつ2物体間にはたらく万有引力の大きさと、無限遠を基準とした万有引力による位置エネルギーの公式。",
      conditions: "質量 M, m [kg] の2質点（または球対称な密度分布をもつ球体の中心間）の距離 r > 0 [m]。万有引力定数 G ≈ 6.67×10⁻¹¹ N·m²/kg²。力 F [N] は常に互いに引き合う向き。位置エネルギー U [J] は無限遠（r → ∞）を基準 U = 0 とするため有限距離では常に U < 0。半径 R [m] の天体表面の重力加速度を g [m/s²] とすると GM = gR² が成り立つ（天体の自転による遠心力を無視した場合）。",
      steps: [
        {
          text: "2物体間には距離の2乗に反比例し質量積に比例する万有引力 F = G(Mm/r²) がはたらく。",
          math: "F(r) = G\\frac{Mm}{r^2}"
        },
        {
          text: "無限遠を基準（U(∞) = 0）とし、無限遠から距離 r まで外力でゆっくり運ぶ仕事を積分して位置エネルギーを求める。",
          math: "U(r) = -\\int_{\\infty}^{r} \\left(-G\\frac{Mm}{r'^2}\\right)dr' = -G\\frac{Mm}{r}"
        },
        {
          text: "天体表面 r = R では万有引力がほぼ重力 mg に等しいため、未知の GM を gR² に書き換えられる。",
          math: "mg = G\\frac{Mm}{R^2} \\implies GM = gR^2"
        }
      ],
      example: {
        question: "地球の半径を R = 6.4×10⁶ m、地表の重力加速度を g = 9.8 m/s² とする。地表からの高さが R（地球中心から距離 2R）の位置における重力加速度 g' と、質量 m = 100 kg の人工衛星の位置エネルギー U を求めよ。",
        math: "g' = \\frac{GM}{(2R)^2} = \\frac{gR^2}{4R^2} = \\frac{g}{4} = \\frac{9.8}{4} = 2.45 \\approx 2.5\\,\\mathrm{m/s^2} \\\\ U = -G\\frac{Mm}{2R} = -\\frac{mgR^2}{2R} = -\\frac{1}{2}mgR = -\\frac{1}{2}(100)(9.8)(6.4\\times 10^6) \\approx -3.1\\times 10^9\\,\\mathrm{J}",
        answer: "g' = 2.5 m/s²、U = -3.1×10⁹ J"
      },
      keywords: "万有引力 万有引力定数 位置エネルギー 無限遠基準 重力加速度 gravitation potential energy",
      curriculumNote: "地表付近（r = R + h, h ≪ R）で U(R+h) - U(R) を近似すると mgh に一致し、物理基礎の位置エネルギー式と連続につながる。",
      source: TEXTBOOK_SOURCE
    },
    {
      id: "physics-kepler-areal-speed",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "円運動・単振動・万有引力",
      title: "ケプラーの法則（面積速度一定・調和の法則）",
      formula: "\\frac{\\Delta S}{\\Delta t} = \\frac{1}{2}rv\\sin\\theta = \\text{一定},\\quad \\frac{T^2}{a^3} = \\frac{4\\pi^2}{GM} = \\text{一定}",
      summary: "万有引力（中心力）のもとで楕円軌道を描く惑星・衛星についての、面積速度一定の法則（第2法則）と周期と半長軸の関係（第3法則）。",
      conditions: "質量 M [kg] の中心天体の万有引力のみを受けて公転する質量 m ≪ M の惑星・衛星。動径の長さ r [m]、速さ v [m/s]、位置ベクトルと速度ベクトルのなす角 θ。面積速度の単位は m²/s。特に近日点（r₁, v₁）と遠日点（r₂, v₂）では θ = 90° なので (1/2)r₁v₁ = (1/2)r₂v₂。第3法則の T [s] は公転周期、a [m] は楕円軌道の半長軸（a = (r₁ + r₂)/2、円軌道では半径 r）。定数 4π²/(GM) は中心天体の質量 M だけで決まる。",
      steps: [
        {
          text: "微小時間 Δt に動径が掃く三角形の面積 ΔS は、底辺 r・高さ (vΔt)sinθ の三角形の面積で表される。",
          math: "\\frac{\\Delta S}{\\Delta t} = \\frac{1}{2}rv\\sin\\theta"
        },
        {
          text: "万有引力は常に中心を向く中心力なので中心まわりの力のモーメントが 0 となり、角運動量 mrv sinθ（したがって面積速度）が一定に保たれる。",
          math: "\\frac{1}{2}r_1 v_1 = \\frac{1}{2}r_2 v_2\\quad (\\text{近日点・遠日点})"
        },
        {
          text: "半径 r の円軌道では運動方程式 mr(2π/T)² = GMm/r² から T²/r³ = 4π²/(GM) が導かれ、楕円軌道でも半長軸 a で同じ定数となる。",
          math: "mr\\left(\\frac{2\\pi}{T}\\right)^2 = G\\frac{Mm}{r^2} \\implies \\frac{T^2}{r^3} = \\frac{4\\pi^2}{GM}"
        }
      ],
      example: {
        question: "地球を回る人工衛星が、近地点距離 r₁ = 7.0×10⁶ m で速さ v₁ = 9.0 km/s、遠地点距離 r₂ = 1.4×10⁷ m の楕円軌道を描いている。遠地点での速さ v₂ を求めよ。また、同じ地球のまわりで半長軸が 4 倍の軌道をもつ別の衛星の公転周期は何倍になるか。",
        math: "\\frac{1}{2}r_1 v_1 = \\frac{1}{2}r_2 v_2 \\implies v_2 = \\frac{r_1}{r_2}v_1 = \\frac{7.0\\times 10^6}{1.4\\times 10^7}\\times 9.0 = 4.5\\,\\mathrm{km/s} \\\\ \\left(\\frac{T_B}{T_A}\\right)^2 = \\left(\\frac{a_B}{a_A}\\right)^3 = 4^3 = 64 \\implies \\frac{T_B}{T_A} = 8",
        answer: "v₂ = 4.5 km/s、周期は 8 倍"
      },
      keywords: "ケプラーの法則 面積速度 楕円軌道 近日点 遠日点 半長軸 調和の法則 Kepler",
      curriculumNote: "楕円軌道の問題では「面積速度一定の法則」と「力学的エネルギー保存の法則」の2式を連立して速度や距離を求めるのが典型手順。",
      source: TEXTBOOK_SOURCE
    },
    {
      id: "physics-satellite-circular-orbit",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "円運動・単振動・万有引力",
      title: "円軌道衛星の速さ・周期・力学的エネルギー",
      formula: "v = \\sqrt{\\frac{GM}{r}},\\quad T = 2\\pi\\sqrt{\\frac{r^3}{GM}},\\quad E = -\\frac{GMm}{2r}",
      summary: "中心天体のまわりを半径 r の円軌道で等速円運動する人工衛星の速さ・周期・力学的エネルギーを与える公式。",
      conditions: "質量 M [kg] の中心天体のまわりを半径 r [m] の円軌道で周回する質量 m ≪ M [kg] の衛星。万有引力定数 G [N·m²/kg²]。天体表面すれすれ（r = R）の円軌道の速さ v₁ = √(GM/R) = √(gR)（地球で約 7.9 km/s）を第一宇宙速度という。円軌道では運動エネルギー K = GMm/(2r) = -U/2 となり、全エネルギーは負の E = -GMm/(2r) となるため、高い軌道（r 大）ほど全エネルギーは大きく速さは遅くなる。",
      steps: [
        {
          text: "万有引力が向心力となる円運動の運動方程式を立て、速さ v を解く。",
          math: "m\\frac{v^2}{r} = G\\frac{Mm}{r^2} \\implies v = \\sqrt{\\frac{GM}{r}}"
        },
        {
          text: "1周の距離 2πr を速さ v で割って公転周期 T を得る。",
          math: "T = \\frac{2\\pi r}{v} = 2\\pi\\sqrt{\\frac{r^3}{GM}}"
        },
        {
          text: "運動エネルギー K = (1/2)mv² = GMm/(2r) と位置エネルギー U = -GMm/r を加えて全エネルギー E を求める。",
          math: "E = K + U = \\frac{GMm}{2r} - \\frac{GMm}{r} = -\\frac{GMm}{2r}"
        }
      ],
      example: {
        question: "地球の半径を R = 6.4×10⁶ m、地表の重力加速度を g = 9.8 m/s² として、地表すれすれの円軌道を描く第一宇宙速度 v₁ を求めよ。",
        math: "GM = gR^2 \\text{ より } v_1 = \\sqrt{\\frac{GM}{R}} = \\sqrt{gR} = \\sqrt{9.8\\times 6.4\\times 10^6} = \\sqrt{62.72\\times 10^6} \\approx 7.9\\times 10^3\\,\\mathrm{m/s}",
        answer: "v₁ ≈ 7.9×10³ m/s（7.9 km/s）"
      },
      keywords: "人工衛星 円軌道 第一宇宙速度 静止衛星 力学的エネルギー satellite orbital speed",
      curriculumNote: "静止衛星の軌道半径は T = 8.64×10⁴ s（1日）を周期式に代入して求まる（地球中心から約 4.2×10⁷ m、約 6.6R）。",
      source: TEXTBOOK_SOURCE
    },
    {
      id: "physics-escape-speed",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "円運動・単振動・万有引力",
      title: "脱出速度（第二宇宙速度）",
      formula: "v_2 = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2gR}",
      summary: "天体の表面から物体を打ち上げて重力圏を振り切り、無限遠まで到達するために必要な最小の初速度。",
      conditions: "質量 M [kg]・半径 R [m]・表面重力加速度 g [m/s²] の天体表面から、空気抵抗や天体の自転を無視して物体を打ち上げるとき。万有引力による力学的エネルギー E = (1/2)mv² - GMm/R ≥ 0 が無限遠到達の条件であり、E = 0 となる最小初速度が脱出速度 v₂ [m/s] である。第一宇宙速度 v₁ = √(gR) の √2 倍にあたり、地表にぶつからない向きであれば打ち上げ方向によらない。",
      steps: [
        {
          text: "天体表面（r = R）で初速度 v₂ を与えた直後の力学的エネルギーを書く。",
          math: "E = \\frac{1}{2}mv_2^2 - G\\frac{Mm}{R}"
        },
        {
          text: "無限遠（r → ∞, U = 0）でちょうど速さ 0 になる最小条件 E = 0 を立てる。",
          math: "\\frac{1}{2}mv_2^2 - G\\frac{Mm}{R} = 0"
        },
        {
          text: "v₂ について解き、GM = gR² を代入して地表重力加速度で表す。",
          math: "v_2 = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2gR} = \\sqrt{2}\\,v_1"
        }
      ],
      example: {
        question: "地球の半径 R = 6.4×10⁶ m、地表の重力加速度 g = 9.8 m/s² とするとき、地表からの脱出速度（第二宇宙速度）v₂ と、地球中心から距離 2R の位置からの脱出速度 v₂' を求めよ。",
        math: "v_2 = \\sqrt{2gR} = \\sqrt{2\\times 9.8\\times 6.4\\times 10^6} = \\sqrt{1.2544\\times 10^8} = 1.12\\times 10^4\\,\\mathrm{m/s} \\\\ v_2' = \\sqrt{\\frac{2GM}{2R}} = \\sqrt{gR} = \\frac{v_2}{\\sqrt{2}} \\approx 7.9\\times 10^3\\,\\mathrm{m/s}",
        answer: "v₂ = 1.12×10⁴ m/s（11.2 km/s）、v₂' ≈ 7.9×10³ m/s（7.9 km/s）"
      },
      keywords: "脱出速度 第二宇宙速度 無限遠 重力圏脱出 力学的エネルギー保存 escape velocity",
      curriculumNote: "軌道エネルギー E の符号により、E < 0 は楕円（円）軌道、E = 0 は放物線軌道、E > 0 は双曲線軌道となる。",
      source: TEXTBOOK_SOURCE
    },

    // ==================== 気体の分子運動・内部エネルギー（16〜23） ====================
    {
      id: "physics-ideal-gas",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "気体の分子運動・内部エネルギー",
      title: "理想気体の状態方程式",
      formula: "PV = nRT = Nk_{\\mathrm{B}}T",
      summary: "理想気体の圧力・体積・物質量（粒子数）・絶対温度を結びつける熱力学の最も基本的な状態方程式。",
      conditions: "分子自身の体積と分子間力を無視できる理想気体（実在気体でも高温・低圧でよく成り立つ）。圧力 P [Pa]、体積 V [m³]、物質量 n [mol]、気体定数 R ≈ 8.31 J/(mol·K)、絶対温度 T = t + 273.15 > 0 [K]。分子総数 N = nN_A とボルツマン定数 k_B = R/N_A ≈ 1.38×10⁻²³ J/K を用いると PV = Nk_B T となる。物理では原則 SI 単位（Pa, m³, K）で統一する。",
      steps: [
        {
          text: "一定量の理想気体についてボイル・シャルルの法則より PV/T が一定値となる。",
          math: "\\frac{PV}{T} = \\text{一定}\\quad (n\\text{ 一定})"
        },
        {
          text: "同温・同圧で体積 V は物質量 n に比例する（アボガドロの法則）ため、1 mol あたりの比例定数を R として状態方程式を得る。",
          math: "PV = nRT"
        },
        {
          text: "n = N/N_A とボルツマン定数 k_B = R/N_A を代入すると粒子数表示になる。",
          math: "PV = \\frac{N}{N_{\\mathrm{A}}}RT = Nk_{\\mathrm{B}}T"
        }
      ],
      example: {
        question: "温度 27 °C（300 K）、体積 8.31×10⁻³ m³ の密閉容器に 0.50 mol の理想気体を入れた。気体の圧力 P を求めよ（R = 8.31 J/(mol·K)）。",
        math: "P = \\frac{nRT}{V} = \\frac{0.50\\times 8.31\\times 300}{8.31\\times 10^{-3}} = 150\\times 10^3 = 1.5\\times 10^5\\,\\mathrm{Pa}",
        answer: "P = 1.5×10⁵ Pa"
      },
      keywords: "理想気体 状態方程式 気体定数 ボルツマン定数 絶対温度 ideal gas law",
      curriculumNote: "化学で使う L·atm 単位系とは異なり、物理の熱力学では仕事（J = Pa·m³）と直結させるため Pa と m³ の SI 単位で計算する。",
      source: TEXTBOOK_SOURCE
    },
    {
      id: "physics-kinetic-pressure",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "気体の分子運動・内部エネルギー",
      title: "気体分子運動論による圧力の式",
      formula: "P = \\frac{Nm\\overline{v^2}}{3V} = \\frac{1}{3}\\rho\\overline{v^2}",
      summary: "容器の壁に衝突する多数の気体分子が与える力積から、マクロな圧力 P をミクロな分子の質量と速さで導く式。",
      conditions: "体積 V = L³ [m³] の立方体容器内に質量 m [kg] の理想気体分子が N 個あり、壁と完全弾性衝突し、分子間の衝突や重力の影響を無視できるモデル。分子の速さの2乗平均 v²̄ = v_x²̄ + v_y²̄ + v_z²̄ [m²/s²]、気体の密度 ρ = Nm/V [kg/m³]。空間的な等方性より v_x²̄ = v_y²̄ = v_z²̄ = (1/3)v²̄ が成り立つ。圧力 P の単位は Pa = N/m²。",
      steps: [
        {
          text: "x 軸に垂直な壁に速度成分 v_x の1分子が完全弾性衝突すると、壁は大きさ 2m|v_x| の力積を受ける。往復距離 2L より1秒あたりの衝突回数は |v_x|/(2L) なので、1分子が壁に及ぼす平均の力を得る。",
          math: "\\bar{f}_1 = 2m|v_x|\\cdot\\frac{|v_x|}{2L} = \\frac{mv_x^2}{L}"
        },
        {
          text: "全 N 個の分子からの平均の力の和を壁の面積 L² で割って圧力 P を表す。",
          math: "P = \\frac{1}{L^2}\\sum_{i=1}^{N}\\frac{mv_{ix}^2}{L} = \\frac{Nm\\overline{v_x^2}}{V}"
        },
        {
          text: "分子の運動方向に偏りがない（等方性）ことから v_x²̄ = (1/3)v²̄ を代入し、密度 ρ = Nm/V でも表す。",
          math: "P = \\frac{Nm\\overline{v^2}}{3V} = \\frac{1}{3}\\rho\\overline{v^2}"
        }
      ],
      example: {
        question: "密度 ρ = 1.2 kg/m³ の気体分子の二乗平均速度が √(v²̄) = 5.0×10² m/s のとき、この気体の圧力 P を求めよ。",
        math: "P = \\frac{1}{3}\\rho\\overline{v^2} = \\frac{1}{3}\\times 1.2\\times (5.0\\times 10^2)^2 = 0.40\\times 2.5\\times 10^5 = 1.0\\times 10^5\\,\\mathrm{Pa}",
        answer: "P = 1.0×10⁵ Pa"
      },
      keywords: "気体分子運動論 圧力 力積 二乗平均 等方性 kinetic theory pressure",
      curriculumNote: "力学の「運動量と力積」から熱力学の「圧力・温度・内部エネルギー」へ橋渡しする重要な理論モデルである。",
      source: TEXTBOOK_SOURCE
    },
    {
      id: "physics-rms-molecular-speed",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "気体の分子運動・内部エネルギー",
      title: "分子の平均並進運動エネルギーと二乗平均速度",
      formula: "\\overline{\\frac{1}{2}mv^2} = \\frac{3}{2}k_{\\mathrm{B}}T = \\frac{3RT}{2N_{\\mathrm{A}}},\\quad v_{\\mathrm{rms}} = \\sqrt{\\overline{v^2}} = \\sqrt{\\frac{3k_{\\mathrm{B}}T}{m}} = \\sqrt{\\frac{3RT}{M}}",
      summary: "理想気体分子1個の平均並進運動エネルギーが絶対温度のみに比例することと、分子の速さの目安（二乗平均速度）を示す公式。",
      conditions: "絶対温度 T [K] の理想気体。分子1個の質量 m [kg]、モル質量 M = mN_A [kg/mol]（化学の g/mol を 10⁻³ 倍して kg/mol に換算する点に注意）。気体定数 R ≈ 8.31 J/(mol·K)、ボルツマン定数 k_B ≈ 1.38×10⁻²³ J/K。平均並進運動エネルギーは分子の種類（質量）によらず温度 T だけで決まり、同じ温度なら軽い分子ほど二乗平均速度 v_rms [m/s] が大きい。",
      steps: [
        {
          text: "分子運動論の圧力式 PV = (1/3)Nm v²̄ を平均並進運動エネルギーで表し、状態方程式 PV = Nk_B T と等置する。",
          math: "\\frac{2}{3}N\\left(\\overline{\\frac{1}{2}mv^2}\\right) = Nk_{\\mathrm{B}}T"
        },
        {
          text: "両辺を整理して、分子1個の平均並進運動エネルギーが (3/2)k_B T であることを得る。",
          math: "\\overline{\\frac{1}{2}mv^2} = \\frac{3}{2}k_{\\mathrm{B}}T = \\frac{3RT}{2N_{\\mathrm{A}}}"
        },
        {
          text: "v²̄ について解き平方根をとると二乗平均速度 v_rms が求まる。分子・分母にアボガドロ定数 N_A を掛けるとモル質量 M の式になる。",
          math: "v_{\\mathrm{rms}} = \\sqrt{\\overline{v^2}} = \\sqrt{\\frac{3k_{\\mathrm{B}}T}{m}} = \\sqrt{\\frac{3RT}{M}}"
        }
      ],
      example: {
        question: "絶対温度 T = 300 K における窒素分子 N₂（モル質量 M = 2.8×10⁻² kg/mol）の二乗平均速度 v_rms を求めよ（R = 8.31 J/(mol·K)）。",
        math: "v_{\\mathrm{rms}} = \\sqrt{\\frac{3RT}{M}} = \\sqrt{\\frac{3\\times 8.31\\times 300}{2.8\\times 10^{-2}}} = \\sqrt{\\frac{7479}{0.028}} \\approx \\sqrt{2.67\\times 10^5} \\approx 5.2\\times 10^2\\,\\mathrm{m/s}",
        answer: "v_rms ≈ 5.2×10² m/s"
      },
      keywords: "二乗平均速度 平均運動エネルギー ボルツマン定数 モル質量 絶対温度 root mean square speed",
      curriculumNote: "常温の空気分子（N₂, O₂）は約 500 m/s で飛び回っており、これが空気中の音速（約 340 m/s）と同程度のオーダーになる理由である。",
      source: TEXTBOOK_SOURCE
    },
    {
      id: "physics-gas-law-constraints",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "気体の分子運動・内部エネルギー",
      title: "ボイル・シャルルの法則と状態変化の制約",
      formula: "\\frac{P_1 V_1}{T_1} = \\frac{P_2 V_2}{T_2}\\quad (n = \\text{一定})",
      summary: "物質量が一定の理想気体について、変化前後の圧力・体積・絶対温度の比が保たれる法則。等温・定圧・定積の各則を統合する。",
      conditions: "物質量 n [mol] が一定の理想気体（気体の漏れ・流入・化学反応がないこと）。圧力 P [Pa]、体積 V [m³]、絶対温度 T > 0 [K]（セルシウス温度は必ず T = t + 273 に直す）。①等温（T 一定）で PV = 一定（ボイルの法則）、②定圧（P 一定）で V/T = 一定（シャルルの法則）、③定積（V 一定）で P/T = 一定。容器を連結して気体を混ぜるときなど n が分かれる場合は Σ(P_i V_i / T_i) = 一定（物質量保存）を用いる。",
      steps: [
        {
          text: "理想気体の状態方程式 PV = nRT を物質量 n と気体定数 R の積について整理する。",
          math: "\\frac{PV}{T} = nR"
        },
        {
          text: "気体の出入りがなく n が一定のとき、右辺は不変なので2状態間でボイル・シャルルの法則が成り立つ。",
          math: "\\frac{P_1 V_1}{T_1} = \\frac{P_2 V_2}{T_2}"
        },
        {
          text: "状態量のうち1つが一定に保たれると、それぞれの基本法則が直ちに得られる。",
          math: "T\\text{一定}: P_1 V_1 = P_2 V_2,\\quad P\\text{一定}: \\frac{V_1}{T_1} = \\frac{V_2}{T_2},\\quad V\\text{一定}: \\frac{P_1}{T_1} = \\frac{P_2}{T_2}"
        }
      ],
      example: {
        question: "圧力 1.0×10⁵ Pa、体積 2.0×10⁻³ m³、温度 27 °C の一定量の理想気体を、体積 1.5×10⁻³ m³、温度 177 °C の状態に変化させた。変化後の圧力 P₂ を求めよ（0 °C = 273 K）。",
        math: "T_1 = 27 + 273 = 300\\,\\mathrm{K},\\qquad T_2 = 177 + 273 = 450\\,\\mathrm{K} \\\\ \\frac{1.0\\times 10^5\\times 2.0\\times 10^{-3}}{300} = \\frac{P_2\\times 1.5\\times 10^{-3}}{450} \\implies P_2 = 1.0\\times 10^5\\times\\frac{2.0}{1.5}\\times\\frac{450}{300} = 2.0\\times 10^5\\,\\mathrm{Pa}",
        answer: "P₂ = 2.0×10⁵ Pa"
      },
      keywords: "ボイルの法則 シャルルの法則 ボイル・シャルルの法則 定積変化 定圧変化 等温変化 物質量保存",
      curriculumNote: "コックを開いて2容器の気体を混合する問題では、個別には n が変わるため総物質量保存 (P₁V₁/T₁)+(P₂V₂/T₂) = P(V₁+V₂)/T を使う。",
      source: TEXTBOOK_SOURCE
    },
    {
      id: "physics-internal-energy-monatomic",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "気体の分子運動・内部エネルギー",
      title: "単原子分子理想気体の内部エネルギー",
      formula: "U = \\frac{3}{2}nRT = \\frac{3}{2}PV,\\quad \\Delta U = \\frac{3}{2}nR\\Delta T",
      summary: "ヘリウムやアルゴンなどの単原子分子理想気体がもつ内部エネルギーを、物質量と絶対温度（または圧力と体積の積）で表す式。",
      conditions: "単原子分子からなる理想気体（分子間力による位置エネルギーおよび分子の回転・振動エネルギーを無視し、3次元の並進運動エネルギーのみが寄与する）。内部エネルギー U [J]、物質量 n [mol]、気体定数 R ≈ 8.31 J/(mol·K)、絶対温度 T [K]、圧力 P [Pa]、体積 V [m³]。U は状態量であり、途中の状態変化の経路によらず n と T だけで決まる。",
      steps: [
        {
          text: "単原子分子1個のもつ熱運動のエネルギーは並進運動エネルギーのみで、その平均値は (3/2)k_B T である。",
          math: "\\bar{\\varepsilon} = \\overline{\\frac{1}{2}mv^2} = \\frac{3}{2}k_{\\mathrm{B}}T"
        },
        {
          text: "物質量 n mol に含まれる分子数 N = nN_A を掛けて総和をとり、N_A k_B = R を用いる。",
          math: "U = N\\bar{\\varepsilon} = nN_{\\mathrm{A}}\\cdot\\frac{3}{2}k_{\\mathrm{B}}T = \\frac{3}{2}nRT"
        },
        {
          text: "状態方程式 PV = nRT を代入すれば U = (3/2)PV が得られ、n 一定の変化では ΔU = (3/2)nRΔT = (3/2)Δ(PV) となる。",
          math: "\\Delta U = \\frac{3}{2}nR\\Delta T = \\frac{3}{2}(P_2 V_2 - P_1 V_1)"
        }
      ],
      example: {
        question: "2.0 mol の単原子分子理想気体の温度を 300 K から 400 K まで上げた。このときの内部エネルギーの増加量 ΔU を求めよ（R = 8.31 J/(mol·K)）。",
        math: "\\Delta U = \\frac{3}{2}nR\\Delta T = \\frac{3}{2}\\times 2.0\\times 8.31\\times (400 - 300) = 3.0\\times 831 = 2493 \\approx 2.5\\times 10^3\\,\\mathrm{J}",
        answer: "ΔU ≈ 2.5×10³ J"
      },
      keywords: "単原子分子 内部エネルギー 状態量 並進運動エネルギー monatomic internal energy",
      curriculumNote: "高校物理の標準問題では「単原子分子理想気体」と明記されることが多いが、二原子・多原子分子では係数 3/2 が f/2 に変わる点に注意。",
      source: TEXTBOOK_SOURCE
    },
    {
      id: "physics-polyatomic-internal-energy",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "気体の分子運動・内部エネルギー",
      title: "多原子分子理想気体の内部エネルギー",
      formula: "U = \\frac{f}{2}nRT,\\quad C_V = \\frac{f}{2}R",
      summary: "エネルギー等分配則に基づき、並進に加えて回転や振動の自由度 f をもつ二原子・多原子分子理想気体の内部エネルギーと定積モル比熱を表す式。",
      conditions: "理想気体の仮定（分子間力による位置エネルギーと分子自身の体積を無視）と古典的エネルギー等分配則が成り立つ温度域で適用する。U は内部エネルギー [J]、n は物質量 [mol]、R ≈ 8.31 J/(mol·K) は気体定数、T [K] は絶対温度、C_V [J/(mol·K)] は定積モル比熱、f（無次元）はその温度域で励起されている分子の自由度。常温付近（およそ 300 K 前後）では振動自由度が量子効果により凍結しており、単原子分子は並進のみで f = 3（U = (3/2)nRT）、二原子分子や直線形多原子分子（N₂, O₂, CO₂ など）は並進3＋回転2で f = 5（U = (5/2)nRT）、非直線形多原子分子（H₂O, CH₄ など）は並進3＋回転3で f = 6（U = 3nRT）となる。極低温では回転自由度も凍結して f = 3 に近づき、高温域では振動自由度が励起されて f がさらに増加する。",
      steps: [
        {
          text: "古典統計力学のエネルギー等分配則により、エネルギーに2乗の形で寄与する1つの自由度あたり平均 (1/2)k_B T が分配される。",
          math: "\\bar{\\varepsilon} = \\frac{f}{2}k_{\\mathrm{B}}T"
        },
        {
          text: "物質量 n mol（分子数 N = nN_A）分を合計し、N_A k_B = R を用いて内部エネルギー U を得る。",
          math: "U = N\\bar{\\varepsilon} = \\frac{f}{2}n(N_{\\mathrm{A}}k_{\\mathrm{B}})T = \\frac{f}{2}nRT"
        },
        {
          text: "常温付近（振動凍結）での代表的な自由度 f は分子の幾何学的構造で決まる。",
          math: "f = 3\\ (\\text{単原子}),\\quad f = 5\\ (\\text{二原子・直線形: 並進3+回転2}),\\quad f = 6\\ (\\text{非直線形多原子: 並進3+回転3})"
        },
        {
          text: "定積変化（W = 0）の吸熱 Q_V = ΔU = nC_V ΔT と比較して定積モル比熱 C_V、マイヤーの関係より定圧モル比熱 C_P と比熱比 γ を得る。",
          math: "C_V = \\frac{f}{2}R,\\qquad C_P = \\frac{f + 2}{2}R,\\qquad \\gamma = \\frac{C_P}{C_V} = 1 + \\frac{2}{f}"
        }
      ],
      example: {
        question: "常温付近（振動自由度は凍結、理想気体とみなす）の気体 2.0 mol の温度を ΔT = 100 K だけ上昇させた。内部エネルギーの増加量 ΔU を、(1) 二原子分子（N₂, 自由度 f = 5）と (2) 非直線形多原子分子（CH₄, 自由度 f = 6）それぞれについて求めよ（R = 8.31 J/(mol·K)）。",
        math: "(1)\\ \\Delta U = \\frac{5}{2}nR\\Delta T = \\frac{5}{2}\\times 2.0\\times 8.31\\times 100 = 4155 \\approx 4.2\\times 10^3\\,\\mathrm{J} \\\\ (2)\\ \\Delta U = \\frac{6}{2}nR\\Delta T = 3\\times 2.0\\times 8.31\\times 100 = 4986 \\approx 5.0\\times 10^3\\,\\mathrm{J}",
        answer: "(1) 約 4.2×10³ J（f = 5）、(2) 約 5.0×10³ J（f = 6）"
      },
      keywords: "多原子分子 二原子分子 自由度 内部エネルギー エネルギー等分配則 回転 並進 定積モル比熱 polyatomic degrees of freedom",
      curriculumNote: "単原子分子（U = (3/2)nRT）の一般化。二原子分子で C_V = (5/2)R、γ = 7/5 となる点は大学入試の熱力学でも頻出である。",
      advanced: true,
      source: TEXTBOOK_SOURCE
    },
    {
      id: "physics-molecular-vibration-modes",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "気体の分子運動・内部エネルギー",
      title: "多原子分子の振動モード数と高温域の比熱",
      formula: "N_{\\mathrm{vib}} = 3N_{\\mathrm{a}} - 5\\ (\\text{直線形}),\\quad 3N_{\\mathrm{a}} - 6\\ (\\text{非直線形}),\\quad C_{V,\\mathrm{high}} = \\left(\\frac{f_{\\mathrm{tr+rot}}}{2} + N_{\\mathrm{vib}}\\right)R",
      summary: "N_a 個の原子からなる多原子分子の基準振動モード数を数え、高温域で振動が十分に励起されたときの定積モル比熱を求める式。",
      conditions: "N_a 個の原子からなる理想気体分子（直線形は N_a ≥ 2、非直線形は N_a ≥ 3）。全座標自由度 3N_a から並進3と回転（直線形2、非直線形3）を引いた残りが基準振動モード数 N_vib（無次元）。1つの基準振動モードは運動エネルギーと弾性位置エネルギーの2つの2乗項をもつため、十分高温（k_B T ≫ hν）で完全に励起されると1モードあたり有効自由度が +2（内部エネルギーに +nRT、C_V に +R）寄与する。低温・常温では量子効果により振動準位への遷移が抑えられ（凍結）、段階的に比熱が上昇する。",
      steps: [
        {
          text: "N_a 個の原子は3次元空間で合計 3N_a 個の独立な座標をもつ。ここから重心の並進（3個）と分子全体の回転（直線形は軸まわりを除き2個、非直線形は3個）を差し引く。",
          math: "N_{\\mathrm{vib}} = \\begin{cases} 3N_{\\mathrm{a}} - 5 & (\\text{直線形}) \\\\ 3N_{\\mathrm{a}} - 6 & (\\text{非直線形}) \\end{cases}"
        },
        {
          text: "各基準振動モードは調和振動子として運動エネルギー (1/2)μq̇² と位置エネルギー (1/2)kq² の2つの2次項をもつため、等分配則により1モードあたり平均 k_B T のエネルギーをもつ。",
          math: "\\bar{\\varepsilon}_{\\mathrm{vib}} = N_{\\mathrm{vib}} \\cdot 2\\left(\\frac{1}{2}k_{\\mathrm{B}}T\\right) = N_{\\mathrm{vib}}k_{\\mathrm{B}}T"
        },
        {
          text: "並進・回転の寄与 (f_{tr+rot}/2)R に振動の寄与 N_vib R を加えると、古典高温極限の定積モル比熱と有効自由度 f = f_{tr+rot} + 2N_vib が得られる。",
          math: "C_{V,\\mathrm{high}} = \\left(\\frac{f_{\\mathrm{tr+rot}}}{2} + N_{\\mathrm{vib}}\\right)R,\\qquad U_{\\mathrm{high}} = \\frac{f_{\\mathrm{tr+rot}} + 2N_{\\mathrm{vib}}}{2}nRT"
        }
      ],
      example: {
        question: "二原子分子（N_a = 2, 直線形）の基準振動モード数 N_vib と、振動まで完全に励起された高温極限での有効自由度 f、定積モル比熱 C_V、定圧モル比熱 C_P、比熱比 γ を求めよ。",
        math: "N_{\\mathrm{vib}} = 3(2) - 5 = 1,\\qquad f = 3 + 2 + 2\\times 1 = 7 \\\\ C_V = \\frac{7}{2}R,\\qquad C_P = C_V + R = \\frac{9}{2}R,\\qquad \\gamma = \\frac{C_P}{C_V} = \\frac{9}{7} \\approx 1.29",
        answer: "N_vib = 1、f = 7、C_V = (7/2)R、C_P = (9/2)R、γ = 9/7"
      },
      keywords: "振動自由度 基準振動 モード数 多原子分子 量子効果 比熱の温度依存性 vibrational modes",
      curriculumNote: "常温と高温で気体の比熱が階段状に変化する現象は、古典物理では説明できず、原子分野の量子化（エネルギー準位の離散性）とつながる発展内容。",
      advanced: true,
      source: TEXTBOOK_SOURCE
    },
    {
      id: "physics-mayer-heat-capacities",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "気体の分子運動・内部エネルギー",
      title: "定積・定圧モル比熱とマイヤーの関係",
      formula: "Q_V = nC_V\\Delta T,\\quad Q_P = nC_P\\Delta T,\\quad C_P - C_V = R,\\quad \\gamma = \\frac{C_P}{C_V}",
      summary: "理想気体の定積モル比熱 C_V と定圧モル比熱 C_P の定義、および両者の差が気体定数 R に等しいというマイヤーの関係式。",
      conditions: "物質量 n [mol] の理想気体の温度を ΔT [K] 変化させるとき。吸熱量 Q_V, Q_P [J]、定積モル比熱 C_V [J/(mol·K)]、定圧モル比熱 C_P [J/(mol·K)]、気体定数 R ≈ 8.31 J/(mol·K)、比熱比 γ > 1（無次元）。理想気体では過程の種類（定圧・断熱など）によらず、内部エネルギー変化は常に ΔU = nC_V ΔT と書ける。単原子分子では C_V = (3/2)R, C_P = (5/2)R, γ = 5/3。",
      steps: [
        {
          text: "定積変化（ΔV = 0 より仕事 W = 0）に熱力学第一法則を適用すると、吸熱がすべて内部エネルギー変化になる。",
          math: "Q_V = \\Delta U = nC_V\\Delta T"
        },
        {
          text: "理想気体の内部エネルギーは温度だけで決まるため、定圧変化でも同じ温度変化 ΔT に対する内部エネルギー変化は ΔU = nC_V ΔT である。",
          math: "\\Delta U = nC_V\\Delta T"
        },
        {
          text: "定圧変化で気体が外部へする仕事は W = PΔV = nRΔT なので、第一法則 Q_P = ΔU + W に代入して両辺を nΔT で割る。",
          math: "nC_P\\Delta T = nC_V\\Delta T + nR\\Delta T \\implies C_P - C_V = R"
        }
      ],
      example: {
        question: "2.0 mol の単原子分子理想気体を定圧のまま 50 K だけ昇温した。吸収した熱量 Q_P、内部エネルギーの増加 ΔU、気体が外部へした仕事 W を求めよ（R = 8.31 J/(mol·K)）。",
        math: "\\Delta U = n\\left(\\frac{3}{2}R\\right)\\Delta T = 2.0\\times\\frac{3}{2}(8.31)\\times 50 = 1246.5 \\approx 1.25\\times 10^3\\,\\mathrm{J} \\\\ W = nR\\Delta T = 2.0\\times 8.31\\times 50 = 831\\,\\mathrm{J} \\\\ Q_P = n\\left(\\frac{5}{2}R\\right)\\Delta T = \\Delta U + W = 2077.5 \\approx 2.08\\times 10^3\\,\\mathrm{J}",
        answer: "Q_P ≈ 2.08×10³ J、ΔU ≈ 1.25×10³ J、W = 831 J"
      },
      keywords: "定積モル比熱 定圧モル比熱 マイヤーの関係 比熱比 Mayer relation molar heat capacity",
      curriculumNote: "定圧変化では与えた熱の一部が膨張仕事に使われるため、同じ昇温でも必ず C_P > C_V となり、その差がちょうど 1 mol あたりの膨張仕事 R に一致する。",
      source: TEXTBOOK_SOURCE
    },

    // ==================== 熱力学第一法則・熱機関（24〜29） ====================
    {
      id: "physics-first-law",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "熱力学第一法則・熱機関",
      title: "熱力学第一法則（エネルギー保存則）",
      formula: "\\Delta U = Q - W = Q + W_{\\mathrm{in}}\\quad (Q = \\Delta U + W)",
      summary: "気体に出入りする熱量・仕事・内部エネルギー変化のエネルギー保存則。仕事の向き（外部へした仕事か、外部からされた仕事か）の符号規約が要。",
      conditions: "すべての項のSI単位は J。符号規約を厳密に区別する：① ΔU = U_後 - U_前 は気体の内部エネルギーの増加（増加で正）、② Q は気体が外部から「吸収した」熱量（吸熱で Q > 0、放熱で Q < 0）、③ W は気体が外部へ「した」仕事（膨張で W > 0、圧縮で W < 0）、④ W_in = -W は気体が外部から「された」仕事（圧縮で W_in > 0、膨張で W_in < 0）。教科書・問題文で ΔU = Q + W_in と Q = ΔU + W のどちらの記号定義かが異なるため、必ず仕事の主語を確認する。",
      steps: [
        {
          text: "気体が外部から熱量 Q を受け取り、同時に外部から仕事 W_in をされたとき、エネルギー保存則より内部エネルギーの増加 ΔU が定まる。",
          math: "\\Delta U = Q + W_{\\mathrm{in}}"
        },
        {
          text: "気体が外部へした仕事 W = -W_in を用いると、吸収した熱が内部エネルギー増加と外部への仕事に分配される形になる。",
          math: "\\Delta U = Q - W \\iff Q = \\Delta U + W"
        },
        {
          text: "代表的な状態変化（理想気体）に適用すると、それぞれ特徴的なエネルギー収支が得られる。",
          math: "\\text{定積}(W=0): Q = \\Delta U,\\quad \\text{等温}(\\Delta U=0): Q = W,\\quad \\text{断熱}(Q=0): \\Delta U = -W = W_{\\mathrm{in}}"
        }
      ],
      example: {
        question: "密閉容器内の気体が外部から 500 J の熱量を吸収した。(1) 気体が膨張して外部へ 180 J の仕事をした場合、(2) 逆に外部から 180 J の仕事をされて圧縮された場合、それぞれの内部エネルギー変化 ΔU を求めよ。",
        math: "(1)\\ Q = +500\\,\\mathrm{J},\\ W = +180\\,\\mathrm{J}\\ (W_{\\mathrm{in}} = -180\\,\\mathrm{J}) \\implies \\Delta U = Q - W = 500 - 180 = +320\\,\\mathrm{J} \\\\ (2)\\ Q = +500\\,\\mathrm{J},\\ W_{\\mathrm{in}} = +180\\,\\mathrm{J}\\ (W = -180\\,\\mathrm{J}) \\implies \\Delta U = Q + W_{\\mathrm{in}} = 500 + 180 = +680\\,\\mathrm{J}",
        answer: "(1) +320 J（320 J 増加）、(2) +680 J（680 J 増加）"
      },
      keywords: "熱力学第一法則 内部エネルギー 吸熱 放熱 外部にした仕事 外部からされた仕事 符号規約 first law",
      curriculumNote: "物理の熱力学計算で最も多い誤答は W と W_in の符号の取り違え。立式前に「膨張なら外部へ仕事をしたので ΔU が減る側」と物理的直感で検算する。",
      source: TEXTBOOK_SOURCE
    },
    {
      id: "physics-gas-boundary-work",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "熱力学第一法則・熱機関",
      title: "気体の膨張・圧縮による仕事（P-Vグラフの面積）",
      formula: "W = P\\Delta V\\ (\\text{定圧}),\\quad W = \\int_{V_1}^{V_2} P\\,dV,\\quad W_{\\mathrm{in}} = -W",
      summary: "ピストンを押して膨張・圧縮する気体が外部へする仕事を、圧力と体積変化および P-V グラフの符号付き面積で求める式。",
      conditions: "圧力 P [Pa] の気体が準静的に体積 V₁ から V₂ [m³] へ変化するとき。**符号規約**：W [J] は「気体が外部へした仕事」であり、膨張（ΔV = V₂ - V₁ > 0）で W > 0、圧縮（ΔV < 0）で W < 0、定積（ΔV = 0）で W = 0。「外部から気体にされた仕事」は符号を反転した W_in = -W = -∫P dV。準静的変化でのみ P-V グラフ下の面積が W になる（真空への断熱自由膨張では外圧が 0 のため W = 0 であり、PΔV は使えない）。",
      steps: [
        {
          text: "断面積 S [m²] のピストンを圧力 P の気体が押す力は F = PS である。",
          math: "F = PS"
        },
        {
          text: "ピストンが微小距離 Δx だけ外側へ動くとき、気体が外部へする微小仕事は体積増加 ΔV = SΔx を用いて PΔV となる。",
          math: "\\Delta W = F\\Delta x = P(S\\Delta x) = P\\Delta V"
        },
        {
          text: "定圧変化では W = P(V₂ - V₁)。圧力が変化する準静的過程では、V₁ から V₂ までの積分（P-V 図と V 軸の間の符号付き面積）で求める。",
          math: "W = \\int_{V_1}^{V_2} P\\,dV,\\qquad W_{\\text{等温}} = nRT\\ln\\frac{V_2}{V_1}"
        }
      ],
      example: {
        question: "圧力 P = 2.0×10⁵ Pa を一定に保ったまま、気体の体積を 1.5×10⁻³ m³ から 4.0×10⁻³ m³ まで膨張させた。気体が外部へした仕事 W と、気体が外部からされた仕事 W_in を求めよ。",
        math: "\\Delta V = (4.0 - 1.5)\\times 10^{-3} = 2.5\\times 10^{-3}\\,\\mathrm{m^3} \\\\ W = P\\Delta V = (2.0\\times 10^5)(2.5\\times 10^{-3}) = +5.0\\times 10^2\\,\\mathrm{J},\\qquad W_{\\mathrm{in}} = -W = -5.0\\times 10^2\\,\\mathrm{J}",
        answer: "外部へした仕事 W = +5.0×10² J、外部からされた仕事 W_in = -5.0×10² J"
      },
      keywords: "気体の仕事 膨張仕事 定圧変化 P-Vグラフ 面積 準静的変化 符号規約 boundary work",
      curriculumNote: "P-V 図で直線的に圧力が変わる過程では台形の面積として W = (1/2)(P₁ + P₂)(V₂ - V₁) をすぐに計算できる。",
      source: TEXTBOOK_SOURCE
    },
    {
      id: "physics-adiabatic-poisson",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "熱力学第一法則・熱機関",
      title: "断熱変化とポアソンの公式",
      formula: "PV^{\\gamma} = \\text{一定},\\quad TV^{\\gamma - 1} = \\text{一定}\\quad \\left(\\gamma = \\frac{C_P}{C_V}\\right)",
      summary: "可逆断熱変化をする理想気体の圧力・体積・温度を結びつけるポアソンの公式。",
      conditions: "外部との熱の出入りがない（Q = 0）可逆断熱変化を行う一定量 n の理想気体。圧力 P [Pa]、体積 V [m³]、絶対温度 T [K]、比熱比 γ = C_P/C_V > 1（単原子分子理想気体で γ = 5/3、常温二原子分子で γ = 7/5）。比熱比 γ が温度によらず一定とみなせる範囲で適用する。γ > 1 のため P-V 図上で断熱曲線は等温曲線（PV = 一定）より傾きが急になる。断熱膨張では仕事をする分だけ温度が下がり、断熱圧縮では温度が上がる。非準静的な自由膨張には適用できない。",
      steps: [
        {
          text: "準静的断熱変化（dQ = 0）に対する微小変化の熱力学第一法則を書く。",
          math: "nC_V\\,dT + P\\,dV = 0"
        },
        {
          text: "状態方程式 PV = nRT の微小変化 P dV + V dP = nR dT から dT を消去し、マイヤーの関係 C_P - C_V = R を用いる。",
          math: "C_V(P\\,dV + V\\,dP) + RP\\,dV = 0 \\implies C_V V\\,dP + C_P P\\,dV = 0"
        },
        {
          text: "両辺を C_V PV で割り、γ = C_P/C_V を一定とみなして積分するとポアソンの公式 PV^γ = 一定 が得られる。",
          math: "\\frac{dP}{P} + \\gamma\\frac{dV}{V} = 0 \\implies \\ln P + \\gamma\\ln V = \\text{一定} \\implies PV^{\\gamma} = \\text{一定}"
        },
        {
          text: "状態方程式 P = nRT/V を代入して P を消去すると、温度と体積の関係 TV^(γ-1) = 一定 が得られる。",
          math: "\\left(\\frac{nRT}{V}\\right)V^{\\gamma} = \\text{一定} \\implies TV^{\\gamma - 1} = \\text{一定}"
        }
      ],
      example: {
        question: "温度 T₁ = 300 K、体積 V₁ の単原子分子理想気体（γ = 5/3）を準静的に断熱圧縮して体積を V₂ = (1/8)V₁ にした。圧縮後の絶対温度 T₂ と圧力比 P₂/P₁ を求めよ。",
        math: "T_2 = T_1\\left(\\frac{V_1}{V_2}\\right)^{\\gamma - 1} = 300\\times 8^{2/3} = 300\\times 4 = 1200\\,\\mathrm{K} \\\\ \\frac{P_2}{P_1} = \\left(\\frac{V_1}{V_2}\\right)^{\\gamma} = 8^{5/3} = 2^5 = 32",
        answer: "T₂ = 1.2×10³ K（1200 K）、P₂/P₁ = 32 倍"
      },
      keywords: "断熱変化 ポアソンの公式 比熱比 断熱膨張 断熱圧縮 準静的 adiabatic Poisson",
      curriculumNote: "高校物理では結果として与えられることも多いが、微積分による導出を押さえておくと断熱曲線と等温曲線の傾き比較まで一貫して理解できる。",
      advanced: true,
      source: TEXTBOOK_SOURCE
    },
    {
      id: "physics-pv-cycle-work",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "熱力学第一法則・熱機関",
      title: "熱サイクル1周の正味の仕事とエネルギー収支",
      formula: "W_{\\mathrm{net}} = \\oint P\\,dV = Q_{\\mathrm{in}} - Q_{\\mathrm{out}},\\quad \\Delta U_{\\mathrm{cycle}} = 0",
      summary: "気体が状態変化を一巡して元の状態に戻る熱サイクルにおいて、P-V 図の閉曲線が囲む面積が1周の正味の仕事に等しいことを表す式。",
      conditions: "準静的に閉じた経路を一巡する熱サイクル。1周すると温度・圧力・体積が初期状態に戻るため、状態量である内部エネルギーの1周あたりの変化は ΔU_cycle = 0。W_net [J] は1サイクルで気体が外部へした正味の仕事で、P-V 図上で時計回り（熱機関）なら W_net > 0、反時計回り（冷凍機・ヒートポンプ）なら W_net < 0。Q_in > 0 [J] は吸熱過程の総和、Q_out > 0 [J] は放熱過程の放出熱量（大きさ）の総和。",
      steps: [
        {
          text: "内部エネルギー U は状態量なので、元の状態に戻る1サイクル全体での変化量は必ず 0 になる。",
          math: "\\Delta U_{\\mathrm{cycle}} = 0"
        },
        {
          text: "1サイクル全体に熱力学第一法則を適用すると、正味の吸収熱が正味の仕事に等しい。",
          math: "Q_{\\mathrm{in}} - Q_{\\mathrm{out}} = \\Delta U_{\\mathrm{cycle}} + W_{\\mathrm{net}} = W_{\\mathrm{net}}"
        },
        {
          text: "膨張行程の正の面積と圧縮行程の負の面積を足し合わせると、P-V 図の閉ループ内部の面積が W_net に一致する。",
          math: "W_{\\mathrm{net}} = W_{\\text{膨張}} + W_{\\text{圧縮}} = \\oint P\\,dV"
        }
      ],
      example: {
        question: "P-V 図上で、圧力 P₁ = 1.0×10⁵ Pa と P₂ = 3.0×10⁵ Pa、体積 V₁ = 2.0×10⁻³ m³ と V₂ = 5.0×10⁻³ m³ を頂点とする長方形の熱サイクルを時計回りに1周させた。このサイクルで気体が外部へした正味の仕事 W_net を求めよ。",
        math: "W_{\\mathrm{net}} = (P_2 - P_1)(V_2 - V_1) = (3.0 - 1.0)\\times 10^5 \\times (5.0 - 2.0)\\times 10^{-3} = 2.0\\times 10^5 \\times 3.0\\times 10^{-3} = 6.0\\times 10^2\\,\\mathrm{J}",
        answer: "W_net = 6.0×10² J"
      },
      keywords: "熱サイクル P-V図 正味の仕事 閉曲線 面積 内部エネルギー変化ゼロ thermal cycle",
      curriculumNote: "複雑なサイクルでも「各過程の ΔU, W, Q の表」を作れば、最後に ΣΔU = 0 と ΣQ = ΣW で強力な検算ができる。",
      source: TEXTBOOK_SOURCE
    },
    {
      id: "physics-heat-engine-efficiency",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "熱力学第一法則・熱機関",
      title: "熱機関の熱効率",
      formula: "e = \\frac{W_{\\mathrm{net}}}{Q_{\\mathrm{in}}} = \\frac{Q_{\\mathrm{in}} - Q_{\\mathrm{out}}}{Q_{\\mathrm{in}}} = 1 - \\frac{Q_{\\mathrm{out}}}{Q_{\\mathrm{in}}}",
      summary: "熱機関が1サイクルに吸収した熱量のうち、どれだけの割合を正味の仕事に変換できたかを表す指標。",
      conditions: "1サイクルで気体が外部から吸収する熱量の総和 Q_in > 0 [J]、外部へ放出する熱量の総和（大きさ）Q_out > 0 [J]、正味の仕事 W_net = Q_in - Q_out > 0 [J]。熱効率 e は無次元量（0 < e < 1、百分率で示すこともある）。熱力学第二法則により Q_out = 0（すなわち e = 1）の熱機関は実現できない。注意：分母 Q_in は「正味の吸熱 Q_in - Q_out」ではなく「吸熱過程（Q > 0）で受け取った熱量だけの合計」である。",
      steps: [
        {
          text: "熱サイクル1周では ΔU = 0 より、正味の仕事は吸収熱と放出熱の差になる。",
          math: "W_{\\mathrm{net}} = Q_{\\mathrm{in}} - Q_{\\mathrm{out}}"
        },
        {
          text: "投入した燃料・高温源からの総吸収熱 Q_in に対する正味の仕事 W_net の比として熱効率を定義する。",
          math: "e = \\frac{W_{\\mathrm{net}}}{Q_{\\mathrm{in}}}"
        },
        {
          text: "W_net = Q_in - Q_out を代入して、吸収熱と放出熱の比による表現を得る。",
          math: "e = \\frac{Q_{\\mathrm{in}} - Q_{\\mathrm{out}}}{Q_{\\mathrm{in}}} = 1 - \\frac{Q_{\\mathrm{out}}}{Q_{\\mathrm{in}}}"
        }
      ],
      example: {
        question: "ある熱機関が1サイクルに高温熱源から Q_in = 8.0×10² J の熱量を吸収し、低温熱源へ Q_out = 5.6×10² J の熱量を放出している。1サイクルの正味の仕事 W_net と熱効率 e を求めよ。",
        math: "W_{\\mathrm{net}} = Q_{\\mathrm{in}} - Q_{\\mathrm{out}} = 8.0\\times 10^2 - 5.6\\times 10^2 = 2.4\\times 10^2\\,\\mathrm{J} \\\\ e = \\frac{W_{\\mathrm{net}}}{Q_{\\mathrm{in}}} = \\frac{2.4\\times 10^2}{8.0\\times 10^2} = 0.30\\ (30\\%)",
        answer: "W_net = 2.4×10² J、e = 0.30（30%）"
      },
      keywords: "熱効率 熱機関 吸収熱 放出熱 熱力学第二法則 heat engine efficiency",
      curriculumNote: "各過程ごとに Q > 0（吸熱）か Q < 0（放熱）かを判定し、Q > 0 の過程だけを足して分母の Q_in を作ることが最重要ポイント。",
      source: TEXTBOOK_SOURCE
    },
    {
      id: "physics-carnot-efficiency",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "熱力学第一法則・熱機関",
      title: "カルノーサイクルの理論最大熱効率",
      formula: "e_{\\mathrm{C}} = 1 - \\frac{T_{\\mathrm{L}}}{T_{\\mathrm{H}}} = \\frac{T_{\\mathrm{H}} - T_{\\mathrm{L}}}{T_{\\mathrm{H}}}",
      summary: "2つの熱源間で動作する可逆熱機関（カルノーサイクル）が達成できる理論上の最大熱効率を絶対温度比で表す式。",
      conditions: "高温熱源の絶対温度 T_H [K] と低温熱源の絶対温度 T_L [K]（0 < T_L < T_H）。必ずセルシウス温度ではなく絶対温度 [K] を用いる。2つの等温変化と2つの断熱変化からなる可逆サイクル（カルノーサイクル）の熱効率 e_C（無次元）は作業物質の種類によらず T_H, T_L のみで決まり、カルノーの定理により同じ2熱源間で働くあらゆる熱機関の熱効率は e ≤ e_C を超えられない。",
      steps: [
        {
          text: "理想気体によるカルノーサイクルでは、等温膨張（T_H）での吸熱と等温圧縮（T_L）での放熱（大きさ）は次の通り。",
          math: "Q_{\\mathrm{in}} = nRT_{\\mathrm{H}}\\ln\\frac{V_2}{V_1},\\qquad Q_{\\mathrm{out}} = nRT_{\\mathrm{L}}\\ln\\frac{V_3}{V_4}"
        },
        {
          text: "残りの2つの断熱変化にポアソンの公式 T V^(γ-1) = 一定 を適用すると、体積比が等しくなる。",
          math: "T_{\\mathrm{H}}V_2^{\\gamma - 1} = T_{\\mathrm{L}}V_3^{\\gamma - 1},\\quad T_{\\mathrm{H}}V_1^{\\gamma - 1} = T_{\\mathrm{L}}V_4^{\\gamma - 1} \\implies \\frac{V_2}{V_1} = \\frac{V_3}{V_4}"
        },
        {
          text: "したがって Q_out / Q_in = T_L / T_H となり、熱効率の定義へ代入するとカルノー効率が得られる。",
          math: "e_{\\mathrm{C}} = 1 - \\frac{Q_{\\mathrm{out}}}{Q_{\\mathrm{in}}} = 1 - \\frac{T_{\\mathrm{L}}}{T_{\\mathrm{H}}}"
        }
      ],
      example: {
        question: "高温熱源の温度 327 °C と低温熱源の温度 27 °C の間で動作する熱機関の理論上の最大熱効率 e_C を求めよ（0 °C = 273 K）。",
        math: "T_{\\mathrm{H}} = 327 + 273 = 600\\,\\mathrm{K},\\qquad T_{\\mathrm{L}} = 27 + 273 = 300\\,\\mathrm{K} \\\\ e_{\\mathrm{C}} = 1 - \\frac{T_{\\mathrm{L}}}{T_{\\mathrm{H}}} = 1 - \\frac{300}{600} = 0.50\\ (50\\%)",
        answer: "e_C = 0.50（50%）"
      },
      keywords: "カルノーサイクル カルノー効率 可逆熱機関 最大熱効率 絶対温度 Carnot efficiency",
      curriculumNote: "熱効率を高めるには T_H を高く、T_L を低くする必要があるが、絶対零度 T_L = 0 K は実現できないため e_C < 1 に制限される。",
      advanced: true,
      source: TEXTBOOK_SOURCE
    },

    // ==================== 正弦波・ドップラー効果（30〜33） ====================
    {
      id: "physics-traveling-sine",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "正弦波・ドップラー効果",
      title: "進行する正弦波の式",
      formula: "y(x, t) = A\\sin\\left\\{2\\pi\\left(\\frac{t}{T} - \\frac{x}{\\lambda}\\right) + \\phi_0\\right\\}",
      summary: "x 軸の正の向きに一定の速さで伝わる正弦波について、任意の位置 x と時刻 t における媒質の変位 y を表す波動式。",
      conditions: "振幅 A > 0 [m]、周期 T > 0 [s]、波長 λ > 0 [m]、初期位相 φ₀ [rad]、波の速さ v = λ/T = fλ [m/s]。位置 x [m]、時刻 t [s]、変位 y [m]。**進行方向による符号**：x 軸の正の向きに進む波は (t/T - x/λ)、負の向きに進む波は (t/T + x/λ) となる。角振動数 ω = 2π/T [rad/s]・波数 k = 2π/λ [rad/m] を使えば y = A sin(ωt ∓ kx + φ₀)。",
      steps: [
        {
          text: "原点 x = 0 における媒質の単振動を時刻 t の関数として表す。",
          math: "y(0, t) = A\\sin\\left(\\frac{2\\pi}{T}t + \\phi_0\\right)"
        },
        {
          text: "波が x 軸の正の向きに速さ v で伝わるとき、位置 x の媒質は原点より時間 x/v だけ遅れて同じ振動をする。",
          math: "y(x, t) = y\\left(0,\\, t - \\frac{x}{v}\\right) = A\\sin\\left\\{\\frac{2\\pi}{T}\\left(t - \\frac{x}{v}\\right) + \\phi_0\\right\\}"
        },
        {
          text: "波の基本式 vT = λ を代入して整理すると、時間と空間の対称な式が得られる。",
          math: "y(x, t) = A\\sin\\left\\{2\\pi\\left(\\frac{t}{T} - \\frac{x}{\\lambda}\\right) + \\phi_0\\right\\}"
        }
      ],
      example: {
        question: "振幅 A = 0.20 m、周期 T = 0.50 s、波長 λ = 2.0 m、初期位相 φ₀ = 0 で x 軸の正の向きに進む正弦波がある。波の速さ v と、位置 x = 0.50 m・時刻 t = 0.25 s における変位 y を求めよ。",
        math: "v = \\frac{\\lambda}{T} = \\frac{2.0}{0.50} = 4.0\\,\\mathrm{m/s} \\\\ y(0.50, 0.25) = 0.20\\sin\\left\\{2\\pi\\left(\\frac{0.25}{0.50} - \\frac{0.50}{2.0}\\right)\\right\\} = 0.20\\sin\\left(2\\pi\\times 0.25\\right) = 0.20\\sin\\frac{\\pi}{2} = +0.20\\,\\mathrm{m}",
        answer: "v = 4.0 m/s、y = +0.20 m"
      },
      keywords: "正弦波 進行波 波の式 位相 波長 周期 y-xグラフ y-tグラフ traveling wave",
      curriculumNote: "t を固定すると波形（y-x グラフ）、x を固定すると各点の単振動（y-t グラフ）になる。定常波は逆向きに進む2つの正弦波の和から導かれる。",
      source: TEXTBOOK_SOURCE
    },
    {
      id: "physics-wave-path-phase",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "正弦波・ドップラー効果",
      title: "波の干渉条件（経路差と位相差）",
      formula: "\\Delta\\phi = \\frac{2\\pi}{\\lambda}|l_1 - l_2|,\\quad |l_1 - l_2| = m\\lambda\\ (\\text{強}),\\quad \\left(m + \\frac{1}{2}\\right)\\lambda\\ (\\text{弱})",
      summary: "2つの波源から出た波が重なり合う点の強め合い・弱め合いを、経路差 |l₁ - l₂| と波長 λ の関係で判定する公式。",
      conditions: "同じ波長 λ [m]・同じ振動数の波を出す2波源 S₁, S₂ から観測点 P までの距離 l₁, l₂ [m]、整数 m = 0, 1, 2, …。上の式は2波源が**同位相**で振動するときの条件。2波源が**逆位相**（初期位相差 π）のときは条件が入れ替わり、|l₁ - l₂| = (m + 1/2)λ で強め合い、mλ で弱め合う。振幅の等しい2波が強め合う点は腹（振幅 2A）、弱め合う点は節（振幅 0）となり、腹線・節線は S₁, S₂ を焦点とする双曲線になる。",
      steps: [
        {
          text: "波が1波長 λ 進むごとに位相は 2π rad ずれるので、経路差 Δl = |l₁ - l₂| による位相差 Δφ を求める。",
          math: "\\Delta\\phi = \\frac{2\\pi}{\\lambda}|l_1 - l_2|"
        },
        {
          text: "同位相の2波源では、到達波の位相差が 2π の整数倍のとき同位相で重なり強め合う。",
          math: "\\frac{2\\pi}{\\lambda}|l_1 - l_2| = 2m\\pi \\implies |l_1 - l_2| = m\\lambda"
        },
        {
          text: "位相差が π の奇数倍のとき逆位相で打ち消し合い弱め合う。",
          math: "\\frac{2\\pi}{\\lambda}|l_1 - l_2| = (2m + 1)\\pi \\implies |l_1 - l_2| = \\left(m + \\frac{1}{2}\\right)\\lambda"
        }
      ],
      example: {
        question: "同位相で振動する2つの波源 S₁, S₂ から波長 λ = 0.40 m の水面波が出ている。S₁P = 2.6 m、S₂P = 1.6 m の点 P は強め合う点か、弱め合う点かを判定せよ。",
        math: "|l_1 - l_2| = |2.6 - 1.6| = 1.0\\,\\mathrm{m},\\qquad \\frac{|l_1 - l_2|}{\\lambda} = \\frac{1.0}{0.40} = 2.5 = 2 + \\frac{1}{2}",
        answer: "経路差が半波長の奇数倍（m = 2）なので弱め合う点（節）"
      },
      keywords: "波の干渉 経路差 位相差 同位相 逆位相 腹線 節線 interference path difference",
      curriculumNote: "水面波や音波の干渉だけでなく、ヤングの実験・回折格子・薄膜干渉といった光波干渉のすべてに共通する根幹の原理である。",
      source: TEXTBOOK_SOURCE
    },
    {
      id: "physics-huygens-diffraction-polarization",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "正弦波・ドップラー効果",
      title: "ホイヘンスの原理と波の屈折・回折・偏光",
      formula: "\\frac{\\sin i}{\\sin r} = \\frac{v_1}{v_2} = \\frac{\\lambda_1}{\\lambda_2} = n_{12},\\quad I = I_0\\cos^2\\theta",
      summary: "ホイヘンスの原理（素元波の包絡面）から導かれる波の屈折の法則、および波の回折と横波特有の偏光（マリュスの法則）の式。",
      conditions: "媒質1から媒質2へ波が進むときの入射角 i、屈折角 r（境界面の法線となす角）、各媒質での波の速さ v₁, v₂ [m/s]、波長 λ₁, λ₂ [m]、媒質1に対する媒質2の相対屈折率 n₁₂（無次元）。媒質が変わっても振動数 f [Hz] は変化しない。回折はすきまの幅や障害物が波長 λ 程度以下のとき顕著になる。偏光は横波（光など）のみで起こり、強度 I₀ [W/m²] の直線偏光が偏光方向と角 θ をなす偏光板を通過するときの透過強度は I = I₀cos²θ（自然光が1枚目の偏光板を通ると I₀/2）。",
      steps: [
        {
          text: "ホイヘンスの原理より、波面上の各点から球面状の素元波が広がり、その共通接面（包絡面）が次の波面になる。",
          math: "\\mathrm{BC} = v_1\\Delta t,\\qquad \\mathrm{AD} = v_2\\Delta t"
        },
        {
          text: "境界面上の共通斜辺 AC に対して直角三角形 ABC, ADC より sin i = BC/AC、sin r = AD/AC を立てて比をとる。",
          math: "\\frac{\\sin i}{\\sin r} = \\frac{v_1\\Delta t}{v_2\\Delta t} = \\frac{v_1}{v_2} = \\frac{f\\lambda_1}{f\\lambda_2} = \\frac{\\lambda_1}{\\lambda_2} = n_{12}"
        },
        {
          text: "直線偏光（振動振幅 E₀）が透過軸と角 θ をなす偏光板を通ると透過振幅は E₀cosθ になり、強度は振幅の2乗に比例するためマリュスの法則を得る。",
          math: "I \\propto (E_0\\cos\\theta)^2 \\implies I = I_0\\cos^2\\theta"
        }
      ],
      example: {
        question: "波の速さが v₁ = 3.0×10⁸ m/s の媒質1から入射角 i = 45° で媒質2へ波が入り、屈折角 r = 30° で進んだ。相対屈折率 n₁₂ と媒質2での速さ v₂ を求めよ。",
        math: "n_{12} = \\frac{\\sin 45^\\circ}{\\sin 30^\\circ} = \\frac{\\sqrt{2}/2}{1/2} = \\sqrt{2} \\approx 1.41 \\\\ v_2 = \\frac{v_1}{n_{12}} = \\frac{3.0\\times 10^8}{\\sqrt{2}} \\approx 2.1\\times 10^8\\,\\mathrm{m/s}",
        answer: "n₁₂ = √2（約 1.4）、v₂ ≈ 2.1×10⁸ m/s"
      },
      keywords: "ホイヘンスの原理 素元波 波面 屈折の法則 回折 偏光 マリュスの法則 Huygens diffraction polarization",
      curriculumNote: "波面の進行方向と波面は常に直交する。音の回折（波長が大きい）と光の偏光（横波の証拠）の対比も重要である。",
      source: TEXTBOOK_SOURCE
    },
    {
      id: "physics-sound-doppler",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "正弦波・ドップラー効果",
      title: "音のドップラー効果",
      formula: "f' = \\frac{V - v_{\\mathrm{o}}}{V - v_{\\mathrm{s}}}\\,f",
      summary: "音源や観測者が媒質に対して運動するとき、観測される音の振動数が変化するドップラー効果の一般式。",
      conditions: "静止した媒質中の音速 V [m/s]、音源の本来の振動数 f [Hz]、観測者が聞く振動数 f' [Hz]。**符号規約**：音源から観測者へ向かう向きを正とし、音源の速度成分を v_s [m/s]（|v_s| < V）、観測者の速度成分を v_o [m/s] とする（近づく向きなら v_s > 0・v_o < 0 で f' > f、遠ざかる向きなら v_s < 0・v_o > 0 で f' < f）。風速 w（音源→観測者向きを正）がある場合は V を V + w に置き換える。斜め方向の運動では音源と観測者を結ぶ直線上の速度成分 v_s cosθ_s, v_o cosθ_o を代入する。",
      steps: [
        {
          text: "音源が観測者の向き（正の向き）へ速度 v_s で動くと、1秒間に発した f 個の波が長さ V - v_s の範囲に収まり、見かけの波長 λ' が変化する。",
          math: "\\lambda' = \\frac{V - v_{\\mathrm{s}}}{f}"
        },
        {
          text: "観測者が正の向きへ速度 v_o で動くと、観測者に対する音波の相対速度は V - v_o になる。",
          math: "V_{\\mathrm{rel}} = V - v_{\\mathrm{o}}"
        },
        {
          text: "観測者が1秒間に受け取る波の数 f' = V_rel / λ' を計算して公式を得る。",
          math: "f' = \\frac{V - v_{\\mathrm{o}}}{\\lambda'} = \\frac{V - v_{\\mathrm{o}}}{V - v_{\\mathrm{s}}}\\,f"
        }
      ],
      example: {
        question: "音速 V = 340 m/s の無風の空気中で、振動数 f = 640 Hz のサイレンを鳴らしながら救急車が速さ 20 m/s で静止している観測者に近づいている。観測者が聞く音の振動数 f' を求めよ。",
        math: "\\text{音源→観測者向きを正とすると } v_{\\mathrm{s}} = +20\\,\\mathrm{m/s},\\ v_{\\mathrm{o}} = 0 \\\\ f' = \\frac{340 - 0}{340 - 20}\\times 640 = \\frac{340}{320}\\times 640 = 680\\,\\mathrm{Hz}",
        answer: "f' = 680 Hz"
      },
      keywords: "ドップラー効果 音源 観測者 音速 風 反射板 斜めドップラー Doppler effect",
      curriculumNote: "動く反射板がある問題では、①反射板を「観測者」として受ける振動数を求め、②その振動数を発する「音源」として反射波を計算する2段階で解く。",
      source: TEXTBOOK_SOURCE
    },

    // ==================== 光の屈折・レンズ・干渉（34〜40） ====================
    {
      id: "physics-refraction",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "光の屈折・レンズ・干渉",
      title: "スネルの法則（光の屈折の法則）",
      formula: "n_1\\sin\\theta_1 = n_2\\sin\\theta_2,\\quad n = \\frac{c}{v} = \\frac{\\lambda_0}{\\lambda}",
      summary: "異なる絶対屈折率をもつ2媒質の境界面での光の屈折角を決めるスネルの法則と、屈折率・光速・波長の関係式。",
      conditions: "媒質1・2の絶対屈折率 n₁, n₂ ≥ 1（無次元、真空で n = 1、空気はほぼ 1.00）。入射角 θ₁・屈折角 θ₂ はいずれも境界面の**法線**となす角（0° ≤ θ₁, θ₂ < 90°）。真空中の光速 c ≈ 3.00×10⁸ m/s、媒質中の光速 v [m/s]、真空中の波長 λ₀ [m]、媒質中の波長 λ [m]。媒質が変わっても振動数 f [Hz] は不変。ガラスなどでは波長が短い光（紫）ほど屈折率 n が大きく（分散）、プリズムによる分光が生じる。",
      steps: [
        {
          text: "真空に対する絶対屈折率の定義 n₁ = c/v₁、n₂ = c/v₂ より、2媒質間の速度比を屈折率の比で表す。",
          math: "\\frac{v_1}{v_2} = \\frac{c/n_1}{c/n_2} = \\frac{n_2}{n_1}"
        },
        {
          text: "波の屈折の法則 sinθ₁ / sinθ₂ = v₁ / v₂ に代入する。",
          math: "\\frac{\\sin\\theta_1}{\\sin\\theta_2} = \\frac{n_2}{n_1}"
        },
        {
          text: "分母を払うと覚えやすく対称なスネルの法則の形になり、振動数一定より λ = v/f = λ₀/n も従う。",
          math: "n_1\\sin\\theta_1 = n_2\\sin\\theta_2,\\qquad \\lambda = \\frac{\\lambda_0}{n}"
        }
      ],
      example: {
        question: "空気（屈折率 n₁ = 1.00）からガラス（屈折率 n₂ = √3 ≈ 1.73）へ入射角 θ₁ = 60° で光が入射した。屈折角 θ₂ と、ガラス中での光の速さ v₂ を求めよ（c = 3.0×10⁸ m/s）。",
        math: "1.00\\sin 60^\\circ = \\sqrt{3}\\sin\\theta_2 \\implies \\frac{\\sqrt{3}}{2} = \\sqrt{3}\\sin\\theta_2 \\implies \\sin\\theta_2 = \\frac{1}{2} \\implies \\theta_2 = 30^\\circ \\\\ v_2 = \\frac{c}{n_2} = \\frac{3.0\\times 10^8}{\\sqrt{3}} = \\sqrt{3}\\times 10^8 \\approx 1.7\\times 10^8\\,\\mathrm{m/s}",
        answer: "θ₂ = 30°、v₂ ≈ 1.7×10⁸ m/s"
      },
      keywords: "スネルの法則 光の屈折 絶対屈折率 光速 分散 プリズム Snell law refraction",
      curriculumNote: "対称形 n₁sinθ₁ = n₂sinθ₂ を使うと、どちらの媒質が分母かを間違えにくく、平行な多層媒質でも n₁sinθ₁ = n₂sinθ₂ = n₃sinθ₃ と一気につなげられる。",
      source: TEXTBOOK_SOURCE
    },
    {
      id: "physics-critical-angle",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "光の屈折・レンズ・干渉",
      title: "全反射の臨界角",
      formula: "\\sin\\theta_{\\mathrm{c}} = \\frac{n_2}{n_1}\\quad (n_1 > n_2)",
      summary: "屈折率の大きい媒質から小さい媒質へ光が進むとき、屈折光が消えてすべての光が反射する（全反射）境界の入射角（臨界角）の式。",
      conditions: "入射側媒質1の絶対屈折率 n₁ が透過側媒質2の絶対屈折率 n₂ より大きい（n₁ > n₂）ことが必須条件（逆向きでは全反射しない）。入射角 θ₁ > θ_c のとき全反射が起こる。媒質2が空気（n₂ ≈ 1）なら sinθ_c = 1/n₁。光ファイバーのコア（高屈折率）とクラッド（低屈折率）による光信号の伝送や直角プリズムに応用される。",
      steps: [
        {
          text: "スネルの法則 n₁sinθ₁ = n₂sinθ₂ において、n₁ > n₂ のとき sinθ₂ = (n₁/n₂)sinθ₁ > sinθ₁ すなわち θ₂ > θ₁ となる。",
          math: "\\sin\\theta_2 = \\frac{n_1}{n_2}\\sin\\theta_1"
        },
        {
          text: "入射角を増やしていくと屈折角が最大値 θ₂ = 90° に達する。このときの入射角が臨界角 θ_c である。",
          math: "n_1\\sin\\theta_{\\mathrm{c}} = n_2\\sin 90^\\circ = n_2"
        },
        {
          text: "両辺を n₁ で割って臨界角の式を得る。θ₁ > θ_c では sinθ₂ > 1 となり屈折光が存在せず全反射する。",
          math: "\\sin\\theta_{\\mathrm{c}} = \\frac{n_2}{n_1}"
        }
      ],
      example: {
        question: "屈折率 n₁ = √2 のガラスから空気（屈折率 n₂ = 1.0）へ光が出るときの臨界角 θ_c を求めよ。",
        math: "\\sin\\theta_{\\mathrm{c}} = \\frac{n_2}{n_1} = \\frac{1.0}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2} \\implies \\theta_{\\mathrm{c}} = 45^\\circ",
        answer: "θ_c = 45°"
      },
      keywords: "全反射 臨界角 光ファイバー プリズム 屈折率 total internal reflection critical angle",
      curriculumNote: "水中から水面を見上げたときに外の世界が見える円（スネルの窓）の半径を求める問題にも直接使われる。",
      source: TEXTBOOK_SOURCE
    },
    {
      id: "physics-thin-lens",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "光の屈折・レンズ・干渉",
      title: "薄いレンズの写像公式と倍率",
      formula: "\\frac{1}{a} + \\frac{1}{b} = \\frac{1}{f},\\quad m = \\left|\\frac{b}{a}\\right|",
      summary: "薄い凸レンズ・凹レンズによる物体距離・像距離・焦点距離の関係（写像公式）と像の大きさを決める倍率の式。",
      conditions: "光軸付近の近軸光線に対する薄い球面レンズ。物体とレンズの距離 a [m]（通常の実物体は a > 0）、像とレンズの距離 b [m]、焦点距離 f [m]、横倍率 m（無次元）。**符号規約**：①凸レンズは f > 0、凹レンズは f < 0；②レンズの後方（光の進行側）にできる倒立実像は b > 0、前方（物体側）にできる正立虚像は b < 0。組合せレンズで2枚目の後方に1枚目の像があるとき（虚物体）は a < 0 とする。",
      steps: [
        {
          text: "凸レンズ前方 a > f の高さ h の物体から、中心を通る直進光線と光軸に平行に入射し後方焦点を通る光線を作図し、像の高さ h' と位置 b を得る。",
          math: "\\text{中心を通る相似三角形より:}\\quad \\frac{h'}{h} = \\frac{b}{a}"
        },
        {
          text: "後方焦点（距離 f）を通る2つの直角三角形の相似からもう1つの比を立てる。",
          math: "\\frac{h'}{h} = \\frac{b - f}{f}"
        },
        {
          text: "2式を等置して両辺を b で割り整理すると写像公式が得られ、符号規約を導入すれば虚像・凹レンズにも統一的に適用できる。",
          math: "\\frac{b}{a} = \\frac{b - f}{f} \\implies \\frac{1}{a} = \\frac{1}{f} - \\frac{1}{b} \\implies \\frac{1}{a} + \\frac{1}{b} = \\frac{1}{f}"
        }
      ],
      example: {
        question: "焦点距離 f = 20 cm の凸レンズの前方 a = 30 cm の位置に物体を置いた。像のできる位置 b、像の種類（実像・虚像、倒立・正立）、および倍率 m を求めよ。",
        math: "\\frac{1}{30} + \\frac{1}{b} = \\frac{1}{20} \\implies \\frac{1}{b} = \\frac{3 - 2}{60} = \\frac{1}{60} \\implies b = +60\\,\\mathrm{cm} \\\\ m = \\left|\\frac{b}{a}\\right| = \\left|\\frac{60}{30}\\right| = 2.0",
        answer: "レンズの後方 60 cm に倒立実像、倍率 2.0 倍"
      },
      keywords: "レンズの公式 写像公式 凸レンズ 凹レンズ 実像 虚像 焦点距離 倍率 thin lens",
      curriculumNote: "物体とスクリーンの距離 L > 4f を固定すると、レンズを動かして鮮明な実像ができる位置は対称に2か所存在する（ベッセルの方法）。",
      source: TEXTBOOK_SOURCE
    },
    {
      id: "physics-spherical-mirror-images",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "光の屈折・レンズ・干渉",
      title: "球面鏡（凹面鏡・凸面鏡）の写像公式",
      formula: "\\frac{1}{a} + \\frac{1}{b} = \\frac{1}{f},\\quad f = \\pm\\frac{R}{2},\\quad m = \\left|\\frac{b}{a}\\right|",
      summary: "曲率半径 R の凹面鏡・凸面鏡による結像位置と倍率を、薄いレンズと同じ形式の写像公式で表す式。",
      conditions: "曲率半径 R > 0 [m] の球面鏡に対する近軸光線。鏡頂から物体までの距離 a > 0 [m]、像までの距離 b [m]、焦点距離 f [m]。**符号規約**：①収束鏡である凹面鏡は f = +R/2 > 0、発散鏡である凸面鏡は f = -R/2 < 0；②反射光が実際に集まる鏡の**前方**（物体側）の倒立実像は b > 0、鏡の**後方**（鏡の奥）に見える正立虚像は b < 0。レンズと異なり、実像が鏡の前方にできる点に注意。",
      steps: [
        {
          text: "光軸に平行な近軸光線は、球面中心 C を結ぶ法線に対して反射の法則を満たし、鏡頂から距離 R/2 の焦点 F を通る（凸面鏡では焦点から発散）。",
          math: "f = +\\frac{R}{2}\\ (\\text{凹面鏡}),\\qquad f = -\\frac{R}{2}\\ (\\text{凸面鏡})"
        },
        {
          text: "鏡頂で反射する光線と球面中心 C を通る光線（垂直入射でそのまま折り返す）による相似三角形から倍率と距離の関係を立てる。",
          math: "\\frac{h'}{h} = \\frac{b}{a} = \\frac{b - f}{f}"
        },
        {
          text: "整理すると薄いレンズと全く同じ写像公式が得られ、符号規約により虚像や凸面鏡にも対応する。",
          math: "\\frac{1}{a} + \\frac{1}{b} = \\frac{1}{f},\\qquad m = \\left|\\frac{b}{a}\\right|"
        }
      ],
      example: {
        question: "曲率半径 R = 40 cm の凹面鏡の前方 a = 15 cm の位置に物体を置いた。像のできる位置 b、像の種類、倍率 m を求めよ。",
        math: "f = +\\frac{R}{2} = +20\\,\\mathrm{cm} \\\\ \\frac{1}{15} + \\frac{1}{b} = \\frac{1}{20} \\implies \\frac{1}{b} = \\frac{3 - 4}{60} = -\\frac{1}{60} \\implies b = -60\\,\\mathrm{cm} \\\\ m = \\left|\\frac{-60}{15}\\right| = 4.0",
        answer: "鏡の後方 60 cm に正立虚像、倍率 4.0 倍"
      },
      keywords: "球面鏡 凹面鏡 凸面鏡 曲率半径 焦点距離 写像公式 実像 虚像 spherical mirror",
      curriculumNote: "凹面鏡の反射望遠鏡や化粧鏡（a < f の拡大正立虚像）、凸面鏡のカーブミラー（常に縮小正立虚像）の仕組みを1つの式で説明できる。",
      advanced: true,
      source: TEXTBOOK_SOURCE
    },
    {
      id: "physics-double-slit",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "光の屈折・レンズ・干渉",
      title: "ヤングの複スリット実験（明線条件と縞の間隔）",
      formula: "d\\frac{x}{L} = m\\lambda\\ (\\text{明線}),\\quad \\Delta x = \\frac{L\\lambda}{d}",
      summary: "2つの狭いスリットを通過した単色光がスクリーン上に等間隔の干渉縞をつくる条件と、隣り合う明線の間隔を与える公式。",
      conditions: "複スリットの間隔 d [m]、スリットからスクリーンまでの距離 L [m]、単色光の波長 λ [m]、中心からの位置 x [m]、整数 m = 0, ±1, ±2, …。近似条件 d ≪ L かつ |x| ≪ L が必要。明線条件は d(x/L) = mλ、暗線条件は d(x/L) = (m + 1/2)λ、明線（または暗線）の間隔 Δx = Lλ/d [m]。装置全体を屈折率 n の媒質に浸すと波長が λ/n になり Δx も 1/n 倍に縮む。片側のスリットに厚さ t・屈折率 n の薄膜を置くと光路差が (n-1)t 増えて縞全体がずれる。",
      steps: [
        {
          text: "2スリット S₁, S₂ からスクリーン上の点 x までの距離 l₁, l₂ を三平方の定理で表す。",
          math: "l_1 = \\sqrt{L^2 + \\left(x - \\frac{d}{2}\\right)^2},\\qquad l_2 = \\sqrt{L^2 + \\left(x + \\frac{d}{2}\\right)^2}"
        },
        {
          text: "2乗の差 l₂² - l₁² = 2dx を因数分解し、d, |x| ≪ L のとき l₁ + l₂ ≈ 2L として経路差を求める。",
          math: "|l_2 - l_1| = \\frac{2d|x|}{l_1 + l_2} \\approx \\frac{d|x|}{L}"
        },
        {
          text: "同位相の2光が強め合う明線条件 Δl = mλ に代入すると明線位置 x_m と間隔 Δx が定まる。",
          math: "x_m = m\\frac{L\\lambda}{d},\\qquad \\Delta x = x_{m+1} - x_m = \\frac{L\\lambda}{d}"
        }
      ],
      example: {
        question: "スリット間隔 d = 0.20 mm、スクリーンまでの距離 L = 1.0 m のヤングの実験装置に、波長 λ = 6.0×10⁻⁷ m の単色光を当てた。隣り合う明線の間隔 Δx を求めよ。",
        math: "d = 2.0\\times 10^{-4}\\,\\mathrm{m} \\\\ \\Delta x = \\frac{L\\lambda}{d} = \\frac{1.0\\times 6.0\\times 10^{-7}}{2.0\\times 10^{-4}} = 3.0\\times 10^{-3}\\,\\mathrm{m} = 3.0\\,\\mathrm{mm}",
        answer: "Δx = 3.0×10⁻³ m（3.0 mm）"
      },
      keywords: "ヤングの実験 複スリット 光の干渉 明線間隔 暗線 経路差 光路差 Young double slit",
      curriculumNote: "白色光を用いると中央（m = 0）は白色、両側には波長の短い紫が内側・波長の長い赤が外側となる連続スペクトルが現れる。",
      source: TEXTBOOK_SOURCE
    },
    {
      id: "physics-diffraction-grating",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "光の屈折・レンズ・干渉",
      title: "回折格子の明線条件",
      formula: "d\\sin\\theta = m\\lambda\\quad (m = 0, \\pm 1, \\pm 2, \\dots)",
      summary: "多数の平行な等間隔スリット（回折格子）に単色平行光を垂直入射したとき、鋭い明線が生じる回折角の条件式。",
      conditions: "格子定数（隣り合うスリット間隔）d [m]、単色光の波長 λ [m]、入射光の進行方向（法線）からの回折角 θ（|sinθ| < 1）、回折次数 m = 0, ±1, ±2, …。1 cm あたり N 本の溝があるときは d = (1.0×10⁻²)/N [m]。観測できる最大次数は |m| < d/λ を満たす最大の整数。複スリットと違い多数のスリットからの光が重なるため、条件からわずかに外れると打ち消し合い、非常に細く鋭い明線になる。",
      steps: [
        {
          text: "格子定数 d の隣り合う2スリットから十分遠方（またはレンズ焦点面）の角 θ 方向へ進む2光線は平行とみなせる。",
          math: "\\Delta l = d\\sin\\theta"
        },
        {
          text: "すべてのスリットからの光が互いに同位相で強め合う条件は、隣接光線の経路差が波長の整数倍となることである。",
          math: "d\\sin\\theta = m\\lambda\\qquad (m = 0, \\pm 1, \\pm 2, \\dots)"
        },
        {
          text: "回折角は |θ| < 90° すなわち |sinθ| < 1 を満たす必要があるため、観測可能な最高次数 m_max が決まる。",
          math: "\\left|\\frac{m\\lambda}{d}\\right| < 1 \\implies |m| < \\frac{d}{\\lambda}"
        }
      ],
      example: {
        question: "1.0 cm あたり 5000 本の溝が刻まれた回折格子に、波長 λ = 6.0×10⁻⁷ m の単色光を垂直に入射した。1次（m = 1）の明線の方向 sinθ₁ と、観測できる最大の次数 m_max を求めよ。",
        math: "d = \\frac{1.0\\times 10^{-2}}{5000} = 2.0\\times 10^{-6}\\,\\mathrm{m} \\\\ m = 1:\\ \\sin\\theta_1 = \\frac{\\lambda}{d} = \\frac{6.0\\times 10^{-7}}{2.0\\times 10^{-6}} = 0.30 \\\\ m < \\frac{d}{\\lambda} = \\frac{2.0\\times 10^{-6}}{6.0\\times 10^{-7}} = 3.33\\dots \\implies m_{\\max} = 3",
        answer: "sinθ₁ = 0.30、最大次数 m_max = 3"
      },
      keywords: "回折格子 格子定数 回折角 明線条件 分光 最大次数 diffraction grating",
      curriculumNote: "波長の精密測定（分光器）に不可欠な公式。原子分野のブラッグの反射条件 2d sinθ = mλ との形と角 θ の定義の違いを整理しておきたい。",
      source: TEXTBOOK_SOURCE
    },
    {
      id: "physics-thin-film-normal",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "光の屈折・レンズ・干渉",
      title: "薄膜による光の干渉（垂直入射と反射の位相反転）",
      formula: "2nd = \\left(m + \\frac{1}{2}\\right)\\lambda\\ (\\text{明}),\\quad 2nd = m\\lambda\\ (\\text{暗})\\quad (\\text{片面のみ位相反転})",
      summary: "シャボン膜や反射防止膜などの薄膜で、表面反射光と裏面反射光が干渉する条件。屈折率の大小による反射時の位相反転の有無が鍵。",
      conditions: "屈折率 n・厚さ d [m] の薄膜に真空（空気）中の波長 λ [m] の単色光をほぼ垂直に入射したときの反射光の干渉（m = 0, 1, 2, …）。光路差（光学距離の差）は 2nd（斜め入射で膜内屈折角 r なら 2nd cos r）。**位相のずれ（固定端反射）**：屈折率が小さい媒質から大きい媒質との境界で反射するときのみ位相が π（半波長分）ずれる。①空気(1.0)→シャボン膜(n>1)→空気(1.0)のように**片面のみ反転**する場合は 2nd = (m + 1/2)λ で明、2nd = mλ で暗；②空気(1.0)→膜(n₁)→ガラス(n₂ > n₁)のように**両面とも反転**（または両面反転なし）の場合は条件が逆転し、2nd = mλ で明、(m + 1/2)λ で暗。",
      steps: [
        {
          text: "屈折率 n の膜中での波長は λ' = λ/n なので、膜内往復距離 2d は真空換算の光路差 2nd に相当する。",
          math: "\\Delta L_{\\mathrm{opt}} = n\\cdot 2d = 2nd"
        },
        {
          text: "表面（空気→膜、1 < n）反射では位相が π（λ/2 相当）反転し、裏面（膜→空気、n > 1）反射では反転しない（自由端反射）。",
          math: "\\text{位相差}\\ \\Delta\\phi = \\frac{2\\pi}{\\lambda}(2nd) + \\pi"
        },
        {
          text: "片面のみ反転のとき、強め合い（Δφ = 2(m+1)π）と弱め合い（Δφ = (2m+1)π）の条件を整理する。",
          math: "\\text{明}: 2nd = \\left(m + \\frac{1}{2}\\right)\\lambda,\\qquad \\text{暗}: 2nd = m\\lambda\\quad (m = 0, 1, 2, \\dots)"
        }
      ],
      example: {
        question: "空気中にある屈折率 n = 1.5 のシャボン膜に、空気中の波長 λ = 6.0×10⁻⁷ m の光を垂直に当てた。反射光が強め合って明るく見える最小の膜厚 d_min を求めよ。",
        math: "\\text{空気}(1.0)\\to\\text{膜}(1.5)\\to\\text{空気}(1.0)\\text{ より片面のみ反転するため、明線条件は } 2nd = \\left(m + \\frac{1}{2}\\right)\\lambda \\\\ m = 0\\text{ のとき最小: } 2(1.5)d_{\\min} = \\frac{1}{2}(6.0\\times 10^{-7}) \\implies 3.0\\,d_{\\min} = 3.0\\times 10^{-7} \\implies d_{\\min} = 1.0\\times 10^{-7}\\,\\mathrm{m}",
        answer: "d_min = 1.0×10⁻⁷ m（100 nm）"
      },
      keywords: "薄膜干渉 光路差 固定端反射 自由端反射 位相反転 シャボン玉 反射防止膜 ニュートンリング thin film interference",
      curriculumNote: "くさび形空気層やニュートンリングでも「光路差 2nd（空気なら 2d）」と「両面の位相反転回数（偶数回か奇数回か）」で統一的に判定できる。",
      source: TEXTBOOK_SOURCE
    },

    // ==================== 電場・電位・コンデンサー（41〜47） ====================
    {
      id: "physics-coulomb",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "電場・電位・コンデンサー",
      title: "クーロンの法則（静電気力）",
      formula: "F = k\\frac{|q_1 q_2|}{r^2} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{|q_1 q_2|}{r^2}",
      summary: "真空中で離れた2つの点電荷の間にはたらく静電気力の大きさが、電気量の積に比例し距離の2乗に反比例することを表す基本法則。",
      conditions: "真空中（空気中で近似可）で距離 r > 0 [m] 離れた2つの点電荷 q₁, q₂ [C] の間にはたらく静電気力の大きさ F [N]。クーロン定数 k = 1/(4πε₀) ≈ 9.0×10⁹ N·m²/C²（真空の誘電率 ε₀ ≈ 8.85×10⁻¹² F/m）。同符号（q₁q₂ > 0）なら斥力、異符号（q₁q₂ < 0）なら引力が、2電荷を結ぶ直線に沿って互いに等大逆向きにはたらく（作用・反作用）。",
      steps: [
        {
          text: "実験法則として、静電気力の大きさは各電荷の電気量の絶対値 |q₁|, |q₂| の積に比例し、距離 r の2乗に反比例する。",
          math: "F \\propto \\frac{|q_1 q_2|}{r^2}"
        },
        {
          text: "SI 単位系での比例定数 k は、真空の誘電率 ε₀ を用いて k = 1/(4πε₀) と定義される。",
          math: "F = k\\frac{|q_1 q_2|}{r^2} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{|q_1 q_2|}{r^2}"
        },
        {
          text: "力の向きは2電荷を結ぶ直線上にあり、q₁q₂ > 0 で反発し合い、q₁q₂ < 0 で引き合う。",
          math: "q_1 q_2 > 0:\\ \\text{斥力},\\qquad q_1 q_2 < 0:\\ \\text{引力}"
        }
      ],
      example: {
        question: "真空中で距離 r = 0.30 m 離れた2つの点電荷 q₁ = +2.0×10⁻⁶ C、q₂ = -4.5×10⁻⁶ C の間にはたらく静電気力の大きさと向きを求めよ（k = 9.0×10⁹ N·m²/C²）。",
        math: "F = 9.0\\times 10^9 \\times \\frac{(2.0\\times 10^{-6})(4.5\\times 10^{-6})}{(0.30)^2} = 9.0\\times 10^9 \\times \\frac{9.0\\times 10^{-12}}{9.0\\times 10^{-2}} = 0.90\\,\\mathrm{N}",
        answer: "大きさ 0.90 N、向きは互いに引き合う引力"
      },
      keywords: "クーロンの法則 静電気力 クーロン定数 真空の誘電率 点電荷 Coulomb law electrostatic force",
      curriculumNote: "万有引力の法則と同じ逆2乗則だが、電荷には正負があるため引力と斥力の両方が存在し、原子・分子スケールでは重力より圧倒的に強い。",
      source: TEXTBOOK_SOURCE
    },
    {
      id: "physics-field-superposition",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "電場・電位・コンデンサー",
      title: "電場の定義・点電荷の電場と重ね合わせの原理",
      formula: "\\vec{E} = \\frac{\\vec{F}}{q},\\quad E = k\\frac{|Q|}{r^2},\\quad \\vec{E}_{\\mathrm{total}} = \\vec{E}_1 + \\vec{E}_2 + \\cdots",
      summary: "空間の性質としての電場（単位正電荷が受ける力）の定義、点電荷がつくる電場の大きさ、および複数電荷による電場のベクトル合成。",
      conditions: "電場（電界）E のSI単位は N/C = V/m。電場 E の点に電荷 q [C] を置くと静電気力 F = qE [N] を受ける（q > 0 なら E と同じ向き、q < 0 なら逆向き）。点電荷 Q [C] から距離 r > 0 [m] の点につくる電場は、Q > 0 で放射状外向き、Q < 0 で放射状内向き。複数の電荷が存在するときの合成電場は、各電荷が単独でつくる電場の**ベクトル和**で与えられる（重ね合わせの原理）。",
      steps: [
        {
          text: "点電荷 Q から距離 r に試験電荷 q を置いたときに受ける静電気力の大きさは F = k|Qq|/r²。",
          math: "F = k\\frac{|Qq|}{r^2}"
        },
        {
          text: "単位正電荷（+1 C）あたりの力として電場を定義すると、試験電荷 q によらない空間固有の場 E が得られる。",
          math: "\\vec{E} = \\frac{\\vec{F}}{q},\\qquad E = k\\frac{|Q|}{r^2}"
        },
        {
          text: "複数の点電荷 Q₁, Q₂, … がある点では、それぞれの電場ベクトルを成分ごとに足し合わせて合成電場を求める。",
          math: "\\vec{E}_{\\mathrm{total}} = \\sum_{i} \\vec{E}_i"
        }
      ],
      example: {
        question: "x 軸上の x = 0 に点電荷 Q₁ = +4.0×10⁻⁸ C、x = 0.40 m に点電荷 Q₂ = -4.0×10⁻⁸ C が置かれている。中点 x = 0.20 m における合成電場の向きと大きさを求めよ（k = 9.0×10⁹ N·m²/C²）。",
        math: "E_1 = 9.0\\times 10^9\\times\\frac{4.0\\times 10^{-8}}{(0.20)^2} = 9.0\\times 10^3\\,\\mathrm{N/C}\\ (x\\text{軸正向き}) \\\\ E_2 = 9.0\\times 10^9\\times\\frac{4.0\\times 10^{-8}}{(0.20)^2} = 9.0\\times 10^3\\,\\mathrm{N/C}\\ (Q_2\\text{へ向かう } x\\text{軸正向き}) \\\\ E = E_1 + E_2 = 1.8\\times 10^4\\,\\mathrm{N/C}",
        answer: "x 軸の正の向きに 1.8×10⁴ N/C"
      },
      keywords: "電場 電界 重ね合わせの原理 電気力線 点電荷 electric field superposition",
      curriculumNote: "電場はベクトル量なので必ず各電荷ごとの向きを図示してから合成する。電気力線の密度は電場の強さ E に比例する（ガウスの法則）。",
      source: TEXTBOOK_SOURCE
    },
    {
      id: "physics-electric-potential-energy",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "電場・電位・コンデンサー",
      title: "電位と静電気力による位置エネルギー",
      formula: "U = qV,\\quad V = k\\frac{Q}{r},\\quad W_{\\mathrm{el}} = q(V_{\\mathrm{A}} - V_{\\mathrm{B}})",
      summary: "単位正電荷あたりの静電気力による位置エネルギー（電位）と、点電荷の電位および電荷移動に伴う仕事の公式。",
      conditions: "電位 V のSI単位は V = J/C（スカラー量、符号あり）。点電荷 Q [C] が距離 r > 0 [m] の点につくる電位は無限遠を基準（V = 0）として V = kQ/r（Q の符号をそのまま代入する）。複数電荷による電位はスカラー和 V = ΣkQ_i/r_i。電荷 q [C] が点 A から点 B へ動くとき、**静電気力がする仕事**は W_el = U_A - U_B = q(V_A - V_B) [J]、**外力がゆっくり運ぶ仕事**は W_ext = U_B - U_A = q(V_B - V_A) [J]。",
      steps: [
        {
          text: "点電荷 Q の電場中で +1 C の電荷を無限遠から距離 r まで外力でゆっくり運ぶ仕事を積分し、電位 V(r) を求める。",
          math: "V(r) = -\\int_{\\infty}^{r} k\\frac{Q}{r'^2}\\,dr' = k\\frac{Q}{r}"
        },
        {
          text: "電位 V の点に電荷 q を置いたとき、その静電気力による位置エネルギーは U = qV である。",
          math: "U = qV = k\\frac{Qq}{r}"
        },
        {
          text: "静電気力は保存力なので、A から B への移動で静電気力がする仕事は経路によらず位置エネルギーの減少量に等しい。",
          math: "W_{\\mathrm{el}} = U_{\\mathrm{A}} - U_{\\mathrm{B}} = q(V_{\\mathrm{A}} - V_{\\mathrm{B}}),\\qquad W_{\\mathrm{ext}} = -W_{\\mathrm{el}} = q(V_{\\mathrm{B}} - V_{\\mathrm{A}})"
        }
      ],
      example: {
        question: "原点に点電荷 Q = +2.0×10⁻⁷ C が固定されている。電荷 q = +3.0×10⁻⁶ C を原点から距離 r_A = 0.60 m の点 A から距離 r_B = 0.30 m の点 B までゆっくり運ぶのに必要な外力の仕事 W_ext を求めよ（k = 9.0×10⁹ N·m²/C²）。",
        math: "V_{\\mathrm{A}} = 9.0\\times 10^9\\times\\frac{2.0\\times 10^{-7}}{0.60} = 3.0\\times 10^3\\,\\mathrm{V},\\qquad V_{\\mathrm{B}} = 9.0\\times 10^9\\times\\frac{2.0\\times 10^{-7}}{0.30} = 6.0\\times 10^3\\,\\mathrm{V} \\\\ W_{\\mathrm{ext}} = q(V_{\\mathrm{B}} - V_{\\mathrm{A}}) = 3.0\\times 10^{-6}\\times (6.0 - 3.0)\\times 10^3 = +9.0\\times 10^{-3}\\,\\mathrm{J}",
        answer: "W_ext = +9.0×10⁻³ J"
      },
      keywords: "電位 静電気力による位置エネルギー 等電位面 仕事 保存力 electric potential energy",
      curriculumNote: "電場（ベクトル和）と異なり電位はスカラー和で足せるため、複数電荷の空間でのエネルギー保存則 (1/2)mv² + qV = 一定 を扱う際に極めて強力。",
      source: TEXTBOOK_SOURCE
    },
    {
      id: "physics-uniform-electric-field",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "電場・電位・コンデンサー",
      title: "一様な電場と電位差の関係",
      formula: "V = Ed,\\quad E_x = -\\frac{\\Delta V}{\\Delta x}",
      summary: "大きさ・向きが一定の一様な電場において、電場に沿った距離 d と2点間の電位差 V を結びつける基本式。",
      conditions: "一様な電場の強さ E [V/m = N/C]、電場の向きに沿った2点間の距離 d [m]、2点間の電位差 V ≥ 0 [V]。**符号と向き**：電場の向きに進むと電位は下がる（E_x = -ΔV/Δx）。電場に垂直な平面はすべて等電位面になる。端の電場の乱れを無視できる平行平板極板間の電場や、電圧 V で荷電粒子を加速するエネルギー関係 (1/2)mv² = |q|V に直接用いる。",
      steps: [
        {
          text: "一様な電場 E 中で +1 C の電荷が電場の向きに距離 d 進むとき、静電気力 F = 1·E がする仕事は Ed である。",
          math: "W_{\\mathrm{el}}(+1\\,\\mathrm{C}) = Ed"
        },
        {
          text: "単位正電荷に静電気力がする仕事は2点間の電位降下 V = V_高 - V_低 に等しい。",
          math: "V = Ed \\iff E = \\frac{V}{d}"
        },
        {
          text: "座標 x に沿う向きを考慮すると、電場は電位 V(x) の傾きに負号を付けたものとして表される。",
          math: "E_x = -\\frac{\\Delta V}{\\Delta x}"
        }
      ],
      example: {
        question: "間隔 d = 2.0×10⁻² m の平行な2枚の金属板に電圧 V = 100 V をかけた。極板間の一様な電場の強さ E と、負極板上で静止していた電子（電気量の大きさ e = 1.6×10⁻¹⁹ C）が正極板に達する瞬間の運動エネルギー K を求めよ。",
        math: "E = \\frac{V}{d} = \\frac{100}{2.0\\times 10^{-2}} = 5.0\\times 10^3\\,\\mathrm{V/m} \\\\ K = eV = 1.6\\times 10^{-19}\\times 100 = 1.6\\times 10^{-17}\\,\\mathrm{J}",
        answer: "E = 5.0×10³ V/m、K = 1.6×10⁻¹⁷ J"
      },
      keywords: "一様な電場 電位差 平行平板 等電位面 電子の加速 uniform electric field potential difference",
      curriculumNote: "電場の単位 N/C と V/m が等価であることを直感的に理解できる式。一様電場中での荷電粒子の斜方・水平投射は重力場の放物運動と全く同じ構造になる。",
      source: TEXTBOOK_SOURCE
    },
    {
      id: "physics-capacitor",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "電場・電位・コンデンサー",
      title: "コンデンサーの電気容量と平行平板コンデンサー",
      formula: "Q = CV,\\quad C = \\varepsilon_0\\frac{S}{d}",
      summary: "コンデンサーに蓄えられる電気量・電位差・電気容量の関係式と、真空の平行平板コンデンサーの電気容量を形状から決める公式。",
      conditions: "コンデンサーに蓄えられる電気量 Q [C]、極板間電位差 V [V]、電気容量 C [F = C/V]。真空（空気で近似可）を挟んだ極板面積 S [m²]、極板間隔 d [m]（d ≪ √S で端効果を無視）では C = ε₀S/d（真空の誘電率 ε₀ ≈ 8.85×10⁻¹² F/m）。比誘電率 ε_r の誘電体で極板間を完全に満たすと誘電分極により電場が 1/ε_r 倍になり、容量は C = ε_r ε₀ S/d（ε_r 倍）になる。",
      steps: [
        {
          text: "電気量 +Q, -Q を帯びた平行平板極板間では、ガウスの法則より電気力線総数 Q/ε₀ が面積 S を一様に貫くため電場 E が求まる。",
          math: "E = \\frac{Q}{\\varepsilon_0 S}"
        },
        {
          text: "極板間の一様電場の関係 V = Ed に代入して、電位差 V と電気量 Q の比例関係を得る。",
          math: "V = Ed = \\frac{d}{\\varepsilon_0 S}\\,Q \\implies Q = \\left(\\varepsilon_0\\frac{S}{d}\\right)V"
        },
        {
          text: "定義式 Q = CV と比較すると、電気容量 C が極板の面積 S に比例し間隔 d に反比例することが分かる。",
          math: "C = \\varepsilon_0\\frac{S}{d}"
        }
      ],
      example: {
        question: "極板面積 S = 2.0×10⁻² m²、極板間隔 d = 1.77×10⁻³ m の真空の平行平板コンデンサーに V = 50 V の電圧をかけた。電気容量 C と蓄えられる電気量 Q を求めよ（ε₀ = 8.85×10⁻¹² F/m）。",
        math: "C = \\varepsilon_0\\frac{S}{d} = 8.85\\times 10^{-12}\\times\\frac{2.0\\times 10^{-2}}{1.77\\times 10^{-3}} = 5.0\\times 10^{-12}\\times 20 = 1.0\\times 10^{-10}\\,\\mathrm{F} \\\\ Q = CV = 1.0\\times 10^{-10}\\times 50 = 5.0\\times 10^{-9}\\,\\mathrm{C}",
        answer: "C = 1.0×10⁻¹⁰ F（100 pF）、Q = 5.0×10⁻⁹ C"
      },
      keywords: "コンデンサー 電気容量 平行平板 真空の誘電率 ガウスの法則 ファラド capacitor capacitance",
      curriculumNote: "極板間隔 d を変える操作では「電池接続のまま（V 一定）」か「スイッチを開いて孤立（Q 一定）」かを最初に確認する。",
      source: TEXTBOOK_SOURCE
    },
    {
      id: "physics-capacitor-combination",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "電場・電位・コンデンサー",
      title: "コンデンサーの並列・直列接続の合成容量",
      formula: "C_{\\mathrm{p}} = C_1 + C_2,\\quad \\frac{1}{C_{\\mathrm{s}}} = \\frac{1}{C_1} + \\frac{1}{C_2}",
      summary: "初期電荷が 0 の複数のコンデンサーを並列または直列に接続したときの合成電気容量を求める公式。",
      conditions: "初期電荷が 0 である電気容量 C₁, C₂ [F] のコンデンサーの合成容量 C_p（並列）, C_s（直列）[F]。抵抗の合成公式と並列・直列の形が**逆**になる点に注意。並列では電圧 V が共通で電荷は容量比 Q₁ : Q₂ = C₁ : C₂ に分配される。直列では中間孤立部分の電荷保存より電荷 Q が共通で、電圧は容量の逆比 V₁ : V₂ = (1/C₁) : (1/C₂) に分配される。すでに充電されたコンデンサーをつなぎ替える問題では合成容量公式を使わず、孤立部分の電気量保存と電位関係から解く。",
      steps: [
        {
          text: "並列接続：両コンデンサーの電位差が共通の V なので、蓄えられる総電気量 Q = Q₁ + Q₂ から合成容量 C_p を得る。",
          math: "Q = C_1 V + C_2 V = (C_1 + C_2)V \\implies C_{\\mathrm{p}} = C_1 + C_2"
        },
        {
          text: "直列接続：初期電荷 0 の中間導体部は孤立しているため静電誘導により両者の電気量が等しく Q となり、全電圧は V = V₁ + V₂。",
          math: "V = \\frac{Q}{C_1} + \\frac{Q}{C_2} = \\left(\\frac{1}{C_1} + \\frac{1}{C_2}\\right)Q"
        },
        {
          text: "V = Q / C_s と比較して逆数和の式を得る。2個の場合は和分の積 C_s = C₁C₂ / (C₁ + C₂) となる。",
          math: "\\frac{1}{C_{\\mathrm{s}}} = \\frac{1}{C_1} + \\frac{1}{C_2},\\qquad C_{\\mathrm{s}} = \\frac{C_1 C_2}{C_1 + C_2}"
        }
      ],
      example: {
        question: "電気容量 C₁ = 3.0 μF、C₂ = 6.0 μF の未充電のコンデンサーがある。(1) 並列接続の合成容量 C_p、(2) 直列接続の合成容量 C_s、(3) 直列接続の両端に 12 V の電圧をかけたときの各コンデンサーの電圧 V₁, V₂ を求めよ。",
        math: "(1)\\ C_{\\mathrm{p}} = 3.0 + 6.0 = 9.0\\,\\mu\\mathrm{F} \\\\ (2)\\ \\frac{1}{C_{\\mathrm{s}}} = \\frac{1}{3.0} + \\frac{1}{6.0} = \\frac{3}{6.0} = \\frac{1}{2.0} \\implies C_{\\mathrm{s}} = 2.0\\,\\mu\\mathrm{F} \\\\ (3)\\ Q = C_{\\mathrm{s}}V = 2.0\\times 12 = 24\\,\\mu\\mathrm{C} \\implies V_1 = \\frac{24}{3.0} = 8.0\\,\\mathrm{V},\\quad V_2 = \\frac{24}{6.0} = 4.0\\,\\mathrm{V}",
        answer: "(1) 9.0 μF、(2) 2.0 μF、(3) V₁ = 8.0 V、V₂ = 4.0 V"
      },
      keywords: "コンデンサー 合成容量 並列接続 直列接続 電気量保存 分圧 capacitor combination",
      curriculumNote: "平行平板の途中に金属板や誘電体を挿入する問題は、コンデンサーの直列・並列接続に分割してモデル化すると見通しよく解ける。",
      source: TEXTBOOK_SOURCE
    },
    {
      id: "physics-capacitor-stored-energy",
      subject: "physics",
      level: "high",
      course: "physics-course",
      unit: "電場・電位・コンデンサー",
      title: "コンデンサーに蓄えられる静電エネルギー",
      formula: "U = \\frac{1}{2}QV = \\frac{1}{2}CV^2 = \\frac{Q^2}{2C}",
      summary: "充電されたコンデンサーの極板間電場に蓄えられている静電エネルギーを、Q, V, C の任意の2量で表す3通りの表現。",
      conditions: "電気容量 C [F]、蓄えられた電気量 Q [C]、極板間電位差 V [V]、静電エネルギー U [J]。電池に接続したまま（V 一定）の変化には U = (1/2)CV²、スイッチを切って孤立（Q 一定）の変化には U = Q²/(2C) を選ぶと判断しやすい。電圧 V の電池で未充電の状態から電気量 Q まで充電すると、電池がする仕事は W_bat = QV であり、蓄えられる静電エネルギー U = (1/2)QV の残りの半分 (1/2)QV は抵抗でのジュール熱として失われる。",
      steps: [
        {
          text: "充電の途中で極板に電気量 q が蓄えられているとき、極板間の電位差は v = q/C である。",
          math: "v(q) = \\frac{q}{C}"
        },
        {
          text: "負極板から正極板へ微小電気量 dq を運ぶのに必要な微小仕事は dW = v dq = (q/C)dq。これを 0 から Q まで積分（v-q グラフの三角形の面積）する。",
          math: "U = \\int_0^Q \\frac{q}{C}\\,dq = \\frac{Q^2}{2C}"
        },
        {
          text: "Q = CV を代入すると3通りの等価な表現が得られる。極板間の単位体積あたりのエネルギー密度は u = (1/2)ε₀E² である。",
          math: "U = \\frac{Q^2}{2C} = \\frac{1}{2}QV = \\frac{1}{2}CV^2"
        }
      ],
      example: {
        question: "電気容量 C = 4.0 μF の未充電コンデンサーを、電圧 V = 100 V の電池につないで十分に充電した。蓄えられた静電エネルギー U、充電中に電池がした仕事 W_bat、および回路で発生したジュール熱 Q_J を求めよ。",
        math: "Q = CV = 4.0\\times 10^{-6}\\times 100 = 4.0\\times 10^{-4}\\,\\mathrm{C} \\\\ U = \\frac{1}{2}CV^2 = \\frac{1}{2}(4.0\\times 10^{-6})(100)^2 = 2.0\\times 10^{-2}\\,\\mathrm{J} \\\\ W_{\\mathrm{bat}} = QV = (4.0\\times 10^{-4})(100) = 4.0\\times 10^{-2}\\,\\mathrm{J},\\qquad Q_{\\mathrm{J}} = W_{\\mathrm{bat}} - U = 2.0\\times 10^{-2}\\,\\mathrm{J}",
        answer: "U = 2.0×10⁻² J、W_bat = 4.0×10⁻² J、Q_J = 2.0×10⁻² J"
      },
      keywords: "静電エネルギー コンデンサー 電池の仕事 ジュール熱 エネルギー収支 極板間引力 electrostatic energy",
      curriculumNote: "極板間隔を変えたりスイッチを切り替えたりするエネルギー収支問題では、常に「(電池の仕事) + (外力の仕事) = ΔU + (ジュール熱)」の保存式を立てる。",
      source: TEXTBOOK_SOURCE
    }
  ];

  (globalThis.FormulaData ??= []).push(...entries);
}

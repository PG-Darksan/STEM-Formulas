"use strict";
{
  const tex = String.raw;
  globalThis.FormulaExamQuestions = globalThis.FormulaExamQuestions || [];

  // ==================== 地学基礎 入試演習問題（5問：標準 3・発展 2） ====================
  globalThis.FormulaExamQuestions.push(
    {
      id: "exam-earth-01",
      subject: "earth",
      course: "earth-basic",
      unit: "地球の内部・プレート・地震と火山",
      difficulty: "standard",
      title: "大森公式による震源の深さ・発生時刻の決定とマグニチュードのエネルギー比",
      question: "均質な地殻内を伝わる P 波の速さを v_P = 7.0 km/s、S 波の速さを v_S = 3.5 km/s とする。ある地震で震央の真上にある観測点 O（震央距離 0 km）に P 波が 14 時 10 分 03.0 秒、S 波が 14 時 10 分 06.0 秒に到達した。(1) 大森係数 k [km/s]、震源の深さ h [km]、および地震の発生時刻を求めよ。(2) 震央距離 Δ = 28.0 km の観測点 A における初期微動継続時間 t_A [s] を求めよ。(3) この地震のマグニチュードが M = 6.4 であったとき、放出されたエネルギーは M = 4.4 の地震の何倍か。また、M = 7.4 の地震はこの地震の約何倍のエネルギーを放出するか（√10 = 3.16 とする）。",
      givenMath: tex`D = k t \quad \left(k = \frac{v_{\mathrm{P}} v_{\mathrm{S}}}{v_{\mathrm{P}} - v_{\mathrm{S}}}\right), \qquad D = \sqrt{\Delta^2 + h^2}, \qquad \frac{E_2}{E_1} = 10^{1.5(M_2 - M_1)}`,
      steps: [
        {
          text: "P 波・S 波の速さから大森係数 k を求め、震央直上 O の初期微動継続時間 t_O = 3.0 s から震源の深さ h（＝観測点 O の震源距離）と地震発生時刻を算出する。",
          math: tex`\begin{aligned} k &= \frac{7.0 \times 3.5}{7.0 - 3.5} = 7.0\,\mathrm{km/s}, \qquad t_O = 6.0 - 3.0 = 3.0\,\mathrm{s} \\ h &= D_O = k t_O = 7.0 \times 3.0 = 21.0\,\mathrm{km} \\ \text{P 波の所要時間} &= \frac{21.0}{7.0} = 3.0\,\mathrm{s} \implies \text{発生時刻：14時10分03.0秒} - 3.0\,\mathrm{s} = \text{14時10分00.0秒} \end{aligned}`
        },
        {
          text: "観測点 A の震源距離 D_A を三平方の定理で求め、大森公式から初期微動継続時間 t_A を計算する。",
          math: tex`D_A = \sqrt{28.0^2 + 21.0^2} = \sqrt{784 + 441} = \sqrt{1225} = 35.0\,\mathrm{km} \qquad t_A = \frac{D_A}{k} = \frac{35.0}{7.0} = 5.0\,\mathrm{s}`
        },
        {
          text: "グーテンベルク・リヒターのエネルギー式より、マグニチュード差 ΔM に応じたエネルギー比を求める。",
          math: tex`\frac{E(6.4)}{E(4.4)} = 10^{1.5(6.4 - 4.4)} = 10^3 = 1000\text{ 倍}, \qquad \frac{E(7.4)}{E(6.4)} = 10^{1.5(7.4 - 6.4)} = 10\sqrt{10} \approx 31.6\text{ 倍（約 32 倍）}`
        }
      ],
      answer: "(1) k = 7.0 km/s、震源の深さ h = 21.0 km、発生時刻 14 時 10 分 00.0 秒、(2) t_A = 5.0 s、(3) M = 4.4 の 1000 倍、M = 7.4 はこの地震の約 32 倍（31.6 倍）",
      related: [
        "earth-basic-omori-magnitude",
        "earth-mid-earthquake-ps",
        "earth-mid-magnitude-intensity"
      ]
    },
    {
      id: "exam-earth-02",
      subject: "earth",
      course: "earth-basic",
      unit: "地層の歴史と古生物",
      difficulty: "standard",
      title: "放射性同位体年代・貫入関係・示準化石を組み合わせた地層の年代決定",
      question: "ある地域では下位から順に、三葉虫化石を含む泥岩層 A、凝灰岩層 B、不整合面を挟んで三畳紀の示準化石に同定されたアンモノイド化石を含む砂岩層 C、別の不整合面を挟んで凝灰岩層 D が重なっている。さらに花こう岩体 G が地層 A・B・C を貫いて接触変成作用を与えているが、凝灰岩層 D には接触変成が見られず、D は侵食された G の上に堆積している。B・G・D に含まれる半減期 T = 1.10 × 10⁸ 年の放射性同位体の親核種 N と娘核種 D_d の原子数比を測定したところ、B では N : D_d = 1 : 7、G では 1 : 3、D では 1 : 1 であった（形成時の娘核種は0で、形成後は親核種・娘核種の出入りがなく、親核種1個から娘核種1個が生じるとする）。(1) B・G・D の形成年代をそれぞれ求めよ。(2) A・B・C・D・G を形成された古い順に並べよ。(3) 中生代の始まりを 2.50 × 10⁸ 年前とするとき、地層 C が堆積した年代の範囲を答えよ。",
      givenMath: tex`\frac{N}{N_0} = \frac{N}{N + D_d} = \left(\frac{1}{2}\right)^{\frac{t}{T}}, \qquad T = 1.10 \times 10^8\,\text{年}`,
      steps: [
        {
          text: "各岩石の親核種残存率 N / (N + D_d) を求め、(1/2)^n の指数 n = t / T から B・G・D の絶対年代を算出する。",
          math: tex`\begin{aligned} \mathrm{B}: &\ \frac{1}{1+7} = \frac{1}{8} = \left(\frac{1}{2}\right)^3 \implies t_{\mathrm{B}} = 3 \times 1.10 \times 10^8 = 3.30 \times 10^8\,\text{年前（3.30 億年前）} \\ \mathrm{G}: &\ \frac{1}{1+3} = \frac{1}{4} = \left(\frac{1}{2}\right)^2 \implies t_{\mathrm{G}} = 2 \times 1.10 \times 10^8 = 2.20 \times 10^8\,\text{年前（2.20 億年前）} \\ \mathrm{D}: &\ \frac{1}{1+1} = \frac{1}{2} = \left(\frac{1}{2}\right)^1 \implies t_{\mathrm{D}} = 1 \times 1.10 \times 10^8 = 1.10 \times 10^8\,\text{年前（1.10 億年前）} \end{aligned}`
        },
        {
          text: "地層累重の法則（A → B → C → D）と貫入の法則（G は A・B・C を貫き、D に覆われているため C より新しく D より古い）より、古い順の形成順序を決定する。",
          math: tex`\mathrm{A} \longrightarrow \mathrm{B}\,(3.30\text{億年前}) \longrightarrow \mathrm{C} \longrightarrow \mathrm{G}\,(2.20\text{億年前}) \longrightarrow \mathrm{D}\,(1.10\text{億年前})`
        },
        {
          text: "Cの化石は三畳紀を示すので、Cは三畳紀の開始（問題の近似値2.50億年前）以降に堆積した。Cを貫くGの形成（2.20億年前）よりCは古い。",
          math: tex`2.20 \times 10^8\,\text{年前} < t_{\mathrm{C}} < 2.50 \times 10^8\,\text{年前}`
        }
      ],
      answer: "(1) B：3.30 × 10⁸ 年前、G：2.20 × 10⁸ 年前、D：1.10 × 10⁸ 年前、(2) 古い順に A → B → C → G → D、(3) 三畳紀開始（約2.50億年前）以降、2.20億年前の貫入より前",
      related: [
        "earth-basic-radiometric-dating",
        "earth-basic-geologic-time",
        "earth-mid-index-facies-fossil",
        "earth-mid-columnar-strata"
      ]
    },
    {
      id: "exam-earth-03",
      subject: "earth",
      course: "earth-basic",
      unit: "大気の熱収支・気象・海洋",
      difficulty: "standard",
      title: "地球のアルベドと熱収支・フェーン現象およびコリオリの力と地衡風",
      question: "(1) 地球大気圏上端に入射する全球平均の太陽放射照度を 342 W/m²、現在の地球のアルベド（反射率）を A = 0.30 とするとき、地球全体（大気と地表）が吸収する太陽放射のフラックス E_吸 [W/m²] を有効数字 3 桁で求めよ。また、雪氷面積の拡大によりアルベドが 0.30 から 0.35 へ増加すると吸収エネルギーは何 W/m² 減少するか。(2) 標高 0 m で気温 24.0℃・露点 16.0℃ の空気塊が、標高 2200 m の山脈を越えて風下側の標高 0 m まで下降した。風上で凝結した水は降水として除かれ、風下側では未飽和のまま下降するものとする。乾燥断熱減率 Γ_d = 1.0℃/100 m、湿潤断熱減率 Γ_m = 0.50℃/100 m（上昇中の露点低下は無視）として、雲ができ始める高度（雲底高度）、山頂の気温、および風下側の標高 0 m の気温を求めよ。(3) この山脈へ向かう偏西風が北半球上空を吹く地衡風であるとき、高気圧側と低気圧側は南北のどちらか。また、同じ水平速さで動く空気塊に働くコリオリの力の水平成分の大きさは、北緯 30° に比べて赤道（0°）と北極（90°）でそれぞれ何倍か。",
      givenMath: tex`E_{\text{吸}} = (1 - A)\,\frac{I_0}{4}, \qquad \Gamma_d = 1.0^\circ\mathrm{C}/100\,\mathrm{m}, \qquad \Gamma_m = 0.50^\circ\mathrm{C}/100\,\mathrm{m}, \qquad F_c = 2 m \omega v \sin\varphi`,
      steps: [
        {
          text: "アルベド A のとき吸収率は (1 − A) なので、全球平均入射量 342 W/m² に掛けて現在の吸収エネルギーと、ΔA = 0.05 増加による減少量を算出する。",
          math: tex`\begin{aligned} E_{\text{吸}} &= (1 - 0.30) \times 342 = 0.70 \times 342 = 239.4 \approx 239\,\mathrm{W/m^2} \\ \Delta E_{\text{減}} &= (0.35 - 0.30) \times 342 = 0.05 \times 342 = 17.1\,\mathrm{W/m^2} \end{aligned}`
        },
        {
          text: "フェーン現象の 3 区間（未飽和の乾燥断熱上昇 → 飽和後の湿潤断熱上昇 → 降水後の乾燥断熱下降）の温度変化を順に計算する。",
          math: tex`\begin{aligned} \text{雲底高度：}\ z_c &= \frac{24.0 - 16.0}{1.0} \times 100 = 800\,\mathrm{m}\text{（気温 } 16.0^\circ\mathrm{C}\text{）} \\ \text{山頂 } 2200\,\mathrm{m}: &\quad T_{\text{山頂}} = 16.0 - 0.50 \times \frac{2200 - 800}{100} = 16.0 - 7.0 = 9.0^\circ\mathrm{C} \\ \text{風下 } 0\,\mathrm{m}: &\quad T_{\text{風下}} = 9.0 + 1.0 \times \frac{2200}{100} = 9.0 + 22.0 = 31.0^\circ\mathrm{C} \end{aligned}`
        },
        {
          text: "北半球の地衡風は進行方向の右手に高気圧・左手に低気圧を見て吹くため、西から東へ吹く偏西風では南が高気圧側・北が低気圧側になる。コリオリの力は sin φ に比例する。",
          math: tex`\frac{F_c(0^\circ)}{F_c(30^\circ)} = \frac{\sin 0^\circ}{\sin 30^\circ} = 0\text{ 倍}, \qquad \frac{F_c(90^\circ)}{F_c(30^\circ)} = \frac{\sin 90^\circ}{\sin 30^\circ} = \frac{1}{1/2} = 2\text{ 倍}`
        }
      ],
      answer: "(1) E_吸 = 239 W/m²、減少量 17.1 W/m²、(2) 雲底高度 800 m、山頂気温 9.0℃、風下 0 m の気温 31.0℃、(3) 南が高気圧側・北が低気圧側；赤道で 0 倍、北極で 2 倍",
      related: [
        "earth-basic-atmosphere-layers",
        "earth-basic-coriolis-circulation",
        "earth-mid-cloud-adiabatic"
      ]
    },
    {
      id: "exam-earth-04",
      subject: "earth",
      course: "earth-basic",
      unit: "太陽・恒星・宇宙の構造",
      difficulty: "advanced",
      title: "太陽定数・核融合による質量減少と HR 図上の赤色巨星・白色矮星の半径決定",
      question: "太陽定数を I₀ = 1.37 × 10³ W/m²、太陽と地球の平均距離を r = 1.50 × 10¹¹ m、円周率を π = 3.14、光速を c = 3.00 × 10⁸ m/s とする。(1) 太陽の全波長での電磁放射の光度 L_⊙ [W] を有効数字 2 桁で求めよ。(2) 質量とエネルギーの関係 ΔE = Δm c² を用いる。(1) の途中計算値 L_⊙ = 3.87 × 10²⁶ W を用いて、太陽の電磁放射1秒分に対応する質量減少 Δm [kg] を有効数字 2 桁で求めよ。(3) HR 図上にある恒星 A（赤色巨星）は表面温度が太陽の 1/2 倍で絶対放射等級が太陽より 5.0 等級小さく（明るく）、恒星 B（白色矮星）は表面温度が太陽の 2 倍で絶対放射等級が太陽より 10.0 等級大きい（暗い）。恒星 A・B の半径 R_A, R_B はそれぞれ太陽半径 R_⊙ の何倍か。",
      givenMath: tex`L_\odot = 4\pi r^2 I_0, \qquad \Delta E = \Delta m\,c^2, \qquad \frac{L}{L_\odot} = 100^{\frac{M_\odot - M}{5}} = \left(\frac{R}{R_\odot}\right)^2 \left(\frac{T}{T_\odot}\right)^4`,
      steps: [
        {
          text: "半径 r = 1.50 × 10¹¹ m の球面の表面積 4πr² に太陽定数 I₀ を掛けて太陽の光度 L_⊙ を求める。",
          math: tex`L_\odot = 4 \times 3.14 \times (1.50 \times 10^{11})^2 \times 1.37 \times 10^3 = 2.826 \times 10^{23} \times 1.37 \times 10^3 = 3.87 \times 10^{26} \approx 3.9 \times 10^{26}\,\mathrm{W}`
        },
        {
          text: "1 秒分の電磁放射エネルギー L_⊙ Δt を c² で割る。",
          math: tex`\Delta m = \frac{L_\odot}{c^2} = \frac{3.87 \times 10^{26}}{(3.00 \times 10^8)^2} = \frac{3.87 \times 10^{26}}{9.00 \times 10^{16}} = 4.30 \times 10^9 \approx 4.3 \times 10^9\,\mathrm{kg}`
        },
        {
          text: "等級差から太陽に対する光度比 L / L_⊙ を求め、ステファン・ボルツマンの法則の比の式から恒星 A・B の半径比 R / R_⊙ を解く。",
          math: tex`\begin{aligned} \text{恒星 A：}\ \frac{L_A}{L_\odot} &= 100^{\frac{5.0}{5}} = 100 \implies \left(\frac{R_A}{R_\odot}\right)^2 = \frac{100}{(1/2)^4} = 1600 \implies \frac{R_A}{R_\odot} = 40\text{ 倍} \\ \text{恒星 B：}\ \frac{L_B}{L_\odot} &= 100^{-\frac{10.0}{5}} = 10^{-4} \implies \left(\frac{R_B}{R_\odot}\right)^2 = \frac{10^{-4}}{2^4} = \frac{1}{16 \times 10^4} \implies \frac{R_B}{R_\odot} = \frac{1}{400} = 2.5 \times 10^{-3}\text{ 倍} \end{aligned}`
        }
      ],
      answer: "(1) 3.9 × 10²⁶ W、(2) 4.3 × 10⁹ kg、(3) 恒星 A は太陽半径の 40 倍、恒星 B は太陽半径の 2.5 × 10⁻³ 倍（1/400 倍）",
      related: [
        "earth-basic-solar-constant",
        "earth-basic-hr-diagram"
      ]
    },
    {
      id: "exam-earth-05",
      subject: "earth",
      course: "earth-basic",
      unit: "太陽・恒星・宇宙の構造",
      difficulty: "advanced",
      title: "銀河の赤方偏移・ハッブル定数とハッブル時間・CMB からの宇宙膨張倍率",
      question: "実験室での静止波長が λ₀ = 500.0 nm である特定の吸収線を遠方の 2 つの銀河 P・Q で観測したところ、銀河 P では λ_P = 507.0 nm、銀河 Q では λ_Q = 517.5 nm であった。また、独立した距離測定により銀河 P までの距離は d_P = 60.0 Mpc とわかっている。光速 c = 3.00 × 10⁵ km/s、1 Mpc = 3.09 × 10¹⁹ km、1 年 = 3.15 × 10⁷ s とし、v ≪ c の近似 z = Δλ/λ₀ ≈ v/c を用いるものとする。(1) 銀河 P と銀河 Q の赤方偏移 z_P, z_Q および後退速度 v_P, v_Q [km/s] を求めよ。(2) 銀河 P の結果からハッブル定数 H₀ [km/(s·Mpc)] を求め、それを用いて銀河 Q までの距離 d_Q [Mpc] を求めよ。(3) 現在の膨張率の逆数であるハッブル時間 t_H = 1/H₀ を有効数字 2 桁（億年単位）で求めよ。また、宇宙の晴れ上がり時の温度約 3000 K が現在の宇宙マイクロ波背景放射（CMB）の約 2.7 K まで下がったことから、宇宙の晴れ上がり以降に宇宙の大きさは約何倍に膨張したといえるか（有効数字 2 桁）。",
      givenMath: tex`z = \frac{\lambda - \lambda_0}{\lambda_0} \approx \frac{v}{c}, \qquad v = H_0 d, \qquad t_0 = \frac{1}{H_0}, \qquad \frac{a_{\text{現在}}}{a_{\text{晴れ上がり}}} = \frac{T_{\text{晴れ上がり}}}{T_{\text{現在}}}`,
      steps: [
        {
          text: "波長のずれ Δλ = λ − λ₀ を静止波長 λ₀ = 500.0 nm で割って赤方偏移 z を求め、光速 c を掛けて後退速度 v を計算する。",
          math: tex`\begin{aligned} z_{\mathrm{P}} &= \frac{507.0 - 500.0}{500.0} = 0.0140, \qquad v_{\mathrm{P}} = 3.00 \times 10^5 \times 0.0140 = 4.20 \times 10^3\,\mathrm{km/s} \\ z_{\mathrm{Q}} &= \frac{517.5 - 500.0}{500.0} = 0.0350, \qquad v_{\mathrm{Q}} = 3.00 \times 10^5 \times 0.0350 = 1.05 \times 10^4\,\mathrm{km/s} \end{aligned}`
        },
        {
          text: "ハッブル・ルメートルの法則 v = H₀ d に銀河 P の値を代入して H₀ を決定し、銀河 Q の距離 d_Q を求める。",
          math: tex`H_0 = \frac{v_{\mathrm{P}}}{d_{\mathrm{P}}} = \frac{4.20 \times 10^3}{60.0} = 70.0\,\mathrm{km/(s\cdot Mpc)} \qquad d_{\mathrm{Q}} = \frac{v_{\mathrm{Q}}}{H_0} = \frac{1.05 \times 10^4}{70.0} = 150\,\mathrm{Mpc}`
        },
        {
          text: "H₀ の逆数で単位を Mpc → km → s → 年 へ換算してハッブル時間 t_H を算出する。また、黒体放射の波長は宇宙膨張に比例し温度に反比例するため、温度比から膨張倍率を求める。",
          math: tex`\begin{aligned} t_0 &= \frac{1}{H_0} = \frac{3.09 \times 10^{19}\,\mathrm{km}}{70.0\,\mathrm{km/s} \times 3.15 \times 10^7\,\mathrm{s/\text{年}}} = \frac{3.09}{220.5} \times 10^{12} \approx 1.40 \times 10^{10}\,\text{年} \approx 1.4 \times 10^{10}\,\text{年（約 140 億年）} \\ \frac{a_{\text{現在}}}{a_{\text{晴れ上がり}}} &= \frac{3000\,\mathrm{K}}{2.7\,\mathrm{K}} \approx 1111 \approx 1.1 \times 10^3\text{ 倍（約 1100 倍）} \end{aligned}`
        }
      ],
      answer: "(1) z_P = 0.0140・v_P = 4.20 × 10³ km/s、z_Q = 0.0350・v_Q = 1.05 × 10⁴ km/s、(2) H₀ = 70.0 km/(s·Mpc)、d_Q = 150 Mpc、(3) ハッブル時間 約 1.4 × 10¹⁰ 年（約 140 億年）、膨張倍率 約 1.1 × 10³ 倍（約 1100 倍）",
      related: [
        "earth-basic-hubble-bigbang",
        "earth-basic-hr-diagram"
      ]
    }
  );
}

"use strict";
{
  const tex = String.raw;
  (globalThis.FormulaData ??= []).push(
    // ==================== 酵素・呼吸・光合成（6件） ====================
    {
      id: "bio-enzyme-kinetics",
      subject: "biology",
      level: "high",
      course: "biology-course",
      unit: "酵素・呼吸・光合成",
      title: "酵素反応速度（ミカエリス・メンテン式）と酵素阻害",
      formula: tex`v = \frac{V_{\max}\,[S]}{K_m + [S]} \qquad \left([S] = K_m \text{ のとき } v = \frac{1}{2}V_{\max}\right)`,
      summary: "基質濃度 [S] に対する酵素の初速度 v の飽和曲線を表す基本式と、競争的阻害・非競争的阻害による V_max・K_m の変化を整理する。",
      conditions: "v は反応初速度、V_max は酵素が基質で飽和したときの最大反応速度（酵素濃度 [E]_総 に比例）、K_m はミカエリス定数（v = V_max/2 となる基質濃度で、小さいほど酵素と基質の親和性が高い）。最適温度・最適pHをはずれると立体構造が変化し、高温では熱変性により不可逆的に失活する。",
      steps: [
        {
          text: "酵素 E と基質 S は可逆的に酵素-基質複合体 ES をつくり、ES から生成物 P が生じる。基質濃度 [S] が低いときは [S] に比例して v が増加するが、すべての酵素が ES になると飽和して V_max に漸近する。",
          math: tex`\mathrm{E + S \rightleftharpoons ES \longrightarrow E + P}, \qquad [S] \ll K_m \implies v \approx \frac{V_{\max}}{K_m}[S], \qquad [S] \gg K_m \implies v \approx V_{\max}`
        },
        {
          text: "競争的阻害では、基質と構造が似た阻害物質が活性部位を奪い合うため、十分高濃度の基質を加えれば V_max は変わらないが、見かけの K_m は大きくなる。",
          math: tex`\text{競争的阻害：}V_{\max}' = V_{\max},\quad K_m' > K_m`
        },
        {
          text: "非競争的阻害では、阻害物質が活性部位以外（アロステリック部位など）に結合して酵素の立体構造を変えるため、基質濃度を上げても V_max が低下し、見かけの K_m は変わらない。",
          math: tex`\text{非競争的阻害：}V_{\max}' < V_{\max},\quad K_m' = K_m`
        }
      ],
      example: {
        question: "最大反応速度 V_max = 60 μmol/min、ミカエリス定数 K_m = 2.0 mmol/L の酵素反応について、(1) 基質濃度 [S] = 6.0 mmol/L のときの反応初速度 v、(2) 競争的阻害物質を加えて見かけの K_m が 6.0 mmol/L に増加したとき、同じ [S] = 6.0 mmol/L での初速度 v' を求めよ。",
        math: tex`\begin{aligned}
v &= \frac{60 \times 6.0}{2.0 + 6.0} = \frac{360}{8.0} = 45\;\mu\mathrm{mol/min} \\
v' &= \frac{60 \times 6.0}{6.0 + 6.0} = \frac{360}{12.0} = 30\;\mu\mathrm{mol/min}
\end{aligned}`,
        answer: "(1) 45 μmol/min、(2) 30 μmol/min"
      },
      keywords: "酵素 反応速度 ミカエリス メンテン Km Vmax 基質濃度 活性部位 競争的阻害 非競争的阻害 アロステリック 熱変性 最適温度 最適pH"
    },
    {
      id: "bio-cellular-respiration",
      subject: "biology",
      level: "high",
      course: "biology-course",
      unit: "酵素・呼吸・光合成",
      title: "好気呼吸の反応式・3段階と ATP 収支",
      formula: tex`\mathrm{C_6H_{12}O_6 + 6\,O_2 + 6\,H_2O \longrightarrow 6\,CO_2 + 12\,H_2O + \text{最大}\,38\,\mathrm{ATP}}`,
      summary: "グルコースを酸素を用いて完全に二酸化炭素と水へ分解し、解糖系・クエン酸回路・電子伝達系の3段階で大量の ATP を合成する好気呼吸の物質・エネルギー収支。",
      conditions: "反応の場は、解糖系が細胞質基質、クエン酸回路がミトコンドリアのマトリックス、電子伝達系がミトコンドリアの内膜（クリステ）。高校生物の標準的な計算では 1 NADH = 3 ATP、1 FADH₂ = 2 ATP として最大 38 ATP（近年の一部資料では 1 NADH = 2.5 ATP、1 FADH₂ = 1.5 ATP として最大 32 ATP）を用いる。問題文の指定に従うこと。",
      steps: [
        {
          text: "【第1段階：解糖系（細胞質基質）】酸素不要でグルコース1分子をピルビン酸2分子に分解し、2 ATP と 2 NADH（4[H]）を生じる。",
          math: tex`\mathrm{C_6H_{12}O_6 \longrightarrow 2\,C_3H_4O_3 + 4[\mathrm{H}] + 2\,\mathrm{ATP}}`
        },
        {
          text: "【第2段階：クエン酸回路（マトリックス）】ピルビン酸が脱炭酸されてアセチル CoA となり回路に入り、水 6 H₂O を用いて 6 CO₂ を放出し、2 ATP と 20[H]（8 NADH + 2 FADH₂）を生じる。",
          math: tex`\mathrm{2\,C_3H_4O_3 + 6\,H_2O \longrightarrow 6\,CO_2 + 20[\mathrm{H}] + 2\,\mathrm{ATP}}`
        },
        {
          text: "【第3段階：電子伝達系（内膜）】計 24[H]（10 NADH・2 FADH₂）の電子を O₂ へ渡して 12 H₂O を生じ、膜間腔へくみ出した H⁺ の濃度勾配を用いて ATP 合成酵素が最大 34 ATP（10×3 + 2×2）を合成する。",
          math: tex`\mathrm{24[\mathrm{H}] + 6\,O_2 \longrightarrow 12\,H_2O + \text{最大}\,34\,\mathrm{ATP}} \qquad (\text{合計：}2 + 2 + 34 = 38\,\mathrm{ATP})`
        }
      ],
      example: {
        question: "グルコース C₆H₁₂O₆（分子量 180）18.0 g が好気呼吸で完全に分解されたとき、(1) 消費される O₂ の物質量 [mol]、(2) 放出される CO₂ の標準状態（22.4 L/mol）での体積 [L]、(3) 合成される ATP の物質量 [mol]（グルコース 1 mol あたり 38 mol ATP とする）を求めよ。",
        math: tex`\begin{aligned}
n(\mathrm{C_6H_{12}O_6}) &= \frac{18.0}{180} = 0.10\;\mathrm{mol} \\
n(\mathrm{O_2}) &= n(\mathrm{CO_2}) = 6 \times 0.10 = 0.60\;\mathrm{mol} \\
V(\mathrm{CO_2}) &= 0.60 \times 22.4 = 13.44 \approx 13.4\;\mathrm{L} \\
n(\mathrm{ATP}) &= 38 \times 0.10 = 3.8\;\mathrm{mol}
\end{aligned}`,
        answer: "(1) 0.60 mol、(2) 13.4 L、(3) 3.8 mol"
      },
      keywords: "好気呼吸 呼吸 解糖系 クエン酸回路 電子伝達系 ATP 38ATP 32ATP ミトコンドリア NADH FADH2 酸化的リン酸化 化学浸透説"
    },
    {
      id: "bio-fermentation-rq",
      subject: "biology",
      level: "high",
      course: "biology-course",
      unit: "酵素・呼吸・光合成",
      title: "発酵（アルコール・乳酸発酵）と呼吸商（RQ）",
      formula: tex`\mathrm{RQ} = \frac{\text{放出された }\mathrm{CO_2}\text{ の体積（物質量）}}{\text{吸収された }\mathrm{O_2}\text{ の体積（物質量）}} = \frac{V_{\mathrm{CO_2}}}{V_{\mathrm{O_2}}}`,
      summary: "酸素を使わず解糖系だけで ATP を得る発酵の反応式と、ガス交換比である呼吸商（RQ）から呼吸基質や発酵の併発割合を求める式。",
      conditions: "炭水化物（グルコース）の完全呼吸では RQ = 1.0、タンパク質では約 0.8、脂肪では約 0.7（分子内の酸素原子比率が低く多量の O₂ を要するため）。アルコール発酵が好気呼吸と並行すると O₂ 消費なしに CO₂ が増えるため RQ > 1.0 となる。",
      steps: [
        {
          text: "アルコール発酵（酵母菌など）は解糖系で生じたピルビン酸を脱炭酸・還元してエタノールと CO₂ を生じ、グルコース 1 分子あたり 2 ATP を得る。",
          math: tex`\mathrm{C_6H_{12}O_6 \longrightarrow 2\,C_2H_5OH + 2\,CO_2 + 2\,\mathrm{ATP}}`
        },
        {
          text: "乳酸発酵（乳酸菌や激しい運動時の骨格筋）はピルビン酸を直接還元して乳酸を生じ、CO₂ を放出せず 2 ATP を得る（NADH を NAD⁺ に戻して解糖系を継続させる点が共通）。",
          math: tex`\mathrm{C_6H_{12}O_6 \longrightarrow 2\,C_3H_6O_3 + 2\,\mathrm{ATP}}`
        },
        {
          text: "脂肪（例：トリオレイン C₅₇H₁₀₄O₆）の完全酸化反応式から RQ ≈ 0.71 が導かれ、グルコースを呼吸とアルコール発酵で併用する場合は V_CO2(発酵) = V_CO2(全) − V_O2 から消費グルコース比を求める。",
          math: tex`\mathrm{C_{57}H_{104}O_6 + 80\,O_2 \longrightarrow 57\,CO_2 + 52\,H_2O} \implies \mathrm{RQ} = \frac{57}{80} \approx 0.71`
        }
      ],
      example: {
        question: "グルコースのみを基質とする酵母菌の懸濁液が一定時間に O₂ を 12.0 mL 吸収し、CO₂ を 20.0 mL 放出した。(1) このときの呼吸商 RQ、(2) 好気呼吸とアルコール発酵で消費されたグルコースの物質量比を求めよ。",
        math: tex`\begin{aligned}
\mathrm{RQ} &= \frac{20.0}{12.0} = \frac{5}{3} \approx 1.67 \\
V_{\mathrm{CO_2}}(\text{呼吸}) &= V_{\mathrm{O_2}} = 12.0\;\mathrm{mL}, \qquad V_{\mathrm{CO_2}}(\text{発酵}) = 20.0 - 12.0 = 8.0\;\mathrm{mL} \\
n_{\text{呼吸}} : n_{\text{発酵}} &= \frac{12.0}{6} : \frac{8.0}{2} = 2.0 : 4.0 = 1 : 2
\end{aligned}`,
        answer: "(1) RQ = 1.67（5/3）、(2) 好気呼吸 : アルコール発酵 = 1 : 2"
      },
      keywords: "発酵 アルコール発酵 乳酸発酵 酵母菌 呼吸商 RQ 呼吸基質 炭水化物 脂肪 タンパク質 ピルビン酸"
    },
    {
      id: "bio-photosynthesis-light-calvin",
      subject: "biology",
      level: "high",
      course: "biology-course",
      unit: "酵素・呼吸・光合成",
      title: "光合成の反応式・チラコイド反応とカルビン・ベンソン回路",
      formula: tex`\mathrm{6\,CO_2 + 12\,H_2O + \text{光エネルギー} \longrightarrow C_6H_{12}O_6 + 6\,O_2 + 6\,H_2O}`,
      summary: "葉緑体のチラコイド膜での光エネルギー変換（ATP・NADPH 合成と水の分解による O₂ 発生）と、ストロマのカルビン・ベンソン回路での CO₂ 固定を結ぶ反応収支。",
      conditions: "光合成で発生する O₂ はすべて H₂O に由来する（H₂¹⁸O の同位体標識実験で実証）。両辺の 6 H₂O を消去せず 12 H₂O → 6 H₂O と書くことで、反応物の水と生成物の水の由来を区別できる。光合成速度は光強度・CO₂ 濃度・温度のうち最も不足している条件（限定要因）によって決まる。",
      steps: [
        {
          text: "【チラコイド膜の反応】光化学系Ⅱ・Ⅰが光エネルギーを吸収し、水の光分解で O₂ を放出するとともに、電子伝達と光リン酸化によって 18 ATP と 12 NADPH を合成する。",
          math: tex`\mathrm{12\,H_2O + 12\,NADP^+ + 18\,ADP + 18\,P_i \xrightarrow{\text{光}} 6\,O_2 + 12\,NADPH + 12\,H^+ + 18\,ATP}`
        },
        {
          text: "【ストロマのカルビン・ベンソン回路】酵素ルビスコ（RuBisCO）が CO₂ を C₅ 化合物（RuBP）に固定して C₃ 化合物（PGA）をつくり、ATP と NADPH を消費して還元・糖合成および RuBP の再生を行う。",
          math: tex`\mathrm{6\,CO_2 + 12\,NADPH + 12\,H^+ + 18\,ATP \longrightarrow C_6H_{12}O_6 + 6\,H_2O + 12\,NADP^+ + 18\,ADP + 18\,P_i}`
        },
        {
          text: "2 つの段階を合計すると ATP・NADPH が相殺され、グルコース 1 分子の合成に 6 CO₂・18 ATP・12 NADPH を要し 6 O₂ が生じる全体式が得られる。",
          math: tex`\text{グルコース }1\;\mathrm{mol}\text{ あたり：}\mathrm{CO_2}\;6\;\mathrm{mol},\;\mathrm{ATP}\;18\;\mathrm{mol},\;\mathrm{NADPH}\;12\;\mathrm{mol}`
        }
      ],
      example: {
        question: "光合成のカルビン・ベンソン回路で二酸化炭素 CO₂（分子量 44）13.2 g がすべてグルコース C₆H₁₂O₆（分子量 180）に固定された。(1) 生成したグルコースの質量 [g]、(2) 同時に放出された O₂ の物質量 [mol]、(3) 回路で消費された ATP の物質量 [mol] を求めよ。",
        math: tex`\begin{aligned}
n(\mathrm{CO_2}) &= \frac{13.2}{44} = 0.30\;\mathrm{mol} \\
n(\mathrm{C_6H_{12}O_6}) &= \frac{0.30}{6} = 0.050\;\mathrm{mol} \implies m = 0.050 \times 180 = 9.0\;\mathrm{g} \\
n(\mathrm{O_2}) &= 0.30\;\mathrm{mol}, \qquad n(\mathrm{ATP}) = 18 \times 0.050 = 0.90\;\mathrm{mol}
\end{aligned}`,
        answer: "(1) 9.0 g、(2) 0.30 mol、(3) 0.90 mol"
      },
      keywords: "光合成 チラコイド ストロマ カルビン ベンソン回路 ルビスコ RuBP PGA GAP 光化学系 光リン酸化 NADPH ATP 限定要因"
    },
    {
      id: "bio-c4-cam-plants",
      subject: "biology",
      level: "high",
      course: "biology-course",
      unit: "酵素・呼吸・光合成",
      title: "C₃植物・C₄植物・CAM植物の CO₂ 固定と環境適応",
      formula: tex`\text{C}_4\text{（空間分離）：葉肉細胞}(\mathrm{C}_4)\to\text{維管束鞘細胞}(\text{カルビン回路}) \qquad \text{CAM（時間分離）：夜}(\mathrm{C}_4\text{貯蔵})\to\text{昼}(\text{カルビン回路})`,
      summary: "高温・強光・乾燥下での光呼吸や蒸散を抑えるために進化した C₄植物と CAM植物の二段階 CO₂ 固定のしくみを、C₃植物と比較して理解する。",
      conditions: "C₃植物は葉肉細胞で直接ルビスコにより CO₂ を固定する。C₄植物と CAM植物はいずれも CO₂ 親和性が高く O₂ と反応しない PEP カルボキシラーゼでいったん C₄ 化合物（オキサロ酢酸→リンゴ酸）に固定したのち、高濃度の CO₂ をルビスコへ供給する。追加の C₄ 経路により、グルコース 1 mol あたり C₃ は 18 ATP、C₄ は 30 ATP を消費する。",
      steps: [
        {
          text: "C₃植物（イネ・コムギ・ダイズなど）は、高温・強光で気孔が閉じ葉内 CO₂ 濃度が下がると、ルビスコが O₂ と結合する光呼吸が増えて光合成効率が低下する。",
          math: tex`\text{C}_3\text{：}\mathrm{CO_2} + \mathrm{RuBP(C_5)} \xrightarrow{\text{ルビスコ}} 2\,\mathrm{PGA(C_3)}`
        },
        {
          text: "C₄植物（トウモロコシ・サトウキビなど）は葉肉細胞で PEP カルボキシラーゼにより C₄ 化合物を合成し、維管束鞘細胞へ運んで CO₂ を濃縮放出するため、CO₂ 補償点がほぼ 0 ppm と極めて低い（空間的分離）。",
          math: tex`\text{C}_4\text{の ATP 消費：}18 + 6 \times 2 = 30\;\mathrm{ATP}/\text{グルコース }1\;\mathrm{mol}`
        },
        {
          text: "CAM植物（サボテン・パイナップルなど）は涼しい夜間にのみ気孔を開いてリンゴ酸（C₄）として液胞に蓄え、昼間は気孔を閉じて蒸散を防ぎながら光エネルギーでカルビン・ベンソン回路を動かす（時間的分離）。",
          math: tex`\text{水利用効率（同一蒸散量あたりの固定量）：}\mathrm{CAM} > \mathrm{C_4} > \mathrm{C_3}`
        }
      ],
      example: {
        question: "高温・強光条件下で、大気 CO₂ 濃度を 400 ppm から 40 ppm まで低下させたとき、C₃植物（CO₂ 補償点 50 ppm）と C₄植物（CO₂ 補償点 5 ppm）の見かけの光合成速度の符号はどうなるか。また、C₄植物がグルコース 0.20 mol を合成するのに必要な ATP 量は C₃植物より何 mol 多いか。",
        math: tex`\begin{aligned}
\text{C}_3\text{（}40 < 50\;\mathrm{ppm}\text{）：見かけの光合成速度} &< 0\text{（正味の }\mathrm{CO_2}\text{ 放出）} \\
\text{C}_4\text{（}40 > 5\;\mathrm{ppm}\text{）：見かけの光合成速度} &> 0\text{（正味の }\mathrm{CO_2}\text{ 吸収）} \\
\Delta n(\mathrm{ATP}) = (30 - 18) \times 0.20 &= 2.4\;\mathrm{mol}
\end{aligned}`,
        answer: "40 ppm では C₃植物は負（CO₂ 放出）、C₄植物は正（CO₂ 吸収）。ATP 消費差は 2.4 mol 多い"
      },
      keywords: "C3植物 C4植物 CAM植物 光呼吸 PEPカルボキシラーゼ 維管束鞘細胞 葉肉細胞 リンゴ酸 CO2補償点 空間分離 時間分離 トウモロコシ サボテン"
    },
    {
      id: "bio-bacterial-chemosynthesis",
      subject: "biology",
      level: "high",
      course: "biology-course",
      unit: "酵素・呼吸・光合成",
      title: "細菌光合成・化学合成と窒素同化",
      formula: tex`\text{細菌光合成：}\mathrm{6\,CO_2 + 12\,H_2S \xrightarrow{\text{光}} C_6H_{12}O_6 + 12\,S + 6\,H_2O} \qquad \text{化学合成：無機物酸化}\to\mathrm{ATP}\to\mathrm{CO_2}\text{固定}`,
      summary: "酸素を発生しない細菌光合成、無機物の酸化エネルギーで有機物を合成する化学合成、および窒素固定・窒素同化の量的関係を整理する。",
      conditions: "緑色硫黄細菌や紅色硫黄細菌はバクテリオクロロフィルをもち H₂O ではなく H₂S を電子供与体とするため O₂ を発生しない（シアノバクテリアは H₂O を使い O₂ を発生）。化学合成細菌（硝化細菌・硫黄細菌・鉄細菌・水素細菌）は光を使わず無機物の酸化エネルギーで ATP をつくる。",
      steps: [
        {
          text: "細菌光合成では H₂S から水素（電子）を奪うため、酸素 O₂ の代わりに単体硫黄 S が析出する。",
          math: tex`\mathrm{6\,CO_2 + 12\,H_2S \xrightarrow{\text{光}} C_6H_{12}O_6 + 12\,S + 6\,H_2O}`
        },
        {
          text: "化学合成の例である硝化細菌は、亜硝酸菌（NH₄⁺ → NO₂⁻）と硝酸菌（NO₂⁻ → NO₃⁻）の 2 段階で得た化学エネルギーを用いて炭酸同化を行う。",
          math: tex`\mathrm{2\,NH_4^+ + 3\,O_2 \longrightarrow 2\,NO_2^- + 2\,H_2O + 4\,H^+}, \qquad \mathrm{2\,NO_2^- + O_2 \longrightarrow 2\,NO_3^-}`
        },
        {
          text: "根粒菌やアゾトバクターなどの窒素固定細菌は、酵素ニトロゲナーゼと多量の ATP を使って大気中の N₂ を NH₃（NH₄⁺）に還元し、植物はグルタミン酸・グルタミンを介して各種アミノ酸へ同化する。",
          math: tex`\mathrm{N_2 + 8\,H^+ + 8\,e^- + 16\,ATP \longrightarrow 2\,NH_3 + H_2 + 16\,ADP + 16\,P_i}`
        }
      ],
      example: {
        question: "緑色硫黄細菌が細菌光合成によりグルコース C₆H₁₂O₆ を 0.25 mol 合成するとき、(1) 必要な CO₂ と H₂S の物質量 [mol]、(2) 同時に生じる硫黄 S（原子量 32）の質量 [g]、(3) 発生する O₂ の物質量 [mol] を求めよ。",
        math: tex`\begin{aligned}
n(\mathrm{CO_2}) &= 6 \times 0.25 = 1.5\;\mathrm{mol}, \qquad n(\mathrm{H_2S}) = 12 \times 0.25 = 3.0\;\mathrm{mol} \\
m(\mathrm{S}) &= (12 \times 0.25) \times 32 = 3.0 \times 32 = 96\;\mathrm{g} \\
n(\mathrm{O_2}) &= 0\;\mathrm{mol}\;\text{（}\mathrm{H_2O}\text{を分解しないため発生しない）}
\end{aligned}`,
        answer: "(1) CO₂ 1.5 mol・H₂S 3.0 mol、(2) 96 g、(3) 0 mol（発生しない）"
      },
      keywords: "細菌光合成 緑色硫黄細菌 紅色硫黄細菌 バクテリオクロロフィル 化学合成 硝化細菌 亜硝酸菌 硝酸菌 硫黄細菌 窒素固定 ニトロゲナーゼ 窒素同化"
    },

    // ==================== 複製・転写翻訳・バイオ技術（6件） ====================
    {
      id: "bio-dna-semiconservative",
      subject: "biology",
      level: "high",
      course: "biology-course",
      unit: "複製・転写翻訳・バイオ技術",
      title: "DNA の半保存的複製とメセルソン・スタールの実験",
      formula: tex`\text{第 }n\text{ 世代（}n \ge 1\text{）の DNA 分子比：}\quad \mathrm{^{15}N\text{-}^{14}N} : \mathrm{^{14}N\text{-}^{14}N} = 2 : (2^n - 2) = 1 : (2^{n-1} - 1)`,
      summary: "二本鎖 DNA の各鎖が鋳型となって相補的な新鎖を合成する半保存的複製の仕組みと、同位体標識による世代ごとの密度バンド比の計算式。",
      conditions: "出発時（第 0 世代）の DNA 1 分子がすべて重い窒素 ¹⁵N 標識鎖（¹⁵N-¹⁵N）で、軽い窒素 ¹⁴N 培地に移して n 回複製（分裂）したとき（n ≥ 1）。DNA ポリメラーゼは常に新鎖を 5' → 3' 方向のみに伸長するため、リーディング鎖は連続合成、ラギング鎖は岡崎フラグメントの不連続合成となり DNA リガーゼが連結する。",
      steps: [
        {
          text: "第 0 世代の ¹⁵N-¹⁵N DNA 1 分子（古い鎖が 2 本）は、¹⁴N 培地で複製しても古い ¹⁵N 鎖の本数は常に 2 本のまま保たれ、それぞれが新しい ¹⁴N 鎖と対をつくる。",
          math: tex`\text{第 }1\text{ 世代：}\mathrm{^{15}N\text{-}^{14}N}\text{ が }2\text{ 本（中間 100\%）} \implies \text{保存的複製を否定}`
        },
        {
          text: "第 2 世代では全 4 本のうち 2 本が中間（¹⁵N-¹⁴N）、2 本が軽（¹⁴N-¹⁴N）となり 1 : 1 に分離し、分散的複製を否定して半保存的複製が証明された。",
          math: tex`\text{第 }2\text{ 世代：中間 }2\text{ 本（50\%）}:\text{ 軽 }2\text{ 本（50\%）}`
        },
        {
          text: "一般に第 n 世代（n ≥ 1）では総本数が 2^n 本、中間が常に 2 本、軽が 2^n − 2 本となるため、中間の割合は (1/2)^(n−1) で減少する。",
          math: tex`\text{中間の割合} = \frac{2}{2^n} = \left(\frac{1}{2}\right)^{n-1}, \qquad \text{軽の割合} = 1 - \left(\frac{1}{2}\right)^{n-1}`
        }
      ],
      example: {
        question: "DNA のすべての窒素が ¹⁵N である大腸菌を ¹⁴N 培地に移して 4 回分裂させた（第 4 世代）。得られた全 DNA 分子のうち、中間密度（¹⁵N-¹⁴N）と軽密度（¹⁴N-¹⁴N）の割合 [%] をそれぞれ求めよ。",
        math: tex`\begin{aligned}
\text{全 DNA 分子数} &= 2^4 = 16\;\text{本} \\
\text{中間（}\mathrm{^{15}N\text{-}^{14}N}\text{）} &= \frac{2}{16} \times 100\% = 12.5\% \\
\text{軽（}\mathrm{^{14}N\text{-}^{14}N}\text{）} &= \frac{16 - 2}{16} \times 100\% = \frac{14}{16} \times 100\% = 87.5\%
\end{aligned}`,
        answer: "中間密度：12.5%、軽密度：87.5%"
      },
      keywords: "DNA複製 半保存的複製 メセルソン スタール 15N 14N 密度勾配遠心 リーディング鎖 ラギング鎖 岡崎フラグメント DNAポリメラーゼ DNAリガーゼ プライマー"
    },
    {
      id: "bio-transcription-splicing",
      subject: "biology",
      level: "high",
      course: "biology-course",
      unit: "複製・転写翻訳・バイオ技術",
      title: "転写・スプライシング・翻訳とコドン塩基数計算",
      formula: tex`N_{\text{アミノ酸}} = \frac{N_{\text{翻訳領域の塩基}}}{3} - 1 \quad \text{（終止コドン 1 個を除く）}`,
      summary: "DNA の鋳型鎖から mRNA への転写、真核生物のイントロン除去（スプライシング）、およびリボソームでの 3 塩基（コドン）単位の翻訳における塩基数とアミノ酸数の関係式。",
      conditions: "転写では RNA ポリメラーゼがプロモーターに結合し 5' → 3' 方向へ mRNA を合成（DNA の A→U, T→A, G→C, C→G）。翻訳は開始コドン AUG（メチオニン）から始まり、終止コドン（UAA, UAG, UGA のいずれか）で終了する。終止コドンはアミノ酸を指定しないため必ず 1 コドン分を引く。",
      steps: [
        {
          text: "真核生物では転写直後の mRNA 前駆体からイントロンが切り除かれ、エキソン同士が連結して成熟 mRNA になる（選択的スプライシングにより 1 遺伝子から複数種のタンパク質を合成可能）。",
          math: tex`N_{\text{成熟 mRNA}} = N_{\text{転写領域}} - N_{\text{イントロン}} = N_{\text{エキソン合計}}`
        },
        {
          text: "成熟 mRNA の両端には非翻訳領域（5'-UTR, 3'-UTR）が存在するため、翻訳領域（開始コドンから終止コドンまで）の塩基数を取り出す。",
          math: tex`N_{\text{翻訳領域}} = N_{\text{成熟 mRNA}} - N_{\text{UTR}}`
        },
        {
          text: "翻訳領域の塩基数を 3 で割ってコドン総数を求め、アミノ酸に対応しない終止コドン 1 個を差し引くとポリペプチドのアミノ酸個数が得られる。",
          math: tex`N_{\text{アミノ酸}} = \frac{N_{\text{翻訳領域}}}{3} - 1 \iff N_{\text{翻訳領域}} = 3\,(N_{\text{アミノ酸}} + 1)`
        }
      ],
      example: {
        question: "ある真核生物の遺伝子の転写領域は 2400 塩基対で、そのうちイントロンが合計 1197 塩基対、成熟 mRNA 上の非翻訳領域（5'-UTR と 3'-UTR の計）が 300 塩基である。この成熟 mRNA から翻訳されるポリペプチドは何個のアミノ酸からなるか（終止コドンは翻訳領域の末尾に含まれる）。",
        math: tex`\begin{aligned}
N_{\text{成熟 mRNA}} &= 2400 - 1197 = 1203\;\text{塩基} \\
N_{\text{翻訳領域}} &= 1203 - 300 = 903\;\text{塩基} \\
N_{\text{アミノ酸}} &= \frac{903}{3} - 1 = 301 - 1 = 300\;\text{個}
\end{aligned}`,
        answer: "300 個"
      },
      keywords: "転写 翻訳 スプライシング 選択的スプライシング エキソン イントロン mRNA tRNA リボソーム コドン アンチコドン 開始コドン 終止コドン 遺伝暗号"
    },
    {
      id: "bio-lac-operon",
      subject: "biology",
      level: "high",
      course: "biology-course",
      unit: "複製・転写翻訳・バイオ技術",
      title: "ラクトースオペロンと真核生物の転写調節",
      formula: tex`\text{ラクトース無：リプレッサー}+\text{オペレーター}\implies\text{転写 OFF} \qquad \text{ラクトース有：リプレッサー離脱}\implies\text{転写 ON}`,
      summary: "原核生物（大腸菌）におけるオペロンによる転写のオン・オフ制御と、真核生物における転写調節因子・エンハンサーによる組織特異的発現の仕組み。",
      conditions: "大腸菌のラクトースオペロンはプロモーター・オペレーター・構造遺伝子群（β-ガラクトシダーゼなど）からなり、上流の調節遺伝子がリプレッサーを常時産生する。変異株の解析では「リプレッサーがオペレーターに結合できるか」を基準に判定する。",
      steps: [
        {
          text: "【ラクトース非存在下】活性型のリプレッサーがオペレーターに結合し、プロモーターに結合した RNA ポリメラーゼの進行を物理的に妨げるため、ラクトース分解酵素群は合成されない（負の調節）。",
          math: tex`\text{リプレッサー（活性）} + \text{オペレーター} \longrightarrow \text{RNAポリメラーゼ進行阻止（転写 OFF）}`
        },
        {
          text: "【ラクトース存在下】細胞内に入ったラクトース（誘導体）がリプレッサーに結合して立体構造を変化させ、オペレーターから離れるため、構造遺伝子群の転写が一斉に進む。",
          math: tex`\text{リプレッサー} + \text{ラクトース} \longrightarrow \text{不活化（離脱）} \implies \text{構造遺伝子群の転写 ON}`
        },
        {
          text: "【真核生物の転写調節】基本転写因子に加え、細胞ごとに異なる調節タンパク質（転写調節因子）が DNA 上の調節領域（エンハンサーなど）に結合して RNA ポリメラーゼの結合を促進・抑制し、多様な細胞分化を実現する。",
          math: tex`\text{調節タンパク質} + \text{調節領域（エンハンサー）} + \text{基本転写因子} \implies \text{細胞特異的な転写活性化}`
        }
      ],
      example: {
        question: "大腸菌のラクトースオペロンにおいて、(1) オペレーターが変異してリプレッサーが結合できなくなった系統、(2) 調節遺伝子が変異してリプレッサーがラクトースと結合できなくなった系統では、ラクトースの有無によって分解酵素の合成はどうなるかそれぞれ答えよ。",
        math: tex`\begin{aligned}
(1)\;& \text{リプレッサー結合不可} \implies \text{ラクトース有無にかかわらず常に転写 ON（常時合成）} \\
(2)\;& \text{ラクトースによる離脱不可} \implies \text{ラクトース有無にかかわらず常に転写 OFF（非合成）}
\end{aligned}`,
        answer: "(1) ラクトースの有無にかかわらず常に合成される、(2) ラクトースの有無にかかわらず合成されない"
      },
      keywords: "オペロン ラクトースオペロン 調節遺伝子 リプレッサー オペレーター プロモーター 構造遺伝子 ジャコブ モノー 転写調節因子 エンハンサー 基本転写因子"
    },
    {
      id: "bio-pcr-electrophoresis",
      subject: "biology",
      level: "high",
      course: "biology-course",
      unit: "複製・転写翻訳・バイオ技術",
      title: "PCR 法の DNA 増幅計算と電気泳動の分離原理",
      formula: tex`N_{\text{全}} = N_0 \cdot 2^n, \qquad N_{\text{目的長}} = N_0 \cdot (2^n - 2n) \quad (n \ge 1)`,
      summary: "耐熱性 DNA ポリメラーゼと温度サイクルで特定 DNA 領域を指数関数的に増幅する PCR 法の本数計算と、DNA 断片を長さで分離する電気泳動の原理。",
      conditions: "N₀ は初期の二本鎖 DNA 分子数、n は PCR サイクル数。n = 1, 2 では両端がプライマーで規定された目的長二本鎖 DNA は 0 本であり、n = 3 で初めて 2 本（2³ − 6）が出現する。電気泳動ではリン酸基により負に帯電した DNA が陰極（−）から陽極（＋）へ移動し、短い断片ほど速く移動する。",
      steps: [
        {
          text: "PCR の 1 サイクルは、①熱変性（約 95 ℃：水素結合を切って一本鎖化）、②アニーリング（約 55〜60 ℃：2 種のプライマーが相補配列に結合）、③伸長反応（約 72 ℃：耐熱性 DNA ポリメラーゼが 5' → 3' 方向へ伸長）の 3 段階からなり、1 サイクルごとに二本鎖 DNA の総数が 2 倍になる。",
          math: tex`N_{\text{全}}(n) = N_0 \cdot 2^n`
        },
        {
          text: "初期二本鎖 DNA 1 分子から n サイクル後の 2^n 本のうち、元の長い鋳型鎖を含む分子が常に 2 本、片端のみプライマー長で定まった中間長分子が 2n − 2 本あるため、残りが両端とも目的長の二本鎖 DNA である。",
          math: tex`N_{\text{目的長}}(n) = 2^n - 2 - (2n - 2) = 2^n - 2n \quad (n=1,2\text{ で }0\text{ 本、}n=3\text{ で }2\text{ 本})`
        },
        {
          text: "増幅産物をアガロースゲル等で電気泳動すると、DNA は負電荷をもつため陽極側へ引かれ、短い（塩基対数 bp の小さい）断片ほど移動距離が大きくなる。既知サイズの DNA マーカーと比較して断片長を推定する。",
          math: tex`\text{陰極 }(-) \longrightarrow \text{長い断片（遅い）} \cdots \text{短い断片（速い）} \longrightarrow \text{陽極 }(+)`
        }
      ],
      example: {
        question: "1 分子の長い二本鎖 DNA を鋳型として PCR を 10 サイクル行った。(1) 反応後の二本鎖 DNA の総本数、(2) 両端がプライマーで挟まれた目的長の二本鎖 DNA の本数を求めよ。",
        math: tex`\begin{aligned}
N_{\text{全}} &= 2^{10} = 1024\;\text{本} \\
N_{\text{目的長}} &= 2^{10} - 2 \times 10 = 1024 - 20 = 1004\;\text{本}
\end{aligned}`,
        answer: "(1) 1024 本、(2) 1004 本"
      },
      keywords: "PCR ポリメラーゼ連鎖反応 プライマー 耐熱性DNAポリメラーゼ 熱変性 アニーリング 伸長 電気泳動 陰極 陽極 塩基対 bp 増幅"
    },
    {
      id: "bio-restriction-recombination",
      subject: "biology",
      level: "high",
      course: "biology-course",
      unit: "複製・転写翻訳・バイオ技術",
      title: "制限酵素・遺伝子組換えと制限酵素地図",
      formula: tex`\text{環状 DNA（プラスミド）：断片数} = k \qquad \text{直鎖状 DNA：断片数} = k + 1 \quad (k\text{：切断部位数})`,
      summary: "制限酵素と DNA リガーゼを用いたプラスミドへの遺伝子組換え、選択マーカーによる形質転換体の選抜、および電気泳動断片長から切断部位を決める制限酵素地図の解法。",
      conditions: "制限酵素は特定の回文配列（パリンドローム配列、例：EcoRI の 5'-GAATTC-3'）を認識して切断し、粘着末端や平滑末端をつくる。環状 DNA を k か所（k ≥ 1）で切断すると k 本、直鎖状 DNA を k か所で切断すると k + 1 本の断片が生じ、すべての断片長の和は必ず全長に等しい。",
      steps: [
        {
          text: "目的遺伝子とベクター（プラスミド）を同じ制限酵素で切断すると互いに相補的な粘着末端が生じ、混ぜて DNA リガーゼを作用させると組換えプラスミドができる。",
          math: tex`\text{目的 DNA（粘着末端）} + \text{切断プラスミド} \xrightarrow{\text{DNAリガーゼ}} \text{組換えプラスミド}`
        },
        {
          text: "大腸菌へ導入（形質転換）したのち、抗生物質耐性遺伝子（アンピシリン耐性など）と挿入不活化（LacZ の青白選抜や第 2 抗生物質感受性化）を組み合わせて、目的遺伝子が正しく挿入された菌だけを選抜する。",
          math: tex`\text{選抜条件：アンピシリン耐性（プラスミド有）} \;\land\; \text{挿入部位の遺伝子不活化（目的DNA有）}`
        },
        {
          text: "制限酵素地図では、単独消化（酵素 A のみ・酵素 B のみ）から各切断部位数を求め、同時消化（A + B）で「消えて 2 本以上に分かれた断片」に着目して切断点の相対位置を特定する。",
          math: tex`\sum L_{\text{断片}}(\text{A}) = \sum L_{\text{断片}}(\text{B}) = \sum L_{\text{断片}}(\text{A+B}) = L_{\text{全長}}`
        }
      ],
      example: {
        question: "全長 10.0 kb の環状プラスミドを、制限酵素 A のみで切断すると 10.0 kb が 1 本、制限酵素 B のみで切断すると 6.0 kb と 4.0 kb の 2 本、A と B で同時切断すると 4.0 kb・3.5 kb・2.5 kb の 3 本が生じた。A と B の切断部位数および切断点の位置関係を求めよ。",
        math: tex`\begin{aligned}
\text{環状 DNA より：} k_A &= 1\;\text{か所},\quad k_B = 2\;\text{か所（}6.0\;\mathrm{kb}\text{ と }4.0\;\mathrm{kb}\text{ に分割）} \\
6.0\;\mathrm{kb} &= 3.5\;\mathrm{kb} + 2.5\;\mathrm{kb}\;\text{（}4.0\;\mathrm{kb}\text{ 断片は不変）}
\end{aligned}`,
        answer: "A は 1 か所、B は 2 か所。A の切断点は、B により生じる 6.0 kb の区間内（一方の B 部位から 2.5 kb、他方から 3.5 kb の位置）にある"
      },
      keywords: "制限酵素 回文配列 パリンドローム 粘着末端 DNAリガーゼ プラスミド ベクター 形質転換 遺伝子組換え 制限酵素地図 選択マーカー 青白選抜"
    },
    {
      id: "bio-mutation-frameshift",
      subject: "biology",
      level: "high",
      course: "biology-course",
      unit: "複製・転写翻訳・バイオ技術",
      title: "突然変異（塩基置換・フレームシフト）と染色体突然変異",
      formula: tex`\text{塩基の挿入・欠失数 } \Delta b \not\equiv 0 \pmod{3} \implies \text{フレームシフト突然変異（下流の全コドンが変化）}`,
      summary: "DNA の塩基配列変化（置換・挿入・欠失）がコドンとアミノ酸配列に与える影響の分類と、染色体の構造・数的異常を整理する。",
      conditions: "遺伝子突然変異には塩基置換（同義置換・ミスセンス変異・ナンセンス変異）と塩基の挿入・欠失がある。生殖細胞に生じた突然変異のみが次世代へ遺伝し、進化の素材となる。",
      steps: [
        {
          text: "【塩基置換】1 塩基が別の塩基に置き換わる変異。コドンの縮重によりアミノ酸が変わらない「同義置換」、1 アミノ酸が別種に変わる「ミスセンス変異」、途中に終止コドンが生じて翻訳が早期終了する「ナンセンス変異」に分かれる。",
          math: tex`\text{置換：影響は原則 }0\text{ または }1\text{ コドン（ナンセンス変異では途中停止）}`
        },
        {
          text: "【挿入・欠失とフレームシフト】挿入・欠失した塩基数が 3 の倍数でないと、変異点以降の 3 塩基の区切り（読み枠）がすべてずれ、下流のアミノ酸配列が大きく変化し機能喪失しやすい。",
          math: tex`\Delta b = 1, 2, 4, \dots \implies \text{読み枠ずれ（フレームシフト）}, \qquad \Delta b = 3 \implies 1\text{ アミノ酸の増減のみ}`
        },
        {
          text: "【染色体突然変異】染色体一部の欠失・重複・逆位・転座（構造異常）や、減数分裂の不分離による異数体（2n ± 1）および倍数体（3n, 4n など）がある。",
          math: tex`\text{数的異常：異数性（}2n+1,\;2n-1\text{）},\quad \text{倍数性（}3n,\;4n\text{ など）}`
        }
      ],
      example: {
        question: "mRNA 配列 5'-AUG-GCU-UAC-GGA-UAA-3'（Met-Ala-Tyr-Gly-終止）に対して、(1) 第 6 塩基 U が C に置換された場合（GCU・GCC はともに Ala）、(2) 第 4 塩基 G の直後に A が 1 塩基挿入された場合の翻訳結果への影響を答えよ。",
        math: tex`\begin{aligned}
(1)\;& \text{5'-AUG-GCC-UAC-GGA-UAA-3'} \implies \text{Met-Ala-Tyr-Gly（同義置換・不変）} \\
(2)\;& \text{5'-AUG-GAC-UUA-CGG-AUA-A}\cdots\text{-3'} \implies \text{第 2 コドン以降がすべて変化し終止コドンも消失（フレームシフト）}
\end{aligned}`,
        answer: "(1) 同義置換のためアミノ酸配列は変化しない、(2) フレームシフト突然変異により第 2 アミノ酸以降がすべて変化し終止コドンも読み飛ばされる"
      },
      keywords: "突然変異 塩基置換 同義置換 ミスセンス ナンセンス 挿入 欠失 フレームシフト 読み枠 染色体突然変異 欠失 重複 逆位 転座 異数体 倍数体"
    },

    // ==================== 生殖・発生と形態形成（4件） ====================
    {
      id: "bio-meiosis-recombination",
      subject: "biology",
      level: "high",
      course: "biology-course",
      unit: "生殖・発生と形態形成",
      title: "連鎖・乗換えと組換え価・配偶子比の計算",
      formula: tex`r = \frac{\text{組換え型配偶子数}}{\text{全配偶子数}} \times 100\% = \frac{1}{n + 1} \times 100\% \quad \text{（配偶子比 } n : 1 : 1 : n \text{ のとき）}`,
      summary: "減数分裂第一分裂前期の相同染色体対合と乗換えによって生じる遺伝子組換えを、検定交雑や自家受精の表現型比から定量的に求める式。",
      conditions: "r は組換え価 [%]（0% ≤ r ≤ 50%、独立のとき 50% に相当）。2 対の対立遺伝子 AaBb が連鎖しているとき、検定交雑（AaBb × aabb）の子の表現型分離比は、AaBb がつくる 4 種の配偶子（AB : Ab : aB : ab）の比とそのまま一致する。",
      steps: [
        {
          text: "検定交雑 AaBb × aabb の結果から、個体数が多い 2 群を親と同じ連鎖の組合せ（非組換え型）、少ない 2 群を乗換えで生じた組換え型と判定する。",
          math: tex`r = \frac{N_{\text{組換え型}}}{N_{\text{全}}} \times 100\%`
        },
        {
          text: "配偶子比を AB : Ab : aB : ab = n : 1 : 1 : n（AB と ab が連鎖する相引の場合）とおくと、全配偶子 2n + 2 のうち組換え型が 2 なので組換え価と n が一対一に対応する。",
          math: tex`r = \frac{2}{2n + 2} \times 100\% = \frac{1}{n + 1} \times 100\% \iff n = \frac{100}{r} - 1`
        },
        {
          text: "AaBb 同士の自家受精では、二重潜性（劣性）個体 aabb の出現割合が ab 配偶子の割合の 2 乗に等しいため、自家受精の分離比からも配偶子比や組換え価を逆算できる。",
          math: tex`P(\mathrm{aabb}) = \left(\frac{n}{2n + 2}\right)^2\;\text{（相引）}, \qquad P(\mathrm{aabb}) = \left(\frac{1}{2n + 2}\right)^2\;\text{（相反）}`
        }
      ],
      example: {
        question: "2 対の対立遺伝子が連鎖している個体 AaBb に検定交雑（× aabb）を行ったところ、子の表現型が [AB] : [Ab] : [aB] : [ab] = 450 : 50 : 50 : 450 となった。(1) 親の連鎖の組合せと組換え価 r、(2) 配偶子比 AB : Ab : aB : ab、(3) この AaBb を自家受精したときの [ab]（aabb）の出現割合 [%] を求めよ。",
        math: tex`\begin{aligned}
r &= \frac{50 + 50}{450 + 50 + 50 + 450} \times 100\% = \frac{100}{1000} \times 100\% = 10\% \\
\mathrm{AB : Ab : aB : ab} &= 450 : 50 : 50 : 450 = 9 : 1 : 1 : 9 \quad (n = 9) \\
P(\mathrm{aabb}) &= \left(\frac{9}{20}\right)^2 = 0.45^2 = 0.2025 = 20.25\%
\end{aligned}`,
        answer: "(1) AB と ab が連鎖・組換え価 10%、(2) 9 : 1 : 1 : 9、(3) 20.25%"
      },
      keywords: "減数分裂 二価染色体 対合 乗換え 連鎖 組換え価 検定交雑 配偶子比 自家受精 相引 相反 キアズマ"
    },
    {
      id: "bio-three-point-cross",
      subject: "biology",
      level: "high",
      course: "biology-course",
      unit: "生殖・発生と形態形成",
      title: "三点交雑と染色体地図（遺伝子座の配列と距離）",
      formula: tex`d_{AC} = d_{AB} + d_{BC}, \qquad r_{AC}^{\text{見かけ}} = r_{AB} + r_{BC} - 2\,p_{\text{二重組換え}}`,
      summary: "同一染色体上の 3 つの遺伝子座についての検定交雑（三点交雑）から、中央の遺伝子を特定し各遺伝子間の距離（染色体地図）を決定する方法。",
      conditions: "遺伝子間距離の 1% 組換え価を 1 モルガン単位（1 cM）とする。二重組換えは両端の遺伝子の組合せを親型に戻してしまうため、両端間の見かけの組換え価は 2 区間の和より二重組換え率の 2 倍分だけ小さくなる。",
      steps: [
        {
          text: "8 通りの表現型（4 組の相補ペア）を個体数の多い順に並べる。最多のペアが「親型（非組換え型）」、最少のペアが「二重組換え型」である。",
          math: tex`N_{\text{親型}} > N_{\text{一重組換え1}},\, N_{\text{一重組換え2}} > N_{\text{二重組換え}}`
        },
        {
          text: "親型と二重組換え型の対立遺伝子を比べ、単独で入れ替わっている遺伝子が「中央の遺伝子座」である（両側で同時に乗換えが起こると中央だけ反対側へ移るため）。",
          math: tex`\text{親型 }\mathrm{ABC}\text{ と二重組換え型 }\mathrm{AbC}\text{ の比較} \implies \text{B が中央（配列：A — B — C）}`
        },
        {
          text: "隣接する区間（A–B 間、B–C 間）それぞれの組換え価を計算する際は、その区間の一重組換え個体数に「二重組換え個体数」を必ず足し合わせてから総数で割る。",
          math: tex`r_{AB} = \frac{N_{AB\text{一重}} + N_{\text{二重}}}{N_{\text{全}}}\times 100\%, \qquad r_{BC} = \frac{N_{BC\text{一重}} + N_{\text{二重}}}{N_{\text{全}}}\times 100\%`
        }
      ],
      example: {
        question: "3 遺伝子座 A, B, C の三点検定交雑（総数 1000 個体）で、ABC: 410, abc: 410, ABc: 55, abC: 55, Abc: 30, aBC: 30, AbC: 5, aBc: 5 を得た。(1) 3 遺伝子の並び順、(2) A–B 間・B–C 間の地図距離 [cM]、(3) A–C 間の見かけの組換え価 [%] を求めよ。",
        math: tex`\begin{aligned}
\text{親型：}&\mathrm{ABC / abc}\;(820),\qquad \text{二重組換え型：}\mathrm{AbC / aBc}\;(10) \implies \text{中央は B（A — B — C）} \\
r_{AB} &= \frac{(30 + 30) + (5 + 5)}{1000}\times 100\% = 7.0\%\;(7.0\;\mathrm{cM}) \\
r_{BC} &= \frac{(55 + 55) + (5 + 5)}{1000}\times 100\% = 12.0\%\;(12.0\;\mathrm{cM}) \\
r_{AC}^{\text{見かけ}} &= \frac{(55 + 55) + (30 + 30)}{1000}\times 100\% = 17.0\% \quad (= 7.0 + 12.0 - 2\times 1.0)
\end{aligned}`,
        answer: "(1) A — B — C（B が中央）、(2) A–B 間 7.0 cM・B–C 間 12.0 cM、(3) 17.0%"
      },
      keywords: "三点交雑 染色体地図 遺伝子地図 モルガン 二重組換え 干渉 遺伝子座 組換え価 cM"
    },
    {
      id: "bio-embryonic-induction",
      subject: "biology",
      level: "high",
      course: "biology-course",
      unit: "生殖・発生と形態形成",
      title: "両生類の発生・形成体（オーガナイザー）と誘導の連鎖",
      formula: tex`\text{原口背唇（形成体）}\xrightarrow{\text{神経誘導}}\text{神経管・眼胞}\xrightarrow{\text{二次誘導}}\text{水晶体}\xrightarrow{\text{三次誘導}}\text{角膜}`,
      summary: "カエル・イモリなどの初期発生における胚葉分化と、原口背唇（形成体）を起点とした段階的な細胞分化の仕組み（誘導の連鎖）。",
      conditions: "誘導が成立するには、誘導する側からのシグナル（誘導因子）だけでなく、誘導される側の組織に「反応能（応答能）」がある時期に接触・受容することが必要。初期原腸胚では予定神経域・予定表皮域の運命は未決定だが、原口背唇（脊索原基）の運命はすでに決定している。",
      steps: [
        {
          text: "受精卵は卵割（全割・不等割）を経て胞胚となり、原腸胚で原口からの陥入が起こって外胚葉（神経・表皮・感覚器）、中胚葉（脊索・骨格筋・心臓・腎臓）、内胚葉（消化管上皮・肺・肝臓）の三胚葉が配置される。",
          math: tex`\text{受精卵} \to \text{桑実胚} \to \text{胞胚} \to \text{原腸胚（三胚葉）} \to \text{神経胚} \to \text{尾芽胚}`
        },
        {
          text: "シュペーマンの交換移植実験（初期原腸胚の予定神経域と予定表皮域の入れ替え）では移植先の周囲に合わせて分化するが、後期原腸胚では元の予定運命通りに分化するため、原腸形成の間に運命決定が起こることがわかる。",
          math: tex`\text{初期原腸胚：予定運命未決定（移植先に従う）} \qquad \text{後期原腸胚：決定済み（元の運命に従う）}`
        },
        {
          text: "原口背唇（形成体）を他胚の腹側へ移植すると、移植片自身が脊索となり、宿主の予定表皮域に神経管を誘導して二次胚が生じる。さらに眼の形成では眼胞→水晶体→角膜という誘導の連鎖が進む。",
          math: tex`\text{眼の形成：神経管（間脳）} \to \text{眼胞} \xrightarrow{\text{誘導}} \text{水晶体（表皮由来）} \xrightarrow{\text{誘導}} \text{角膜（表皮由来）}`
        }
      ],
      example: {
        question: "イモリの初期原腸胚から原口背唇を切り出し、別の初期原腸胚の腹側（予定表皮域）に移植したところ二次胚が形成された。二次胚の(1) 脊索、(2) 神経管は、移植片（供与胚）と宿主胚のどちらの細胞に由来するか理由とともに答えよ。",
        math: tex`\text{移植片（原口背唇）} \longrightarrow \text{脊索（自律分化）}, \qquad \text{宿主の腹側外胚葉} \xrightarrow{\text{形成体による誘導}} \text{神経管}`,
        answer: "(1) 脊索：移植片由来（原口背唇はすでに脊索になる運命が決定しているため）、(2) 神経管：宿主胚由来（移植片からの誘導因子を受けて予定表皮域が神経管へ分化したため）"
      },
      keywords: "発生 両生類 卵割 胞胚 原腸胚 神経胚 三胚葉 外胚葉 中胚葉 内胚葉 形成体 オーガナイザー 原口背唇 シュペーマン 誘導 眼胞 水晶体 角膜 反応能"
    },
    {
      id: "bio-abc-morphogen-homeobox",
      subject: "biology",
      level: "high",
      course: "biology-course",
      unit: "生殖・発生と形態形成",
      title: "モルフォゲン・ホメオティック遺伝子と花形成の ABC モデル",
      formula: tex`\text{花器官：}\quad \mathrm{A} \to \text{がく},\quad \mathrm{A+B} \to \text{花弁},\quad \mathrm{B+C} \to \text{おしべ},\quad \mathrm{C} \to \text{めしべ}`,
      summary: "動物の体軸・体節形成を支配するモルフォゲン濃度勾配とホメオティック遺伝子、および被子植物の花器官配置を決める ABC モデルの組合せ規則。",
      conditions: "ABC モデルでは花の同心円状 4 領域（外側から第 1〜4 輪）で A, B, C の 3 遺伝子群が働き、A と C は互いに他方の発現を抑制し合う（A 欠損では C が第 1・2 輪へ拡大し、C 欠損では A が第 3・4 輪へ拡大する）。",
      steps: [
        {
          text: "【動物の体軸と位置情報】ショウジョウバエの卵前端に局在する母性効果遺伝子ビコイドのタンパク質は拡散して濃度勾配（モルフォゲン）をつくり、その濃度閾値に応じてギャップ遺伝子→ペアルール遺伝子→セグメントポラリティー遺伝子が順に発現して体節をつくる。",
          math: tex`\text{ビコイド濃度勾配（モルフォゲン）} \longrightarrow \text{分節遺伝子群} \longrightarrow \text{ホメオティック遺伝子（Hox）}`
        },
        {
          text: "ホメオティック遺伝子（Hox 遺伝子群）はホメオボックス配列を共有する転写調節因子をコードし、各体節にどの器官（触角・脚・翅など）をつくるかを指定する（脊椎動物にも高度に保存されている）。",
          math: tex`\text{ホメオティック変異の例：触角の位置に脚が形成される（アンテナペディア）など}`
        },
        {
          text: "【植物の花形成 ABC モデル】野生型の第 1〜4 輪は (A, A+B, B+C, C) で「がく・花弁・おしべ・めしべ」となる。A 欠損では (C, B+C, B+C, C)、B 欠損では (A, A, C, C)、C 欠損では (A, A+B, A+B, A) となる。",
          math: tex`\text{A 欠損：め・お・お・め}, \qquad \text{B 欠損：が・が・め・め}, \qquad \text{C 欠損：が・花・花・が}`
        }
      ],
      example: {
        question: "シロイヌナズナの花形成の ABC モデルにおいて、(1) B 遺伝子が欠損した変異体、(2) C 遺伝子が欠損した変異体、(3) A・B・C のすべてが欠損した三重変異体では、外側から第 1〜4 輪にどのような器官が形成されるか答えよ。",
        math: tex`\begin{aligned}
(1)\;\text{B 欠損：}&(\mathrm{A,\; A,\; C,\; C}) \implies \text{がく・がく・めしべ・めしべ} \\
(2)\;\text{C 欠損：}&(\mathrm{A,\; A+B,\; A+B,\; A}) \implies \text{がく・花弁・花弁・がく} \\
(3)\;\text{ABC 欠損：}&(\text{なし}) \implies \text{葉・葉・葉・葉（すべて葉状器官）}
\end{aligned}`,
        answer: "(1) がく・がく・めしべ・めしべ、(2) がく・花弁・花弁・がく、(3) すべて葉（葉状器官）"
      },
      keywords: "モルフォゲン 位置情報 ビコイド 母性効果遺伝子 分節遺伝子 ホメオティック遺伝子 ホメオボックス Hox ABCモデル 花器官 シロイヌナズナ がく 花弁 おしべ めしべ"
    },

    // ==================== 神経・受容器・筋収縮・植物応答（5件） ====================
    {
      id: "bio-action-potential-conduction",
      subject: "biology",
      level: "high",
      course: "biology-course",
      unit: "神経・受容器・筋収縮・植物応答",
      title: "静止電位・活動電位と興奮の伝導速度",
      formula: tex`v = \frac{\Delta d}{\Delta t} = \frac{d_2 - d_1}{t_2 - t_1}`,
      summary: "ナトリウムポンプとイオンチャネルによる静止電位・活動電位の発生機構、全か無かの法則、および 2 点測定の差から興奮の伝導速度を求める式。",
      conditions: "d₁, d₂ は刺激点から各測定点までの距離 [m]、t₁, t₂ は刺激から活動電位到達（または筋収縮開始）までの時間 [s]。刺激点から 1 点だけの d₁/t₁ で割ると、興奮発生の潜伏時間や神経筋接合部の伝達遅延が含まれて誤るため、必ず 2 点の差 Δd / Δt を用いる。",
      steps: [
        {
          text: "静止時はナトリウムポンプ（ATP を消費し Na⁺ を 3 個外へ・K⁺ を 2 個内へ輸送）と開いているカリウムチャネルからの K⁺ 流出により、細胞内が約 −70 mV（静止電位）に保たれている。",
          math: tex`V_{\text{静止}} \approx -70\;\mathrm{mV} \quad (\text{細胞内：高 }\mathrm{K^+},\;\text{細胞外：高 }\mathrm{Na^+})`
        },
        {
          text: "閾値以上の刺激で電位依存性 Na⁺ チャネルが一気に開いて Na⁺ が流入し膜電位が約 +30〜+40 mV に逆転（活動電位）する。続いて Na⁺ チャネルが閉じ電位依存性 K⁺ チャネルが開いて K⁺ が流出し静止電位へ戻る。",
          math: tex`\text{脱分極（}\mathrm{Na^+}\text{流入）} \longrightarrow \text{再分極（}\mathrm{K^+}\text{流出）} \longrightarrow \text{不応期（逆流防止）}`
        },
        {
          text: "有髄神経繊維では絶縁性の髄鞘の間にあるランビエ絞輪のみで活動電位が生じる「跳躍伝導」が起こるため、無髄神経繊維より伝導速度がはるかに速い。また軸索が太いほど速い。",
          math: tex`v = \frac{d_2 - d_1}{t_2 - t_1}\;[\mathrm{m/s}] \quad (1\;\mathrm{cm} = 10^{-2}\;\mathrm{m},\; 1\;\mathrm{ms} = 10^{-3}\;\mathrm{s})`
        }
      ],
      example: {
        question: "ある有髄神経繊維の点 P を刺激し、P から 4.0 cm 離れた点 A と 16.0 cm 離れた点 B で活動電位の開始時刻を測定したところ、刺激後それぞれ 2.5 ms と 5.5 ms であった。この神経繊維の興奮の伝導速度 v [m/s] を求めよ。",
        math: tex`\begin{aligned}
\Delta d &= 16.0 - 4.0 = 12.0\;\mathrm{cm} = 0.120\;\mathrm{m} \\
\Delta t &= 5.5 - 2.5 = 3.0\;\mathrm{ms} = 3.0 \times 10^{-3}\;\mathrm{s} \\
v &= \frac{0.120}{3.0 \times 10^{-3}} = 40\;\mathrm{m/s}
\end{aligned}`,
        answer: "40 m/s"
      },
      keywords: "静止電位 活動電位 ナトリウムポンプ イオンチャネル 脱分極 再分極 閾値 全か無かの法則 不応期 伝導速度 跳躍伝導 有髄神経 ランビエ絞輪"
    },
    {
      id: "bio-synapse-transmission",
      subject: "biology",
      level: "high",
      course: "biology-course",
      unit: "神経・受容器・筋収縮・植物応答",
      title: "シナプス伝達（興奮性・抑制性）とシナプス遅延",
      formula: tex`t_{\text{全}} = \frac{d_1}{v_1} + t_{\text{シナプス}} + \frac{d_2}{v_2}, \qquad t_{\text{シナプス}} = t_{\text{測定}} - t_{\text{伝導}}`,
      summary: "神経伝達物質を介したシナプスの一方向性伝達（興奮性・抑制性シナプス後電位の加重）と、軸索伝導時間との差からシナプス遅延時間を求める式。",
      conditions: "軸索上の興奮の「伝導」は電気的で両方向に進み得るが、ニューロン間のシナプス「伝達」は化学的（神経伝達物質の放出と受容）であり、シナプス前膜からシナプス後膜への一方向のみに進み、1 シナプスあたり約 0.5〜1.5 ms の遅延（シナプス遅延）が生じる。",
      steps: [
        {
          text: "軸索末端に活動電位が到達すると電位依存性 Ca²⁺ チャネルが開いて Ca²⁺ が流入し、シナプス小胞が前膜と融合して神経伝達物質（アセチルコリン・グルタミン酸・GABA など）をシナプス間隙へ放出する。",
          math: tex`\text{興奮到達} \to \mathrm{Ca^{2+}}\text{流入} \to \text{神経伝達物質放出} \to \text{後膜受容体に結合}`
        },
        {
          text: "興奮性シナプスでは Na⁺ 流入による脱分極（EPSP）、抑制性シナプスでは Cl⁻ 流入や K⁺ 流出による過分極（IPSP）が生じる。複数の入力の総和（時間的・空間的加重）が閾値を超えたときのみ後ニューロンが興奮する。",
          math: tex`\text{EPSP} + \text{IPSP} \ge \text{閾値} \implies \text{シナプス後ニューロンに活動電位発生}`
        },
        {
          text: "シナプスを挟む 2 点間の総所要時間から、各軸索の伝導時間（距離 ÷ 伝導速度）を引くことでシナプス遅延時間を算出する。",
          math: tex`t_{\text{シナプス}} = t_{\text{全}} - \left(\frac{d_1}{v_1} + \frac{d_2}{v_2}\right)`
        }
      ],
      example: {
        question: "伝導速度がいずれも 25 m/s であるニューロン 1 とニューロン 2 が 1 個のシナプスで接続している。シナプスを挟んで合計 10.0 cm 離れた 2 点間を興奮が伝わるのに 5.2 ms を要した。このシナプス 1 か所での伝達遅延時間 t_シナプス [ms] を求めよ。",
        math: tex`\begin{aligned}
t_{\text{伝導}} &= \frac{0.100\;\mathrm{m}}{25\;\mathrm{m/s}} = 4.0 \times 10^{-3}\;\mathrm{s} = 4.0\;\mathrm{ms} \\
t_{\text{シナプス}} &= 5.2 - 4.0 = 1.2\;\mathrm{ms}
\end{aligned}`,
        answer: "1.2 ms"
      },
      keywords: "シナプス シナプス伝達 神経伝達物質 シナプス小胞 アセチルコリン 興奮性シナプス 抑制性シナプス EPSP IPSP シナプス遅延 加重 Ca2+"
    },
    {
      id: "bio-eye-ear-receptors",
      subject: "biology",
      level: "high",
      course: "biology-course",
      unit: "神経・受容器・筋収縮・植物応答",
      title: "視覚器（眼）・聴覚器（耳）の受容機構と適刺激",
      formula: tex`\text{遠近調節（近視時）：毛様筋収縮}\to\text{チン小帯弛緩}\to\text{水晶体厚} \qquad \text{刺激強度}\to\text{活動電位の頻度}`,
      summary: "受容器がそれぞれの適刺激を電気信号（活動電位の発生頻度）へ変換する仕組みと、眼の調節・視細胞および耳の聴覚・平衡覚の機構を整理する。",
      conditions: "感覚神経を伝わる活動電位の大きさ（振幅）は全か無かの法則により一定であり、刺激の強さは単位時間あたりの活動電位の「頻度」として中枢へ伝えられる。ヒトの可聴域はおおよそ 20〜20,000 Hz。",
      steps: [
        {
          text: "【眼の遠近・明暗調節】近くを見るときは毛様筋（毛様体筋）が収縮してチン小帯がゆるみ、水晶体が自身の弾性で厚くなって屈折率が増す。明るい場所では副交感神経により瞳孔括約筋が収縮して縮瞳し、暗い場所では交感神経により瞳孔散大筋が収縮して散瞳する。",
          math: tex`\text{遠く：毛様筋弛緩・チン小帯緊張・水晶体薄} \qquad \text{近く：毛様筋収縮・チン小帯弛緩・水晶体厚}`
        },
        {
          text: "【網膜の視細胞】黄斑（中心窩）に密集する錐体細胞（赤・緑・青の 3 種）は強い光で働き色覚と高い視力を担う。周辺部に多い桿体細胞は視物質ロドプシンをもち、弱い光でも感度が高いが色の識別はできない。",
          math: tex`\text{暗順応：ロドプシン再合成（遅く高感度化）} \qquad \text{明順応：ロドプシン分解（速い）}`
        },
        {
          text: "【耳の聴覚と平衡覚】音波は鼓膜→耳小骨（増幅）→蝸牛のリンパ液へ伝わり、振動数に応じた基底膜の特定位置（入口側が高音、頂点側が低音）が共振してコルチ器の有毛細胞を興奮させる。回転は半規管、傾き・重力は前庭（耳石）が受容する。",
          math: tex`\text{高音：蝸牛のうずまき管入口付近が共振}, \qquad \text{低音：蝸牛の先端（頂点）付近が共振}`
        }
      ],
      example: {
        question: "明るい屋外から暗い室内に入った直後に徐々に見えるようになる現象（暗順応）について、(1) 瞳孔の変化と関与する自律神経、(2) 網膜で主役となる視細胞と視物質の変化、(3) 光の強さが増したとき視神経を伝わる活動電位の「大きさ」と「頻度」はどうなるか答えよ。",
        math: tex`\text{暗所移行：交感神経}\to\text{散瞳（光量増）},\quad \text{桿体細胞のロドプシン再合成},\quad \text{振幅＝一定・頻度＝増加}`,
        answer: "(1) 交感神経の作用で瞳孔散大筋が収縮し散瞳する、(2) 桿体細胞でロドプシンが再合成され感度が上がる、(3) 大きさ（振幅）は一定で、発生頻度が増加する"
      },
      keywords: "受容器 適刺激 眼 遠近調節 毛様筋 チン小帯 水晶体 虹彩 瞳孔 網膜 錐体細胞 桿体細胞 ロドプシン 暗順応 耳 蝸牛 基底膜 コルチ器 半規管 前庭"
    },
    {
      id: "bio-muscle-sliding-filament",
      subject: "biology",
      level: "high",
      course: "biology-course",
      unit: "神経・受容器・筋収縮・植物応答",
      title: "骨格筋の滑り説・サルコメア長と筋収縮の仕組み",
      formula: tex`L_{\text{サルコメア}} = L_{\mathrm{A}} + L_{\mathrm{I}}, \qquad \text{収縮時：}L_{\mathrm{A}} = \text{一定},\quad \Delta L_{\mathrm{I}} = \Delta L_{\mathrm{H}} = \Delta L_{\text{サルコメア}}`,
      summary: "アクチンフィラメントがミオシンフィラメントの間へ滑り込む「滑り説」に基づくサルコメア各帯の長さ変化と、Ca²⁺・ATP による収縮制御機構。",
      conditions: "サルコメアは隣り合う Z 膜の間の 1 単位。A 帯（暗帯）はミオシンフィラメントの全長に一致し収縮時も長さが変わらない。I 帯（明帯）と H 帯はフィラメントの重なりが増える分だけ同じ量だけ短縮する（両側のアクチンが中央で衝突する前まで）。",
      steps: [
        {
          text: "運動神経の末端からアセチルコリンが放出されると筋細胞膜に活動電位が生じ、T 管を経て筋小胞体から Ca²⁺ が放出される。Ca²⁺ がトロポニンに結合するとアクチンのミオシン結合部位が露出する。",
          math: tex`\text{運動神経興奮} \to \text{ACh放出} \to \text{筋小胞体から }\mathrm{Ca^{2+}}\text{放出} \to \text{アクチン・ミオシン結合}`
        },
        {
          text: "ミオシン頭部が ATP を ADP + P_i へ加水分解するエネルギーを使って首を振り、アクチンフィラメントをサルコメア中央（M 線側）へ引き寄せる。収縮エネルギーはクレアチンリン酸から即座に ATP へ再生される。",
          math: tex`\text{クレアチンリン酸} + \mathrm{ADP} \rightleftharpoons \text{クレアチン} + \mathrm{ATP}`
        },
        {
          text: "各フィラメント自体の長さは不変なので、A 帯の長さ L_A は一定であり、サルコメアが ΔL だけ短縮すると I 帯と H 帯もそれぞれ ΔL だけ短縮する。",
          math: tex`L_{\text{サルコメア}} = 2\,L_{\text{アクチン}} + L_{\mathrm{H}} = L_{\mathrm{A}} + L_{\mathrm{I}}`
        }
      ],
      example: {
        question: "弛緩時のサルコメア長が 2.4 μm、A 帯が 1.6 μm、H 帯が 0.6 μm の骨格筋が収縮し、サルコメア長が 2.0 μm になった。(1) 収縮前の I 帯の長さとアクチンフィラメント 1 本の長さ、(2) 収縮後の A 帯・I 帯・H 帯の長さをそれぞれ求めよ。",
        math: tex`\begin{aligned}
\text{収縮前：}L_{\mathrm{I}} &= 2.4 - 1.6 = 0.8\;\mu\mathrm{m}, \qquad L_{\text{アクチン}} = \frac{2.4 - 0.6}{2} = 0.9\;\mu\mathrm{m} \\
\text{短縮量：}\Delta L &= 2.4 - 2.0 = 0.4\;\mu\mathrm{m} \\
\text{収縮後：}L_{\mathrm{A}}' &= 1.6\;\mu\mathrm{m},\quad L_{\mathrm{I}}' = 0.8 - 0.4 = 0.4\;\mu\mathrm{m},\quad L_{\mathrm{H}}' = 0.6 - 0.4 = 0.2\;\mu\mathrm{m}
\end{aligned}`,
        answer: "(1) I 帯 0.8 μm・アクチン 0.9 μm、(2) A 帯 1.6 μm・I 帯 0.4 μm・H 帯 0.2 μm"
      },
      keywords: "骨格筋 筋収縮 滑り説 サルコメア Z膜 A帯 I帯 H帯 アクチン ミオシン 筋小胞体 Ca2+ トロポニン クレアチンリン酸 強縮"
    },
    {
      id: "bio-plant-hormones-photoperiod",
      subject: "biology",
      level: "high",
      course: "biology-course",
      unit: "神経・受容器・筋収縮・植物応答",
      title: "植物ホルモン・屈性と光周性（限界暗期・フィトクロム）",
      formula: tex`\text{短日植物：連続暗期} \ge \text{限界暗期} \implies \text{花芽形成} \qquad \text{長日植物：連続暗期} \le \text{限界暗期} \implies \text{花芽形成}`,
      summary: "オーキシン等の植物ホルモンによる屈性・成長調節と、フィトクロムが連続暗期の長さを測って花芽形成を制御する光周性の法則。",
      conditions: "花芽形成の判定基準は明期ではなく「連続した暗期の長さ」と限界暗期の大小比較である。暗期途中に赤色光（R）を照射（光中断）するとフィトクロムが P_r → P_fr に変換されて連続暗期が分断されるが、直後に遠赤色光（FR）を当てると P_fr → P_r に戻って光中断が打ち消される。",
      steps: [
        {
          text: "【オーキシンと屈性】オーキシン（IAA）は茎頂から基部へ極性輸送される。光屈性では光の反対側へ移動して伸長させ、重力屈性では下側へ集まるが、根は茎より最適濃度が極めて低いため下側の伸長が抑制されて下向きに屈曲する。",
          math: tex`\text{オーキシン最適濃度：根} \ll \text{芽} < \text{茎}`
        },
        {
          text: "【主要植物ホルモン】ジベレリン（発芽促進・茎伸長・休眠打破）、アブシシン酸（乾燥時の気孔閉鎖・種子休眠維持、ジベレリンと拮抗）、サイトカイニン（細胞分裂・側芽成長促進、頂芽優勢でオーキシンと拮抗）、エチレン（果実成熟・落葉促進）。",
          math: tex`\text{発芽：ジベレリン（促進）}\leftrightarrow\text{アブシシン酸（抑制）}`
        },
        {
          text: "【光周性とフィトクロム】暗期途中に R と FR を交互に照射した場合、「最後に当てた光の色」が最終的な P_fr / P_r 状態を決める。葉で合成されたフロリゲン（FT タンパク質）が師管を通って茎頂へ運ばれ花芽を形成する。",
          math: tex`\mathrm{P_r} \underset{\text{遠赤色光 (FR) / 暗反転}}{\overset{\text{赤色光 (R)}}{\rightleftharpoons}} \mathrm{P_{fr}} \quad \text{（R→FR→R なら光中断有効、R→FR なら無効）}`
        }
      ],
      example: {
        question: "限界暗期がいずれも 10 時間の短日植物と長日植物を、明期 12 時間・暗期 12 時間の周期で育てた。(1) 暗期をそのままにした場合、(2) 暗期の中央（6 時間後）に赤色光 R を短時間照射した場合、(3) R の直後に遠赤色光 FR を照射した場合のそれぞれについて、短日植物・長日植物の花芽形成の有無を答えよ。",
        math: tex`\begin{aligned}
(1)\;& \text{連続暗期 }12\;\mathrm{h} \ge 10\;\mathrm{h} \implies \text{短日：形成、長日：非形成} \\
(2)\;& \text{光中断で連続暗期 }6\;\mathrm{h} < 10\;\mathrm{h} \implies \text{短日：非形成、長日：形成} \\
(3)\;& \text{FR が R を打消し連続暗期 }12\;\mathrm{h} \implies \text{短日：形成、長日：非形成}
\end{aligned}`,
        answer: "(1) 短日：形成・長日：非形成、(2) 短日：非形成・長日：形成、(3) 短日：形成・長日：非形成"
      },
      keywords: "植物ホルモン オーキシン ジベレリン アブシシン酸 サイトカイニン エチレン 光屈性 重力屈性 頂芽優勢 光周性 短日植物 長日植物 限界暗期 光中断 フィトクロム フロリゲン"
    },

    // ==================== 個体群・進化と系統（4件） ====================
    {
      id: "bio-population-growth-mark",
      subject: "biology",
      level: "high",
      course: "biology-course",
      unit: "個体群・進化と系統",
      title: "個体群の成長曲線・環境収容力と標識再捕法",
      formula: tex`N = \frac{M \cdot C}{R} \qquad \left(\text{ロジスティック成長：}\frac{dN}{dt} = r N \left(1 - \frac{N}{K}\right)\right)`,
      summary: "標識を付けた個体の再捕獲率から野外の個体群サイズを推定する標識再捕法と、密度効果により環境収容力 K に近づく成長曲線の数理。",
      conditions: "M は 1 回目に捕獲し標識を付けて放流した個体数、C は 2 回目に捕獲した総個体数、R はそのうちの標識個体数（R > 0）。前提条件は①標識が行動・生存・捕獲率に影響せず外れない、②放流後に集団内で十分均一に混ざる、③調査期間中の出生・死亡・移出入が無視できること。",
      steps: [
        {
          text: "標識個体が母集団 N に均一に混ざっていれば、全体の標識率 M/N と 2 回目の標本中の標識率 R/C が等しくなることから N を求める。",
          math: tex`\frac{M}{N} = \frac{R}{C} \implies N = \frac{M \cdot C}{R}`
        },
        {
          text: "資源が十分ある初期には個体数 N は指数関数的（J 字型）に増えるが、密度が高まると食物不足や老廃物などの密度効果により増加率が下がり、環境収容力 K で平衡に達する（S 字型・ロジスティック曲線）。",
          math: tex`\frac{dN}{dt} = r N \left(1 - \frac{N}{K}\right) \implies N = \frac{K}{2}\text{ で増加速度が最大}`
        },
        {
          text: "年齢ごとの生存数を対数グラフで表した生存曲線は、少産で保護が手厚い「晩死型（ヒト等）」、死亡率が年齢によらず一定の「一定型（鳥類等）」、多産多死の「早死型（魚類・貝類等）」の 3 型に大別される。",
          math: tex`\text{死亡率一定（一定型）：}\log_{10} N(t)\text{ が時間 }t\text{ に対して直線的に減少}`
        }
      ],
      example: {
        question: "ある池のメダカの総個体数を調べるため、1 回目に 120 匹を捕獲し標識を付けて放した。十分混ざった翌日に 150 匹を捕獲したところ、24 匹に標識がついていた。この池のメダカの推定総個体数 N を求めよ。",
        math: tex`N = \frac{M \cdot C}{R} = \frac{120 \times 150}{24} = 5 \times 150 = 750\;\text{匹}`,
        answer: "750 匹"
      },
      keywords: "個体群 標識再捕法 リンカーン法 成長曲線 ロジスティック曲線 J字型 S字型 環境収容力 密度効果 生存曲線 晩死型 早死型"
    },
    {
      id: "bio-ecosystem-productivity",
      subject: "biology",
      level: "high",
      course: "biology-course",
      unit: "個体群・進化と系統",
      title: "生態系の物質生産・エネルギー効率と成長量",
      formula: tex`P_n = P_g - R, \qquad \Delta B = P_n - (L + G) = P_g - R - L - G, \qquad E = \frac{P_{\text{次}}}{P_{\text{前}}}\times 100\%`,
      summary: "生産者の総生産量・純生産量・成長量（現存量増加）の収支式と、栄養段階間のエネルギー変換効率（生態効率）の計算。",
      conditions: "P_g は総生産量（全光合成生産量）、R は生産者の呼吸量、P_n は純生産量、L は枯死量（落葉・落枝等）、G は動物による被食量、ΔB は成長量。極相林では現存量がほぼ一定で ΔB ≈ 0 となる。消費者では「摂食量 = 同化量 + 不消化排出量」「同化量 = 呼吸量 + 生産量（成長・死滅・被食）」が成り立つ。",
      steps: [
        {
          text: "生産者が光合成で合成した総生産量 P_g から、自身の呼吸による消費量 R を差し引いたものが、生態系全体で利用可能な純生産量 P_n である。",
          math: tex`P_n = P_g - R`
        },
        {
          text: "純生産量 P_n から枯死量 L と植食動物による被食量 G を引いた残りが、その年の植物群落の正味の増加分（成長量 ΔB）となる。",
          math: tex`\Delta B = P_n - L - G \qquad (\text{極相林では }\Delta B \approx 0 \implies P_n \approx L + G)`
        },
        {
          text: "一次消費者以降の栄養段階では、取り込んだエネルギーの多くが呼吸熱や不消化物として失われるため、次の栄養段階へ移行するエネルギー効率はおおよそ 10% 程度にとどまり、エネルギーピラミッドは必ず上ほど狭くなる。",
          math: tex`\text{摂食量} = \text{同化量} + \text{不消化排出量}, \qquad \text{エネルギー効率} = \frac{\text{上位段階の量}}{\text{下位段階の量}}\times 100\%`
        }
      ],
      example: {
        question: "ある森林の 1 年間の総生産量が 2800 g/(m²·年)、植物の呼吸量が 1600 g/(m²·年)、枯死量が 900 g/(m²·年)、被食量が 120 g/(m²·年) であった。(1) 純生産量 P_n と成長量 ΔB を求めよ。(2) 一次消費者の同化量が 72 g/(m²·年)、呼吸量が 54 g/(m²·年) のとき、不消化排出量・一次消費者の生産量、および生産者の純生産量に対する一次消費者同化量の割合 [%] を求めよ。",
        math: tex`\begin{aligned}
P_n &= 2800 - 1600 = 1200\;\mathrm{g/(m^2\cdot\text{年})}, \qquad \Delta B = 1200 - (900 + 120) = 180\;\mathrm{g/(m^2\cdot\text{年})} \\
\text{不消化排出量} &= 120 - 72 = 48\;\mathrm{g/(m^2\cdot\text{年})}, \qquad \text{一次消費者の生産量} = 72 - 54 = 18\;\mathrm{g/(m^2\cdot\text{年})} \\
\text{同化量の割合} &= \frac{72}{1200}\times 100\% = 6.0\%
\end{aligned}`,
        answer: "(1) 純生産量 1200 g/(m²·年)、成長量 180 g/(m²·年)、(2) 不消化排出量 48 g/(m²·年)、生産量 18 g/(m²·年)、割合 6.0%"
      },
      keywords: "物質生産 総生産量 純生産量 呼吸量 成長量 枯死量 被食量 現存量 同化量 不消化排出量 エネルギー効率 生態ピラミッド 極相林"
    },
    {
      id: "bio-hardy-weinberg",
      subject: "biology",
      level: "high",
      course: "biology-course",
      unit: "個体群・進化と系統",
      title: "ハーディー・ワインベルグの法則と遺伝子頻度",
      formula: tex`p + q = 1, \qquad p^2 + 2pq + q^2 = 1`,
      summary: "自然選択や突然変異などが働かない理想集団（メンデル集団）において、対立遺伝子の遺伝子頻度と遺伝子型頻度が世代を超えて一定に保たれる集団遺伝学の基本法則。",
      conditions: "A の遺伝子頻度を p、a の遺伝子頻度を q とする。成立する 5 条件は①個体数が十分大きい（遺伝的浮動がない）、②任意交配（自由交配）、③突然変異なし、④自然選択なし、⑤他集団との移入・移出なし。遺伝子型個体数 (N_AA, N_Aa, N_aa)（計 N）からは直接 p = (2N_AA + N_Aa)/(2N) で求める。",
      steps: [
        {
          text: "集団内の配偶子プールに含まれる A と a の割合が p, q のとき、任意交配により次世代の遺伝子型頻度は (p + q)² を展開した値になる。",
          math: tex`f(\mathrm{AA}) = p^2, \qquad f(\mathrm{Aa}) = 2pq, \qquad f(\mathrm{aa}) = q^2`
        },
        {
          text: "次世代の A の遺伝子頻度 p' を計算すると p² + (1/2)(2pq) = p(p + q) = p となり、交配を繰り返しても遺伝子頻度と遺伝子型頻度は変化しない（平衡状態）。",
          math: tex`p' = p^2 + \frac{1}{2}(2pq) = p(p + q) = p`
        },
        {
          text: "潜性（劣性）表現型 aa の割合から q = √f(aa) を求め、p = 1 − q を得る。また、顕性（優性）表現型 [A]（AA と Aa）の中から選んだ 1 個体が保因者 Aa である条件付き確率は 2pq / (p² + 2pq) で計算する。",
          math: tex`P(\mathrm{Aa} \mid [A]) = \frac{2pq}{p^2 + 2pq} = \frac{2q}{p + 2q} = \frac{2q}{1 + q}`
        }
      ],
      example: {
        question: "ハーディー・ワインベルグ平衡にある集団において、潜性表現型（遺伝子型 aa）の個体が全体の 4.0% を占めている。(1) 対立遺伝子 a, A の遺伝子頻度 q, p、(2) 集団全体におけるヘテロ接合体 Aa の割合 [%]、(3) 顕性表現型 [A] の個体から無作為に 1 個体を選んだとき、それが Aa である確率を求めよ。",
        math: tex`\begin{aligned}
q^2 &= 0.040 \implies q = 0.20, \qquad p = 1 - 0.20 = 0.80 \\
f(\mathrm{AA}) &= 0.80^2 = 0.64, \qquad f(\mathrm{Aa}) = 2 \times 0.80 \times 0.20 = 0.32\;(32\%) \\
P(\mathrm{Aa} \mid [A]) &= \frac{0.32}{0.64 + 0.32} = \frac{0.32}{0.96} = \frac{1}{3} \approx 33.3\%
\end{aligned}`,
        answer: "(1) q = 0.20、p = 0.80、(2) 32%、(3) 1/3（約 33.3%）"
      },
      keywords: "ハーディー ワインベルグ 遺伝子頻度 遺伝子型頻度 メンデル集団 任意交配 自然選択 遺伝的浮動 保因者 条件付き確率 集団遺伝学"
    },
    {
      id: "bio-molecular-clock-phylogeny",
      subject: "biology",
      level: "high",
      course: "biology-course",
      unit: "個体群・進化と系統",
      title: "分子時計・アミノ酸置換率と分子系統樹",
      formula: tex`d = 2 k t \quad \Longleftrightarrow \quad t = \frac{d}{2k}`,
      summary: "中立説に基づき、塩基配列やアミノ酸配列の置換が時間に比例して一定の速度で蓄積する性質（分子時計）を用いて、2 種間の分岐年代の推定と系統樹の作成を行う式。",
      conditions: "d は 2 種間のアミノ酸（または塩基）の相違率（相違数 ÷ 全残基数）、k は 1 系統あたりの単位時間あたりの置換率（置換速度）、t は共通祖先からの分岐年代。共通祖先から 2 つの系統が独立に進化するため、2 種間の差は片側経路の 2 倍（2kt）になる点に注意する（多重置換が無視できる比較的小さな d で成り立つ）。",
      steps: [
        {
          text: "木村資生の中立説によれば、DNA やタンパク質レベルで固定される変異の多くは自然選択に中立であり、遺伝的浮動による置換速度 k は集団サイズによらず突然変異率に等しくほぼ一定になる。",
          math: tex`\text{中立突然変異の固定確率} = \frac{1}{2N}, \quad \text{発生数} = 2N\mu \implies k = 2N\mu \times \frac{1}{2N} = \mu\;\text{（一定）}`
        },
        {
          text: "共通祖先から時間 t 前に分岐した種 A と種 B は、A 側で kt、B 側で kt の変化を独立に蓄積するため、A–B 間の相違率 d は 2kt に比例する。既知の化石分岐年代 t₁（相違数 d₁）を基準にすれば比例式で未知年代 t₂ を推定できる。",
          math: tex`\frac{t_2}{t_1} = \frac{d_2}{d_1} \implies t_2 = t_1 \cdot \frac{d_2}{d_1}`
        },
        {
          text: "複数種の配列相違数（距離行列）から分子系統樹を作るときは、相違数が最も小さい 2 種を最も最近分岐した近縁ペアとして順にまとめ、3 ドメイン（真正細菌・古細菌・真核生物）や生物群の系統関係を復元する。",
          math: tex`\text{相違数最小のペアから順に結合（枝の長さは片側 }d/2\text{ に対応）}`
        }
      ],
      example: {
        question: "(1) あるタンパク質で、約 9000 万年前に分岐したヒトとウシのアミノ酸相違数が 18 個、ヒトとコイのアミノ酸相違数が 72 個であった。多重置換を無視できるとき、ヒトとコイの分岐年代は約何億年前か。(2) 別のタンパク質で 1 系統あたり 100 万年あたりのアミノ酸置換率が k = 0.50 × 10⁻³ のとき、2 種間の相違率が d = 0.040 ならば分岐年代は何万年前か。",
        math: tex`\begin{aligned}
(1)\;& t = 9000\;\text{万年} \times \frac{72}{18} = 36000\;\text{万年} = 3.6\;\text{億年前} \\
(2)\;& t = \frac{d}{2k} = \frac{0.040}{2 \times 0.50 \times 10^{-3}} = 40\;\text{百万年} = 4000\;\text{万年前}
\end{aligned}`,
        answer: "(1) 約 3.6 億年前、(2) 4000 万年前"
      },
      keywords: "分子時計 中立説 木村資生 アミノ酸置換率 分岐年代 系統樹 分子系統樹 距離行列 3ドメイン 真正細菌 古細菌 真核生物 遺伝的浮動"
    }
  );
}

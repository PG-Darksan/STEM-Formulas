"use strict";
{
  const tex = String.raw;
  globalThis.FormulaExamQuestions = globalThis.FormulaExamQuestions || [];

  // ==================== 生物 入試演習問題（9問：標準 5・発展 4） ====================
  globalThis.FormulaExamQuestions.push(
    {
      id: "exam-biology-01",
      subject: "biology",
      course: "biology-basic",
      unit: "細胞とエネルギー・ATP",
      difficulty: "standard",
      title: "ミクロメーターによる細胞実長測定と細胞周期・DNA 量分布",
      question: "接眼レンズ 10 倍・対物レンズ 10 倍の光学顕微鏡で対物ミクロメーター（1 目盛り = 10 μm）を観察したところ、接眼ミクロメーター 20 目盛りと対物ミクロメーター 16 目盛りが一致した。次に対物レンズのみを 40 倍に切り替えて、細胞周期が 20 時間の培養細胞を観察した。(1) 対物 10 倍および 40 倍における接眼ミクロメーター 1 目盛りの長さ [μm] を求めよ。また、対物 40 倍で細胞の直径が接眼 16 目盛りであったとき、この細胞の実際の直径 [μm] を求めよ。(2) この培養細胞 500 個の細胞 1 個あたりの相対 DNA 量を測定したところ、DNA 量 2（G₁期）が 225 個、DNA 量 2〜4（S期）が 150 個、DNA 量 4（G₂期＋M期）が 125 個であり、そのうち顕微鏡下で分裂期（M期）にある細胞は 25 個であった。S期・G₂期・M期の所要時間 [時間] をそれぞれ求めよ。 各時期の細胞数の割合で所要時間の割合を近似できるものとする。",
      givenMath: tex`L_{\text{接眼}} = \frac{n_{\text{対物}} \times 10\;\mu\mathrm{m}}{n_{\text{接眼}}}, \qquad t_{\text{期}} = T_{\text{周期}} \times \frac{N_{\text{期}}}{N_{\text{全}}}`,
      steps: [
        {
          text: "(1) 対物 10 倍での接眼 1 目盛りの長さを求め、対物レンズを 10 倍→ 40 倍（4 倍）にすると接眼 1 目盛りの実長が 1/4 になることを用いて細胞の直径を算出する。",
          math: tex`L_{10} = \frac{16 \times 10}{20} = 8.0\;\mu\mathrm{m}, \qquad L_{40} = 8.0 \times \frac{10}{40} = 2.0\;\mu\mathrm{m} \\ d = 16 \times 2.0 = 32\;\mu\mathrm{m}`
        },
        {
          text: "(2) DNA 量 4 の細胞 125 個から M 期 25 個を差し引いて G₂ 期の細胞数を求め、各時期の細胞数の割合に全細胞周期 20 時間を掛ける。",
          math: tex`N_{\mathrm{G_2}} = 125 - 25 = 100\;\text{個}`
        },
        {
          text: "S期・G₂期・M期の所要時間をそれぞれ計算する（検算として G₁ 期は 20 × 225/500 = 9.0 時間となり、合計 9.0 + 6.0 + 4.0 + 1.0 = 20.0 時間に一致）。",
          math: tex`t_{\mathrm{S}} = 20 \times \frac{150}{500} = 6.0\;\text{時間}, \qquad t_{\mathrm{G_2}} = 20 \times \frac{100}{500} = 4.0\;\text{時間}, \qquad t_{\mathrm{M}} = 20 \times \frac{25}{500} = 1.0\;\text{時間}`
        }
      ],
      answer: "(1) 対物 10 倍：8.0 μm、対物 40 倍：2.0 μm、細胞直径：32 μm、(2) S期：6.0 時間、G₂期：4.0 時間、M期：1.0 時間",
      related: [
        "bio-basic-microscope-micrometer",
        "bio-basic-cell-cycle-dna",
        "bio-mid-microscope"
      ]
    },
    {
      id: "exam-biology-02",
      subject: "biology",
      course: "biology-basic",
      unit: "体内環境・恒常性・免疫",
      difficulty: "standard",
      title: "酸素解離曲線による解離率と腎臓のイヌリン濃縮率・再吸収計算",
      question: "ヒトの体内環境の調節について次の (1)・(2) に答えよ。(1) 酸素解離曲線より、肺を出る動脈血（O₂ 分圧100 mmHg、CO₂ 分圧40 mmHg）のHb酸素飽和度は 95%、安静時の組織（静脈血）では 76%、運動時の組織では 38% であった。肺でヘモグロビンと結合していた酸素のうち、①安静時の組織、②運動時の組織で放出された割合はそれぞれ何 % か。(2) 同じヒトにイヌリンを静脈注射して 5 分間の尿 5.0 mL を採取した。血しょう中濃度はイヌリン 0.10 mg/mL・尿素 0.30 mg/mL・グルコース 1.0 mg/mL であり、尿中濃度はイヌリン 12.0 mg/mL・尿素 18.0 mg/mL・グルコース 0 mg/mL であった。① 1 分間あたりの原尿生成量 [mL/分]、② 尿素の正味再吸収率 [%]、③ 5 分間に細尿管で再吸収されたグルコースの質量 [mg] を求めよ。 グルコースの尿細管分泌はないとみなす。",
      givenMath: tex`\text{解離割合} = \frac{A - V}{A}\times 100\%, \qquad V_{\text{原尿}} = V_{\text{尿}} \times \frac{C_{\text{尿}}(\text{イヌリン})}{C_{\text{血}}(\text{イヌリン})}`,
      steps: [
        {
          text: "(1) 肺を出る動脈血のHb酸素飽和度 A = 95% を分母とし、安静時（V₁ = 76%）および運動時（V₂ = 38%）の減少分を割って百分率で求める。",
          math: tex`\text{(1) 安静時：}\frac{95 - 76}{95}\times 100\% = \frac{19}{95}\times 100\% = 20\%, \qquad \text{(2) 運動時：}\frac{95 - 38}{95}\times 100\% = \frac{57}{95}\times 100\% = 60\%`
        },
        {
          text: "(2) イヌリンは再吸収も分泌もされないため、濃縮率 k_イヌリン に 5 分間の尿量を掛けて 5 分間の原尿量を求め、5 で割って 1 分間あたりに換算する。",
          math: tex`k_{\text{イヌリン}} = \frac{12.0}{0.10} = 120\;\text{倍} \implies V_{\text{原尿}}(5\text{分}) = 5.0 \times 120 = 600\;\mathrm{mL} \implies \frac{600}{5} = 120\;\mathrm{mL/\text{分}}`
        },
        {
          text: "尿素の濃縮率 k_尿素 から正味再吸収率を求め、グルコースは分泌がなく尿中濃度が 0 mg/mL なので原尿中の全量が再吸収量となる。",
          math: tex`k_{\text{尿素}} = \frac{18.0}{0.30} = 60\;\text{倍} \implies \text{尿素再吸収率} = \left(1 - \frac{60}{120}\right)\times 100\% = 50\% \\ m(\text{グルコース再吸収}) = 1.0\;\mathrm{mg/mL} \times 600\;\mathrm{mL} - 0 = 600\;\mathrm{mg}`
        }
      ],
      answer: "(1) ① 20%、② 60%、(2) ① 120 mL/分、② 正味再吸収率50%、③ 600 mg",
      related: [
        "bio-basic-oxygen-dissociation",
        "bio-basic-kidney-reabsorption",
        "bio-basic-blood-sugar-hormone"
      ]
    },
    {
      id: "exam-biology-03",
      subject: "biology",
      course: "biology-basic",
      unit: "植生・バイオーム・生態系",
      difficulty: "standard",
      title: "陽生植物・陰生植物の光補償点と 1 日の光合成・有機物蓄積量",
      question: "陽生植物 A と陰生植物 B の葉 100 cm² あたり・1 時間あたりの CO₂ 吸収速度（見かけの光合成速度）を測定した。明期と暗期の呼吸速度を同じとみなす簡略モデルを用いる。暗所での呼吸速度（CO₂ 放出速度）は A が 4.0 mg、B が 1.5 mg であった。林床の弱い光強度 I₁ での見かけの光合成速度は A が −1.0 mg、B が +3.0 mg であり、光飽和点以上の強い光強度 I₂ では A が +15.0 mg、B が +6.5 mg であった。(1) 光強度 I₂ における A と B の「真の光合成速度」[mg/(100 cm²·時)] を求めよ。(2) 光強度 I₁ の明期 12 時間・暗期 12 時間の 1 日（24 時間）における A と B の葉 100 cm² あたりの正味の CO₂ 吸収量 [mg] を求め、この条件で葉の1日の炭素収支が正になるのはどちらか答えよ。(3) 光強度 I₂ の明期 12 時間・暗期 12 時間で A の葉 100 cm² が 1 日に正味で吸収した CO₂ がすべてグルコース C₆H₁₂O₆（分子量 180、CO₂ 分子量 44）として蓄えられるとすると、何 mg のグルコースが蓄積するか。",
      givenMath: tex`P_{\text{真}} = P_{\text{見かけ}} + R, \qquad \mathrm{6\,CO_2 + 12\,H_2O \longrightarrow C_6H_{12}O_6 + 6\,O_2 + 6\,H_2O}`,
      steps: [
        {
          text: "(1) 真の光合成速度は「見かけの光合成速度 ＋ 呼吸速度 R」で求める。",
          math: tex`P_{\text{真}}(\mathrm{A}, I_2) = 15.0 + 4.0 = 19.0\;\mathrm{mg/(100\,cm^2\cdot\text{時})}, \qquad P_{\text{真}}(\mathrm{B}, I_2) = 6.5 + 1.5 = 8.0\;\mathrm{mg/(100\,cm^2\cdot\text{時})}`
        },
        {
          text: "(2) 1 日の正味の CO₂ 吸収量は「明期 12 時間の見かけの吸収量 − 暗期 12 時間の呼吸放出量」で求める。正の値となる陰生植物 B のみが生育可能である。",
          math: tex`\begin{aligned}
\Delta\mathrm{CO_2}(\mathrm{A}) &= 12 \times (-1.0) - 12 \times 4.0 = -12.0 - 48.0 = -60.0\;\mathrm{mg}\;(\text{放出・生育不可}) \\
\Delta\mathrm{CO_2}(\mathrm{B}) &= 12 \times (+3.0) - 12 \times 1.5 = 36.0 - 18.0 = +18.0\;\mathrm{mg}\;(\text{吸収・生育可能})
\end{aligned}`
        },
        {
          text: "(3) 光強度 I₂ での A の 1 日の正味の CO₂ 吸収量を求め、化学反応式のモル比（CO₂ 6 mol → グルコース 1 mol）でグルコース質量へ換算する。",
          math: tex`\Delta\mathrm{CO_2}(\mathrm{A}, I_2) = 12 \times 15.0 - 12 \times 4.0 = 180 - 48 = 132\;\mathrm{mg} \\ n(\mathrm{CO_2}) = \frac{132}{44} = 3.0\;\mathrm{mmol} \implies m(\mathrm{C_6H_{12}O_6}) = \frac{3.0}{6} \times 180 = 90\;\mathrm{mg}`
        }
      ],
      answer: "(1) A：19.0、B：8.0 mg/(100 cm²·時)、(2) A：−60.0 mg、B：+18.0 mg（この条件で葉の炭素収支が正になるのはB）、(3) 90 mg",
      related: [
        "bio-basic-light-compensation",
        "bio-photosynthesis-light-calvin",
        "bio-basic-succession"
      ]
    },
    {
      id: "exam-biology-04",
      subject: "biology",
      course: "biology-course",
      unit: "酵素・呼吸・光合成",
      difficulty: "standard",
      title: "酵母菌の好気呼吸とアルコール発酵の同時進行・呼吸商・ATP 収支",
      question: "グルコース C₆H₁₂O₆（分子量 180）のみを基質とする酵母菌の懸濁液で、一定時間に O₂ を 3.0 mmol 吸収し、CO₂ を 6.0 mmol 放出した。好気呼吸ではグルコース 1 mol あたり 38 mol、アルコール発酵ではグルコース 1 mol あたり 2 mol の ATP が生成するものとし、エタノール C₂H₅OH の分子量を 46 とする。(1) このときの呼吸商 RQ を求めよ。(2) 好気呼吸とアルコール発酵で消費されたグルコースの物質量 [mmol] およびその比、さらに消費されたグルコースの総質量 [mg] を求めよ。(3) 好気呼吸とアルコール発酵それぞれで合成された ATP の物質量 [mmol] と総 ATP 量、および生成したエタノールの質量 [mg] を求めよ。",
      givenMath: tex`\mathrm{C_6H_{12}O_6 + 6\,O_2 \to 6\,CO_2 + 6\,H_2O + 38\,ATP}, \qquad \mathrm{C_6H_{12}O_6 \to 2\,C_2H_5OH + 2\,CO_2 + 2\,ATP}`,
      steps: [
        {
          text: "(1) 呼吸商 RQ の定義式に放出 CO₂ 量と吸収 O₂ 量を代入する。",
          math: tex`\mathrm{RQ} = \frac{6.0}{3.0} = 2.0`
        },
        {
          text: "(2) 好気呼吸では吸収 O₂ と同量の CO₂（3.0 mmol）が放出されるため、残りの CO₂（3.0 mmol）がすべてアルコール発酵によるものである。係数比（呼吸：6、発酵：2）から消費グルコース量を求める。",
          math: tex`\begin{aligned}
n_{\text{呼吸}}(\text{グルコース}) &= \frac{3.0}{6} = 0.50\;\mathrm{mmol}, \qquad n_{\text{発酵}}(\text{グルコース}) = \frac{6.0 - 3.0}{2} = 1.50\;\mathrm{mmol} \\
n_{\text{呼吸}} : n_{\text{発酵}} &= 1 : 3, \qquad m_{\text{総}} = (0.50 + 1.50) \times 180 = 360\;\mathrm{mg}
\end{aligned}`
        },
        {
          text: "(3) それぞれの消費グルコース量に 38 および 2 を掛けて ATP 量を算出し、発酵で消費されたグルコースの 2 倍の物質量からエタノール質量を求める。",
          math: tex`\begin{aligned}
n_{\text{ATP}}(\text{呼吸}) &= 0.50 \times 38 = 19.0\;\mathrm{mmol}, \qquad n_{\text{ATP}}(\text{発酵}) = 1.50 \times 2 = 3.0\;\mathrm{mmol}, \qquad \text{計 }22.0\;\mathrm{mmol} \\
m(\mathrm{C_2H_5OH}) &= (2 \times 1.50) \times 46 = 3.0 \times 46 = 138\;\mathrm{mg}
\end{aligned}`
        }
      ],
      answer: "(1) RQ = 2.0、(2) 呼吸 0.50 mmol・発酵 1.50 mmol（比 1 : 3）、総質量 360 mg、(3) 呼吸 ATP 19.0 mmol・発酵 ATP 3.0 mmol（計 22.0 mmol）、エタノール 138 mg",
      related: [
        "bio-fermentation-rq",
        "bio-cellular-respiration",
        "bio-basic-atp-energy"
      ]
    },
    {
      id: "exam-biology-05",
      subject: "biology",
      course: "biology-course",
      unit: "神経・受容器・筋収縮・植物応答",
      difficulty: "standard",
      title: "神経の興奮伝導速度・シナプス遅延と骨格筋サルコメアの収縮",
      question: "感覚ニューロン N₁ と運動ニューロン N₂ が脊髄内の 1 個の興奮性シナプスで接続し、N₂ の末端は骨格筋 M に接続している。N₁ と N₂ の興奮伝導速度は等しいものとする。(1) N₂ の軸索上で骨格筋 M から 4.0 cm の点 A を刺激すると 2.5 ms 後、16.0 cm の点 B を刺激すると 5.5 ms 後に M の収縮が始まった。軸索の伝導速度 v [m/s] と、刺激から収縮開始までに含まれる軸索伝導以外の遅延時間 t₀ [ms] を求めよ。(2) 脊髄シナプスから 20.0 cm 離れた N₁ 上の点 C を刺激したところ、12.7 ms 後に M の収縮が始まった。シナプスから M までの N₂ の軸索長が 20.0 cm であるとき、シナプス 1 か所でのシナプス遅延時間 t_シナプス [ms] を求めよ。(3) 骨格筋 M の筋原繊維（弛緩時のサルコメア長 2.5 μm、A 帯 1.5 μm、H 帯 0.5 μm）が収縮しサルコメア長が 2.1 μm になったとき、収縮後の A 帯・I 帯・H 帯の長さ [μm] を求めよ。",
      givenMath: tex`v = \frac{d_2 - d_1}{t_2 - t_1}, \qquad t_{\text{全}} = \frac{d_1 + d_2}{v} + t_{\text{シナプス}} + t_0, \qquad L_{\text{サルコメア}} = L_{\mathrm{A}} + L_{\mathrm{I}}`,
      steps: [
        {
          text: "(1) 2 点 A・B の距離差 Δd と時間差 Δt から伝導速度 v を求め、点 A での伝導時間を差し引いて遅延時間 t₀ を得る。",
          math: tex`\begin{aligned}
v &= \frac{(16.0 - 4.0)\times 10^{-2}\;\mathrm{m}}{(5.5 - 2.5)\times 10^{-3}\;\mathrm{s}} = \frac{0.120}{3.0\times 10^{-3}} = 40\;\mathrm{m/s} \\
t_0 &= 2.5 - \frac{0.040}{40}\times 10^3 = 2.5 - 1.0 = 1.5\;\mathrm{ms}
\end{aligned}`
        },
        {
          text: "(2) 点 C から筋肉 M までの軸索総距離 40.0 cm の伝導時間と t₀ を合計時間 12.7 ms から差し引いて、シナプス遅延時間を算出する。",
          math: tex`t_{\text{伝導}} = \frac{0.200 + 0.200}{40}\times 10^3 = 10.0\;\mathrm{ms} \implies t_{\text{シナプス}} = 12.7 - 10.0 - 1.5 = 1.2\;\mathrm{ms}`
        },
        {
          text: "(3) 滑り説より、収縮しても A 帯は不変であり、サルコメアの短縮量 ΔL = 2.5 − 2.1 = 0.4 μm だけ I 帯（弛緩時 2.5 − 1.5 = 1.0 μm）と H 帯がそれぞれ短縮する。",
          math: tex`L_{\mathrm{A}}' = 1.5\;\mu\mathrm{m}, \qquad L_{\mathrm{I}}' = 1.0 - 0.4 = 0.6\;\mu\mathrm{m}, \qquad L_{\mathrm{H}}' = 0.5 - 0.4 = 0.1\;\mu\mathrm{m}`
        }
      ],
      answer: "(1) v = 40 m/s、t₀ = 1.5 ms、(2) 1.2 ms、(3) A 帯：1.5 μm、I 帯：0.6 μm、H 帯：0.1 μm",
      related: [
        "bio-action-potential-conduction",
        "bio-synapse-transmission",
        "bio-muscle-sliding-filament"
      ]
    },
    {
      id: "exam-biology-06",
      subject: "biology",
      course: "biology-course",
      unit: "複製・転写翻訳・バイオ技術",
      difficulty: "advanced",
      title: "DNA 半保存的複製・PCR 増幅本数と環状プラスミドの制限酵素地図",
      question: "全長 8.0 kb の環状プラスミド P について、次の (1)〜(3) に答えよ。(1) すべての窒素が ¹⁵N で標識されたプラスミド P をもつ大腸菌を ¹⁴N 培地に移して 3 回分裂させた（第 3 世代）。回収した全プラスミド DNA 分子のうち中間密度（¹⁵N-¹⁴N）の二本鎖分子が占める割合 [%] と、全一本鎖 DNA のうち ¹⁵N 鎖が占める割合 [%] を求めよ。(2) 制限酵素で 1 か所切断して直鎖化したプラスミド P 1 分子を鋳型とし、内部の 1.2 kb 領域を挟む 2 種のプライマーを用いて PCR を 6 サイクル行った。反応後の全二本鎖 DNA 本数と、両端がプライマーで規定された 1.2 kb の目的長二本鎖 DNA 本数を求めよ。(3) 元の環状プラスミド P（8.0 kb）を各制限酵素で完全消化した電気泳動断片長は次の通りであった：EcoRI のみ＝5.0, 3.0 kb ／ HindIII のみ＝8.0 kb ／ BamHI のみ＝8.0 kb ／ EcoRI＋HindIII＝3.5, 3.0, 1.5 kb ／ EcoRI＋BamHI＝5.0, 2.0, 1.0 kb ／ HindIII＋BamHI＝5.5, 2.5 kb。EcoRI 切断点 2 か所（E₁, E₂）、HindIII 切断点（H）、BamHI 切断点（B）の円周上の並び順と隣接切断点間の距離 [kb] を求めよ。",
      givenMath: tex`\text{半保存的：}\mathrm{HL:LL} = 2:(2^n - 2), \qquad \text{PCR：}N_{\text{目的長}} = 2^n - 2n`,
      steps: [
        {
          text: "(1) 第 3 世代では総二本鎖数が 2³ = 8 本（全一本鎖 16 本）であり、古い ¹⁵N 鎖は常に 2 本（中間二本鎖 2 本に含まれる）なので、二本鎖基準と一本鎖基準を区別して割合を求める。",
          math: tex`\text{中間二本鎖割合} = \frac{2}{2^3}\times 100\% = 25\%, \qquad \mathrm{^{15}N}\text{一本鎖割合} = \frac{2}{2 \times 2^3}\times 100\% = 12.5\%`
        },
        {
          text: "(2) 直鎖状鋳型 1 分子からの 6 サイクル PCR における総二本鎖数と目的長二本鎖数を公式から算出する。",
          math: tex`N_{\text{全}} = 2^6 = 64\;\text{本}, \qquad N_{\text{目的長}} = 2^6 - 2 \times 6 = 64 - 12 = 52\;\text{本}`
        },
        {
          text: "(3) 環状 8.0 kb 上に EcoRI 切断点 E₁(0.0 kb)・E₂(5.0 kb) を置くと、EcoRI＋HindIII で 5.0 kb が 1.5 + 3.5 に割れるため H は E₁ から 1.5 kb（E₂ から 3.5 kb）の位置にある。EcoRI＋BamHI で 3.0 kb が 2.0 + 1.0 に割れるため B は E₁ 側へ 1.0 kb か E₂ 側へ 1.0 kb の 2 候補があるが、HindIII＋BamHI が 2.5 kb と 5.5 kb になるのは H–E₁–B = 1.5 + 1.0 = 2.5 kb（反対側 H–E₂–B = 3.5 + 2.0 = 5.5 kb）の配置だけである。",
          math: tex`E_1(0.0) \xrightarrow{1.5} H(1.5) \xrightarrow{3.5} E_2(5.0) \xrightarrow{2.0} B(7.0) \xrightarrow{1.0} E_1(8.0)\;[\mathrm{kb}]`
        }
      ],
      answer: "(1) 中間密度二本鎖：25%、¹⁵N 一本鎖：12.5%、(2) 全 64 本、目的長 52 本、(3) 円周上の順（鏡像も同値）：E₁ —(1.5 kb)— H —(3.5 kb)— E₂ —(2.0 kb)— B —(1.0 kb)— E₁",
      related: [
        "bio-dna-semiconservative",
        "bio-pcr-electrophoresis",
        "bio-restriction-recombination"
      ]
    },
    {
      id: "exam-biology-07",
      subject: "biology",
      course: "biology-course",
      unit: "生殖・発生と形態形成",
      difficulty: "advanced",
      title: "三点交雑による染色体地図決定と連鎖個体の自家受精分離比",
      question: "同一染色体上にある 3 遺伝子座 A, B, C について、ヘテロ接合体 AaBbCc に検定交雑（× aabbcc）を行い 2000 個体を得たところ、表現型は次の通りであった：AbC 780、aBc 780、ABC 120、abc 120、Abc 90、aBC 90、ABc 10、abC 10。(1) 親の染色体上の連鎖の組合せ（親型配偶子）と、3 遺伝子座の並び順（中央の遺伝子を明示）を答えよ。(2) 隣接する 2 区間それぞれの地図距離 [cM] と、両端の遺伝子間の見かけの組換え価 [%] を求めよ。(3) この AaBbCc 個体を自家受精させたとき、遺伝子座 A と C に注目した表現型 [ac]（遺伝子型 aacc）および [AC] の出現割合 [%] をそれぞれ求めよ。",
      givenMath: tex`r_{XY} = \frac{N_{XY\text{一重}} + N_{\text{二重}}}{N_{\text{全}}}\times 100\%, \qquad P([\mathrm{AC}]) = 1 - P(\mathrm{aa}) - P(\mathrm{cc}) + P(\mathrm{aacc})`,
      steps: [
        {
          text: "(1) 最多ペア AbC / aBc（計 1560）が親型、最少ペア ABc / abC（計 20、二重組換え率 1.0%）が二重組換え型である。親型 AbC と二重組換え型 abC を比べると A だけが単独で入れ替わっているため、中央の遺伝子座は A（並び順：B — A — C）と確定する。",
          math: tex`\text{親型：}\mathrm{b\text{-}A\text{-}C}\;/\;\mathrm{B\text{-}a\text{-}c}, \qquad \text{二重組換え型：}\mathrm{b\text{-}a\text{-}C}\;/\;\mathrm{B\text{-}A\text{-}c} \implies \text{配列：B — A — C}`
        },
        {
          text: "(2) B–A 間の一重組換えは ABC / abc（計 240）、A–C 間の一重組換えは Abc / aBC（計 180）。それぞれに二重組換え 20 を加えて地図距離を求め、B–C 間の見かけの組換え価を検算する。",
          math: tex`\begin{aligned}
r_{BA} &= \frac{240 + 20}{2000}\times 100\% = 13.0\%\;(13.0\;\mathrm{cM}), \qquad r_{AC} = \frac{180 + 20}{2000}\times 100\% = 10.0\%\;(10.0\;\mathrm{cM}) \\
r_{BC}^{\text{見かけ}} &= \frac{240 + 180}{2000}\times 100\% = 21.0\% \quad (= 13.0 + 10.0 - 2\times 1.0)
\end{aligned}`
        },
        {
          text: "(3) A と C は AC / ac の相引連鎖で r_AC = 10.0% なので配偶子比は AC : Ac : aC : ac = 9 : 1 : 1 : 9（割合 0.45 : 0.05 : 0.05 : 0.45）。自家受精での [ac] と [AC] の割合を算出する。",
          math: tex`\begin{aligned}
P(\mathrm{aacc}) &= 0.45^2 = 0.2025 = 20.25\% \\
P([\mathrm{AC}]) &= 1 - P(\mathrm{aa}) - P(\mathrm{cc}) + P(\mathrm{aacc}) = 1 - 0.25 - 0.25 + 0.2025 = 0.7025 = 70.25\%
\end{aligned}`
        }
      ],
      answer: "(1) 親型：AbC と aBc、並び順：B — A — C（中央が A）、(2) B–A 間 13.0 cM・A–C 間 10.0 cM、B–C 間見かけの組換え価 21.0%、(3) [ac]：20.25%、[AC]：70.25%",
      related: [
        "bio-three-point-cross",
        "bio-meiosis-recombination",
        "bio-mid-mendel-segregation"
      ]
    },
    {
      id: "exam-biology-08",
      subject: "biology",
      course: "biology-course",
      unit: "個体群・進化と系統",
      difficulty: "advanced",
      title: "標識再捕法の誤差補正と草原生態系の物質生産・エネルギー効率",
      question: "面積 1.0 ha（1.0 × 10⁴ m²）の草原生態系で、植食性昆虫 X の個体数調査と年間のエネルギー収支調査を行った。(1) 1 回目に昆虫 X を 240 匹捕獲して標識を付けて放し、十分混ざった 2 日後に 300 匹を捕獲したところ 36 匹に標識があった。①推定総個体数 N と個体群密度 [匹/m²] を求めよ。②もし放流後に標識個体の 20% で標識が脱落していたことが判明した場合、実際の総個体数は ① の推定値より多いか少ないか答え、補正後の正しい推定値を求めよ。(2) この草原の 1 年間のエネルギー量 [kJ/(m²·年)] は、生産者の総生産量 4.5 × 10⁴、生産者の呼吸量 2.0 × 10⁴、枯死量 2.0 × 10⁴、被食量 5.0 × 10³ であり、一次消費者の不消化排出量は 2.0 × 10³、呼吸量は 2.2 × 10³ であった。①生産者の純生産量と成長量を求めよ。②一次消費者の同化量と生産量、および生産者の純生産量に対する一次消費者同化量の割合 [%] と一次消費者生産量の割合 [%] をそれぞれ求めよ。",
      givenMath: tex`N = \frac{M \cdot C}{R}, \qquad P_n = P_g - R, \qquad \Delta B = P_n - L - G`,
      steps: [
        {
          text: "(1) 標識再捕法の式で推定総個体数 N と密度を求め、標識 20% 脱落時は有効な標識個体数が M' = 240 × 0.80 = 192 匹になることを用いて補正する。",
          math: tex`\begin{aligned}
N &= \frac{240 \times 300}{36} = 2000\;\text{匹}, \qquad \text{密度} = \frac{2000}{1.0\times 10^4} = 0.20\;\text{匹/m}^2 \\
N_{\text{補正}} &= \frac{(240 \times 0.80) \times 300}{36} = \frac{192 \times 300}{36} = 1600\;\text{匹}\;(\text{未補正値より少ない})
\end{aligned}`
        },
        {
          text: "(2) ① 生産者の純生産量 P_n と成長量 ΔB を求める（ΔB = 0 より現存量が一定の定常状態にある）。",
          math: tex`P_n = 4.5\times 10^4 - 2.0\times 10^4 = 2.5\times 10^4\;\mathrm{kJ/(m^2\cdot\text{年})}, \qquad \Delta B = 2.5\times 10^4 - (2.0\times 10^4 + 5.0\times 10^3) = 0`
        },
        {
          text: "② 一次消費者の摂食量は被食量 5.0 × 10³ に等しいことから同化量・生産量を求め、生産者純生産量 2.5 × 10⁴ に対する比率を算出する。",
          math: tex`\begin{aligned}
\text{同化量} &= 5.0\times 10^3 - 2.0\times 10^3 = 3.0\times 10^3, \qquad \text{生産量} = 3.0\times 10^3 - 2.2\times 10^3 = 8.0\times 10^2\;\mathrm{kJ/(m^2\cdot\text{年})} \\
\text{同化量割合} &= \frac{3.0\times 10^3}{2.5\times 10^4}\times 100\% = 12\%, \qquad \text{生産量割合} = \frac{8.0\times 10^2}{2.5\times 10^4}\times 100\% = 3.2\%
\end{aligned}`
        }
      ],
      answer: "(1) ① 2000 匹・0.20 匹/m²、② ①より少なく 1600 匹、(2) ① 純生産量 2.5×10⁴ kJ/(m²·年)・成長量 0、② 同化量 3.0×10³・生産量 8.0×10² kJ/(m²·年)、割合はそれぞれ 12%・3.2%",
      related: [
        "bio-population-growth-mark",
        "bio-ecosystem-productivity",
        "bio-mid-food-chain"
      ]
    },
    {
      id: "exam-biology-09",
      subject: "biology",
      course: "biology-course",
      unit: "個体群・進化と系統",
      difficulty: "advanced",
      title: "ハーディー・ワインベルグ平衡からの自然選択と分子時計による分岐年代推定",
      question: "十分大きい任意交配集団で、常染色体上の対立遺伝子 A（顕性）・a（潜性）がハーディー・ワインベルグ平衡にあり、第 0 世代では潜性表現型（aa）の個体が全体の 25% を占めていた。(1) 第 0 世代の遺伝子頻度 p₀, q₀ と、顕性表現型 [A] の個体から無作為に 1 個体を選んだときヘテロ接合体 Aa である確率を求めよ。(2) 環境変化により第 0 世代以降、毎世代 aa の個体はすべて繁殖前に死亡して子を残せなくなり、生存個体どうしで任意交配が行われるようになった。第 1 世代および第 2 世代（淘汰前の誕生時）の対立遺伝子 a の遺伝子頻度 q₁, q₂ と、第 2 世代で生まれる aa 個体の割合 [%] を求めよ。(3) この種と近縁種 Y で、中立進化するタンパク質（全長 200 アミノ酸）を比較したところ 12 個のアミノ酸に相違があった。1 系統あたり 100 万年あたりのアミノ酸置換率が k = 1.5 × 10⁻³ のとき（多重置換は無視）、両種の分岐年代は何万年前と推定されるか。",
      givenMath: tex`p^2 + 2pq + q^2 = 1, \qquad q_{n+1} = \frac{q_n}{1 + q_n}\;(\text{aa 完全淘汰}), \qquad d = 2kt`,
      steps: [
        {
          text: "(1) q₀² = 0.25 より q₀ = 0.50, p₀ = 0.50 を得て、顕性表現型 [A]（AA と Aa）の和を分母に保因者確率を計算する。",
          math: tex`f(\mathrm{AA}) = 0.25,\quad f(\mathrm{Aa}) = 0.50,\quad f(\mathrm{aa}) = 0.25 \implies P(\mathrm{Aa}\mid [A]) = \frac{0.50}{0.25 + 0.50} = \frac{2}{3}`
        },
        {
          text: "(2) 第 0 世代で aa が除かれると生存者の比は AA : Aa = 0.25 : 0.50 = 1 : 2 となり、次世代（第 1 世代）の a 頻度 q₁ が求まる。第 1 世代（AA:Aa:aa = 4/9 : 4/9 : 1/9）で再び aa を除くと生存者は AA : Aa = 1 : 1 となり、第 2 世代の q₂ と aa 割合が求まる。",
          math: tex`\begin{aligned}
q_1 &= \frac{0\times 1 + \frac{1}{2}\times 2}{1 + 2} = \frac{1}{3} \implies \text{第 1 世代生存：}\mathrm{AA}:\mathrm{Aa} = \frac{4}{9}:\frac{4}{9} = 1:1 \\
q_2 &= \frac{0\times 1 + \frac{1}{2}\times 1}{1 + 1} = \frac{1}{4}\;(0.25), \qquad f_2(\mathrm{aa}) = q_2^2 = \frac{1}{16} = 6.25\%
\end{aligned}`
        },
        {
          text: "(3) 2 種間のアミノ酸相違率 d = 12/200 = 0.060 を求め、共通祖先から両系統へ独立に変化が蓄積するため d = 2kt を用いて分岐年代 t を算出する。",
          math: tex`d = \frac{12}{200} = 0.060 \implies t = \frac{d}{2k} = \frac{0.060}{2 \times 1.5\times 10^{-3}} = 20\;\text{百万年} = 2000\;\text{万年前}`
        }
      ],
      answer: "(1) p₀ = 0.50・q₀ = 0.50、確率 2/3、(2) q₁ = 1/3、q₂ = 1/4（0.25）、第 2 世代の aa は 6.25%（1/16）、(3) 2000 万年前",
      related: [
        "bio-hardy-weinberg",
        "bio-molecular-clock-phylogeny",
        "bio-mid-mendel-segregation"
      ]
    }
  );
}

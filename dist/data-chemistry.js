"use strict";
{
  const tex = String.raw;
  (globalThis.FormulaData ??= []).push(
    {
      id: "chemistry-chromatography-rf",
      subject: "chemistry",
      level: "high",
      course: "chemistry-basic",
      unit: "物質の構成・周期律",
      title: "クロマトグラフィーの Rf 値",
      formula: tex`R_f = \frac{a}{b} = \frac{\text{成分の移動距離}}{\text{展開液（溶媒先端）の移動距離}}`,
      summary: "ペーパークロマトグラフィーや薄層クロマトグラフィーで、原点から溶媒先端までの移動距離に対する各成分の移動距離の比。同じろ紙・同じ展開液・同じ温度のもとでは物質固有の値となり、混合物の分離と同定に用いる。",
      conditions: "a は原点（スポット位置）から成分スポット中心までの距離、b は原点から展開液の先端（溶媒前線）までの距離（0 ≦ a ≦ b, b > 0）。したがって 0 ≦ Rf ≦ 1。",
      steps: [
        {
          text: "ろ紙の原点（鉛筆で引いた基準線）に試料をスポットし、原点が展開液に浸らないように立てて上昇させる。"
        },
        {
          text: "展開液が十分に上がったら引き上げて溶媒前線に印をつけ、原点から溶媒前線までの距離 b と、原点から各スポット中心までの距離 a を同じ単位で測る。"
        },
        {
          text: "比 a / b を計算して Rf 値を求め、既知の純物質の Rf 値と比較して成分を同定する。",
          math: tex`R_f = \frac{a}{b}`
        }
      ],
      example: {
        question: "ペーパークロマトグラフィーでインクを展開したところ、原点から展開液の先端までの距離が 8.0 cm、分離した赤色スポット中心までの距離が 5.2 cm、青色スポット中心までの距離が 2.0 cm であった。それぞれの Rf 値を求めよ。",
        math: tex`R_{f,\text{赤}} = \frac{5.2}{8.0} = 0.65, \qquad R_{f,\text{青}} = \frac{2.0}{8.0} = 0.25`,
        answer: "赤色スポットの Rf 値は 0.65、青色スポットの Rf 値は 0.25。"
      },
      keywords: "クロマトグラフィー Rf値 ペーパークロマトグラフィー 薄層クロマトグラフィー 分離 精製 展開液 移動距離 吸着"
    },
    {
      id: "chemistry-nucleus-and-electrons",
      subject: "chemistry",
      level: "high",
      course: "chemistry-basic",
      unit: "物質の構成・周期律",
      title: "原子番号・質量数・粒子数とイオンの電子数",
      formula: tex`A = Z + N, \qquad n_{\mathrm{e^-}} = Z - q`,
      summary: "原子核中の陽子数が原子番号 Z を決め、陽子数と中性子数の和が質量数 A になる。中性原子では電子数は陽子数 Z に等しく、電荷 q のイオンでは Z − q 個の電子をもつ。",
      conditions: "Z は原子番号（陽子数）、N は中性子数、A は質量数（記号では左上に A、左下に Z を記す）。q はイオンの電荷（m 価の陽イオンは q = +m、n 価の陰イオンは q = −n、中性原子は q = 0）。",
      steps: [
        {
          text: "元素記号の左下の原子番号 Z が陽子数、左上の質量数 A が陽子数と中性子数の和を表す。",
          math: tex`{}^{A}_{Z}\mathrm{X} \implies \text{陽子数} = Z, \quad \text{中性子数} = N = A - Z`
        },
        {
          text: "同位体（アイソトープ）は原子番号 Z（陽子数）が同じで中性子数 N（質量数 A）が異なる原子どうしである。"
        },
        {
          text: "イオンでは原子核は変化せず電子だけが出入りするため、陽イオン（+m）は電子を m 個失い、陰イオン（−n）は電子を n 個受け取る。",
          math: tex`n_{\mathrm{e^-}} = Z - q`
        }
      ],
      example: {
        question: "硫化物イオン ³²₁₆S²⁻ に含まれる陽子・中性子・電子の数をそれぞれ求めよ。",
        math: tex`\text{陽子数} = Z = 16, \qquad N = 32 - 16 = 16, \qquad n_{\mathrm{e^-}} = 16 - (-2) = 18`,
        answer: "陽子 16 個、中性子 16 個、電子 18 個。"
      },
      keywords: "原子番号 質量数 陽子 中性子 電子 同位体 アイソトープ イオン 電荷 粒子数"
    },
    {
      id: "chemistry-shell-capacity",
      subject: "chemistry",
      level: "high",
      course: "chemistry-basic",
      unit: "物質の構成・周期律",
      title: "電子殻の最大収容電子数",
      formula: tex`N_{\max}(n) = 2n^2 \qquad (n = 1, 2, 3, 4, \dots \leftrightarrow \mathrm{K, L, M, N}, \dots)`,
      summary: "原子核のまわりの電子は内側から K, L, M, N… の各電子殻に収容され、内側から n 番目の電子殻に入れられる電子の最大数は 2n² 個である。",
      conditions: "n は内側から数えた電子殻の番号（K 殻 n = 1、L 殻 n = 2、M 殻 n = 3、N 殻 n = 4）。原子番号 1〜20 では、M 殻に 8 個入ったあと（Ar）は N 殻に 2 個（K, Ca）が入る点に注意する。",
      steps: [
        {
          text: "K 殻（n = 1）から順に最大収容数を計算すると、K 殻 2 個、L 殻 8 個、M 殻 18 個、N 殻 32 個となる。",
          math: tex`\mathrm{K}: 2 \cdot 1^2 = 2, \quad \mathrm{L}: 2 \cdot 2^2 = 8, \quad \mathrm{M}: 2 \cdot 3^2 = 18, \quad \mathrm{N}: 2 \cdot 4^2 = 32`
        },
        {
          text: "原子番号 Z 個の電子を内側の殻から順に配置し、最外殻の電子数を調べる。"
        },
        {
          text: "K 殻が 2 個、あるいは最外殻が 8 個になると安定な閉殻・オクテット配置（貴ガス型電子配置）になる。"
        }
      ],
      example: {
        question: "原子番号 17 の塩素（Cl）と原子番号 20 のカルシウム（Ca）の電子配置（K, L, M, N 殻の電子数）を求めよ。",
        math: tex`\mathrm{Cl}\ (Z = 17): (\mathrm{K}, \mathrm{L}, \mathrm{M}) = (2, 8, 7), \qquad \mathrm{Ca}\ (Z = 20): (\mathrm{K}, \mathrm{L}, \mathrm{M}, \mathrm{N}) = (2, 8, 8, 2)`,
        answer: "Cl は K 殻 2・L 殻 8・M 殻 7、Ca は K 殻 2・L 殻 8・M 殻 8・N 殻 2。"
      },
      keywords: "電子殻 電子配置 最大収容数 2n2 K殻 L殻 M殻 N殻 閉殻 最外殻電子 貴ガス"
    },
    {
      id: "chemistry-isoelectronic-radius",
      subject: "chemistry",
      level: "high",
      course: "chemistry-basic",
      unit: "物質の構成・周期律",
      title: "等電子イオンのイオン半径の大小関係",
      formula: tex`n_{\mathrm{e^-}}\text{ が同じとき：}\quad Z_1 < Z_2 \implies r_1 > r_2`,
      summary: "電子配置（電子数）が同じイオンどうしでは、原子番号（核電荷 Z）が大きいほど電子殻を原子核へ強く引き寄せるため、イオン半径は小さくなる。",
      conditions: "比較するイオンがすべて同じ貴ガス型電子配置（例：Ne 型 10 電子、Ar 型 18 電子）をもつときに成り立つ。電子殻の数が増えると（周期が下がると）半径は大きくなる。",
      steps: [
        {
          text: "比較したいイオンそれぞれの電子数 n_{e^-} = Z − q を求め、同じ電子配置（等電子系列）であることを確認する。"
        },
        {
          text: "同じ電子殻を共有しているため、原子核の正電荷（原子番号 Z）が大きいほど静電気的引力が強くなり、電子雲が縮む。"
        },
        {
          text: "したがって、原子番号 Z が小さい順に並べるとイオン半径が大きい順になる。",
          math: tex`\text{Ne 型（10 電子）}:\ Z(\mathrm{O^{2-}}) = 8 < Z(\mathrm{F^-}) = 9 < Z(\mathrm{Na^+}) = 11 < Z(\mathrm{Mg^{2+}}) = 12 < Z(\mathrm{Al^{3+}}) = 13`
        }
      ],
      example: {
        question: "O²⁻, F⁻, Na⁺, Mg²⁺, Al³⁺ はすべてネオン（Ne）と同じ電子配置をもつ。これら 5 種類のイオンをイオン半径の大きい順に並べよ。",
        math: tex`r(\mathrm{O^{2-}}) > r(\mathrm{F^-}) > r(\mathrm{Na^+}) > r(\mathrm{Mg^{2+}}) > r(\mathrm{Al^{3+}})`,
        answer: "O²⁻ > F⁻ > Na⁺ > Mg²⁺ > Al³⁺"
      },
      keywords: "イオン半径 等電子イオン 核電荷 原子番号 貴ガス型電子配置 Ne型 Ar型 静電気的引力"
    },
    {
      id: "chemistry-period-and-group",
      subject: "chemistry",
      level: "high",
      course: "chemistry-basic",
      unit: "物質の構成・周期律",
      title: "電子配置と周期表の周期・族・価電子",
      formula: tex`\text{周期} = (\text{使用している電子殻の数}), \qquad \text{典型元素の族番号} = \begin{cases} v & (v = 1, 2) \\ v + 10 & (3 \le v \le 8,\ \mathrm{He}\text{を除く}) \end{cases}`,
      summary: "周期表の横の行（周期）は電子が入っている電子殻の数に一致し、縦の列（族）は典型元素では最外殻電子数 v と対応する。反応性に関わる価電子は 1〜17 族で最外殻電子数に等しく、18 族（貴ガス）では 0 とする。",
      conditions: "典型元素（1, 2, 12〜18 族）で成り立つ対応関係（ただし He は最外殻電子数 2 だが K 殻閉殻のため 18 族）。価電子数は 1〜2 族で族番号、13〜17 族で（族番号 − 10）、18 族で 0。",
      steps: [
        {
          text: "原子番号 Z から電子配置を書き、電子が入っている最も外側の殻が何番目かで周期を決める（K: 第 1 周期、L: 第 2 周期、M: 第 3 周期、N: 第 4 周期）。"
        },
        {
          text: "最外殻電子数 v を確認し、典型元素では v = 1, 2 ならそのまま 1, 2 族、v = 3〜8 なら v + 10 族（13〜18 族）と対応させる（He は例外的に 18 族）。"
        },
        {
          text: "化学反応でやり取りされる価電子数は、18 族（安定な閉殻・オクテット）では 0、それ以外の典型元素では最外殻電子数 v に等しい。",
          math: tex`\text{価電子数} = \begin{cases} v & (1, 2, 13\text{〜}17\text{族}) \\ 0 & (18\text{族}) \end{cases}`
        }
      ],
      example: {
        question: "電子配置が K 殻 2・L 殻 8・M 殻 6 である元素の原子番号、周期、族、最外殻電子数、価電子数、元素記号を求めよ。",
        math: tex`Z = 2 + 8 + 6 = 16\ (\mathrm{S}), \quad \text{周期} = 3, \quad \text{族} = 6 + 10 = 16\text{族}, \quad \text{価電子数} = 6`,
        answer: "原子番号 16（元素記号 S：硫黄）、第 3 周期・16 族、最外殻電子数 6、価電子数 6。"
      },
      keywords: "周期表 周期律 周期 族 最外殻電子 価電子 典型元素 遷移元素 貴ガス アルカリ金属 ハロゲン"
    },
    {
      id: "chemistry-lewis-sharing-pairs",
      subject: "chemistry",
      level: "high",
      course: "chemistry-basic",
      unit: "化学結合と結晶",
      title: "共有結合の電子対とオクテット則（電子式・構造式）",
      formula: tex`N_{\text{結合}} = \frac{N_{\text{必要}} - N_{\text{価電子}}}{2}, \qquad N_{\text{非共有}} = \frac{N_{\text{価電子}}}{2} - N_{\text{結合}}`,
      summary: "非金属原子どうしが価電子を出し合って共有電子対をつくることで、各原子が貴ガスと同じ安定な電子配置（H は 2 電子、第 2 周期元素などは 8 電子：オクテット）を満たす。共有電子対 1 組が価標 1 本に対応する。",
      conditions: "N_価電子 は分子（または多原子イオン）の全価電子数の合計（陰イオンなら電荷分を加え、陽イオンなら引く）。N_必要 は各原子が閉殻・オクテットを満たすのに必要な電子数の合計（H は 2、C, N, O, F などは 8）。N_結合 は共有電子対数、N_非共有 は非共有電子対数。",
      steps: [
        {
          text: "分子内の全原子の価電子数を足し合わせて N_価電子 を求める（例：H = 1, C = 4, N = 5, O = 6, Cl = 7）。"
        },
        {
          text: "全原子が独立に貴ガス配置をとるのに必要な電子数の合計 N_必要 を求める（H は 2 個、C, N, O, F などは 8 個）。"
        },
        {
          text: "不足している電子を 2 原子で共有するため、差の半分が共有電子対数（結合の本数）になり、残りの電子対が非共有電子対になる。",
          math: tex`N_{\text{結合}} = \frac{N_{\text{必要}} - N_{\text{価電子}}}{2}, \qquad \text{原子価（結合の手の数）} = \text{不対電子数}`
        }
      ],
      example: {
        question: "二酸化炭素（CO₂）について、共有電子対の数と非共有電子対の数を求め、構造式を答えよ。",
        math: tex`\begin{aligned}
N_{\text{価電子}} &= 4 + 6 \times 2 = 16, \qquad N_{\text{必要}} = 8 + 8 \times 2 = 24 \\
N_{\text{結合}} &= \frac{24 - 16}{2} = 4, \qquad N_{\text{非共有}} = \frac{16}{2} - 4 = 4 \implies \mathrm{O{=}C{=}O}
\end{aligned}`,
        answer: "共有電子対は 4 組、非共有電子対は 4 組（各 O 原子に 2 組ずつ）。構造式は O=C=O。"
      },
      keywords: "共有結合 電子式 構造式 共有電子対 非共有電子対 オクテット則 価標 二重結合 三重結合 配位結合"
    },
    {
      id: "chemistry-molecular-dipole",
      subject: "chemistry",
      level: "high",
      course: "chemistry-basic",
      unit: "化学結合と結晶",
      title: "電気陰性度の差と分子の極性（双極子の合成）",
      formula: tex`\Delta \chi = |\chi_{\mathrm{A}} - \chi_{\mathrm{B}}|, \qquad \vec{\mu}_{\text{分子}} = \sum_i \vec{\mu}_i`,
      summary: "共有結合する 2 原子の電気陰性度に差があると結合に極性（δ+ と δ−）が生じる。分子全体の極性は、各結合の極性（双極子モーメントのベクトル）を立体構造に従って合成して判定する。",
      conditions: "χ_A, χ_B は原子 A, B の電気陰性度（F が最大 4.0、O 3.4、Cl 3.2、N 3.0、C 2.6、H 2.2）。結合に極性があっても、立体構造が対称でベクトル和が 0 になれば分子全体は無極性分子になる。",
      steps: [
        {
          text: "結合する 2 原子の電気陰性度の差 Δχ を調べ、大きい側が負（δ−）、小さい側が正（δ+）に帯電することを確認する。"
        },
        {
          text: "電子対の反発から分子の立体構造を決める（直線形：CO₂、折れ線形：H₂O、三角錐形：NH₃、正四面体形：CH₄）。"
        },
        {
          text: "各結合の極性を矢印（ベクトル）で表して合成し、打ち消し合って 0 になれば無極性分子、0 でなければ極性分子と判定する。",
          math: tex`\mathrm{CO_2}\text{（直線形）}: \vec{\mu}_1 + \vec{\mu}_2 = \vec{0}\text{（無極性）}, \qquad \mathrm{H_2O}\text{（折れ線形）}: \vec{\mu}_1 + \vec{\mu}_2 \neq \vec{0}\text{（極性）}`
        }
      ],
      example: {
        question: "CO₂ と H₂O はどちらも極性のある共有結合（C−O 結合、O−H 結合）をもつが、CO₂ は無極性分子、H₂O は極性分子である理由を立体構造と双極子の合成から説明せよ。",
        math: tex`\begin{aligned}
\mathrm{CO_2}:\ & \theta = 180^\circ \implies |\vec{\mu}_{\text{分子}}| = |\vec{\mu}_1 - \vec{\mu}_2| = 0\text{（無極性分子）} \\
\mathrm{H_2O}:\ & \theta \approx 104.5^\circ \implies |\vec{\mu}_{\text{分子}}| = 2\mu \cos\frac{\theta}{2} > 0\text{（極性分子）}
\end{aligned}`,
        answer: "CO₂ は直線形（180°）で 2 つの結合の極性が正反対を向いて打ち消し合うため無極性分子だが、H₂O は O 原子上の非共有電子対により折れ線形（約 104.5°）となり極性が打ち消されないため極性分子になる。"
      },
      keywords: "電気陰性度 極性 極性分子 無極性分子 双極子モーメント 分子の形 直線形 折れ線形 正四面体形 三角錐形"
    },
    {
      id: "chemistry-formal-charge",
      subject: "chemistry",
      level: "high",
      course: "chemistry-basic",
      unit: "化学結合と結晶",
      title: "形式電荷の計算（配位結合・多原子イオンの電荷分布）",
      formula: tex`q_{\mathrm{FC}} = V - N_{\text{非}} - \frac{N_{\text{共}}}{2} = V - N_{\text{非}} - B`,
      summary: "共有電子対を結合する 2 原子で均等に分け合ったと仮定したとき、各原子がもつ見かけの電荷。配位結合を含むオキソニウムイオン（H₃O⁺）やアンモニウムイオン（NH₄⁺）の電荷の所在や、安定な電子式の確認に役立つ。",
      conditions: "V は中性原子の価電子数、N_非 はその原子に属する非共有電子の個数（電子対数の 2 倍）、N_共 はその原子が関わる共有電子の個数、B = N_共 / 2 は結合の本数（共有電子対数）。全原子の形式電荷の総和は、分子なら 0、イオンならそのイオンの電荷に必ず等しい。",
      steps: [
        {
          text: "対象となる原子の中性時の価電子数 V を確認する（C = 4, N = 5, O = 6, H = 1）。"
        },
        {
          text: "電子式から、その原子上の非共有電子の個数 N_非 と、その原子から伸びている結合の本数 B を数える。"
        },
        {
          text: "q_FC = V − N_非 − B を計算し、分子・イオン全体の形式電荷の和が実際の総電荷と一致することを検算する。",
          math: tex`\sum_i q_{\mathrm{FC}, i} = q_{\text{全体}}`
        }
      ],
      example: {
        question: "アンモニウムイオン（NH₄⁺）の窒素原子 N と水素原子 H の形式電荷をそれぞれ求め、全体の電荷が +1 になることを確かめよ。",
        math: tex`\begin{aligned}
q_{\mathrm{FC}}(\mathrm{N}) &= 5 - 0 - 4 = +1, \qquad q_{\mathrm{FC}}(\mathrm{H}) = 1 - 0 - 1 = 0 \\
\sum q_{\mathrm{FC}} &= (+1) + 4 \times 0 = +1
\end{aligned}`,
        answer: "N 原子の形式電荷は +1、H 原子の形式電荷は 0。合計 (+1) + 0 × 4 = +1 となりイオン全体の電荷と一致する。"
      },
      keywords: "形式電荷 配位結合 アンモニウムイオン オキソニウムイオン 多原子イオン 電子式 価電子 非共有電子対"
    },
    {
      id: "chemistry-average-atomic-mass",
      subject: "chemistry",
      level: "high",
      course: "chemistry-basic",
      unit: "物質量と溶液・量的関係",
      title: "同位体の存在比と原子量（平均相対質量）",
      formula: tex`A_r = \sum_i M_i \cdot \frac{p_i}{100} \qquad \left(\sum_i p_i = 100\right)`,
      summary: "自然界に複数の同位体が存在する元素の原子量は、各同位体の相対質量に天然存在比（％）を掛けた加重平均として定義される。",
      conditions: "M_i は i 番目の同位体の相対質量（¹²C = 12 を基準とした無次元数）、p_i はその天然存在比 [%]。原子量は相対値のため単位をつけない。",
      steps: [
        {
          text: "質量数 12 の炭素原子 ¹²C の質量をちょうど 12 と定めた基準に対する各同位体の相対質量 M_i と存在比 p_i [%] を整理する。"
        },
        {
          text: "存在比を割合（p_i / 100）に直し、各同位体の相対質量との積をすべて足し合わせる。",
          math: tex`A_r = M_1 \cdot \frac{p_1}{100} + M_2 \cdot \frac{p_2}{100} + \cdots`
        },
        {
          text: "逆に原子量 A_r から 2 種類の同位体の存在比を求めるときは、一方を x %、もう一方を (100 − x) % とおいて一次方程式を解く。"
        }
      ],
      example: {
        question: "塩素には相対質量 35.0 の ³⁵Cl（存在比 75.0%）と相対質量 37.0 の ³⁷Cl（存在比 25.0%）がある。塩素の原子量を求めよ。",
        math: tex`A_r(\mathrm{Cl}) = 35.0 \times \frac{75.0}{100} + 37.0 \times \frac{25.0}{100} = 26.25 + 9.25 = 35.5`,
        answer: "35.5"
      },
      keywords: "原子量 相対質量 同位体 天然存在比 加重平均 炭素12 分子量 式量 塩素"
    },
    {
      id: "chemistry-avogadro",
      subject: "chemistry",
      level: "high",
      course: "chemistry-basic",
      unit: "物質量と溶液・量的関係",
      title: "物質量（mol）と粒子数・アボガドロ定数",
      formula: tex`n = \frac{N}{N_{\mathrm{A}}}, \qquad N = n N_{\mathrm{A}} \qquad \left(N_{\mathrm{A}} = 6.02 \times 10^{23}\,\mathrm{/mol}\right)`,
      summary: "1 mol は指定した粒子を正確に 6.022 140 76 × 10²³ 個含む物質量。粒子数 N をアボガドロ定数 N_A で割ると物質量 n が求まる。",
      conditions: "n は物質量 [mol]、N は粒子の個数、N_A = 6.022 140 76 × 10²³ mol⁻¹ は正確な定義値。設問の指定に応じて 6.02 × 10²³ mol⁻¹ などの近似値を用いる。分子中に含まれる原子の個数には、1分子あたりの原子数を掛ける。",
      steps: [
        {
          text: "数えている対象が「分子そのもの」か「含まれる原子やイオン」かを明確に区別する。"
        },
        {
          text: "物質量 n [mol] にアボガドロ定数 N_A を掛けて粒子数 N を求め、逆に粒子数 N を N_A で割って物質量 n を求める。",
          math: tex`N = n \times 6.0 \times 10^{23}`
        },
        {
          text: "分子中の特定原子の個数を求めるときは、分子の物質量に 1 分子中の原子数を掛けてから N_A を掛ける。"
        }
      ],
      example: {
        question: "水（H₂O）0.25 mol に含まれる水分子の数と、その中に含まれる水素原子（H）の数を求めよ。（アボガドロ定数 N_A = 6.0 × 10²³ /mol とする）",
        math: tex`\begin{aligned}
N(\mathrm{H_2O}) &= 0.25 \times 6.0 \times 10^{23} = 1.5 \times 10^{23}\,\text{個} \\
N(\mathrm{H}) &= 2 \times N(\mathrm{H_2O}) = 3.0 \times 10^{23}\,\text{個}
\end{aligned}`,
        answer: "水分子は 1.5 × 10²³ 個、水素原子は 3.0 × 10²³ 個。"
      },
      keywords: "物質量 モル mol アボガドロ定数 粒子数 6.0×10^23 6.02×10^23 原子数 分子数"
    },
    {
      id: "chemistry-molar-mass",
      subject: "chemistry",
      level: "high",
      course: "chemistry-basic",
      unit: "物質量と溶液・量的関係",
      title: "モル質量と質量・物質量の換算",
      formula: tex`n = \frac{w}{M}, \qquad w = n M`,
      summary: "物質 1 mol あたりの質量をモル質量 M [g/mol] といい、数値は原子量・分子量・式量に一致する。質量 w [g] をモル質量 M で割ることで物質量 n [mol] に換算できる。",
      conditions: "n は物質量 [mol]、w（または m）は物質の質量 [g]、M はモル質量 [g/mol]（M > 0）。単位の次元 [g] / [g/mol] = [mol] を常に確認すると誤りを防げる。",
      steps: [
        {
          text: "化学式を構成する各元素の原子量に個数を掛けて足し、分子量または式量を計算して g/mol をつけ、モル質量 M とする。"
        },
        {
          text: "質量 w [g] から物質量 n [mol] へ直すときは M で割り、逆に物質量から質量へ直すときは M を掛ける。",
          math: tex`n = \frac{w\,\mathrm{[g]}}{M\,\mathrm{[g/mol]}}`
        },
        {
          text: "粒子数や気体の体積と結びつけるときも、まず物質量 n [mol] を経由して変換する。"
        }
      ],
      example: {
        question: "炭酸カルシウム（CaCO₃）25 g は何 mol か。また、硫酸（H₂SO₄）0.50 mol の質量は何 g か。（原子量：H = 1.0, C = 12, O = 16, S = 32, Ca = 40）",
        math: tex`\begin{aligned}
M(\mathrm{CaCO_3}) &= 40 + 12 + 16 \times 3 = 100\,\mathrm{g/mol}, \qquad n = \frac{25}{100} = 0.25\,\mathrm{mol} \\
M(\mathrm{H_2SO_4}) &= 1.0 \times 2 + 32 + 16 \times 4 = 98\,\mathrm{g/mol}, \qquad w = 0.50 \times 98 = 49\,\mathrm{g}
\end{aligned}`,
        answer: "炭酸カルシウム 25 g は 0.25 mol、硫酸 0.50 mol は 49 g。"
      },
      keywords: "モル質量 物質量 質量 分子量 式量 原子量 g/mol 換算"
    },
    {
      id: "chemistry-gas-molar-volume",
      subject: "chemistry",
      level: "high",
      course: "chemistry-basic",
      unit: "物質量と溶液・量的関係",
      title: "標準状態における気体のモル体積",
      formula: tex`n = \frac{V}{V_{\mathrm{m}}}, \qquad V = 22.4\,n \quad \left(0^\circ\mathrm{C},\ 1.013 \times 10^5\,\mathrm{Pa}\text{ で } V_{\mathrm{m}} = 22.4\,\mathrm{L/mol}\right)`,
      summary: "同じ温度・圧力では、同じ体積の理想気体に同じ数の粒子が含まれる。0 ℃・1 atm（101.325 kPa）での理想気体のモル体積は約22.4 L/mol。IUPACの気体の標準条件（0 ℃・100 kPa）では約22.71 L/mol。",
      conditions: "V は体積 [L]、n は物質量 [mol]、M はモル質量 [g/mol]。この項目の22.4 L/molと密度 d ≈ M/22.4 [g/L] は0 ℃・1 atmを用いるときの理想気体モデルでの値。実在気体では近似になる。",
      steps: [
        {
          text: "気体を理想気体として扱い、温度・圧力が0 ℃・1 atm（101.325 kPa）であることを確認する。"
        },
        {
          text: "体積 V [L] を 22.4 L/mol で割って物質量 n [mol] に換算し、逆に n に 22.4 を掛けて体積を求める。",
          math: tex`n = \frac{V}{22.4}, \qquad V = 22.4\,n`
        },
        {
          text: "0 ℃・1 atmでの理想気体の密度 d [g/L] とモル質量 M [g/mol] の関係も、1 mol の質量と体積から直ちに導ける。",
          math: tex`d = \frac{M}{22.4}\,\mathrm{g/L} \iff M = 22.4\,d`
        }
      ],
      example: {
        question: "0 ℃・1 atmで理想気体として扱えるとき、 5.6 L の二酸化炭素（CO₂）の物質量と質量を求めよ。（原子量：C = 12, O = 16）",
        math: tex`n = \frac{5.6}{22.4} = 0.25\,\mathrm{mol}, \qquad w = 0.25 \times (12 + 16 \times 2) = 0.25 \times 44 = 11\,\mathrm{g}`,
        answer: "物質量は 0.25 mol、質量は 11 g。"
      },
      keywords: "標準状態 モル体積 22.4L アボガドロの法則 気体の体積 気体の密度 0℃ 1.013×10^5Pa"
    },
    {
      id: "chemistry-molarity",
      subject: "chemistry",
      level: "high",
      course: "chemistry-basic",
      unit: "物質量と溶液・量的関係",
      title: "モル濃度",
      formula: tex`c = \frac{n}{V}, \qquad n = cV`,
      summary: "溶液 1 L あたりに溶けている溶質の物質量 [mol] をモル濃度といい、単位は mol/L で表す。中和滴定や化学反応の量的計算では、体積を L に直して溶質の物質量 n = cV を求めるのが基本になる。",
      conditions: "c はモル濃度 [mol/L]、n は溶質の物質量 [mol]、V は溶液全体の体積 [L]（V > 0）。体積が mL で与えられたときは V [L] = v [mL] / 1000 として換算する。",
      steps: [
        {
          text: "溶質の質量 w [g] が与えられている場合は、モル質量 M [g/mol] で割って溶質の物質量 n = w / M を求める。"
        },
        {
          text: "溶液の体積を L（リットル）単位に統一する（1 L = 1000 mL）。"
        },
        {
          text: "溶質の物質量 n を溶液の体積 V [L] で割ってモル濃度 c を求める。溶液の調製時はメスフラスコで標線まで水を加えて溶液全体を V [L] にする。",
          math: tex`c = \frac{n}{V} = \frac{w / M}{V}`
        }
      ],
      example: {
        question: "水酸化ナトリウム（NaOH、式量 40）8.0 g を水に溶かして全体を 500 mL にした水溶液のモル濃度を求めよ。",
        math: tex`n = \frac{8.0}{40} = 0.20\,\mathrm{mol}, \qquad V = \frac{500}{1000} = 0.500\,\mathrm{L}, \qquad c = \frac{0.20}{0.500} = 0.40\,\mathrm{mol/L}`,
        answer: "0.40 mol/L"
      },
      keywords: "モル濃度 mol/L 溶質 溶液 メスフラスコ 溶液調製 濃度計算"
    },
    {
      id: "chemistry-dilution",
      subject: "chemistry",
      level: "high",
      course: "chemistry-basic",
      unit: "物質量と溶液・量的関係",
      title: "溶液の希釈と混合（溶質の物質量保存）",
      formula: tex`c_1 V_1 = c_2 V_2, \qquad c_{\text{混}} = \frac{c_1 V_1 + c_2 V_2}{V_1 + V_2}`,
      summary: "溶液に溶媒（水）を加えて薄めても、中に溶けている溶質の物質量 n = cV は変わらない。また、同じ溶質の溶液を混合したとき（体積変化を無視できる希薄溶液）は、溶質の物質量の和を合計体積で割って混合後の濃度を求める。",
      conditions: "c₁, c₂ は希釈前後のモル濃度 [mol/L]、V₁, V₂ は希釈前後の溶液の体積（両辺で同じ単位 L または mL にそろえればよい）。混合式は混合による体積変化が無視できるときに成り立つ。",
      steps: [
        {
          text: "希釈の前後で変化しない量である「溶質の物質量」に着目する。",
          math: tex`n_{\text{前}} = c_1 V_1 = c_2 V_2 = n_{\text{後}}`
        },
        {
          text: "両辺の体積単位をそろえて（mL どうし、または L どうし）未知の濃度または体積を解く。"
        },
        {
          text: "実験ではホールピペットで原液 V₁ を量り取り、メスフラスコで標線（最終体積 V₂）まで水を加えて調製する。"
        }
      ],
      example: {
        question: "2.0 mol/L の塩酸 25 mL に水を加えて全体を 200 mL に希釈した。希釈後の塩酸のモル濃度を求めよ。",
        math: tex`2.0 \times \frac{25}{1000} = c_2 \times \frac{200}{1000} \implies c_2 = 2.0 \times \frac{25}{200} = 0.25\,\mathrm{mol/L}`,
        answer: "0.25 mol/L"
      },
      keywords: "希釈 溶液の混合 モル濃度 薄める c1V1=c2V2 ホールピペット メスフラスコ"
    },
    {
      id: "chemistry-mass-percent-to-molarity",
      subject: "chemistry",
      level: "high",
      course: "chemistry-basic",
      unit: "物質量と溶液・量的関係",
      title: "質量パーセント濃度とモル濃度の換算",
      formula: tex`c = \frac{10\,d\,w}{M}`,
      summary: "密度 d [g/cm³]・質量パーセント濃度 w [%]・溶質のモル質量 M [g/mol] からモル濃度 c [mol/L] を求める換算式。暗記に頼らず「溶液 1 L（1000 cm³）を基準にする」と毎回確実に導ける。",
      conditions: "c はモル濃度 [mol/L]、d は溶液の密度 [g/cm³]、w は質量パーセント濃度 [%]（0 ≦ w ≦ 100）、M は溶質のモル質量 [g/mol]。",
      steps: [
        {
          text: "溶液 1 L（= 1000 cm³）の質量を密度 d [g/cm³] から求める。",
          math: tex`m_{\text{溶液}} = 1000\,d\,\mathrm{[g]}`
        },
        {
          text: "その溶液 1 L に含まれる溶質の質量を質量パーセント濃度 w [%] から求める。",
          math: tex`m_{\text{溶質}} = 1000\,d \times \frac{w}{100} = 10\,d\,w\,\mathrm{[g]}`
        },
        {
          text: "溶質の質量をモル質量 M [g/mol] で割ると、溶液 1 L 中の物質量、すなわちモル濃度 c [mol/L] が得られる。",
          math: tex`c = \frac{10\,d\,w}{M}\,\mathrm{[mol/L]}`
        }
      ],
      example: {
        question: "密度 1.84 g/cm³、質量パーセント濃度 98.0% の濃硫酸（H₂SO₄、モル質量 98.0 g/mol）のモル濃度を求めよ。",
        math: tex`c = \frac{10 \times 1.84 \times 98.0}{98.0} = 18.4\,\mathrm{mol/L}`,
        answer: "18.4 mol/L"
      },
      keywords: "質量パーセント濃度 モル濃度 換算 密度 濃硫酸 濃塩酸 10dw/M 1000d"
    },
    {
      id: "chemistry-stoichiometry",
      subject: "chemistry",
      level: "high",
      course: "chemistry-basic",
      unit: "物質量と溶液・量的関係",
      title: "化学反応式の係数比と量的関係",
      formula: tex`a\mathrm{A} + b\mathrm{B} \longrightarrow c\mathrm{C} + d\mathrm{D} \implies \frac{\Delta n_{\mathrm{A}}}{a} = \frac{\Delta n_{\mathrm{B}}}{b} = \frac{\Delta n_{\mathrm{C}}}{c} = \frac{\Delta n_{\mathrm{D}}}{d}`,
      summary: "化学反応式の係数の比は、反応または生成する物質の「物質量（mol）の比」に等しい。気体どうしでは同温・同圧での「体積比」にも等しいが、質量比とは一致しないため必ず一度 mol に変換して計算する。",
      conditions: "Δn は各物質の反応量または生成量 [mol]。a, b, c, d は正しく係数を合わせた化学反応式の係数。質量 [g] や標準状態の体積 [L] はまず物質量 [mol] に直してから比をとる。",
      steps: [
        {
          text: "化学反応式を書き、左右の原子数が一致するように係数を合わせる。"
        },
        {
          text: "与えられた質量 [g]・体積 [L]・濃度と体積（cV）から、既知の物質の物質量 [mol] を求める。"
        },
        {
          text: "係数比 ＝ 物質量比の関係から目的の物質の物質量を計算し、必要に応じて質量 [g] や標準状態の体積 [L] に戻す。",
          math: tex`\Delta n_{\mathrm{C}} = \frac{c}{a}\,\Delta n_{\mathrm{A}}`
        }
      ],
      example: {
        question: "プロパン（C₃H₈）11.0 g を完全燃焼させるとき、必要な酸素（O₂）の0 ℃・1 atmで理想気体とみなしたときの体積 [L] と、生成する二酸化炭素（CO₂）の質量 [g] を求めよ。（原子量：H = 1.0, C = 12.0, O = 16.0）",
        math: tex`\begin{aligned}
&\mathrm{C_3H_8} + 5\mathrm{O_2} \longrightarrow 3\mathrm{CO_2} + 4\mathrm{H_2O} \\
&n(\mathrm{C_3H_8}) = \frac{11.0}{44.0} = 0.250\,\mathrm{mol} \\
&V(\mathrm{O_2}) = 5 \times 0.250 \times 22.4 = 28.0\,\mathrm{L}, \qquad w(\mathrm{CO_2}) = 3 \times 0.250 \times 44.0 = 33.0\,\mathrm{g}
\end{aligned}`,
        answer: "酸素は 28.0 L、二酸化炭素は 33.0 g。"
      },
      keywords: "化学反応式 量的関係 係数比 物質量比 化学量論 ストイキオメトリー 完全燃焼 プロパン"
    },
    {
      id: "chemistry-limiting-reactant",
      subject: "chemistry",
      level: "high",
      course: "chemistry-basic",
      unit: "物質量と溶液・量的関係",
      title: "過不足のある反応と制限反応物",
      formula: tex`\xi = \min\!\left(\frac{n_{\mathrm{A},0}}{a},\ \frac{n_{\mathrm{B},0}}{b}\right), \qquad n_{\mathrm{A}} = n_{\mathrm{A},0} - a\xi, \quad n_{\mathrm{B}} = n_{\mathrm{B},0} - b\xi, \quad n_{\mathrm{C}} = c\xi`,
      summary: "2 種類以上の反応物を混ぜたとき、係数で割った値（n₀ / 係数）が小さい方の物質が先に尽きて反応が止まる。生成物の量はすべて、先に尽きる側（不足する反応物）の物質量を基準にして決まる。",
      conditions: "反応 aA + bB → cC において、初期物質量を n_{A,0}, n_{B,0} とする。ξ は反応の進行度 [mol] であり、n_{A,0}/a と n_{B,0}/b の小さい方に等しい。",
      steps: [
        {
          text: "すべての反応物の初期物質量 n_{A,0}, n_{B,0} [mol] を計算し、反応前・変化量・反応後の 3 行の表を整理する。"
        },
        {
          text: "各反応物の初期物質量を反応式の係数で割り、値が小さい方が完全に消費される物質（制限反応物）であると判定する。",
          math: tex`\xi = \min\!\left(\frac{n_{\mathrm{A},0}}{a},\ \frac{n_{\mathrm{B},0}}{b}\right)`
        },
        {
          text: "進行度 ξ に各係数を掛けて変化量（反応物は −、生成物は ＋）を計算し、反応後の残存量と生成量を求める。"
        }
      ],
      example: {
        question: "窒素（N₂）2.0 mol と水素（H₂）4.5 mol を混合してアンモニア（NH₃）を合成するとき、反応が最大限進んだと仮定して生成する NH₃ と余る気体の物質量を求めよ。",
        math: tex`\begin{aligned}
&\mathrm{N_2} + 3\mathrm{H_2} \longrightarrow 2\mathrm{NH_3} \\
&\xi = \min\!\left(\frac{2.0}{1},\ \frac{4.5}{3}\right) = \min(2.0,\ 1.5) = 1.5\,\mathrm{mol}\text{（}\mathrm{H_2}\text{ がすべて消費）} \\
&n(\mathrm{NH_3}) = 2 \times 1.5 = 3.0\,\mathrm{mol}, \qquad n_{\text{残}}(\mathrm{N_2}) = 2.0 - 1.5 = 0.5\,\mathrm{mol}
\end{aligned}`,
        answer: "NH₃ が 3.0 mol 生成し、N₂ が 0.5 mol 余る（H₂ は 0 mol）。"
      },
      keywords: "過不足のある反応 制限反応物 過剰 進行度 反応前 変化量 反応後 量的関係"
    },
    {
      id: "chemistry-empirical-formula",
      subject: "chemistry",
      level: "high",
      course: "chemistry-basic",
      unit: "物質量と溶液・量的関係",
      title: "組成式と分子式の決定",
      formula: tex`x : y : z = \frac{w_{\mathrm{C}}}{A_{\mathrm{C}}} : \frac{w_{\mathrm{H}}}{A_{\mathrm{H}}} : \frac{w_{\mathrm{O}}}{A_{\mathrm{O}}}, \qquad k = \frac{M}{M_{\text{組成式}}}`,
      summary: "化合物に含まれる各元素の質量（または質量％）をそれぞれの原子量で割ると原子数の比が求まり、最も簡単な整数比にしたものが組成式になる。さらに分子量を組成式量で割った整数倍 k を掛けると分子式が決まる。",
      conditions: "w_C, w_H, w_O は各元素の質量 [g] または質量百分率 [%]、A_C, A_H, A_O は各元素の原子量。M は化合物の分子量、M_組成式 は組成式量、k は正の整数。",
      steps: [
        {
          text: "各元素の質量（または質量％）をそれぞれの原子量で割り、物質量比（＝原子数比）を求める。",
          math: tex`n_{\mathrm{C}} : n_{\mathrm{H}} : n_{\mathrm{O}} = \frac{w_{\mathrm{C}}}{12} : \frac{w_{\mathrm{H}}}{1.0} : \frac{w_{\mathrm{O}}}{16}`
        },
        {
          text: "最小の数値で全体を割り、必要に応じて 2 倍・3 倍して最も簡単な整数比 x : y : z を求め、組成式 C_x H_y O_z を書く。"
        },
        {
          text: "分子量 M を組成式量 M_組成式 で割って整数 k を求め、組成式の各添字を k 倍して分子式を得る。",
          math: tex`\text{分子式} = (\mathrm{C}_x\mathrm{H}_y\mathrm{O}_z)_k = \mathrm{C}_{kx}\mathrm{H}_{ky}\mathrm{O}_{kz}`
        }
      ],
      example: {
        question: "質量百分率が C 40.0%、H 6.7%、O 53.3% で、分子量が 60 の化合物の組成式と分子式を求めよ。（原子量：H = 1.0, C = 12, O = 16）",
        math: tex`\begin{aligned}
\mathrm{C} : \mathrm{H} : \mathrm{O} &= \frac{40.0}{12} : \frac{6.7}{1.0} : \frac{53.3}{16} = 3.33 : 6.7 : 3.33 \approx 1 : 2 : 1 \implies \text{組成式 }\mathrm{CH_2O} \\
M_{\text{組成式}} &= 12 + 2.0 + 16 = 30, \qquad k = \frac{60}{30} = 2 \implies \text{分子式 }\mathrm{C_2H_4O_2}
\end{aligned}`,
        answer: "組成式は CH₂O、分子式は C₂H₄O₂。"
      },
      keywords: "組成式 分子式 組成式量 分子量 質量百分率 元素分析 原子数比"
    },
    {
      id: "chemistry-ph",
      subject: "chemistry",
      level: "high",
      course: "chemistry-basic",
      unit: "酸と塩基・中和",
      title: "水素イオン濃度と pH・水のイオン積",
      formula: tex`[\mathrm{H^+}] = 1.0 \times 10^{-\mathrm{pH}}\,\mathrm{mol/L}, \qquad \mathrm{pH} = -\log_{10}[\mathrm{H^+}], \qquad [\mathrm{H^+}][\mathrm{OH^-}] = 1.0 \times 10^{-14}\,\mathrm{(mol/L)^2}\ (25^\circ\mathrm{C})`,
      summary: "水溶液の酸性・塩基性の強さを表す指標が pH である。25 ℃ では pH < 7 で酸性、pH = 7 で中性、pH > 7 で塩基性となり、pH が 1 小さくなると [H⁺] は 10 倍になる。",
      conditions: "pH は水素イオンの活量 a(H⁺) で定義し、濃度を用いる式は希薄水溶液での近似。硫酸の第1段階はほぼ完全に電離するが、第2段階の電離は濃度に依存する。硫酸の完全電離を仮定する問題では 1 mol あたり H⁺ 2 mol と数える。一価の弱酸・弱塩基では水の自己電離を無視できるとき、それぞれ [H⁺] ≈ cα、[OH⁻] ≈ cα（c は初濃度、α は電離度）。",
      steps: [
        {
          text: "水の自己電離を無視できるとき、1価の弱酸では [H⁺] ≈ cα。1分子が a 個の H⁺ を完全に放出するという設問の仮定があれば [H⁺] ≈ ac と計算できる。段階的な電離を扱うときは各段階の平衡を考える。"
        },
        {
          text: "同様に、1価の弱塩基では [OH⁻] ≈ cα。1式量につき b 個の OH⁻ を完全に放出する塩基であれば [OH⁻] ≈ bc。25 ℃では水のイオン積を使って [H⁺] に換算できる。",
          math: tex`[\mathrm{H^+}] = \frac{1.0 \times 10^{-14}}{[\mathrm{OH^-}]}`
        },
        {
          text: "希薄水溶液では水素イオンの活量を [H⁺] / (1 mol/L) で近似し、その常用対数の符号を反転して pH を求める。",
          math: tex`\mathrm{pH} = -\log_{10}[\mathrm{H^+}]`
        }
      ],
      example: {
        question: "25 ℃で、(1) 0.0050 mol/L の希硫酸（2段階とも完全に電離すると仮定）、(2) 0.010 mol/L の水酸化ナトリウム水溶液（完全に電離）の pH を求めよ。水の自己電離を無視し、活量は濃度から近似する。",
        math: tex`\begin{aligned}
\text{(1)}\ & [\mathrm{H^+}] = 2 \times 0.0050 = 1.0 \times 10^{-2}\,\mathrm{mol/L} \implies \mathrm{pH} = 2 \\
\text{(2)}\ & [\mathrm{OH^-}] = 1.0 \times 10^{-2}\,\mathrm{mol/L} \implies [\mathrm{H^+}] = \frac{1.0 \times 10^{-14}}{1.0 \times 10^{-2}} = 1.0 \times 10^{-12}\,\mathrm{mol/L} \implies \mathrm{pH} = 12
\end{aligned}`,
        answer: "(1) pH = 2、(2) pH = 12。"
      },
      keywords: "pH 水素イオン濃度 水酸化物イオン濃度 水のイオン積 酸性 中性 塩基性 電離度 強酸 強塩基 弱酸"
    },
    {
      id: "chemistry-neutralization-equivalence",
      subject: "chemistry",
      level: "high",
      course: "chemistry-basic",
      unit: "酸と塩基・中和",
      title: "中和の量的関係（中和滴定の公式）",
      formula: tex`a c_{\mathrm{A}} V_{\mathrm{A}} = b c_{\mathrm{B}} V_{\mathrm{B}}`,
      summary: "酸と塩基が過不足なく中和する点（中和点）では、酸が放出できる H⁺ の物質量と塩基が放出できる OH⁻ の物質量が等しい。酸・塩基の強弱にかかわらず成立し、未知濃度の決定（中和滴定）に用いる。",
      conditions: "a, b は酸・塩基の価数、c_A, c_B は酸・塩基のモル濃度 [mol/L]、V_A, V_B はそれぞれの体積（両辺で L または mL に単位をそろえる）。弱酸や弱塩基でも中和が進行すれば完全に反応するため電離度 α は掛けない。",
      steps: [
        {
          text: "酸の価数 a（HCl: 1, H₂SO₄: 2, CH₃COOH: 1）と塩基の価数 b（NaOH: 1, Ca(OH)₂: 2, NH₃: 1）を確認する。"
        },
        {
          text: "酸が出す H⁺ の物質量と塩基が出す OH⁻ の物質量をそれぞれ表す。",
          math: tex`n(\mathrm{H^+}) = a c_{\mathrm{A}} \frac{V_{\mathrm{A}}}{1000}, \qquad n(\mathrm{OH^-}) = b c_{\mathrm{B}} \frac{V_{\mathrm{B}}}{1000}`
        },
        {
          text: "中和点では n(H⁺) = n(OH⁻) が成り立つので、両辺の 1000 を払った a c_A V_A = b c_B V_B から未知数を解く。複数の酸・塩基があるときは和をとる。"
        }
      ],
      example: {
        question: "濃度不明の酢酸水溶液 10.0 mL を、0.100 mol/L の水酸化ナトリウム水溶液で中和滴定したところ、中和点までに 12.5 mL を要した。この酢酸水溶液のモル濃度を求めよ。",
        math: tex`1 \times c_{\mathrm{A}} \times \frac{10.0}{1000} = 1 \times 0.100 \times \frac{12.5}{1000} \implies c_{\mathrm{A}} = \frac{1.25}{10.0} = 0.125\,\mathrm{mol/L}`,
        answer: "0.125 mol/L"
      },
      keywords: "中和滴定 中和の量的関係 中和点 当量点 価数 acV=bcV 酢酸 フェノールフタレイン メチルオレンジ ビュレット"
    },
    {
      id: "chemistry-oxidation-number",
      subject: "chemistry",
      level: "high",
      course: "chemistry-basic",
      unit: "酸化還元・電池（基礎）",
      title: "酸化数の決定規則と酸化・還元の判定",
      formula: tex`\sum_i \mathrm{ON}_i = q_{\text{全体}}, \qquad \Delta\mathrm{ON} > 0\text{（酸化）}, \quad \Delta\mathrm{ON} < 0\text{（還元）}`,
      summary: "化合物やイオン中の各原子がどれだけ電子を失い（または得て）いるかを数値化したものが酸化数である。全原子の酸化数の総和は中性分子で 0、イオンではその電荷に等しく、酸化数が増えれば酸化、減れば還元と判定する。",
      conditions: "基本規則：(1) 単体中の原子は 0、(2) 単原子イオンは電荷に等しい、(3) 化合物中の H は原則 +1（金属水素化物 NaH 等は −1）、O は原則 −2（過酸化物 H₂O₂ 等は −1、OF₂ は +2）、アルカリ金属は +1、アルカリ土類金属は +2。",
      steps: [
        {
          text: "単体は 0、化合物中の基準原子（H = +1、O = −2、K や Na = +1 など）の酸化数を先に割り当てる（過酸化物 H₂O₂ の O = −1 などの例外に注意）。"
        },
        {
          text: "未知の原子の酸化数を x とおき、全原子の酸化数の和が分子なら 0、多原子イオンならイオンの電荷と等しくなる一次方程式を解く。",
          math: tex`\sum_i (\text{原子数}_i \times \mathrm{ON}_i) = q_{\text{全体}}`
        },
        {
          text: "反応前後で同じ元素の酸化数を比較し、増加していれば酸化（電子を放出）、減少していれば還元（電子を受容）と判定する。"
        }
      ],
      example: {
        question: "過マンガン酸イオン（MnO₄⁻）中の Mn と、二クロム酸イオン（Cr₂O₇²⁻）中の Cr の酸化数をそれぞれ求めよ。",
        math: tex`\begin{aligned}
\mathrm{MnO_4^-}:\ & x + (-2) \times 4 = -1 \implies x = +7 \\
\mathrm{Cr_2O_7^{2-}}:\ & 2y + (-2) \times 7 = -2 \implies 2y = +12 \implies y = +6
\end{aligned}`,
        answer: "MnO₄⁻ 中の Mn は +7、Cr₂O₇²⁻ 中の Cr は +6。"
      },
      keywords: "酸化数 酸化 還元 酸化還元反応 過マンガン酸イオン 二クロム酸イオン 過酸化水素 例外"
    },
    {
      id: "chemistry-redox-electron-accounting",
      subject: "chemistry",
      level: "high",
      course: "chemistry-basic",
      unit: "酸化還元・電池（基礎）",
      title: "酸化還元反応の電子収支（酸化還元滴定）",
      formula: tex`n_{\text{酸化剤}}\,z_{\text{酸化剤}} = n_{\text{還元剤}}\,z_{\text{還元剤}} \iff z_{\text{酸化剤}}\,c_{\text{酸化剤}}\,V_{\text{酸化剤}} = z_{\text{還元剤}}\,c_{\text{還元剤}}\,V_{\text{還元剤}}`,
      summary: "酸化還元反応では、酸化剤が受け取る電子の物質量と、還元剤が放出する電子の物質量が必ず等しくなる。半反応式の e⁻ の係数 z を用いれば、全反応式を書き切らなくても酸化還元滴定の量的計算ができる。",
      conditions: "z_酸化剤 は酸化剤 1 mol が受け取る電子 e⁻ の物質量 [mol]、z_還元剤 は還元剤 1 mol が放出する電子 e⁻ の物質量 [mol]。c, V はそれぞれのモル濃度 [mol/L] と体積（単位をそろえる）。",
      steps: [
        {
          text: "酸化剤・還元剤それぞれの半反応式を書き、1 mol あたりの電子のやり取り数 z を読み取る（例：酸性 KMnO₄ は z = 5、H₂C₂O₄ や H₂O₂ は z = 2、Fe²⁺ は z = 1）。",
          math: tex`\begin{aligned}
\mathrm{MnO_4^-} + 8\mathrm{H^+} + 5\mathrm{e^-} &\longrightarrow \mathrm{Mn^{2+}} + 4\mathrm{H_2O} \quad (z_{\text{酸化剤}} = 5) \\
\mathrm{H_2C_2O_4} &\longrightarrow 2\mathrm{CO_2} + 2\mathrm{H^+} + 2\mathrm{e^-} \quad (z_{\text{還元剤}} = 2)
\end{aligned}`
        },
        {
          text: "酸化剤が受け取る電子の総物質量と、還元剤が放出する電子の総物質量を等号で結ぶ。",
          math: tex`n(\mathrm{e^-})_{\text{受}} = n(\mathrm{e^-})_{\text{放}} \implies z_{\text{酸化剤}}\,n_{\text{酸化剤}} = z_{\text{還元剤}}\,n_{\text{還元剤}}`
        },
        {
          text: "イオン反応式を作るときは、2 つの半反応式の e⁻ の係数を最小公倍数にそろえて辺々足し合わせ、e⁻ を消去する。"
        }
      ],
      example: {
        question: "濃度不明のシュウ酸（H₂C₂O₄）水溶液 20.0 mL に希硫酸を加えて酸性とし、0.0200 mol/L の過マンガン酸カリウム（KMnO₄）水溶液で滴定したところ、16.0 mL 加えたところで終点に達した。このシュウ酸水溶液のモル濃度を求めよ。",
        math: tex`5 \times 0.0200 \times \frac{16.0}{1000} = 2 \times c \times \frac{20.0}{1000} \implies c = \frac{5 \times 0.0200 \times 16.0}{2 \times 20.0} = 0.0400\,\mathrm{mol/L}`,
        answer: "0.0400 mol/L"
      },
      keywords: "酸化還元滴定 電子収支 半反応式 酸化剤 還元剤 過マンガン酸カリウム シュウ酸 電子の物質量"
    }
  );
}

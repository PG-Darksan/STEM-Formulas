"use strict";
{
  const topics = [
    // ==================== 数学：中1（7章・26小単元） ====================
    ["middle-1", "正の数・負の数", [
      ["数直線・絶対値と数の大小", ["term-math-absolute-value", "math-jh-signed-add"]],
      ["加法・減法と反対の向き", ["math-jh-signed-add"]],
      ["乗法・除法・累乗と計算の順序", ["math-jh-signed-product"]],
      ["素数と自然数の素因数分解", ["math-jh-prime-tree"]],
      ["基準との差を使った数量の比較・平均", ["math-jh-average-baseline"]]
    ], "math"],
    ["middle-1", "文字の式", [
      ["文字を使う約束・代入と式の値", ["math-jh-variables"]],
      ["項と係数・一次式の加減・分配法則", ["math-jh-linear-expressions"]],
      ["数量の関係を式や不等式で表す", ["math-jh-variables", "math-jh-equations-context"]]
    ], "math"],
    ["middle-1", "方程式", [
      ["解・等式の性質と一次方程式の解き方", ["math-linear-equation"]],
      ["未知の量を決めて文章から式を立てる", ["math-jh-equations-context"]],
      ["比の等式を使って数量を求める", ["math-proportional-equation"]]
    ], "math"],
    ["middle-1", "変化と対応", [
      ["関数・変数・変域と座標", ["term-math-function-domain-range", "math-jh-proportion-graph"]],
      ["比例を表・式・グラフで読む", ["math-proportion", "math-jh-proportion-graph"]],
      ["反比例を表・式・グラフで読む", ["math-inverse-proportion", "math-jh-proportion-graph"]],
      ["比例・反比例を使った予測", ["math-proportion", "math-inverse-proportion"]]
    ], "math"],
    ["middle-1", "平面図形", [
      ["直線・半直線・線分と垂直・平行", ["math-jh-lines-planes"]],
      ["平行移動・回転移動・対称移動", ["math-jh-plane-transforms"]],
      ["基本の作図と等距離の点の集まり", ["math-jh-basic-construction"]],
      ["円とおうぎ形の弧の長さ・面積", ["math-sector"]]
    ], "math"],
    ["middle-1", "空間図形", [
      ["立体の種類・多面体と見取図・投影図", ["math-jh-solid-types", "math-jh-solid-views"]],
      ["直線と平面・ねじれの位置", ["math-jh-lines-planes"]],
      ["柱・錐・球の体積と表面積", ["math-prism-volume", "math-cone-pyramid-volume", "math-sphere-volume-area", "math-jh-solid-views"]],
      ["円錐の側面とおうぎ形の利用", ["math-jh-cone-net"]]
    ], "math"],
    ["middle-1", "データの活用", [
      ["度数分布表・ヒストグラムと累積相対度数", ["math-jh-histogram"]],
      ["既習の平均値・中央値を使って比較する", ["math-mean", "math-median"]],
      ["実験の相対度数から確率を見積もる", ["math-jh-empirical-frequency"]]
    ], "math"],

    // ==================== 数学：中2（7章・18小単元） ====================
    ["middle-2", "式の計算", [
      ["単項式・多項式の加減と単項式の乗除", ["math-jh-monomial"]],
      ["文字を使った説明と等式の変形", ["math-jh-algebra-reasons"]]
    ], "math"],
    ["middle-2", "連立方程式", [
      ["二元一次方程式と連立方程式の解・加減法・代入法", ["math-simultaneous-equations"]],
      ["二種類の数量を文字で表して解く", ["math-jh-simultaneous-context"]]
    ], "math"],
    ["middle-2", "一次関数", [
      ["変化の割合・傾き・切片と直線の式", ["math-line", "math-jh-linear-model"]],
      ["二元一次方程式のグラフと連立方程式", ["math-jh-line-system"]],
      ["一次関数を用いた比較と予測", ["math-jh-linear-model"]]
    ], "math"],
    ["middle-2", "図形の調べ方", [
      ["平行線と角・三角形や多角形の角", ["math-jh-parallel-angles", "math-polygon-angles"]],
      ["三角形の合同条件と対応", ["math-jh-congruence-proof"]],
      ["仮定・結論・根拠を結ぶ証明", ["math-jh-congruence-proof", "term-math-definition-theorem-converse"]]
    ], "math"],
    ["middle-2", "図形の性質と証明", [
      ["二等辺三角形・直角三角形の性質と合同", ["math-jh-isosceles-right"]],
      ["平行四辺形の性質と判定条件", ["math-jh-parallelogram"]],
      ["長方形・ひし形・正方形の定義と性質", ["math-jh-special-quadrilaterals"]],
      ["定理の逆と証明の利用・平行線と面積", ["term-math-definition-theorem-converse", "math-jh-parallelogram", "math-jh-equal-area"]]
    ], "math"],
    ["middle-2", "場合の数と確率", [
      ["同様に確からしい結果を樹形図で数える", ["math-jh-probability-tree", "math-probability"]],
      ["確率を使う判断・少なくとも一つ起こる場合", ["math-jh-probability-complement", "math-jh-probability-tree"]]
    ], "math"],
    ["middle-2", "箱ひげ図とデータの活用", [
      ["四分位数・四分位範囲と箱ひげ図", ["math-quartile-range", "math-jh-boxplot-read"]],
      ["複数集団の中心・散らばりを比較する", ["math-jh-boxplot-read"]]
    ], "math"],

    // ==================== 数学：中3（8章・23小単元） ====================
    ["middle-3", "式の展開と因数分解", [
      ["多項式の乗法と乗法公式", ["math-expansion"]],
      ["共通因数と公式を使った因数分解", ["math-jh-factorization"]],
      ["式の形を利用した数の計算", ["math-jh-factorization", "math-expansion"]]
    ], "math"],
    ["middle-3", "平方根", [
      ["平方根の意味・大小と根号", ["term-math-square-root", "math-square-root", "math-jh-root-sum"]],
      ["有理数・無理数と平方根を使う問題", ["math-jh-rational-irrational"]],
      ["根号を含む式の計算と有理化", ["math-jh-root-sum", "math-square-root"]],
      ["数の大きさの見積もり・近似値と有効数字", ["math-jh-root-sum", "math-jh-significant-digits"]]
    ], "math"],
    ["middle-3", "二次方程式", [
      ["因数分解・平方根・平方完成による解き方", ["math-jh-quadratic-solving"]],
      ["解の公式と解き方の選択", ["math-quadratic-formula", "math-jh-quadratic-solving"]],
      ["面積などの文章題で解を確かめる", ["math-jh-quadratic-solving"]]
    ], "math"],
    ["middle-3", "関数 y=ax²", [
      ["二乗に比例する関数の表・式・グラフ", ["math-quadratic-function"]],
      ["変域・変化の割合と平均の速さ", ["math-jh-quadratic-model"]],
      ["身近な事象といろいろな関数", ["math-jh-quadratic-model", "math-jh-other-functions"]]
    ], "math"],
    ["middle-3", "図形と相似", [
      ["図形の相似・対応と三角形の相似条件", ["term-math-similarity-ratio", "math-similarity", "math-jh-similarity-proof"]],
      ["平行線と線分の比・中点連結定理", ["math-jh-parallel-similarity"]],
      ["相似な図形の面積比・立体の体積比", ["math-jh-similar-solids", "math-similarity"]],
      ["相似を利用した間接測定", ["math-jh-parallel-similarity"]]
    ], "math"],
    ["middle-3", "円の性質", [
      ["弧に対する円周角と中心角", ["math-inscribed-angle"]],
      ["円周角の定理の逆と同一円周上の点の判定", ["math-jh-circle-converse"]]
    ], "math"],
    ["middle-3", "三平方の定理", [
      ["直角三角形の三辺の関係とその逆", ["math-pythagoras", "math-jh-pythagorean-applications"]],
      ["平面・空間の長さを求める", ["math-jh-pythagorean-applications", "math-pythagoras"]]
    ], "math"],
    ["middle-3", "標本調査とデータの活用", [
      ["母集団・標本と無作為な抽出", ["math-jh-sampling"]],
      ["標本の割合から全体の値を推定する", ["math-jh-sampling"]]
    ], "math"],

    // ==================== 数学：数学Ⅰ（5章・22小単元） ====================
    ["math-1", "数と式", [
      ["整式の計算・因数分解", ["math-polynomial-operations"]],
      ["実数と小数表示", ["math-real-number-decimals"]],
      ["根号の計算と有理化", ["math-radical-rationalization"]],
      ["一次・連立不等式と絶対値", ["math-linear-inequality-system", "math-absolute-inequality"]]
    ], "math"],
    ["math-1", "集合と論証", [
      ["集合の包含・和・積・補集合", ["math-logic-implication", "math-de-morgan", "math-set-operations-elements"]],
      ["命題・必要条件と十分条件", ["math-logic-implication"]],
      ["逆・対偶・背理法・命題の否定", ["math-logic-implication", "math-quantified-conditions", "math-de-morgan"]]
    ], "math"],
    ["math-1", "二次関数", [
      ["放物線と平方完成", ["math-completing-square"]],
      ["定義域と最大・最小", ["math-quadratic-interval-extrema"]],
      ["二次関数の決定", ["math-quadratic-determine"]],
      ["グラフと二次方程式・判別式", ["math-discriminant", "term-math-discriminant-double-root"]],
      ["二次不等式", ["math-quadratic-sign"]]
    ], "math"],
    ["math-1", "図形と計量", [
      ["三角比の定義・鈍角と三角比の表", ["math-trig-projection", "math-trig-table-angle"]],
      ["三角比どうしの関係", ["math-trig-identity"]],
      ["正弦定理と余弦定理", ["math-sine-rule", "math-cosine-rule"]],
      ["三角形・四角形の計量", ["math-triangle-area", "math-heron", "math-quadrilateral-diagonals"]],
      ["空間の計量・測量", ["math-tetrahedron-metric", "math-trig-projection"]]
    ], "math"],
    ["math-1", "データの分析", [
      ["度数分布・ヒストグラムと代表値", ["math-data-histogram-outlier", "math-data-critical-reading"]],
      ["四分位数・箱ひげ図・外れ値", ["math-data-histogram-outlier"]],
      ["分散・標準偏差と変量変換", ["math-variance", "math-data-affine-transform"]],
      ["散布図・相関とデータの収集・解釈", ["math-correlation", "math-data-critical-reading"]],
      ["仮説検定の考え方", ["math-informal-hypothesis-test"]]
    ], "math"],

    // ==================== 数学：数学A（4章・31小単元） ====================
    ["math-a", "集合・場合の数", [
      ["集合の要素の個数と重なり", ["math-a-multiples-in-range", "math-event-inclusion-exclusion", "math-a-three-set-overlaps"]],
      ["和の法則・積の法則と樹形図", ["math-a-sum-product"]],
      ["順列・円順列・重複順列", ["math-counting", "math-circular-permutation", "math-a-repeated-choices"]],
      ["組合せ・同じものを含む順列・組分け", ["math-counting", "math-a-multiset-permutations", "math-a-equal-size-groups"]],
      ["経路の数・重複組合せ", ["math-a-lattice-path-count", "math-stars-bars"]]
    ], "math"],
    ["math-a", "確率", [
      ["試行・標本空間と事象の確率", ["math-a-sample-space"]],
      ["加法定理・排反・余事象", ["math-event-inclusion-exclusion", "math-at-least-one"]],
      ["独立と反復試行", ["math-independent-events", "math-a-repeat-probability"]],
      ["条件付き確率・乗法定理と抽出", ["math-conditional-probability", "math-a-without-replacement", "term-math-conditional-and-independent"]],
      ["全確率と原因の確率", ["math-a-total-probability", "math-bayes"]],
      ["期待値と意思決定", ["math-a-fair-game"]]
    ], "math"],
    ["math-a", "図形の性質", [
      ["平行線・三角形の辺の比と角の二等分線", ["math-a-parallel-ratios", "math-angle-bisector", "term-math-directed-segment-ratio"]],
      ["外心・内心・重心", ["math-a-triangle-circumcenter", "math-a-triangle-incenter", "math-a-triangle-centroid"]],
      ["共点・共線と辺の比", ["math-ceva", "math-menelaus", "term-math-concurrent-collinear"]],
      ["三角形の成立条件・辺と角の大小", ["math-a-triangle-inequality"]],
      ["内接四角形・円周角の利用", ["math-a-cyclic-quadrilateral"]],
      ["円の弦・接線と接弦定理", ["math-a-tangent-lengths", "math-a-tangent-chord"]],
      ["方べきと二つの円", ["math-power-point", "math-a-circle-positions"]],
      ["作図とその理由", ["math-a-compass-tangents", "math-a-triangle-circumcenter"]],
      ["直線と平面・ねじれの位置", ["math-a-space-lines"]],
      ["多面体・正多面体と体積", ["math-a-polyhedron-euler", "math-a-platonic-solids", "math-a-tetrahedron-height"]],
      ["三角形の高さ・垂心と傍接円", ["math-a-orthocenter", "math-a-excenter-area"]]
    ], "math"],
    ["math-a", "数学と人間の活動・整数の性質", [
      ["約数・倍数と整数の組", ["math-a-divisibility", "math-a-factor-integer-pairs"]],
      ["素数・素因数分解と約数の数", ["math-a-prime-factor", "math-a-divisor-count-sum", "math-a-factorial-primes"]],
      ["最大公約数・最小公倍数", ["math-a-gcd-lcm-product"]],
      ["整数の割り算と余り・合同式（発展）", ["math-a-euclidean-division", "math-a-modular-arithmetic"]],
      ["互除法と一次不定方程式", ["math-euclidean-gcd", "math-a-diophantine"]],
      ["記数法・n進法と数の表現", ["math-a-radix", "math-a-divisibility-tests"]],
      ["座標による位置の表現", ["math-a-space-grid"]],
      ["ゲーム・パズルの考察", ["math-a-takeaway-game"]],
      ["相似を使う測量", ["math-a-shadow-survey"]]
    ], "math"],

    // ==================== 数学：数学Ⅱ（5章・24小単元） ====================
    ["math-2", "いろいろな式・方程式と証明", [
      ["三次式の計算と二項定理", ["math-cubic-expansion-division", "math-binomial"]],
      ["整式の除法・分数式", ["math-cubic-expansion-division", "math-rational-expressions"]],
      ["複素数・二次方程式と解の関係", ["math-complex-arithmetic-roots", "math-vieta-quadratic"]],
      ["剰余・因数定理と高次方程式", ["math-polynomial-remainder", "math-higher-polynomial-equations"]],
      ["恒等式と等式の証明", ["math-identity-proof", "term-math-equation-and-identity"]],
      ["不等式の証明", ["math-am-gm"]]
    ], "math"],
    ["math-2", "図形と方程式", [
      ["直線上・平面上の点と内分・外分", ["math-coordinate-lines", "math-segment-ratio-coordinate"]],
      ["直線の方程式・平行と垂直・距離", ["math-coordinate-lines", "math-point-line-distance"]],
      ["円と直線・二円の位置関係", ["math-circle-equation", "math-circle-line-intersection", "math-circle-tangent-equation", "math-two-circle-positions"]],
      ["点の軌跡", ["math-perpendicular-bisector-locus"]],
      ["不等式の表す領域・最大最小", ["math-inequality-region"]]
    ], "math"],
    ["math-2", "三角関数", [
      ["一般角と弧度法", ["term-math-radians", "math-trig-graph-period"]],
      ["三角関数の性質・グラフ・周期", ["math-trig-graph-period"]],
      ["三角方程式・不等式と関数の利用", ["math-trig-general-solutions", "math-trig-interval-inequality", "math-trig-synthesis"]],
      ["加法定理とその応用", ["math-trig-addition", "math-trig-double-half", "math-sum-to-product", "math-product-to-sum"]]
    ], "math"],
    ["math-2", "指数関数・対数関数", [
      ["累乗根・指数の拡張・指数関数のグラフ", ["math-rational-exponents", "math-exponential-log-inequality"]],
      ["対数の性質・底の変換・グラフ", ["math-logarithm", "math-log-change-base", "math-common-log-digits"]],
      ["指数・対数方程式と不等式", ["math-exponential-log-inequality"]],
      ["常用対数と桁数", ["math-common-log-digits"]]
    ], "math"],
    ["math-2", "微分と積分の考え", [
      ["平均変化率・微分係数・導関数", ["term-math-difference-quotient-derivative", "math-power-derivative"]],
      ["接線・増減・極値", ["math-derivative-tangent-normal", "math-cubic-monotonicity"]],
      ["最大・最小とグラフの応用", ["math-polynomial-optimization", "math-cubic-monotonicity"]],
      ["原始関数・不定積分・定積分", ["term-math-antiderivative-definite-integral", "math-definite-integral"]],
      ["定積分で求める面積", ["math-split-signed-area", "math-area-one-sixth", "math-area-one-twelfth-two-tangents", "math-cubic-area-one-twelfth"]]
    ], "math"],

    // ==================== 数学：数学B（3章・17小単元） ====================
    ["math-b", "数列", [
      ["数列と一般項・等差数列", ["math-arithmetic-series"]],
      ["等比数列とその和", ["math-geometric-series"]],
      ["Σ記号・累乗和・相殺する和", ["math-sigma-linearity", "math-square-sum", "math-telescoping-series"]],
      ["階差数列・部分和と一般項", ["math-recurrence-differences", "math-sigma-linearity"]],
      ["漸化式", ["math-affine-recurrence", "math-recurrence-differences"]],
      ["数学的帰納法", ["math-mathematical-induction"]],
      ["場合分けから立てる確率の漸化式", ["math-probability-state-recurrence"]]
    ], "math"],
    ["math-b", "統計的な推測", [
      ["確率変数・分布・期待値と分散", ["term-math-random-variable-distribution", "math-expectation", "math-probability-expectation-variance"]],
      ["確率変数の和と積・独立", ["math-independent-variables"]],
      ["二項分布", ["math-binomial-distribution", "math-binomial-mean-variance"]],
      ["連続分布・正規分布・正規近似", ["math-density-binomial-normal", "math-normal-standardization"]],
      ["母集団・標本・標本平均の分布", ["math-stratified-sampling", "math-confidence-proportion", "math-sample-mean-standard-error"]],
      ["母平均・母比率の区間推定", ["math-confidence-mean", "math-confidence-proportion"]],
      ["母平均・母比率の仮説検定", ["math-confidence-mean", "math-proportion-hypothesis-test"]]
    ], "math"],
    ["math-b", "数学と社会生活", [
      ["金融・成長と数列モデル", ["math-compound-model"]],
      ["実測データ・傾向と予測", ["math-seasonal-moving-average", "math-linear-model-residual"]],
      ["身近な課題のモデル化・仮定の評価と改善", ["math-scenario-model", "math-linear-model-residual", "math-compound-model"]]
    ], "math"],

    // ==================== 数学：数学Ⅲ（4章・22小単元） ====================
    ["math-3", "関数と極限", [
      ["分数関数・無理関数の式とグラフ", ["math-rational-function-graph", "math-radical-function-domain"]],
      ["関数を合成する・逆対応を考える", ["math-compose-invert-domain"]],
      ["数列の極限と等比数列の振る舞い", ["math-sequence-geometric-limits", "term-math-limit-convergence"]],
      ["部分和の極限と無限等比級数", ["math-series-partial-sums", "math-infinite-series"]],
      ["関数の極限・片側極限・はさみうち", ["math-rational-limit-infinity", "math-trig-limit-zero", "math-natural-exponential-limit"]],
      ["連続性と中間値", ["math-one-sided-limit-ivt", "math-continuous-extension"]],
      ["はさみうちで示す数列の収束", ["math-squeeze-sequence-roots"]]
    ], "math"],
    ["math-3", "微分法", [
      ["導関数の計算と積・商の法則", ["math-product-derivative", "math-derivative-quotient"]],
      ["合成関数・逆関数の微分", ["math-derivative-chain", "math-derivative-inverse"]],
      ["三角・指数・対数関数の微分と対数微分", ["math-derivative-trig", "math-derivative-exp-log", "math-logarithmic-differentiation"]],
      ["媒介変数・陰関数と高次導関数", ["math-parametric-implicit-slope", "math-second-derivative-concavity"]]
    ], "math"],
    ["math-3", "導関数を使う問題", [
      ["接線・法線と一次近似", ["math-tangent-normal-linearization"]],
      ["平均値の定理、増減と極値", ["math-mean-value-theorem", "math-derivative-max-and-inequality"]],
      ["凹凸・変曲点・漸近線からグラフを描く", ["math-second-derivative-concavity", "math-slant-asymptote"]],
      ["最大・最小と方程式・不等式の証明", ["math-derivative-max-and-inequality", "math-one-sided-limit-ivt"]],
      ["位置と速度・加速度", ["math-velocity-acceleration-distance"]]
    ], "math"],
    ["math-3", "積分とその利用", [
      ["不定積分の基本形", ["math-standard-antiderivatives", "math-partial-fraction-integration"]],
      ["置換積分と部分積分", ["math-substitution-integration", "math-integration-by-parts", "math-trig-substitution-quadratic"]],
      ["定積分の性質、対称性と積分で表した関数", ["math-integral-even-odd", "math-integral-moving-endpoints"]],
      ["和の極限と積分の不等式", ["math-riemann-sum-limit", "math-integral-bounds-area"]],
      ["面積・断面・回転体", ["math-integral-bounds-area", "math-cross-section-volume", "math-washer-revolution-volume", "math-shell-revolution-volume"]],
      ["曲線の長さと道のり", ["math-arc-length-integral", "math-velocity-acceleration-distance"]]
    ], "math"],

    // ==================== 数学：数学C（4章・18小単元） ====================
    ["math-c", "ベクトル", [
      ["平面のベクトル・演算・成分表示", ["math-vector-components-basis"]],
      ["内積・正射影と三角形の面積", ["math-dot-product", "math-vector-projection", "math-vector-triangle-area", "term-math-inner-product-projection"]],
      ["位置ベクトル、内分・外分・重心", ["math-vector-section-centroid"]],
      ["直線・平面をベクトルで表す", ["math-vector-line-plane"]],
      ["空間座標・空間ベクトルと内積・球面", ["math-space-coordinate-sphere", "math-vector-space-plane-distance"]]
    ], "math"],
    ["math-c", "複素数平面", [
      ["複素数と点・共役と絶対値", ["math-complex-conjugate"]],
      ["極形式・積と商・回転", ["math-complex-polar-division", "math-complex-transform-angle"]],
      ["ド・モアブルの定理と方程式の解", ["math-de-moivre", "math-complex-nth-roots"]],
      ["偏角と位置関係・距離による軌跡", ["math-complex-transform-angle", "math-complex-distance-locus"]]
    ], "math"],
    ["math-c", "平面上の曲線", [
      ["焦点と準線・放物線の軌跡", ["math-parabola-focus-directrix"]],
      ["楕円・双曲線の定義と標準形", ["math-ellipse-focus-parametric", "math-hyperbola-focus-asymptote"]],
      ["二次曲線の移動・直線との交わり方", ["math-conic-shift-and-line"]],
      ["媒介変数で描く曲線", ["math-ellipse-focus-parametric", "math-parametric-cycloid"]],
      ["極座標・極方程式", ["math-polar-coordinate-conversion", "math-polar-equations-line-circle"]],
      ["二次曲線上の点における接線", ["math-conic-tangent-at-point"]]
    ], "math"],
    ["math-c", "数学的な表現の工夫", [
      ["統計資料とグラフの選択", ["math-charts-purpose-comparison"]],
      ["離散グラフ、次数と一筆書き", ["math-euler-trail-degrees"]],
      ["行列を用いた表現と経路の数", ["math-matrix-table-model", "math-adjacency-walks"]]
    ], "math"],

    // ==================== 物理：中1（1章・4小単元） ====================
    ["middle-1", "光・音・力", [
      ["光の反射・屈折", ["physics-reflection", "physics-middle-light-bending", "term-physics-normal-and-angles"]],
      ["凸レンズと実像・虚像", ["physics-middle-convex-lens-rays"]],
      ["音の伝わり方・振幅・振動数", ["physics-middle-sound-amplitude", "physics-frequency"]],
      ["力のはたらき・ばね・2力のつり合い", ["physics-middle-spring-weighing"]]
    ], "physics"],

    // ==================== 物理：中2（1章・5小単元） ====================
    ["middle-2", "電流とその利用", [
      ["静電気・放電・電子", ["physics-middle-static-electrons"]],
      ["回路と電流計・電圧計", ["physics-middle-circuit-meters", "term-physics-electric-potential-difference"]],
      ["電流・電圧・抵抗の関係", ["physics-ohm", "physics-series-resistance", "physics-parallel-resistance", "term-physics-series-and-parallel"]],
      ["電力・電力量と発熱", ["physics-electrical-power"]],
      ["電流の磁界・モーター・発電機", ["physics-middle-magnet-generator"]]
    ], "physics"],

    // ==================== 物理：中3（2章・8小単元） ====================
    ["middle-3", "運動とエネルギー", [
      ["水圧と浮力", ["physics-pressure", "physics-buoyancy"]],
      ["力のつり合い・合成・分解", ["term-physics-force-balance", "physics-middle-force-components"]],
      ["速さ・運動の記録と慣性", ["physics-average-speed", "physics-middle-ticker-inertia", "term-physics-average-and-instantaneous-speed"]],
      ["作用・反作用", ["physics-middle-newton-pairs"]],
      ["仕事・仕事率と仕事の原理", ["physics-work", "physics-mechanical-power", "physics-middle-work-machines"]],
      ["力学的エネルギー・変換と保存", ["physics-middle-energy-height-speed", "physics-middle-work-machines", "physics-middle-energy-resources"]]
    ], "physics"],
    ["middle-3", "エネルギーと科学技術", [
      ["身近なエネルギー資源・発電と社会", ["physics-middle-energy-resources"]],
      ["放射線の性質と利用", ["physics-middle-radiation-uses"]]
    ], "physics"],

    // ==================== 物理：物理基礎（5章・17小単元） ====================
    ["physics-basic", "物理量の測定と運動", [
      ["測定・有効数字・グラフ", ["physics-measurement-unit-slope"]],
      ["速度・相対速度・加速度", ["physics-relative-velocity", "physics-uniform-acceleration"]],
      ["落体の運動", ["physics-vertical-free-fall"]],
      ["力のつり合い・水圧・浮力", ["physics-basic-fluid-pressure"]],
      ["運動の法則と摩擦力", ["physics-newton-second-law", "physics-friction-threshold", "term-physics-inertial-frame"]]
    ], "physics"],
    ["physics-basic", "力学的エネルギーと熱", [
      ["仕事と運動エネルギー", ["physics-constant-force-work", "physics-kinetic-energy"]],
      ["位置エネルギーと力学的エネルギー保存", ["physics-mechanical-energy", "physics-hooke-spring-energy"]],
      ["熱・温度・比熱・状態変化", ["physics-specific-heat", "physics-thermal-equilibrium-calorimetry", "physics-latent-heat"]],
      ["熱の移動・熱と仕事・熱効率", ["physics-basic-thermal-work", "term-physics-thermal-equilibrium"]]
    ], "physics"],
    ["physics-basic", "波と音", [
      ["波の表し方・横波・縦波", ["physics-basic-wave-displacements", "physics-wave-speed"]],
      ["波の重ね合わせ・反射・定常波", ["physics-pulse-end-reflection", "physics-standing-string", "term-physics-standing-wave-nodes"]],
      ["音の性質・うなり・弦と気柱の共鳴", ["physics-sound-beats", "physics-air-column-resonance", "physics-standing-string"]]
    ], "physics"],
    ["physics-basic", "電気と磁気", [
      ["電流・電気抵抗・電力", ["physics-basic-electric-charge-wave", "physics-resistivity", "physics-household-loads"]],
      ["電磁誘導・交流・高圧送電", ["physics-basic-electromagnetic-generation", "physics-power-transmission"]],
      ["電磁波の伝わり方と用途", ["physics-basic-electric-charge-wave"]]
    ], "physics"],
    ["physics-basic", "エネルギーと社会", [
      ["エネルギー資源・発電と利用", ["physics-hydropower-output", "physics-power-transmission"]],
      ["放射線と身近な科学技術", ["term-physics-radiation-types", "physics-basic-electric-charge-wave"]]
    ], "physics"],

    // ==================== 物理：物理（5章・28小単元） ====================
    ["physics-course", "さまざまな運動", [
      ["平面内の運動・放物運動", ["physics-uniform-gravity-projectile"]],
      ["剛体のつり合い・重心", ["physics-torque-equilibrium", "physics-center-of-mass"]],
      ["力積・運動量の保存・反発係数", ["physics-impulse-momentum", "physics-momentum-conservation", "physics-restitution-ratio", "physics-elastic-collision"]],
      ["円運動・慣性力・単振動", ["physics-circular-motion", "physics-accelerating-frame", "physics-shm-kinematics", "physics-spring-period", "physics-simple-pendulum"]],
      ["万有引力・惑星の運動", ["physics-gravitation", "physics-kepler-areal-speed", "physics-satellite-circular-orbit", "physics-escape-speed"]],
      ["理想気体・分子運動論", ["physics-ideal-gas", "physics-kinetic-pressure", "physics-rms-molecular-speed", "physics-gas-law-constraints"]],
      ["単原子・多原子分子の内部エネルギーと比熱", ["physics-internal-energy-monatomic", "physics-polyatomic-internal-energy", "physics-molecular-vibration-modes", "physics-mayer-heat-capacities"]],
      ["熱力学第一法則・準静的過程・気体の状態変化", ["physics-first-law", "term-physics-quasi-static-process", "physics-gas-boundary-work", "physics-adiabatic-poisson"]],
      ["熱機関と熱サイクル", ["physics-pv-cycle-work", "physics-heat-engine-efficiency", "physics-carnot-efficiency"]]
    ], "physics"],
    ["physics-course", "波", [
      ["正弦波・干渉・回折と波面", ["physics-traveling-sine", "physics-wave-path-phase", "physics-huygens-diffraction-polarization"]],
      ["音のドップラー効果", ["physics-sound-doppler"]],
      ["光の反射・屈折・全反射・分散・偏光", ["physics-refraction", "physics-critical-angle", "physics-huygens-diffraction-polarization"]],
      ["レンズと球面鏡による結像", ["physics-thin-lens", "physics-spherical-mirror-images"]],
      ["光の干渉・回折格子・薄膜", ["physics-double-slit", "physics-diffraction-grating", "physics-thin-film-normal"]]
    ], "physics"],
    ["physics-course", "電気と磁気", [
      ["電荷・電場・電位", ["physics-coulomb", "physics-field-superposition", "physics-electric-potential-energy", "physics-uniform-electric-field"]],
      ["コンデンサー・誘電体・充放電", ["physics-capacitor", "physics-capacitor-combination", "physics-capacitor-stored-energy", "physics-capacitor-dielectric", "physics-rc-time-constant"]],
      ["直流回路と半導体", ["physics-kirchhoff-laws", "physics-battery-internal-resistance", "physics-semiconductor-diode"]],
      ["電流のつくる磁場と磁場が及ぼす力", ["physics-magnetic-field-current", "physics-magnetic-force-wire", "physics-lorentz-force", "physics-cyclotron-radius-period"]],
      ["電磁誘導・自己誘導・相互誘導", ["physics-faraday", "physics-motional-emf", "physics-self-inductance-energy", "physics-mutual-induction"]],
      ["交流回路・変圧器と電磁波", ["physics-ac-rms-power", "physics-series-rlc-impedance", "physics-ideal-transformer", "physics-optical-fiber-delay"]]
    ], "physics"],
    ["physics-course", "原子・原子核", [
      ["電子と光の粒子性・波動性", ["physics-photoelectric", "physics-photon-energy-momentum", "physics-de-broglie-wavelength", "physics-compton-shift"]],
      ["X線の発生と結晶による回折", ["physics-electrons-xray-limit", "physics-bragg-diffraction"]],
      ["原子の構造・エネルギー準位・スペクトル", ["physics-bohr-hydrogen", "physics-hydrogen-spectral-transition"]],
      ["原子核・崩壊・結合エネルギー", ["physics-half-life", "physics-mass-defect-binding", "physics-nuclear-balance-particles"]],
      ["核融合・核分裂と反応前後のエネルギー", ["physics-nuclear-reactions-solar-energy", "physics-mass-defect-binding"]],
      ["素粒子・クォークとレプトン", ["physics-nuclear-balance-particles"]]
    ], "physics"],
    ["physics-course", "物理学が築く未来", [
      ["シミュレーションの予測と観測での検証", ["physics-model-time-step-validation"]],
      ["半導体素子と光通信の応用", ["physics-semiconductor-diode", "physics-optical-fiber-delay"]]
    ], "physics"],

    // ==================== 化学：中1（1章・4小単元） ====================
    ["middle-1", "身のまわりの物質", [
      ["物質を区別する性質と密度", ["term-chemistry-material-identification", "chemistry-density", "term-chemistry-pure-mixture"]],
      ["気体の性質と区別", ["term-chemistry-common-gas-properties"]],
      ["水溶液・濃度・溶解度と再結晶", ["term-chemistry-solution-parts", "chemistry-mass-percent", "chemistry-solubility", "term-chemistry-saturation"]],
      ["状態変化・融点と沸点・蒸留", ["term-chemistry-phase-change-distillation"]]
    ], "chemistry"],

    // ==================== 化学：中2（1章・4小単元） ====================
    ["middle-2", "化学変化と原子・分子", [
      ["物質の分解と原子・分子", ["term-chemistry-combination-decomposition", "term-chemistry-atom-molecule"]],
      ["物質どうしの結びつきと化学反応式", ["term-chemistry-coefficients", "chemistry-balancing-equation", "term-chemistry-combination-decomposition"]],
      ["酸化と還元・発熱と吸熱", ["term-chemistry-oxidation-and-energy"]],
      ["質量保存・反応する物質の質量比", ["chemistry-mass-conservation", "chemistry-definite-proportions"]]
    ], "chemistry"],

    // ==================== 化学：中3（2章・4小単元） ====================
    ["middle-3", "化学変化とイオン", [
      ["水溶液とイオン・電解質", ["term-chemistry-ion", "term-chemistry-electrolyte", "chemistry-ionic-compound"]],
      ["酸・アルカリの性質と中和", ["term-chemistry-acid-base-indicators", "chemistry-ionic-neutralization"]],
      ["金属のイオンへのなりやすさと化学電池", ["term-chemistry-middle-daniell"]]
    ], "chemistry"],
    ["middle-3", "科学技術と人間（化学）", [
      ["生活を支える素材・プラスチックと資源の利用", ["term-chemistry-middle-material-use"]]
    ], "chemistry"],

    // ==================== 化学：化学基礎（5章・23小単元） ====================
    ["chemistry-basic", "化学と暮らし・探究の方法", [
      ["材料・資源と探究の視点", ["term-chemistry-chemical-technology-cycle", "term-chemistry-separation-and-purity"]]
    ], "chemistry"],
    ["chemistry-basic", "物質の構成", [
      ["純物質と混合物・分離と精製", ["term-chemistry-separation-and-purity", "chemistry-chromatography-rf"]],
      ["元素・単体と化合物・同位体", ["term-chemistry-isotope", "chemistry-nucleus-and-electrons", "term-chemistry-separation-and-purity"]],
      ["三態・状態変化と熱運動", ["term-chemistry-thermal-states"]],
      ["原子の構造・電子配置", ["chemistry-nucleus-and-electrons", "chemistry-shell-capacity"]],
      ["イオンの生成とイオン半径", ["chemistry-nucleus-and-electrons", "chemistry-isoelectronic-radius"]],
      ["元素の周期律と周期表", ["chemistry-period-and-group"]]
    ], "chemistry"],
    ["chemistry-basic", "化学結合と物質の性質", [
      ["イオン結合とイオン結晶", ["term-chemistry-bond-conduction", "term-chemistry-forces-and-solids"]],
      ["共有結合・分子の形・配位結合", ["chemistry-lewis-sharing-pairs", "chemistry-molecular-dipole", "chemistry-formal-charge"]],
      ["極性・分子間力と水素結合", ["term-chemistry-polarity", "chemistry-molecular-dipole", "term-chemistry-forces-and-solids"]],
      ["共有結合の結晶と分子結晶", ["term-chemistry-forces-and-solids"]],
      ["金属結合・結晶と電気伝導性", ["term-chemistry-bond-conduction", "term-chemistry-forces-and-solids"]]
    ], "chemistry"],
    ["chemistry-basic", "物質量と化学変化", [
      ["原子量・分子量・式量", ["chemistry-average-atomic-mass", "term-chemistry-molar-mass"]],
      ["物質量・粒子数・質量・気体の体積", ["chemistry-avogadro", "chemistry-molar-mass", "chemistry-gas-molar-volume"]],
      ["溶液の濃度と希釈", ["chemistry-molarity", "chemistry-dilution", "chemistry-mass-percent-to-molarity"]],
      ["化学反応式・量的関係", ["chemistry-stoichiometry", "chemistry-limiting-reactant", "chemistry-empirical-formula"]],
      ["酸と塩基・価数と強弱", ["term-chemistry-acid-base", "term-chemistry-strength-concentration"]],
      ["水素イオン濃度と pH", ["chemistry-ph", "term-chemistry-ph"]],
      ["中和と塩・中和滴定", ["chemistry-neutralization-equivalence", "term-chemistry-equivalence-endpoint"]],
      ["酸化還元反応と酸化数", ["chemistry-oxidation-number", "term-chemistry-oxidation-number"]],
      ["酸化剤・還元剤と半反応式", ["chemistry-redox-electron-accounting", "term-chemistry-oxidizing-reducing-agent"]],
      ["金属のイオン化傾向・電池・日常の酸化還元", ["term-chemistry-basic-cell-redox"]]
    ], "chemistry"],
    ["chemistry-basic", "化学が支える技術", [
      ["資源循環と身近な製品を評価する", ["term-chemistry-chemical-technology-cycle"]]
    ], "chemistry"],

    // ==================== 化学：化学（6章・33小単元） ====================
    ["chemistry-course", "物質の状態と平衡", [
      ["相変化・蒸気圧・状態図", ["term-chemistry-phase-pressure"]],
      ["単位格子・結晶構造とアモルファス", ["chemistry-unit-cell-count", "chemistry-crystal-contact-packing", "chemistry-crystal-density", "term-chemistry-amorphous-crystal"]],
      ["気体の法則・理想気体と実在気体", ["chemistry-gas-state-ratios", "chemistry-ideal-gas", "chemistry-gas-density-molar-mass", "term-chemistry-real-gas"]],
      ["混合気体・分圧と水蒸気", ["chemistry-partial-pressure", "chemistry-water-vapor-correction", "chemistry-gas-mixture-molar-mass"]],
      ["溶解と溶解度・固体と気体", ["term-chemistry-solid-solubility-curve", "chemistry-hydrate-water-number", "chemistry-henry-law", "chemistry-molality-and-mole-fraction"]],
      ["希薄溶液・蒸気圧降下・凝固点降下・浸透圧", ["chemistry-raoult-vapor-lowering", "chemistry-freezing-point-depression", "chemistry-boiling-point-elevation", "chemistry-osmotic-pressure"]],
      ["コロイドの性質", ["term-chemistry-colloid"]]
    ], "chemistry"],
    ["chemistry-course", "物質の変化と平衡", [
      ["反応エンタルピーと熱量・ヘスの法則", ["chemistry-calorimetry", "chemistry-hess", "chemistry-average-bond-enthalpy", "term-chemistry-reaction-enthalpy"]],
      ["光と化学反応", ["term-chemistry-photo-energy"]],
      ["電池・起電力・電気分解", ["term-chemistry-electrochemical-devices", "chemistry-cell-voltage", "chemistry-electrical-work-cell", "chemistry-faraday"]],
      ["反応速度・速さを左右する条件としくみ", ["chemistry-average-rate", "chemistry-rate-law", "term-chemistry-activation-energy", "chemistry-arrhenius-plot", "chemistry-first-order-kinetics"]],
      ["可逆反応・平衡とその移動", ["chemistry-equilibrium-constant", "chemistry-reaction-quotient", "term-chemistry-equilibrium-shift", "chemistry-kp-kc"]],
      ["電離平衡・酸塩基・緩衝液", ["chemistry-water-ion-product", "chemistry-weak-acid", "chemistry-weak-base-conjugate", "chemistry-buffer-ph", "chemistry-salt-hydrolysis"]],
      ["滴定曲線・溶解平衡と溶解度積", ["chemistry-titration-strong-curve", "chemistry-ksp-saturation", "chemistry-ksp-solubility-common-ion"]]
    ], "chemistry"],
    ["chemistry-course", "無機物質", [
      ["周期表・元素の分類", ["term-chemistry-nonmetal-trends", "term-chemistry-main-group-metals"]],
      ["水素・貴ガス・ハロゲン", ["term-chemistry-nonmetal-trends", "chemistry-chloride-ion-precipitate"]],
      ["炭素・ケイ素とその化合物", ["term-chemistry-silicon-silicate", "chemistry-carbon-allotrope-coordination", "chemistry-carbon-dioxide-limewater"]],
      ["窒素・リン・酸素・硫黄とその化合物", ["term-chemistry-nitrogen-phosphorus", "chemistry-nitrogen-content-fertilizer", "chemistry-oxygen-combustion-observation", "chemistry-sulfur-oxide-sulfate"]],
      ["アルカリ金属・アルカリ土類金属", ["term-chemistry-alkali-alkaline-earth", "term-chemistry-main-group-metals", "chemistry-sulfate-carbonate-distinction"]],
      ["その他の典型金属・アルミニウムなど", ["chemistry-amphoteric-hydroxide", "term-chemistry-main-group-metals"]],
      ["遷移金属・錯イオン・イオンの分離と確認", ["term-chemistry-transition-ion-evidence", "chemistry-iron-hydroxide-valence", "chemistry-copper-complex", "chemistry-chloride-ion-precipitate"]]
    ], "chemistry"],
    ["chemistry-course", "有機化合物", [
      ["有機化合物の分類・異性体・構造決定", ["term-chemistry-organic-structure-evidence", "chemistry-degree-of-unsaturation", "chemistry-stereoisomer-upper-bound", "chemistry-combustion-elemental-analysis"]],
      ["飽和炭化水素・不飽和炭化水素", ["chemistry-alkanes", "chemistry-hydrocarbon-hydrogen-addition"]],
      ["アルコール・エーテル・アルデヒド・ケトン", ["term-chemistry-oxygen-functional-groups", "chemistry-alcohol-oxidation-accounting"]],
      ["カルボン酸・エステル・油脂", ["term-chemistry-oxygen-functional-groups", "chemistry-esterification-equilibrium", "chemistry-saponification-value", "chemistry-iodine-value"]],
      ["芳香族炭化水素と位置異性体", ["term-chemistry-benzene-geometry", "chemistry-benzene-position-isomers"]],
      ["芳香族の酸素・窒素化合物と混合物の分離", ["term-chemistry-aromatic-acid-base"]]
    ], "chemistry"],
    ["chemistry-course", "高分子化合物", [
      ["高分子の構造・分類・重合", ["chemistry-addition-polymer-degree", "term-chemistry-polymer-materials"]],
      ["単糖・二糖・多糖", ["term-chemistry-carbohydrate-linkage", "term-chemistry-sugar-protein", "chemistry-polysaccharide-hydrolysis-mass"]],
      ["アミノ酸・ペプチド・タンパク質", ["chemistry-amino-acid-amphoterism", "chemistry-amino-acid-isoelectric-point", "chemistry-peptide-amide-count", "term-chemistry-sugar-protein"]],
      ["合成繊維・合成樹脂", ["term-chemistry-polymer-fibres-rubber", "chemistry-nylon-repeat-unit", "chemistry-pet-condensation-mass", "term-chemistry-polymer-materials"]],
      ["ゴム・機能性高分子", ["term-chemistry-polymer-fibres-rubber", "term-chemistry-polymer-materials"]]
    ], "chemistry"],
    ["chemistry-course", "物質と人間生活", [
      ["合成材料と資源循環・環境への影響", ["term-chemistry-material-lifecycle", "chemistry-limestone-desulfurization"]]
    ], "chemistry"]
  ];

  (globalThis.TextbookTopics ??= []).push(...topics);

  globalThis.TextbookSources = {
    math: [
      { title: "啓林館『未来へひろがる数学』学習項目一覧", url: "https://www.shinko-keirin.co.jp/keirinkan/chu_r7/math/curriculum.html" },
      { title: "実教出版『数学Ⅰ Progress 新訂版』", url: "https://www.jikkyo.co.jp/book/detail/26063026/" },
      { title: "数研出版『改訂版 NEXT 数学A』編修趣意書・対照表（PDF）", url: "https://www.mext.go.jp/content/20250415-ope_dev03-000041678-35.pdf" },
      { title: "実教出版『数学A Progress 新訂版』", url: "https://www.jikkyo.co.jp/book/detail/26064326/" },
      { title: "実教出版『数学Ⅱ Progress』", url: "https://www.jikkyo.co.jp/book/detail/22013422/" },
      { title: "実教出版『数学B Progress』", url: "https://www.jikkyo.co.jp/book/detail/23014823/" },
      { title: "実教出版『新編数学Ⅲ』", url: "https://www.jikkyo.co.jp/book/detail/23013923/" },
      { title: "実教出版『新編数学C』", url: "https://www.jikkyo.co.jp/book/detail/23015223/" },
      { title: "文部科学省『高等学校学習指導要領解説 数学編』（PDF）", url: "https://www.mext.go.jp/content/20260115-mxt_kyoiku02-100002620_04.pdf" }
    ],
    physics: [
      { title: "啓林館『未来へひろがるサイエンス』", url: "https://www.shinko-keirin.co.jp/keirinkan/chu_r7/science/feature/qr.html" },
      { title: "実教出版『高校物理基礎 新訂版』", url: "https://www.jikkyo.co.jp/book/detail/26067226/" },
      { title: "実教出版『物理』", url: "https://www.jikkyo.co.jp/book/detail/23017323/" }
    ],
    chemistry: [
      { title: "東京書籍『新編 新しい科学』年間指導計画", url: "https://ten.tokyo-shoseki.co.jp/text/chu/rika/download/" },
      { title: "実教出版『化学基礎 academia 新訂版』", url: "https://www.jikkyo.co.jp/book/detail/26067426/" },
      { title: "実教出版『化学』", url: "https://www.jikkyo.co.jp/book/detail/23017823/" }
    ]
  };
}

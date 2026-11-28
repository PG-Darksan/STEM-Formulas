"use strict";
{
  const tex = String.raw;
  (globalThis.FormulaData ??= []).push(
    // ==================== 中1（26項目） ====================
    {
      id: "math-jh-signed-add",
      subject: "math",
      level: "middle",
      course: "middle-1",
      unit: "正の数・負の数",
      title: "正の数・負の数の加法と減法・絶対値",
      formula: tex`a - b = a + (-b), \qquad |a| = \begin{cases} a & (a \ge 0) \\ -a & (a < 0) \end{cases}`,
      summary: "ひき算は引く数の符号を変えてたし算に直して計算する。数直線上で 0 からの距離を表すのが絶対値であり、同符号の和は絶対値の和、異符号の和は絶対値の差に大きい方の符号をつける。",
      conditions: "a, b は実数（中学段階では整数・小数・分数）。数直線上で右にある数ほど大きく、負の数どうしは絶対値が大きいほど小さい。",
      steps: [
        {
          text: "減法は「反対の符号の数を足すこと」と同じなので、まずすべて加法だけの式に書き換える。",
          math: tex`a - (+b) = a + (-b), \quad a - (-b) = a + (+b)`
        },
        {
          text: "同符号の加法は共通の符号をつけて絶対値を足し、異符号の加法は絶対値の大きい方の符号をつけて絶対値の差をとる。",
          math: tex`(-7) + (+12) = +(12 - 7) = +5`
        },
        {
          text: "3つ以上の項の和では、加法の交換法則・結合法則を使って正の項どうし・負の項どうしをまとめるとミスを防げる。"
        }
      ],
      example: {
        question: "(-7) - (-12) + (-9) を計算せよ。",
        math: tex`(-7) - (-12) + (-9) = (-7) + (+12) + (-9) = (-16) + 12 = -4`,
        answer: "-4"
      },
      keywords: "正の数 負の数 加法 減法 絶対値 符号 数直線 交換法則 結合法則 たし算 ひき算"
    },
    {
      id: "math-jh-signed-product",
      subject: "math",
      level: "middle",
      course: "middle-1",
      unit: "正の数・負の数",
      title: "正の数・負の数の乗法・除法・累乗と計算の順序",
      formula: tex`a \div b = a \times \frac{1}{b}, \qquad (-a)^n = \begin{cases} a^n & (n\text{が偶数}) \\ -a^n & (n\text{が奇数}) \end{cases}`,
      summary: "かけ算・わり算の答えの符号は、式に含まれる負の数の個数が偶数なら正、奇数なら負になる。累乗はかっこがあるかどうかに注意し、累乗→乗除→加減の順で計算する。",
      conditions: "除法の割る数 b は b ≠ 0。累乗の指数 n は正の整数。(-a)^2 = a^2 と -a^2 = -(a^2) を明確に区別する。",
      steps: [
        {
          text: "除法は割る数の逆数を掛ける乗法に直し、積・商全体に含まれる負の数の個数で符号を先に決める。",
          math: tex`(+)\times(+)=(+),\quad (-)\times(-)=(+),\quad (+)\times(-)=(-)`
        },
        {
          text: "累乗は同じ数を指数回掛ける計算であり、かっこの有無で符号の扱い方が変わる。",
          math: tex`(-2)^2 = (-2)\times(-2) = 4, \quad -2^2 = -(2\times 2) = -4`
        },
        {
          text: "四則が混じった式は「①かっこ内・累乗 → ②乗法・除法 → ③加法・減法」の順で計算する。"
        }
      ],
      example: {
        question: "(-2)^3 × 3 + (-18) ÷ (-6) を計算せよ。",
        math: tex`(-2)^3 \times 3 + (-18) \div (-6) = (-8) \times 3 + 3 = -24 + 3 = -21`,
        answer: "-21"
      },
      keywords: "乗法 除法 累乗 指数 逆数 四則演算 計算の順序 符号 かけ算 わり算"
    },
    {
      id: "math-jh-prime-tree",
      subject: "math",
      level: "middle",
      course: "middle-1",
      unit: "正の数・負の数",
      title: "素数と自然数の素因数分解",
      formula: tex`N = p_1^{e_1} \times p_2^{e_2} \times \cdots \times p_k^{e_k}`,
      summary: "2以上の自然数は、積の順序を除いてただ1通りの素数の積（素因数分解）に表せる。約数や最大公約数・最小公倍数、平方数になる条件を調べるときに強力な道具になる。",
      conditions: "N は 2 以上の自然数、p_1, p_2, …, p_k は互いに異なる素数、e_1, …, e_k は正の整数。1 は素数に含めない。",
      steps: [
        {
          text: "与えられた自然数を、2, 3, 5, 7, … のように小さい素数から順に割り切れなくなるまで割っていく。"
        },
        {
          text: "商が素数になったら終了し、割った素数と最後の商をすべて積の形で書く。",
          math: tex`180 = 2 \times 90 = 2 \times 2 \times 45 = 2 \times 2 \times 3 \times 15 = 2 \times 2 \times 3 \times 3 \times 5`
        },
        {
          text: "同じ素因数が複数あるときは累乗の指数を使って整理する。",
          math: tex`180 = 2^2 \times 3^2 \times 5`
        }
      ],
      example: {
        question: "180 を素因数分解し、180 にできるだけ小さい自然数を掛けてある自然数の2乗にするには何を掛ければよいか求めよ。",
        math: tex`180 = 2^2 \times 3^2 \times 5, \qquad 180 \times 5 = 2^2 \times 3^2 \times 5^2 = (2\times 3\times 5)^2 = 30^2`,
        answer: "素因数分解は 2²×3²×5、掛ける最小の自然数は 5（30の2乗になる）。"
      },
      keywords: "素数 素因数 素因数分解 自然数 累乗 平方数 約数 倍数"
    },
    {
      id: "math-jh-average-baseline",
      subject: "math",
      level: "middle",
      course: "middle-1",
      unit: "正の数・負の数",
      title: "基準との差（仮の平均）による平均の計算",
      formula: tex`\bar{x} = x_0 + \frac{1}{n}\sum_{i=1}^{n}(x_i - x_0)`,
      summary: "データの近くに基準の値（仮の平均）を定め、各値から基準を引いた正負の差の平均を基準に足すと、元の平均値と一致する。大きな数値の比較や暗算を簡単にできる。",
      conditions: "x_1, …, x_n はデータ値、n はデータの個数（n ≧ 1 の整数）、x_0 は任意に選ぶ基準の値（仮の平均）。",
      steps: [
        {
          text: "データの真ん中付近にある計算しやすい値を基準 x_0（仮の平均）に決める。"
        },
        {
          text: "各データから基準を引いた差 d_i = x_i - x_0 を正負の数で求め、その平均を計算する。",
          math: tex`\bar{d} = \frac{1}{n}\sum_{i=1}^{n}(x_i - x_0) = \frac{1}{n}\sum_{i=1}^{n} x_i - x_0`
        },
        {
          text: "基準 x_0 に差の平均を足すと元のデータの平均値が得られる。",
          math: tex`\bar{x} = x_0 + \bar{d}`
        }
      ],
      example: {
        question: "5人のテストの点数が 78, 84, 77, 86, 80 点のとき、80 点を基準にして平均点を求めよ。",
        math: tex`\text{差：}-2,\, +4,\, -3,\, +6,\, 0 \implies \bar{x} = 80 + \frac{(-2)+4+(-3)+6+0}{5} = 80 + \frac{5}{5} = 81`,
        answer: "81点"
      },
      keywords: "仮の平均 基準との差 正の数 負の数 平均値 比較 暗算 データの平均"
    },
    {
      id: "math-jh-variables",
      subject: "math",
      level: "middle",
      course: "middle-1",
      unit: "文字の式",
      title: "文字式の表し方・代入と式の値",
      formula: tex`a \times b = ab, \quad a \div b = \frac{a}{b}, \quad (-1) \times a = -a`,
      summary: "文字式では乗法記号 × を省き、数を文字の前に書き、同じ文字の積は累乗で表し、除法は分数の形に書く。文字に数を当てはめることを代入、計算して得た結果を式の値という。",
      conditions: "b ≠ 0（除法）。負の数を代入するときは、符号ミスを防ぐため必ずかっこをつけて代入する。",
      steps: [
        {
          text: "積は記号 × を省き、係数（数）を先頭、文字は原則アルファベット順に並べる。1 や -1 の「1」は省略する。",
          math: tex`b \times (-1) \times a \times a = -a^2 b`
        },
        {
          text: "商は ÷ を使わず分数の形にし、かっこのついた多項式の割り算はまとめて分子や分母に置く。",
          math: tex`(x + y) \div 3 = \frac{x + y}{3}`
        },
        {
          text: "式の値を求めるときは、省かれていた × を補い、負の数はかっこをつけて代入してから計算する。"
        }
      ],
      example: {
        question: "a = -3, b = 4 のとき、式 2a² - 3ab の値を求めよ。",
        math: tex`2a^2 - 3ab = 2\times(-3)^2 - 3\times(-3)\times 4 = 2\times 9 + 36 = 18 + 36 = 54`,
        answer: "54"
      },
      keywords: "文字式 文字の式 代入 式の値 乗法の省略 分数 累乗 係数"
    },
    {
      id: "math-jh-linear-expressions",
      subject: "math",
      level: "middle",
      course: "middle-1",
      unit: "文字の式",
      title: "項と係数・一次式の加減と分配法則",
      formula: tex`ax + bx = (a + b)x, \qquad m(ax + b) = amx + bm`,
      summary: "加法だけで表したときの1つひとつのパーツを項、文字に掛けられている数を係数という。同じ文字の項どうしは係数を加減してまとめ、かっこは分配法則で外す。",
      conditions: "a, b, m は定数。かっこの前に負の数があるときは、かっこ内のすべての項の符号が変わることに注意する。",
      steps: [
        {
          text: "分配法則を使ってかっこの外にある数をかっこ内のすべての項に掛ける。",
          math: tex`-2(4x - 7) = (-2)\cdot 4x + (-2)\cdot(-7) = -8x + 14`
        },
        {
          text: "文字を含む項どうし・数の項どうしを集め、係数の和や差を計算して1つの項にまとめる。",
          math: tex`6x - 8x = (6 - 8)x = -2x`
        },
        {
          text: "文字の項と数の項はそれ以上まとめられないため、一次式 ax + b の形で答えとする。"
        }
      ],
      example: {
        question: "3(2x - 5) - 2(4x - 7) を簡単にせよ。",
        math: tex`3(2x - 5) - 2(4x - 7) = 6x - 15 - 8x + 14 = (6 - 8)x + (-15 + 14) = -2x - 1`,
        answer: "-2x - 1"
      },
      keywords: "一次式 項 係数 分配法則 同類項 かっこを外す 文字式の計算"
    },
    {
      id: "math-jh-equations-context",
      subject: "math",
      level: "middle",
      course: "middle-1",
      unit: "文字の式",
      title: "等式・不等式による数量関係の立式",
      formula: tex`A = B, \quad A < B, \quad A \le B, \quad A > B, \quad A \ge B`,
      summary: "文章で与えられた数量のつり合いを等号（＝）で結んだ式が等式、大小関係を不等号（＜, ≦, ＞, ≧）で結んだ式が不等式である。単位をそろえて同じ種類の量どうしを比較する。",
      conditions: "「以上（≧）」「以下（≦）」はその数を含み、「より大きい（＞）」「未満（＜）」はその数を含まない。",
      steps: [
        {
          text: "未知の量や変化する量を文字 x などで表し、代金・道のり・重さなどの単位をすべて統一する。"
        },
        {
          text: "「等しい・同じ・ちょうど」なら等号 =、「以上・以下・未満・より大きい」なら対応する不等号を選ぶ。",
          math: tex`\text{おつり} = \text{出した金額} - \text{代金}`
        },
        {
          text: "左辺と右辺がどちらも同じ単位の量を表しているか確かめ、文章の意味と矛盾がないか点検する。"
        }
      ],
      example: {
        question: "1個 120 円のりんごを x 個買い、1000 円出したときのおつりが 280 円以上になる関係を不等式で表せ。",
        math: tex`1000 - 120x \ge 280`,
        answer: "1000 - 120x ≧ 280（なお、x = 6 のときちょうど 280 円になる）"
      },
      keywords: "等式 不等式 不等号 立式 文章題 以上 以下 未満 数量の関係"
    },
    {
      id: "math-linear-equation",
      subject: "math",
      level: "middle",
      course: "middle-1",
      unit: "方程式",
      title: "等式の性質と一次方程式の解法",
      formula: tex`ax + b = c \iff x = \frac{c - b}{a} \quad (a \neq 0)`,
      summary: "等式の両辺に同じ数を足す・引く・掛ける・（0以外の数で）割っても等式は成り立つ。この性質から生まれる「移項」を使い、文字の項を左辺、数の項を右辺に集めて解を求める。",
      conditions: "a ≠ 0。小数や分数を含む方程式では、両辺に 10 の累乗や分母の最小公倍数を掛けて整数の係数に直すと解きやすい。",
      steps: [
        {
          text: "かっこがあれば分配法則で外し、分数・小数があれば両辺に同じ数を掛けて整数係数にする。"
        },
        {
          text: "等式の性質（両辺への加減）より、項は符号を変えて反対の辺へ移項できる。文字の項を左辺、定数項を右辺に集める。",
          math: tex`ax + b = c \implies ax = c - b`
        },
        {
          text: "両辺を x の係数 a（a ≠ 0）で割って解を求め、元の式に代入して左辺と右辺が一致するか検算する。",
          math: tex`x = \frac{c - b}{a}`
        }
      ],
      example: {
        question: "一次方程式 5x - 7 = 2x + 11 を解け。",
        math: tex`5x - 2x = 11 + 7 \implies 3x = 18 \implies x = 6`,
        answer: "x = 6（検算：左辺 5×6 - 7 = 23、右辺 2×6 + 11 = 23）"
      },
      keywords: "一次方程式 等式の性質 移項 解 検算 方程式の解き方"
    },
    {
      id: "math-proportional-equation",
      subject: "math",
      level: "middle",
      course: "middle-1",
      unit: "方程式",
      title: "比例式（比の等式）の性質",
      formula: tex`a : b = c : d \iff ad = bc`,
      summary: "2つの比が等しいことを表す比例式では、外側の積（外項の積）と内側の積（内項の積）が等しい。比の値を分数でそろえる操作と本質的に同じであり、未知数の計算に広く使える。",
      conditions: "b ≠ 0, d ≠ 0。a : b の比の値は a / b である。",
      steps: [
        {
          text: "比が等しいとは比の値が等しいことなので、比例式を分数の等式に書き換える。",
          math: tex`a : b = c : d \iff \frac{a}{b} = \frac{c}{d}`
        },
        {
          text: "等式の両辺に bd（bd ≠ 0）を掛けて分母を払う。",
          math: tex`\frac{a}{b}\cdot bd = \frac{c}{d}\cdot bd \implies ad = bc`
        },
        {
          text: "得られた一次方程式を解いて未知数を求める。式を含む項があるときはかっこをつけて掛ける。"
        }
      ],
      example: {
        question: "比例式 (x + 2) : 9 = 4 : 3 を解け。",
        math: tex`3(x + 2) = 9 \times 4 \implies 3(x + 2) = 36 \implies x + 2 = 12 \implies x = 10`,
        answer: "x = 10（確認：12 : 9 = 4 : 3）"
      },
      keywords: "比例式 比の値 外項の積 内項の積 比 方程式"
    },
    {
      id: "math-jh-proportion-graph",
      subject: "math",
      level: "middle",
      course: "middle-1",
      unit: "比例・反比例",
      title: "関数・変域と平面座標の表し方",
      formula: tex`P(x,\, y), \qquad x_1 \le x \le x_2 \implies y_{\min} \le y \le y_{\max}`,
      summary: "x の値を決めると y の値がただ1つに決まるとき「y は x の関数である」という。変数がとりうる範囲を不等号で表したものが変域であり、組 (x, y) を座標平面上の点として表す。",
      conditions: "座標軸の交点が原点 O(0, 0)。横軸が x 軸、縦軸が y 軸。端の値を変域に含むときは黒丸（≦, ≧）、含まないときは白丸（＜, ＞）で表す。",
      steps: [
        {
          text: "点 P(x, y) は原点 O から x 軸方向に x、y 軸方向に y だけ移動した位置を表す。"
        },
        {
          text: "x の変域が決まっているとき、その範囲でグラフを描き、グラフがとる y の最小値と最大値を読み取る。",
          math: tex`-3 \le x \le 4 \text{ のとき、端点の } y \text{ の値と増減の向きを確認する}`
        },
        {
          text: "増加する関数では左端で最小・右端で最大、減少する関数では左端で最大・右端で最小になる。"
        }
      ],
      example: {
        question: "関数 y = 2x で、x の変域が -3 ≦ x ≦ 4 のとき、y の変域と両端の点の座標を求めよ。",
        math: tex`x = -3 \Rightarrow y = -6, \quad x = 4 \Rightarrow y = 8 \implies -6 \le y \le 8`,
        answer: "y の変域は -6 ≦ y ≦ 8、両端の座標は (-3, -6) と (4, 8)。"
      },
      keywords: "関数 変数 変域 座標 原点 x軸 y軸 グラフ 象限"
    },
    {
      id: "math-proportion",
      subject: "math",
      level: "middle",
      course: "middle-1",
      unit: "比例・反比例",
      title: "比例の式とグラフ",
      formula: tex`y = ax \quad (a \neq 0), \qquad a = \frac{y}{x}`,
      summary: "x の値が 2 倍、3 倍になると y の値も 2 倍、3 倍になる関係が比例である。商 y/x は常に一定の比例定数 a に等しく、グラフは原点 O(0, 0) と点 (1, a) を通る直線になる。",
      conditions: "比例定数 a は 0 でない定数。a > 0 なら右上がり（第1・第3象限）、a < 0 なら右下がり（第2・第4象限）の直線になる。",
      steps: [
        {
          text: "y が x に比例するとき、比例定数 a を使って y = ax と置ける。"
        },
        {
          text: "対応する 1 組の (x, y)（x ≠ 0）を代入すると、比例定数 a = y / x がただ1つに決まる。",
          math: tex`y = ax \implies a = \frac{y}{x}`
        },
        {
          text: "グラフを描くときは原点 (0, 0) と整数座標の点 (1, a) などを結び、直線で引く。"
        }
      ],
      example: {
        question: "y は x に比例し、x = -4 のとき y = 12 である。y を x の式で表し、x = 5 のときの y の値を求めよ。",
        math: tex`a = \frac{12}{-4} = -3 \implies y = -3x, \qquad x = 5 \text{ のとき } y = -3 \times 5 = -15`,
        answer: "式は y = -3x、x = 5 のとき y = -15。"
      },
      keywords: "比例 比例定数 原点を通る直線 グラフ y=ax 変化と対応"
    },
    {
      id: "math-inverse-proportion",
      subject: "math",
      level: "middle",
      course: "middle-1",
      unit: "比例・反比例",
      title: "反比例の式と双曲線グラフ",
      formula: tex`y = \frac{a}{x} \quad (a \neq 0), \qquad xy = a`,
      summary: "x の値が 2 倍、3 倍になると y の値が 1/2 倍、1/3 倍になる関係が反比例である。積 xy は常に一定の比例定数 a となり、グラフは座標軸と交わらない2つのなめらかな曲線（双曲線）になる。",
      conditions: "a ≠ 0、x ≠ 0。a > 0 ならグラフは第1・第3象限、a < 0 なら第2・第4象限に現れ、原点に関して点対称になる。",
      steps: [
        {
          text: "y が x に反比例するとき、比例定数 a を用いて y = a/x（すなわち xy = a）と表せる。"
        },
        {
          text: "対応する 1 組の (x, y) を掛けて比例定数 a = xy を求める。",
          math: tex`a = x \times y`
        },
        {
          text: "グラフは x = 0 や y = 0 の軸に触れないよう、a の約数になる整数座標を複数とってなめらかに結ぶ。"
        }
      ],
      example: {
        question: "y は x に反比例し、x = 3 のとき y = -8 である。y を x の式で表し、x = -6 のときの y の値を求めよ。",
        math: tex`a = 3 \times (-8) = -24 \implies y = -\frac{24}{x}, \qquad x = -6 \text{ のとき } y = -\frac{24}{-6} = 4`,
        answer: "式は y = -24/x、x = -6 のとき y = 4。"
      },
      keywords: "反比例 双曲線 比例定数 xy=a y=a/x グラフ 変化と対応"
    },
    {
      id: "math-jh-lines-planes",
      subject: "math",
      level: "middle",
      course: "middle-1",
      unit: "平面図形",
      title: "直線・垂直・平行と空間のねじれの位置",
      formula: tex`AB \perp CD, \qquad AB \parallel CD, \qquad d(P,\, l) = PH \ (PH \perp l)`,
      summary: "2点を通る直線は1本に決まり、垂直は ⊥、平行は ∥ で表す。点と直線の距離は垂線の長さで測る。空間では2直線が交わらず平行でもないとき「ねじれの位置」にあるという。",
      conditions: "直線は両方向に限りなく伸び、半直線は片側だけ伸び、線分は両端がある。同一平面上にある2直線は「交わる」か「平行」のどちらかである。",
      steps: [
        {
          text: "点 P から直線 l に垂線 PH を下ろしたとき、線分 PH の長さが点 P と直線 l の最短距離になる。"
        },
        {
          text: "空間の2直線の位置関係は「①交わる」「②平行である」「③ねじれの位置にある」の3種類に分類される。"
        },
        {
          text: "ねじれの位置を探すときは、まず交わる直線と平行な直線をすべて除外すると漏れなく見つけられる。"
        }
      ],
      example: {
        question: "立方体 ABCD-EFGH（上面が ABCD、対応する下面が EFGH）で、辺 AB とねじれの位置にある辺をすべて挙げよ。",
        math: tex`\text{交わる辺：}AD,\, BC,\, AE,\, BF \quad / \quad \text{平行な辺：}DC,\, EF,\, HG`,
        answer: "辺 CG、辺 DH、辺 EH、辺 FG の 4 本。"
      },
      keywords: "直線 半直線 線分 垂直 平行 垂線 距離 ねじれの位置 平面と直線"
    },
    {
      id: "math-jh-plane-transforms",
      subject: "math",
      level: "middle",
      course: "middle-1",
      unit: "平面図形",
      title: "平面図形の移動（平行移動・回転移動・対称移動）",
      formula: tex`AA' \parallel BB' \text{ かつ } AA' = BB' \quad / \quad OA = OA',\, \angle AOA' = \theta \quad / \quad l \perp AA',\, AM = A'M`,
      summary: "図形の形と大きさを変えずに位置だけを変える基本移動は、平行移動・回転移動・対称移動の3つである。どの移動でも対応する辺の長さや角の大きさはすべて保存される。",
      conditions: "回転移動のうち回転角 θ = 180° の特別な場合が点対称移動。対称移動では対称の軸 l が対応点を結ぶ線分の垂直二等分線になる。",
      steps: [
        {
          text: "平行移動では、対応する2点を結ぶ線分がすべて平行で長さも等しくなる。"
        },
        {
          text: "回転移動では、回転の中心 O から対応する2点までの距離が等しく、回転角 ∠AOA' がどの点でも同じ角 θ になる。"
        },
        {
          text: "対称移動では、対称の軸 l が線分 AA' と垂直に交わり、その交点 M は AA' の中点（AM = A'M）になる。"
        }
      ],
      example: {
        question: "中心が O の正六角形 ABCDEF（反時計回り）で、△OAB を点 O を中心に反時計回りに 120° 回転移動するとどの三角形に重なるか。また点 A が直線 l に関して対称移動して点 A' になり、A と l の距離が 4 cm のとき、線分 AA' の長さを求めよ。",
        math: tex`\frac{360^\circ}{6} = 60^\circ \implies 120^\circ = 60^\circ \times 2, \qquad AA' = 4 \times 2 = 8\text{ cm}`,
        answer: "△OCD に重なる。また線分 AA' の長さは 8 cm。"
      },
      keywords: "平行移動 回転移動 対称移動 点対称 対称の軸 回転の中心 平面図形"
    },
    {
      id: "math-jh-basic-construction",
      subject: "math",
      level: "middle",
      course: "middle-1",
      unit: "平面図形",
      title: "基本の作図と等距離の点の集まり",
      formula: tex`PA = PB \iff P \in (\text{線分 }AB\text{ の垂直二等分線}), \qquad d(P,\, OX) = d(P,\, OY) \iff P \in (\angle XOY\text{ の二等分線})`,
      summary: "定規（直線を引く）とコンパス（等しい距離をとる）だけを使う基本作図は、垂直二等分線・角の二等分線・垂線の3つ。それぞれひし形やたこ形の対称性から性質が保証される。",
      conditions: "定規の目盛りや分度器は使わない。2点から等距離なら垂直二等分線、2直線（2辺）から等距離なら角の二等分線を用いる。",
      steps: [
        {
          text: "垂直二等分線：点 A, B を中心に同じ半径の円を描き、2つの交点を結ぶ。線上のどの点 P も PA = PB を満たす。"
        },
        {
          text: "角の二等分線：頂点 O を中心に円を描き2辺との交点 A, B を求め、さらに A, B から同じ半径の円の交点 C を O と結ぶ。"
        },
        {
          text: "垂線：点 P を中心に直線 l と2点で交わる円を描き、その2点の垂直二等分線を引くと P を通り l に垂直な直線が得られる。"
        }
      ],
      example: {
        question: "2点 A, B（AB = 6 cm）から等距離にあり、かつ ∠XOY の2辺 OX, OY からも等距離にある点 P の作図手順と、線分 AB の垂直二等分線と AB の交点 M における AM の長さを答えよ。",
        math: tex`AM = BM = \frac{AB}{2} = \frac{6}{2} = 3\text{ cm}, \qquad \angle PMA = 90^\circ`,
        answer: "線分 AB の垂直二等分線と ∠XOY の二等分線を引き、その交点を P とする。また AM = 3 cm。"
      },
      keywords: "作図 垂直二等分線 角の二等分線 垂線 等距離 コンパス 定規 接線"
    },
    {
      id: "math-sector",
      subject: "math",
      level: "middle",
      course: "middle-1",
      unit: "平面図形",
      title: "円とおうぎ形の弧の長さ・面積",
      formula: tex`l = 2\pi r \times \frac{a}{360}, \qquad S = \pi r^2 \times \frac{a}{360} = \frac{1}{2}lr`,
      summary: "おうぎ形の弧の長さ l と面積 S は、同じ半径 r の円の円周 2πr・面積 πr² に、中心角の割合 a/360 を掛けて求める。中心角がわからなくても弧の長さと半径から S = (1/2)lr で直接求められる。",
      conditions: "r > 0 は半径、a は中心角の度数（0 < a < 360）、π は円周率。",
      steps: [
        {
          text: "同じ半径 r の円では、おうぎ形の弧の長さも面積も中心角 a に比例する。",
          math: tex`\frac{l}{2\pi r} = \frac{S}{\pi r^2} = \frac{a}{360}`
        },
        {
          text: "割合 a/360 を円周 2πr と円の面積 πr² に掛けて、それぞれの公式を得る。",
          math: tex`l = 2\pi r \cdot \frac{a}{360}, \qquad S = \pi r^2 \cdot \frac{a}{360}`
        },
        {
          text: "a/360 = l/(2πr) を面積の式に代入すると、三角形の面積に似た簡潔な式 S = (1/2)lr が導かれる。",
          math: tex`S = \pi r^2 \cdot \frac{l}{2\pi r} = \frac{1}{2}lr`
        }
      ],
      example: {
        question: "半径 6 cm、中心角 120° のおうぎ形の弧の長さ l と面積 S を求めよ。",
        math: tex`l = 2\pi \times 6 \times \frac{120}{360} = 4\pi\text{ cm}, \qquad S = \pi \times 6^2 \times \frac{120}{360} = 12\pi\text{ cm}^2`,
        answer: "弧の長さ 4π cm、面積 12π cm²（確認：(1/2)lr = (1/2)×4π×6 = 12π cm²）。"
      },
      keywords: "おうぎ形 扇形 弧の長さ 面積 中心角 円周率 π 1/2lr"
    },
    {
      id: "math-jh-solid-types",
      subject: "math",
      level: "middle",
      course: "middle-1",
      unit: "空間図形",
      title: "立体の分類と多面体（正多面体）",
      formula: tex`V - E + F = 2`,
      summary: "立体は角柱・円柱・角錐・円錐・球などに分類され、平面だけで囲まれた立体を多面体という。すべての面が合同な正多角形で頂点の集まり方も等しい正多面体は5種類しか存在せず、凸多面体では頂点 V・辺 E・面 F に V - E + F = 2 が成り立つ。",
      conditions: "正多面体は正四面体・正六面体（立方体）・正八面体・正十二面体・正二十面体の5種類のみ。円柱・円錐・球は曲面を含むので多面体ではない。",
      steps: [
        {
          text: "底面が2つで平行かつ合同なら「柱」、底面が1つで頂点に集まれば「錐」と分類する。"
        },
        {
          text: "n角柱は頂点 2n・辺 3n・面 n+2、n角錐は頂点 n+1・辺 2n・面 n+1 となる。",
          math: tex`\text{角柱：}2n - 3n + (n + 2) = 2, \qquad \text{角錐：}(n + 1) - 2n + (n + 1) = 2`
        },
        {
          text: "正多面体では1つの頂点に集まる内角の和が 360° 未満でなければならないため、5種類に限られる。"
        }
      ],
      example: {
        question: "正八面体の頂点の数 V、辺の数 E、面の数 F を求め、V - E + F の値を確かめよ。",
        math: tex`V = 6,\quad E = 12,\quad F = 8 \implies V - E + F = 6 - 12 + 8 = 2`,
        answer: "頂点 6、辺 12、面 8。V - E + F = 2 が成り立つ。"
      },
      keywords: "立体 多面体 正多面体 角柱 角錐 オイラーの多面体定理 頂点 辺 面"
    },
    {
      id: "math-jh-solid-views",
      subject: "math",
      level: "middle",
      course: "middle-1",
      unit: "空間図形",
      title: "見取図・展開図・投影図と回転体",
      formula: tex`\text{立面図（正面）} + \text{平面図（真上）} \implies \text{立体の形と寸法}`,
      summary: "立体を平面に表す方法には見取図・展開図・投影図がある。投影図では正面から見た立面図と真上から見た平面図の2図を組み合わせて立体の形と寸法を特定する。平面図形を1回転させてできる立体を回転体という。",
      conditions: "回転体を軸に垂直な平面で切ると切り口は必ず円になり、軸を含む平面で切ると軸に関して線対称な図形になる。",
      steps: [
        {
          text: "立面図から立体の高さや横幅（側面の輪郭）を読み取り、平面図から底面の形と大きさ（円・多角形など）を読み取る。"
        },
        {
          text: "同じ輪郭に見えても、平面図に中心の点や対角線があるときは円錐や角錐の頂点を表すことに注意する。"
        },
        {
          text: "回転体では、回転軸から最も遠い辺までの距離が底面や断面の半径、軸に沿った長さが高さに対応する。"
        }
      ],
      example: {
        question: "立面図が底辺 6 cm・高さ 8 cm の二等辺三角形、平面図が直径 6 cm で中心に点が打たれた円である立体は何か。また、横 3 cm・縦 5 cm の長方形を縦の辺を軸に1回転させた回転体を答えよ。",
        math: tex`\text{円錐：}r = \frac{6}{2} = 3\text{ cm},\; h = 8\text{ cm} \quad / \quad \text{円柱：}r = 3\text{ cm},\; h = 5\text{ cm}`,
        answer: "投影図の立体は底面の半径 3 cm・高さ 8 cm の円錐。回転体は底面の半径 3 cm・高さ 5 cm の円柱。"
      },
      keywords: "見取図 展開図 投影図 立面図 平面図 回転体 回転軸 空間図形"
    },
    {
      id: "math-prism-volume",
      subject: "math",
      level: "middle",
      course: "middle-1",
      unit: "空間図形",
      title: "角柱・円柱の体積と表面積",
      formula: tex`V = Sh, \qquad S_{\text{表}} = 2S + Lh \quad (\text{円柱：} V = \pi r^2 h,\; S_{\text{表}} = 2\pi r^2 + 2\pi r h)`,
      summary: "角柱や円柱の体積は「底面積 × 高さ」で求まる。側面を展開すると「横＝底面の周の長さ L、縦＝高さ h」の長方形になるため、表面積は底面積の2倍に側面積 Lh を足して求められる。",
      conditions: "S > 0 は底面積、L > 0 は底面の周の長さ、h > 0 は高さ、r > 0 は円柱の底面の半径。",
      steps: [
        {
          text: "底面と同じ図形を高さ h だけまっすぐ積み上げた立体なので、体積は V = Sh となる。",
          math: tex`V = S \times h`
        },
        {
          text: "展開図の側面は1つの大きな長方形にまとまり、横は底面の周の長さ L、縦は高さ h に等しい。",
          math: tex`S_{\text{側}} = Lh \quad (\text{円柱では } L = 2\pi r \implies S_{\text{側}} = 2\pi rh)`
        },
        {
          text: "上下2枚の底面積 2S と側面積 Lh を加えて表面積を求める。",
          math: tex`S_{\text{表}} = 2S + Lh`
        }
      ],
      example: {
        question: "底面の半径が 4 cm、高さが 5 cm の円柱の体積 V と表面積 S_表 を求めよ。",
        math: tex`V = \pi \times 4^2 \times 5 = 80\pi\text{ cm}^3, \qquad S_{\text{表}} = 2(\pi \times 4^2) + (2\pi \times 4)\times 5 = 32\pi + 40\pi = 72\pi\text{ cm}^2`,
        answer: "体積 80π cm³、表面積 72π cm²。"
      },
      keywords: "角柱 円柱 体積 表面積 側面積 底面積 展開図 Sh"
    },
    {
      id: "math-cone-pyramid-volume",
      subject: "math",
      level: "middle",
      course: "middle-1",
      unit: "空間図形",
      title: "角錐・円錐の体積",
      formula: tex`V = \frac{1}{3}Sh \qquad \left(\text{円錐：} V = \frac{1}{3}\pi r^2 h\right)`,
      summary: "角錐や円錐の体積は、底面と高さが等しい角柱や円柱の体積のちょうど 1/3 である。底面の形に応じて底面積 S を求め、高さ h を掛けて 3 で割ることで計算できる。",
      conditions: "S > 0 は底面積、h > 0 は頂点から底面（またはその延長平面）へ下ろした垂線の長さ（高さ）、r > 0 は円錐の底面の半径。母線の長さと高さを混同しないこと。",
      steps: [
        {
          text: "まず底面の形を確認し、三角形・正方形・円などの公式で底面積 S を求める。",
          math: tex`\text{正四角錐（一辺 }a\text{）：} S = a^2, \qquad \text{円錐（半径 }r\text{）：} S = \pi r^2`
        },
        {
          text: "同じ底面・同じ高さの柱の体積 Sh に対し、立方体を合同な3つの四角錐に分割できることなどから、錐の体積はその 1/3 になる。",
          math: tex`V = \frac{1}{3} \times S \times h`
        },
        {
          text: "計算では先に 3 で約分できる因数を見つけてから掛けると、大きな数を扱わずに正確に求められる。"
        }
      ],
      example: {
        question: "(1) 底面の半径 3 cm、高さ 8 cm の円錐の体積 V₁ と、(2) 底面が一辺 6 cm の正方形で高さ 5 cm の正四角錐の体積 V₂ を求めよ。",
        math: tex`V_1 = \frac{1}{3} \times (\pi \times 3^2) \times 8 = 24\pi\text{ cm}^3, \qquad V_2 = \frac{1}{3} \times 6^2 \times 5 = 60\text{ cm}^3`,
        answer: "(1) 24π cm³　(2) 60 cm³"
      },
      keywords: "角錐 円錐 錐の体積 1/3Sh 底面積 高さ 正四角錐 三角錐 空間図形"
    },
    {
      id: "math-sphere-volume-area",
      subject: "math",
      level: "middle",
      course: "middle-1",
      unit: "空間図形",
      title: "球の体積と表面積",
      formula: tex`V = \frac{4}{3}\pi r^3, \qquad S = 4\pi r^2`,
      summary: "半径 r の球の体積は (4/3)πr³、表面積は同じ半径の円の面積 πr² のちょうど 4 倍（4πr²）になる。球がぴったり入る円柱（半径 r、高さ 2r）と比べると、体積も側面積との対応もきれいな比になる。",
      conditions: "r > 0 は球の半径。半球の体積は (2/3)πr³ だが、半球の表面積には切り口の円 πr² を加えて 2πr² + πr² = 3πr² とすることに注意。",
      steps: [
        {
          text: "半径 r の球がぴったり入る円柱（高さ 2r）の体積は V_柱 = πr² × 2r = 2πr³ であり、球の体積はその 2/3 に等しい。",
          math: tex`V = 2\pi r^3 \times \frac{2}{3} = \frac{4}{3}\pi r^3`
        },
        {
          text: "球の表面積は、同じ円柱の側面積 2πr × 2r = 4πr² に等しい（円4枚分）。",
          math: tex`S = 4\pi r^2`
        },
        {
          text: "体積は半径の3乗（単位 cm³）、表面積は半径の2乗（単位 cm²）に比例するので、次元の確認で公式の取り違えを防げる。"
        }
      ],
      example: {
        question: "半径 3 cm の球の体積 V と表面積 S を求めよ。",
        math: tex`V = \frac{4}{3}\pi \times 3^3 = 36\pi\text{ cm}^3, \qquad S = 4\pi \times 3^2 = 36\pi\text{ cm}^2`,
        answer: "体積 36π cm³、表面積 36π cm²。"
      },
      keywords: "球 体積 表面積 4/3πr^3 4πr^2 半球 空間図形"
    },
    {
      id: "math-jh-cone-net",
      subject: "math",
      level: "middle",
      course: "middle-1",
      unit: "空間図形",
      title: "円錐の展開図・側面積と中心角",
      formula: tex`S_{\text{側}} = \pi l r, \qquad S_{\text{表}} = \pi l r + \pi r^2, \qquad a = 360^\circ \times \frac{r}{l}`,
      summary: "円錐の側面を展開すると半径が母線の長さ l のおうぎ形になり、その弧の長さは底面の円周 2πr とぴったり一致する。この関係から、側面のおうぎ形の中心角 a と側面積 πlr を一気に求められる。",
      conditions: "l > r > 0。l は円錐の母線の長さ、r は底面の半径、a は側面を展開したおうぎ形の中心角（度数）。",
      steps: [
        {
          text: "側面のおうぎ形の弧の長さ（半径 l、中心角 a°）が底面の円周 2πr と等しいことから、中心角の割合 a/360 = r/l を導く。",
          math: tex`2\pi l \times \frac{a}{360} = 2\pi r \implies \frac{a}{360} = \frac{r}{l} \implies a = 360^\circ \times \frac{r}{l}`
        },
        {
          text: "おうぎ形の面積の式に割合 a/360 = r/l を代入すると、母線 l が約分されて側面積の公式が得られる。",
          math: tex`S_{\text{側}} = \pi l^2 \times \frac{r}{l} = \pi l r`
        },
        {
          text: "円錐の表面積は側面積 πlr に底面の円の面積 πr² を加えて求める。",
          math: tex`S_{\text{表}} = \pi l r + \pi r^2 = \pi r(l + r)`
        }
      ],
      example: {
        question: "底面の半径 r = 3 cm、母線の長さ l = 9 cm の円錐について、側面を展開したおうぎ形の中心角 a、側面積 S_側、表面積 S_表 を求めよ。",
        math: tex`a = 360^\circ \times \frac{3}{9} = 120^\circ, \quad S_{\text{側}} = \pi \times 9 \times 3 = 27\pi\text{ cm}^2, \quad S_{\text{表}} = 27\pi + \pi \times 3^2 = 36\pi\text{ cm}^2`,
        answer: "中心角 120°、側面積 27π cm²、表面積 36π cm²。"
      },
      keywords: "円錐 展開図 側面積 表面積 母線 中心角 おうぎ形 πlr"
    },
    {
      id: "math-jh-histogram",
      subject: "math",
      level: "middle",
      course: "middle-1",
      unit: "データの活用",
      title: "度数分布表・相対度数と累積相対度数",
      formula: tex`\text{相対度数} = \frac{\text{その階級の度数}}{\text{度数の合計}}, \qquad \text{累積相対度数} = \frac{\text{その階級までの累積度数}}{\text{度数の合計}}`,
      summary: "データを一定の幅の階級に分けて整理した表が度数分布表、柱状グラフにしたものがヒストグラムである。全体に対する割合である相対度数を使うと、人数の異なる集団どうしでも分布を比較できる。",
      conditions: "各階級の相対度数は 0 以上 1 以下で、全階級の相対度数の合計は 1（100%）になる。階級の真ん中の値を階級値という。",
      steps: [
        {
          text: "各階級に入るデータの個数（度数）を数え、合計 N を求める。度数が最も大きい階級の階級値が最頻値（モード）になる。"
        },
        {
          text: "各階級の度数を合計 N で割って相対度数を求め、必要に応じて四捨五入して小数第2位や第3位まで表す。",
          math: tex`f_i = \frac{n_i}{N}, \qquad \sum_{i=1}^{k} f_i = 1`
        },
        {
          text: "最初の階級からその階級までの度数を足し上げた累積度数を N で割ると、全体の中で下位からどれだけの割合か（累積相対度数）がわかる。"
        }
      ],
      example: {
        question: "生徒 40 人の通学時間の度数分布表で、「10分以上15分未満」の階級の度数が 10 人、この階級までの累積度数が 26 人であった。この階級の相対度数と累積相対度数を求めよ。",
        math: tex`\text{相対度数} = \frac{10}{40} = 0.25, \qquad \text{累積相対度数} = \frac{26}{40} = 0.65`,
        answer: "相対度数 0.25、累積相対度数 0.65。"
      },
      keywords: "度数分布表 ヒストグラム 度数 相対度数 累積度数 累積相対度数 階級値 最頻値"
    },
    {
      id: "math-mean",
      subject: "math",
      level: "middle",
      course: "middle-1",
      unit: "データの活用",
      title: "平均値",
      formula: tex`\bar{x}=\frac{1}{n}\sum_{i=1}^{n} x_i`,
      summary: "すべてのデータの値を合計し、データの個数で割って求める代表値。資料全体のならした大きさを表すが、極端に大きい値や小さい値（外れ値）の影響を受けやすい。",
      conditions: "n はデータの個数（n ≧ 1 の整数）、x_1, x_2, …, x_n は各データの値。度数分布表から求めるときは各階級の「階級値 × 度数」の合計を総度数で割る。",
      steps: [
        {
          text: "すべてのデータの値 x_1, x_2, …, x_n を足し合わせて総和を求める。",
          math: tex`S = \sum_{i=1}^{n} x_i = x_1 + x_2 + \cdots + x_n`
        },
        {
          text: "求めた総和 S をデータの個数 n で割る。",
          math: tex`\bar{x} = \frac{S}{n} = \frac{1}{n}\sum_{i=1}^{n} x_i`
        },
        {
          text: "分布に偏りや極端な値がある場合は、中央値や最頻値とも並べて資料の特徴を判断する。"
        }
      ],
      example: {
        question: "5回の小テストの点数が 70, 75, 80, 85, 90 点のとき、平均値を求めよ。",
        math: tex`\bar{x} = \frac{1}{5}(70 + 75 + 80 + 85 + 90) = \frac{400}{5} = 80`,
        answer: "80点"
      },
      keywords: "平均値 代表値 データの活用 合計 個数 シグマ 外れ値"
    },
    {
      id: "math-median",
      subject: "math",
      level: "middle",
      course: "middle-1",
      unit: "データの活用",
      title: "中央値（メジアン）",
      formula: tex`M_e = \begin{cases} x_{\frac{n+1}{2}} & (n\text{が奇数}) \\ \dfrac{x_{\frac{n}{2}} + x_{\frac{n}{2}+1}}{2} & (n\text{が偶数}) \end{cases}`,
      summary: "データを大きさの順に並べたときの中央に位置する代表値。極端に大きな値や小さな値が混じっていても影響を受けにくいため、所得や記録など偏りのあるデータの代表値としてよく使われる。",
      conditions: "x_1 ≦ x_2 ≦ … ≦ x_n は小さい順に並べ替えたデータ、n はデータの個数（n ≧ 1）。",
      steps: [
        {
          text: "まずすべてのデータを小さい順（昇順）に並べ替える。元の並びのまま中央をとらないよう注意する。"
        },
        {
          text: "個数 n が奇数ならちょうど真ん中の (n+1)/2 番目の値が中央値となる。"
        },
        {
          text: "個数 n が偶数なら中央に並ぶ2つの値（n/2 番目と n/2 + 1 番目）の平均値を中央値とする。"
        }
      ],
      example: {
        question: "6つのデータ 22, 12, 40, 15, 25, 18 の中央値を求めよ。",
        math: tex`\text{小さい順：}12,\; 15,\; 18,\; 22,\; 25,\; 40 \implies M_e = \frac{18 + 22}{2} = 20`,
        answer: "20（なお外れ値 40 の影響で平均値は 22 になるが、中央値は 20 のまま安定する）"
      },
      keywords: "中央値 メジアン 代表値 昇順 外れ値 データの活用"
    },
    {
      id: "math-jh-empirical-frequency",
      subject: "math",
      level: "middle",
      course: "middle-1",
      unit: "データの活用",
      title: "多数回の実験と相対度数による確率の見積もり",
      formula: tex`p \approx \frac{r}{n} \quad (n \text{ が十分大きいとき})`,
      summary: "画びょうの向きのようにどの結果が同じ程度に起こるとは限らない現象でも、同じ実験を多数回くり返すとある事柄が起こる相対度数は一定の値に近づく。この値をその事柄の起こりやすさ（確率）とみなせる。",
      conditions: "n は実験を行った総回数、r は着目する事柄が起こった回数。試行回数 n が小さいうちはばらつきが大きく、n を大きくするほど相対度数の変動が小さくなる。",
      steps: [
        {
          text: "同じ条件で実験を n 回くり返し、着目する事柄が起こった回数 r を記録する。"
        },
        {
          text: "回数が増えるごとの相対度数 r/n を計算し、折れ線グラフなどで値の変化のしかたを観察する。",
          math: tex`\text{相対度数} = \frac{\text{起こった回数 }r}{\text{実験の回数 }n}`
        },
        {
          text: "試行回数 n が十分大きくなったときに相対度数が安定して近づく値を、その事柄の確率の見積もりとする。"
        }
      ],
      example: {
        question: "画びょうを 500 回投げたところ、針が上向きになったのは 315 回であった。この実験から針が上向きになる確率を見積もれ。",
        math: tex`p \approx \frac{315}{500} = 0.63`,
        answer: "約 0.63（およそ 63% の確率で上向きになると見積もれる）"
      },
      keywords: "相対度数 統計的確率 実験 試行回数 画びょう 大数の法則 データの活用"
    },

    // ==================== 中2（19項目） ====================
    {
      id: "math-jh-monomial",
      subject: "math",
      level: "middle",
      course: "middle-2",
      unit: "式の計算",
      title: "単項式・多項式の加減と単項式の乗除",
      formula: tex`a x^m \cdot b x^n = ab x^{m+n}, \qquad \frac{a x^m}{b x^n} = \frac{a}{b} x^{m-n}`,
      summary: "多項式の加減は文字の部分が全く同じ同類項どうしを係数でまとめる。単項式の乗除は係数どうし・文字どうしをそれぞれ計算し、わり算は1つの分数の形にして約分すると確実である。",
      conditions: "割り算の分母は 0 でない。単項式の次数は掛け合わされている文字の個数、多項式の次数は各項の次数のうち最も大きいもの。",
      steps: [
        {
          text: "多項式の加法・減法ではかっこを外し、文字と指数が完全に一致する同類項どうしをまとめる。",
          math: tex`(3x^2 - 2x) - (x^2 - 5x) = 2x^2 + 3x`
        },
        {
          text: "単項式の乗法は係数どうしの積と、同じ文字どうしの指数法則による積を組み合わせる。"
        },
        {
          text: "単項式の乗除が混じる式は、割る式を分母に置いた1つの分数にまとめ、符号・数・文字の順に約分する。"
        }
      ],
      example: {
        question: "6x²y × (-4xy²) ÷ (8x²y) を計算せよ。",
        math: tex`\frac{6x^2 y \times (-4xy^2)}{8x^2 y} = \frac{-24x^3 y^3}{8x^2 y} = -3xy^2`,
        answer: "-3xy²"
      },
      keywords: "単項式 多項式 同類項 次数 係数 乗除 式の計算 指数"
    },
    {
      id: "math-jh-algebra-reasons",
      subject: "math",
      level: "middle",
      course: "middle-2",
      unit: "式の計算",
      title: "文字式による数の性質の説明と等式の変形",
      formula: tex`\text{偶数：}2n,\quad \text{奇数：}2n+1,\quad \text{2けたの自然数：}10a + b`,
      summary: "整数を文字で表して式を計算し「整数 × (整数式)」の形に整理すると、すべての整数に成り立つ性質を証明できる。また等式の性質を使って、指定された文字が「文字 ＝ …」の形になるよう変形する操作を等式の変形という。",
      conditions: "文字による説明では「n を整数とする」「a は 1〜9 の整数、b は 0〜9 の整数」のように文字の範囲を明記する。等式の変形では 0 以外の数・文字で割る。",
      steps: [
        {
          text: "説明したい数の特徴を文字で表す（例：連続する3つの整数は n-1, n, n+1 と置くと和が 3n になり見通しがよい）。",
          math: tex`(n - 1) + n + (n + 1) = 3n`
        },
        {
          text: "結論に合わせて共通因数でくくり、「かっこ内が整数なので全体の倍数になる」と理由を結ぶ。"
        },
        {
          text: "等式の変形では、目標の文字を含む項だけを左辺に残し、分母払い・移項・係数での割り算の順に整理する。"
        }
      ],
      example: {
        question: "台形の面積の公式 S = (1/2)(a + b)h を、a について解け。",
        math: tex`2S = (a + b)h \implies a + b = \frac{2S}{h} \implies a = \frac{2S}{h} - b`,
        answer: "a = 2S/h - b（または a = (2S - bh)/h）"
      },
      keywords: "文字式の説明 偶数 奇数 連続する整数 2けたの数 等式の変形 解く"
    },
    {
      id: "math-simultaneous-equations",
      subject: "math",
      level: "middle",
      course: "middle-2",
      unit: "連立方程式",
      title: "連立二元一次方程式の解法（加減法・代入法）",
      formula: tex`\begin{cases} a_1 x + b_1 y = c_1 \\ a_2 x + b_2 y = c_2 \end{cases}`,
      summary: "2つの文字を含む2本の方程式を同時に満たす組 (x, y) を求める。1つの文字を消去して既習の一次方程式に帰着させることが基本方針であり、係数をそろえて足し引きする「加減法」と、一方の式を他方に代入する「代入法」がある。",
      conditions: "a_1 b_2 - a_2 b_1 ≠ 0 のとき解がただ1組に決まる。求めた解は必ず両方の方程式に代入して検算する。",
      steps: [
        {
          text: "加減法：消去したい文字の係数の絶対値がそろうよう各式を何倍かし、両辺を足すか引いて1文字を消去する。"
        },
        {
          text: "代入法：一方の式が y = … や x = … の形（またはすぐ変形できる形）のとき、もう一方の式にそのまま代入して1文字を消去する。"
        },
        {
          text: "得られた一次方程式から1つ目の文字を求め、簡単な方の元の式に代入して残りの文字を求める。"
        }
      ],
      example: {
        question: "連立方程式 2x + 3y = 13、x - y = -1 を解け。",
        math: tex`y = x + 1 \text{ を代入：} 2x + 3(x + 1) = 13 \implies 5x = 10 \implies x = 2,\; y = 3`,
        answer: "(x, y) = (2, 3)（検算：2×2+3×3 = 13、2-3 = -1）"
      },
      keywords: "連立方程式 二元一次方程式 加減法 代入法 文字の消去 連立の解"
    },
    {
      id: "math-jh-simultaneous-context",
      subject: "math",
      level: "middle",
      course: "middle-2",
      unit: "連立方程式",
      title: "連立方程式の文章題への利用",
      formula: tex`\begin{cases} x + y = N \\ p x + q y = T \end{cases}`,
      summary: "未知の数量が2種類ある文章題では、それらを x, y と置き、問題文から独立した2つの等式を立てて連立方程式を解く。個数と代金、道のりと時間、割合（増減・食塩水）などが代表例である。",
      conditions: "求めた解 (x, y) が問題の意味に合っているか（自然数か、範囲内か、正の値か）を最後に必ず確認する。",
      steps: [
        {
          text: "求めたい2つの数量をそれぞれ x, y と明確に定義し、単位（個・円・km・分など）をそろえる。"
        },
        {
          text: "合計の個数・合計の代金・合計の時間など、問題文に含まれる2つの等量関係を式に表す。"
        },
        {
          text: "連立方程式を解き、得られた値が問題の条件に適しているかを確認して単位つきで答える。"
        }
      ],
      example: {
        question: "1個 120 円のみかんと 1個 180 円のりんごを合わせて 10 個買い、代金の合計が 1440 円であった。それぞれ何個買ったか。",
        math: tex`\begin{cases} x + y = 10 \\ 120x + 180y = 1440 \end{cases} \implies \begin{cases} 2x + 2y = 20 \\ 2x + 3y = 24 \end{cases} \implies y = 4,\; x = 6`,
        answer: "みかん 6 個、りんご 4 個（確認：120×6 + 180×4 = 720 + 720 = 1440 円）。"
      },
      keywords: "連立方程式 文章題 代金 速さ 道のり 割合 食塩水 立式"
    },
    {
      id: "math-line",
      subject: "math",
      level: "middle",
      course: "middle-2",
      unit: "一次関数",
      title: "一次関数の式・傾き・切片・変化の割合",
      formula: tex`y = ax + b, \qquad a = \frac{y\text{の増加量}}{x\text{の増加量}} = \frac{y_2 - y_1}{x_2 - x_1}`,
      summary: "y が x の一次式 y = ax + b で表される関数を一次関数という。グラフは y = ax の直線を y 軸方向に b だけ平行移動した直線で、a を傾き（変化の割合）、b を切片（y 軸との交点の y 座標）という。",
      conditions: "a ≠ 0。一次関数ではどの区間でも変化の割合は常に一定で傾き a に等しい。平行な2直線は傾き a が等しい。",
      steps: [
        {
          text: "x が x_1 から x_2 へ変化するとき、y の増加量 (ax_2+b)-(ax_1+b) = a(x_2-x_1) より変化の割合は常に a になる。",
          math: tex`\frac{(ax_2 + b) - (ax_1 + b)}{x_2 - x_1} = \frac{a(x_2 - x_1)}{x_2 - x_1} = a`
        },
        {
          text: "2点 (x_1, y_1), (x_2, y_2) が与えられたら、まず傾き a = (y_2 - y_1)/(x_2 - x_1) を求める。"
        },
        {
          text: "求めた傾き a と1点の座標を y = ax + b に代入して切片 b を決め、直線の式を完成させる。"
        }
      ],
      example: {
        question: "2点 (1, 5) と (4, 11) を通る直線の式（一次関数）を求めよ。",
        math: tex`a = \frac{11 - 5}{4 - 1} = \frac{6}{3} = 2, \qquad 5 = 2\times 1 + b \implies b = 3 \implies y = 2x + 3`,
        answer: "y = 2x + 3"
      },
      keywords: "一次関数 傾き 切片 変化の割合 直線の式 2点を通る直線 平行 y=ax+b"
    },
    {
      id: "math-jh-linear-model",
      subject: "math",
      level: "middle",
      course: "middle-2",
      unit: "一次関数",
      title: "一次関数による事象のモデル化と予測",
      formula: tex`y = (\text{単位あたりの変化量}) \cdot x + (\text{初期値})`,
      summary: "一定の割合で増減する身のまわりの現象（給水・ろうそくの燃焼・料金プラン・等速の移動など）は、初期値を切片 b、1単位あたりの変化量を傾き a とする一次関数 y = ax + b で表して未来の値を予測できる。",
      conditions: "事象の条件に合わせて x の変域（例：空になるまで、満水になるまで）を設定する。動点問題では辺ごとに式が切り替わる。",
      steps: [
        {
          text: "スタート時（x = 0）の値を切片 b、x が 1 増えるごとの変化量を傾き a として読み取る。"
        },
        {
          text: "立式した y = ax + b のグラフを描き、2つのプランの比較などは交点（同じ値になる時刻・量）に注目する。",
          math: tex`y_1 = y_2 \text{ となる } x \text{ の前後で大小が逆転する}`
        },
        {
          text: "目標の y や x を代入して予測値を計算し、変域の中に収まっているかを確認する。"
        }
      ],
      example: {
        question: "はじめに 12 L の水が入っている水槽に、毎分 3 L ずつ給水する。x 分後の水量を y L として y を x の式で表し、水量が 30 L になるのは何分後か求めよ。",
        math: tex`y = 3x + 12, \qquad 3x + 12 = 30 \implies 3x = 18 \implies x = 6`,
        answer: "式は y = 3x + 12、30 L になるのは 6 分後。"
      },
      keywords: "一次関数 利用 モデル化 初期値 切片 動点 料金比較 水槽 予測"
    },
    {
      id: "math-jh-line-system",
      subject: "math",
      level: "middle",
      course: "middle-2",
      unit: "一次関数",
      title: "二元一次方程式のグラフと2直線の交点",
      formula: tex`ax + by = c \iff y = -\frac{a}{b}x + \frac{c}{b} \ (b \neq 0)`,
      summary: "二元一次方程式 ax + by = c の解 (x, y) をすべて座標平面上にプロットすると直線になる。2つの直線の交点の座標は、それら2つの方程式を連立させて求めた解 (x, y) と完全に一致する。",
      conditions: "b = 0 のときは x = c/a（y 軸に平行な直線）、a = 0 のときは y = c/b（x 軸に平行な直線）を表す。",
      steps: [
        {
          text: "二元一次方程式を y について解くと一次関数 y = mx + n の形になり、傾きと切片から直線を描ける。切片が分数のときは整数座標を2点見つけて結ぶ。"
        },
        {
          text: "2直線が点 P(p, q) で交わるとき、点 P は両方の直線上にあるので、2つの方程式を同時に満たす。",
          math: tex`\text{2直線の交点 }(p,\, q) \iff \text{連立方程式の解 }(x,\, y) = (p,\, q)`
        },
        {
          text: "グラフから交点のおおよその位置を確認し、正確な座標は連立方程式を解いて求める。"
        }
      ],
      example: {
        question: "2直線 y = 2x - 1 と y = -x + 5 の交点の座標を求めよ。",
        math: tex`2x - 1 = -x + 5 \implies 3x = 6 \implies x = 2, \qquad y = 2\times 2 - 1 = 3`,
        answer: "(2, 3)"
      },
      keywords: "二元一次方程式 グラフ 交点 連立方程式 直線 x=k y=k 一次関数"
    },
    {
      id: "math-jh-parallel-angles",
      subject: "math",
      level: "middle",
      course: "middle-2",
      unit: "図形の合同・証明",
      title: "平行線と角・三角形の内角と外角",
      formula: tex`l \parallel m \iff \text{同位角が等しい} \iff \text{錯角が等しい}, \qquad \angle A + \angle B + \angle C = 180^\circ`,
      summary: "対頂角は常に等しく、2直線が平行であることは同位角または錯角が等しいことと同値である。この性質から三角形の内角の和が 180° であることや、外角が隣り合わない2つの内角の和に等しいことが証明できる。",
      conditions: "同位角・錯角が等しくなるのは2直線が平行なときに限る（対頂角は平行でなくても常に等しい）。",
      steps: [
        {
          text: "三角形 ABC の頂点 C を通り辺 AB に平行な直線を引くと、平行線の錯角と同位角が一直線（180°）に並ぶ。",
          math: tex`\angle A + \angle B + \angle C = 180^\circ`
        },
        {
          text: "辺 BC を延長した外角は 180° - ∠C なので、隣り合わない2つの内角の和と等しい（スリッパの法則）。",
          math: tex`\angle C\text{の外角} = \angle A + \angle B`
        },
        {
          text: "折れ線の角を求めるときは、折れ目の頂点を通る平行線を補助線として引くと錯角・同位角に分解できる。"
        }
      ],
      example: {
        question: "三角形 ABC で ∠A = 65°、∠B = 50° のとき、頂点 C における外角と内角 ∠C を求めよ。",
        math: tex`\angle C\text{の外角} = 65^\circ + 50^\circ = 115^\circ, \qquad \angle C = 180^\circ - 115^\circ = 65^\circ`,
        answer: "外角 115°、内角 ∠C = 65°。"
      },
      keywords: "対頂角 同位角 錯角 平行線 三角形の内角の和 外角 補助線 角度"
    },
    {
      id: "math-polygon-angles",
      subject: "math",
      level: "middle",
      course: "middle-2",
      unit: "図形の合同・証明",
      title: "多角形の内角の和と外角の和",
      formula: tex`\text{内角の和} = 180^\circ \times (n - 2), \qquad \text{外角の和} = 360^\circ`,
      summary: "n角形の1つの頂点から対角線を引くと (n - 2) 個の三角形に分割できるため、内角の和は 180°×(n - 2) になる。一方、外角の和は辺の数 n によらずいつでも 360° である。",
      conditions: "n は 3 以上の整数（凸多角形）。正n角形ではすべての内角・外角が等しいので、1つの外角は 360°/n、1つの内角は 180° - 360°/n で素早く求められる。",
      steps: [
        {
          text: "n角形の1つの頂点から引ける対角線は (n - 3) 本で、これにより多角形は (n - 2) 個の三角形に分かれる。",
          math: tex`\text{内角の和} = 180^\circ \times (n - 2)`
        },
        {
          text: "各頂点における「内角＋外角」は 180° なので、n 個の頂点全部の合計は 180°n になる。"
        },
        {
          text: "全体の和 180°n から内角の和 180°(n - 2) を引くと、n が消えて外角の和 360° が導かれる。",
          math: tex`\text{外角の和} = 180^\circ n - 180^\circ(n - 2) = 360^\circ`
        }
      ],
      example: {
        question: "正八角形の内角の和、1つの内角の大きさ、1つの外角の大きさを求めよ。",
        math: tex`180^\circ \times (8 - 2) = 1080^\circ, \quad \text{1つの外角} = \frac{360^\circ}{8} = 45^\circ, \quad \text{1つの内角} = 180^\circ - 45^\circ = 135^\circ`,
        answer: "内角の和 1080°、1つの内角 135°、1つの外角 45°。"
      },
      keywords: "多角形 内角の和 外角の和 正多角形 対角線 180(n-2) 360"
    },
    {
      id: "math-jh-congruence-proof",
      subject: "math",
      level: "middle",
      course: "middle-2",
      unit: "図形の合同・証明",
      title: "三角形の合同条件と証明の進め方",
      formula: tex`\triangle ABC \equiv \triangle DEF \iff (\text{3辺} / \text{2辺とその間の角} / \text{1辺とその両端の角がそれぞれ等しい})`,
      summary: "2つの三角形がぴったり重なる（合同 ≡）ことは、3つの合同条件のいずれか1つを示せば証明できる。証明では仮定・図形の性質を根拠として論理的につなぎ、対応する頂点の順をそろえて結論を導く。",
      conditions: "合同な図形では対応する辺の長さと対応する角の大きさがそれぞれ等しい。「2組の辺と間でない角」や「3組の角」は合同条件にならない。",
      steps: [
        {
          text: "仮定と結論を整理し、辺の長さや角の等しさを示すために使えそうな2つの三角形を選ぶ。"
        },
        {
          text: "仮定・共通な辺や角・対頂角・平行線の錯角や同位角などから、3つの合同条件のうち1つを満たす3組の等式を根拠つきで述べる。",
          math: tex`\text{(1) 3組の辺} \quad \text{(2) 2組の辺とその間の角} \quad \text{(3) 1組の辺とその両端の角}`
        },
        {
          text: "対応する頂点の順に △ABC ≡ △DEF と書き、「合同な図形の対応する辺（角）は等しい」と結論へつなぐ。"
        }
      ],
      example: {
        question: "2つの線分 AB, CD がそれぞれの中点 O で交わるとき、AC = BD を証明せよ。",
        math: tex`OA = OB,\; OC = OD,\; \angle AOC = \angle BOD\text{（対頂角）} \implies \triangle AOC \equiv \triangle BOD \implies AC = BD`,
        answer: "△AOC と △BOD で、仮定より OA = OB、OC = OD、対頂角より ∠AOC = ∠BOD。2組の辺とその間の角がそれぞれ等しいので △AOC ≡ △BOD。よって対応する辺が等しく AC = BD。"
      },
      keywords: "合同 合同条件 証明 仮定 結論 根拠 対応する頂点 ≡ SSS SAS ASA"
    },
    {
      id: "math-jh-isosceles-right",
      subject: "math",
      level: "middle",
      course: "middle-2",
      unit: "図形の合同・証明",
      title: "二等辺三角形・直角三角形の性質と合同条件",
      formula: tex`AB = AC \iff \angle B = \angle C, \qquad \text{直角三角形の合同：斜辺と1鋭角} \text{ または } \text{斜辺と他の1辺}`,
      summary: "2辺が等しい二等辺三角形は底角が等しく、頂角の二等分線は底辺を垂直に2等分する。また直角三角形には一般の合同条件に加えて、斜辺を使う2つの特別な合同条件がある。",
      conditions: "「2つの角が等しい三角形は二等辺三角形である」という逆も成り立つ。正三角形はすべての角が 60° の特別な二等辺三角形である。",
      steps: [
        {
          text: "二等辺三角形 ABC（AB = AC）で頂角の二等分線 AD を引くと、2組の辺とその間の角より △ABD ≡ △ACD となり、∠B = ∠C、BD = CD、AD ⊥ BC が示される。"
        },
        {
          text: "直角三角形では1角が 90° と決まっているため、斜辺と1つの鋭角が等しければ残りの鋭角も等しくなり合同になる。",
          math: tex`\angle C = \angle F = 90^\circ,\; AB = DE,\; \angle A = \angle D \implies \triangle ABC \equiv \triangle DEF`
        },
        {
          text: "斜辺と他の1辺が等しいときは、等しい辺を重ねると二等辺三角形ができて底角が等しくなることから合同が示される。"
        }
      ],
      example: {
        question: "AB = AC で頂角 ∠A = 40° の二等辺三角形 ABC の底角 ∠B の大きさを求めよ。",
        math: tex`\angle B = \angle C = \frac{180^\circ - 40^\circ}{2} = \frac{140^\circ}{2} = 70^\circ`,
        answer: "∠B = 70°"
      },
      keywords: "二等辺三角形 頂角 底角 垂直二等分線 正三角形 直角三角形 合同条件 斜辺"
    },
    {
      id: "math-jh-parallelogram",
      subject: "math",
      level: "middle",
      course: "middle-2",
      unit: "図形の合同・証明",
      title: "平行四辺形の性質と成立条件（5条件）",
      formula: tex`AB \parallel DC \text{ かつ } AD \parallel BC \iff AB = DC,\, AD = BC \iff AO = CO,\, BO = DO`,
      summary: "2組の対辺がそれぞれ平行な四角形が平行四辺形である。平行四辺形では「2組の対辺・対角がそれぞれ等しい」「対角線がそれぞれの中点で交わる」性質が成り立ち、5つの成立条件のいずれか1つを示せば平行四辺形と判定できる。",
      conditions: "平行四辺形になる5条件：①2組の対辺が平行（定義）、②2組の対辺が等しい、③2組の対角が等しい、④対角線がそれぞれの中点で交わる、⑤1組の対辺が平行で長さが等しい。",
      steps: [
        {
          text: "対角線 AC を引くと平行線の錯角と共通辺から △ABC ≡ △CDA が示され、対辺 AB = CD, AD = CB と対角 ∠B = ∠D が等しいことが導かれる。"
        },
        {
          text: "2本の対角線の交点を O とすると △OAB ≡ △OCD となり、対角線が互いに中点で交わる（OA = OC, OB = OD）ことがわかる。"
        },
        {
          text: "四角形が平行四辺形であることを証明するときは、与えられた情報に最も近い5条件の1つを狙って示す。"
        }
      ],
      example: {
        question: "平行四辺形 ABCD で ∠A = 68°、対角線の交点 O について AO = 5 cm、BD = 14 cm のとき、∠C、∠B、AC、BO を求めよ。",
        math: tex`\angle C = 68^\circ,\quad \angle B = 180^\circ - 68^\circ = 112^\circ,\quad AC = 5\times 2 = 10\text{ cm},\quad BO = \frac{14}{2} = 7\text{ cm}`,
        answer: "∠C = 68°、∠B = 112°、AC = 10 cm、BO = 7 cm。"
      },
      keywords: "平行四辺形 対辺 対角 対角線 成立条件 5条件 性質 証明"
    },
    {
      id: "math-jh-special-quadrilaterals",
      subject: "math",
      level: "middle",
      course: "middle-2",
      unit: "図形の合同・証明",
      title: "長方形・ひし形・正方形の定義と対角線の性質",
      formula: tex`\text{長方形：}AC = BD, \qquad \text{ひし形：}AC \perp BD, \qquad \text{正方形：}AC = BD \text{ かつ } AC \perp BD`,
      summary: "長方形（4角が等しい）、ひし形（4辺が等しい）、正方形（4角も4辺も等しい）はいずれも特別な平行四辺形である。平行四辺形の対角線が中点で交わる性質に「等しい長さ」「垂直に交わる」が加わる点が重要である。",
      conditions: "包含関係は「平行四辺形 ⊃ 長方形・ひし形 ⊃ 正方形」。ひし形や正方形は対角線が直交するため、面積が (対角線 × 対角線) ÷ 2 で求まる。",
      steps: [
        {
          text: "長方形は4つの角がすべて 90° の平行四辺形であり、△ABC ≡ △DCB から対角線の長さが等しい（AC = BD）ことが導かれる。"
        },
        {
          text: "ひし形は4つの辺がすべて等しい平行四辺形であり、二等辺三角形の性質から対角線が垂直に交わる（AC ⊥ BD）ことが導かれる。"
        },
        {
          text: "正方形は長方形とひし形の両方の性質を併せもつため、対角線は長さが等しく、垂直に中点で交わる。"
        }
      ],
      example: {
        question: "対角線の長さが 8 cm と 6 cm のひし形 ABCD の面積を求めよ。",
        math: tex`S = \frac{1}{2} \times AC \times BD = \frac{1}{2} \times 8 \times 6 = 24\text{ cm}^2`,
        answer: "24 cm²（対角線が垂直に交わるため、長方形の半分の面積になる）"
      },
      keywords: "長方形 ひし形 正方形 対角線 特別な平行四辺形 垂直 等しい 面積"
    },
    {
      id: "math-jh-equal-area",
      subject: "math",
      level: "middle",
      course: "middle-2",
      unit: "図形の合同・証明",
      title: "平行線と面積（等積変形）",
      formula: tex`l \parallel m \implies \triangle ABC = \triangle A'BC`,
      summary: "2本の平行線の間ではどこで測っても距離（高さ）が等しいため、底辺を共有しもう1つの頂点が底辺に平行な直線上にある三角形はすべて面積が等しい。これを利用して多角形の形を面積を変えずに直す操作を等積変形という。",
      conditions: "点 A, A' が直線 BC に平行な直線 l 上にあるとき、底辺 BC と高さ h が共通なので面積 (1/2)×BC×h が一致する。",
      steps: [
        {
          text: "底辺 BC を固定し、頂点 A を通る BC との平行線 l 上で点 A を動かしても三角形の高さは変わらない。",
          math: tex`\triangle ABC = \frac{1}{2} \cdot BC \cdot h = \triangle A'BC`
        },
        {
          text: "台形 ABCD（AD ∥ BC）では △ABC = △DBC であり、共通の △OBC を引くと左右の三角形 △OAB = △ODC が等しいことも導ける。"
        },
        {
          text: "四角形を面積の等しい三角形に直すには、対角線を1本引き、それに平行な線を頂点から引いて底辺の延長と交わらせる。"
        }
      ],
      example: {
        question: "AD ∥ BC の台形 ABCD で対角線の交点を O とする。△ABC の面積が 28 cm²、△OBC の面積が 18 cm² のとき、△ODC の面積を求めよ。",
        math: tex`\triangle DBC = \triangle ABC = 28\text{ cm}^2 \implies \triangle ODC = \triangle DBC - \triangle OBC = 28 - 18 = 10\text{ cm}^2`,
        answer: "10 cm²"
      },
      keywords: "平行線と面積 等積変形 底辺共通 台形 対角線 三角形の面積"
    },
    {
      id: "math-jh-probability-tree",
      subject: "math",
      level: "middle",
      course: "middle-2",
      unit: "場合の数・確率",
      title: "樹形図と表による場合の数の数え上げ",
      formula: tex`\text{並べる（順序あり）：} n(n-1), \qquad \text{選ぶ（順序なし）：} \frac{n(n-1)}{2}`,
      summary: "確率を正確に求めるには、起こりうるすべての結果を漏れなく重複なく数え上げる必要がある。2つの試行なら表、3つ以上や条件つきの試行なら樹形図を使い、順序を区別するかしないかを最初に確認する。",
      conditions: "「同時に2個取り出す」など順序を区別しない組合せでは、同じペアを重複して数えないよう小さい番号から順に枝を伸ばす。",
      steps: [
        {
          text: "同じ色の玉が複数ある場合でも、同様に確からしくするために玉に番号 (1, 2, 3, …) をつけて区別して数える。"
        },
        {
          text: "2つのさいころや2回の試行は縦横の表、カードを順に並べたり3枚の硬貨を投げたりするときは樹形図を描く。"
        },
        {
          text: "順序を問わない「同時に2個選ぶ」場合は、並べた数から重複（2通りずつ）を除いて数える。",
          math: tex`4\text{枚から2枚同時に選ぶ：}\frac{4 \times 3}{2} = 6\text{ 通り}`
        }
      ],
      example: {
        question: "1, 2, 3, 4 の数字が書かれた4枚のカードから同時に2枚引くとき、数の和が 5 になる確率を求めよ。",
        math: tex`\text{全組合せ：}\{1,2\},\,\{1,3\},\,\{1,4\},\,\{2,3\},\,\{2,4\},\,\{3,4\}\ (6\text{通り}), \quad \text{和が5：}\{1,4\},\,\{2,3\}\ (2\text{通り}) \implies P = \frac{2}{6} = \frac{1}{3}`,
        answer: "1/3"
      },
      keywords: "樹形図 表 場合の数 数え上げ 組合せ 順列 同時に取り出す 同様に確からしい"
    },
    {
      id: "math-probability",
      subject: "math",
      level: "middle",
      course: "middle-2",
      unit: "場合の数・確率",
      title: "確率の定義（同様に確からしい場合）",
      formula: tex`P(A) = \frac{a}{n} \qquad (0 \le P(A) \le 1)`,
      summary: "起こりうるすべての結果が n 通りあり、そのどれが起こることも「同様に確からしい」とき、事柄 A が起こる場合の数 a を全体 n で割った割合 a/n を A の起こる確率という。",
      conditions: "どの1通りも同じ起こりやすさ（同様に確からしい）であることが前提。決して起こらない事柄の確率は 0、必ず起こる事柄の確率は 1 である。",
      steps: [
        {
          text: "起こりうるすべての結果が同じ起こりやすさになるよう単位をそろえ（例：大小のさいころを区別）、全場合の数 n を数える。"
        },
        {
          text: "そのうち条件 A を満たす場合の数 a を表や樹形図で正確に数える。"
        },
        {
          text: "分数 a/n をつくり、既約分数（これ以上約分できない分数）で表す。",
          math: tex`P(A) = \frac{a}{n}`
        }
      ],
      example: {
        question: "大小2つのさいころを同時に投げるとき、出る目の和が 7 になる確率を求めよ。",
        math: tex`n = 6 \times 6 = 36, \quad a = 6\text{通り}\big((1,6),(2,5),(3,4),(4,3),(5,2),(6,1)\big) \implies P = \frac{6}{36} = \frac{1}{6}`,
        answer: "1/6"
      },
      keywords: "確率 同様に確からしい 場合の数 さいころ 分数 P(A) a/n"
    },
    {
      id: "math-jh-probability-complement",
      subject: "math",
      level: "middle",
      course: "middle-2",
      unit: "場合の数・確率",
      title: "起こらない確率（余事象）と「少なくとも1つ」",
      formula: tex`P(\text{Aが起こらない}) = 1 - P(A)`,
      summary: "事柄 A が起こる確率と起こらない確率の和は必ず 1 である。「少なくとも1つは〜」のように直接数えると場合分けが多い問題は、反対の「1つも〜ない」確率を求めて 1 から引くと簡単に解ける。",
      conditions: "0 ≦ P(A) ≦ 1。「少なくとも1枚が表」の反対は「すべて裏」、「少なくとも1人が当たる」の反対は「全員はずれる」である。",
      steps: [
        {
          text: "事柄 A が起こる場合の数 a と起こらない場合の数 n - a の和は全体 n に等しい。",
          math: tex`\frac{a}{n} + \frac{n - a}{n} = 1 \implies P(\text{起こらない}) = 1 - P(A)`
        },
        {
          text: "「少なくとも1つ〜」を見たら、否定（すべて〜でない）の確率を先に計算する。"
        },
        {
          text: "1 から否定の確率を引いて答えを求める。"
        }
      ],
      example: {
        question: "10円硬貨を3枚同時に投げるとき、少なくとも1枚は表が出る確率を求めよ。",
        math: tex`P(\text{すべて裏}) = \frac{1}{2^3} = \frac{1}{8} \implies P(\text{少なくとも1枚は表}) = 1 - \frac{1}{8} = \frac{7}{8}`,
        answer: "7/8"
      },
      keywords: "余事象 起こらない確率 少なくとも1つ 1-p 否定 硬貨 確率"
    },
    {
      id: "math-quartile-range",
      subject: "math",
      level: "middle",
      course: "middle-2",
      unit: "データの活用",
      title: "四分位数と四分位範囲",
      formula: tex`\text{範囲} = x_{\max} - x_{\min}, \qquad \text{四分位範囲} = Q_3 - Q_1`,
      summary: "小さい順に並べたデータを4等分する3つの区切り値を、小さい方から第1四分位数 Q₁・第2四分位数 Q₂（中央値）・第3四分位数 Q₃ という。中央の約50%の散らばりを表す Q₃ - Q₁ を四分位範囲といい、外れ値の影響を受けにくい。",
      conditions: "データ数 n が奇数のときは中央値 Q₂ を除いて下位グループ・上位グループに分け、それぞれのグループの中央値を Q₁, Q₃ とする。",
      steps: [
        {
          text: "データを小さい順に並べ、全体の中央値である第2四分位数 Q₂ を求める。"
        },
        {
          text: "Q₂ より下のデータの中央値を第1四分位数 Q₁、Q₂ より上のデータの中央値を第3四分位数 Q₃ とする（n が奇数なら真ん中の1個はどちらにも含めない）。"
        },
        {
          text: "第3四分位数から第1四分位数を引いて四分位範囲（箱の長さ）を求める。",
          math: tex`\text{四分位範囲} = Q_3 - Q_1`
        }
      ],
      example: {
        question: "9個のデータ 4, 6, 7, 9, 10, 12, 14, 15, 20 の第1・第2・第3四分位数と四分位範囲を求めよ。",
        math: tex`Q_2 = 10, \quad Q_1 = \frac{6 + 7}{2} = 6.5, \quad Q_3 = \frac{14 + 15}{2} = 14.5, \quad Q_3 - Q_1 = 14.5 - 6.5 = 8`,
        answer: "Q₁ = 6.5、Q₂ = 10、Q₃ = 14.5、四分位範囲は 8（範囲は 20 - 4 = 16）。"
      },
      keywords: "四分位数 第1四分位数 第2四分位数 第3四分位数 四分位範囲 範囲 散らばり IQR"
    },
    {
      id: "math-jh-boxplot-read",
      subject: "math",
      level: "middle",
      course: "middle-2",
      unit: "データの活用",
      title: "箱ひげ図の読み取りと複数集団の比較",
      formula: tex`x_{\min} \;\le\; Q_1 \;\le\; Q_2 \;\le\; Q_3 \;\le\; x_{\max}`,
      summary: "最小値・Q₁・Q₂・Q₃・最大値の5つの値（五数要約）を箱とひげで図示したのが箱ひげ図である。各区間におよそ25%ずつのデータが含まれ、複数の集団の中心位置や散らばりを並べて直感的に比較できる。",
      conditions: "箱ひげ図だけではデータの総数や個々の値・正確な平均値（＋印などで別途描かれない限り）は読み取れないことに注意する。",
      steps: [
        {
          text: "左ひげの端が最小値、箱の左端が Q₁、箱の中の線が中央値 Q₂、箱の右端が Q₃、右ひげの端が最大値を表す。"
        },
        {
          text: "4つの区間 [最小, Q₁], [Q₁, Q₂], [Q₂, Q₃], [Q₃, 最大] にそれぞれ約25%のデータが入るため、区間が短いほどデータが密集している。"
        },
        {
          text: "複数集団を比較するときは、中央値の位置（全体の水準）と箱の長さ＝四分位範囲（中央50%の散らばり）を合わせて判断する。"
        }
      ],
      example: {
        question: "20人の小テストの箱ひげ図で、最小値 40、Q₁ = 55、Q₂ = 70、Q₃ = 80、最大値 95 点のとき、範囲・四分位範囲と、70点以上の生徒は少なくとも何人いるか答えよ。",
        math: tex`\text{範囲} = 95 - 40 = 55\text{点}, \quad \text{四分位範囲} = 80 - 55 = 25\text{点}, \quad 20 \times \frac{1}{2} = 10\text{人}`,
        answer: "範囲 55 点、四分位範囲 25 点。中央値が 70 点なので、70 点以上の生徒は少なくとも 10 人（全体の 50% 以上）いる。"
      },
      keywords: "箱ひげ図 五数要約 最小値 最大値 中央値 散らばり 分布の比較 データの活用"
    },

    // ==================== 中3（20項目） ====================
    {
      id: "math-expansion",
      subject: "math",
      level: "middle",
      course: "middle-3",
      unit: "展開と因数分解",
      title: "多項式の展開と乗法公式",
      formula: tex`(x+a)(x+b)=x^2+(a+b)x+ab, \quad (x \pm a)^2 = x^2 \pm 2ax + a^2, \quad (x+a)(x-a) = x^2 - a^2`,
      summary: "積の形の式をかっこを外して和の形に直すことを展開という。分配法則をくり返して得られる4つの乗法公式を使うと、多項式の積や 102×98 のような数の計算を素早く正確に行える。",
      conditions: "x の係数が 1 でないときは、共通のかたまりを別の文字 M と置き換えることで同じ乗法公式を適用できる。",
      steps: [
        {
          text: "基本の分配法則 (a + b)(c + d) = ac + ad + bc + bd で4つの積をすべて展開し、同類項をまとめる。",
          math: tex`(x + a)(x + b) = x^2 + bx + ax + ab = x^2 + (a + b)x + ab`
        },
        {
          text: "b = a とすれば平方の公式 (x + a)² = x² + 2ax + a²、b = -a とすれば和と差の積 (x + a)(x - a) = x² - a² が得られる。"
        },
        {
          text: "共通な式がある場合は 1 文字に置き換えて公式を使い、最後に元の式へ戻して整理する。"
        }
      ],
      example: {
        question: "(1) (x + 5)(x - 3) と (2) (2x - 3)² を展開し、(3) 乗法公式を使って 102 × 98 を計算せよ。",
        math: tex`(1)\ x^2 + 2x - 15, \quad (2)\ 4x^2 - 12x + 9, \quad (3)\ (100 + 2)(100 - 2) = 10000 - 4 = 9996`,
        answer: "(1) x² + 2x - 15　(2) 4x² - 12x + 9　(3) 9996"
      },
      keywords: "展開 乗法公式 分配法則 和と差の積 平方の公式 式の計算 工夫"
    },
    {
      id: "math-jh-factorization",
      subject: "math",
      level: "middle",
      course: "middle-3",
      unit: "展開と因数分解",
      title: "共通因数と公式による因数分解",
      formula: tex`ma + mb = m(a+b), \quad x^2+(a+b)x+ab=(x+a)(x+b), \quad x^2 - a^2 = (x+a)(x-a)`,
      summary: "多項式をいくつかの因数の積の形に表すことが因数分解であり、展開の逆の操作にあたる。まず最初にすべての項に共通する因数をくくり出し、その後で乗法公式の逆を当てはめるのが鉄則である。",
      conditions: "因数分解はそれ以上分解できなくなるまで行う。分解後に頭の中で展開して元の式に戻るか確かめるとミスを防げる。",
      steps: [
        {
          text: "手順1：すべての項に共通な数・文字（共通因数）があれば、最初に必ずかっこの外へくくり出す。",
          math: tex`2x^2 - 10x + 12 = 2(x^2 - 5x + 6)`
        },
        {
          text: "手順2：項が2つで2乗の差なら x² - a² = (x + a)(x - a)、項が3つなら「掛けて定数項、足して x の係数」になる2数 a, b を探す。"
        },
        {
          text: "手順3：同じかたまりが見えるときは M と置き換えて公式を使い、最後に元に戻して整理する。"
        }
      ],
      example: {
        question: "2x² - 10x + 12 を因数分解せよ。",
        math: tex`2x^2 - 10x + 12 = 2(x^2 - 5x + 6) = 2(x - 2)(x - 3)`,
        answer: "2(x - 2)(x - 3)"
      },
      keywords: "因数分解 共通因数 乗法公式の逆 2乗の差 置き換え 展開と因数分解"
    },
    {
      id: "math-square-root",
      subject: "math",
      level: "middle",
      course: "middle-3",
      unit: "平方根",
      title: "平方根の定義・大小と根号の基本性質",
      formula: tex`x^2 = a \iff x = \pm\sqrt{a} \ (a > 0), \qquad 0 < a < b \iff \sqrt{a} < \sqrt{b}`,
      summary: "2乗して a になる数を a の平方根という。正の数 a には正と負の2つの平方根 ±√a があり、0 の平方根は 0 のみである。正の数の大小は根号の中身（2乗した値）の大小と一致する。",
      conditions: "a ≧ 0 のとき √a ≧ 0 かつ (√a)² = a。√(a²) = |a| であり、a ≧ 0 なら √(a²) = a となる。記号 √a 自体は正の平方根（0以上）だけを表す。",
      steps: [
        {
          text: "「a の平方根」を問われたら ±√a の2つを答え、「√a の値」を問われたら正の方だけを答える区別を意識する。"
        },
        {
          text: "根号のついた数と整数の大小を比べるときは、すべて √□ の形に直して中身を比較する。",
          math: tex`a\sqrt{b} = \sqrt{a^2 b} \quad (a > 0,\; b > 0)`
        },
        {
          text: "根号の中を素因数分解して 2 乗の因数を見つければ、外に出して最も簡単な形にできる。"
        }
      ],
      example: {
        question: "(1) 4 と 3√2 の大小を不等号で表せ。(2) √48 を a√b の形にせよ。",
        math: tex`(1)\ 4 = \sqrt{16},\; 3\sqrt{2} = \sqrt{18} \implies 4 < 3\sqrt{2}, \qquad (2)\ \sqrt{48} = \sqrt{4^2 \times 3} = 4\sqrt{3}`,
        answer: "(1) 4 < 3√2　(2) 4√3"
      },
      keywords: "平方根 根号 ルート 大小比較 a√b 素因数分解 正の平方根"
    },
    {
      id: "math-jh-root-sum",
      subject: "math",
      level: "middle",
      course: "middle-3",
      unit: "平方根",
      title: "根号を含む式の乗除・加減と分母の有理化",
      formula: tex`\sqrt{a}\sqrt{b} = \sqrt{ab}, \quad \frac{\sqrt{a}}{\sqrt{b}} = \sqrt{\frac{a}{b}}, \quad \frac{k}{\sqrt{a}} = \frac{k\sqrt{a}}{a}, \quad m\sqrt{a} + n\sqrt{a} = (m+n)\sqrt{a}`,
      summary: "根号の乗除は根号の中どうしをそのまま掛けたり割ったりできる。一方、加減は根号の中が同じ項どうし（同類項と同じ扱い）しかまとめられないため、先に a√b の形や分母の有理化を行ってから整理する。",
      conditions: "a > 0, b > 0。√a + √b ≠ √(a + b) であることに強く注意する。",
      steps: [
        {
          text: "分母に根号があるときは、分母と分子に同じ √a を掛けて分母を有理数に直す（分母の有理化）。",
          math: tex`\frac{6}{\sqrt{2}} = \frac{6\sqrt{2}}{\sqrt{2}\cdot\sqrt{2}} = \frac{6\sqrt{2}}{2} = 3\sqrt{2}`
        },
        {
          text: "すべての項を根号の中が最も小さい自然数になるよう a√b の形に変形する。",
          math: tex`\sqrt{18} = 3\sqrt{2}, \qquad \sqrt{8} = 2\sqrt{2}`
        },
        {
          text: "根号の中が同じ項どうしを、文字式と同じように係数で足し引きする。"
        }
      ],
      example: {
        question: "√18 + √8 - 6/√2 を計算せよ。",
        math: tex`\sqrt{18} + \sqrt{8} - \frac{6}{\sqrt{2}} = 3\sqrt{2} + 2\sqrt{2} - 3\sqrt{2} = (3 + 2 - 3)\sqrt{2} = 2\sqrt{2}`,
        answer: "2√2"
      },
      keywords: "平方根の計算 ルートの加減 乗除 分母の有理化 有理化 同類項 a√b"
    },
    {
      id: "math-jh-rational-irrational",
      subject: "math",
      level: "middle",
      course: "middle-3",
      unit: "平方根",
      title: "有理数・無理数と平方根の大きさの見積もり",
      formula: tex`\text{有理数} = \frac{m}{n}\ (m, n\text{は整数},\; n \neq 0), \qquad k^2 < a < (k+1)^2 \implies k < \sqrt{a} < k+1`,
      summary: "分数の形（整数/整数）で表せる数が有理数（整数・有限小数・循環小数）、分数で表せず循環しない無限小数になる数が無理数（√2, √3, π など）である。平方根の整数部分は2乗の挟み込みで見積もれる。",
      conditions: "根号がついていても √9 = 3 や √(4/25) = 2/5 のように根号が外れる数は有理数である。",
      steps: [
        {
          text: "与えられた数が整数の比 m/n に表せるか確認する。有限小数や循環小数は有理数、根号が外れない平方根や π は無理数。"
        },
        {
          text: "無理数 √a のおよその大きさを見積もるには、a をはさむ隣り合う2つの平方数 k², (k+1)² を探す。",
          math: tex`3^2 = 9 < 10 < 16 = 4^2 \implies 3 < \sqrt{10} < 4`
        },
        {
          text: "さらに小数第1位で2乗を比べれば、より詳しい近似範囲（例：3.1² = 9.61 < 10 < 10.24 = 3.2²）が求められる。"
        }
      ],
      example: {
        question: "面積 10 cm² の正方形の一辺の長さを根号で表し、その長さがどの2つの連続する整数の間にあるか、また小数第1位までで見積もった範囲を求めよ。",
        math: tex`3^2 < 10 < 4^2 \implies 3 < \sqrt{10} < 4, \qquad 3.1^2 = 9.61 < 10 < 10.24 = 3.2^2 \implies 3.1 < \sqrt{10} < 3.2`,
        answer: "一辺は √10 cm（無理数）。3 cm と 4 cm の間（詳しくは 3.1 cm より大きく 3.2 cm より小さい）。"
      },
      keywords: "有理数 無理数 循環小数 無限小数 平方根の近似 整数部分 挟み込み"
    },
    {
      id: "math-jh-significant-digits",
      subject: "math",
      level: "middle",
      course: "middle-3",
      unit: "平方根",
      title: "近似値・誤差と有効数字の表し方",
      formula: tex`\text{誤差} = \text{近似値} - \text{真の値}, \qquad a \times 10^n \quad (1 \le a < 10)`,
      summary: "測定や四捨五入で得られた真の値に近い値を近似値といい、近似値と真の値の差を誤差という。どの桁までが信頼できる数字（有効数字）かを明確に示すため、(整数部分が1桁の小数) × (10の累乗) の形で表す。",
      conditions: "有効数字の末位のさらに1つ下の位を四捨五入して得た近似値では、真の値の範囲は（近似値 − 末位の半分）以上、（近似値 ＋ 末位の半分）未満となる。",
      steps: [
        {
          text: "有効数字の桁数だけ数字を取り出し、先頭の1桁だけを整数部分に置いた小数 a（1 ≦ a < 10）を作る。"
        },
        {
          text: "元の数の大きさと一致するよう 10 の累乗を掛ける。末尾の 0 も有効数字なら省かずに書く。",
          math: tex`3400\text{（有効数字3桁）} = 3.40 \times 10^3`
        },
        {
          text: "四捨五入でその近似値になる範囲から、真の値 a の範囲と誤差の絶対値の最大値を求める。"
        }
      ],
      example: {
        question: "ある測定値の近似値 3400 m が有効数字 3 桁（一の位を四捨五入）であるとき、有効数字がはっきりわかる形に表し、真の値 a の範囲と誤差の絶対値の最大値を求めよ。",
        math: tex`3.40 \times 10^3\text{ m}, \qquad 3395 \le a < 3405, \qquad |\text{誤差}| \le 5\text{ m}`,
        answer: "3.40×10³ m。真の値の範囲は 3395 ≦ a < 3405、誤差の絶対値は 5 m 以下。"
      },
      keywords: "近似値 真の値 誤差 有効数字 科学表記 10の累乗 四捨五入"
    },
    {
      id: "math-jh-quadratic-solving",
      subject: "math",
      level: "middle",
      course: "middle-3",
      unit: "二次方程式",
      title: "二次方程式の解法（因数分解・平方根・平方完成）",
      formula: tex`(x - \alpha)(x - \beta) = 0 \iff x = \alpha,\, \beta, \qquad (x + p)^2 = q \iff x = -p \pm \sqrt{q}`,
      summary: "二次方程式は整理した形に応じて最適な解き方を選ぶ。(x + p)² = q の形なら平方根の考えで即座に解け、右辺を 0 にして左辺が因数分解できるなら AB = 0 ⇔ A = 0 または B = 0 を使う。それ以外は平方完成や解の公式で解く。",
      conditions: "(x + p)² = q が実数解をもつには q ≧ 0。文章題では得られた2つの解が問題の条件（長さ > 0 など）を満たすか必ず吟味する。",
      steps: [
        {
          text: "因数分解による解法：右辺を 0 にして左辺を因数分解し、各因数を 0 にする x を求める。",
          math: tex`x^2 - 6x + 5 = 0 \implies (x - 1)(x - 5) = 0 \implies x = 1,\; 5`
        },
        {
          text: "平方根の考えによる解法：x² = k や (x + p)² = q の形なら、両辺の平方根をとって移項する。",
          math: tex`(x - 3)^2 = 7 \implies x - 3 = \pm\sqrt{7} \implies x = 3 \pm \sqrt{7}`
        },
        {
          text: "平方完成：x² + 2px = r の両辺に (係数÷2)² = p² を足して (x + p)² = r + p² の形をつくる。"
        }
      ],
      example: {
        question: "次の二次方程式を解け。(1) x² - 6x + 5 = 0　(2) (x - 3)² = 7",
        math: tex`(1)\ (x - 1)(x - 5) = 0 \implies x = 1,\; 5 \qquad (2)\ x - 3 = \pm\sqrt{7} \implies x = 3 \pm \sqrt{7}`,
        answer: "(1) x = 1, 5　(2) x = 3 ± √7"
      },
      keywords: "二次方程式 因数分解 平方根の考え 平方完成 重解 解の吟味"
    },
    {
      id: "math-quadratic-formula",
      subject: "math",
      level: "middle",
      course: "middle-3",
      unit: "二次方程式",
      title: "二次方程式の解の公式",
      formula: tex`ax^2 + bx + c = 0 \implies x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}`,
      summary: "どんな二次方程式でも標準形 ax² + bx + c = 0 に整理し、係数 a, b, c を当てはめるだけで解を求められる万能公式。一般の二次方程式を平方完成することで導かれる。",
      conditions: "a ≠ 0、実数解をもつ条件は根号の中身 b² - 4ac ≧ 0。根号が簡単にできるときや分子全体が分母と約分できるときは、必ず最後まで簡単にする。",
      steps: [
        {
          text: "ax² + bx + c = 0 の両辺を a（a ≠ 0）で割り、定数項を右辺へ移項する。",
          math: tex`x^2 + \frac{b}{a}x = -\frac{c}{a}`
        },
        {
          text: "両辺に (b/2a)² を加えて左辺を平方の形にし、右辺を通分してまとめる。",
          math: tex`\left(x + \frac{b}{2a}\right)^2 = \frac{b^2 - 4ac}{4a^2}`
        },
        {
          text: "両辺の平方根をとって b/(2a) を移項すると解の公式が得られる。",
          math: tex`x = -\frac{b}{2a} \pm \frac{\sqrt{b^2 - 4ac}}{2a} = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}`
        }
      ],
      example: {
        question: "二次方程式 2x² - 5x + 1 = 0 を解の公式を使って解け。",
        math: tex`a = 2,\; b = -5,\; c = 1 \implies x = \frac{-(-5) \pm \sqrt{(-5)^2 - 4\cdot 2\cdot 1}}{2\cdot 2} = \frac{5 \pm \sqrt{17}}{4}`,
        answer: "x = (5 ± √17) / 4"
      },
      keywords: "二次方程式 解の公式 平方完成 係数 約分 万能公式 ax^2+bx+c=0"
    },
    {
      id: "math-quadratic-function",
      subject: "math",
      level: "middle",
      course: "middle-3",
      unit: "二次関数",
      title: "二乗に比例する関数 y = ax² と放物線",
      formula: tex`y = ax^2 \quad (a \neq 0)`,
      summary: "x の値が 2 倍、3 倍になると y の値が 4 倍（2²倍）、9 倍（3²倍）になる関数。グラフは原点を頂点とし y 軸を対称軸とする放物線になり、a > 0 なら上に開き、a < 0 なら下に開く。",
      conditions: "a ≠ 0。|a| が大きいほど放物線の開き方は狭く急になり、|a| が小さいほどゆるやかに開く。",
      steps: [
        {
          text: "y が x の2乗に比例するとき y = ax² と置ける。対応する1組の (x, y)（x ≠ 0）を代入すると比例定数 a = y/x² が決まる。",
          math: tex`a = \frac{y}{x^2}`
        },
        {
          text: "x と -x で y の値が等しいため、グラフは y 軸に関して線対称であり、原点 (0, 0) で増減が入れ替わる。"
        },
        {
          text: "a > 0 では y ≧ 0（x = 0 で最小値 0）、a < 0 では y ≦ 0（x = 0 で最大値 0）となる。"
        }
      ],
      example: {
        question: "y は x の2乗に比例し、x = 2 のとき y = -12 である。y を x の式で表し、x = -4 のときの y の値を求めよ。",
        math: tex`-12 = a \cdot 2^2 \implies a = -3 \implies y = -3x^2, \qquad x = -4 \text{ のとき } y = -3(-4)^2 = -48`,
        answer: "式は y = -3x²、x = -4 のとき y = -48。"
      },
      keywords: "二次関数 2乗に比例 放物線 頂点 対称軸 y=ax^2 開き方"
    },
    {
      id: "math-jh-quadratic-model",
      subject: "math",
      level: "middle",
      course: "middle-3",
      unit: "二次関数",
      title: "関数 y = ax² の変域・変化の割合と平均の速さ",
      formula: tex`\text{変化の割合} = \frac{a q^2 - a p^2}{q - p} = a(p + q)`,
      summary: "y = ax² の変化の割合は一定ではなく区間によって変わるが、x が p から q まで増えるときの変化の割合は a(p + q) と簡潔に計算できる。変域が x = 0 をまたぐときは必ず 0 が最小値または最大値になる点に注意する。",
      conditions: "p ≠ q。自由落下や斜面を転がる球の移動距離 y = at² では、時刻 p から q までの平均の速さが変化の割合 a(p + q) に一致する。",
      steps: [
        {
          text: "変化の割合の定義式を因数分解して約分すると、公式 a(p + q) が導かれる。",
          math: tex`\frac{aq^2 - ap^2}{q - p} = \frac{a(q - p)(q + p)}{q - p} = a(p + q)`
        },
        {
          text: "y の変域を求めるときは、まず x の変域の中に 0 が含まれるかを確認し、放物線の略図を描いて一番低い点と高い点を読む。"
        },
        {
          text: "0 を含む変域では、a > 0 なら最小値が 0、a < 0 なら最大値が 0 となり、両端のうち絶対値が大きい方の x で逆側の極値をとる。"
        }
      ],
      example: {
        question: "関数 y = 2x² について、(1) x が 1 から 3 まで増加するときの変化の割合と、(2) x の変域が -2 ≦ x ≦ 3 のときの y の変域を求めよ。",
        math: tex`(1)\ 2(1 + 3) = 8, \qquad (2)\ x = 0 \Rightarrow y = 0,\; x = -2 \Rightarrow y = 8,\; x = 3 \Rightarrow y = 18 \implies 0 \le y \le 18`,
        answer: "(1) 変化の割合は 8　(2) y の変域は 0 ≦ y ≦ 18（8 ≦ y ≦ 18 としないよう注意）。"
      },
      keywords: "変化の割合 a(p+q) 変域 平均の速さ 放物線 二次関数 自由落下"
    },
    {
      id: "math-jh-other-functions",
      subject: "math",
      level: "middle",
      course: "middle-3",
      unit: "二次関数",
      title: "身のまわりのいろいろな関数（段階関数・制動距離）",
      formula: tex`y = c_k \quad (t_{k-1} < x \le t_k), \qquad y = kx^2`,
      summary: "現実の現象には、比例・反比例・一次関数・y = ax² 以外にも、郵便料金や駐車料金のようにある区間ごとに値が階段状に変わる関数がある。グラフの端点の白丸・黒丸や、速度の2乗に比例する制動距離の特徴を正しく読み取る。",
      conditions: "階段状のグラフでは、境目の値を含む端点を黒丸 ●、含まない端点を白丸 ○ で明確に区別する。",
      steps: [
        {
          text: "階段状の関数（段階関数）では、与えられた x がどの区間 (a < x ≦ b など) に入るかを境目の不等号で確かめて y を読む。"
        },
        {
          text: "車の制動距離のように速さの2乗に比例する現象では、速さが 2 倍になると止まるまでの距離は 4 倍に増える。",
          math: tex`y = 0.01 x^2 \implies x \text{ が } 2\text{倍なら } y \text{ は } 4\text{倍}`
        },
        {
          text: "式で表しにくい関係も、表とグラフの対応から増え方の特徴（一定・2乗・階段状など）を読み取って判断する。"
        }
      ],
      example: {
        question: "(1) 駐車料金が最初の1時間まで 300 円、以降 1 時間ごとに 200 円加算されるとき、2時間20分駐車した料金を求めよ。(2) 制動距離 y (m) と時速 x (km/h) の関係が y = 0.01x² のとき、時速 60 km/h での制動距離を求めよ。",
        math: tex`(1)\ 2 < x \le 3 \implies 300 + 200 \times 2 = 700\text{円}, \qquad (2)\ y = 0.01 \times 60^2 = 36\text{ m}`,
        answer: "(1) 700 円　(2) 36 m"
      },
      keywords: "いろいろな関数 階段状のグラフ 段階関数 駐車料金 郵便料金 制動距離 白丸 黒丸"
    },
    {
      id: "math-similarity",
      subject: "math",
      level: "middle",
      course: "middle-3",
      unit: "相似・円・三平方",
      title: "図形の相似と相似比の性質",
      formula: tex`\triangle ABC \sim \triangle DEF \implies AB : DE = BC : EF = CA : FD = m : n,\quad \angle A = \angle D`,
      summary: "一方の図形を形を変えずに拡大または縮小してもう一方とぴったり重ねられるとき、2つの図形は相似（∽）であるという。相似な図形では対応する線分の長さの比（相似比）がすべて等しく、対応する角はそれぞれ等しい。",
      conditions: "相似比 m : n は最も簡単な整数の比で表す。相似比が 1 : 1 の特別な場合が合同（≡）である。",
      steps: [
        {
          text: "対応する頂点の順番をそろえて △ABC ∽ △DEF と表す。"
        },
        {
          text: "わかっている対応する1組の辺から相似比 m : n を求める。",
          math: tex`AB : DE = m : n`
        },
        {
          text: "求めたい辺の長さを x と置き、比例式 x : d = m : n を立てて内項の積＝外項の積で解く。"
        }
      ],
      example: {
        question: "△ABC ∽ △DEF で相似比が 2 : 3、AB = 8 cm、∠B = 55° のとき、DE の長さと ∠E の大きさを求めよ。",
        math: tex`8 : DE = 2 : 3 \implies 2\,DE = 24 \implies DE = 12\text{ cm}, \qquad \angle E = \angle B = 55^\circ`,
        answer: "DE = 12 cm、∠E = 55°。"
      },
      keywords: "相似 相似比 拡大 縮小 比例式 対応する辺 対応する角 ∽"
    },
    {
      id: "math-jh-similarity-proof",
      subject: "math",
      level: "middle",
      course: "middle-3",
      unit: "相似・円・三平方",
      title: "三角形の相似条件と証明",
      formula: tex`\triangle ABC \sim \triangle DEF \iff (\text{3組の辺の比} / \text{2組の辺の比とその間の角} / \text{2組の角がそれぞれ等しい})`,
      summary: "2つの三角形が相似であることは、3つの相似条件のいずれか1つを示せば証明できる。特に「2組の角がそれぞれ等しい」は最も使用頻度が高く、共通な角・対頂角・平行線の錯角や同位角・円周角から素早く見つけられる。",
      conditions: "相似条件の「辺の比」を述べるときは、同じ三角形どうしの比ではなく対応する辺の比が等しいことを数値や式で示す。",
      steps: [
        {
          text: "図形の中から相似になりそうな2つの三角形を選び、対応する頂点の順を確認する。"
        },
        {
          text: "まず「2組の角がそれぞれ等しい」が使えないか調べ、角が1組しかわからないときは「2組の辺の比とその間の角」や「3組の辺の比」を調べる。",
          math: tex`\text{(1) 3組の辺の比} \quad \text{(2) 2組の辺の比とその間の角} \quad \text{(3) 2組の角}`
        },
        {
          text: "相似を示したあと、必要なら「相似な図形の対応する辺の比は等しい」を使って辺の長さや積の等式を導く。"
        }
      ],
      example: {
        question: "△ABC の辺 AB, AC 上に点 D, E があり、AD = 4, AB = 8, AE = 5, AC = 10 のとき、△ADE ∽ △ABC を証明せよ。",
        math: tex`AD : AB = 4 : 8 = 1 : 2,\quad AE : AC = 5 : 10 = 1 : 2,\quad \angle A\text{は共通} \implies \triangle ADE \sim \triangle ABC`,
        answer: "△ADE と △ABC で、AD : AB = AE : AC = 1 : 2、∠DAE = ∠BAC（共通）。2組の辺の比とその間の角がそれぞれ等しいので △ADE ∽ △ABC。"
      },
      keywords: "相似条件 相似の証明 2組の角 2組の辺の比 3組の辺の比 三角形"
    },
    {
      id: "math-jh-parallel-similarity",
      subject: "math",
      level: "middle",
      course: "middle-3",
      unit: "相似・円・三平方",
      title: "平行線と線分の比・中点連結定理",
      formula: tex`DE \parallel BC \implies AD : AB = AE : AC = DE : BC, \quad AD : DB = AE : EC, \quad \text{中点連結：} MN \parallel BC,\; MN = \frac{1}{2}BC`,
      summary: "三角形の1辺に平行な直線を引くと、元の三角形と相似な三角形ができるため対応する辺の比がすべて等しくなる。特に2辺の中点 M, N を結ぶ線分は、残りの辺と平行で長さがちょうど半分になる（中点連結定理）。",
      conditions: "AD : DB = AE : EC の比には底辺の比 DE : BC は含まれない（DE : BC を使うときは必ず AD : AB のように頂点からの比をとる）。",
      steps: [
        {
          text: "DE ∥ BC のとき平行線の同位角より △ADE ∽ △ABC なので、頂点 A からの比がすべて一致する。",
          math: tex`AD : AB = AE : AC = DE : BC`
        },
        {
          text: "辺を分ける比についても、3本の平行線が2直線を切るときの比として AD : DB = AE : EC が成り立つ。"
        },
        {
          text: "特に AM = MB、AN = NC（比が 1 : 2）のときが中点連結定理であり、MN ∥ BC かつ MN = (1/2)BC が成り立つ。"
        }
      ],
      example: {
        question: "△ABC で DE ∥ BC、AD = 6 cm、DB = 3 cm、BC = 12 cm のとき、DE の長さを求めよ。",
        math: tex`AB = 6 + 3 = 9\text{ cm}, \qquad AD : AB = DE : BC \implies 6 : 9 = DE : 12 \implies DE = 12 \times \frac{2}{3} = 8\text{ cm}`,
        answer: "DE = 8 cm"
      },
      keywords: "平行線と線分の比 中点連結定理 相似 ピラミッド型 砂時計型 線分の比"
    },
    {
      id: "math-jh-similar-solids",
      subject: "math",
      level: "middle",
      course: "middle-3",
      unit: "相似・円・三平方",
      title: "相似な図形の面積比と立体の体積比",
      formula: tex`\text{相似比 } m : n \implies \text{面積比 } m^2 : n^2, \qquad \text{表面積比 } m^2 : n^2, \qquad \text{体積比 } m^3 : n^3`,
      summary: "相似比が m : n の図形では、対応する長さの比がすべて m : n になるため、2次元の量である面積・表面積の比は2乗の m² : n²、3次元の量である体積の比は3乗の m³ : n³ になる。",
      conditions: "m > 0, n > 0。円錐を底面に平行な平面で切ってできる上部と元の円錐も相似なので、円錐台の体積は大円錐と小円錐の体積比の差 (n³ - m³) で素早く計算できる。",
      steps: [
        {
          text: "底辺と高さがともに n/m 倍になると、面積は (n/m) × (n/m) = (n/m)² 倍になるため面積比は m² : n²。",
          math: tex`S_1 : S_2 = m^2 : n^2`
        },
        {
          text: "立体では縦・横・高さの3方向がすべて n/m 倍になるため、体積は (n/m)³ 倍になり体積比は m³ : n³。",
          math: tex`V_1 : V_2 = m^3 : n^3`
        },
        {
          text: "面積比や体積比から実際の値を求めるときは、まず最も簡単な整数の相似比 m : n にしてから2乗・3乗する。"
        }
      ],
      example: {
        question: "相似比が 2 : 3 の2つの円錐 P, Q があり、P の表面積が 20π cm²、体積が 16π cm³ のとき、Q の表面積と体積を求めよ。",
        math: tex`S_Q = 20\pi \times \frac{3^2}{2^2} = 20\pi \times \frac{9}{4} = 45\pi\text{ cm}^2, \qquad V_Q = 16\pi \times \frac{3^3}{2^3} = 16\pi \times \frac{27}{8} = 54\pi\text{ cm}^3`,
        answer: "Q の表面積 45π cm²、体積 54π cm³。"
      },
      keywords: "面積比 表面積比 体積比 相似比の2乗 相似比の3乗 相似な立体 円錐台"
    },
    {
      id: "math-inscribed-angle",
      subject: "math",
      level: "middle",
      course: "middle-3",
      unit: "相似・円・三平方",
      title: "円周角の定理",
      formula: tex`\angle APB = \frac{1}{2}\angle AOB, \qquad AB\text{が直径} \implies \angle APB = 90^\circ`,
      summary: "1つの弧に対する円周角の大きさは、その弧に対する中心角の大きさのちょうど半分であり、同じ弧に対する円周角はどこにとってもすべて等しい。特に半円の弧（直径）に対する円周角は 90° になる。",
      conditions: "点 A, B, P は中心 O の円周上の点。弧の長さが等しければ（あるいは同じ円・合同な円で弧の長さが比例すれば）、円周角もそれに比例する。",
      steps: [
        {
          text: "点 P と中心 O を結んで直径の延長線 PQ を引くと、OA = OP = OB より二等辺三角形が2つできる。"
        },
        {
          text: "三角形の外角の性質より中心角はそれぞれの底角の 2 倍の和（または差）になるため、∠AOB = 2∠APB が示される。",
          math: tex`\angle AOB = 2\angle APB \iff \angle APB = \frac{1}{2}\angle AOB`
        },
        {
          text: "AB が直径のときは中心角 ∠AOB = 180° なので、円周角は 180° ÷ 2 = 90° になる。"
        }
      ],
      example: {
        question: "円 O で弧 AB に対する中心角 ∠AOB = 110° のとき、同じ弧 AB に対する円周角 ∠APB の大きさを求めよ。",
        math: tex`\angle APB = \frac{1}{2} \times 110^\circ = 55^\circ`,
        answer: "∠APB = 55°"
      },
      keywords: "円周角の定理 円周角 中心角 直径と90度 同じ弧 円の性質"
    },
    {
      id: "math-jh-circle-converse",
      subject: "math",
      level: "middle",
      course: "middle-3",
      unit: "相似・円・三平方",
      title: "円周角の定理の逆と同一円周上の点の判定",
      formula: tex`\angle APB = \angle AQB \text{（P, Qが直線ABの同じ側）} \implies \text{4点 } A,\, B,\, P,\, Q \text{ は同一円周上にある}`,
      summary: "2点 P, Q が直線 AB に対して同じ側にあり、∠APB = ∠AQB が成り立つとき、4点 A, B, P, Q は1つの円周上にある。この「円周角の定理の逆」を使うと、隠れた円を見つけて別の角の等しさを導ける。",
      conditions: "P と Q が直線 AB に関して「同じ側」にあることが必須条件。特に ∠APB = ∠AQB = 90° のときは線分 AB を直径とする円周上にある。",
      steps: [
        {
          text: "3点 A, B, P を通る円を描いたとき、点 Q が円の内側にあれば ∠AQB > ∠APB、外側にあれば ∠AQB < ∠APB となる。"
        },
        {
          text: "したがって ∠APB = ∠AQB が成り立つなら、点 Q は必ずその円周上になければならない。"
        },
        {
          text: "4点が同一円周上にあるとわかったら、今度は別の弧に対する円周角が等しいことも自由に使えるようになる。"
        }
      ],
      example: {
        question: "直線 AB の同じ側に2点 P, Q があり、∠APB = 42°、∠AQB = 42° である。さらに ∠PAB = 35° のとき、∠PQB の大きさを求めよ。",
        math: tex`\angle APB = \angle AQB = 42^\circ \implies 4\text{点は同一円周上} \implies \angle PQB = \angle PAB = 35^\circ`,
        answer: "4点 A, B, P, Q は同一円周上にあるため、弧 PB に対する円周角より ∠PQB = 35°。"
      },
      keywords: "円周角の定理の逆 同一円周上 4点が円周上 共円 直径と90度 円の性質"
    },
    {
      id: "math-pythagoras",
      subject: "math",
      level: "middle",
      course: "middle-3",
      unit: "相似・円・三平方",
      title: "三平方の定理（ピタゴラスの定理）とその逆",
      formula: tex`a^2 + b^2 = c^2 \iff \angle C = 90^\circ`,
      summary: "直角三角形の直角をはさむ2辺の長さを a, b、斜辺の長さを c とすると a² + b² = c² が成り立つ。逆に、三角形の3辺で a² + b² = c² が成り立てば長さ c の辺の向かいの角は 90° の直角三角形になる。",
      conditions: "a > 0, b > 0, c > 0 で c は最も長い辺（斜辺）。よく出る整数比 (3, 4, 5), (5, 12, 13), (8, 15, 17) や特別角 (1 : 1 : √2)、(1 : 2 : √3) を覚えておくと計算が速い。",
      steps: [
        {
          text: "一辺が a + b の正方形の内側に合同な4つの直角三角形を並べると、中央に一辺 c の正方形が残る。"
        },
        {
          text: "大きな正方形の面積を2通りで表すと、三平方の定理が導かれる。",
          math: tex`(a + b)^2 = c^2 + 4 \times \frac{1}{2}ab \implies a^2 + 2ab + b^2 = c^2 + 2ab \implies a^2 + b^2 = c^2`
        },
        {
          text: "どの辺が斜辺（直角の向かい）かを最初に確認し、斜辺なら c = √(a² + b²)、他の辺なら a = √(c² - b²) で求める。"
        }
      ],
      example: {
        question: "(1) 直角をはさむ2辺が 5 cm, 12 cm の直角三角形の斜辺 c を求めよ。(2) 3辺が 6 cm, 8 cm, 10 cm の三角形は直角三角形か判定せよ。",
        math: tex`(1)\ c = \sqrt{5^2 + 12^2} = \sqrt{25 + 144} = \sqrt{169} = 13\text{ cm}, \qquad (2)\ 6^2 + 8^2 = 36 + 64 = 100 = 10^2`,
        answer: "(1) 13 cm　(2) 6² + 8² = 10² が成り立つので、長さ 10 cm の辺を斜辺とする直角三角形である。"
      },
      keywords: "三平方の定理 ピタゴラスの定理 直角三角形 斜辺 三平方の定理の逆 3:4:5 特別角"
    },
    {
      id: "math-jh-pythagorean-applications",
      subject: "math",
      level: "middle",
      course: "middle-3",
      unit: "相似・円・三平方",
      title: "三平方の定理の応用（特別角・2点間の距離・空間の対角線）",
      formula: tex`AB = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}, \qquad d = \sqrt{a^2 + b^2 + c^2}`,
      summary: "三平方の定理は、三角定規の辺の比（1 : 1 : √2 と 1 : 2 : √3）、座標平面上の2点間の距離、円の弦の長さ、直方体の対角線や円錐・角錐の高さなど、平面・空間のあらゆる計量に応用できる。",
      conditions: "直方体の3辺を a, b, c (> 0) とする。空間図形では、求める線分を含む直角三角形の断面を取り出して2次元で考えるのが基本。",
      steps: [
        {
          text: "座標平面の2点 A(x_1, y_1), B(x_2, y_2) では、x 軸・y 軸に平行な辺 |x_2 - x_1|, |y_2 - y_1| で直角三角形を作る。",
          math: tex`AB = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}`
        },
        {
          text: "直方体（縦 a, 横 b, 高さ c）では、まず底面の対角線 l² = a² + b² を求め、次に高さ c との直角三角形で空間対角線を求める。",
          math: tex`d^2 = l^2 + c^2 = a^2 + b^2 + c^2 \implies d = \sqrt{a^2 + b^2 + c^2}`
        },
        {
          text: "特別な直角三角形（45°-45°-90° は 1 : 1 : √2、30°-60°-90° は 1 : 2 : √3）は比を使って瞬時に辺を出せる。"
        }
      ],
      example: {
        question: "(1) 縦 3 cm、横 4 cm、高さ 12 cm の直方体の対角線の長さ d と、(2) 座標平面の2点 A(1, 2), B(4, 6) 間の距離を求めよ。",
        math: tex`(1)\ d = \sqrt{3^2 + 4^2 + 12^2} = \sqrt{9 + 16 + 144} = \sqrt{169} = 13\text{ cm}, \qquad (2)\ AB = \sqrt{(4 - 1)^2 + (6 - 2)^2} = \sqrt{9 + 16} = 5`,
        answer: "(1) 13 cm　(2) 5"
      },
      keywords: "2点間の距離 直方体の対角線 特別角 三角定規 1:1:√2 1:2:√3 円錐の高さ 弦"
    },
    {
      id: "math-jh-sampling",
      subject: "math",
      level: "middle",
      course: "middle-3",
      unit: "データの活用",
      title: "標本調査と母集団の割合・個数の推定",
      formula: tex`\hat{X} = N \times \frac{r}{n} \qquad (\hat{X} : N = r : n)`,
      summary: "全体を調べる全数調査が難しいとき、母集団から偏りなく無作為に抽出した一部（標本）を調べて全体の傾向を推定するのが標本調査である。標本における割合 r/n が母集団の割合にほぼ等しいとみなして全体の個数や平均を推定する。",
      conditions: "N は母集団の大きさ、n は標本の大きさ（サンプルサイズ）、r は標本のうち条件を満たす個数。標本に偏りが出ないよう乱数さいや乱数表で無作為抽出することが重要。",
      steps: [
        {
          text: "母集団からどの対象も同じ確率で選ばれるように無作為抽出を行い、大きさ n の標本をとる。"
        },
        {
          text: "標本の中で性質をもつ個数 r の割合 r/n を求め、これが母集団全体の割合 X/N とほぼ等しいとみなす。",
          math: tex`\frac{\hat{X}}{N} = \frac{r}{n}`
        },
        {
          text: "比例式を解いて母集団の推定値 X̂ = N × (r/n) を求める。標本の大きさ n を大きくするほど推定の精度は高まる。"
        }
      ],
      example: {
        question: "合計 600 個の白玉と黒玉が入った袋から無作為に 50 個取り出したところ、白玉は 15 個であった。袋全体に含まれる白玉の個数を推定せよ。",
        math: tex`\hat{X} : 600 = 15 : 50 \implies \hat{X} = 600 \times \frac{15}{50} = 180`,
        answer: "およそ 180 個。"
      },
      keywords: "標本調査 母集団 標本 全数調査 無作為抽出 乱数 推定 比率 データの活用"
    }
  );
}

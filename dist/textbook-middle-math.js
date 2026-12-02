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
      title: "正の数・負の数の足し算・引き算と絶対値",
      formula: tex`(+a) - (+b) = (+a) + (-b), \qquad a - (-b) = a + b`,
      summary: "引き算は「引く数の符号（＋・−）を反対にして足し算」に直して計算しよう。数直線上で 0 からの距離を絶対値といい、同じ符号同士の和は絶対値を足し、違う符号同士は絶対値の差に大きい方の符号をつける。",
      conditions: "a, b は整数・小数・分数など（数直線上の数）。数直線で右にある数ほど大きく、マイナスの数同士は 0 から遠いほど小さくなる。",
      steps: [
        {
          text: "引き算を見たら、まず「符号を反対にして足し算」に書き換えよう。マイナスを引くとプラスを足すことと同じになる。",
          math: tex`(+5) - (-3) = (+5) + (+3) = +8`
        },
        {
          text: "同じ符号同士の足し算は共通の符号をつけて絶対値を足す。違う符号同士は、絶対値が大きい方の符号をつけて絶対値の差をとろう。",
          math: tex`(-7) + (+12) = +(12 - 7) = +5`
        },
        {
          text: "3つ以上の数を足すときは、プラスの数同士・マイナスの数同士を先にまとめてから計算するとミスが減る。"
        }
      ],
      example: {
        question: "(-7) - (-12) + (-9) を計算しよう。",
        math: tex`(-7) - (-12) + (-9) = (-7) + (+12) + (-9) = (-16) + 12 = -4`,
        answer: "-4"
      },
      keywords: "正の数 負の数 加法 減法 絶対値 符号 数直線 交換法則 結合法則 足し算 たし算 引き算 ひき算"
    },
    {
      id: "math-jh-signed-product",
      subject: "math",
      level: "middle",
      course: "middle-1",
      unit: "正の数・負の数",
      title: "正の数・負の掛け算・割り算・累乗と計算の順",
      formula: tex`(-)\times(-) = (+), \qquad (-)\times(+) = (-)`,
      summary: "掛け算・割り算の答えの符号は、マイナスの数が偶数個ならプラス、奇数個ならマイナスになると覚えると分かりやすい。割り算は逆数の掛け算に直し、累乗（同じ数を繰り返し掛ける計算）と括弧の有無に気をつけよう。",
      conditions: "0 で割ることはできない。(-2)² = (-2)×(-2) = +4 と、-2² = -(2×2) = -4 の違いに注意しよう。",
      steps: [
        {
          text: "割り算は「割る数の逆数（分母と分子を入れ替えた数）」を掛ける形に直し、式の中のマイナスの個数で符号を先に決めよう。",
          math: tex`a \div b = a \times \frac{1}{b} \quad (b \neq 0)`
        },
        {
          text: "累乗は同じ数を何回掛けるかを右上の小さな数字（指数）で表す。括弧の外に指数があるときだけマイナスも一緒に掛ける。",
          math: tex`(-2)^2 = (-2)\times(-2) = 4, \qquad -2^2 = -(2\times 2) = -4`
        },
        {
          text: "四則が混じった式は「①括弧内と累乗 → ②掛け算・割り算 → ③足し算・引き算」の順で計算しよう。"
        }
      ],
      example: {
        question: "(-2)³ × 3 + (-18) ÷ (-6) を計算しよう。",
        math: tex`(-2)^3 \times 3 + (-18) \div (-6) = (-8) \times 3 + 3 = -24 + 3 = -21`,
        answer: "-21"
      },
      keywords: "乗法 除法 累乗 指数 逆数 四則演算 計算の順序 符号 掛け算 かけ算 割り算 わり算"
    },
    {
      id: "math-jh-prime-tree",
      subject: "math",
      level: "middle",
      course: "middle-1",
      unit: "正の数・負の数",
      title: "素数と自然数の素因数分解",
      formula: tex`\text{自然数} = \text{素数の積} \qquad (\text{例：} 12 = 2^2 \times 3)`,
      summary: "1 とその数自身しか約数をもたない 2 以上の自然数を素数（2, 3, 5, 7, 11, …）という。2 以上の自然数は必ず素数だけの掛け算（素因数分解）に表せ、約数や公倍数、2乗になる数を調べるのに役立つ。",
      conditions: "1 は素数に含めない。2 はただ 1 つの偶数の素数。同じ素数が複数あるときは累乗の形でまとめよう。",
      steps: [
        {
          text: "与えられた自然数を、2, 3, 5, 7, … のように小さい素数から順に割り切れなくなるまで割っていこう。"
        },
        {
          text: "割った答え（商）が素数になったら終了。割った素数と最後の商をすべて掛け算の形で並べる。",
          math: tex`36 = 2 \times 18 = 2 \times 2 \times 9 = 2 \times 2 \times 3 \times 3`
        },
        {
          text: "同じ素数の掛け算は累乗（指数）を使ってスッキリ整理しよう。",
          math: tex`36 = 2^2 \times 3^2`
        }
      ],
      example: {
        question: "60 を素因数分解し、60 にできるだけ小さい自然数を掛けてある自然数の2乗にするには何を掛ければよいか求めよう。",
        math: tex`60 = 2^2 \times 3 \times 5, \qquad 60 \times 15 = 2^2 \times 3^2 \times 5^2 = 30^2`,
        answer: "素因数分解は 2²×3×5。3 と 5 を 1 つずつ補えばよいので、掛ける最小の自然数は 15（30の2乗になる）。"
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
      summary: "データの近くにキリのいい基準の値（仮の平均）を決め、それぞれの値から基準を引いた「差（＋・−）」の平均を基準に足すと、本当の平均が求まる。大きい数の平均も暗算でラクに計算できる。",
      conditions: "x₀ は自分で計算しやすいように選ぶ基準の値（仮の平均）、n はデータの個数。どの値を基準に選んでも答えは同じになる。",
      steps: [
        {
          text: "データの真ん中あたりにあるキリのいい数（80点、150cm など）を基準の値（仮の平均）に決めよう。"
        },
        {
          text: "それぞれのデータから基準を引いた「差」を正の数・負の数で出し、その差を全部足して個数で割る。",
          math: tex`\text{差の平均} = \frac{\text{基準との差の合計}}{\text{データの個数}}`
        },
        {
          text: "最初に決めた基準の値に「差の平均」を足せば、もとのデータの平均値が求められる。",
          math: tex`\text{平均} = \text{基準の値} + \text{差の平均}`
        }
      ],
      example: {
        question: "5人のテストの点数が 78, 84, 77, 86, 80 点のとき、80 点を基準にして平均点を求めよう。",
        math: tex`\text{差：}-2,\, +4,\, -3,\, +6,\, 0 \;\to\; 80 + \frac{(-2)+4+(-3)+6+0}{5} = 80 + \frac{5}{5} = 81`,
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
      formula: tex`a \times b = ab, \qquad a \div b = \frac{a}{b}`,
      summary: "文字式では掛け算の記号 × を省き、数を文字の前に書き、同じ文字の掛け算は累乗で表す。割り算は ÷ を使わず分数の形にする。文字に数を当てはめることを「代入」、計算した結果を「式の値」という。",
      conditions: "分母にくる文字 b は b ≠ 0。負の数を代入するときは、符号ミスを防ぐため必ず括弧をつけて当てはめよう。",
      steps: [
        {
          text: "掛け算は × を省き、数を先頭・文字は原則アルファベット順に並べる。1×a の「1」や (-1)×a の「1」は書かない。",
          math: tex`b \times (-1) \times a \times a = -a^2 b`
        },
        {
          text: "割り算は分数の形に書き換えよう。括弧のついた式を割るときは、塊ごと分子にのせて括弧を外す。",
          math: tex`(x + y) \div 3 = \frac{x + y}{3}`
        },
        {
          text: "式の値を求めるときは、省かれていた × を思い出し、負の数は括弧をつけて代入してから計算しよう。"
        }
      ],
      example: {
        question: "a = -3, b = 4 のとき、式 2a² - 3ab の値を求めよう。",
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
      title: "項と係数・一次式の計算と分配法則",
      formula: tex`ax + bx = (a + b)x, \qquad m(ax + b) = amx + bm`,
      summary: "足し算でつないだときの1つ1つのパーツを「項」、文字の前に掛かっている数を「係数」という。同じ文字の項同士は係数を足し引きしてまとめ、括弧は分配法則で外の数をすべての項に掛けて外そう。",
      conditions: "括弧の前にマイナスがあるときは、括弧内のすべての項の符号が反対になることに気をつけよう。",
      steps: [
        {
          text: "分配法則を使って、括弧の外にある数を括弧内のすべての項に掛けよう。",
          math: tex`-2(4x - 7) = (-2)\times 4x + (-2)\times(-7) = -8x + 14`
        },
        {
          text: "文字のついた項同士、数だけの項同士をそれぞれ集めて計算しよう。",
          math: tex`6x - 8x = (6 - 8)x = -2x`
        },
        {
          text: "文字の項（-2x など）と数の項（-1 など）はこれ以上まとめられないので、そのまま答えにする。"
        }
      ],
      example: {
        question: "3(2x - 5) - 2(4x - 7) を計算して簡単にしよう。",
        math: tex`3(2x - 5) - 2(4x - 7) = 6x - 15 - 8x + 14 = -2x - 1`,
        answer: "-2x - 1"
      },
      keywords: "一次式 項 係数 分配法則 同類項 括弧を外す かっこを外す 文字式の計算"
    },
    {
      id: "math-jh-equations-context",
      subject: "math",
      level: "middle",
      course: "middle-1",
      unit: "文字の式",
      title: "等式・不等式による数量の表し方",
      formula: tex`A = B\ (\text{等式}), \qquad A \le B,\; A < B\ (\text{不等式})`,
      summary: "2つの数量が等しい関係を等号（＝）で結んだ式が「等式」、大小関係を不等号（＜, ≦, ＞, ≧）で結んだ式が「不等式」である。単位を揃えて、左辺と右辺が同じ種類の量になるように式を立てよう。",
      conditions: "「以上（≧）」「以下（≦）」はその数を含み、「より大きい（＞）」「未満（＜）」はその数を含まない。",
      steps: [
        {
          text: "分からない数や変わる数を x などの文字で表し、円・cm・分などの単位をすべて揃えよう。"
        },
        {
          text: "「等しい・同じ・ちょうど」なら ＝、「以上・以下・未満・より大きい」なら当てはまる不等号を選ぼう。",
          math: tex`\text{おつり} = \text{出したお金} - \text{代金}`
        },
        {
          text: "左辺と右辺がどちらも同じ単位の量を表しているか、文章の意味と合っているかを最後に見直そう。"
        }
      ],
      example: {
        question: "1個 120 円のりんごを x 個買い、1000 円出したときのおつりが 280 円以上になる関係を不等式で表そう。",
        math: tex`1000 - 120x \ge 280`,
        answer: "1000 - 120x ≧ 280（x = 6 のときおつりはちょうど 280 円）"
      },
      keywords: "等式 不等式 不等号 立式 文章題 以上 以下 未満 数量の関係"
    },
    {
      id: "math-linear-equation",
      subject: "math",
      level: "middle",
      course: "middle-1",
      unit: "方程式",
      title: "等式の性質と一次方程式の解き方",
      formula: tex`ax + b = c \;\to\; x = \frac{c - b}{a} \quad (a \neq 0)`,
      summary: "等式の両辺に同じ数を足す・引く・掛ける・（0以外の数で）割ってもつり合いは保たれる。この性質から使える「移項」で文字の項を左辺、数の項を右辺に集め、x ＝ □ の形にしよう。",
      conditions: "a ≠ 0。小数や分数があるときは、最初に両辺に 10 や 100、分母の公倍数を掛けて整数に直すとぐっと解きやすい。",
      steps: [
        {
          text: "括弧があれば先に外し、小数や分数があれば両辺に同じ数を掛けてすべて整数の式に直そう。"
        },
        {
          text: "項は符号を反対にして反対の辺へ移せる（移項）。文字の項は左辺、数だけの項は右辺に集めよう。",
          math: tex`5x - 7 = 2x + 11 \;\to\; 5x - 2x = 11 + 7`
        },
        {
          text: "ax = □ の形になったら両辺を x の前の数 a で割って答えを出し、もとの式に代入して両辺が一致するか確かめよう。",
          math: tex`3x = 18 \;\to\; x = 6`
        }
      ],
      example: {
        question: "一次方程式 5x - 7 = 2x + 11 を解こう。",
        math: tex`5x - 2x = 11 + 7 \;\to\; 3x = 18 \;\to\; x = 6`,
        answer: "x = 6（確かめ：左辺 5×6 - 7 = 23、右辺 2×6 + 11 = 23）"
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
      formula: tex`a : b = c : d \;\to\; ad = bc`,
      summary: "2つの比が等しいことを表す比例式では、「外側の積 ＝ 内側の積」が必ず成り立つ。文字の入った比の方程式をすっきりと一次方程式に直して解ける便利な性質である。",
      conditions: "b ≠ 0, d ≠ 0。a : b の比の値は分数 a/b で表せる。式の塊に掛けるときは必ず括弧をつけよう。",
      steps: [
        {
          text: "2つの比が等しいとは、それぞれの比の値（分数）が等しいことと同じである。",
          math: tex`a : b = c : d \;\to\; \frac{a}{b} = \frac{c}{d}`
        },
        {
          text: "両辺に分母の積 bd を掛けて分母を払うと、「外側の積 ＝ 内側の積」の公式が得られる。",
          math: tex`a \times d = b \times c`
        },
        {
          text: "出てきた一次方程式を解いて x を求めよう。(x + 2) のような式は括弧をつけてから掛けるのがポイント。"
        }
      ],
      example: {
        question: "比例式 (x + 2) : 9 = 4 : 3 を解こう。",
        math: tex`3(x + 2) = 9 \times 4 \;\to\; 3(x + 2) = 36 \;\to\; x + 2 = 12 \;\to\; x = 10`,
        answer: "x = 10（確かめ：12 : 9 = 4 : 3）"
      },
      keywords: "比例式 比の値 外項の積 内項の積 比 方程式"
    },
    {
      id: "math-jh-proportion-graph",
      subject: "math",
      level: "middle",
      course: "middle-1",
      unit: "比例・反比例",
      title: "関数・変域と点の座標の表し方",
      formula: tex`\text{点の座標 } (x,\, y), \qquad a \le x \le b \text{（変域）}`,
      summary: "x の値を1つ決めると y の値もただ1つに決まるとき、「y は x の関数である」という。x や y がとりうる範囲を不等号で表したものが「変域」、横と縦の目盛りで点の位置を表したものが「座標」である。",
      conditions: "横軸が x 軸、縦軸が y 軸、交わる点が原点 O(0, 0)。端の値を変域に含むときは黒丸 ●（≦, ≧）、含まないときは白丸 ○（＜, ＞）で表す。",
      steps: [
        {
          text: "点の座標 (x, y) は、原点 O(0, 0) から横（x 軸方向）に x、縦（y 軸方向）に y だけ進んだ場所を表す。"
        },
        {
          text: "x の変域が与えられたら、その両端の x を式に代入してグラフの端の位置を確かめよう。",
          math: tex`y = 2x \text{ で } -3 \le x \le 4 \text{ の両端は } (-3,\, -6) \text{ と } (4,\, 8)`
        },
        {
          text: "グラフがいちばん低くなる y が最小値、いちばん高くなる y が最大値になる。小さい数を左、大きい数を右に書いて変域を完成させよう。"
        }
      ],
      example: {
        question: "関数 y = 2x で、x の変域が -3 ≦ x ≦ 4 のとき、y の変域と両端の点の座標を求めよう。",
        math: tex`x = -3 \text{ のとき } y = -6, \qquad x = 4 \text{ のとき } y = 8 \;\to\; -6 \le y \le 8`,
        answer: "y の変域は -6 ≦ y ≦ 8、両端の座標は (-3, -6) と (4, 8)。"
      },
      keywords: "関数 変数 変域 座標 原点 x軸 y軸 グラフ"
    },
    {
      id: "math-proportion",
      subject: "math",
      level: "middle",
      course: "middle-1",
      unit: "比例・反比例",
      title: "比例の式とグラフ",
      formula: tex`y = ax \quad (a \neq 0), \qquad a = \frac{y}{x}`,
      summary: "x が 2 倍、3 倍になると y も 2 倍、3 倍になる関係が比例である。どの組でも y ÷ x の値はいつも同じ「比例定数 a」になり、グラフは原点 O(0, 0) を通るまっすぐな直線になる。",
      conditions: "比例定数 a は 0 でない数。a > 0 のときは右上がり（右上と左下を通る）、a < 0 のときは右下がり（左上と右下を通る）の直線になる。",
      steps: [
        {
          text: "「y は x に比例する」と書いてあったら、まず比例の式 y = ax と置こう。"
        },
        {
          text: "分かっている 1 組の x と y の値を代入して、比例定数 a = y ÷ x を求めよう。",
          math: tex`y = ax \;\to\; a = \frac{y}{x}`
        },
        {
          text: "グラフを描くときは、原点 (0, 0) と目盛りの交点になる点（(1, a) など）を1つ見つけて定規で結べばよい。"
        }
      ],
      example: {
        question: "y は x に比例し、x = -4 のとき y = 12 である。y を x の式で表し、x = 5 のときの y の値を求めよう。",
        math: tex`a = \frac{12}{-4} = -3 \;\to\; y = -3x, \qquad x = 5 \text{ のとき } y = -3 \times 5 = -15`,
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
      summary: "x が 2 倍、3 倍になると y は 1/2 倍、1/3 倍になる関係が反比例である。どの組でも x × y の積がいつも同じ「比例定数 a」になり、グラフは x 軸や y 軸にぶつからない 2 本の滑らかな曲線（双曲線）になる。",
      conditions: "a ≠ 0、x ≠ 0。a > 0 なら右上と左下、a < 0 なら左上と右下に 2 本の曲線が対になって現れる。",
      steps: [
        {
          text: "「y は x に反比例する」と書いてあったら、y = a/x または xy = a と置こう。"
        },
        {
          text: "分かっている 1 組の x と y を掛けるだけで、比例定数 a がすぐに求まる。",
          math: tex`a = x \times y`
        },
        {
          text: "グラフを描くときは、掛けて a になる整数の組 (x, y) をいくつかとって、軸に触れないように滑らかに結ぼう。"
        }
      ],
      example: {
        question: "y は x に反比例し、x = 3 のとき y = -8 である。y を x の式で表し、x = -6 のときの y の値を求めよう。",
        math: tex`a = 3 \times (-8) = -24 \;\to\; y = -\frac{24}{x}, \qquad x = -6 \text{ のとき } y = -\frac{24}{-6} = 4`,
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
      formula: tex`AB \perp CD\ (\text{垂直}), \qquad AB \parallel CD\ (\text{平行})`,
      summary: "2つの直線が直角に交わるとき ⊥（垂直）、どこまで伸ばしても交わらないとき ∥（平行）と表す。点と直線の距離は垂線の長さで測る。空間では交わらず平行でもない2直線を「ねじれの位置」にあるという。",
      conditions: "直線は両側に限りなく伸び、半直線は片側だけ伸び、線分は両端がある。同じ平面上の2直線は「交わる」か「平行」のどちらか。",
      steps: [
        {
          text: "点 P から直線 l に垂直な線（垂線）PH を下ろしたとき、線分 PH の長さが点 P と直線 l の最短の距離になる。"
        },
        {
          text: "空間にある2直線の位置関係は「①交わる」「②平行である」「③ねじれの位置にある」の 3 パターンに分かれる。"
        },
        {
          text: "見取図からねじれの位置の辺を探すときは、まず「交わる辺」と「平行な辺」をすべて消していくと、残った辺が確実に答えになる。"
        }
      ],
      example: {
        question: "立方体 ABCD-EFGH（上の面が ABCD、下の面が EFGH）で、辺 AB とねじれの位置にある辺をすべて答えよう。",
        math: tex`\text{交わる辺：} AD,\, BC,\, AE,\, BF, \qquad \text{平行な辺：} DC,\, EF,\, HG`,
        answer: "残った 辺 CG、辺 DH、辺 EH、辺 FG の 4 本。"
      },
      keywords: "直線 半直線 線分 垂直 平行 垂線 距離 ねじれの位置 平面と直線"
    },
    {
      id: "math-jh-plane-transforms",
      subject: "math",
      level: "middle",
      course: "middle-1",
      unit: "平面図形",
      title: "図形の移動（平行移動・回転移動・対称移動）",
      formula: tex`\text{平行移動・回転移動・対称移動} \qquad (\text{対応する辺と角はすべて等しい})`,
      summary: "図形の形と大きさを変えずに位置だけを変える基本の動きは、平行移動・回転移動・対称移動の 3 つ。どの移動でも、対応する辺の長さや角の大きさはそのまま保たれる。",
      conditions: "回転移動のうちちょうど 180° 回す特別な移動を「点対称移動」という。対称移動は紙を折り返すイメージで考えると分かりやすい。",
      steps: [
        {
          text: "平行移動：図形を一定の方向に一定の距離だけ滑らせる。対応する点を結ぶ線分はすべて平行で同じ長さになる。",
          math: tex`AA' \parallel BB', \qquad AA' = BB'`
        },
        {
          text: "回転移動：回転の中心 O のまわりに一定の角だけ回す。中心 O から対応する点までの距離と回転角がどこも同じになる。",
          math: tex`OA = OA', \qquad \angle AOA' = \angle BOB'`
        },
        {
          text: "対称移動：対称の軸 l を折り目として折り返す。軸 l は対応する点 A と A' を結ぶ線分の垂直二等分線になる。",
          math: tex`l \perp AA', \qquad AM = A'M`
        }
      ],
      example: {
        question: "中心 O の正六角形 ABCDEF（反時計回り）で、△OAB を点 O を中心に反時計回りに 120° 回転移動するとどの三角形に重なるか。また点 A を直線 l で対称移動して点 A' になり、A と l の距離が 4 cm のとき、線分 AA' の長さを求めよう。",
        math: tex`\frac{360^\circ}{6} = 60^\circ \;\to\; 120^\circ = 60^\circ \times 2, \qquad AA' = 4 \times 2 = 8\text{ cm}`,
        answer: "2つ分回るので △OCD に重なる。また線分 AA' の長さは 8 cm。"
      },
      keywords: "平行移動 回転移動 対称移動 点対称 対称の軸 回転の中心 平面図形"
    },
    {
      id: "math-jh-basic-construction",
      subject: "math",
      level: "middle",
      course: "middle-1",
      unit: "平面図形",
      title: "基本の作図と等しい距離の点の集まり",
      formula: tex`PA = PB \quad (\text{垂直二等分線}), \qquad \angle AOP = \angle BOP \quad (\text{角の二等分線})`,
      summary: "定規（直線を引く）とコンパス（等しい長さをとる）だけを使う基本作図は「垂直二等分線」「角の二等分線」「垂線」の 3 つ。「2点から等距離なら垂直二等分線」「2辺から等距離なら角の二等分線」と覚えて使い分けよう。",
      conditions: "作図では定規の目盛りや分度器は使わない。コンパスで描いた弧や交点は消さずに残しておこう。",
      steps: [
        {
          text: "垂直二等分線：点 A, B から同じ半径の円を描き、2つの交点を結ぶ。この線上のどの点 P も PA = PB（A と B から同じ距離）になる。"
        },
        {
          text: "角の二等分線：頂点 O から円を描いて2辺との交点 A, B をとり、さらに A, B から同じ半径の円の交点 C を O と結ぶ。線上の点は2辺から同じ距離になる。"
        },
        {
          text: "垂線：点 P から直線 l と2点で交わる円を描き、その2点から同じ半径の円の交点と P を結ぶと、直線 l に垂直な線が引ける。"
        }
      ],
      example: {
        question: "2点 A, B（AB = 6 cm）から等しい距離にあり、さらに ∠XOY の2辺 OX, OY からも等しい距離にある点 P の作図方法と、線分 AB の垂直二等分線と AB の交点 M における AM の長さを答えよう。",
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
      title: "円と扇形の弧の長さ・面積",
      formula: tex`l = 2\pi r \times \frac{a}{360}, \qquad S = \pi r^2 \times \frac{a}{360} = \frac{1}{2}lr`,
      summary: "扇形の弧の長さ l と面積 S は、もとの円の円周（2πr）と面積（πr²）に、中心角の割合「a/360」を掛けて求めよう。中心角が分からなくても、弧の長さ l と半径 r から S = (1/2)lr で一発で出せる。",
      conditions: "r は半径（r > 0）、a は中心角の度数（0 < a < 360）、π は円周率。",
      steps: [
        {
          text: "扇形は円をピザのように切り分けた形なので、弧の長さも面積も「中心角 ÷ 360°」の割合に比例する。",
          math: tex`\text{割合} = \frac{a}{360}`
        },
        {
          text: "円周 2πr に割合を掛ければ弧の長さ l、円の面積 πr² に割合を掛ければ面積 S が求まる。",
          math: tex`l = 2\pi r \times \frac{a}{360}, \qquad S = \pi r^2 \times \frac{a}{360}`
        },
        {
          text: "三角形の面積（底辺 × 高さ ÷ 2）に似た公式 S = (1/2)lr を使うと、弧の長さと半径だけから面積がすぐ求まる。",
          math: tex`S = \frac{1}{2}lr`
        }
      ],
      example: {
        question: "半径 6 cm、中心角 120° の扇形の弧の長さ l と面積 S を求めよう。",
        math: tex`l = 2\pi \times 6 \times \frac{120}{360} = 4\pi\text{ cm}, \qquad S = \pi \times 6^2 \times \frac{120}{360} = 12\pi\text{ cm}^2`,
        answer: "弧の長さ 4π cm、面積 12π cm²（S = (1/2)×4π×6 = 12π cm² でも一致）。"
      },
      keywords: "おうぎ形 扇形 弧の長さ 面積 中心角 円周率 π 1/2lr"
    },
    {
      id: "math-jh-solid-types",
      subject: "math",
      level: "middle",
      course: "middle-1",
      unit: "空間図形",
      title: "立体の分類と正多面体",
      formula: tex`\text{正多面体は 5 種類（正四・正六・正八・正十二・正二十面体）}`,
      summary: "立体は「柱（角柱・円柱）」「錐（角錐・円錐）」「球」などに分類できる。平面だけで囲まれた立体を多面体といい、すべての面が合同な正多角形で、どの頂点にも同じ数の面が集まる正多面体は 5 種類しか存在しない。",
      conditions: "円柱・円錐・球は曲面があるので多面体ではない。正六面体は立方体のこと。",
      steps: [
        {
          text: "平行で合同な底面が上下に 2 つある立体が「柱」、底面が 1 つで上が 1 点にとがっている立体が「錐」である。"
        },
        {
          text: "正多面体の面の形を覚えよう。正四・正八・正二十面体は「正三角形」、正六面体は「正方形」、正十二面体は「正五角形」でできている。"
        },
        {
          text: "凸多面体では、頂点の数 − 辺の数 ＋ 面の数 ＝ 2 が成り立つ。頂点・辺・面の数を確認するのに使える。",
          math: tex`\text{立方体：頂点 } 8 - \text{辺 } 12 + \text{面 } 6 = 2`
        }
      ],
      example: {
        question: "正八面体の面の形と、面の数・頂点の数・辺の数を答えよう。",
        math: tex`\text{面：正三角形が } 8\text{ 枚}, \qquad \text{頂点：} 6, \qquad \text{辺：} 12`,
        answer: "面の形は正三角形。面の数は 8、頂点の数は 6、辺の数は 12（確認：6 - 12 + 8 = 2）。"
      },
      keywords: "立体 多面体 正多面体 角柱 角錐 頂点 辺 面 立方体"
    },
    {
      id: "math-jh-solid-views",
      subject: "math",
      level: "middle",
      course: "middle-1",
      unit: "空間図形",
      title: "見取図・展開図・投影図と回転体",
      formula: tex`\text{立面図（正面）} + \text{平面図（真上）} \;\to\; \text{立体の形}`,
      summary: "立体を表す図には見取図・展開図・投影図がある。投影図では、正面から見た「立面図」と真上から見た「平面図」をセットにして立体を読み取る。平面図形を直線のまわりに 1 回転させてできる立体を「回転体」という。",
      conditions: "回転体を軸に垂直に切ると、円柱や円錐のように中心まで詰まった部分では円板、中空の部分では円環になる。軸を含む平面で切ると、切り口は軸について対称になる。",
      steps: [
        {
          text: "投影図を見るときは、まず立面図（上側・正面）で高さや側面の形を、平面図（下側・真上）で底面の形を確かめよう。"
        },
        {
          text: "平面図の真ん中に点や対角線が描かれているときは、円錐や角錐の「とがった頂点」が真上から見えている印である。"
        },
        {
          text: "回転体では、軸から一番遠い辺までの長さが「半径」、軸に沿った長さが「高さ」になる。長方形を回すと円柱、直角三角形を回すと円錐、半円を回すと球ができる。"
        }
      ],
      example: {
        question: "立面図が底辺 6 cm・高さ 8 cm の二等辺三角形、平面図が直径 6 cm で中心に点がある円である立体は何か。また、横 3 cm・縦 5 cm の長方形を縦の辺を軸に1回転させた立体を答えよう。",
        math: tex`\text{円錐：半径 } r = \frac{6}{2} = 3\text{ cm},\; h = 8\text{ cm}, \qquad \text{円柱：半径 } r = 3\text{ cm},\; h = 5\text{ cm}`,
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
      formula: tex`V = Sh, \qquad S_{\text{表}} = 2S + S_{\text{側}}`,
      summary: "角柱や円柱の体積は「底面積 × 高さ」で求められる。側面を展開すると「横＝底面の周の長さ、縦＝高さ」の長方形になるので、表面積は上下 2 枚の底面積に側面積を足して求めよう。",
      conditions: "S は底面積、h は高さ、r は円柱の底面の半径。底面は上と下に 2 枚あることを忘れないようにしよう。",
      steps: [
        {
          text: "底面と同じ形を高さ h だけまっすぐ積み上げた形なので、体積は V = 底面積 × 高さ になる。",
          math: tex`\text{角柱・円柱：} V = Sh \qquad (\text{円柱は } V = \pi r^2 h)`
        },
        {
          text: "側面を開くと1枚の大きな長方形になる。横の長さは底面のぐるり1周の長さ、縦は高さ h である。",
          math: tex`\text{側面積 } S_{\text{側}} = (\text{底面の周の長さ}) \times h \qquad (\text{円柱は } 2\pi r h)`
        },
        {
          text: "上下2枚の底面積（2S）と側面積を足し合わせると表面積が求まる。",
          math: tex`S_{\text{表}} = 2S + S_{\text{側}}`
        }
      ],
      example: {
        question: "底面の半径 4 cm、高さ 5 cm の円柱の体積 V と表面積 S_表 を求めよう。",
        math: tex`V = \pi \times 4^2 \times 5 = 80\pi\text{ cm}^3, \qquad S_{\text{表}} = 2(\pi \times 4^2) + (2\pi \times 4)\times 5 = 72\pi\text{ cm}^2`,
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
      summary: "角錐や円錐の体積は、底面と高さが同じ角柱・円柱のちょうど 1/3 になる。「底面積 × 高さ ÷ 3」と覚えると分かりやすい。底面の形を見て先に底面積 S を求めてから計算しよう。",
      conditions: "S は底面積、h は頂点から底面へまっすぐ下ろした高さ、r は円錐の底面の半径。斜めの辺（母線）の長さと高さを間違えないようにしよう。",
      steps: [
        {
          text: "まず底面の形を確認し、三角形・正方形・円などの公式で底面積 S を求めよう。",
          math: tex`\text{正方形の底面：} S = a^2, \qquad \text{円錐の底面：} S = \pi r^2`
        },
        {
          text: "「錐（とがった立体）」の体積は、同じ底面・高さの「柱」の体積の 1/3 になる。",
          math: tex`V = \frac{1}{3} \times S \times h`
        },
        {
          text: "計算するときは、先に 3 で約分できる数を見つけて割ってから掛けるとミスを防げる。"
        }
      ],
      example: {
        question: "(1) 底面の半径 3 cm、高さ 8 cm の円錐の体積と、(2) 底面が一辺 6 cm の正方形で高さ 5 cm の正四角錐の体積を求めよう。",
        math: tex`(1)\ V = \frac{1}{3} \times (\pi \times 3^2) \times 8 = 24\pi\text{ cm}^3, \qquad (2)\ V = \frac{1}{3} \times 6^2 \times 5 = 60\text{ cm}^3`,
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
      summary: "半径 r の球の体積は (4/3)πr³、表面積は同じ半径の円の面積 πr² のちょうど 4 倍（4πr²）になる。語呂合わせの「身の上に心配ある参上（体積）」「心配ある事情（表面積）」も役立つ。",
      conditions: "r は球の半径（r > 0）。半球の表面積を求めるときは、丸い部分 2πr² に切り口の円の面積 πr² を足して 3πr² にするのを忘れないようにしよう。",
      steps: [
        {
          text: "球の体積は、半径 r を 3 回掛ける（単位は cm³）。先に 3 で約分できると計算しやすい。",
          math: tex`V = \frac{4}{3}\pi r^3`
        },
        {
          text: "球の表面積は、同じ半径の円 4 枚分の面積にぴったり等しい（半径 r を 2 回掛ける・単位は cm²）。",
          math: tex`S = 4\pi r^2`
        },
        {
          text: "体積は r³、表面積は r² と覚えると、2つの公式の取り違えを防げる。"
        }
      ],
      example: {
        question: "半径 3 cm の球の体積 V と表面積 S を求めよう。",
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
      formula: tex`S_{\text{側}} = \pi l r, \qquad a = 360^\circ \times \frac{r}{l}`,
      summary: "円錐の側面を開くと、半径が母線の長さ l の扇形になり、その弧の長さは底面の円周 2πr とぴったり一致する。この関係から、側面の扇形の中心角 a と側面積 πlr を素早く求められる。",
      conditions: "l は母線（頂点から底面の円周までの斜めの長さ）、r は底面の半径（l > r > 0）、a は側面の扇形の中心角。",
      steps: [
        {
          text: "側面の扇形の弧の長さと底面の円周 2πr が等しいことから、中心角の割合は「底面の半径 ÷ 母線」になる。",
          math: tex`2\pi l \times \frac{a}{360} = 2\pi r \;\to\; \frac{a}{360} = \frac{r}{l} \;\to\; a = 360^\circ \times \frac{r}{l}`
        },
        {
          text: "扇形の面積 πl² × (r/l) を約分すると、側面積の公式「母線 × 半径 × π」が得られる。",
          math: tex`S_{\text{側}} = \pi l r`
        },
        {
          text: "円錐の表面積を求めるときは、側面積 πlr に底面の円の面積 πr² を足し合わせよう。",
          math: tex`S_{\text{表}} = \pi l r + \pi r^2`
        }
      ],
      example: {
        question: "底面の半径 r = 3 cm、母線の長さ l = 9 cm の円錐について、側面を展開した扇形の中心角 a、側面積、表面積を求めよう。",
        math: tex`a = 360^\circ \times \frac{3}{9} = 120^\circ, \qquad S_{\text{側}} = \pi \times 9 \times 3 = 27\pi\text{ cm}^2, \qquad S_{\text{表}} = 27\pi + 9\pi = 36\pi\text{ cm}^2`,
        answer: "中心角 120°、側面積 27π cm²、表面積 36π cm²。"
      },
      keywords: "円錐 展開図 側面積 表面積 母線 中心角 扇形 おうぎ形 πlr"
    },
    {
      id: "math-jh-histogram",
      subject: "math",
      level: "middle",
      course: "middle-1",
      unit: "データの活用",
      title: "度数分布表・相対度数と累積相対度数",
      formula: tex`\text{相対度数} = \frac{\text{その階級の度数}}{\text{度数の合計}}, \qquad \text{累積相対度数} = \frac{\text{累積度数}}{\text{度数の合計}}`,
      summary: "データを同じ幅の区間（階級）に分けて個数（度数）をまとめた表が度数分布表、柱のグラフにしたものがヒストグラムである。全体に対する割合である「相対度数」を使うと、人数の違う2つのクラス同士でも比べられる。",
      conditions: "各階級の相対度数は 0 以上 1 以下で、すべて足すと 1 になる。各階級の真ん中の値を階級値、一番度数が多い階級の階級値を最頻値という。",
      steps: [
        {
          text: "それぞれの階級に入るデータの個数（度数）と、全部の合計を確かめよう。"
        },
        {
          text: "各階級の度数を合計で割って相対度数を求める。割り切れないときは指定された位まで四捨五入しよう。",
          math: tex`\text{相対度数} = \frac{\text{その階級の度数}}{\text{度数の合計}}, \qquad \text{相対度数の合計} = 1`
        },
        {
          text: "最初の階級からその階級までを順に足し上げた「累積度数」を合計で割ると、そこまでで全体のどれくらいの割合か（累積相対度数）が分かる。"
        }
      ],
      example: {
        question: "生徒 40 人の通学時間の度数分布表で、「10分以上15分未満」の階級の度数が 10 人、この階級までの累積度数が 26 人だった。相対度数と累積相対度数を求めよう。",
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
      formula: tex`\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i`,
      summary: "すべてのデータの値を足し合わせ、データの個数で割って求める代表値。資料全体のならした大きさが分かるが、極端に大きい値や小さい値が 1 つ混じるだけで引っ張られやすい特徴がある。",
      conditions: "n はデータの個数（1 以上の整数）。度数分布表から求めるときは、各階級の「階級値 × 度数」をすべて足してから度数の合計で割ろう。",
      steps: [
        {
          text: "まず、すべてのデータの値を 1 つ残らず足し合わせて合計を求めよう（記号 Σ は「全部足す」という意味）。",
          math: tex`\text{合計} = x_1 + x_2 + \cdots + x_n`
        },
        {
          text: "求めた合計を、データの個数 n で割る。",
          math: tex`\text{平均値} = \frac{\text{データの合計}}{\text{データの個数}}`
        },
        {
          text: "極端に離れた値があるときは、中央値や最頻値もあわせて確認すると資料の特徴を正しくつかめる。"
        }
      ],
      example: {
        question: "5回の小テストの点数が 70, 75, 80, 85, 90 点のとき、平均点を求めよう。",
        math: tex`\bar{x} = \frac{70 + 75 + 80 + 85 + 90}{5} = \frac{400}{5} = 80`,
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
      formula: tex`\text{中央値} = \text{小さい順に並べた真ん中の値}`,
      summary: "データを小さい順に並べたとき、ちょうど真ん中にくる代表値が中央値である。極端に大きい値や小さい値が混じっていても影響を受けにくいので、おこづかいや記録などの比較によく使われる。",
      conditions: "必ず「小さい順」に並べ替えてから真ん中を探そう。もとの順番のまま真ん中をとらないように注意。",
      steps: [
        {
          text: "まず、すべてのデータを小さい順（または大きい順）に並べ替えよう。"
        },
        {
          text: "データの個数が奇数のときは、ちょうど真ん中の 1 つの値がそのまま中央値になる（例：5 個なら 3 番目、7 個なら 4 番目）。",
          math: tex`10,\; 12,\; \underline{15},\; 18,\; 20 \;\to\; \text{中央値は } 15`
        },
        {
          text: "データの個数が偶数のときは、真ん中に並ぶ 2 つの値の平均を中央値にしよう（例：6 個なら 3 番目と 4 番目の平均）。",
          math: tex`12,\; 15,\; \underline{18,\; 22},\; 25,\; 40 \;\to\; \frac{18 + 22}{2} = 20`
        }
      ],
      example: {
        question: "6つのデータ 22, 12, 40, 15, 25, 18 の中央値を求めよう。",
        math: tex`\text{小さい順：} 12,\; 15,\; 18,\; 22,\; 25,\; 40 \;\to\; \frac{18 + 22}{2} = 20`,
        answer: "20（40 のような大きな値があっても、中央値は 20 のまま安定する）"
      },
      keywords: "中央値 メジアン 代表値 小さい順 昇順 外れ値 データの活用"
    },
    {
      id: "math-jh-empirical-frequency",
      subject: "math",
      level: "middle",
      course: "middle-1",
      unit: "データの活用",
      title: "多数回の実験と相対度数から見る確率",
      formula: tex`p \approx \frac{r}{n} \quad (n \text{ が十分大きいとき})`,
      summary: "画鋲の向きのようにどちらが出やすいか計算だけでは分からないことも、同じ実験を何百回も繰り返すと相対度数は次第に一定の値に近づく。この近づく値を、その事柄の起こりやすさ（確率）とみなせる。",
      conditions: "n は実験した全体の回数、r はその事柄が起こった回数。回数が少ないうちは値が上下に大きくぶれ、回数を増やすほど安定していく。",
      steps: [
        {
          text: "同じ条件で実験を繰り返し、全体の回数 n と、注目する結果が出た回数 r を記録しよう。"
        },
        {
          text: "回数が増えるごとの相対度数 r ÷ n を計算して、値がどのように変化するかを確かめる。",
          math: tex`\text{相対度数} = \frac{\text{起こった回数 } r}{\text{実験の回数 } n}`
        },
        {
          text: "回数を十分に増やしたときに相対度数が落ち着く先の値を、その事柄の確率の見積もりとする。"
        }
      ],
      example: {
        question: "画鋲を 500 回投げたところ、針が上向きになったのは 315 回だった。この実験から針が上向きになる確率を見積もろう。",
        math: tex`p \approx \frac{315}{500} = 0.63`,
        answer: "約 0.63（およそ 63% の確率で上向きになると見積もれる）"
      },
      keywords: "相対度数 統計的確率 実験 試行回数 画鋲 画びょう データの活用"
    },

    // ==================== 中2（19項目） ====================
    {
      id: "math-jh-monomial",
      subject: "math",
      level: "middle",
      course: "middle-2",
      unit: "式の計算",
      title: "単項式・多項式の加減と単項式の乗除",
      formula: tex`x^m \times x^n = x^{m+n}, \qquad A \div B = \frac{A}{B}`,
      summary: "多項式の足し算・引き算は、文字の部分がまったく同じ「同類項」同士をまとめる。単項式の掛け算・割り算は数同士・文字同士で計算し、割り算が混じるときは1つの分数にして約分すると確実である。",
      conditions: "割る式（分母）は 0 でない。単項式の次数は掛けられている文字の個数、多項式の次数は各項の中でいちばん大きい次数で決まる。",
      steps: [
        {
          text: "多項式の加減では括弧を外し、文字と指数が完全に同じ同類項同士を係数でまとめよう（x² と x はまとめられない）。",
          math: tex`(3x^2 - 2x) - (x^2 - 5x) = 2x^2 + 3x`
        },
        {
          text: "単項式の掛け算は、符号を決めてから係数同士を掛け、同じ文字は指数を足し合わせよう。"
        },
        {
          text: "割り算が混じる式は、割る式だけを分母に置いた1つの分数に直し、数と文字を丁寧に約分する。"
        }
      ],
      example: {
        question: "6x²y × (-4xy²) ÷ (8x²y) を計算しよう。",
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
      title: "文字式による数の説明と等式の変形",
      formula: tex`\text{偶数：} 2n,\quad \text{奇数：} 2n + 1, \qquad \text{2桁の自然数：} 10a + b`,
      summary: "整数を文字で表して計算し、「3 × (整数)」のような形に整理すれば、どんな数でも成り立つ性質を説明できる。また、等式を「指定された文字 ＝ …」の形に書き換える操作を「等式の変形」という。",
      conditions: "数の説明では「n を整数とする」「十の位を a、一の位を b とする」と最初に宣言しよう。等式の変形では 0 以外の数・文字で割る。",
      steps: [
        {
          text: "偶数・奇数・連続する整数などを文字で表す。連続する3つの整数は n - 1, n, n + 1 と置くと和が 3n になり見通しがよい。",
          math: tex`(n - 1) + n + (n + 1) = 3n`
        },
        {
          text: "最後に共通の数でくくり、「括弧内は整数だから全体はその倍数になる」と結論をまとめよう。"
        },
        {
          text: "等式の変形では、目標の文字を左辺に集め、分母払い・移項・係数で割るの順で「文字 ＝ …」の形に直す。"
        }
      ],
      example: {
        question: "台形の面積の公式 S = (1/2)(a + b)h を、a について解こう。",
        math: tex`2S = (a + b)h \;\to\; a + b = \frac{2S}{h} \;\to\; a = \frac{2S}{h} - b`,
        answer: "a = 2S/h - b（または a = (2S - bh)/h）"
      },
      keywords: "文字式の説明 偶数 奇数 連続する整数 2桁の数 2けたの数 等式の変形 解く"
    },
    {
      id: "math-simultaneous-equations",
      subject: "math",
      level: "middle",
      course: "middle-2",
      unit: "連立方程式",
      title: "連立方程式の解き方（加減法・代入法）",
      formula: tex`\begin{cases} ax + by = c \\ dx + ey = f \end{cases}`,
      summary: "2つの文字を含む2本の方程式をどちらも成り立たせる (x, y) の組を求める。基本は「文字を 1 つ消して一次方程式に直す」こと。係数を揃えて足し引きする「加減法」と、式を当てはめる「代入法」を使い分けよう。",
      conditions: "答えが出たら、元の2つの式どちらにも代入して、左辺と右辺が一致するかを必ず確かめよう。",
      steps: [
        {
          text: "加減法：消したい文字の前の数（係数）が揃うように式を何倍かし、2つの式を足すか引いて 1 文字を消去しよう。"
        },
        {
          text: "代入法：片方の式が y = … や x = … の形なら、もう一方の式にそのまま代入して 1 文字を消去できる。"
        },
        {
          text: "一次方程式で1つ目の文字を出したら、計算しやすい方の元の式に代入して残りの文字を求めよう。"
        }
      ],
      example: {
        question: "連立方程式 2x + 3y = 13、x - y = -1 を解こう。",
        math: tex`y = x + 1 \text{ を代入：} 2x + 3(x + 1) = 13 \;\to\; 5x = 10 \;\to\; x = 2,\; y = 3`,
        answer: "x = 2, y = 3（確かめ：2×2 + 3×3 = 13、2 - 3 = -1）"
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
      formula: tex`\begin{cases} x + y = \text{合計の個数} \\ ax + by = \text{合計の代金} \end{cases}`,
      summary: "分からない数量が 2 種類ある文章題では、それぞれを x, y と置き、問題文から 2 つの等しい関係を見つけて連立方程式を作る。個数と代金、速さと時間、割合の問題などが代表例である。",
      conditions: "求めた答えが問題の意味に合っているか（個数が自然数か、マイナスになっていないかなど）を最後に必ず点検しよう。",
      steps: [
        {
          text: "求めたい 2 つの数量を x, y と決め、円・分・km などの単位がすべてそろっているか確かめよう。"
        },
        {
          text: "「合計の個数」と「合計の代金」のように、問題文の中から 2 つの等式を組み立てる。"
        },
        {
          text: "連立方程式を解いたら、出てきた数が問題の条件に合っているか確かめ、単位をつけて答えよう。"
        }
      ],
      example: {
        question: "1個 120 円のみかんと 1個 180 円のりんごを合わせて 10 個買い、代金の合計が 1440 円だった。それぞれ何個買ったか求めよう。",
        math: tex`\begin{cases} x + y = 10 \\ 120x + 180y = 1440 \end{cases} \;\to\; \begin{cases} 2x + 2y = 20 \\ 2x + 3y = 24 \end{cases} \;\to\; y = 4,\; x = 6`,
        answer: "みかん 6 個、りんご 4 個（確かめ：120×6 + 180×4 = 1440 円）。"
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
      formula: tex`y = ax + b, \qquad a = \frac{y\text{の増加量}}{x\text{の増加量}}`,
      summary: "y = ax + b の形で表される関数を一次関数といい、グラフは直線になる。a は「傾き（変化の割合）」で x が 1 増えたときの y の増え方、b は「切片」で y 軸と交わる点の y 座標を表す。",
      conditions: "a ≠ 0。一次関数ではどの区間でも変化の割合はいつも一定で a に等しい。平行な 2 直線は傾き a が等しい。",
      steps: [
        {
          text: "2点 (x₁, y₁), (x₂, y₂) を通る直線では、まず「yの増加量 ÷ xの増加量」で傾き a を求めよう。",
          math: tex`a = \frac{y_2 - y_1}{x_2 - x_1}`
        },
        {
          text: "求めた傾き a と、通る 1 点の座標を y = ax + b に代入して切片 b を計算する。"
        },
        {
          text: "グラフを描くときは、まず y 軸上の点 (0, b) をとり、そこから「右に 1、縦に a」進んで直線を引こう。"
        }
      ],
      example: {
        question: "2点 (1, 5) と (4, 11) を通る一次関数の式を求めよう。",
        math: tex`a = \frac{11 - 5}{4 - 1} = \frac{6}{3} = 2, \qquad 5 = 2\times 1 + b \;\to\; b = 3 \;\to\; y = 2x + 3`,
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
      title: "一次関数の利用とグラフによる予測",
      formula: tex`y = (\text{1あたりの変化量}) \times x + (\text{はじめの量})`,
      summary: "水を入れる水槽や燃えるろうそく、料金プランのように一定の割合で増減する現象は、「はじめの量＝切片 b」「1あたりの変化量＝傾き a」として一次関数 y = ax + b で表し、先を予測できる。",
      conditions: "水槽が満水になるまで、ろうそくが燃えつきるまでなど、問題に合った x の変域を確かめながら考えよう。",
      steps: [
        {
          text: "スタート時（x = 0）の値を切片 b、x が 1 増えるごとの増減を傾き a として読み取ろう。"
        },
        {
          text: "2つの料金プランや2人の移動を比べるときは、2直線の交点（同じ値になる瞬間）の前後でどちらが大きいか逆転する。",
          math: tex`y_1 = y_2 \text{ となる } x \text{ が切り替わりのポイント}`
        },
        {
          text: "知りたい時刻や量を式に代入して答えを出し、変域の中に収まっているかを確認しよう。"
        }
      ],
      example: {
        question: "はじめに 12 L の水が入っている水槽に、毎分 3 L ずつ水を入れる。x 分後の水量を y L として式をつくり、30 L になるのは何分後か求めよう。",
        math: tex`y = 3x + 12, \qquad 3x + 12 = 30 \;\to\; 3x = 18 \;\to\; x = 6`,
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
      formula: tex`ax + by = c \;\to\; y = -\frac{a}{b}x + \frac{c}{b} \quad (b \neq 0)`,
      summary: "ax + by = c の形の式も、「y ＝ …」に変形すると一次関数の直線グラフが描ける。そして、2つの直線の交点の座標は、2つの式を組み合わせた連立方程式の解とぴったり一致する。",
      conditions: "x = 3 のような式は y 軸に平行な縦の直線、y = 2 のような式は x 軸に平行な横の直線になる。",
      steps: [
        {
          text: "ax + by = c を y について解くと傾きと切片が分かる。切片が分数のときは、式を満たす整数の組 (x, y) を 2 つ探して結ぶと描きやすい。"
        },
        {
          text: "2直線の交点 (p, q) はどちらの直線の上にも乗っている点なので、2つの方程式を同時に満たす。",
          math: tex`\text{2直線の交点の座標} = \text{連立方程式の解 } (x,\, y)`
        },
        {
          text: "グラフで交点のおおよその位置を確認し、正確な座標は連立方程式を解いて求めよう。"
        }
      ],
      example: {
        question: "2直線 y = 2x - 1 と y = -x + 5 の交点の座標を求めよう。",
        math: tex`2x - 1 = -x + 5 \;\to\; 3x = 6 \;\to\; x = 2, \qquad y = 2\times 2 - 1 = 3`,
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
      formula: tex`l \parallel m \;\to\; \text{同位角・錯角が等しい}, \qquad \angle A + \angle B + \angle C = 180^\circ`,
      summary: "向かい合う対頂角はいつでも等しく、2直線が平行なら同位角と錯角も等しくなる。これを使うと、三角形の内角の和が 180° であることや、1つの外角が隣り合わない 2 つの内角の和に等しいことが分かる。",
      conditions: "同位角・錯角が等しくなるのは2直線が平行なときだけ（対頂角は平行でなくてもいつも等しい）。",
      steps: [
        {
          text: "三角形の 1 つの頂点を通る平行線を引くと、錯角と同位角が集まって一直線（180°）になるため、内角の和は 180° である。",
          math: tex`\angle A + \angle B + \angle C = 180^\circ`
        },
        {
          text: "三角形の外角は、隣り合わない 2 つの内角の和に等しい。これを使うと 1 ステップで角が求まる。",
          math: tex`\angle C\text{の外角} = \angle A + \angle B`
        },
        {
          text: "平行線の間で折れ曲がった角を求めるときは、折れ目の頂点を通る平行な補助線を 1 本引くと、錯角・同位角に分けて計算できる。"
        }
      ],
      example: {
        question: "三角形 ABC で ∠A = 65°、∠B = 50° のとき、頂点 C の外角と内角 ∠C を求めよう。",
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
      summary: "n角形の1つの頂点から対角線を引くと (n - 2) 個の三角形に分かれるため、内角の和は 180°×(n - 2) になる。一方、外角の和は何角形であってもいつでも 360° である。",
      conditions: "n は 3 以上の整数。正n角形ではすべての外角が等しいので、1つの外角＝ 360° ÷ n から求めると内角もすぐ分かる。",
      steps: [
        {
          text: "たとえば五角形なら 1 つの頂点から対角線を 2 本引いて 3 個（5 - 2 個）の三角形に分けられる。一般に n 角形は (n - 2) 個になる。",
          math: tex`\text{内角の和} = 180^\circ \times (n - 2)`
        },
        {
          text: "各頂点の「内角 ＋ 外角」は 180° なので、n 個の頂点すべての合計は 180° × n になる。"
        },
        {
          text: "全体 180°n から内角の和 180°(n - 2) を引くと、外角の和はいつも 360° になることが確かめられる。",
          math: tex`\text{外角の和} = 180^\circ n - 180^\circ(n - 2) = 360^\circ`
        }
      ],
      example: {
        question: "正八角形の内角の和、1つの外角、1つの内角を求めよう。",
        math: tex`180^\circ \times (8 - 2) = 1080^\circ, \qquad \text{1つの外角} = \frac{360^\circ}{8} = 45^\circ, \qquad \text{1つの内角} = 180^\circ - 45^\circ = 135^\circ`,
        answer: "内角の和 1080°、1つの外角 45°、1つの内角 135°。"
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
      formula: tex`\triangle ABC \equiv \triangle DEF \quad (\text{対応する辺と角はすべて等しい})`,
      summary: "2つの三角形がぴったり重なる（合同 ≡）ことは、3つの合同条件のどれか 1 つを確かめれば証明できる。証明では「仮定」や「図形の性質」を根拠にして、対応する頂点の順番を揃えて結論へつなげよう。",
      conditions: "「2組の辺と間でない角」や「3組の角」だけでは合同とはいえないので注意しよう。",
      steps: [
        {
          text: "問題文の「仮定（分かっていること）」と「結論（示したいこと）」を分け、使えそうな 2 つの三角形を選ぼう。"
        },
        {
          text: "仮定・共通な辺や角・対頂角・平行線の錯角や同位角から、次の 3 つの合同条件のどれか 1 つを根拠つきで揃える。",
          math: tex`\text{(1) 3組の辺} \qquad \text{(2) 2組の辺とその間の角} \qquad \text{(3) 1組の辺とその両端の角}`
        },
        {
          text: "対応する頂点の順に △ABC ≡ △DEF と書き、「合同な図形の対応する辺（角）は等しい」と結論を結ぼう。"
        }
      ],
      example: {
        question: "2つの線分 AB, CD がそれぞれの中点 O で交わるとき、AC = BD を証明しよう。",
        math: tex`OA = OB,\; OC = OD,\; \angle AOC = \angle BOD\text{（対頂角）} \;\to\; \triangle AOC \equiv \triangle BOD \;\to\; AC = BD`,
        answer: "△AOC と △BOD で、仮定より OA = OB、OC = OD、対頂角より ∠AOC = ∠BOD。2組の辺とその間の角がそれぞれ等しいので △AOC ≡ △BOD。よって対応する辺が等しく AC = BD。"
      },
      keywords: "合同 合同条件 証明 仮定 結論 根拠 対応する頂点 ≡"
    },
    {
      id: "math-jh-isosceles-right",
      subject: "math",
      level: "middle",
      course: "middle-2",
      unit: "図形の合同・証明",
      title: "二等辺三角形・直角三角形の性質と合同条件",
      formula: tex`AB = AC \;\to\; \angle B = \angle C, \qquad \text{直角三角形：斜辺と1鋭角・斜辺と他の1辺}`,
      summary: "2辺が等しい二等辺三角形では2つの底角が等しく、頂角の二等分線は底辺を垂直に2等分する。また直角三角形には、斜辺（直角の向かいの辺）を使う 2 つの特別な合同条件がある。",
      conditions: "逆に「2つの角が等しい三角形は二等辺三角形になる」。正三角形は 3 つの角がすべて 60° の特別な二等辺三角形である。",
      steps: [
        {
          text: "二等辺三角形 ABC（AB = AC）で頂角の二等分線 AD を引くと、△ABD ≡ △ACD となるため、底角 ∠B = ∠C や BD = CD、AD ⊥ BC が示せる。"
        },
        {
          text: "直角三角形ではすでに 90° が等しいので、「斜辺と 1 つの鋭角がそれぞれ等しい」だけで合同になる。",
          math: tex`\angle C = \angle F = 90^\circ,\; AB = DE,\; \angle A = \angle D \;\to\; \triangle ABC \equiv \triangle DEF`
        },
        {
          text: "「斜辺と他の 1 辺がそれぞれ等しい」ときも直角三角形同士は合同になる。証明で直角を見つけたらこの 2 条件を真っ先に疑おう。"
        }
      ],
      example: {
        question: "AB = AC で頂角 ∠A = 40° の二等辺三角形 ABC の底角 ∠B を求めよう。",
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
      formula: tex`AB \parallel DC,\; AD \parallel BC \qquad (\text{対辺・対角が等しく、対角線が中点で交わる})`,
      summary: "2組の向かい合う辺（対辺）がそれぞれ平行な四角形が平行四辺形である。平行四辺形では「対辺が等しい」「対角が等しい」「対角線が中点で交わる」の 3 つの性質が成り立ち、5つの条件のどれか 1 つを示せば平行四辺形と証明できる。",
      conditions: "平行四辺形になる5条件：①2組の対辺が平行、②2組の対辺が等しい、③2組の対角が等しい、④対角線が中点で交わる、⑤1組の対辺が平行で長さが等しい。",
      steps: [
        {
          text: "対角線を 1 本引くと平行線の錯角と共通な辺から 2 つの合同な三角形ができるため、対辺も対角もそれぞれ等しくなる。"
        },
        {
          text: "2 本の対角線の交点を O とすると向かい合う三角形が合同になり、AO = CO、BO = DO（中点で交わる）が分かる。"
        },
        {
          text: "平行四辺形であることを証明するときは、与えられた仮定から一番示しやすい 5 条件の 1 つ（とくに⑤はよく使う）を狙おう。"
        }
      ],
      example: {
        question: "平行四辺形 ABCD で ∠A = 68°、対角線の交点 O について AO = 5 cm、BD = 14 cm のとき、∠C、∠B、AC、BO を求めよう。",
        math: tex`\angle C = 68^\circ, \quad \angle B = 180^\circ - 68^\circ = 112^\circ, \quad AC = 5\times 2 = 10\text{ cm}, \quad BO = \frac{14}{2} = 7\text{ cm}`,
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
      title: "長方形・ひし形・正方形の定義と対角線",
      formula: tex`\text{長方形：} AC = BD, \qquad \text{ひし形：} AC \perp BD`,
      summary: "長方形（4つの角が等しい）、ひし形（4つの辺が等しい）、正方形（4つの角も辺も等しい）はどれも特別な平行四辺形である。対角線が中点で交わる性質に加えて、「長さが等しい」「垂直に交わる」が加わるのがポイント。",
      conditions: "正方形は長方形とひし形の両方の性質をもつ。ひし形や正方形は対角線が直角に交わるので、面積＝対角線 × 対角線 ÷ 2 で求められる。",
      steps: [
        {
          text: "長方形：4つの角がすべて 90° の平行四辺形。対角線の長さが等しい（AC = BD）。"
        },
        {
          text: "ひし形：4つの辺がすべて等しい平行四辺形。対角線が垂直に交わる（AC ⊥ BD）。"
        },
        {
          text: "正方形：長方形とひし形の両方の性質をもつため、対角線は長さが等しく、垂直に中点で交わる。",
          math: tex`\text{正方形：} AC = BD \text{ かつ } AC \perp BD`
        }
      ],
      example: {
        question: "対角線の長さが 8 cm と 6 cm のひし形 ABCD の面積を求めよう。",
        math: tex`S = \frac{1}{2} \times AC \times BD = \frac{1}{2} \times 8 \times 6 = 24\text{ cm}^2`,
        answer: "24 cm²（対角線が垂直に交わるため、長方形のちょうど半分の面積になる）"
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
      formula: tex`l \parallel m \;\to\; \triangle ABC = \triangle A'BC`,
      summary: "2本の平行線の間はどこで測っても幅（高さ）が同じである。そのため、底辺を共有しもう 1 つの頂点が底辺と平行な直線上にある三角形は、形が違っても面積がすべて等しくなる（等積変形）。",
      conditions: "頂点 A を動かす直線 l は、必ず底辺 BC と平行でなければならない。",
      steps: [
        {
          text: "底辺 BC を固定したまま、頂点 A を BC に平行な直線 l の上で動かしても、底辺も高さも変わらないので面積は同じ。",
          math: tex`\triangle ABC = \frac{1}{2} \times BC \times h = \triangle A'BC`
        },
        {
          text: "台形 ABCD（AD ∥ BC）では △ABC = △DBC なので、重なっている △OBC を引くと左右の三角形 △OAB と △ODC の面積も等しくなる。"
        },
        {
          text: "四角形を面積を変えずに三角形に直すときは、対角線を1本引き、それに平行な線を頂点から引いて底辺の延長と交わらせよう。"
        }
      ],
      example: {
        question: "AD ∥ BC の台形 ABCD で対角線の交点を O とする。△ABC の面積が 28 cm²、△OBC の面積が 18 cm² のとき、△ODC の面積を求めよう。",
        math: tex`\triangle DBC = \triangle ABC = 28\text{ cm}^2 \;\to\; \triangle ODC = 28 - 18 = 10\text{ cm}^2`,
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
      title: "樹形図と表による場合の数の数え方",
      formula: tex`\text{並べる（順序あり）：} n(n - 1), \qquad \text{選ぶ（順序なし）：} \frac{n(n - 1)}{2}`,
      summary: "確率を正しく求めるコツは、起こりうるすべての結果を「漏れなく・ダブりなく」数え上げること。2つのさいころなどは縦横の表、カードを並べたり3枚の硬貨を投げたりするときは樹形図を使おう。",
      conditions: "「同時に 2 個取り出す」など順番を区別しないときは、(1と2) と (2と1) をダブって数えないように気をつけよう。",
      steps: [
        {
          text: "同じ色の玉が何個かあっても、1つ1つに番号（赤1、赤2、…）をつけて区別して数えると、どれも同じ起こりやすさになる。"
        },
        {
          text: "2つの試行（さいころ2個など）は縦横の表、3回以上や条件があるときは枝分かれの樹形図を描いて整理しよう。"
        },
        {
          text: "「同時に 2 個選ぶ」ときは順番を区別しないので、小さい番号から順に枝を伸ばすか、並べた数を 2 で割ってダブりを除こう。",
          math: tex`4\text{枚から2枚同時に選ぶ：}\frac{4 \times 3}{2} = 6\text{ 通り}`
        }
      ],
      example: {
        question: "1, 2, 3, 4 のカードから同時に2枚引くとき、数の和が 5 になる確率を求めよう。",
        math: tex`\text{全6通り：}(1,2),(1,3),(1,4),(2,3),(2,4),(3,4), \qquad \text{和が5は2通り} \;\to\; \frac{2}{6} = \frac{1}{3}`,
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
      title: "確率の求め方（同様に確からしい場合）",
      formula: tex`p = \frac{a}{n} \qquad (0 \le p \le 1)`,
      summary: "起こりうるすべての結果が n 通りあり、そのどれが起こることも同じくらい期待できる（「同様に確からしい」）とき、事柄 A が起こる場合の数 a を全体 n で割った分数 a/n を確率という。",
      conditions: "決して起こらない事柄の確率は 0、必ず起こる事柄の確率は 1。分数は約分できるところまで約分して答えよう。",
      steps: [
        {
          text: "どの 1 通りも同じ起こりやすさになるよう区別して（大小のさいころ、玉に番号をつけるなど）、全部で何通りあるか n を数えよう。"
        },
        {
          text: "その中で、条件に当てはまる場合の数 a を表や樹形図で数え上げる。"
        },
        {
          text: "「当てはまる場合の数 ÷ すべての場合の数」の分数をつくり、最後に約分しよう。",
          math: tex`p = \frac{\text{当てはまる場合の数 } a}{\text{すべての場合の数 } n}`
        }
      ],
      example: {
        question: "大小2つのさいころを同時に投げるとき、出る目の和が 7 になる確率を求めよう。",
        math: tex`n = 6 \times 6 = 36\text{ 通り}, \qquad a = 6\text{ 通り}\ ((1,6),(2,5),(3,4),(4,3),(5,2),(6,1)) \;\to\; \frac{6}{36} = \frac{1}{6}`,
        answer: "1/6"
      },
      keywords: "確率 同様に確からしい 場合の数 さいころ 分数 a/n"
    },
    {
      id: "math-jh-probability-complement",
      subject: "math",
      level: "middle",
      course: "middle-2",
      unit: "場合の数・確率",
      title: "起こらない確率と「少なくとも1つ」",
      formula: tex`\text{起こらない確率} = 1 - (\text{起こる確率})`,
      summary: "ある事柄が「起こる確率」と「起こらない確率」を足すと必ず 1 になる。「少なくとも 1 つは〜」という問題は、反対の「1 つも〜ない」確率を先に求めて 1 から引くとずっと簡単に解ける。",
      conditions: "「少なくとも1枚は表」の反対は「すべて裏」、「少なくとも1回は当たる」の反対は「すべてはずれ」と読み替えよう。",
      steps: [
        {
          text: "起こる場合と起こらない場合を合わせると全体（確率 1）になるので、引き算で反対の確率が求まる。",
          math: tex`(\text{起こる確率}) + (\text{起こらない確率}) = 1`
        },
        {
          text: "問題文に「少なくとも1つ〜」とあったら、反対の「全部〜でない」確率を先に計算しよう。"
        },
        {
          text: "1 からその確率を引けば、求めたい確率が一気に求まる。"
        }
      ],
      example: {
        question: "10円硬貨を3枚同時に投げるとき、少なくとも1枚は表が出る確率を求めよう。",
        math: tex`\text{すべて裏：}\frac{1}{8} \;\to\; \text{少なくとも1枚は表：} 1 - \frac{1}{8} = \frac{7}{8}`,
        answer: "7/8"
      },
      keywords: "余事象 起こらない確率 少なくとも1つ 1-p 硬貨 確率"
    },
    {
      id: "math-quartile-range",
      subject: "math",
      level: "middle",
      course: "middle-2",
      unit: "データの活用",
      title: "四分位数と四分位範囲",
      formula: tex`\text{範囲} = \text{最大値} - \text{最小値}, \qquad \text{四分位範囲} = Q_3 - Q_1`,
      summary: "小さい順に並べたデータを 4 等分する 3 つの区切りを、小さい方から第1四分位数 Q₁・第2四分位数 Q₂（中央値）・第3四分位数 Q₃ という。真ん中 50% の散らばりを表す Q₃ - Q₁ を四分位範囲といい、極端な値の影響を受けにくい。",
      conditions: "データの個数が奇数のときは、ど真ん中の Q₂ を除いて前半グループ・後半グループに分け、それぞれの中央値を Q₁, Q₃ としよう。",
      steps: [
        {
          text: "まずデータを小さい順に並べ、全体の中央値（第2四分位数 Q₂）を求める。"
        },
        {
          text: "前半のグループの中央値が第1四分位数 Q₁、後半のグループの中央値が第3四分位数 Q₃ である。"
        },
        {
          text: "第3四分位数から第1四分位数を引くと、データの中心部分の散らばり具合（四分位範囲）が求まる。",
          math: tex`\text{四分位範囲} = Q_3 - Q_1`
        }
      ],
      example: {
        question: "9個のデータ 4, 6, 7, 9, 10, 12, 14, 15, 20 の Q₁, Q₂, Q₃ と四分位範囲を求めよう。",
        math: tex`Q_2 = 10, \qquad Q_1 = \frac{6 + 7}{2} = 6.5, \qquad Q_3 = \frac{14 + 15}{2} = 14.5, \qquad Q_3 - Q_1 = 8`,
        answer: "Q₁ = 6.5、Q₂ = 10、Q₃ = 14.5、四分位範囲は 8（範囲は 20 - 4 = 16）。"
      },
      keywords: "四分位数 第1四分位数 第2四分位数 第3四分位数 四分位範囲 範囲 散らばり"
    },
    {
      id: "math-jh-boxplot-read",
      subject: "math",
      level: "middle",
      course: "middle-2",
      unit: "データの活用",
      title: "箱ひげ図の読み取りと集団の比較",
      formula: tex`\text{最小値} \le Q_1 \le Q_2 \le Q_3 \le \text{最大値}`,
      summary: "箱ひげ図では四分位数と端の値を箱とひげで表す。順位をおよそ4分の1ずつに分けた境界が四分位数であり、複数の集団の散らばりを比較できる。",
      conditions: "箱ひげ図だけでは、データの合計人数や 1 人ずつの点数、正確な平均値（＋印などで特別に描かれない限り）は読み取れないことに注意しよう。 四分位数と同じ値が多いと、四分位数で区切った値の範囲に何人いるかは決まらない。外れ値を別の点で示す形式では、ひげは外れ値を除いた範囲まで伸びる。",
      steps: [
        {
          text: "左ひげの端が最小値、箱の左端が Q₁、箱の中の線が中央値 Q₂、箱の右端が Q₃、右ひげの端が最大値を表す。"
        },
        {
          text: "隣り合う四分位数の距離が短い部分では、対応する順位のデータが狭い範囲に集まっている。同じ値が多い場合は、複数の四分位数が一致することもある。"
        },
        {
          text: "2つの集団を比べるときは、中央値（全体の高さ）と箱の長さ＝四分位範囲（散らばりの大きさ）の両方を見比べよう。"
        }
      ],
      example: {
        question: "20人の小テストの箱ひげ図で、最小値 40、Q₁ = 55、Q₂ = 70、Q₃ = 80、最大値 95 点だった。範囲・四分位範囲と、70点以上の生徒は少なくとも何人いるか答えよう。",
        math: tex`\text{範囲} = 95 - 40 = 55\text{点}, \qquad \text{四分位範囲} = 80 - 55 = 25\text{点}, \qquad 20 \times \frac{1}{2} = 10\text{人}`,
        answer: "範囲 55 点、四分位範囲 25 点。中央値が 70 点なので、70 点以上の生徒は少なくとも 10 人いる。"
      },
      keywords: "箱ひげ図 最小値 最大値 中央値 散らばり 分布の比較 データの活用"
    },

    // ==================== 中3（20項目） ====================
    {
      id: "math-expansion",
      subject: "math",
      level: "middle",
      course: "middle-3",
      unit: "展開と因数分解",
      title: "多項式の展開と乗法公式",
      formula: tex`(x + a)(x + b) = x^2 + (a + b)x + ab, \qquad (x \pm a)^2 = x^2 \pm 2ax + a^2`,
      summary: "掛け算の括弧を外して和の形に直すことを「展開」という。分配法則から生まれる乗法公式を使うと、文字の式の展開だけでなく 102 × 98 のような数の計算も素早く工夫して計算できる。",
      conditions: "2x のように x に係数がついているときや共通の塊があるときは、1 つの文字 M と見立てて公式を当てはめよう。",
      steps: [
        {
          text: "基本の公式は「前の 2 乗 ＋ (足した数)x ＋ 掛桁数」。分配法則で展開して同類項をまとめた形である。",
          math: tex`(x + a)(x + b) = x^2 + (a + b)x + ab`
        },
        {
          text: "同じ式の 2 乗は「前の 2 乗 ± 2×前×後ろ ＋ 後ろの 2 乗」、和と差の積は「2 乗 − 2 乗」と覚えておこう。",
          math: tex`(x + a)(x - a) = x^2 - a^2`
        },
        {
          text: "数の計算に使うときは、100 や 50 などキリのいい数との和や差（例：102 = 100 + 2）に書き換えると暗算できる。"
        }
      ],
      example: {
        question: "(1) (x + 5)(x - 3) と (2) (2x - 3)² を展開し、(3) 乗法公式で 102 × 98 を計算しよう。",
        math: tex`(1)\ x^2 + 2x - 15, \qquad (2)\ 4x^2 - 12x + 9, \qquad (3)\ (100 + 2)(100 - 2) = 10000 - 4 = 9996`,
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
      formula: tex`ma + mb = m(a + b), \qquad x^2 + (a + b)x + ab = (x + a)(x + b)`,
      summary: "多項式を括弧のついた掛け算の形に直すのが「因数分解」で、展開のちょうど逆の操作である。どんな式でも「①まず共通因数をくくり出す → ②乗法公式の逆を使う」の順で進めるのが鉄則。",
      conditions: "それ以上分解できないところまでやりきろう。終わったら頭の中で展開してみて元の式に戻るか確かめると安心。",
      steps: [
        {
          text: "手順1：すべての項に共通して掛かっている数や文字（共通因数）があれば、最初に必ず括弧の外へくくり出そう。",
          math: tex`2x^2 - 10x + 12 = 2(x^2 - 5x + 6)`
        },
        {
          text: "手順2：項が 2 つで「2乗 − 2乗」なら和と差の積、項が 3 つなら「掛けて後ろの数、足して真ん中の数」になる 2 数を見つけよう。",
          math: tex`x^2 - a^2 = (x + a)(x - a)`
        },
        {
          text: "手順3：同じ塊（x + 1 など）が複数見えるときは、いったん M と置き換えて因数分解し、最後に元へ戻そう。"
        }
      ],
      example: {
        question: "2x² - 10x + 12 を因数分解しよう。",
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
      title: "平方根の意味・大小と √ の性質",
      formula: tex`x^2 = a \;\to\; x = \pm\sqrt{a}\ (a > 0), \qquad 0 < a < b \;\to\; \sqrt{a} < \sqrt{b}`,
      summary: "2乗して a になる数を「a の平方根」という。正の数 a にはプラスとマイナスの 2 つ（±√a）があり、0 の平方根は 0 だけ。正の数の大小は √ の中身（2乗した大きさ）を比べればすぐに分かる。",
      conditions: "√a は「プラスの方の平方根」だけを表す記号（例：√9 = 3 であり ±3 ではない）。a > 0 のとき (√a)² = a、√(a²) = a。",
      steps: [
        {
          text: "「9 の平方根は？」と聞かれたら ±3 の 2 つを答え、「√9 の値は？」と聞かれたら 3 だけを答える違いに気をつけよう。"
        },
        {
          text: "整数と √ のついた数の大小を比べるときは、外の数を 2 乗して √ の中に入れ、中身同士を比べよう。",
          math: tex`a\sqrt{b} = \sqrt{a^2 b} \quad (a > 0,\; b > 0)`
        },
        {
          text: "√ の中を素因数分解して「2乗のペア」が見つかれば外に出し、√ の中をできるだけ小さい自然数にしよう。"
        }
      ],
      example: {
        question: "(1) 4 と 3√2 の大小を不等号で表そう。(2) √48 を a√b の形にしよう。",
        math: tex`(1)\ 4 = \sqrt{16},\; 3\sqrt{2} = \sqrt{18} \;\to\; 4 < 3\sqrt{2}, \qquad (2)\ \sqrt{48} = \sqrt{4^2 \times 3} = 4\sqrt{3}`,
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
      title: "√ を含む式の乗除・加減と分母の有理化",
      formula: tex`\sqrt{a}\sqrt{b} = \sqrt{ab}, \qquad m\sqrt{a} + n\sqrt{a} = (m + n)\sqrt{a}`,
      summary: "√ の掛け算・割り算は中身同士をそのまま掛けたり割ったりできる。一方、足し算・引き算は文字式の同類項と同じように「√ の中が同じ項同士」しかまとめられない。先に a√b の形や分母の有理化をしてから整理しよう。",
      conditions: "a > 0, b > 0。√2 + √3 は √5 にはならない（中身が違うものはそのまま）ことに強く注意しよう。",
      steps: [
        {
          text: "分母に √ があるときは、分母と分子に同じ √a を掛けて分母から √ をなくそう（分母の有理化）。",
          math: tex`\frac{k}{\sqrt{a}} = \frac{k\sqrt{a}}{a}, \qquad \frac{\sqrt{a}}{\sqrt{b}} = \sqrt{\frac{a}{b}}`
        },
        {
          text: "√18 = 3√2 や √8 = 2√2 のように、すべての項を √ の中がいちばん小さい a√b の形に直そう。"
        },
        {
          text: "√ の中が同じ項同士を、前の数を足し引きして 1 つにまとめる。"
        }
      ],
      example: {
        question: "√18 + √8 - 6/√2 を計算しよう。",
        math: tex`\sqrt{18} + \sqrt{8} - \frac{6}{\sqrt{2}} = 3\sqrt{2} + 2\sqrt{2} - 3\sqrt{2} = 2\sqrt{2}`,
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
      formula: tex`\text{有理数} = \frac{\text{整数}}{\text{整数}}, \qquad k^2 < a < (k + 1)^2 \;\to\; k < \sqrt{a} < k + 1`,
      summary: "分数の形（整数 ÷ 整数）で表せる数を「有理数」、分数で表せず同じ並びが繰り返されない無限小数になる数を「無理数」（√2, √3, π など）という。√a のおよその大きさは、a を挟む 2 つの 2 乗の数で見積もれる。",
      conditions: "√ がついていても、√9 = 3 や √(4/25) = 2/5 のように √ が外れる数は有理数である。",
      steps: [
        {
          text: "整数・終わりのある小数・繰り返される小数は分数に直せるので「有理数」。√ が外れない数や円周率 π は「無理数」である。"
        },
        {
          text: "√a がどの整数と整数の間にあるか調べるには、a を挟む隣り合う 2 乗の数（1, 4, 9, 16, 25, …）を探そう。",
          math: tex`3^2 = 9 < 10 < 16 = 4^2 \;\to\; 3 < \sqrt{10} < 4`
        },
        {
          text: "さらに 3.1² = 9.61、3.2² = 10.24 のように小数を 2 乗して比べると、小数第 1 位まで詳しく見積もれる。"
        }
      ],
      example: {
        question: "面積 10 cm² の正方形の一辺の長さを √ で表し、どの連続する 2 つの整数の間にあるか、また小数第 1 位までで見積もろう。",
        math: tex`3^2 < 10 < 4^2 \;\to\; 3 < \sqrt{10} < 4, \qquad 3.1^2 = 9.61 < 10 < 10.24 = 3.2^2 \;\to\; 3.1 < \sqrt{10} < 3.2`,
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
      summary: "測定や四捨五入で得た真の値に近い数を「近似値」、近似値から真の値を引いた差を「誤差」という。どこまでの桁が信頼できるか（有効数字）をはっきり示すには、「(整数が1桁の小数) × 10の累乗」の形で表そう。",
      conditions: "正の値を単位 u の位まで四捨五入して近似値 A を得たとき、真の値 a の範囲は A − u/2 ≦ a < A + u/2 である。",
      steps: [
        {
          text: "有効数字の桁数だけ数字を取り出し、先頭の 1 桁だけを整数部分に置いた小数（1 以上 10 未満）をつくろう。"
        },
        {
          text: "もとの大きさになるよう 10 の累乗を掛ける。3.40 × 10³ のように、末尾の 0 も有効数字なら省かずに書く。",
          math: tex`3400\text{（有効数字3桁）} = 3.40 \times 10^3`
        },
        {
          text: "四捨五入でその数になる範囲を考えると、真の値の範囲と誤差の大きさの最大が分かる。"
        }
      ],
      example: {
        question: "測定値 3400 m が有効数字 3 桁（一の位を四捨五入）のとき、有効数字が分かる形に表し、真の値 a の範囲と誤差の最大を求めよう。",
        math: tex`3.40 \times 10^3\text{ m}, \qquad 3395 \le a < 3405, \qquad |\text{誤差}| \le 5\text{ m}`,
        answer: "3.40×10³ m。真の値の範囲は 3395 ≦ a < 3405、誤差は大きくても 5 m 以下。"
      },
      keywords: "近似値 真の値 誤差 有効数字 10の累乗 四捨五入"
    },
    {
      id: "math-jh-quadratic-solving",
      subject: "math",
      level: "middle",
      course: "middle-3",
      unit: "二次方程式",
      title: "二次方程式の解き方（因数分解・平方根）",
      formula: tex`(x - a)(x - b) = 0 \;\to\; x = a,\, b, \qquad (x + p)^2 = q \;\to\; x = -p \pm \sqrt{q}`,
      summary: "二次方程式は式の形を見て一番ラクな解き方を選ぼう。(x + p)² = q の形なら平方根で一発、右辺を 0 にして因数分解できるなら「掛けて 0 ならどちらかが 0」を使う。どちらも難しければ平方完成や解の公式を使おう。",
      conditions: "(x + p)² = q が解をもつのは q ≧ 0 のとき。文章題では、出てきた 2 つの解が「長さは正の数」などの条件に合うか必ず確認しよう。",
      steps: [
        {
          text: "因数分解で解く：右辺を 0 にして左辺を因数分解し、それぞれの括弧を 0 にする x を求めよう。",
          math: tex`x^2 - 6x + 5 = 0 \;\to\; (x - 1)(x - 5) = 0 \;\to\; x = 1,\; 5`
        },
        {
          text: "平方根の考えで解く：x² = k や (x + p)² = q の形なら、両辺の平方根をとって移項する。",
          math: tex`(x - 3)^2 = 7 \;\to\; x - 3 = \pm\sqrt{7} \;\to\; x = 3 \pm \sqrt{7}`
        },
        {
          text: "平方完成：x² + 2px = r は、両辺に「x の係数の半分の 2 乗」を足すと (x + p)² = □ の形に直せる。"
        }
      ],
      example: {
        question: "次の二次方程式を解こう。(1) x² - 6x + 5 = 0　(2) (x - 3)² = 7",
        math: tex`(1)\ (x - 1)(x - 5) = 0 \;\to\; x = 1,\; 5, \qquad (2)\ x - 3 = \pm\sqrt{7} \;\to\; x = 3 \pm \sqrt{7}`,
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
      formula: tex`ax^2 + bx + c = 0 \;\to\; x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}`,
      summary: "因数分解できない二次方程式でも、ax² + bx + c = 0 の形に整理して係数 a, b, c を当てはめるだけで必ず解ける万能公式。もとの方程式を (x + □)² = △ の形（平方完成）にして導かれた公式である。",
      conditions: "a ≠ 0、√ の中身 b² - 4ac ≧ 0 のときに解がある。√ の中を簡単にできるときや、分子の2つの項がどちらも分母と約分できるときは最後まで整理しよう。",
      steps: [
        {
          text: "まずすべての項を左辺に集めて ax² + bx + c = 0 の形にし、符号を含めて a, b, c を読み取ろう。"
        },
        {
          text: "解の公式に a, b, c を代入する。マイナスの数を代入するときは括弧をつけると符号ミスを防げる。",
          math: tex`x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}`
        },
        {
          text: "√ の中身を計算し、外に出せる因数がないか・分子全体と分母が約分できないかを確認して仕上げよう。"
        }
      ],
      example: {
        question: "二次方程式 2x² - 5x + 1 = 0 を解の公式で解こう。",
        math: tex`a = 2,\; b = -5,\; c = 1 \;\to\; x = \frac{-(-5) \pm \sqrt{(-5)^2 - 4\times 2\times 1}}{2\times 2} = \frac{5 \pm \sqrt{17}}{4}`,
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
      title: "2乗に比例する関数 y = ax² と放物線",
      formula: tex`y = ax^2 \quad (a \neq 0)`,
      summary: "x が 2 倍・3 倍になると y が 4 倍（2²倍）・9 倍（3²倍）になる関数。グラフは原点 (0, 0) を頂点とし、y 軸を軸として左右対称な「放物線」になる。a > 0 なら上に開き、a < 0 なら下に開く。",
      conditions: "a ≠ 0。a の絶対値（数字の大きさ）が大きいほど放物線の開き方は狭く急になり、小さいほどゆるやかに開く。",
      steps: [
        {
          text: "「y は x の2乗に比例する」とあったら y = ax² と置き、分かっている 1 組の (x, y) を代入して a を求めよう。",
          math: tex`a = \frac{y}{x^2}`
        },
        {
          text: "x = 2 でも x = -2 でも 2 乗すると同じ 4 になるため、グラフは y 軸に関してぴったり左右対称になる。"
        },
        {
          text: "a > 0 のときは原点がいちばん低い点（y ≧ 0）、a < 0 のときは原点がいちばん高い点（y ≦ 0）になる。"
        }
      ],
      example: {
        question: "y は x の2乗に比例し、x = 2 のとき y = -12 である。y を x の式で表し、x = -4 のときの y の値を求めよう。",
        math: tex`-12 = a \times 2^2 \;\to\; a = -3 \;\to\; y = -3x^2, \qquad x = -4 \text{ のとき } y = -3\times(-4)^2 = -48`,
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
      formula: tex`\text{変化の割合} = \frac{aq^2 - ap^2}{q - p} = a(p + q)`,
      summary: "y = ax² では変化の割合が一定ではなく区間によって変わるが、x が p から q まで増えるときの変化の割合は「a(p + q)」で一発で計算できる。また、x の変域が 0 をまたぐときは必ず 0 が最小値または最大値になる点に注意しよう。",
      conditions: "p ≠ q。斜面を転がる球の移動距離 y = at² では、時刻 p 秒から q 秒までの平均の速さが変化の割合 a(p + q) に一致する。",
      steps: [
        {
          text: "変化の割合の分子を因数分解して約分すると、便利な公式 a(p + q) が出てくる。",
          math: tex`\frac{aq^2 - ap^2}{q - p} = \frac{a(q - p)(q + p)}{q - p} = a(p + q)`
        },
        {
          text: "y の変域を求めるときは、まず x の変域の中に「0 が入っているか」を確認し、放物線の簡単な図を描いて見よう。"
        },
        {
          text: "0 をまたぐ変域では、a > 0 なら最小値が 0、a < 0 なら最大値が 0 になり、両端のうち 0 から遠い方の x で逆側の端の値をとる。"
        }
      ],
      example: {
        question: "関数 y = 2x² で、(1) x が 1 から 3 まで増えるときの変化の割合と、(2) -2 ≦ x ≦ 3 のときの y の変域を求めよう。",
        math: tex`(1)\ 2(1 + 3) = 8, \qquad (2)\ x = 0 \text{ で } y = 0,\; x = 3 \text{ で } y = 18 \;\to\; 0 \le y \le 18`,
        answer: "(1) 変化の割合は 8　(2) y の変域は 0 ≦ y ≦ 18（8 ≦ y ≦ 18 としないように注意）。"
      },
      keywords: "変化の割合 a(p+q) 変域 平均の速さ 放物線 二次関数 自由落下"
    },
    {
      id: "math-jh-other-functions",
      subject: "math",
      level: "middle",
      course: "middle-3",
      unit: "二次関数",
      title: "身のまわりのいろいろな関数（階段状のグラフ・制動距離）",
      formula: tex`\text{階段状の関数（区間ごとに一定）}, \qquad y = kx^2\ (\text{制動距離など})`,
      summary: "身のまわりには、駐車料金や郵便料金のようにある区間ごとに値が同じまま階段状に変わる関数もある。グラフの境目の白丸 ○・黒丸 ● や、車の速さの 2 乗に比例する制動距離の特徴を正しく読み取ろう。",
      conditions: "階段状のグラフでは、その境目の値を含む端点を黒丸 ●、含まない端点を白丸 ○ で表す。",
      steps: [
        {
          text: "階段状のグラフでは、与えられた x がどの区間に入るかを白丸 ○（含まない）と黒丸 ●（含む）でしっかり確認しよう。"
        },
        {
          text: "減速度の大きさが一定なら、ブレーキをかけてから止まるまでの制動距離は初速の2乗に比例する。同じ減速度では、初速が2倍になると距離は4倍になる。",
          math: tex`y = 0.01x^2 \;\to\; x \text{ が } 2\text{倍なら } y \text{ は } 4\text{倍}`
        },
        {
          text: "1つの式で表せない関係も、表やグラフから「一定に増える」「階段状に上がる」「2乗で増える」といった特徴を読み取って使おう。"
        }
      ],
      example: {
        question: "(1) 駐車料金が最初の1時間まで 300 円、以後は 1 時間以内の超過ごとに 200 円増えるとき、2時間20分の料金はいくらか。(2) 制動距離 y (m) と時速 x (km/h) が y = 0.01x² のとき、時速 60 km/h での制動距離を求めよう。",
        math: tex`(1)\ 2 < x \le 3 \;\to\; 300 + 200 \times 2 = 700\text{円}, \qquad (2)\ y = 0.01 \times 60^2 = 36\text{ m}`,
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
      formula: tex`\triangle ABC \sim \triangle DEF \;\to\; AB : DE = BC : EF = CA : FD`,
      summary: "一方の図形を形を変えずに拡大・縮小してもう一方にぴったり重ねられるとき、2つの図形は「相似（∽）」であるという。相似な図形では、対応する辺の長さの比（相似比）がすべて等しく、対応する角の大きさも等しい。",
      conditions: "相似比 m : n はもっとも簡単な整数の比で表そう。相似比が 1 : 1 の特別な場合が「合同（≡）」である。",
      steps: [
        {
          text: "対応する頂点の順番を揃えて △ABC ∽ △DEF と書くことで、どの辺とどの辺が対応するかがひと目で分かる。"
        },
        {
          text: "長さがどちらも分かっている対応する 1 組の辺から、相似比 m : n を求めよう。",
          math: tex`AB : DE = m : n`
        },
        {
          text: "知りたい辺の長さを x と置き、比例式を立てて「外側の積 ＝ 内側の積」で解こう。"
        }
      ],
      example: {
        question: "△ABC ∽ △DEF で相似比が 2 : 3、AB = 8 cm、∠B = 55° のとき、DE の長さと ∠E の大きさを求めよう。",
        math: tex`8 : DE = 2 : 3 \;\to\; 2 \times DE = 24 \;\to\; DE = 12\text{ cm}, \qquad \angle E = \angle B = 55^\circ`,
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
      formula: tex`\triangle ABC \sim \triangle DEF \quad (\text{相似条件は 3 つ})`,
      summary: "2つの三角形が相似であることは、3つの相似条件のどれか 1 つを示せば証明できる。なかでも「2組の角がそれぞれ等しい」が一番よく使われ、共通な角・対頂角・平行線の錯角や同位角・円周角から見つけやすい。",
      conditions: "相似条件の「辺の比」を書くときは、対応する辺の比が同じ値になることを具体的な数や式で示そう。",
      steps: [
        {
          text: "図の中から相似になりそうな 2 つの三角形を見つけ、対応する頂点の順番を確認しよう。"
        },
        {
          text: "次の 3 つの相似条件のうち、まず「③ 2組の角」が使えないか探すのがコツ。角が 1 組だけなら「② 2組の辺の比とその間の角」を調べよう。",
          math: tex`\text{(1) 3組の辺の比} \qquad \text{(2) 2組の辺の比とその間の角} \qquad \text{(3) 2組の角}`
        },
        {
          text: "相似を示したあと、辺の長さを求めたいときは「相似な図形の対応する辺の比は等しい」とつないで比例式を立てよう。"
        }
      ],
      example: {
        question: "△ABC の辺 AB, AC 上に点 D, E があり、AD = 4, AB = 8, AE = 5, AC = 10 のとき、△ADE ∽ △ABC を証明しよう。",
        math: tex`AD : AB = 4 : 8 = 1 : 2,\quad AE : AC = 5 : 10 = 1 : 2,\quad \angle A\text{は共通} \;\to\; \triangle ADE \sim \triangle ABC`,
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
      formula: tex`DE \parallel BC \;\to\; AD : AB = AE : AC = DE : BC, \qquad MN = \frac{1}{2}BC\ (\text{中点連結})`,
      summary: "三角形の 1 辺に平行な線を引くと相似な三角形ができるため、対応する辺の比がすべて等しくなる。とくに 2 辺の真ん中の点（中点）M, N を結ぶ線分は、残りの辺 BC と平行で長さがちょうど半分になる（中点連結定理）。",
      conditions: "DE : BC を使うときは、AD : DB ではなく必ず頂点からの全体の比 AD : AB を使おう。",
      steps: [
        {
          text: "DE ∥ BC なら同位角が等しく △ADE ∽ △ABC になるため、頂点 A からの比がすべて揃う。",
          math: tex`AD : AB = AE : AC = DE : BC`
        },
        {
          text: "両側の辺を分ける比どうしも等しくなる（3本の平行線が2直線を切るときも同じ比になる）。",
          math: tex`AD : DB = AE : EC`
        },
        {
          text: "M, N がそれぞれ辺 AB, AC の中点のときが中点連結定理で、MN ∥ BC かつ MN = (1/2)BC が成り立つ。"
        }
      ],
      example: {
        question: "△ABC で DE ∥ BC、AD = 6 cm、DB = 3 cm、BC = 12 cm のとき、DE の長さを求めよう。",
        math: tex`AB = 6 + 3 = 9\text{ cm}, \qquad 6 : 9 = DE : 12 \;\to\; DE = 12 \times \frac{2}{3} = 8\text{ cm}`,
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
      formula: tex`\text{相似比 } m : n \;\to\; \text{面積比 } m^2 : n^2, \qquad \text{体積比 } m^3 : n^3`,
      summary: "相似比が m : n の図形では、長さの比はそのまま m : n、面積や表面積の比は 2 乗の m² : n²、体積の比は 3 乗の m³ : n³ になる。「長さは1乗・面積は2乗・体積は3乗」と覚えると分かりやすい。",
      conditions: "m > 0, n > 0。比を 2 乗・3 乗する前に、まず相似比 m : n を一番簡単な整数の比にしてから計算しよう。",
      steps: [
        {
          text: "底辺も高さも n/m 倍になると面積は 2 回掛けられるので、面積比・表面積比は相似比の 2 乗になる。",
          math: tex`\text{面積比・表面積比} = m^2 : n^2`
        },
        {
          text: "立体では縦・横・高さの 3 方向がすべて n/m 倍になるので、体積比は相似比の 3 乗になる。",
          math: tex`\text{体積比} = m^3 : n^3`
        },
        {
          text: "円錐の上部を底面に平行に切ったときも、上の小さい円錐ともとの円錐は相似なので、残りの体積も比の引き算で素早く出せる。"
        }
      ],
      example: {
        question: "相似比が 2 : 3 の2つの円錐 P, Q があり、P の表面積が 36π cm²、体積が 16π cm³ のとき、Q の表面積と体積を求めよう。",
        math: tex`S_Q = 20\pi \times \frac{3^2}{2^2} = 45\pi\text{ cm}^2, \qquad V_Q = 16\pi \times \frac{3^3}{2^3} = 54\pi\text{ cm}^3`,
        answer: "Q の表面積 81π cm²、体積 54π cm³。"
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
      formula: tex`\angle APB = \frac{1}{2}\angle AOB, \qquad AB\text{が直径} \;\to\; \angle APB = 90^\circ`,
      summary: "1つの弧に対する円周角は、その弧に対する中心角のちょうど半分になる。同じ弧に対する円周角は円周上のどこにとってもすべて等しく、とくに直径に対する円周角はいつでも 90° である。",
      conditions: "点 A, B, P は中心 O の円周上の点。同じ円の中で弧の長さが等しければ、その弧に対する円周角も等しくなる。",
      steps: [
        {
          text: "点 P と中心 O を結ぶ補助線を引くと、半径同士が等しい 2 つの二等辺三角形ができる。"
        },
        {
          text: "三角形の外角の性質を使うと中心角が円周角のちょうど 2 倍であることが分かり、公式が導ける。",
          math: tex`\angle AOB = 2\angle APB, \qquad \angle APB = \frac{1}{2}\angle AOB`
        },
        {
          text: "線分 AB が直径のときは中心角が一直線の 180° になるので、円周角はその半分の 90° になる。図に直径を見つけたら 90° の印をつけよう。"
        }
      ],
      example: {
        question: "円 O で弧 AB に対する中心角 ∠AOB = 110° のとき、同じ弧 AB に対する円周角 ∠APB を求めよう。",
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
      title: "円周角の定理の逆と同一円周上の点",
      formula: tex`\angle APB = \angle AQB \;\to\; \text{4点 } A,\, B,\, P,\, Q \text{ は同じ円周上}`,
      summary: "2点 P, Q が直線 AB の同じ側にあり、∠APB = ∠AQB が成り立つとき、4点 A, B, P, Q は 1 つの円周上にある。隠れた円を見つけられると、別の弧に対する円周角も等しいことが分かって角度が一気に求まる。",
      conditions: "P と Q が直線 AB の「同じ側」にあることが条件。とくに ∠APB = ∠AQB = 90° のときは、AB を直径とする円周上にある。",
      steps: [
        {
          text: "3点 A, B, P を通る円を思い浮かべたとき、点 Q が円の内側だと ∠AQB は大きくなり、外側だと小さくなる。"
        },
        {
          text: "したがって ∠APB = ∠AQB がぴったり等しいなら、点 Q も必ずその円周上に乗っている。"
        },
        {
          text: "4点が同じ円周上にあると分かったら、同じ弧に対する円周角の等しさや、向かい合う内角の和が180°になる性質を使える。"
        }
      ],
      example: {
        question: "直線 AB の同じ側に 2 点 P, Q があり、∠APB = 42°、∠AQB = 42° である。さらに A と Q は直線 PB の同じ側にあり、∠PAB = 35° とする。このとき、∠PQB を求めよう。",
        math: tex`\angle APB = \angle AQB = 42^\circ \;\to\; \text{4点は同じ円周上} \;\to\; \angle PQB = \angle PAB = 35^\circ`,
        answer: "4点 A, B, P, Q は同じ円周上にあるので、弧 PB に対する円周角より ∠PQB = 35°。"
      },
      keywords: "円周角の定理の逆 同一円周上 4点が円周上 直径と90度 円の性質"
    },
    {
      id: "math-pythagoras",
      subject: "math",
      level: "middle",
      course: "middle-3",
      unit: "相似・円・三平方",
      title: "三平方の定理（ピタゴラスの定理）とその逆",
      formula: tex`a^2 + b^2 = c^2 \quad (\angle C = 90^\circ)`,
      summary: "直角三角形で直角を挟む 2 辺の長さを a, b、一番長い斜辺を c とすると、a² + b² = c² が成り立つ。逆に、三角形の 3 辺で a² + b² = c² が成り立てば、長さ c の辺の向かいの角が 90° の直角三角形になる。",
      conditions: "c は必ずいちばん長い辺（直角の向かい＝斜辺）。よく出る整数比 (3, 4, 5) や (5, 12, 13) を覚えておくと計算がとても速くなる。",
      steps: [
        {
          text: "まず「どの辺が斜辺（直角の向かい）か」を確認しよう。斜辺を c に当てはめるのが最重要ポイント。"
        },
        {
          text: "斜辺 c を求めるときは 2 乗を足して √ をとり、短い辺を求めるときは斜辺の 2 乗からもう一方の 2 乗を引いて √ をとる。",
          math: tex`c = \sqrt{a^2 + b^2}, \qquad a = \sqrt{c^2 - b^2}`
        },
        {
          text: "三角形の 3 辺の長さから直角三角形か判定するときは、「短い2辺の2乗の和」と「一番長い辺の2乗」が等しいかを比べよう。"
        }
      ],
      example: {
        question: "(1) 直角を挟む2辺が 5 cm, 12 cm の直角三角形の斜辺 c を求めよう。(2) 3辺が 6 cm, 8 cm, 10 cm の三角形は直角三角形か調べよう。",
        math: tex`(1)\ c = \sqrt{5^2 + 12^2} = \sqrt{169} = 13\text{ cm}, \qquad (2)\ 6^2 + 8^2 = 36 + 64 = 100 = 10^2`,
        answer: "(1) 13 cm　(2) 6² + 8² = 10² が成り立つので、10 cm の辺を斜辺とする直角三角形。"
      },
      keywords: "三平方の定理 ピタゴラスの定理 直角三角形 斜辺 三平方の定理の逆 3:4:5"
    },
    {
      id: "math-jh-pythagorean-applications",
      subject: "math",
      level: "middle",
      course: "middle-3",
      unit: "相似・円・三平方",
      title: "三平方の定理の応用（特別角・2点間の距離・空間の対角線）",
      formula: tex`AB = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}, \qquad d = \sqrt{a^2 + b^2 + c^2}`,
      summary: "三平方の定理は、三角定規の辺の比（1 : 1 : √2 と 1 : 2 : √3）、座標上の 2 点間の距離、直方体の対角線、円錐や角錐の高さなど、平面や空間の長さの計算に幅広く使える。",
      conditions: "空間図形では、求めたい長さを含む直角三角形を切り出して平面の図に描き直すと、ぐっと見やすくなる。",
      steps: [
        {
          text: "2点 A(x₁, y₁), B(x₂, y₂) の距離は、横の差と縦の差を 2 辺とする直角三角形を作って三平方の定理で求めよう。",
          math: tex`AB = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}`
        },
        {
          text: "縦 a・横 b・高さ c の直方体の対角線 d は、底面の対角線と高さで直角三角形を作ると 3 辺の 2 乗の和の √ になる。",
          math: tex`d = \sqrt{a^2 + b^2 + c^2}`
        },
        {
          text: "45°-45°-90° の直角二等辺三角形は 1 : 1 : √2、30°-60°-90° の直角三角形は 1 : 2 : √3 の比を使うと一瞬で辺が求まる。"
        }
      ],
      example: {
        question: "(1) 縦 3 cm、横 4 cm、高さ 12 cm の直方体の対角線 d と、(2) 2点 A(1, 2), B(4, 6) の距離を求めよう。",
        math: tex`(1)\ d = \sqrt{3^2 + 4^2 + 12^2} = \sqrt{169} = 13\text{ cm}, \qquad (2)\ AB = \sqrt{(4 - 1)^2 + (6 - 2)^2} = \sqrt{25} = 5`,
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
      title: "標本調査と全体の個数の推定",
      formula: tex`x : N = r : n \;\to\; x = N \times \frac{r}{n}`,
      summary: "全体を全部調べる「全数調査」が難しいとき、全体（母集団）から偏りなく一部（標本）を取り出して調べ、全体の様子を見積もる方法を「標本調査」という。標本での割合 r/n が全体でもほぼ同じとみなして比例式で推定しよう。",
      conditions: "N は全体の大きさ、n は取り出した標本の個数、r は標本の中で条件に合う個数。偏りが出ないよう、くじや乱数を使って無作為に選ぶことが大切。",
      steps: [
        {
          text: "母集団の中からどの 1 つも同じ確率で選ばれるように取り出し（無作為抽出）、大きさ n の標本を調べる。"
        },
        {
          text: "標本での割合 r/n と、母集団全体の割合 x/N がほぼ等しいと考えて比例式を立てよう。",
          math: tex`x : N = r : n`
        },
        {
          text: "比例式を解いて全体の推定数 x = N × (r/n) を求める。無作為抽出では、標本を増やすと推定値のばらつきが小さくなる。個々の標本で実現する誤差は抽出結果による。"
        }
      ],
      example: {
        question: "合計 600 個の白玉と黒玉が入った袋から無作為に 50 個取り出したところ、白玉が 15 個あった。袋全体の白玉の個数を推定しよう。",
        math: tex`x : 600 = 15 : 50 \;\to\; x = 600 \times \frac{15}{50} = 180`,
        answer: "およそ 180 個。"
      },
      keywords: "標本調査 母集団 標本 全数調査 無作為抽出 乱数 推定 比率 データの活用"
    }
  );
}

"use strict";
{
  const tex = String.raw;

  // 各単元の先頭と関連公式の冒頭に表示する「最初の概念・記号ガイド」
  // Σ の読み方・計算の仕方など、公式を学ぶ前に押さえたい基礎概念と計算手順をまとめる
  const list = [
    // ==================== 数学B：Σ（シグマ）の読み方と計算の仕方 ====================
    {
      id: "concept-math-sigma",
      subject: "math",
      level: "high",
      course: "math-b",
      units: ["数列"],
      primaryUnit: "数列",
      title: "Σ（シグマ）の読み方と計算の仕方",
      shortTitle: "Σ（シグマ）の読み方と計算の仕方",
      badge: "まずはここから",
      symbol: tex`\sum_{k=1}^{n} a_k = a_1 + a_2 + \cdots + a_n`,
      summary: "Σ は「下の数から上の数まで、1 ずつ増やして代入したものを全部足せ」という和の省略記号。まずは手で書き下して意味をつかみ、次に分解と基本公式で素早く計算する。",
      quickRule: "k に下の数（例：1）から上の数（例：n）まで整数を 1 つずつ入れて、全部 ＋ でつなぐだけ。",
      anatomy: [
        {
          part: tex`\sum`,
          label: "シグマ（総和の記号）",
          desc: "「全部足し合わせる」の合図。英語 Sum の頭文字 S にあたるギリシャ文字。"
        },
        {
          part: tex`k = 1`,
          label: "下の添字（スタート）",
          desc: "動かす文字（k）と最初の値。k = 0 や k = 2 から始まることもある。"
        },
        {
          part: tex`n`,
          label: "上の値（ゴール）",
          desc: "k をどこまで増やして足すか。n − 1 や具体的な数字（5 など）が入ることもある。"
        },
        {
          part: tex`a_k`,
          label: "右の式（一般項）",
          desc: "足し合わせる 1 つ分の形。ここに k = 1, 2, … を順に入れて足す。"
        }
      ],
      steps: [
        {
          text: "まずは Σ を見たら「k に下の数から上の数まで順に入れて足す」と日本語に翻訳して書き下す。",
          math: tex`\sum_{k=1}^{4} k = 1 + 2 + 3 + 4 = 10`
        },
        {
          text: "式に 2k + 1 のような形が入っていたら、k = 1, 2, 3, … をそれぞれ代入して出た値を足し合わせる。",
          math: tex`\sum_{k=1}^{4} (2k + 1) = (2\cdot 1 + 1) + (2\cdot 2 + 1) + (2\cdot 3 + 1) + (2\cdot 4 + 1) = 3 + 5 + 7 + 9 = 24`
        },
        {
          text: "式に k が含まれない定数（例：3）だけのときは、その定数を項の個数だけ足す。k = 1 から 5 なら 3 を 5 回足して 3 × 5 = 15。",
          math: tex`\sum_{k=1}^{5} 3 = \underbrace{3 + 3 + 3 + 3 + 3}_{5\text{個}} = 3 \times 5 = 15`
        },
        {
          text: "項数が多いときや文字 n のままのときは、①足し算・引き算で分ける ②k に無関係な係数を Σ の外に出す ③基本公式（Σ1, Σk, Σk²）を代入する、の 3 手順で計算する。",
          math: tex`\sum_{k=1}^{n} (2k + 3) = 2\sum_{k=1}^{n} k + \sum_{k=1}^{n} 3 = 2 \cdot \frac{1}{2}n(n+1) + 3n = n(n+4)`
        },
        {
          text: "最後は展開しっぱなしにせず、n や n(n+1)/6 などの共通因数で先にくくり、n = 1 や n = 2 を入れて検算すると計算ミスを防げる。",
          math: tex`n = 1:\; 2(1)+3 = 5,\quad 1(1+4) = 5 \;\checkmark`
        }
      ],
      examples: [
        {
          label: "基本1（書き下して計算）",
          question: "Σ(k=1〜4) (3k − 1) を書き下して計算せよ。",
          math: tex`\begin{aligned} \sum_{k=1}^{4}(3k - 1) &= (3\cdot 1 - 1) + (3\cdot 2 - 1) + (3\cdot 3 - 1) + (3\cdot 4 - 1) \\ &= 2 + 5 + 8 + 11 = 26 \end{aligned}`,
          answer: "26"
        },
        {
          label: "基本2（定数の和と k=0 始まり）",
          question: "(1) Σ(k=1〜6) 5 と (2) Σ(k=0〜3) 2ᵏ を計算せよ。",
          math: tex`\begin{aligned} (1)\; \sum_{k=1}^{6} 5 &= 5 \times 6 = 30 \\ (2)\; \sum_{k=0}^{3} 2^k &= 2^0 + 2^1 + 2^2 + 2^3 = 1 + 2 + 4 + 8 = 15 \end{aligned}`,
          answer: "(1) 30、(2) 15（k = 0 から 3 までは 4 項ある点に注意）"
        },
        {
          label: "標準（公式を使って n の式にする）",
          question: "Σ(k=1〜n) (k² + 2k − 1) を n の式で表せ。",
          math: tex`\begin{aligned} \sum_{k=1}^{n}(k^2 + 2k - 1) &= \frac{1}{6}n(n+1)(2n+1) + 2 \cdot \frac{1}{2}n(n+1) - n \\ &= \frac{n}{6}\bigl\{(n+1)(2n+1) + 6(n+1) - 6\bigr\} \\ &= \frac{n}{6}(2n^2 + 9n + 1) \end{aligned}`,
          answer: "n(2n² + 9n + 1) / 6（n = 1 を代入すると 12/6 = 2 で、1² + 2·1 − 1 = 2 と一致）"
        }
      ],
      pitfalls: [
        {
          title: "定数 c を「そのまま c」にしてしまうミス",
          text: "Σ(k=1〜n) 3 は 3 ではなく 3n。k が式に現れなくても、k = 1, 2, …, n のたびに 3 が 1 回ずつ足される。"
        },
        {
          title: "上限が n − 1 のときは公式の n をすべて n − 1 に置換",
          text: "階差数列などで出る Σ(k=1〜n−1) k は (1/2)(n−1)n。k = 0 から n までは項数が n + 1 個になる点も確認する。"
        },
        {
          title: "掛け算はバラせない：Σ(aₖbₖ) ≠ (Σaₖ)(Σbₖ)",
          text: "Σ は足し算・引き算と定数倍しか分けられない。Σ k(k+1) はまず展開して Σ(k² + k) にしてから計算する。"
        },
        {
          title: "動く文字は Σ の下にある文字だけ",
          text: "Σ(k=1〜n) (n + k) では、k が動き n は定数扱い。よって Σ n + Σ k = n² + n(n+1)/2 となる。"
        }
      ],
      matchRegex: /\\sum|Σ|シグマ/,
      keywords: "シグマ Σ 計算の仕方 読み方 総和 和の記号 はじめて 入門 基礎 概念 数列"
    },

    // ==================== 中1：負の数と文字式のルール ====================
    {
      id: "concept-math-signed-letters",
      subject: "math",
      level: "middle",
      course: "middle-1",
      units: ["正の数・負の数", "文字の式", "方程式"],
      primaryUnit: "正の数・負の数",
      title: "負の数・文字式・移項のきほんルール",
      shortTitle: "負の数・文字式・移項のきほん",
      badge: "まずはここから",
      symbol: tex`a - (-b) = a + b,\quad (-a)(-b) = ab,\quad 2 \times x = 2x`,
      summary: "中学数学の出発点となる「マイナスの計算」「文字式の省略ルール」「方程式の移項」の意味を、数直線と天びんのイメージで押さえる。",
      quickRule: "負の数は「逆向き」、移項は「両辺に同じ操作をした結果のショートカット」。",
      anatomy: [
        { part: tex`-(-3) = +3`, label: "マイナスのマイナス", desc: "「逆向きのさらに逆向き」だからプラスに戻る。" },
        { part: tex`3x`, label: "× の省略", desc: "数と文字の掛け算は × を省き、数を前に書く（1x は 1 も省いて x）。" },
        { part: tex`\frac{a}{3}`, label: "÷ は分数で書く", desc: "a ÷ 3 は分数 a/3 に直して表す。" },
        { part: tex`x + 3 = 7 \Rightarrow x = 7 - 3`, label: "移項", desc: "両辺から 3 を引いた結果、+3 が −3 になって反対側へ移る。" }
      ],
      steps: [
        {
          text: "足し算・引き算は数直線上の移動。＋は右、−は左へ進み、「負の数を引く」は逆向きを打ち消すので右へ進む（足し算に直す）。",
          math: tex`5 - (-3) = 5 + 3 = 8`
        },
        {
          text: "掛け算・割り算は、式に含まれるマイナスの個数が偶数なら＋、奇数なら−。累乗は括弧の有無で意味が変わる。",
          math: tex`(-2)^2 = (-2)\times(-2) = 4,\qquad -2^2 = -(2\times 2) = -4`
        },
        {
          text: "文字式に負の数を代入するときは、必ず括弧 ( ) を付けてから計算する。",
          math: tex`x = -3 \text{ のとき } x^2 = (-3)^2 = 9`
        },
        {
          text: "方程式は「左右の天びんのつり合い」。両辺に同じ数を足し引き・掛け割りしてもつり合いは保たれる。",
          math: tex`2x - 5 = 9 \;\xrightarrow{+5}\; 2x = 14 \;\xrightarrow{\div 2}\; x = 7`
        }
      ],
      examples: [
        {
          label: "基本1（符号と累乗）",
          question: "x = −2 のとき、x² − 3x の値を求めよ。",
          math: tex`(-2)^2 - 3\times(-2) = 4 + 6 = 10`,
          answer: "10"
        },
        {
          label: "基本2（移項と方程式）",
          question: "一次方程式 4x − 7 = x + 5 を解け。",
          math: tex`4x - x = 5 + 7 \implies 3x = 12 \implies x = 4`,
          answer: "x = 4"
        }
      ],
      pitfalls: [
        {
          title: "−3² と (−3)² を混同しない",
          text: "−3² は「3 を 2 乗してからマイナス」なので −9。(−3)² は「−3 を 2 回掛ける」ので +9。"
        },
        {
          title: "項を移項し忘れたり、掛け算の係数を移項してしまうミス",
          text: "2x = 6 を x = 6 − 2 としてはいけない。2 は掛けられているので両辺を 2 で割って x = 3。"
        }
      ],
      keywords: "負の数 マイナス 文字式 移項 方程式 代入 はじめて 基礎 概念 中1"
    },

    // ==================== 中1・中2：関数・座標・グラフ ====================
    {
      id: "concept-math-function-graph",
      subject: "math",
      level: "middle",
      course: "middle-2",
      units: ["比例・反比例", "一次関数", "二次関数"],
      primaryUnit: "一次関数",
      title: "関数・座標・グラフの読み方（傾きと切片）",
      shortTitle: "関数・座標・グラフの読み方",
      badge: "まずはここから",
      symbol: tex`y = ax + b \quad (\text{傾き } a,\; y\text{切片 } b)`,
      summary: "関数は「入力 x を 1 つ決めると出力 y が 1 つ決まるルール」。グラフの点は (x, y) の組をすべて並べたもので、式の数字がそのまま形を決める。",
      quickRule: "x を 1 増やしたとき y がどれだけ増えるかが「傾き a」、x = 0 のときの y の高さが「切片 b」。",
      anatomy: [
        { part: tex`(x, y)`, label: "座標", desc: "原点 O(0, 0) から右へ x、上へ y 進んだ点の位置。" },
        { part: tex`a`, label: "傾き（変化の割合）", desc: "x が 1 増えるごとの y の増加量。(y の増加量) ÷ (x の増加量)。" },
        { part: tex`b`, label: "y 切片", desc: "グラフが y 軸と交わる高さ（x = 0 を代入した値）。" }
      ],
      steps: [
        {
          text: "表を作って x = −1, 0, 1, 2 を順に式へ代入し、対応する (x, y) の点を座標平面に打つ。",
          math: tex`y = 2x + 1 \implies (-1,-1),\; (0,1),\; (1,3),\; (2,5)`
        },
        {
          text: "y 切片 b は x = 0 の点 (0, b) なので、グラフを描くときはまず y 軸上の b に点を打つ。"
        },
        {
          text: "そこから「右へ 1、上へ a」（分数なら「右へ分母、上へ分子」）進んだ点と結べば直線が引ける。",
          math: tex`a = \frac{y\text{ の増加量}}{x\text{ の増加量}}`
        }
      ],
      examples: [
        {
          label: "基本（傾きと切片を読む）",
          question: "一次関数 y = −2x + 3 で、x が 1 から 4 まで増えるとき y はいくつ変化するか。",
          math: tex`\text{傾き } a = -2,\quad \Delta x = 4 - 1 = 3 \implies \Delta y = (-2) \times 3 = -6`,
          answer: "6 減少する（−6 変化する）。切片は 3。"
        }
      ],
      pitfalls: [
        {
          title: "2 直線の交点 ＝ 連立方程式の解",
          text: "グラフ上の交点は両方の式を同時に満たす (x, y)。図で読み取れないときは 2 式を連立して解く。"
        }
      ],
      keywords: "関数 座標 グラフ 傾き 切片 変化の割合 一次関数 比例 概念 入門"
    },

    // ==================== 中3：平方根（√）と因数分解の意味 ====================
    {
      id: "concept-math-roots-powers",
      subject: "math",
      level: "middle",
      course: "middle-3",
      units: ["平方根", "展開と因数分解", "二次方程式"],
      primaryUnit: "平方根",
      title: "ルート（√）の意味と因数分解の基本",
      shortTitle: "ルート（√）と因数分解のきほん",
      badge: "まずはここから",
      symbol: tex`(\sqrt{a})^2 = a,\quad \sqrt{a^2 b} = a\sqrt{b}\;(a > 0)`,
      summary: "√a は「2 乗すると a になる正の数」。「a の平方根」と「√a」の符号の違いと、展開の逆操作である因数分解の考え方を整理する。",
      quickRule: "「9 の平方根」は ±3 の 2 つ、記号「√9」は正のほうの ＋3 だけ！",
      anatomy: [
        { part: tex`\sqrt{a}`, label: "根号（ルート）", desc: "2 乗すると a になる数のうち、0 以上のほうだけを表す。" },
        { part: tex`\pm\sqrt{a}`, label: "平方根（2 つ）", desc: "x² = a を満たす数は正と負の 2 つあるので ± を付ける。" },
        { part: tex`a\sqrt{b}`, label: "ルートを簡単にする", desc: "中にある「2 乗のペア」は 1 個にして外へ出せる。" }
      ],
      steps: [
        {
          text: "√ の中は素因数分解し、同じ数が 2 個ペアになったら 1 個だけ外に出す。",
          math: tex`\sqrt{12} = \sqrt{2^2 \times 3} = 2\sqrt{3}`
        },
        {
          text: "掛け算・割り算は中身同士をそのまま計算できるが、足し算・引き算は同じ √ 同士（同類項）しかまとめられない。",
          math: tex`\sqrt{2}\times\sqrt{3} = \sqrt{6},\qquad 2\sqrt{3} + 5\sqrt{3} = 7\sqrt{3}`
        },
        {
          text: "因数分解は「展開の逆戻し」。まず共通因数をくくり、次に x² + (a+b)x + ab = (x+a)(x+b) を使う。",
          math: tex`x^2 + 5x + 6 = (x+2)(x+3)`
        }
      ],
      examples: [
        {
          label: "基本（ルートの足し算）",
          question: "√8 + √18 を計算せよ。",
          math: tex`\sqrt{8} + \sqrt{18} = 2\sqrt{2} + 3\sqrt{2} = 5\sqrt{2}`,
          answer: "5√2（√26 にはならない！）"
        }
      ],
      pitfalls: [
        {
          title: "√2 + √3 ≠ √5 に注意",
          text: "ルートの足し算は中身を足せない。√2 ≈ 1.41, √3 ≈ 1.73 なので和は約 3.14 で √5 ≈ 2.24 と全く異なる。"
        },
        {
          title: "√((-3)²) = −3 ではなく +3",
          text: "√ は常に 0 以上の値を返す。文字のときは √(a²) = |a| となる。"
        }
      ],
      keywords: "平方根 ルート 根号 因数分解 展開 符号 概念 入門 基礎"
    },

    // ==================== 数学Ⅰ：集合と論理の記号 ====================
    {
      id: "concept-math-sets-logic",
      subject: "math",
      level: "high",
      course: "math-1",
      units: ["数と集合", "集合と論証"],
      primaryUnit: "数と集合",
      title: "集合と論理の記号の読み方（∈, ⊂, ∪, ∩, ⇒）",
      shortTitle: "集合・論理記号の読み方",
      badge: "まずはここから",
      symbol: tex`a \in A,\quad A \subset B,\quad A \cap B,\quad A \cup B,\quad p \Rightarrow q`,
      summary: "集合の記号は「要素か集合か」「かつ（共通）か または（合併）か」を見分けるのがカギ。必要条件・十分条件は矢印 ⇒ の向きと包含関係で判断する。",
      quickRule: "∩（キャップ）＝「かつ（共通）」、∪（カップ）＝「または（全部入り）」。p ⇒ q が真なら「矢印の元 p が十分、先 q が必要」。",
      anatomy: [
        { part: tex`a \in A`, label: "属する（要素 ∈ 集合）", desc: "要素 a が集合 A のメンバーである。フォークの真ん中が要素側。" },
        { part: tex`A \subset B`, label: "部分集合（集合 ⊂ 集合）", desc: "A のメンバー全員が B にも入っている（A は B に含まれる）。" },
        { part: tex`A \cap B`, label: "共通部分（かつ）", desc: "A と B の両方に重なっている部分。" },
        { part: tex`A \cup B`, label: "和集合（または）", desc: "A と B の少なくとも一方に入っている部分すべて。" },
        { part: tex`\overline{A}`, label: "補集合（〜でない）", desc: "全体集合 U のうち A の外側すべて。" }
      ],
      steps: [
        {
          text: "要素と集合の関係には ∈、集合と集合の包含関係には ⊂ を使う（{2} ⊂ A と 2 ∈ A を区別）。",
          math: tex`A = \{1, 2, 3\} \implies 2 \in A,\quad \{2\} \subset A`
        },
        {
          text: "∩ は「両方満たす（狭い）」、∪ は「どちらか満たす（広い）」。ベン図で重なりと全体を塗り分けると確実。",
          math: tex`A=\{1,2,3\},\; B=\{2,3,4\} \implies A\cap B=\{2,3\},\; A\cup B=\{1,2,3,4\}`
        },
        {
          text: "命題「p ⇒ q」が真とは、p を満たす集合 P が q を満たす集合 Q にすっぽり含まれる（P ⊂ Q）こと。1 つでもはみ出す例（反例）があれば偽。",
          math: tex`p \Rightarrow q \text{ が真} \iff P \subset Q`
        },
        {
          text: "必要条件・十分条件は「p ⇒ q」と「q ⇒ p」の 2 方向を別々に判定し、「矢印が出る側が十分、刺さる側が必要」と読む。",
          math: tex`x = 2 \;\xrightarrow{\text{真}}\; x^2 = 4 \quad(\text{逆は } x=-2 \text{ が反例で偽} \Rightarrow \text{十分条件})`
        }
      ],
      examples: [
        {
          label: "基本（必要・十分の判定）",
          question: "「x > 3」は「x > 1」であるための何条件か。",
          math: tex`(x > 3) \Rightarrow (x > 1)\text{ は真},\qquad (x > 1) \Rightarrow (x > 3)\text{ は偽（反例 } x=2\text{）}`,
          answer: "十分条件であるが、必要条件ではない。"
        }
      ],
      pitfalls: [
        {
          title: "「必要」と「十分」を日本語の感覚だけで逆に覚えやすい",
          text: "必ず「p ⇒ q」と「q ⇒ p」の真偽を矢印で書き、「十分 → 必要（ジュウブンからヒツヨウへ矢印が飛ぶ）」で確認する。"
        }
      ],
      matchRegex: /\\in(?![a-zA-Z])|\\subset|\\cap|\\cup/,
      keywords: "集合 論理 記号 読み方 要素 部分集合 共通部分 和集合 補集合 必要条件 十分条件 概念 入門"
    },

    // ==================== 数学Ⅰ：平方完成と放物線 ====================
    {
      id: "concept-math-quadratic-vertex",
      subject: "math",
      level: "high",
      course: "math-1",
      units: ["二次関数"],
      primaryUnit: "二次関数",
      title: "平方完成のやり方と放物線の見方",
      shortTitle: "平方完成と放物線の見方",
      badge: "まずはここから",
      symbol: tex`y = a(x - p)^2 + q \implies \text{頂点 } (p, q),\; \text{軸 } x = p`,
      summary: "二次関数 y = ax² + bx + c は、平方完成して y = a(x − p)² + q に直すと、グラフの頂点・軸・最大最小が一目で見える。",
      quickRule: "x の係数の「半分」の 2 乗を足して引く。(x − p)² の p は符号が逆、後ろの q はそのまま頂点！",
      anatomy: [
        { part: tex`a`, label: "開き具合と向き", desc: "a > 0 なら下に凸（谷型）、a < 0 なら上に凸（山型）。" },
        { part: tex`(x - p)^2`, label: "横のズレ（軸 x = p）", desc: "括弧の中が 0 になる x = p が放物線の対称軸。" },
        { part: tex`+ q`, label: "縦のズレ（頂点の y）", desc: "x = p を入れたときの y の値。頂点 (p, q) の高さ。" }
      ],
      steps: [
        {
          text: "x² の係数 a で、x² と x の 2 項だけをくくる（定数項 c は外に残す）。",
          math: tex`y = 2x^2 - 8x + 5 = 2(x^2 - 4x) + 5`
        },
        {
          text: "括弧の中で x の係数の半分を使って 2 乗を作り、余分に出た半分の 2 乗をすぐ引く。",
          math: tex`x^2 - 4x = (x - 2)^2 - 2^2 = (x - 2)^2 - 4`
        },
        {
          text: "外側の係数 a を分配して定数項をまとめれば完成。頂点は (2, −3)、軸は x = 2。",
          math: tex`y = 2\{(x - 2)^2 - 4\} + 5 = 2(x - 2)^2 - 3`
        }
      ],
      examples: [
        {
          label: "基本（平方完成して頂点を求める）",
          question: "y = −x² + 6x − 4 を平方完成し、頂点の座標と軸を求めよ。",
          math: tex`y = -(x^2 - 6x) - 4 = -\{(x - 3)^2 - 9\} - 4 = -(x - 3)^2 + 5`,
          answer: "頂点 (3, 5)、軸は直線 x = 3（上に凸）。"
        }
      ],
      pitfalls: [
        {
          title: "括弧を外すとき、引いた定数に外の係数 a を掛け忘れるミス",
          text: "2{(x − 2)² − 4} は 2(x − 2)² − 8 になる。−4 にも必ず 2 を掛ける。"
        }
      ],
      keywords: "平方完成 頂点 軸 放物線 二次関数 凸 最大 最小 概念 入門"
    },

    // ==================== 数学Ⅰ：三角比 sin・cos・tan の意味 ====================
    {
      id: "concept-math-trig-ratio",
      subject: "math",
      level: "high",
      course: "math-1",
      units: ["三角比", "図形の計量"],
      primaryUnit: "三角比",
      title: "sin・cos・tan の意味と読み方（直角三角形から単位円へ）",
      shortTitle: "sin・cos・tan の意味と覚え方",
      badge: "まずはここから",
      symbol: tex`\sin\theta = \frac{\text{高さ}}{\text{斜辺}},\quad \cos\theta = \frac{\text{底辺}}{\text{斜辺}},\quad \tan\theta = \frac{\text{高さ}}{\text{底辺}}`,
      summary: "三角比は「角度 θ だけで決まる直角三角形の 2 辺の比」。さらに半径 1 の半円（単位円）に乗せると、90° 以上の鈍角でも座標 (cos θ, sin θ) として扱える。",
      quickRule: "斜辺 1 のとき「横が cos θ、縦が sin θ、傾きが tan θ」。頭文字 s・c・t の筆記体の向きで覚えると迷わない。",
      anatomy: [
        { part: tex`\sin\theta`, label: "サイン（正弦）", desc: "斜辺に対する高さの比。単位円では点の y 座標（縦の高さ）。" },
        { part: tex`\cos\theta`, label: "コサイン（余弦）", desc: "斜辺に対する底辺の比。単位円では点の x 座標（横の位置）。" },
        { part: tex`\tan\theta`, label: "タンジェント（正接）", desc: "底辺に対する高さの比（直線の傾き）。sin θ / cos θ に等しい。" }
      ],
      steps: [
        {
          text: "直角を右下、注目する角 θ を左下に置いた直角三角形で、斜辺 r・底辺 x・高さ y の比として定義する。",
          math: tex`\sin\theta = \frac{y}{r},\quad \cos\theta = \frac{x}{r},\quad \tan\theta = \frac{y}{x}`
        },
        {
          text: "30°・45°・60° の値は、三角定規の辺比（1 : 2 : √3 と 1 : 1 : √2）から毎回すぐ再現できる。",
          math: tex`\sin 30^\circ = \frac{1}{2},\quad \cos 45^\circ = \frac{1}{\sqrt{2}},\quad \tan 60^\circ = \sqrt{3}`
        },
        {
          text: "半径 1 の半円（単位円）で角度 θ の点 P(x, y) をとると、x = cos θ, y = sin θ となる。鈍角（90° < θ < 180°）では x < 0 なので cos θ と tan θ は負、sin θ は正のまま。",
          math: tex`P(\cos\theta,\; \sin\theta) \quad (0^\circ \le \theta \le 180^\circ)`
        }
      ],
      examples: [
        {
          label: "基本1（直角三角形から求める）",
          question: "斜辺 5、底辺 4、高さ 3 の直角三角形で、底辺と斜辺のなす角 θ の sin θ, cos θ, tan θ を求めよ。",
          math: tex`\sin\theta = \frac{3}{5},\quad \cos\theta = \frac{4}{5},\quad \tan\theta = \frac{3}{4}`,
          answer: "sin θ = 3/5, cos θ = 4/5, tan θ = 3/4"
        },
        {
          label: "基本2（鈍角の三角比）",
          question: "単位円を用いて sin 120°, cos 120°, tan 120° を求めよ。",
          math: tex`120^\circ \text{ の点は } \left(-\frac{1}{2},\; \frac{\sqrt{3}}{2}\right) \implies \sin 120^\circ = \frac{\sqrt{3}}{2},\; \cos 120^\circ = -\frac{1}{2},\; \tan 120^\circ = -\sqrt{3}`,
          answer: "sin 120° = √3/2、cos 120° = −1/2、tan 120° = −√3"
        }
      ],
      pitfalls: [
        {
          title: "鈍角（90°〜180°）で cos θ のマイナスを忘れる",
          text: "単位円の左半分では x 座標が負。cos θ < 0, tan θ < 0 だが、y 座標の sin θ は常に 0 以上。"
        }
      ],
      matchRegex: /\\sin|\\cos|\\tan/,
      keywords: "三角比 sin cos tan サイン コサイン タンジェント 単位円 直角三角形 鈍角 概念 入門"
    },

    // ==================== 数学A：順列 P・組合せ C・階乗 ! ====================
    {
      id: "concept-math-counting-pc",
      subject: "math",
      level: "high",
      course: "math-a",
      units: ["場合の数・確率"],
      primaryUnit: "場合の数・確率",
      title: "階乗（!）・順列（P）・組合せ（C）の読み方と使い分け",
      shortTitle: "！・P・C の読み方と使い分け",
      badge: "まずはここから",
      symbol: tex`n! = n(n-1)\cdots 1,\quad {}_n\mathrm{P}_r = \frac{n!}{(n-r)!},\quad {}_n\mathrm{C}_r = \frac{{}_n\mathrm{P}_r}{r!}`,
      summary: "「並べる順番を区別するなら P（順列）」「選ぶだけで順番を区別しないなら C（組合せ）」。まず記号の計算方法と使い分けの基準を押さえる。",
      quickRule: "P は「n から 1 ずつ減らして r 個掛ける」。C は「P を計算して r! で割る（並べ替えの重複を消す）」。",
      anatomy: [
        { part: tex`n!`, label: "階乗（n のかいじょう）", desc: "n から 1 まで全部掛けた積。5! = 5×4×3×2×1 = 120。約束として 0! = 1。" },
        { part: tex`{}_n\mathrm{P}_r`, label: "順列（Permutation）", desc: "n 個から r 個選んで「1 列に並べる」数。席順・役職あり。" },
        { part: tex`{}_n\mathrm{C}_r`, label: "組合せ（Combination）", desc: "n 個から r 個「選ぶだけ」の数。順番や役職の区別なし。" }
      ],
      steps: [
        {
          text: "₅P₃ は「5 からスタートして 1 ずつ減らしながら 3 個掛ける」と計算する。",
          math: tex`{}_5\mathrm{P}_3 = 5 \times 4 \times 3 = 60`
        },
        {
          text: "₅C₃ は「5 から 3 個掛けた分子」を「3! = 3×2×1 の分母」で割る。順番の違い（3! 通り）を 1 通りとみなす操作。",
          math: tex`{}_5\mathrm{C}_3 = \frac{5 \times 4 \times 3}{3 \times 2 \times 1} = 10`
        },
        {
          text: "r が大きいときは ₙCᵣ = ₙCₙ₋ᵣ を使うと計算が楽になる（5 人から 3 人選ぶ ＝ 残る 2 人を選ぶ）。",
          math: tex`{}_{10}\mathrm{C}_8 = {}_{10}\mathrm{C}_2 = \frac{10 \times 9}{2 \times 1} = 45`
        },
        {
          text: "問題を見たら「A, B と B, A は別カウントか？」と自問する。別なら P（委員長と副委員長）、同じなら C（代表 2 人）。"
        }
      ],
      examples: [
        {
          label: "基本（P と C の使い分け）",
          question: "6 人の中から (1) 議長と副議長を 1 人ずつ選ぶ方法、(2) 委員を 2 人選ぶ方法は何通りか。",
          math: tex`\begin{aligned} (1)\; {}_6\mathrm{P}_2 &= 6 \times 5 = 30\text{ 通り} \\ (2)\; {}_6\mathrm{C}_2 &= \frac{6 \times 5}{2 \times 1} = 15\text{ 通り} \end{aligned}`,
          answer: "(1) 30 通り、(2) 15 通り"
        }
      ],
      pitfalls: [
        {
          title: "和の法則（＋）と積の法則（×）の取り違え",
          text: "「A または B（同時には起きない場合分け）」は足し算、「A を決めて、続けて B を決める（連続した選択）」は掛け算。"
        },
        {
          title: "0! = 1 と ₙC₀ = 1",
          text: "0 個選ぶ選び方は「何も選ばない 1 通り」。計算の途中で 0 にしてしまわないこと。"
        }
      ],
      matchRegex: /\\mathrm\{[PCH]\}|\bn!|\br!/,
      keywords: "階乗 順列 組合せ nPr nCr 計算の仕方 使い分け 場合の数 確率 概念 入門"
    },

    // ==================== 数学A：合同式 mod と n進法 ====================
    {
      id: "concept-math-mod-gcd",
      subject: "math",
      level: "high",
      course: "math-a",
      units: ["約数・倍数・互除法", "記数法・合同式", "整数の性質"],
      primaryUnit: "記数法・合同式",
      title: "合同式（≡ mod）と n 進法の読み方・計算の仕方",
      shortTitle: "合同式（mod）と n 進法のきほん",
      badge: "まずはここから",
      symbol: tex`a \equiv b \pmod{m} \iff a - b \text{ が } m \text{ の倍数}`,
      summary: "合同式は「m で割った余りが同じ数を ＝ のように扱う記号」。大きな累乗の余りも、余りだけ先に置き換えて計算できる。",
      quickRule: "a ≡ b (mod m) は「a と b は m で割った余りが等しい」。足し算・引き算・掛け算・累乗はそのまま置き換えOK！",
      anatomy: [
        { part: tex`\equiv`, label: "合同記号（ごうどう）", desc: "「余りが等しい」を表す 3 本線。通常のイコールではない。" },
        { part: tex`\pmod{m}`, label: "法 m（モッド m）", desc: "割り算の割る数 m。「m で割った世界」で見るという意味。" },
        { part: tex`1011_{(2)}`, label: "n 進法表記", desc: "右下の (2) が底。右から 2⁰, 2¹, 2², 2³ の位を表す。" }
      ],
      steps: [
        {
          text: "たとえば mod 5 では、7 と 2 と −3 はすべて 5 で割った余りが 2 なので 7 ≡ 2 ≡ −3 (mod 5) と書ける。",
          math: tex`7 \equiv 2 \equiv -3 \pmod{5}`
        },
        {
          text: "累乗の余りは、底を小さい余り（特に 1 や −1）に置き換えてから累乗すると一瞬で求まる。",
          math: tex`13^{10} \equiv (-1)^{10} = 1 \pmod{7} \quad(\because 13 = 7\cdot 2 - 1)`
        },
        {
          text: "n 進数を 10 進数へ直すには各桁に n の累乗を掛けて足し、逆は n で割り続けて余りを下から読む。",
          math: tex`1011_{(2)} = 1\cdot 2^3 + 0\cdot 2^2 + 1\cdot 2^1 + 1\cdot 2^0 = 11_{(10)}`
        }
      ],
      examples: [
        {
          label: "基本（大きな累乗の余り）",
          question: "2¹⁰⁰ を 3 で割った余りを求めよ。",
          math: tex`2 \equiv -1 \pmod{3} \implies 2^{100} \equiv (-1)^{100} = 1 \pmod{3}`,
          answer: "1"
        }
      ],
      pitfalls: [
        {
          title: "合同式では割り算に注意！",
          text: "2x ≡ 4 (mod 6) の両辺を勝手に 2 で割って x ≡ 2 (mod 6) としてはいけない（x = 5 も解）。割る数と法 m が互いに素なときだけ割れる。"
        }
      ],
      matchRegex: /\\equiv|\\pmod/,
      keywords: "合同式 mod モッド 余り n進法 2進法 整数 読み方 概念 入門"
    },

    // ==================== 数学Ⅱ：弧度法（ラジアン）と三角関数 ====================
    {
      id: "concept-math-radians-unitcircle",
      subject: "math",
      level: "high",
      course: "math-2",
      units: ["三角関数"],
      primaryUnit: "三角関数",
      title: "弧度法（ラジアン π）と一般角の考え方",
      shortTitle: "弧度法（π ラジアン）と三角関数",
      badge: "まずはここから",
      symbol: tex`180^\circ = \pi\text{ rad},\qquad 1\text{ rad} = \frac{180^\circ}{\pi} \approx 57.3^\circ`,
      summary: "高校の三角関数では「°（度）」の代わりに「半径 1 の円周上の弧の長さ」で角を測る弧度法を使う。半周 180° = π を基準に換算する。",
      quickRule: "「π ＝ 180°」と丸ごと置き換えるだけ！ π/6 = 30°、π/4 = 45°、π/3 = 60°、π/2 = 90°。",
      anatomy: [
        { part: tex`\pi`, label: "180°（半周）", desc: "半径 1 の円の半周の長さは π。これが角度 180° に対応。" },
        { part: tex`2\pi`, label: "360°（1 周）", desc: "1 周回ると元の場所に戻る（周期 2π）。" },
        { part: tex`-\theta`, label: "負の角", desc: "反時計回りが正、時計回りが負の回転。" }
      ],
      steps: [
        {
          text: "半径 r の円で弧の長さがちょうど r になる中心角を 1 ラジアンと定める。1 周の弧は 2πr なので 360° = 2π、半周 180° = π。",
          math: tex`360^\circ = 2\pi \implies 180^\circ = \pi`
        },
        {
          text: "度数法 → 弧度法は「× π/180」、弧度法 → 度数法は「π を 180° に置き換える」と速い。",
          math: tex`\frac{2}{3}\pi = \frac{2}{3} \times 180^\circ = 120^\circ,\qquad 150^\circ = 150 \times \frac{\pi}{180} = \frac{5}{6}\pi`
        },
        {
          text: "単位円（半径 1）上を何周でも回れる一般角 θ に対し、点の座標を (cos θ, sin θ) と定義すると、sin と cos は波のグラフ（周期 2π）を描く。"
        }
      ],
      examples: [
        {
          label: "基本（度数法と弧度法の変換）",
          question: "(1) 210° を弧度法に、(2) 5π/4 を度数法に直せ。",
          math: tex`(1)\; 210^\circ = 210 \cdot \frac{\pi}{180} = \frac{7}{6}\pi,\qquad (2)\; \frac{5}{4}\pi = \frac{5}{4}\cdot 180^\circ = 225^\circ`,
          answer: "(1) 7π/6、(2) 225°"
        }
      ],
      pitfalls: [
        {
          title: "sin(π/3) と sin(π/6) の取り違え",
          text: "分母が大きい π/6 のほうが角は小さい（30°）。迷ったら π = 180° を代入して確認する。"
        }
      ],
      keywords: "弧度法 ラジアン π 三角関数 一般角 単位円 変換 概念 入門"
    },

    // ==================== 数学Ⅱ：対数（log）の読み方と計算の仕方 ====================
    {
      id: "concept-math-log-exp",
      subject: "math",
      level: "high",
      course: "math-2",
      units: ["指数・対数関数"],
      primaryUnit: "指数・対数関数",
      title: "対数（log）の読み方と計算の仕方",
      shortTitle: "対数（log）の読み方と計算の仕方",
      badge: "まずはここから",
      symbol: tex`\log_a M = p \iff a^p = M`,
      summary: "logₐ M は「底 a を何乗したら真数 M になるか？」という指数 p を取り出す記号。まずは指数との言い換えに慣れることが最優先。",
      quickRule: "log₂ 8 は「2 を何乗したら 8？」→ 3 乗なので答えは 3！ log の正体は「指数そのもの」。",
      anatomy: [
        { part: tex`\log`, label: "対数（ログ）", desc: "「何乗か？」を求める記号。" },
        { part: tex`a`, label: "底（てい）", desc: "何乗する元の数。条件は a > 0 かつ a ≠ 1。" },
        { part: tex`M`, label: "真数（しんすう）", desc: "累乗してできた数。必ず M > 0（真数条件）。" }
      ],
      steps: [
        {
          text: "logₐ M を見たら「a を何乗したら M になるか？」と読み替える。",
          math: tex`\log_2 8 = 3 \quad(\because 2^3 = 8),\qquad \log_3 9 = 2 \quad(\because 3^2 = 9)`
        },
        {
          text: "分数やルートは負の指数・分数の指数に直せばすぐ読める（a⁰ = 1、a⁻¹ = 1/a、a^{1/2} = √a）。",
          math: tex`\log_2 1 = 0,\qquad \log_2 \frac{1}{4} = \log_2 2^{-2} = -2,\qquad \log_5 \sqrt{5} = \frac{1}{2}`
        },
        {
          text: "対数は「指数そのもの」なので、指数法則 aᵖ·aᵠ = aᵖ⁺ᵠ がそのまま「真数の積 ＝ log の和」「累乗の肩 k は前に出せる」という計算ルールになる。",
          math: tex`\log_a (MN) = \log_a M + \log_a N,\qquad \log_a M^k = k\log_a M`
        },
        {
          text: "底が揃っていないときは底の変換公式 logₐ b = log_c b / log_c a で底を統一してから計算する。"
        }
      ],
      examples: [
        {
          label: "基本1（定義から計算）",
          question: "log₃ 27 と log₂ (1/8) の値を求めよ。",
          math: tex`27 = 3^3 \implies \log_3 27 = 3,\qquad \frac{1}{8} = 2^{-3} \implies \log_2 \frac{1}{8} = -3`,
          answer: "log₃ 27 = 3、log₂ (1/8) = −3"
        },
        {
          label: "基本2（性質でまとめる）",
          question: "log₆ 2 + log₆ 18 を計算せよ。",
          math: tex`\log_6 2 + \log_6 18 = \log_6 (2 \times 18) = \log_6 36 = \log_6 6^2 = 2`,
          answer: "2"
        }
      ],
      pitfalls: [
        {
          title: "log(M + N) を log M + log N に分解してしまうミス",
          text: "足し算に分けられるのは「真数の掛け算 log(MN)」だけ。log(M + N) はこれ以上分解できない。"
        },
        {
          title: "方程式・不等式で真数条件（M > 0）を忘れる",
          text: "log を外して解を出したあと、必ず元の式の真数が正であるか確認する。また底 0 < a < 1 のとき不等号の向きが逆転する。"
        }
      ],
      matchRegex: /\\log|\\ln/,
      keywords: "対数 log ログ 底 真数 指数 計算の仕方 読み方 概念 入門"
    },

    // ==================== 数学Ⅱ・Ⅲ：微分の意味と計算の仕方 ====================
    {
      id: "concept-math-derivative-intro",
      subject: "math",
      level: "high",
      course: "math-2",
      units: ["微分法（数Ⅱ）", "微分法（数Ⅲ）"],
      primaryUnit: "微分法（数Ⅱ）",
      title: "微分（f'(x), dy/dx）の意味と基本の計算の仕方",
      shortTitle: "微分の意味と基本の計算の仕方",
      badge: "まずはここから",
      symbol: tex`(x^n)' = n x^{n-1},\qquad f'(a) = \lim_{h \to 0} \frac{f(a+h) - f(a)}{h}`,
      summary: "微分は「グラフ上の各点における接線の傾き（瞬間の変化率）」を求める操作。多項式なら「肩の数を前に出して、肩から 1 引く」だけで計算できる。",
      quickRule: "f'(x) は「x の場所での傾きを教える関数」。xⁿ の微分は「肩 n を前に降ろして、次数を 1 下げる」。定数の微分は 0！",
      anatomy: [
        { part: tex`f'(x),\; \frac{dy}{dx}`, label: "導関数（微分した式）", desc: "元の関数 f(x) の各地点での傾きを表す新しい関数。" },
        { part: tex`f'(a)`, label: "微分係数", desc: "x = a の 1 点における接線の傾き（具体的な数）。" },
        { part: tex`\Delta y / \Delta x`, label: "平均変化率", desc: "2 点を結ぶ直線の傾き。幅 h を 0 に近づけると接線の傾きになる。" }
      ],
      steps: [
        {
          text: "2 点 (a, f(a)) と (a+h, f(a+h)) を結ぶ割線の傾き {f(a+h) − f(a)} / h で、幅 h を限りなく 0 に近づけた極限が接線の傾き f'(a)。",
          math: tex`f'(a) = \lim_{h \to 0} \frac{f(a+h) - f(a)}{h}`
        },
        {
          text: "実際の計算では毎回極限をとらず、べき関数の公式 (xⁿ)' = n xⁿ⁻¹ を使う。係数はそのまま掛け、定数項は傾き 0 なので消える。",
          math: tex`(x^3)' = 3x^2,\qquad (5x^2)' = 10x,\qquad (4x)' = 4,\qquad (7)' = 0`
        },
        {
          text: "f'(x) > 0 の区間はグラフが右上がり（増加）、f'(x) < 0 は右下がり（減少）、f'(x) = 0 となる点が山の頂上・谷の底（極値）の候補になる。"
        }
      ],
      examples: [
        {
          label: "基本（多項式の微分と接線の傾き）",
          question: "f(x) = x³ − 3x² + 2x + 5 の導関数 f'(x) と、x = 2 における接線の傾き f'(2) を求めよ。",
          math: tex`\begin{aligned} f'(x) &= 3x^2 - 6x + 2 \\ f'(2) &= 3(4) - 6(2) + 2 = 2 \end{aligned}`,
          answer: "f'(x) = 3x² − 6x + 2、x = 2 での接線の傾きは 2"
        }
      ],
      pitfalls: [
        {
          title: "定数項の微分をそのまま残してしまうミス",
          text: "y = 5 は水平な直線なので傾きは常に 0。よって (5)' = 0。"
        },
        {
          title: "積・商は「それぞれ微分して掛け算」にはならない",
          text: "数Ⅲで扱う (fg)' は f'g' ではなく f'g + fg'（積の微分法）を使う。"
        }
      ],
      matchRegex: /f'\(|\\frac\{d|\\lim_\{h\\to 0\}/,
      keywords: "微分 導関数 微分係数 接線の傾き dy/dx 計算の仕方 意味 概念 入門"
    },

    // ==================== 数学Ⅱ・Ⅲ：積分の意味と計算の仕方 ====================
    {
      id: "concept-math-integral-intro",
      subject: "math",
      level: "high",
      course: "math-2",
      units: ["積分法・面積（数Ⅱ）", "積分法・体積（数Ⅲ）"],
      primaryUnit: "積分法・面積（数Ⅱ）",
      title: "積分（∫, [F(x)]ₐᵇ）の読み方と計算の仕方",
      shortTitle: "積分（∫）の読み方と計算の仕方",
      badge: "まずはここから",
      symbol: tex`\int x^n\,dx = \frac{1}{n+1}x^{n+1} + C,\qquad \int_a^b f(x)\,dx = \bigl[F(x)\bigr]_a^b = F(b) - F(a)`,
      summary: "積分には「微分の逆操作（不定積分）」と「グラフが囲む符号付き面積（定積分）」の 2 つの顔があり、両者は微積分の基本定理でつながる。",
      quickRule: "xⁿ の積分は「次数を 1 上げて、新しい次数で割る」。定積分 [F(x)]ₐᵇ は「上端 b を代入 − 下端 a を代入」！",
      anatomy: [
        { part: tex`\int`, label: "インテグラル（和の S）", desc: "細い長方形を無限に足し合わせる記号（Sum の S を縦に伸ばした形）。" },
        { part: tex`dx`, label: "積分変数の合図", desc: "「x について積分する」という意味。長方形の微小な幅 Δx に由来。" },
        { part: tex`+ C`, label: "積分定数", desc: "微分すると消えてしまう定数分を補う（不定積分では必須、定積分では消える）。" },
        { part: tex`\bigl[F(x)\bigr]_a^b`, label: "上端 − 下端", desc: "F(b) − F(a) の省略表記。必ず上（b）から下（a）を引く。" }
      ],
      steps: [
        {
          text: "不定積分 ∫f(x)dx は「微分したら f(x) になる式」を探す操作。xⁿ なら「次数を +1 してその数で割る」＋積分定数 C。",
          math: tex`\int (3x^2 + 2x + 1)\,dx = x^3 + x^2 + x + C`
        },
        {
          text: "定積分 ∫ₐᵇ f(x)dx は、①原始関数 F(x) を求める → ②角括弧 [F(x)]ₐᵇ に書く → ③ F(b) − F(a) を計算する、の 3 手順。",
          math: tex`\int_1^3 2x\,dx = \bigl[x^2\bigr]_1^3 = 3^2 - 1^2 = 8`
        },
        {
          text: "x 軸より下にある部分は定積分の値が負になる。面積を求めるときは必ず「（上のグラフ）−（下のグラフ）」を積分する。"
        }
      ],
      examples: [
        {
          label: "基本（定積分の計算）",
          question: "定積分 ∫(0〜2) (3x² − 2x + 1) dx を計算せよ。",
          math: tex`\int_0^2 (3x^2 - 2x + 1)\,dx = \bigl[x^3 - x^2 + x\bigr]_0^2 = (8 - 4 + 2) - 0 = 6`,
          answer: "6"
        }
      ],
      pitfalls: [
        {
          title: "F(b) − F(a) の引き算で括弧を付け忘れるミス",
          text: "F(a) に複数の項があるときは必ず −( … ) と括弧でくくり、符号をすべて反転させる。"
        },
        {
          title: "不定積分の「+ C」の書き忘れ",
          text: "区間の付いていない ∫f(x)dx には必ず「+ C（C は積分定数）」を添える。"
        }
      ],
      matchRegex: /\\int/,
      keywords: "積分 インテグラル 不定積分 定積分 面積 積分定数 計算の仕方 読み方 概念 入門"
    },

    // ==================== 数学Ⅰ・B：分散・標準偏差・期待値 ====================
    {
      id: "concept-math-stats-sigma-var",
      subject: "math",
      level: "high",
      course: "math-1",
      units: ["データの分析", "統計的な推測"],
      primaryUnit: "データの分析",
      title: "分散（s²）・標準偏差（s, σ）・期待値 E(X) の意味と計算",
      shortTitle: "分散・標準偏差・期待値のきほん",
      badge: "まずはここから",
      symbol: tex`s^2 = \frac{1}{n}\sum_{i=1}^{n}(x_i - \bar{x})^2 = \overline{x^2} - (\bar{x})^2,\qquad s = \sqrt{s^2}`,
      summary: "分散は「平均からどれだけ散らばっているか」を数値化したもの。差をそのまま足すと 0 になってしまうため、2 乗してから平均をとる。",
      quickRule: "分散 ＝「(データ − 平均)² の平均」または「2 乗の平均 − 平均の 2 乗」。標準偏差 ＝ √(分散)。",
      anatomy: [
        { part: tex`\bar{x}`, label: "平均値（エックスバー）", desc: "全データの合計を個数 n で割った重心。" },
        { part: tex`x_i - \bar{x}`, label: "偏差", desc: "各データが平均からどれだけ離れているか（＋と−の合計は必ず 0）。" },
        { part: tex`s^2,\; \sigma^2`, label: "分散", desc: "偏差の 2 乗の平均。大きいほど散らばりが大きい。" },
        { part: tex`E(X)`, label: "期待値（数B）", desc: "各値 × その確率 の総和。確率分布における平均。" }
      ],
      steps: [
        {
          text: "まず平均 x̄ を求める。例：データ {2, 4, 6, 8} なら平均は x̄ = (2+4+6+8)/4 = 5。"
        },
        {
          text: "各データから平均を引いた偏差 (xᵢ − x̄) を 2 乗して平均をとると分散 s² が出る。",
          math: tex`s^2 = \frac{(-3)^2 + (-1)^2 + 1^2 + 3^2}{4} = \frac{9+1+1+9}{4} = 5`
        },
        {
          text: "分散は単位が 2 乗になっているので、ルートをとった標準偏差 s = √5 で元の単位に戻して散らばりを比べる。"
        }
      ],
      examples: [
        {
          label: "基本（別公式「2乗の平均 − 平均の2乗」）",
          question: "データ {1, 3, 5} の分散と標準偏差を求めよ。",
          math: tex`\bar{x} = 3,\quad \overline{x^2} = \frac{1^2+3^2+5^2}{3} = \frac{35}{3} \implies s^2 = \frac{35}{3} - 3^2 = \frac{8}{3},\quad s = \frac{2\sqrt{6}}{3}`,
          answer: "分散 8/3、標準偏差 2√6 / 3"
        }
      ],
      pitfalls: [
        {
          title: "分散と標準偏差の 2 乗・ルートを取り違えない",
          text: "記号に ² が付く s², σ² が分散、付かない s, σ が標準偏差（√分散）。"
        }
      ],
      keywords: "分散 標準偏差 偏差 平均 期待値 データの分析 統計 記号 計算 概念 入門"
    },

    // ==================== 数学Ⅲ：極限（lim）の読み方と不定形 ====================
    {
      id: "concept-math-limit-intro",
      subject: "math",
      level: "high",
      course: "math-3",
      units: ["関数と極限"],
      primaryUnit: "関数と極限",
      title: "極限（lim, ∞）の読み方と不定形の外し方",
      shortTitle: "極限（lim）の読み方と計算のコツ",
      badge: "まずはここから",
      symbol: tex`\lim_{x \to a} f(x) = L,\qquad \lim_{n \to \infty} \frac{1}{n} = 0`,
      summary: "lim は「変数をある値や無限大 ∞ に限りなく近づけたとき、式全体がどこへ向かうか」を表す記号。そのまま代入して 0/0 や ∞/∞ になるときは変形してから極限をとる。",
      quickRule: "まず代入して形を確認。0/0・∞/∞・∞−∞ などの「不定形」になったら、約分・最高次で割る・有理化で崩す！",
      anatomy: [
        { part: tex`\lim_{x \to a}`, label: "リミット", desc: "x を a に限りなく近づける（x = a そのものではない）。" },
        { part: tex`\infty`, label: "無限大", desc: "限りなく大きくなる状態（具体的な数ではないので ∞ − ∞ = 0 にはならない）。" },
        { part: tex`x \to a+0`, label: "右側極限", desc: "a より大きい側から a に近づける。a−0 は小さい側から。" }
      ],
      steps: [
        {
          text: "∞/∞ の分数型は、分母の最高次の項（例：n² や 3ⁿ）で分母・分子を割り、1/n → 0 を作る。",
          math: tex`\lim_{n\to\infty}\frac{2n^2 + 3n}{5n^2 - 1} = \lim_{n\to\infty}\frac{2 + 3/n}{5 - 1/n^2} = \frac{2}{5}`
        },
        {
          text: "0/0 の分数型は、分母・分子を因数分解して 0 の原因 (x − a) を約分で消す。",
          math: tex`\lim_{x\to 2}\frac{x^2 - 4}{x - 2} = \lim_{x\to 2}(x + 2) = 4`
        },
        {
          text: "√ を含む ∞ − ∞ 型は、分子の有理化（共役な式を掛ける）で足し算の形に変える。"
        }
      ],
      examples: [
        {
          label: "基本（分子の有理化）",
          question: "lim(n→∞) (√(n² + 2n) − n) を求めよ。",
          math: tex`\lim_{n\to\infty}\frac{(n^2+2n)-n^2}{\sqrt{n^2+2n}+n} = \lim_{n\to\infty}\frac{2}{\sqrt{1+2/n}+1} = 1`,
          answer: "1"
        }
      ],
      pitfalls: [
        {
          title: "∞ − ∞ = 0 や ∞ / ∞ = 1 と思い込むミス",
          text: "∞ は数ではなく増え方のスピード。n² − n は ∞ に発散し、2n / n は 2 に収束する。"
        }
      ],
      matchRegex: /\\lim/,
      keywords: "極限 lim リミット 無限大 不定形 収束 発散 読み方 計算 概念 入門"
    },

    // ==================== 数学C：ベクトルの意味と成分・内積 ====================
    {
      id: "concept-math-vector-intro",
      subject: "math",
      level: "high",
      course: "math-c",
      units: ["ベクトル"],
      primaryUnit: "ベクトル",
      title: "ベクトル（矢印・成分・大きさ・内積）の基本",
      shortTitle: "ベクトルの矢印・成分・内積のきほん",
      badge: "まずはここから",
      symbol: tex`\vec{a} = (a_1, a_2),\quad |\vec{a}| = \sqrt{a_1^2 + a_2^2},\quad \vec{a}\cdot\vec{b} = |\vec{a}||\vec{b}|\cos\theta = a_1b_1 + a_2b_2`,
      summary: "ベクトルは「大きさと向き」だけを持つ矢印（どこに平行移動しても同じベクトル）。座標のズレである成分 (a₁, a₂) で書くと計算が一気に簡単になる。",
      quickRule: "AB ベクトル ＝「終点 B − 始点 A」。垂直 ⇔ 内積が 0（a₁b₁ + a₂b₂ = 0）は超頻出！",
      anatomy: [
        { part: tex`\overrightarrow{AB}`, label: "有向線分（矢印）", desc: "A から B への移動。位置ベクトルでは b − a（終点 − 始点）。" },
        { part: tex`|\vec{a}|`, label: "大きさ（長さ）", desc: "矢印の長さ。三平方の定理で √(a₁² + a₂²)。" },
        { part: tex`\vec{a}\cdot\vec{b}`, label: "内積（スカラー）", desc: "2 本の向きがどれだけ揃っているかを表す「数」（矢印ではない）。" }
      ],
      steps: [
        {
          text: "和 a + b は「a の終点に b の始点をつなぐ」、差 b − a は「始点を揃えて a の先から b の先へ引く（終点 − 始点）」。",
          math: tex`\overrightarrow{AB} = \overrightarrow{OB} - \overrightarrow{OA}`
        },
        {
          text: "成分表示 (x の移動, y の移動) では、足し算・引き算・定数倍が成分ごとにそのまま計算できる。",
          math: tex`(2, 3) + (1, -4) = (3, -1),\qquad 3(2, 3) = (6, 9)`
        },
        {
          text: "内積は「長さ×長さ×cos θ」と「x 同士の積 ＋ y 同士の積」の 2 通りで計算でき、両方をつなぐと角度や垂直条件がわかる。",
          math: tex`\vec{a} \perp \vec{b} \iff \vec{a}\cdot\vec{b} = 0`
        }
      ],
      examples: [
        {
          label: "基本（成分・大きさ・内積）",
          question: "a = (3, 4), b = (4, −3) について |a| と内積 a·b を求め、2 つの位置関係を答えよ。",
          math: tex`|\vec{a}| = \sqrt{3^2 + 4^2} = 5,\qquad \vec{a}\cdot\vec{b} = 3\cdot 4 + 4\cdot(-3) = 0`,
          answer: "|a| = 5、a·b = 0。内積が 0 なので a と b は垂直。"
        }
      ],
      pitfalls: [
        {
          title: "AB ベクトルを「A − B」と逆にしてしまうミス",
          text: "必ず「あと（終点） − さき（始点）」。A(1,2) から B(4,5) への移動は (4−1, 5−2) = (3,3)。"
        },
        {
          title: "内積 a·b をベクトル（括弧つき）で書いてしまうミス",
          text: "内積の答えは 1 つの実数（スカラー）。(a₁b₁, a₂b₂) ではなく a₁b₁ + a₂b₂ と足し合わせる。"
        }
      ],
      matchRegex: /\\vec|\\overrightarrow/,
      keywords: "ベクトル 成分 大きさ 内積 垂直 位置ベクトル 矢印 計算 概念 入門"
    },

    // ==================== 数学Ⅱ・C：複素数と複素数平面 ====================
    {
      id: "concept-math-complex-plane",
      subject: "math",
      level: "high",
      course: "math-c",
      units: ["複素数平面"],
      primaryUnit: "複素数平面",
      title: "虚数単位 i と複素数平面（極形式・回転）の基本",
      shortTitle: "複素数 i と複素数平面のきほん",
      badge: "まずはここから",
      symbol: tex`i^2 = -1,\quad z = a + bi = r(\cos\theta + i\sin\theta)`,
      summary: "2 乗して −1 になる数 i を使うと、複素数 a + bi を座標平面の点 (a, b) として見られる。複素数の掛け算は「拡大と回転」を表す。",
      quickRule: "横軸が実部 a、縦軸が虚部 b。i を 1 回掛ける ＝ 原点まわりに反時計回り 90° 回転！",
      anatomy: [
        { part: tex`i`, label: "虚数単位", desc: "i² = −1 を満たす数。i¹=i, i²=−1, i³=−i, i⁴=1 と 4 周期で回る。" },
        { part: tex`\bar{z} = a - bi`, label: "共役複素数", desc: "虚部の符号だけ逆。複素数平面では実軸（横軸）対称の点。" },
        { part: tex`r,\; \theta`, label: "絶対値と偏角", desc: "原点からの距離 r = |z| = √(a²+b²) と、実軸正方向からの回転角 θ。" }
      ],
      steps: [
        {
          text: "加減乗は i を普通の文字のように計算し、i² が出たら −1 に置き換える。",
          math: tex`(2 + 3i)(1 - i) = 2 - 2i + 3i - 3i^2 = 5 + i`
        },
        {
          text: "複素数平面では z = a + bi を点 (a, b) にプロットする。原点からの距離 r と角度 θ で表した形が極形式。",
          math: tex`1 + i = \sqrt{2}\left(\cos\frac{\pi}{4} + i\sin\frac{\pi}{4}\right)`
        },
        {
          text: "極形式同士を掛けると「距離は掛け算 r₁r₂、角度は足し算 θ₁ + θ₂」になるため、回転計算が圧倒的に楽になる。"
        }
      ],
      examples: [
        {
          label: "基本（極形式への変換）",
          question: "z = √3 + i の絶対値 |z| と偏角 arg z を求め、極形式で表せ。",
          math: tex`|z| = \sqrt{(\sqrt{3})^2 + 1^2} = 2,\quad z = 2\left(\frac{\sqrt{3}}{2} + \frac{1}{2}i\right) = 2\left(\cos\frac{\pi}{6} + i\sin\frac{\pi}{6}\right)`,
          answer: "|z| = 2、偏角 π/6、極形式 2(cos(π/6) + i sin(π/6))"
        }
      ],
      pitfalls: [
        {
          title: "√(−2)√(−3) = √6 としてしまうミス",
          text: "負の数の平方根は必ず先に √(−2) = √2 i と直してから掛ける。答えは (√2 i)(√3 i) = −√6。"
        }
      ],
      matchRegex: /複素数|虚数|i\^2|\\bar\{z\}/,
      keywords: "複素数 虚数 i 複素数平面 極形式 共役 絶対値 偏角 回転 概念 入門"
    },

    // ==================== 数学C：二次曲線（放物線・楕円・双曲線） ====================
    {
      id: "concept-math-conic-intro",
      subject: "math",
      level: "high",
      course: "math-c",
      units: ["平面上の曲線"],
      primaryUnit: "平面上の曲線",
      title: "二次曲線（放物線・楕円・双曲線）と極座標の基本",
      shortTitle: "二次曲線と極座標の見方",
      badge: "まずはここから",
      symbol: tex`\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1\;\text{（楕円）},\qquad \frac{x^2}{a^2} - \frac{y^2}{b^2} = 1\;\text{（双曲線）}`,
      summary: "放物線・楕円・双曲線はすべて「焦点（決まった点）からの距離のルール」で定義される図形。標準形の符号と分母を見ればすぐ見分けられる。",
      quickRule: "楕円は「2 焦点からの距離の和が一定（＋）」、双曲線は「距離の差が一定（−）」、放物線は「焦点と準線から等距離」。",
      anatomy: [
        { part: tex`\text{焦点 } F`, label: "焦点", desc: "曲線の形を決める基準の点。楕円・双曲線は 2 個、放物線は 1 個。" },
        { part: tex`a,\; b`, label: "軸の半径", desc: "x 軸方向に ±a、y 軸方向に ±b 広がる（楕円なら頂点）。" },
        { part: tex`(r, \theta)`, label: "極座標", desc: "原点からの距離 r と角度 θ で点を指定。x = r cos θ, y = r sin θ。" }
      ],
      steps: [
        {
          text: "まず右辺を 1 に揃えた標準形を見る。x²/a² と y²/b² の間が ＋ なら楕円、− なら双曲線。",
          math: tex`\frac{x^2}{9} + \frac{y^2}{4} = 1 \implies a=3,\; b=2\text{ の横長楕円}`
        },
        {
          text: "焦点の座標 c は、楕円なら c² = |a² − b²|（引き算）、双曲線なら c² = a² + b²（足し算）と符号が式と逆になる。",
          math: tex`\text{楕円：} c = \sqrt{a^2 - b^2},\qquad \text{双曲線：} c = \sqrt{a^2 + b^2}`
        }
      ],
      examples: [
        {
          label: "基本（楕円の頂点と焦点）",
          question: "楕円 x²/25 + y²/9 = 1 の長軸・短軸の長さと焦点の座標を求めよ。",
          math: tex`a = 5,\; b = 3 \implies c = \sqrt{25 - 9} = 4`,
          answer: "長軸 10、短軸 6、焦点 (±4, 0)"
        }
      ],
      pitfalls: [
        {
          title: "楕円と双曲線の焦点の公式（a² − b² か a² + b² か）の混同",
          text: "楕円の焦点は内側にあるので c < a（引き算 √(a²−b²)）。双曲線の焦点は外側にあるので c > a（足し算 √(a²+b²)）。"
        }
      ],
      keywords: "二次曲線 放物線 楕円 双曲線 焦点 準線 極座標 概念 入門"
    },

    // ==================== 物理：記号・Δ・v-tグラフ・力の分解 ====================
    {
      id: "concept-physics-vectors-graphs",
      subject: "physics",
      level: "high",
      course: "physics-basic",
      units: ["運動の表し方と法則", "仕事とエネルギー", "平面運動・剛体・運動量"],
      primaryUnit: "運動の表し方と法則",
      title: "物理の記号（Δ・符号）・v-t グラフ・力の分解の基本",
      shortTitle: "物理の記号・v-t グラフ・力の分解",
      badge: "まずはここから",
      symbol: tex`\Delta x = x_{\text{後}} - x_{\text{前}},\quad F_x = F\cos\theta,\quad F_y = F\sin\theta`,
      summary: "物理の公式を使いこなすコツは「正の向きを最初に決める」「Δ は変化量（あと − まえ）」「v-t グラフの傾きが加速度、面積が変位」の 3 つ。",
      quickRule: "斜めの力 F は角 θ を挟む辺が F cos θ、向かい合う辺が F sin θ。v-t グラフの面積 ＝ 進んだ距離！",
      anatomy: [
        { part: tex`\Delta`, label: "デルタ（変化量）", desc: "必ず「変化後 − 変化前」。減っていれば負になる。" },
        { part: tex`v_0,\; v`, label: "初速度と速度", desc: "添字 0 は時刻 t = 0 の最初の値。向きを ＋/− の符号で表す。" },
        { part: tex`a,\; g`, label: "加速度・重力加速度", desc: "1 秒あたりの速度の変化量 [m/s²]。g ≈ 9.8 m/s²。" }
      ],
      steps: [
        {
          text: "力学の問題を解く前に、まず「右向きを正」「上向きを正」など座標軸の正の向きを 1 つ決める。逆向きの速度や力はすべてマイナスを付ける。"
        },
        {
          text: "v-t グラフでは、直線の傾きが加速度 a = Δv / Δt、グラフと横軸の間の面積が変位 x になる（これが等加速度 3 公式の正体）。",
          math: tex`x = \underbrace{v_0 t}_{\text{長方形}} + \underbrace{\frac{1}{2}at^2}_{\text{三角形}}`
        },
        {
          text: "斜めの力や初速度は、水平（x）と鉛直（y）の 2 方向に分解して別々に運動方程式 ma = F を立てる。",
          math: tex`F_x = F\cos\theta,\qquad F_y = F\sin\theta`
        }
      ],
      examples: [
        {
          label: "基本（力の分解と符号）",
          question: "水平と 30° の向きに 20 N の力で引くとき、水平成分 Fx と鉛直成分 Fy を求めよ。",
          math: tex`F_x = 20\cos 30^\circ = 10\sqrt{3}\text{ N},\qquad F_y = 20\sin 30^\circ = 10\text{ N}`,
          answer: "水平成分 10√3 N（約 17.3 N）、鉛直成分 10 N"
        }
      ],
      pitfalls: [
        {
          title: "単位を SI 基本単位（m, kg, s）に揃えずに代入するミス",
          text: "km/h は ÷3.6 で m/s に、g は ÷1000 で kg に直してから公式へ入れる。"
        },
        {
          title: "斜面上の重力 mg の sin θ と cos θ を逆にするミス",
          text: "傾角 θ が 0°（平ら）のとき滑り落ちる力は 0 になるはず → 斜面に平行が mg sin θ、垂直が mg cos θ。"
        }
      ],
      keywords: "物理 記号 デルタ 変化量 v-tグラフ 面積 傾き 力の分解 ベクトル 単位 概念 入門"
    },

    // ==================== 物理：波グラフと電気回路の読み方 ====================
    {
      id: "concept-physics-waves-circuits",
      subject: "physics",
      level: "high",
      course: "physics-basic",
      units: ["波の性質と音", "正弦波・ドップラー効果", "電気・磁気とエネルギー（基礎）", "電場・電位・コンデンサー"],
      primaryUnit: "波の性質と音",
      title: "波のグラフ（y-x と y-t の違い）と電気の基本量（V・I・R）",
      shortTitle: "波グラフと V・I・R の読み方",
      badge: "まずはここから",
      symbol: tex`v = f\lambda = \frac{\lambda}{T},\qquad V = RI,\qquad P = VI`,
      summary: "波のグラフは横軸が「位置 x（写真）」か「時間 t（ある 1 点の記録）」かで読み取れる量が変わる。電気は「電位 V を高さ、電流 I を水の流れ」で捉える。",
      quickRule: "y-x グラフの 1 山が波長 λ、y-t グラフの 1 山が周期 T！ 振動数 f = 1/T は「1 秒あたりの揺れ回数」。",
      anatomy: [
        { part: tex`\lambda`, label: "波長（ラムダ）[m]", desc: "波 1 個分の長さ（山から次の山までの距離）。y-x グラフから読む。" },
        { part: tex`T,\; f`, label: "周期 [s]・振動数 [Hz]", desc: "1 往復にかかる時間 T と、1 秒あたりの回数 f = 1/T。y-t グラフから読む。" },
        { part: tex`V,\; I,\; R`, label: "電圧・電流・抵抗", desc: "電位の高さの差 V [V]、1 秒の電気量 I [A]、流れにくさ R [Ω]。" }
      ],
      steps: [
        {
          text: "波のグラフを見たら最初に横軸を確認。x [m] なら一瞬の写真（波長 λ がわかる）、t [s] なら 1 点の振動記録（周期 T がわかる）。",
          math: tex`f = \frac{1}{T},\qquad v = f\lambda`
        },
        {
          text: "媒質の動きを知るには、y-x グラフを進行方向へほんの少しずらして描き、元の位置から上か下かを見る。"
        },
        {
          text: "電気回路は「電池で電位（高さ）が V 上がり、抵抗を通ると RI 下がる」という高低差で追うと直列・並列が迷わない。",
          math: tex`V = RI,\qquad R_{\text{直}} = R_1 + R_2,\qquad \frac{1}{R_{\text{並}}} = \frac{1}{R_1} + \frac{1}{R_2}`
        }
      ],
      examples: [
        {
          label: "基本（波の基本式）",
          question: "周期 0.20 s、波長 0.80 m の波の振動数 f と速さ v を求めよ。",
          math: tex`f = \frac{1}{0.20} = 5.0\text{ Hz},\qquad v = 5.0 \times 0.80 = 4.0\text{ m/s}`,
          answer: "振動数 5.0 Hz、速さ 4.0 m/s"
        }
      ],
      pitfalls: [
        {
          title: "波は進むが、媒質そのものはその場で上下するだけ",
          text: "海の波でも浮きは岸へ流れず上下する。媒質が 1 振動する間に波の山が 1 波長 λ 進むので v = λ / T = fλ。"
        }
      ],
      keywords: "波 y-xグラフ y-tグラフ 波長 周期 振動数 電気 電圧 電流 抵抗 オームの法則 概念 入門"
    },

    // ==================== 化学：物質量（mol）の考え方と 3 方向換算 ====================
    {
      id: "concept-chemistry-mol",
      subject: "chemistry",
      level: "high",
      course: "chemistry-basic",
      units: ["物質量と溶液・量的関係", "気体の法則・混合気体"],
      primaryUnit: "物質量と溶液・量的関係",
      title: "物質量（mol）の考え方と 3 方向換算（個数・質量 g・体積 L）",
      shortTitle: "mol（モル）の考え方と換算の仕方",
      badge: "まずはここから",
      symbol: tex`n\text{ [mol]} = \frac{N}{6.0\times 10^{23}} = \frac{w\text{ [g]}}{M\text{ [g/mol]}} = \frac{V\text{ [L]}}{22.4\text{ [L/mol]}}`,
      summary: "1 mol は「鉛筆 1 ダース＝12 本」と同じく「粒子を 6.0×10²³ 個まとめた 1 パック」。化学計算はすべて一度 mol に直してから比べるのが鉄則。",
      quickRule: "どんな量もまず「1 mol あたりの基準（6.0×10²³・モル質量 M・22.4 L）で割って mol にする」→ 欲しい量へ掛ける！",
      anatomy: [
        { part: tex`1\text{ mol}`, label: "粒子の 1 パック", desc: "原子・分子・イオンの種類によらず 6.0×10²³ 個の集まり。" },
        { part: tex`M\text{ [g/mol]}`, label: "モル質量", desc: "1 mol の質量。原子量・分子量に g を付けた数値（例：H₂O = 18 g/mol）。" },
        { part: tex`22.4\text{ L/mol}`, label: "気体のモル体積", desc: "標準状態（0℃, 1.013×10⁵ Pa）では、気体の種類によらず 1 mol = 22.4 L。" }
      ],
      steps: [
        {
          text: "質量 [g] → 物質量 [mol] は、1 mol の重さであるモル質量 M で割る。",
          math: tex`n = \frac{w\text{ [g]}}{M\text{ [g/mol]}} \quad(\text{例：水 } 36\text{ g} \to \frac{36}{18} = 2.0\text{ mol})`
        },
        {
          text: "気体の体積 [L]（標準状態）→ [mol] は 22.4 で割り、粒子数 N → [mol] はアボガドロ定数 6.0×10²³ で割る。",
          math: tex`n = \frac{V}{22.4} = \frac{N}{6.0\times 10^{23}}`
        },
        {
          text: "化学反応式の「係数比 ＝ 物質量（mol）の比」。質量比ではないので、必ず mol に変換してから係数比を掛ける。",
          math: tex`2\mathrm{H_2} + \mathrm{O_2} \longrightarrow 2\mathrm{H_2O} \quad(\text{mol 比 } 2 : 1 : 2)`
        }
      ],
      examples: [
        {
          label: "基本（mol を経由して g → L へ換算）",
          question: "二酸化炭素 CO₂（分子量 44）11 g は何 mol か。また標準状態で何 L か。",
          math: tex`n = \frac{11}{44} = 0.25\text{ mol},\qquad V = 0.25 \times 22.4 = 5.6\text{ L}`,
          answer: "0.25 mol、標準状態で 5.6 L"
        }
      ],
      pitfalls: [
        {
          title: "22.4 L/mol を液体や固体（水や鉄など）に使ってしまうミス",
          text: "22.4 L/mol が使えるのは「標準状態の気体」だけ。液体や固体は密度やモル質量を使う。"
        },
        {
          title: "掛けるのか割るのか迷ったら「単位の約分」を見る",
          text: "g ÷ (g/mol) = mol、mol × (L/mol) = L のように、単位が約分されて求める単位になる方向を選ぶ。"
        }
      ],
      matchRegex: /\\text\{mol\}|N_A|22\.4/,
      keywords: "モル mol 物質量 アボガドロ定数 モル質量 22.4 換算 化学計算 概念 入門"
    },

    // ==================== 化学：pH・酸化数・化学平衡の記号 ====================
    {
      id: "concept-chemistry-ph-redox",
      subject: "chemistry",
      level: "high",
      course: "chemistry-basic",
      units: ["酸と塩基・中和", "酸化還元・電池（基礎）", "反応速度・化学平衡", "電離平衡・溶解度積"],
      primaryUnit: "酸と塩基・中和",
      title: "pH・モル濃度 [ ]・酸化数・平衡定数 K の読み方",
      shortTitle: "pH・[ ]・酸化数・平衡定数の読み方",
      badge: "まずはここから",
      symbol: tex`[\mathrm{H^+}] = 10^{-\mathrm{pH}}\text{ [mol/L]},\qquad K = \frac{[\mathrm{C}]^c[\mathrm{D}]^d}{[\mathrm{A}]^a[\mathrm{B}]^b}`,
      summary: "化学の角括弧 [X] は「モル濃度 mol/L」、pH は水素イオン濃度 10⁻ⁿ の「肩の数字 n」を取り出したもの。記号の意味を知ると中和・平衡が一気に読める。",
      quickRule: "[H⁺] = 1.0 × 10⁻³ mol/L なら pH = 3！ 数字が小さいほど酸性が強く、pH が 1 減ると [H⁺] は 10 倍になる。",
      anatomy: [
        { part: tex`[\mathrm{H^+}]`, label: "角括弧（モル濃度）", desc: "溶液 1 L あたりに溶けている物質量 [mol/L]。" },
        { part: tex`\mathrm{pH}`, label: "ピーエイチ", desc: "−log₁₀[H⁺]。7 が中性、7 より小さいと酸性、大きいと塩基性。" },
        { part: tex`K`, label: "平衡定数", desc: "「右辺（生成物）の濃度積 ÷ 左辺（反応物）の濃度積」。係数は累乗の肩に乗る。" }
      ],
      steps: [
        {
          text: "pH を求めるときは、まず [H⁺] を 10 の累乗（または a × 10⁻ⁿ）で表し、指数にマイナスを付けて取り出す。",
          math: tex`[\mathrm{H^+}] = 0.01 = 10^{-2}\text{ mol/L} \implies \mathrm{pH} = 2`
        },
        {
          text: "中和では「酸が出す H⁺ の mol ＝ 塩基が出す OH⁻ の mol」がつり合う（acV = b c' V'）。",
          math: tex`a c V = b c' V'`
        },
        {
          text: "酸化数は単体 0、H は原則 +1、O は原則 −2、全体の合計＝イオンの価数（分子なら 0）から逆算する。"
        }
      ],
      examples: [
        {
          label: "基本（強酸・強塩基の pH）",
          question: "0.0010 mol/L の塩酸 HCl（電離度 1）の pH を求めよ。",
          math: tex`[\mathrm{H^+}] = 0.0010 = 1.0 \times 10^{-3}\text{ mol/L} \implies \mathrm{pH} = 3`,
          answer: "pH = 3"
        }
      ],
      pitfalls: [
        {
          title: "塩基（NaOH など）の濃度をそのまま pH にしてしまうミス",
          text: "NaOH から直接わかるのは [OH⁻]。水のイオン積 [H⁺][OH⁻] = 1.0×10⁻¹⁴ を使って pH = 14 − pOH に直す。"
        }
      ],
      keywords: "pH モル濃度 中和 酸化数 平衡定数 記号 読み方 概念 入門"
    },

    // ==================== 生物：ATP・酵素・セントラルドグマ ====================
    {
      id: "concept-biology-dna-energy",
      subject: "biology",
      level: "high",
      course: "biology-basic",
      units: ["酵素・呼吸・光合成", "複製・転写翻訳・バイオ技術", "細胞とエネルギー・ATP", "DNAと遺伝子発現"],
      primaryUnit: "細胞とエネルギー・ATP",
      title: "ATP・酵素・DNA→RNA→タンパク質の全体像",
      shortTitle: "ATP・酵素・遺伝情報流れのきほん",
      badge: "まずはここから",
      symbol: tex`\mathrm{ATP} \rightleftarrows \mathrm{ADP} + \mathrm{P_i} + \text{エネルギー},\qquad \mathrm{DNA} \xrightarrow{\text{転写}} \mathrm{mRNA} \xrightarrow{\text{翻訳}} \text{タンパク質}`,
      summary: "生物の代謝は「ATP というエネルギー通貨の受け渡し」、遺伝は「DNA の設計図を mRNA に写してタンパク質を作る流れ（セントラルドグマ）」で整理できる。",
      quickRule: "呼吸・光合成は「ATP を作る仕組み」、酵素は「反応のハードル（活性化エネルギー）を下げる触媒」、塩基 3 文字（コドン）＝ アミノ酸 1 個。",
      anatomy: [
        { part: tex`\mathrm{ATP}`, label: "エネルギーの通貨", desc: "高エネルギーリン酸結合が切れて ADP + Pᵢ になるときにエネルギーを放出。" },
        { part: tex`\text{A-T / G-C}`, label: "相補的塩基対", desc: "DNA は A と T、G と C が対になる（RNA では T の代わりに U）。" },
        { part: tex`3\text{塩基} = 1\text{アミノ酸}`, label: "コドン", desc: "mRNA 上の塩基 3 個の組がアミノ酸 1 個を指定する。" }
      ],
      steps: [
        {
          text: "異化（呼吸など：分解してエネルギー放出）で ATP を合成し、同化（光合成・筋収縮など）で ATP を分解して使う。"
        },
        {
          text: "DNA の 2 本鎖のうち 1 本を鋳型に mRNA を作るのが「転写」、リボソームで 3 塩基ごとにアミノ酸をつなぐのが「翻訳」。",
          math: tex`\text{DNA 塩基数 } 3N \text{（片鎖）} \to \text{mRNA } 3N \to \text{アミノ酸 } N \text{ 個}`
        }
      ],
      examples: [
        {
          label: "基本（塩基数とアミノ酸数）",
          question: "アミノ酸 100 個からなるタンパク質を翻訳するのに必要な mRNA の塩基数は最低何個か（終止コドンを除く）。",
          math: tex`100 \times 3 = 300\text{ 塩基}`,
          answer: "300 個（終止コドン 1 組を含めると 303 個）"
        }
      ],
      pitfalls: [
        {
          title: "DNA の「1 本鎖」と「2 本鎖合計」の塩基数を混同しない",
          text: "翻訳に使うのは 1 本鎖分。問題文が「2 本鎖 DNA の総塩基対数」か「総塩基数」かを必ず読む。"
        }
      ],
      keywords: "ATP 酵素 DNA RNA 転写 翻訳 コドン セントラルドグマ 生物 概念 入門"
    },

    // ==================== 地学：地震波と天文距離の基本 ====================
    {
      id: "concept-earth-scale-waves",
      subject: "earth",
      level: "high",
      course: "earth-basic",
      units: ["地球の内部・プレート・地震と火山", "太陽・恒星・宇宙の構造", "火山・地震・地層（中学）"],
      primaryUnit: "地球の内部・プレート・地震と火山",
      title: "地震波（P波・S波）のグラフと天文の単位の読み方",
      shortTitle: "地震波グラフと天文単位のきほん",
      badge: "まずはここから",
      symbol: tex`T = \frac{D}{v_S} - \frac{D}{v_P} = D\left(\frac{1}{v_S} - \frac{1}{v_P}\right),\qquad 1\text{ 光年} \approx 9.46\times 10^{12}\text{ km}`,
      summary: "地学の計算は「速い P 波と遅い S 波の時間差（初期微動継続時間）」と「天文単位 AU・光年・等級」の仕組みを押さえるとスッキリ解ける。",
      quickRule: "P 波（縦波・速い）が先に着き、S 波（横波・遅い）が後から着く。時間差は震源距離 D に比例する！",
      anatomy: [
        { part: tex`v_P > v_S`, label: "P波とS波の速さ", desc: "Primary（最初）の P 波のほうが速く、Secondary（次）の S 波は遅い。" },
        { part: tex`T`, label: "初期微動継続時間", desc: "P 波が着いてから S 波が着くまでの時間。震源が遠いほど長い。" },
        { part: tex`1\text{ AU}`, label: "天文単位", desc: "太陽と地球の平均距離（約 1.5 億 km）。太陽系内の距離に使う。" }
      ],
      steps: [
        {
          text: "震源から距離 D の地点に P 波が着く時間は D/v_P、S 波が着く時間は D/v_S。その差が初期微動継続時間 T。",
          math: tex`T = \frac{D}{v_S} - \frac{D}{v_P}`
        },
        {
          text: "星の等級は数字が小さいほど明るく、5 等級差でちょうど 100 倍の明るさ（1 等級差は約 2.51 倍）。"
        }
      ],
      examples: [
        {
          label: "基本（震源距離を求める）",
          question: "P 波の速さ 8 km/s、S 波の速さ 4 km/s で、初期微動継続時間が 10 秒のとき震源距離 D は何 km か。",
          math: tex`10 = D\left(\frac{1}{4} - \frac{1}{8}\right) = \frac{D}{8} \implies D = 80\text{ km}`,
          answer: "80 km"
        }
      ],
      pitfalls: [
        {
          title: "「発生時刻」と「到着時刻」を取り違えない",
          text: "地震計のグラフの直線（P波・S波の到達線）を震源距離 0 km まで左へ延長して交わった時刻が地震発生時刻。"
        }
      ],
      keywords: "地震波 P波 S波 初期微動継続時間 大森公式 震源距離 光年 天文単位 等級 地学 概念 入門"
    },

    // ==================== 中学・数A：図形の証明・相似の進め方 ====================
    {
      id: "concept-math-geometry-proof",
      subject: "math",
      level: "middle",
      course: "middle-2",
      units: ["図形の合同・証明", "相似・円・三平方"],
      primaryUnit: "図形の合同・証明",
      title: "図形の証明（合同・相似）の組み立て方と記号のルール",
      shortTitle: "図形の証明・合同・相似のきほん",
      badge: "まずはここから",
      symbol: tex`\triangle ABC \equiv \triangle DEF\;\text{（合同）},\qquad \triangle ABC \backsim \triangle DEF\;\text{（相似）}`,
      summary: "図形の証明は「①仮定（分かっていること）を図に書き込む → ②使う条件（合同・相似）を決める → ③対応する頂点の順に書く」の 3 ステップ。",
      quickRule: "合同（≡）は形も大きさも完全一致、相似（∽）は拡大・縮小の関係。頂点は必ず対応する順に並べる！",
      anatomy: [
        { part: tex`\equiv`, label: "合同記号", desc: "ぴったり重なる図形同士。辺の長さも角の大きさもすべて等しい。" },
        { part: tex`\parallel,\; \perp`, label: "平行・垂直", desc: "平行なら同位角・錯角が等しく、垂直なら 90° の直角を作る。" },
        { part: tex`a : b = c : d`, label: "相似比", desc: "対応する辺の比がすべて等しい。面積比は 2 乗、体積比は 3 乗になる。" }
      ],
      steps: [
        {
          text: "問題文の仮定（等しい辺・角・平行線）を必ず図に同じ印（｜、∥、○、×）で描き込む。"
        },
        {
          text: "共通な辺・共通な角・対頂角・平行線の錯角など、図から自明に等しい箇所を見つけて 3 条件（相似は 2 角など）を揃える。"
        },
        {
          text: "結論から逆算し「この 2 辺が等しいと言うには、どの 2 つの三角形の合同・相似を示せばよいか？」と考える。"
        }
      ],
      examples: [
        {
          label: "基本（相似比と面積比）",
          question: "相似比が 2 : 3 の 2 つの三角形がある。小さい方の面積が 12 cm² のとき、大きい方の面積はいくらか。",
          math: tex`\text{面積比} = 2^2 : 3^2 = 4 : 9 \implies 4 : 9 = 12 : S \implies S = 27\text{ cm}^2`,
          answer: "27 cm²"
        }
      ],
      pitfalls: [
        {
          title: "三角形の頂点の順番がズレるミス",
          text: "△ABC ≡ △DFE のように、等しい角・辺が同じ位置に来るように必ず対応順を揃えて書く。"
        }
      ],
      keywords: "証明 合同 相似 平行 錯角 相似比 面積比 図形 概念 入門"
    },

    // ==================== 情報Ⅰ：bit・Byte・2進数と16進数 ====================
    {
      id: "concept-info-bits-binary",
      subject: "info",
      level: "high",
      course: "info-1",
      units: ["コミュニケーションと情報デザイン", "コンピュータとプログラミング"],
      primaryUnit: "コミュニケーションと情報デザイン",
      title: "ビット（bit）・バイト（B）・2進数と16進数の計算の仕方",
      shortTitle: "bit・Byte・2進数・16進数のきほん",
      badge: "まずはここから",
      symbol: tex`1\text{ B} = 8\text{ bit},\qquad n\text{ bit で } 2^n\text{ 通り},\qquad 16\text{ 進 1 桁} = 2\text{ 進 4 桁}`,
      summary: "コンピュータは 0 と 1 の 2 状態（1 bit）の組み合わせですべての情報を表す。重み「8, 4, 2, 1」を覚えると 2 進数・10 進数・16 進数の変換が暗算でできる。",
      quickRule: "1 B（大文字）＝ 8 bit（小文字）。2 進数は右から「1, 2, 4, 8, 16, 32…」のスイッチの ON/OFF！",
      anatomy: [
        { part: tex`1\text{ bit}`, label: "最小単位（2 通り）", desc: "0 か 1 の 1 桁。n bit あれば 2ⁿ 通りの情報を区別できる。" },
        { part: tex`1\text{ B} = 8\text{ bit}`, label: "バイト（256 通り）", desc: "8 bit のまとまり。2⁸ = 256 通りを表現できる。" },
        { part: tex`0\text{〜}9,\; \mathrm{A}\text{〜}\mathrm{F}`, label: "16 進数の 1 桁", desc: "A=10, B=11, C=12, D=13, E=14, F=15。ちょうど 2 進 4 bit と 1 対 1 対応。" }
      ],
      steps: [
        {
          text: "2 進数 → 10 進数は、1 が立っている桁の重み（右から 1, 2, 4, 8, 16…）を足し合わせるだけ。",
          math: tex`10110_{(2)} = 16 + 0 + 4 + 2 + 0 = 22_{(10)}`
        },
        {
          text: "M 種類のデータを表すのに必要な最小ビット数 n は、2ⁿ ≧ M を満たす最小の整数 n を探す。",
          math: tex`50\text{ 通り} \implies 2^5 = 32 < 50 \le 64 = 2^6 \implies 6\text{ bit}`
        },
        {
          text: "2 進数と 16 進数は「右から 4 桁ずつ区切る」だけで変換できる（8-4-2-1 で各ブロックを 0〜F に変換）。",
          math: tex`1101\,0110_{(2)} = \underbrace{1101}_{13=\mathrm{D}}\,\underbrace{0110}_{6} = \mathrm{D6}_{(16)}`
        }
      ],
      examples: [
        {
          label: "基本（2進 → 10進・16進変換）",
          question: "2 進数 10101100 を 16 進数と 10 進数で表せ。",
          math: tex`\underbrace{1010}_{10=\mathrm{A}}\,\underbrace{1100}_{12=\mathrm{C}} = \mathrm{AC}_{(16)} = 10\times 16 + 12 = 172_{(10)}`,
          answer: "16 進数で AC、10 進数で 172"
        }
      ],
      pitfalls: [
        {
          title: "b（bit）と B（Byte）の大文字・小文字の見落とし",
          text: "回線速度は bps（bit/秒）、ファイルサイズは MB（Byte）のことが多い。転送時間計算では必ず 8 倍（or ÷8）して単位を揃える。"
        }
      ],
      keywords: "ビット bit バイト Byte 2進数 16進数 情報 計算 変換 概念 入門"
    }
  ];

  const byId = new Map();
  for (const item of list) {
    item.kind = "concept";
    item.unit = item.primaryUnit || (item.units && item.units[0]) || "";
    byId.set(item.id, item);
  }

  function courseToLevel(courseOrLevel) {
    if (!courseOrLevel) return null;
    if (courseOrLevel === "middle" || courseOrLevel === "high") return courseOrLevel;
    if (String(courseOrLevel).startsWith("middle-") || String(courseOrLevel).startsWith("msocial-")) return "middle";
    return "high";
  }

  function findForUnit(subject, unitName, courseOrLevel) {
    if (!unitName) return [];
    const targetLevel = courseToLevel(courseOrLevel);
    const matches = list.filter((c) => c.subject === subject && Array.isArray(c.units) && c.units.includes(unitName));
    if (!targetLevel) return matches;
    const sameLevel = matches.filter((c) => c.level === targetLevel);
    return sameLevel.length > 0 ? sameLevel : matches.filter((c) => !(targetLevel === "middle" && c.level === "high"));
  }

  // 公式・用語に対応する「前提となる概念ガイド」を最大2件返す（単元一致を優先、次に記号一致）
  function findForEntry(entry, resolvedUnit) {
    if (!entry || entry.kind === "concept") return [];
    const results = [];
    const seen = new Set();
    const unit = resolvedUnit || entry.unit || "";
    const entryLevel = entry.level || courseToLevel(entry.course);

    // 1. 同一教科・同一単元の一致（中学と高校で同名単元がある場合は学校段階を優先）
    const unitMatches = findForUnit(entry.subject, unit, entryLevel);
    for (const c of unitMatches) {
      if (!seen.has(c.id)) {
        seen.add(c.id);
        results.push(c);
      }
    }

    // 2. 数式・タイトル中の重要記号（Σ, log, ∫ など）による横断一致
    const hay = `${entry.formula || ""} ${entry.title || ""}`;
    for (const c of list) {
      if (seen.has(c.id)) continue;
      if (!c.matchRegex) continue;
      // 中学項目には高校限定の記号ガイドを無理に出さない（ただし Σ 等が実際に式にある場合は表示）
      if (entryLevel === "middle" && c.level === "high" && c.id !== "concept-math-sigma") continue;
      if (c.subject !== entry.subject && !(c.subject === "math" && ["physics", "chemistry", "info"].includes(entry.subject))) {
        continue;
      }
      if (c.matchRegex.test(hay)) {
        seen.add(c.id);
        results.push(c);
      }
    }

    return results.slice(0, 2);
  }

  globalThis.ConceptGuides = {
    list,
    byId,
    get: (id) => byId.get(id) || null,
    findForUnit,
    findForEntry
  };
}

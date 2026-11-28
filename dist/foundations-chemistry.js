"use strict";
{
  const tex = String.raw;
  (globalThis.FormulaData ??= []).push(
    // ==================== 中1：身のまわりの物質（3件） ====================
    {
      id: "chemistry-density",
      subject: "chemistry",
      level: "middle",
      course: "middle-1",
      unit: "身のまわりの物質（中学）",
      title: "密度の求め方",
      formula: tex`\text{密度} = \frac{\text{質量 [g]}}{\text{体積 [cm}^3\text{]}} \qquad \left(d = \frac{m}{V}\right)`,
      summary: "密度とは、物質 1 cm³（1 辺が 1 cm のサイコロ 1 個ぶん）あたりの質量のことです。大きさや形が変わっても同じ物質なら密度はいつでも一定なので、金属などの種類を見分けるのに役立ちます。",
      conditions: "密度の単位は g/cm³、質量は g、体積は cm³（1 mL ＝ 1 cm³）を使います。水の密度は約 1.0 g/cm³ なので、密度が 1.0 より小さい物質（油・氷・プラスチックの一部など）は水に浮き、1.0 より大きい物質（鉄・銅など）は水に沈みます。",
      steps: [
        {
          text: "電子てんびんや上皿てんびんで、物質の質量（g）を量る。"
        },
        {
          text: "定規で縦×横×高さを計算するか、水を入れたメスシリンダーに沈めて「増えた水の量」から体積（cm³）を求める。"
        },
        {
          text: "質量を体積で割って密度を出し、物質ごとの密度表（アルミ 2.7、鉄 7.9、銅 8.9 など）と見比べて正体を判定する。",
          math: tex`\text{密度} = \frac{\text{質量}}{\text{体積}} \qquad \text{質量} = \text{密度} \times \text{体積} \qquad \text{体積} = \frac{\text{質量}}{\text{密度}}`
        }
      ],
      example: {
        question: "ある金属の質量を量ると 54.0 g、水を入れたメスシリンダーに沈めると水面が 20.0 cm³ 上がりました。この金属の密度を求め、アルミニウム（2.70 g/cm³）か鉄（7.87 g/cm³）かを判定しましょう。",
        math: tex`\text{密度} = \frac{54.0\text{ g}}{20.0\text{ cm}^3} = 2.70\text{ g/cm}^3`,
        answer: "密度は 2.70 g/cm³ なので、アルミニウムとわかります。"
      },
      keywords: "密度 質量 体積 g/cm3 メスシリンダー アルミニウム 鉄 物質の区別 浮き沈み 水1.0"
    },
    {
      id: "chemistry-mass-percent",
      subject: "chemistry",
      level: "middle",
      course: "middle-1",
      unit: "身のまわりの物質（中学）",
      title: "質量パーセント濃度",
      formula: tex`\text{濃度 [\%]} = \frac{\text{溶質の質量}}{\text{水} + \text{溶質}} \times 100`,
      summary: "水溶液全体の重さのうち、溶けている物質（溶質）の重さが何％を占めるかを表すのが「質量パーセント濃度」です。分母は水だけではなく『水＋溶質（水溶液全体）』になるのが一番大切なポイントです！",
      conditions: "溶質＝溶けているもの（食塩や砂糖など）、溶媒＝溶かしている液体（水など）、溶液＝合わせた全体（食塩水など）です。たとえば水 90 g に食塩 10 g を溶かすと、溶液全体が 100 g なので濃度は 10% になります（10 ÷ 90 ではないので要注意！）。",
      steps: [
        {
          text: "まず、水の質量と溶質（食塩など）の質量を足して「水溶液全体の質量」を出す。",
          math: tex`(\text{水溶液の質量}) = (\text{水の質量}) + (\text{溶質の質量})`
        },
        {
          text: "溶質の質量を「水溶液全体の質量」で割り、100 を掛けてパーセント（%）にする。",
          math: tex`\text{濃度 [\%]} = \frac{\text{溶質の質量}}{\text{水} + \text{溶質}} \times 100`
        },
        {
          text: "逆に、濃度（%）と水溶液の質量から溶けている溶質の質量を求めるときは、割合をそのまま掛ける。",
          math: tex`\text{溶質の質量} = (\text{水溶液の質量}) \times \frac{\text{濃度 [\%]}}{100}`
        }
      ],
      example: {
        question: "水 170 g に食塩（塩化ナトリウム）30 g を全部溶かした食塩水の濃度は何 % ですか。また、この食塩水 80 g の中には食塩が何 g 入っていますか。",
        math: tex`\begin{aligned} \text{食塩水全体} &= 170 + 30 = 200\text{ g} \\ \text{濃度} &= \frac{30}{200} \times 100 = 15\% \\ 80\text{ g 中の食塩} &= 80 \times \frac{15}{100} = 12\text{ g} \end{aligned}`,
        answer: "質量パーセント濃度は 15%、80 g 中の食塩は 12 g"
      },
      keywords: "質量パーセント濃度 溶質 溶媒 溶液 水溶液 パーセント 食塩水 濃度計算"
    },
    {
      id: "chemistry-solubility",
      subject: "chemistry",
      level: "middle",
      course: "middle-1",
      unit: "身のまわりの物質（中学）",
      title: "溶解度と再結晶（出てくる結晶の量）",
      formula: tex`\text{出てくる結晶} = (\text{溶かした量}) - (\text{冷やした後に溶ける最大量})`,
      summary: "水 100 g に溶かすことができる最大の量を「溶解度」といいます。温かい水にたくさん溶かしてから冷やすと、冷たい水に溶けきれなくなった分がきれいな結晶になって出てきます（再結晶）。",
      conditions: "溶解度グラフは「水 100 g あたり」の量でかかれています。問題の水が 50 g なら溶ける最大量は半分（× 50/100）、200 g なら 2 倍にしてから引き算します。ミョウバンや硝酸カリウムは温度による変化が大きく、食塩は温度を変えてもほとんど変わりません。",
      steps: [
        {
          text: "まず、使う水の量（g）に合わせて、その温度で溶ける最大量を計算する（水 100 g の溶解度 S に「水の量 ÷ 100」を掛ける）。",
          math: tex`(\text{溶ける最大量}) = (\text{水 100 g の溶解度 } S) \times \frac{\text{水の量 [g]}}{100}`
        },
        {
          text: "冷やす前の温度で、入れた物質が全部溶けているか（最大量以下か）を確かめる。"
        },
        {
          text: "冷やした後の温度で溶け残れる最大量を求め、「もともと溶かしていた量」から引き算すると、出てくる結晶の量が求まる。",
          math: tex`(\text{出てくる結晶}) = (\text{溶かした量}) - (\text{冷やした後に溶ける最大量})`
        }
      ],
      example: {
        question: "硝酸カリウムは水 100 g に、60℃ で最大 110 g、20℃ で最大 32 g 溶けます。60℃ の水 50 g に硝酸カリウム 50 g を溶かし、20℃ まで冷やすと結晶は何 g 出てきますか。",
        math: tex`\begin{aligned} 60^\circ\text{C の水 50 g に溶ける最大量} &= 110 \times \frac{50}{100} = 55\text{ g（50 g は全部溶ける！）} \\ 20^\circ\text{C の水 50 g に溶ける最大量} &= 32 \times \frac{50}{100} = 16\text{ g} \\ \text{出てくる結晶} &= 50 - 16 = 34\text{ g} \end{aligned}`,
        answer: "34 g の結晶が出てきます。"
      },
      keywords: "溶解度 溶解度曲線 飽和水溶液 再結晶 析出量 結晶 硝酸カリウム ミョウバン 食塩 冷却"
    },

    // ==================== 中2：化学変化と質量（3件） ====================
    {
      id: "chemistry-balancing-equation",
      subject: "chemistry",
      level: "middle",
      course: "middle-2",
      unit: "化学変化と質量（中学）",
      title: "化学反応式の作り方（原子の数をそろえる）",
      formula: tex`(\text{左辺の原子の数}) = (\text{右辺の原子の数}) \qquad \text{例：} 2\mathrm{H_2} + \mathrm{O_2} \to 2\mathrm{H_2O}`,
      summary: "化学変化では原子が新しく生まれたり消えたりせず、組み合わせが変わるだけです。そのため、矢印（→）の左と右で、どの種類の原子も数がぴったり同じになるように化学式の「前の数字（係数）」をそろえます。",
      conditions: "化学式の右下の小さい数字（H₂O の 2 など）は物質そのものが別のものに変わってしまうので、絶対に書きかえてはいけません！必ず化学式の「前」に大きな整数をつけて数を合わせます（1 は書かずに省略します）。",
      steps: [
        {
          text: "反応する前の物質（左辺）と、できた物質（右辺）の正しい化学式を矢印（→）で結ぶ。",
          math: tex`\mathrm{H_2} + \mathrm{O_2} \to \mathrm{H_2O}\text{（まだ O の数が左 2 個・右 1 個で合わない）}`
        },
        {
          text: "数が合っていない原子に注目し、化学式の「前」に数字（係数）をつけて左右の数をそろえる。",
          math: tex`\mathrm{H_2} + \mathrm{O_2} \to 2\mathrm{H_2O}\text{（これで O は 2 個ずつ、H は右が 4 個）}`
        },
        {
          text: "残りの原子も数を合わせ、すべての原子の数が左辺と右辺でぴったり同じになっているか最後に確かめる。",
          math: tex`2\mathrm{H_2} + \mathrm{O_2} \to 2\mathrm{H_2O} \qquad (\mathrm{H}: 4 = 4,\ \mathrm{O}: 2 = 2)`
        }
      ],
      example: {
        question: "メタン（CH₄）が酸素（O₂）と燃えて、二酸化炭素（CO₂）と水（H₂O）ができる化学反応式を完成させましょう。",
        math: tex`\begin{aligned} (1)\ \text{まず化学式を書く：} & \mathrm{CH_4} + \mathrm{O_2} \to \mathrm{CO_2} + \mathrm{H_2O} \\ (2)\ \text{H を 4 個にそろえる：} & \mathrm{CH_4} + \mathrm{O_2} \to \mathrm{CO_2} + 2\mathrm{H_2O} \\ (3)\ \text{O を 4 個にそろえる：} & \mathrm{CH_4} + 2\mathrm{O_2} \to \mathrm{CO_2} + 2\mathrm{H_2O} \end{aligned}`,
        answer: "CH₄ + 2O₂ → CO₂ + 2H₂O（C: 1個、H: 4個、O: 4個で左右ぴったり！）"
      },
      keywords: "化学反応式 係数合わせ 原子の数 化学式 反応前 反応後 燃焼 化合 分解"
    },
    {
      id: "chemistry-mass-conservation",
      subject: "chemistry",
      level: "middle",
      course: "middle-2",
      unit: "化学変化と質量（中学）",
      title: "質量保存の法則",
      formula: tex`(\text{反応前の全体の質量}) = (\text{反応後の全体の質量})`,
      summary: "化学変化の前後では原子の種類も数もまったく変わらないため、反応に関係したすべての物質の質量を合計すると、変化の前後でいつもぴったり等しくなります。",
      conditions: "気体が出る実験でふたを開けておくと、逃げた気体の分だけ軽く測れます。逆に金属を燃やすと、空気中の酸素と結びついた分だけ重くなります。これらも「出た気体」や「結びついた酸素」をちゃんと足し合わせれば質量保存の法則が成り立ちます！",
      steps: [
        {
          text: "化学変化に関係するすべての物質（空気中の酸素や、発生する気体もふくむ）を忘れずに考える。"
        },
        {
          text: "密閉した容器の中では気体が逃げないので、反応前と反応後で全体の質量はまったく変わらない。",
          math: tex`(\text{反応前の合計}) = (\text{反応後の合計})`
        },
        {
          text: "ふたを開けて反応させて軽くなったときは、その「減った分」が空気中に逃げた気体の質量になる。",
          math: tex`(\text{逃げた気体の質量}) = (\text{反応前の質量}) - (\text{反応後の質量})`
        }
      ],
      example: {
        question: "炭酸水素ナトリウムと薄い塩酸を入れた容器全体の質量が 125.0 g でした。ふたを開けたまま混ぜて反応が終わったあと量ると 123.9 g になりました。発生して逃げた二酸化炭素は何 g ですか。",
        math: tex`\text{逃げた二酸化炭素} = 125.0\text{ g} - 123.9\text{ g} = 1.1\text{ g}`,
        answer: "1.1 g"
      },
      keywords: "質量保存の法則 密閉容器 開放容器 気体発生 沈殿 炭酸水素ナトリウム 酸化 減った質量"
    },
    {
      id: "chemistry-definite-proportions",
      subject: "chemistry",
      level: "middle",
      course: "middle-2",
      unit: "化学変化と質量（中学）",
      title: "定比例の法則（結びつく質量の比）",
      formula: tex`\text{銅} : \text{酸素} : \text{酸化銅} = 4 : 1 : 5 \qquad \text{マグネシウム} : \text{酸素} : \text{酸化マグネシウム} = 3 : 2 : 5`,
      summary: "決まった 2 つの物質がちょうど過不足なく結びつくとき、その質量の比はいつでも決まった簡単な整数比になります（定比例の法則）。片方を入れすぎたときは、余った分が反応せずに残ります。",
      conditions: "「銅 : 酸素 : 酸化銅 ＝ 4 : 1 : 5」と「マグネシウム : 酸素 : 酸化マグネシウム ＝ 3 : 2 : 5」の 2 つは中学理科の超重要比です。加熱が足りずに反応していない金属が残っているときは、「増えた質量 ＝ 結びついた酸素の質量」から反応した金属の量を逆算します。",
      steps: [
        {
          text: "結びつく質量の比（銅なら 4 : 1 : 5、マグネシウムなら 3 : 2 : 5）を確認する。もとの金属と酸素の比を足すと、できた酸化物の比になる。",
          math: tex`4 + 1 = 5\text{（酸化銅）} \qquad 3 + 2 = 5\text{（酸化マグネシウム）}`
        },
        {
          text: "わかっている質量と求めたい質量を使って比例式を立てる（内側の積 ＝ 外側の積で解く）。"
        },
        {
          text: "もし反応途中で止まっていたら、増えた質量を「結びついた酸素」とみて、酸素の 4 倍が反応した銅（マグネシウムなら 3/2 倍）と計算する。"
        }
      ],
      example: {
        question: "銅の粉 2.0 g を空気中で十分に加熱して、すべて酸化銅にしました。結びついた酸素の質量と、できた酸化銅の質量を求めましょう（銅 : 酸素 ＝ 4 : 1 とします）。",
        math: tex`\begin{aligned} 2.0 : (\text{酸素}) &= 4 : 1 \to \text{酸素} = 2.0 \div 4 = 0.50\text{ g} \\ \text{酸化銅} &= 2.0 + 0.50 = 2.5\text{ g} \end{aligned}`,
        answer: "結びついた酸素は 0.50 g、できた酸化銅は 2.5 g"
      },
      keywords: "定比例の法則 質量比 銅 酸化銅 マグネシウム 酸化マグネシウム 4:1:5 3:2:5 未反応 比例式"
    },

    // ==================== 中3：原子・分子・イオン（2件） ====================
    {
      id: "chemistry-ionic-compound",
      subject: "chemistry",
      level: "middle",
      course: "middle-3",
      unit: "原子・分子・イオン（中学）",
      title: "電離式とイオンの電気のつり合い",
      formula: tex`(\text{＋の電気の合計}) = (\text{−の電気の合計}) \qquad \text{例：}\mathrm{CuCl_2} \to \mathrm{Cu^{2+}} + 2\mathrm{Cl^-}`,
      summary: "食塩や塩化銅のように水に溶けて電気を通す物質（電解質）は、水の中でプラスの陽イオンとマイナスの陰イオンに分かれます（電離）。このとき全体で電気的に打ち消し合うよう、＋の合計と−の合計は必ず等しくなります。",
      conditions: "イオンの右上の数字が電気の大きさです（例：Cu²⁺ は ＋2、Cl⁻ は −1）。水の中で分かれる様子を表した式を「電離式」といいます。砂糖やエタノールのように水に溶けても電離しない物質（電気を通さない物質）は「非電解質」といいます。",
      steps: [
        {
          text: "陽イオン（＋）と陰イオン（−）がそれぞれいくつの電気をもっているかを確認する（例：Cu²⁺ は ＋2、Cl⁻ は −1）。"
        },
        {
          text: "＋の電気の合計と −の電気の合計がぴったり同じになるように個数の比を決める。Cu²⁺ が 1 個に対して Cl⁻ が 2 個あれば、(+2) と (−1)×2 でつり合う。",
          math: tex`(+2) \times 1 + (-1) \times 2 = 0 \quad \to \quad \mathrm{CuCl_2}`
        },
        {
          text: "化学式を左に、水の中で分かれたイオンを右に書いて電離式を完成させる（イオンの個数は前に大きな数字で書く）。",
          math: tex`\mathrm{CuCl_2} \to \mathrm{Cu^{2+}} + 2\mathrm{Cl^-}`
        }
      ],
      example: {
        question: "水酸化バリウム（Ba(OH)₂）が水に溶けて電離する様子を電離式で書き、陽イオンと陰イオンの電気の合計がつり合っていることを確かめましょう。",
        math: tex`\begin{aligned} &\mathrm{Ba(OH)_2} \to \mathrm{Ba^{2+}} + 2\mathrm{OH^-} \\ &\text{電気の合計：} (+2) \times 1 + (-1) \times 2 = 0 \end{aligned}`,
        answer: "Ba(OH)₂ → Ba²⁺ + 2OH⁻（Ba²⁺ 1 個の＋2 と、OH⁻ 2 個の−2 でちょうどつり合う）"
      },
      keywords: "電離 電離式 電解質 非電解質 陽イオン 陰イオン 電気のつり合い 塩化銅 水酸化バリウム"
    },
    {
      id: "chemistry-ionic-neutralization",
      subject: "chemistry",
      level: "middle",
      course: "middle-3",
      unit: "原子・分子・イオン（中学）",
      title: "中和のイオン反応式と塩（えん）のでき方",
      formula: tex`\mathrm{H^+} + \mathrm{OH^-} \to \mathrm{H_2O} \qquad \text{酸} + \text{アルカリ} \to \text{塩（えん）} + \text{水}`,
      summary: "酸性の水溶液とアルカリ性の水溶液を混ぜると、酸のもとである水素イオン（H⁺）とアルカリのもとである水酸化物イオン（OH⁻）が 1 : 1 で結びついて水になり、たがいの性質を打ち消し合います（中和）。残ったイオンどうしから「塩（えん）」ができます。",
      conditions: "「塩（えん）」は食塩（NaCl）だけでなく、中和で水といっしょにできる物質すべての呼び名です。たとえば硫酸と水酸化バリウムを混ぜると、水に溶けない白い沈殿の硫酸バリウム（BaSO₄）ができます。",
      steps: [
        {
          text: "酸とアルカリが水の中でどんなイオンに分かれるか（電離式）をそれぞれ書く。",
          math: tex`\mathrm{HCl} \to \mathrm{H^+} + \mathrm{Cl^-} \qquad \mathrm{NaOH} \to \mathrm{Na^+} + \mathrm{OH^-}`
        },
        {
          text: "酸の H⁺ とアルカリの OH⁻ が 1 個ずつ結びついて水（H₂O）ができる。これがどんな酸・アルカリでも共通する中和の正体！",
          math: tex`\mathrm{H^+} + \mathrm{OH^-} \to \mathrm{H_2O}`
        },
        {
          text: "残った酸の陰イオン（Cl⁻）とアルカリの陽イオン（Na⁺）を組み合わせると塩（NaCl）になり、全体の化学反応式が完成する。",
          math: tex`\mathrm{HCl} + \mathrm{NaOH} \to \mathrm{NaCl} + \mathrm{H_2O}`
        }
      ],
      example: {
        question: "薄い硫酸（H₂SO₄）と水酸化バリウム水溶液（Ba(OH)₂）をちょうど中和させたときの化学反応式を書き、ちょうど中和した瞬間に水溶液に電流が流れにくくなる理由を答えましょう。",
        math: tex`\begin{aligned} &\mathrm{H_2SO_4} + \mathrm{Ba(OH)_2} \to \mathrm{BaSO_4} + 2\mathrm{H_2O} \\ &\text{（}2\mathrm{H^+} + 2\mathrm{OH^-} \to 2\mathrm{H_2O}\text{、}\mathrm{Ba^{2+}} + \mathrm{SO_4^{2-}} \to \mathrm{BaSO_4}\text{ の白い沈殿）} \end{aligned}`,
        answer: "H₂SO₄ + Ba(OH)₂ → BaSO₄ + 2H₂O。水と白い沈殿（硫酸バリウム）ができて、電気を運ぶイオンが水溶液中にほとんど残らなくなるため電流が流れにくくなります。"
      },
      keywords: "中和 イオン反応式 水素イオン 水酸化物イオン 塩 酸 アルカリ 塩酸 水酸化ナトリウム 硫酸 水酸化バリウム 白い沈殿"
    }
  );
}

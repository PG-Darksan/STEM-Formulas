"use strict";
{
  // 中学数学向けの「やさしい表記」読み替え定義
  // Σ など高校寄り表記を避け、言葉と具体例で読みやすくする
  const overrides = {
    "math-mean": {
      title: "平均値（データの合計 ÷ 個数）",
      plainFormula: "平均値 ＝（1番目の値 ＋ 2番目の値 ＋ … ＋ 最後の値）÷ データの個数",
      summary: "すべての値を足し合わせ、データの個数で割った値。資料全体のならした大きさを表す。",
      conditions: "データの個数 n は 1 以上の整数。極端に大きい値や小さい値があると引っ張られやすい。",
      steps: [
        { text: "すべてのデータ（1番目の値、2番目の値、…）を合計する。", plainMath: "合計 ＝ x₁ ＋ x₂ ＋ … ＋ xₙ" },
        { text: "求めた合計をデータの個数で割る。", plainMath: "平均値 ＝ 合計 ÷ 個数" }
      ],
      example: {
        question: "5回の小テストの点数が 70, 75, 80, 85, 90 点のとき、平均点を求めよう。",
        plainMath: "(70 ＋ 75 ＋ 80 ＋ 85 ＋ 90) ÷ 5 ＝ 400 ÷ 5 ＝ 80",
        answer: "80点。"
      }
    },
    "math-jh-average-baseline": {
      title: "仮の平均（基準との差）で求める平均",
      plainFormula: "平均 ＝ 基準の値 ＋（基準との差の合計 ÷ 個数）",
      summary: "基準の値を決め、それぞれの値との差の平均を基準に足すと、大きな数の平均も暗算しやすい。",
      steps: [
        { text: "データの真ん中あたりを「基準の値（仮の平均）」に決める。" },
        { text: "各データから基準を引いた「差（＋・−）」を全部足し、個数で割る。", plainMath: "差の平均 ＝（1番目の差 ＋ 2番目の差 ＋ …）÷ 個数" },
        { text: "基準の値に「差の平均」を足す。", plainMath: "本当の平均 ＝ 基準の値 ＋ 差の平均" }
      ]
    },
    "math-jh-cone-net": {
      title: "円錐の側面積と展開図（おうぎ形）",
      plainFormula: "側面積 ＝ 母線の長さ × 底面の半径 × 円周率(π)　／　中心角 ＝ 360° × (底面の半径 ÷ 母線)",
      summary: "円錐の側面を開くとおうぎ形になり、その弧の長さは底面の円周とぴったり一致する。",
      steps: [
        { text: "展開したおうぎ形の半径は「母線の長さ」、弧の長さは「底面の円周（2 × 半径 × π）」と等しい。" },
        { text: "おうぎ形の中心角は、底面の円周が母線を半径とする円周の何割かで決まる。", plainMath: "中心角 ＝ 360° × (底面の半径 ÷ 母線の長さ)" },
        { text: "側面積は「母線 × 母線 × π × (底面の半径 ÷ 母線)」で約分でき、「母線 × 底面の半径 × π」になる。", plainMath: "側面積 ＝ 母線 × 底面の半径 × π" }
      ],
      diagramLabels: {
        "l": "母線 l",
        "r": "半径 r",
        "2πr": "弧の長さ = 底面の円周"
      }
    },
    "math-cone-pyramid-volume": {
      title: "角錐・円錐の体積（柱の 1/3）",
      plainFormula: "錐の体積 ＝ 底面積 × 高さ ÷ 3",
      summary: "底面と高さが同じ角柱・円柱のちょうど 1/3 の体積になる。",
      steps: [
        { text: "まず底面の形（三角形・四角形・円など）に合わせて底面積を求める。" },
        { text: "底面積に高さを掛けてから 3 で割る（1/3 を掛ける）。", plainMath: "体積 ＝ 底面積 × 高さ × 1/3" }
      ]
    },
    "math-prism-volume": {
      title: "角柱・円柱の体積と表面積",
      plainFormula: "柱の体積 ＝ 底面積 × 高さ　／　表面積 ＝ 底面積 × 2 ＋ 側面積",
      summary: "底面と同じ形を高さぶん積み上げた立体。側面は長方形になる。"
    },
    "math-sphere-volume-area": {
      title: "球の体積と表面積",
      plainFormula: "体積 ＝ (4/3) × π × 半径³　／　表面積 ＝ 4 × π × 半径²",
      summary: "語呂合わせ「身の上に心配ある参上（体積）」「心配ある事情（表面積）」でも確認できる。"
    },
    "math-sector": {
      title: "おうぎ形の弧の長さと面積",
      plainFormula: "弧 ＝ 2 × π × 半径 × (中心角 ÷ 360°)　／　面積 ＝ π × 半径² × (中心角 ÷ 360°)",
      summary: "円全体に対する「中心角 ÷ 360°」の割合を掛けると弧の長さと面積が求まる。"
    },
    "math-polygon-angles": {
      title: "多角形の内角の和と外角の和",
      plainFormula: "n角形の内角の和 ＝ 180° × (n − 2)　／　外角の和 ＝ いつも 360°",
      summary: "1つの頂点から対角線を引くと (n − 2) 個の三角形に分かれるため、180° を (n − 2) 倍する。"
    },
    "math-pythagoras": {
      title: "三平方の定理（直角三角形の3辺）",
      plainFormula: "直角をはさむ辺² ＋ もう一方の辺² ＝ 斜辺²",
      summary: "直角三角形では、一番長い斜辺の2乗が、残り2辺の2乗の和に等しい。"
    },
    "math-quadratic-formula": {
      title: "二次方程式の解の公式",
      plainFormula: "ax² ＋ bx ＋ c ＝ 0 の解は、x ＝ (−b ± √(b² − 4ac)) ÷ (2a)",
      summary: "因数分解できない二次方程式でも、係数 a, b, c を当てはめるだけで必ず解ける。"
    },
    "math-line": {
      title: "一次関数の式（傾きと切片）",
      plainFormula: "y ＝ 傾き × x ＋ 切片　（傾き ＝ yの増加量 ÷ xの増加量）",
      summary: "x が 1 増えるごとに y が「傾き」だけ増え、y 軸とは「切片」で交わる直線。"
    },
    "math-probability": {
      title: "確率の求め方",
      plainFormula: "確率 ＝ 起こってほしい場合の数 ÷ 起こりうるすべての場合の数",
      summary: "どの結果も「同様に確からしい」ときに、樹形図や表ですべて数え上げて割合を求める。"
    }
  };

  function isMiddleMath(entry) {
    return Boolean(entry && entry.subject === "math" && entry.level === "middle");
  }

  function applyLabelsToDiagram(diagram, labels) {
    if (!diagram || !labels || !Array.isArray(diagram.shapes)) return diagram;
    return {
      caption: diagram.caption,
      shapes: diagram.shapes.map((s) => {
        if (s[0] === "text" && Object.prototype.hasOwnProperty.call(labels, s[3])) {
          const copy = s.slice();
          copy[3] = labels[s[3]];
          return copy;
        }
        return s;
      })
    };
  }

  function present(entry, enabled) {
    if (!enabled || !isMiddleMath(entry)) {
      return {
        isPlain: false,
        title: entry.title,
        formula: entry.formula,
        plainFormula: null,
        summary: entry.summary,
        conditions: entry.conditions,
        steps: entry.steps,
        example: entry.example,
        diagramLabels: null
      };
    }

    const ov = overrides[entry.id];
    if (!ov) {
      return {
        isPlain: true,
        title: entry.title,
        formula: entry.formula,
        plainFormula: null,
        summary: entry.summary,
        conditions: entry.conditions,
        steps: entry.steps,
        example: entry.example,
        diagramLabels: null
      };
    }

    return {
      isPlain: true,
      title: ov.title || entry.title,
      formula: entry.formula,
      plainFormula: ov.plainFormula || null,
      summary: ov.summary || entry.summary,
      conditions: ov.conditions || entry.conditions,
      steps: ov.steps || entry.steps,
      example: ov.example || entry.example,
      diagramLabels: ov.diagramLabels || null
    };
  }

  globalThis.PlainMath = {
    overrides,
    isMiddleMath,
    present,
    applyLabelsToDiagram
  };
}

"use strict";
{
  // 公式カード表面にプレビュー図を表示する対応表
  // shapes を省くと FormulaDiagrams[id] の図を利用し、labels でテキストだけ差し替え可能
  const previews = {
    "math-area-one-sixth": {
      caption: "放物線 y=ax²+… と直線が 2 点 α, β で交わるとき、囲まれた面積は |a|/6·(β−α)³。"
    },
    "math-area-one-twelfth-two-tangents": {
      caption: "放物線と 2 本の接線で囲まれた面積は |a|/12·(β−α)³。"
    },
    "math-cubic-area-one-twelfth": {
      caption: "3次曲線とその接線で囲まれた面積は |a|/12·(β−α)⁴。"
    },
    "math-split-signed-area": {
      caption: "グラフの上下が入れ替わる交点で区間を分けて積分する。"
    },
    "math-integral-bounds-area": {
      caption: "上側の関数から下側の関数を引いて区間 [a, b] で定積分する。"
    },
    "math-sector": {
      caption: "半径 r、中心角 a° のおうぎ形の弧の長さと面積。"
    },
    "math-triangle-area": {
      caption: "2辺 b, c とその間の角 A から三角形の面積を求める。"
    },
    "math-heron": {
      caption: "3辺の長さ a, b, c から半周長 s を使って面積を求める。"
    },
    "math-quadrilateral-diagonals": {
      caption: "対角線の長さ p, q となす角 θ から四角形の面積を求める。"
    }
  };

  function getPreviewDiagram(id) {
    const entry = previews[id];
    if (!entry) return null;
    const base = (globalThis.FormulaDiagrams && globalThis.FormulaDiagrams[id]) || null;
    const rawShapes = entry.shapes || (base && base.shapes);
    if (!rawShapes) return null;
    let shapes = rawShapes;
    if (entry.labels && Array.isArray(rawShapes)) {
      shapes = rawShapes.map((s) => {
        if (s[0] === "text" && Object.prototype.hasOwnProperty.call(entry.labels, s[3])) {
          const copy = s.slice();
          copy[3] = entry.labels[s[3]];
          return copy;
        }
        return s;
      });
    }
    return {
      caption: entry.caption || (base && base.caption) || "",
      shapes
    };
  }

  globalThis.AreaPreviews = {
    previews,
    get: getPreviewDiagram
  };
}

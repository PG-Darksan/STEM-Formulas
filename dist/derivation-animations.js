"use strict";
{
  // 主要な公式・概念ガイド向けの専用 60fps Canvas アニメーション集
  // 座標系は論理 720 x 340（動画プレイヤーが DPR スケーリングして呼び出す）
  const P = {
    bg: "#0e1526",
    panel: "rgba(30, 41, 59, 0.72)",
    panelBorder: "rgba(148, 163, 184, 0.22)",
    grid: "rgba(148, 163, 184, 0.08)",
    axis: "#64748b",
    text: "#f8fafc",
    muted: "#94a3b8",
    dim: "#475569",
    green: "#bef264",
    greenFill: "rgba(190, 242, 100, 0.22)",
    blue: "#60a5fa",
    blueFill: "rgba(96, 165, 250, 0.22)",
    cyan: "#22d3ee",
    cyanFill: "rgba(34, 211, 238, 0.20)",
    purple: "#c084fc",
    purpleFill: "rgba(192, 132, 252, 0.22)",
    amber: "#fbbf24",
    amberFill: "rgba(251, 191, 36, 0.22)",
    rose: "#fb7185",
    roseFill: "rgba(251, 113, 133, 0.22)",
    teal: "#2dd4bf",
    tealFill: "rgba(45, 212, 191, 0.20)"
  };

  const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeOut = (t) => 1 - Math.pow(1 - clamp01(t), 3);
  const easeInOut = (t) => {
    const x = clamp01(t);
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  };
  const sub = (t, a, b) => clamp01((t - a) / Math.max(0.0001, b - a));

  function roundRect(ctx, x, y, w, h, r) {
    const rr = Math.min(r || 8, Math.abs(w) / 2, Math.abs(h) / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  function drawGrid(ctx, W, H, step = 40) {
    ctx.save();
    ctx.strokeStyle = P.grid;
    ctx.lineWidth = 1;
    for (let x = step; x < W; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = step; y < H; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawArrow(ctx, x1, y1, x2, y2, color, width = 2.4, prog = 1) {
    const t = clamp01(prog);
    if (t <= 0) return;
    const ex = lerp(x1, x2, t);
    const ey = lerp(y1, y2, t);
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(ex, ey);
    ctx.stroke();
    if (t > 0.15) {
      const ang = Math.atan2(y2 - y1, x2 - x1);
      const head = 10 * Math.min(1, t * 2);
      ctx.beginPath();
      ctx.moveTo(ex, ey);
      ctx.lineTo(ex - head * Math.cos(ang - Math.PI / 6), ey - head * Math.sin(ang - Math.PI / 6));
      ctx.lineTo(ex - head * Math.cos(ang + Math.PI / 6), ey - head * Math.sin(ang + Math.PI / 6));
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function drawAxes(ctx, ox, oy, xMin, xMax, yMin, yMax, lx = "x", ly = "y") {
    drawArrow(ctx, ox + xMin, oy, ox + xMax, oy, P.axis, 1.6, 1);
    drawArrow(ctx, ox, oy + yMax, ox, oy + yMin, P.axis, 1.6, 1);
    drawText(ctx, lx, ox + xMax + 14, oy + 2, P.muted, 14, "left");
    drawText(ctx, ly, ox, oy + yMin - 14, P.muted, 14, "center");
    drawText(ctx, "O", ox - 12, oy + 14, P.muted, 12, "center");
  }

  function drawText(ctx, text, x, y, color = P.text, size = 16, align = "center", weight = 700, alpha = 1) {
    if (alpha <= 0.01) return;
    ctx.save();
    ctx.globalAlpha = clamp01(alpha);
    ctx.fillStyle = color;
    ctx.font = `${weight} ${size}px "Inter", "Hiragino Kaku Gothic ProN", "Yu Gothic UI", sans-serif`;
    ctx.textAlign = align;
    ctx.textBaseline = "middle";
    ctx.fillText(String(text), x, y);
    ctx.restore();
  }

  function drawPill(ctx, text, x, y, stroke, fill, textColor = P.text, alpha = 1, fontSize = 13) {
    if (alpha <= 0.01) return;
    ctx.save();
    ctx.globalAlpha = clamp01(alpha);
    ctx.font = `700 ${fontSize}px "Inter", "Hiragino Kaku Gothic ProN", "Yu Gothic UI", sans-serif`;
    const w = ctx.measureText(text).width + 20;
    const h = fontSize + 14;
    roundRect(ctx, x - w / 2, y - h / 2, w, h, h / 2);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = textColor;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, x, y + 0.5);
    ctx.restore();
  }

  function drawGlowDot(ctx, x, y, r, color) {
    ctx.save();
    ctx.shadowColor = color;
    ctx.shadowBlur = 14;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawRightAngle(ctx, x, y, dx1, dy1, dx2, dy2, size, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(x + dx1 * size, y + dy1 * size);
    ctx.lineTo(x + (dx1 + dx2) * size, y + (dy1 + dy2) * size);
    ctx.lineTo(x + dx2 * size, y + dy2 * size);
    ctx.stroke();
    ctx.restore();
  }

  // =========================================================================
  // 1. Σ（シグマ）の読み方と計算の仕方（概念ガイド専用・全5ステップ完全連動）
  // =========================================================================
  function animConceptSigma(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { stepIdx, p } = st;

    // 導入 (stepIdx === -1): Σ 記号の構造をパーツごとに丁寧に紹介
    if (stepIdx < 0) {
      const e = easeOut(p);
      const sx = 210, sy = 176;
      drawText(ctx, "Σ（シグマ）は「番号を 1 ずつ増やしながら足し合わせる」記号", 360, 32, P.green, 16, "center", 800);
      drawText(ctx, "Σ", sx, sy, P.green, 118, "center", 800, 1);
      drawText(ctx, "n", sx, sy - 78, P.amber, 26, "center", 800, 0.4 + 0.6 * sub(p, 0.1, 0.45));
      drawText(ctx, "k = 1", sx, sy + 78, P.cyan, 24, "center", 800, 0.4 + 0.6 * sub(p, 0.0, 0.35));
      drawText(ctx, "aₖ", sx + 74, sy + 4, P.purple, 44, "center", 800, 0.4 + 0.6 * sub(p, 0.2, 0.55));

      drawPill(ctx, "上：ゴール（終わりの数）", 498, 98, P.amber, P.amberFill, P.amber, sub(p, 0.12, 0.48), 14);
      drawPill(ctx, "右：k を代入して足す式", 498, 178, P.purple, P.purpleFill, P.purple, sub(p, 0.25, 0.62), 14);
      drawPill(ctx, "下：スタート（変数と最初の数）", 498, 256, P.cyan, P.cyanFill, P.cyan, sub(p, 0.02, 0.38), 14);

      drawArrow(ctx, 254, sy - 78, 376, 98, P.amber, 2, sub(p, 0.15, 0.5));
      drawArrow(ctx, 314, sy + 4, 376, 178, P.purple, 2, sub(p, 0.28, 0.65));
      drawArrow(ctx, 264, sy + 78, 360, 256, P.cyan, 2, sub(p, 0.05, 0.4));
      drawText(ctx, "順番に代入して ＋ でつなぐだけ！", 360, 312, P.text, 14, "center", 700, e);
      return;
    }

    // Step 1 (stepIdx === 0): Σ(k=1..4) k = 1 + 2 + 3 + 4 = 10
    if (stepIdx === 0) {
      const e = easeOut(p);
      drawText(ctx, "Step 1：k = 1 から 4 まで順に入れて書き下す", 360, 30, P.green, 16, "center", 800);
      const sx = 152, sy = 176;
      drawText(ctx, "Σ", sx, sy, P.green, 104, "center", 800, 1);
      drawText(ctx, "4", sx, sy - 70, P.amber, 24, "center", 800);
      drawText(ctx, "k = 1", sx, sy + 70, P.cyan, 20, "center", 800);
      drawText(ctx, "k", sx + 62, sy + 4, P.purple, 42, "center", 800);

      drawArrow(ctx, 248, 176, 308, 176, P.muted, 2.4, 1);

      const baseX = 342, baseY = 256, bw = 54, gap = 22;
      const vals = [1, 2, 3, 4];
      const shownTerms = [];
      let sumShown = 0;
      for (let i = 0; i < vals.length; i++) {
        const bp = easeOut(sub(p, i * 0.18, 0.26 + i * 0.18));
        if (bp <= 0) continue;
        const bh = vals[i] * 34 * bp;
        const bx = baseX + i * (bw + gap);
        roundRect(ctx, bx, baseY - bh, bw, bh, 6);
        ctx.fillStyle = P.blueFill;
        ctx.fill();
        ctx.strokeStyle = P.blue;
        ctx.lineWidth = 2;
        ctx.stroke();
        drawText(ctx, `k=${i + 1}`, bx + bw / 2, baseY + 20, P.cyan, 13, "center", 700, bp);
        drawText(ctx, `${vals[i]}`, bx + bw / 2, baseY - bh - 14, P.text, 17, "center", 800, bp);
        if (i < vals.length - 1 && bp > 0.5) {
          drawText(ctx, "+", bx + bw + gap / 2, baseY - 22, P.green, 20, "center", 800, bp);
        }
        if (bp > 0.5) {
          shownTerms.push(vals[i]);
          sumShown += vals[i];
        }
      }
      if (shownTerms.length > 0) {
        drawPill(ctx, `${shownTerms.join(" + ")} = ${sumShown}`, 498, 72, P.green, P.greenFill, P.green, Math.max(0.5, e), 16);
      }
      return;
    }

    // Step 2 (stepIdx === 1): Σ(k=1..4) (2k + 1) = 3 + 5 + 7 + 9 = 24
    if (stepIdx === 1) {
      drawText(ctx, "Step 2：式 2k + 1 に k = 1, 2, 3, 4 をそれぞれ代入して足す", 360, 32, P.green, 17, "center", 800);
      const ks = [1, 2, 3, 4];
      const vals = [3, 5, 7, 9];
      const startX = 92, bw = 112, gap = 28, baseY = 264;
      const shownVals = [];
      let total = 0;
      for (let i = 0; i < 4; i++) {
        const tp = easeOut(sub(p, i * 0.18, 0.26 + i * 0.18));
        if (tp <= 0) continue;
        const x = startX + i * (bw + gap);
        const h = vals[i] * 17 * tp;
        const h2k = (2 * ks[i]) * 17 * tp;
        const h1 = 17 * tp;
        roundRect(ctx, x, baseY - h2k, bw, h2k, 5);
        ctx.fillStyle = P.blueFill;
        ctx.fill();
        ctx.strokeStyle = P.blue;
        ctx.lineWidth = 2;
        ctx.stroke();

        roundRect(ctx, x, baseY - h, bw, h1, 5);
        ctx.fillStyle = P.amberFill;
        ctx.fill();
        ctx.strokeStyle = P.amber;
        ctx.lineWidth = 2;
        ctx.stroke();

        drawText(ctx, `k = ${ks[i]}`, x + bw / 2, baseY + 20, P.cyan, 14, "center", 700, tp);
        drawText(ctx, `2(${ks[i]})+1 = ${vals[i]}`, x + bw / 2, baseY - h - 18, P.text, 14, "center", 800, tp);
        if (i < 3) drawText(ctx, "+", x + bw + gap / 2, baseY - 40, P.green, 22, "center", 800, tp);
        if (tp > 0.5) {
          shownVals.push(vals[i]);
          total += vals[i];
        }
      }
      if (shownVals.length > 0) {
        drawPill(ctx, `${shownVals.join(" + ")} = ${total}`, 360, 312, P.green, P.greenFill, P.green, sub(p, 0.18, 0.48), 16);
      }
      return;
    }

    // Step 3 (stepIdx === 2): 定数の和 Σ(k=1..5) 3 = 3 × 5 = 15
    if (stepIdx === 2) {
      drawText(ctx, "Step 3：k を含まない定数は「定数 × 項の個数」になる", 360, 36, P.amber, 17, "center", 800);
      const merge = easeInOut(sub(p, 0.5, 0.9));
      const bw = 78, bh = 96;
      const gap = lerp(22, 0, merge);
      const totalW = 5 * bw + 4 * gap;
      const startX = (W - totalW) / 2;
      const baseY = 236;
      for (let i = 0; i < 5; i++) {
        const appear = easeOut(sub(p, i * 0.08, 0.2 + i * 0.08));
        if (appear <= 0) continue;
        const x = startX + i * (bw + gap);
        const y = baseY - bh * appear;
        roundRect(ctx, x, y, bw, bh * appear, merge > 0.7 ? 2 : 8);
        ctx.fillStyle = P.amberFill;
        ctx.fill();
        ctx.strokeStyle = P.amber;
        ctx.lineWidth = 2;
        ctx.stroke();
        drawText(ctx, "3", x + bw / 2, y + (bh * appear) / 2, P.text, 22, "center", 800, appear);
        drawText(ctx, `k=${i + 1}`, x + bw / 2, baseY + 22, P.muted, 13, "center", 700, appear);
      }
      if (merge > 0.3) {
        const a = sub(merge, 0.3, 1);
        drawText(ctx, "高さ 3", startX - 44, baseY - bh / 2, P.amber, 15, "center", 800, a);
        drawPill(ctx, "3 を 5 回足す ＝ 3 × 5 = 15", 360, 296, P.green, P.greenFill, P.green, a, 16);
      }
      return;
    }

    // Step 4 (stepIdx === 3): 線形性の分解 Σ(2k + 3) = 2Σk + Σ3 = n(n+4)
    if (stepIdx === 3) {
      const split = easeInOut(sub(p, 0.1, 0.65));
      const done = easeOut(sub(p, 0.6, 0.95));
      drawText(ctx, "Step 4：和で分解し、定数倍を外へ出して基本公式を代入", 360, 32, P.green, 17, "center", 800);
      const baseY = 250;
      const bw = 42, gap = 12;
      for (let k = 1; k <= 4; k++) {
        const h2k = k * 26;
        const h3 = 38;
        const cx = 252 + (k - 1) * (bw + gap);
        const lx = 86 + (k - 1) * (bw + gap);
        const rx = 434 + (k - 1) * (bw + gap);

        const x2k = lerp(cx, lx, split);
        const y2k = baseY - h2k;
        roundRect(ctx, x2k, y2k, bw, h2k, 5);
        ctx.fillStyle = P.blueFill;
        ctx.fill();
        ctx.strokeStyle = P.blue;
        ctx.lineWidth = 2;
        ctx.stroke();
        drawText(ctx, `${2 * k}`, x2k + bw / 2, y2k + h2k / 2, P.text, 13, "center", 700);

        const x3 = lerp(cx, rx, split);
        const y3 = lerp(baseY - h2k - h3, baseY - h3, split);
        roundRect(ctx, x3, y3, bw, h3, 5);
        ctx.fillStyle = P.amberFill;
        ctx.fill();
        ctx.strokeStyle = P.amber;
        ctx.lineWidth = 2;
        ctx.stroke();
        drawText(ctx, "3", x3 + bw / 2, y3 + h3 / 2, P.text, 13, "center", 700);
      }
      if (split > 0.3) {
        const a = sub(split, 0.3, 0.9);
        drawText(ctx, "+", 362, 196, P.green, 32, "center", 800, a);
        drawPill(ctx, "2 Σk = 2 · ½n(n+1) = n(n+1)", 190, 286, P.blue, P.blueFill, P.blue, a, 13);
        drawPill(ctx, "Σ3 = 3n", 536, 286, P.amber, P.amberFill, P.amber, a, 13.5);
      }
      if (done > 0.1) {
        drawPill(ctx, "合計 ＝ n(n+1) + 3n = n(n+4)", 360, 320, P.green, P.greenFill, P.green, done, 14);
      }
      return;
    }

    // Step 5 (stepIdx === 4): 共通因数でくくり、n=1・n=2 を代入して検算！
    if (stepIdx === 4) {
      const f1 = easeOut(sub(p, 0.0, 0.4));
      const f2 = easeOut(sub(p, 0.35, 0.75));
      const f3 = easeOut(sub(p, 0.62, 0.95));
      drawText(ctx, "Step 5：共通因数 n でくくり、n = 1, 2 を入れて検算する", 360, 32, P.green, 17, "center", 800);

      // 上段：共通因数でくくる流れ
      roundRect(ctx, 88, 66, 544, 72, 12);
      ctx.fillStyle = P.panel;
      ctx.fill();
      ctx.strokeStyle = P.blue;
      ctx.lineWidth = 2;
      ctx.stroke();
      drawText(ctx, "n(n + 1) + 3n", 216, 102, P.blue, 20, "center", 800, f1);
      drawArrow(ctx, 304, 102, 344, 102, P.amber, 2.5, f1);
      drawText(ctx, "n { (n + 1) + 3 } = n(n + 4)", 492, 102, P.green, 20, "center", 800, f1);

      // 下段左：n = 1 検算カード
      ctx.save();
      ctx.globalAlpha = f2;
      roundRect(ctx, 88, 162, 258, 134, 12);
      ctx.fillStyle = P.greenFill;
      ctx.fill();
      ctx.strokeStyle = P.green;
      ctx.lineWidth = 2;
      ctx.stroke();
      drawText(ctx, "検算①：n = 1 を代入", 217, 192, P.amber, 15);
      drawText(ctx, "元の式：2(1) + 3 = 5", 217, 226, P.text, 15);
      drawText(ctx, "答えの式：1 × (1 + 4) = 5  ✓", 217, 260, P.green, 15);
      ctx.restore();

      // 下段右：n = 2 検算カード
      ctx.save();
      ctx.globalAlpha = f3;
      roundRect(ctx, 374, 162, 258, 134, 12);
      ctx.fillStyle = P.cyanFill;
      ctx.fill();
      ctx.strokeStyle = P.cyan;
      ctx.lineWidth = 2;
      ctx.stroke();
      drawText(ctx, "検算②：n = 2 を代入", 503, 192, P.amber, 15);
      drawText(ctx, "元の式：5 + 7 = 12", 503, 226, P.text, 15);
      drawText(ctx, "答えの式：2 × (2 + 4) = 12  ✓", 503, 260, P.cyan, 15);
      ctx.restore();
      return;
    }

    // まとめ (stepIdx >= 5): Σ 計算の3大ポイント総まとめ
    drawText(ctx, "Σ（シグマ）計算のまとめ — この3つで迷わない！", 360, 36, P.green, 18, "center", 800);
    const cards = [
      { title: "① 意味で書き下す", desc: "k = 下 → 上 を1ずつ増やして足す", col: P.cyan, fill: P.cyanFill },
      { title: "② 定数と線形性", desc: "Σc = cn ／ Σ(pa+qb) = pΣa + qΣb", col: P.amber, fill: P.amberFill },
      { title: "③ 因数分解＆検算", desc: "共通因数でくくり n=1, 2 で確かめる", col: P.green, fill: P.greenFill }
    ];
    cards.forEach((c, i) => {
      const y = 84 + i * 76;
      const a = easeOut(sub(p, i * 0.15, 0.45 + i * 0.15));
      ctx.save();
      ctx.globalAlpha = a;
      roundRect(ctx, 96, y, 528, 60, 12);
      ctx.fillStyle = c.fill;
      ctx.fill();
      ctx.strokeStyle = c.col;
      ctx.lineWidth = 2;
      ctx.stroke();
      drawText(ctx, c.title, 200, y + 30, c.col, 16);
      drawText(ctx, c.desc, 444, y + 30, P.text, 15);
      ctx.restore();
    });
  }

  // =========================================================================
  // 2. 等差数列の和 & Σk（ガウスの階段反転ペアリング・3ステップ完全連動）
  // =========================================================================
  function animArithmeticGauss(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { stepIdx, p } = st;
    const n = 5;
    const unitW = 46, unitH = 26;
    const ox = 148, baseY = 262;

    // Step 1 (<=0): 青い階段を構築 / Step 2 (===1): 逆さま紫階段を出現させて合体→2S=n(a+l) / Step 3 (>=2): ÷2 で完成
    const buildP = stepIdx <= 0 ? easeOut(p) : 1;
    const flipP = stepIdx <= 0 ? 0 : stepIdx === 1 ? easeOut(sub(p, 0, 0.42)) : 1;
    const lockP = stepIdx <= 0 ? 0 : stepIdx === 1 ? easeInOut(sub(p, 0.4, 0.92)) : 1;
    const divP = stepIdx >= 2 ? easeOut(stepIdx === 2 ? p : 1) : 0;

    const headText = stepIdx <= 0
      ? "Step 1：等差数列 Sₙ = a + (a+d) + … + l を階段ブロックで並べる"
      : stepIdx === 1
        ? "Step 2：逆順の階段を重ねて足すと、どの列も高さ (a + l) の長方形に！"
        : "Step 3：2 つ分の面積 2Sₙ = n(a + l) を ÷2 して和の公式が完成";
    drawText(ctx, headText, 360, 32, P.green, 15.5, "center", 800);

    // 元の階段（青：1..5）
    for (let k = 1; k <= n; k++) {
      const kp = stepIdx <= 0 ? easeOut(sub(buildP, (k - 1) * 0.14, 0.35 + (k - 1) * 0.14)) : 1;
      if (kp <= 0) continue;
      const x = ox + (k - 1) * unitW;
      const h = k * unitH * kp;
      roundRect(ctx, x + 2, baseY - h, unitW - 4, h, 5);
      ctx.fillStyle = P.blueFill;
      ctx.fill();
      ctx.strokeStyle = P.blue;
      ctx.lineWidth = divP > 0.3 ? 2.6 : 2;
      ctx.stroke();
      drawText(ctx, k === 1 ? "a" : k === n ? "l" : `${k}`, x + unitW / 2, baseY - h / 2, P.text, 14, "center", 700, kp);
    }

    // 複製された逆さま階段（紫：5..1）— Step 3 では半分にしたので薄くして青を強調
    if (flipP > 0.01) {
      const totalH = (n + 1) * unitH;
      const shiftX = lerp(210, 0, lockP);
      const shiftY = lerp(-18, 0, lockP);
      ctx.save();
      ctx.globalAlpha = clamp01(flipP) * lerp(1, 0.32, divP);
      for (let k = 1; k <= n; k++) {
        const revH = (n + 1 - k) * unitH;
        const x = ox + (k - 1) * unitW + shiftX;
        const y = baseY - totalH + shiftY;
        roundRect(ctx, x + 2, y, unitW - 4, revH, 5);
        ctx.fillStyle = P.purpleFill;
        ctx.fill();
        ctx.strokeStyle = P.purple;
        ctx.lineWidth = 2;
        ctx.stroke();
        drawText(ctx, k === 1 ? "l" : k === n ? "a" : `${n + 1 - k}`, x + unitW / 2, y + revH / 2, P.text, 14);
      }
      ctx.restore();
    }

    // 外枠と寸法
    if (lockP > 0.5) {
      const a = sub(lockP, 0.5, 1);
      const totalW = n * unitW;
      const totalH = (n + 1) * unitH;
      ctx.save();
      ctx.globalAlpha = a;
      ctx.strokeStyle = P.green;
      ctx.lineWidth = 2.6;
      ctx.strokeRect(ox, baseY - totalH, totalW, totalH);
      ctx.restore();
      drawText(ctx, "横：項数 n", ox + totalW / 2, baseY + 24, P.cyan, 14, "center", 800, a);
      drawText(ctx, "縦：a + l", ox - 46, baseY - totalH / 2, P.amber, 14, "center", 800, a);
    }

    // 右側まとめカード
    roundRect(ctx, 412, 82, 278, 194, 12);
    ctx.fillStyle = P.panel;
    ctx.fill();
    ctx.strokeStyle = P.panelBorder;
    ctx.stroke();
    drawText(ctx, "Sₙ = a + (a+d) + … + l", 551, 118, P.blue, 15);
    if (flipP > 0.2) {
      drawText(ctx, "Sₙ = l + (l−d) + … + a", 551, 150, P.purple, 15, "center", 700, flipP);
    }
    if (lockP > 0.6) {
      drawText(ctx, "2Sₙ = n(a + l)", 551, 188, P.amber, 18, "center", 800, sub(lockP, 0.6, 1));
    }
    if (divP > 0.1) {
      drawPill(ctx, "÷ 2 ⇒ Sₙ = ½ n(a + l)", 551, 238, P.green, P.greenFill, P.green, divP, 15.5);
    }
  }

  // =========================================================================
  // 3. 等比数列の和（r 倍して 1 つずらして引く）
  // =========================================================================
  function animGeometricSeries(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { stepIdx, p } = st;
    const terms1 = ["a", "ar", "ar²", "ar³", "…", "arⁿ⁻¹"];
    const shift = stepIdx >= 1 ? easeInOut(stepIdx === 1 ? p : 1) : 0;
    const cancel = stepIdx >= 2 ? easeOut(stepIdx === 2 ? p : 1) : 0;

    drawText(ctx, "r 倍して 1 つ右へずらして引くと、中身がすべて消える！", 360, 38, P.green, 17, "center", 800);

    const startX = 155, stepX = 76;
    drawText(ctx, "Sₙ =", 78, 120, P.blue, 20, "center", 800);
    for (let i = 0; i < terms1.length; i++) {
      const x = startX + i * stepX;
      const isMid = i >= 1;
      const col = isMid && cancel > 0.5 ? P.dim : P.blue;
      roundRect(ctx, x - 30, 98, 60, 42, 8);
      ctx.fillStyle = isMid && cancel > 0.5 ? "rgba(71,85,105,0.22)" : P.blueFill;
      ctx.fill();
      ctx.strokeStyle = col;
      ctx.lineWidth = 1.8;
      ctx.stroke();
      drawText(ctx, terms1[i], x, 119, isMid && cancel > 0.5 ? P.muted : P.text, 15);
    }

    // r S_n の行
    if (shift > 0.01) {
      const terms2 = ["ar", "ar²", "ar³", "…", "arⁿ⁻¹", "arⁿ"];
      ctx.save();
      ctx.globalAlpha = clamp01(shift * 1.4);
      drawText(ctx, "rSₙ =", 78, 198, P.purple, 20, "center", 800);
      for (let i = 0; i < terms2.length; i++) {
        const x = startX + lerp(i, i + 1, shift) * stepX;
        const isMid = i < terms2.length - 1;
        const col = isMid && cancel > 0.5 ? P.dim : P.purple;
        roundRect(ctx, x - 30, 176, 60, 42, 8);
        ctx.fillStyle = isMid && cancel > 0.5 ? "rgba(71,85,105,0.22)" : P.purpleFill;
        ctx.fill();
        ctx.strokeStyle = col;
        ctx.lineWidth = 1.8;
        ctx.stroke();
        drawText(ctx, terms2[i], x, 197, isMid && cancel > 0.5 ? P.muted : P.text, 15);

        // 相殺斜線
        if (isMid && cancel > 0.05) {
          const cp = easeOut(sub(cancel, i * 0.1, 0.35 + i * 0.1));
          ctx.strokeStyle = P.rose;
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(x - 22, 102);
          ctx.lineTo(lerp(x - 22, x + 22, cp), lerp(102, 214, cp));
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    if (cancel > 0.4) {
      const a = sub(cancel, 0.4, 1);
      drawPill(ctx, "(1 − r) Sₙ = a − arⁿ  ⇒  Sₙ = a(1 − rⁿ) / (1 − r)", 360, 286, P.green, P.greenFill, P.green, a, 16);
    }
  }

  // =========================================================================
  // 4. 部分分数分解（望遠鏡和の相殺）
  // =========================================================================
  function animTelescoping(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { stepIdx, p } = st;
    const pairs = [
      ["1/1", "−1/2"],
      ["+1/2", "−1/3"],
      ["+1/3", "−1/4"],
      ["+…", "−1/(n+1)"]
    ];
    const cancelP = stepIdx >= 1 ? easeOut(stepIdx === 1 ? p : 1) : 0;

    drawText(ctx, "隣り合う項が次々と打ち消し合い、最初と最後だけ残る", 360, 40, P.green, 17, "center", 800);

    const startX = 68, bw = 72, gap = 8;
    for (let i = 0; i < pairs.length; i++) {
      const x1 = startX + i * (bw * 2 + gap * 2 + 12);
      const x2 = x1 + bw + gap;
      const isFirst = i === 0;
      const isLast = i === pairs.length - 1;

      roundRect(ctx, x1, 130, bw, 56, 8);
      ctx.fillStyle = isFirst ? P.greenFill : P.blueFill;
      ctx.fill();
      ctx.strokeStyle = isFirst ? P.green : P.blue;
      ctx.lineWidth = 2;
      ctx.stroke();
      drawText(ctx, pairs[i][0], x1 + bw / 2, 158, P.text, 15);

      roundRect(ctx, x2, 130, bw, 56, 8);
      ctx.fillStyle = isLast ? P.amberFill : P.purpleFill;
      ctx.fill();
      ctx.strokeStyle = isLast ? P.amber : P.purple;
      ctx.lineWidth = 2;
      ctx.stroke();
      drawText(ctx, pairs[i][1], x2 + bw / 2, 158, P.text, 14);

      if (i < pairs.length - 1 && cancelP > 0.05) {
        const cp = easeOut(sub(cancelP, i * 0.22, 0.45 + i * 0.22));
        if (cp > 0) {
          const nx1 = startX + (i + 1) * (bw * 2 + gap * 2 + 12);
          ctx.save();
          ctx.strokeStyle = P.rose;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(x2 + 6, 184);
          ctx.lineTo(lerp(x2 + 6, nx1 + bw - 6, cp), lerp(184, 132, cp));
          ctx.stroke();
          drawText(ctx, "0", (x2 + nx1 + bw) / 2, 108, P.rose, 15, "center", 800, cp);
          ctx.restore();
        }
      }
    }

    if (cancelP > 0.55) {
      const a = sub(cancelP, 0.55, 1);
      drawPill(ctx, "残るのは先頭と末尾だけ：1 − 1/(n+1) = n/(n+1)", 360, 265, P.green, P.greenFill, P.green, a, 16);
    }
  }

  // =========================================================================
  // 5. 三平方の定理（a² + b² = c² 面積移動による幾何証明）
  // =========================================================================
  function animPythagoras(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { stepIdx, p } = st;
    const a = 78, b = 122, S = a + b;
    const ox = 110, oy = 74;
    const move = stepIdx <= 0 ? 0 : stepIdx === 1 ? easeInOut(p) : 1;

    drawText(ctx, "一辺 (a + b) の正方形の中で 4 つの直角三角形を平行移動", 360, 32, P.green, 17, "center", 800);

    ctx.strokeStyle = P.muted;
    ctx.lineWidth = 2;
    ctx.strokeRect(ox, oy, S, S);

    if (move < 0.98) {
      ctx.save();
      ctx.globalAlpha = 1 - move;
      ctx.fillStyle = P.greenFill;
      ctx.strokeStyle = P.green;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(ox + a, oy);
      ctx.lineTo(ox + S, oy + a);
      ctx.lineTo(ox + b, oy + S);
      ctx.lineTo(ox, oy + b);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      drawText(ctx, "c²", ox + S / 2, oy + S / 2, P.green, 30, "center", 800, 1 - move);
      ctx.restore();
    }

    if (move > 0.1) {
      const alpha = sub(move, 0.1, 0.92);
      ctx.save();
      ctx.globalAlpha = alpha;
      // 残る空き領域: 左上 [0..a]×[0..a] = a², 右下 [a..S]×[a..S] = b²
      ctx.fillStyle = P.amberFill;
      ctx.strokeStyle = P.amber;
      ctx.lineWidth = 2.4;
      ctx.fillRect(ox, oy, a, a);
      ctx.strokeRect(ox, oy, a, a);
      drawText(ctx, "a²", ox + a / 2, oy + a / 2, P.amber, 24, "center", 800, alpha);

      ctx.fillStyle = P.purpleFill;
      ctx.strokeStyle = P.purple;
      ctx.fillRect(ox + a, oy + a, b, b);
      ctx.strokeRect(ox + a, oy + a, b, b);
      drawText(ctx, "b²", ox + a + b / 2, oy + a + b / 2, P.purple, 28, "center", 800, alpha);
      ctx.restore();
    }

    function drawTri(pts0, pts1) {
      ctx.fillStyle = P.blueFill;
      ctx.strokeStyle = P.blue;
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i < 3; i++) {
        const x = ox + lerp(pts0[i][0], pts1[i][0], move);
        const y = oy + lerp(pts0[i][1], pts1[i][1], move);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // 4つの合同直角三角形の純粋平行移動（回転なし・隙間ゼロ）
    drawTri([[0, 0], [a, 0], [0, b]], [[0, a], [a, a], [0, S]]);
    drawTri([[S, S], [b, S], [S, a]], [[a, S], [0, S], [a, a]]);
    drawTri([[a, 0], [S, 0], [S, a]], [[a, 0], [S, 0], [S, a]]);
    drawTri([[0, b], [0, S], [b, S]], [[a, 0], [a, a], [S, a]]);

    // 右側解説パネル
    drawText(ctx, "全体の面積 ＝ (a + b)² は不変", 510, 118, P.text, 16, "center", 700);
    drawText(ctx, "4つの直角三角形の合計面積も不変", 510, 152, P.blue, 15, "center", 700);
    drawArrow(ctx, 510, 174, 510, 206, P.muted, 2, 1);
    drawPill(ctx, "空き面積が等しい：a² + b² = c²", 510, 238, P.green, P.greenFill, P.green, 0.35 + 0.65 * move, 16);
  }

  // =========================================================================
  // 6. 平方完成・二次方程式の解の公式（幾何的な正方形の完成）
  // =========================================================================
  function animCompletingSquare(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { stepIdx, p } = st;
    const xSize = 115;
    const halfB = 46;
    const ox = 128, oy = 84;

    const splitP = stepIdx <= 0 ? easeOut(sub(p, 0.2, 0.9)) : 1;
    const rotateP = stepIdx >= 1 ? easeInOut(stepIdx === 1 ? p : 1) : 0;
    const cornerP = stepIdx >= 2 ? easeOut(stepIdx === 2 ? p : 1) : 0;

    drawText(ctx, "「x の係数の半分」で切って並べ、欠けた角を足して正方形にする", 360, 32, P.green, 16, "center", 800);

    // x² の正方形
    roundRect(ctx, ox, oy, xSize, xSize, 4);
    ctx.fillStyle = P.blueFill;
    ctx.fill();
    ctx.strokeStyle = P.blue;
    ctx.lineWidth = 2.2;
    ctx.stroke();
    drawText(ctx, "x²", ox + xSize / 2, oy + xSize / 2, P.text, 22);
    drawText(ctx, "x", ox + xSize / 2, oy - 14, P.blue, 14);
    drawText(ctx, "x", ox - 14, oy + xSize / 2, P.blue, 14);

    // 半分の長方形 1（右側そのまま）
    const r1x = ox + xSize + lerp(0, 6, splitP * (1 - rotateP));
    roundRect(ctx, r1x, oy, halfB, xSize, 4);
    ctx.fillStyle = P.purpleFill;
    ctx.fill();
    ctx.strokeStyle = P.purple;
    ctx.lineWidth = 2;
    ctx.stroke();
    drawText(ctx, "½px", r1x + halfB / 2, oy + xSize / 2, P.text, 14);
    drawText(ctx, "p/2", r1x + halfB / 2, oy - 14, P.purple, 13);

    // 半分の長方形 2（右端から下へ回転移動）
    const r2x = lerp(ox + xSize + halfB + lerp(0, 14, splitP), ox, rotateP);
    const r2y = lerp(oy, oy + xSize, rotateP);
    const r2w = lerp(halfB, xSize, rotateP);
    const r2h = lerp(xSize, halfB, rotateP);
    roundRect(ctx, r2x, r2y, r2w, r2h, 4);
    ctx.fillStyle = P.purpleFill;
    ctx.fill();
    ctx.strokeStyle = P.purple;
    ctx.lineWidth = 2;
    ctx.stroke();
    drawText(ctx, "½px", r2x + r2w / 2, r2y + r2h / 2, P.text, 14);
    if (rotateP > 0.6) {
      drawText(ctx, "p/2", ox - 18, oy + xSize + halfB / 2, P.purple, 13, "center", 700, sub(rotateP, 0.6, 1));
    }

    // 欠けた角 (p/2)² が飛んでくる
    if (cornerP > 0.01) {
      const cx = lerp(ox + xSize + 110, ox + xSize, cornerP);
      const cy = lerp(oy + xSize + 70, oy + xSize, cornerP);
      roundRect(ctx, cx, cy, halfB, halfB, 4);
      ctx.fillStyle = P.amberFill;
      ctx.fill();
      ctx.strokeStyle = P.amber;
      ctx.lineWidth = 2.4;
      ctx.stroke();
      drawText(ctx, "(p/2)²", cx + halfB / 2, cy + halfB / 2, P.amber, 12);
    }

    // 右側まとめ
    drawText(ctx, "x² + px", 510, 108, P.blue, 20);
    drawText(ctx, "= (x + p/2)² − (p/2)²", 510, 152, P.amber, 19, "center", 800, 0.3 + 0.7 * cornerP);
    if (st.item && st.item.id === "math-quadratic-formula") {
      drawPill(ctx, "x = { −b ± √(b² − 4ac) } / 2a", 510, 224, P.green, P.greenFill, P.green, 0.25 + 0.75 * cornerP, 15);
    } else {
      drawPill(ctx, "頂点 (p, q) が一目でわかる！", 510, 224, P.green, P.greenFill, P.green, 0.25 + 0.75 * cornerP, 15);
    }
  }

  // =========================================================================
  // 7. 乗法公式 (a + b)² = a² + 2ab + b² の面積分解
  // =========================================================================
  function animSquareExpansion(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { stepIdx, p } = st;
    const a = 112, b = 62;
    const ox = 140, oy = 82;
    const gap = stepIdx >= 1 ? lerp(0, 14, easeInOut(stepIdx === 1 ? p : 1)) : 0;

    drawText(ctx, "(a + b)² を 4 つの長方形に分けて面積を足す", 360, 32, P.green, 17, "center", 800);

    // a²
    roundRect(ctx, ox, oy, a, a, 5);
    ctx.fillStyle = P.blueFill;
    ctx.fill();
    ctx.strokeStyle = P.blue;
    ctx.lineWidth = 2;
    ctx.stroke();
    drawText(ctx, "a²", ox + a / 2, oy + a / 2, P.text, 22);

    // ab (右上)
    roundRect(ctx, ox + a + gap, oy, b, a, 5);
    ctx.fillStyle = P.purpleFill;
    ctx.fill();
    ctx.strokeStyle = P.purple;
    ctx.lineWidth = 2;
    ctx.stroke();
    drawText(ctx, "ab", ox + a + gap + b / 2, oy + a / 2, P.text, 18);

    // ab (左下)
    roundRect(ctx, ox, oy + a + gap, a, b, 5);
    ctx.fillStyle = P.purpleFill;
    ctx.fill();
    ctx.strokeStyle = P.purple;
    ctx.lineWidth = 2;
    ctx.stroke();
    drawText(ctx, "ab", ox + a / 2, oy + a + gap + b / 2, P.text, 18);

    // b² (右下)
    roundRect(ctx, ox + a + gap, oy + a + gap, b, b, 5);
    ctx.fillStyle = P.amberFill;
    ctx.fill();
    ctx.strokeStyle = P.amber;
    ctx.lineWidth = 2;
    ctx.stroke();
    drawText(ctx, "b²", ox + a + gap + b / 2, oy + a + gap + b / 2, P.text, 18);

    drawText(ctx, "a", ox + a / 2, oy - 14, P.blue, 14);
    drawText(ctx, "b", ox + a + gap + b / 2, oy - 14, P.amber, 14);
    drawText(ctx, "a", ox - 14, oy + a / 2, P.blue, 14);
    drawText(ctx, "b", ox - 14, oy + a + gap + b / 2, P.amber, 14);

    drawPill(ctx, "(a + b)² = a² + 2ab + b²", 518, 174, P.green, P.greenFill, P.green, 1, 18);
  }

  // =========================================================================
  // 8. 単位円と三角比（ステップ連動：直角三角形 → 有名角 → 鈍角の符号）
  // =========================================================================
  function animUnitCircleTrig(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { stepIdx, p } = st;
    const cx = 215, cy = 186, R = 108;

    // ステップごとに注目角度を明確に切り替え（Step 1: 鋭角 / Step 2: 30°→45°→60° / Step 3+: 鈍角 120°〜150°）
    let theta;
    if (stepIdx <= 0) {
      theta = lerp(0.45, Math.PI / 3, easeInOut(p));
    } else if (stepIdx === 1) {
      const idx = p < 0.34 ? 0 : p < 0.67 ? 1 : 2;
      theta = [Math.PI / 6, Math.PI / 4, Math.PI / 3][idx];
    } else {
      theta = lerp(Math.PI / 3, (Math.PI * 3) / 4, easeInOut(stepIdx === 2 ? p : 1));
    }

    const headTxt = stepIdx <= 0
      ? "Step 1：直角三角形の辺の比（sin＝高さ/斜辺, cos＝底辺/斜辺, tan＝高さ/底辺）"
      : stepIdx === 1
        ? "Step 2：30°・45°・60° は三角定規（1:2:√3、1:1:√2）からすぐ再現できる"
        : "Step 3：単位円上で 90°＜θ＜180°（鈍角）では x = cos θ が負、y = sin θ は正のまま";
    drawText(ctx, headTxt, 360, 26, P.green, 14, "center", 800);

    drawAxes(ctx, cx, cy, -R - 30, R + 34, -R - 24, R + 24, "x", "y");

    ctx.save();
    ctx.strokeStyle = P.muted;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    const px = cx + R * Math.cos(theta);
    const py = cy - R * Math.sin(theta);

    ctx.save();
    ctx.fillStyle = P.amberFill;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, 30, 0, -theta, true);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.strokeStyle = P.blue;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(px, cy);
    ctx.stroke();

    ctx.strokeStyle = P.green;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(px, cy);
    ctx.lineTo(px, py);
    ctx.stroke();

    ctx.strokeStyle = P.amber;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(px, py);
    ctx.stroke();
    ctx.restore();

    drawGlowDot(ctx, px, py, 6, P.green);

    const deg = Math.round((theta * 180) / Math.PI);
    const cosV = Math.cos(theta).toFixed(2);
    const sinV = Math.sin(theta).toFixed(2);

    drawText(ctx, `P(cos θ, sin θ)`, px + (Math.cos(theta) >= 0 ? 12 : -12), py - 14, P.text, 13, Math.cos(theta) >= 0 ? "left" : "right");
    drawText(ctx, "cos θ", (cx + px) / 2, cy + 18, Math.cos(theta) < 0 ? P.rose : P.blue, 13);
    drawText(ctx, "sin θ", px + (Math.cos(theta) >= 0 ? 28 : -28), (cy + py) / 2, P.green, 13);

    roundRect(ctx, 412, 62, 272, 222, 12);
    ctx.fillStyle = P.panel;
    ctx.fill();
    ctx.strokeStyle = P.panelBorder;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    drawText(ctx, `角度 θ = ${deg}°`, 548, 96, P.amber, 18);
    drawText(ctx, `x = cos θ = ${cosV}`, 548, 136, Math.cos(theta) < 0 ? P.rose : P.blue, 17);
    drawText(ctx, `y = sin θ = ${sinV}`, 548, 172, P.green, 17);
    const statusPill = stepIdx === 1
      ? (deg <= 32 ? "30° → sin=½, cos=√3/2" : deg <= 47 ? "45° → sin=cos=1/√2" : "60° → sin=√3/2, cos=½")
      : Math.cos(theta) < 0
        ? "鈍角：cos θ ＜ 0, sin θ ＞ 0"
        : "cos²θ + sin²θ = 1（半径 1）";
    drawPill(ctx, statusPill, 548, 228, P.purple, P.purpleFill, P.purple, 1, 14);
  }

  // =========================================================================
  // 9. 弧度法と三角関数の波グラフ（単位円 → サイン波展開）
  // =========================================================================
  function animUnitCircleWave(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const cx = 148, cy = 176, R = 84;
    const gx = 290, gw = 380;
    const theta = lerp(0, Math.PI * 2, clamp01(st.totalP));

    drawText(ctx, "単位円上の高さ y = sin θ が、そのまま波のグラフになる", 360, 32, P.green, 16, "center", 800);

    ctx.strokeStyle = P.muted;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.stroke();
    drawAxes(ctx, cx, cy, -R - 18, R + 22, -R - 18, R + 18, "", "");

    const px = cx + R * Math.cos(theta);
    const py = cy - R * Math.sin(theta);

    drawArrow(ctx, gx - 10, cy, gx + gw + 18, cy, P.axis, 1.6, 1);
    drawArrow(ctx, gx, cy + R + 20, gx, cy - R - 20, P.axis, 1.6, 1);
    drawText(ctx, "π/2", gx + gw * 0.25, cy + 18, P.muted, 12);
    drawText(ctx, "π", gx + gw * 0.5, cy + 18, P.amber, 13);
    drawText(ctx, "3π/2", gx + gw * 0.75, cy + 18, P.muted, 12);
    drawText(ctx, "2π", gx + gw, cy + 18, P.amber, 13);

    ctx.save();
    ctx.strokeStyle = P.green;
    ctx.lineWidth = 3;
    ctx.beginPath();
    const steps = 120;
    const maxS = Math.floor((theta / (Math.PI * 2)) * steps);
    for (let i = 0; i <= maxS; i++) {
      const a = (i / steps) * Math.PI * 2;
      const x = gx + (i / steps) * gw;
      const y = cy - R * Math.sin(a);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();

    const curGx = gx + (theta / (Math.PI * 2)) * gw;
    ctx.save();
    ctx.strokeStyle = P.cyan;
    ctx.setLineDash([5, 5]);
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(curGx, py);
    ctx.stroke();
    ctx.restore();

    ctx.strokeStyle = P.amber;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(px, py);
    ctx.stroke();
    drawGlowDot(ctx, px, py, 5.5, P.green);
    drawGlowDot(ctx, curGx, py, 5.5, P.green);
    drawPill(ctx, "180° = π rad  /  360° = 2π rad", 500, 304, P.amber, P.amberFill, P.amber, 1, 13);
  }

  // =========================================================================
  // 10. 正弦定理（全3ステップ完全連動：鋭角スライド → 直角＆鈍角 → 3辺すべて 2R）
  // =========================================================================
  function animSineRule(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { stepIdx, p } = st;
    const cx = 225, cy = 180, R = 104;

    // Step 2 (stepIdx === 1): A = 90° と 鈍角 A > 90°（内接四角形の対角 180° − A）
    if (stepIdx === 1) {
      const showObtuse = easeOut(sub(p, 0.38, 0.85));
      drawText(ctx, "Step 2：A = 90° は BC = 2R、鈍角 A は内接四角形の対角 A' = 180° − A を使う", 360, 28, P.green, 14, "center", 800);

      // 左：A = 90° の円
      const lx = 182, ly = 182, r1 = 84;
      ctx.strokeStyle = P.blue;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(lx, ly, r1, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = P.amber;
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(lx - r1, ly); ctx.lineTo(lx + r1, ly); ctx.stroke();
      ctx.strokeStyle = P.green;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(lx - r1, ly); ctx.lineTo(lx - 18, ly - Math.sqrt(r1 * r1 - 18 * 18)); ctx.lineTo(lx + r1, ly);
      ctx.stroke();
      drawText(ctx, "A = 90°", lx - 18, ly - r1 - 14, P.green, 13);
      drawText(ctx, "BC = 直径 2R", lx, ly + 22, P.amber, 13);
      drawPill(ctx, "sin 90° = 1 → a = 2R", lx, 298, P.blue, P.blueFill, P.blue, 1, 13);

      // 右：鈍角 A > 90° の内接四角形
      const rx = 516, ry = 182, r2 = 84;
      ctx.save();
      ctx.globalAlpha = 0.25 + 0.75 * showObtuse;
      ctx.strokeStyle = P.blue;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(rx, ry, r2, 0, Math.PI * 2); ctx.stroke();
      const bX = rx - r2 * 0.78, bY = ry + r2 * 0.45;
      const cX = rx + r2 * 0.78, cY = ry + r2 * 0.45;
      const aX = rx + 12, aY = ry + r2 * 0.99; // 下側の短い弧（鈍角 A）
      const apX = rx - 16, apY = ry - r2 * 0.98; // 対角 A' = 180° - A
      ctx.fillStyle = P.purpleFill;
      ctx.strokeStyle = P.purple;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(aX, aY); ctx.lineTo(bX, bY); ctx.lineTo(apX, apY); ctx.lineTo(cX, cY);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = P.amber;
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(bX, bY); ctx.lineTo(cX, cY); ctx.stroke();
      drawText(ctx, "A（鈍角）", aX + 36, aY + 12, P.rose, 13);
      drawText(ctx, "A' = 180°−A", apX, apY - 14, P.cyan, 13);
      drawPill(ctx, "sin(180°−A) = sin A → 同じ式！", rx, 298, P.green, P.greenFill, P.green, 1, 13);
      ctx.restore();
      return;
    }

    // 導入 / Step 1 (stepIdx <= 0) / Step 3+ (stepIdx >= 2)
    const slide = stepIdx < 0 ? 0 : stepIdx === 0 ? easeInOut(p) : 1;
    const headTxt = stepIdx < 0
      ? "外接円（半径 R）と三角形の辺・角を結ぶ正弦定理"
      : stepIdx === 0
        ? "Step 1：頂点 A を直径 BA' の端 A' へ動かすと ∠A' = A・∠C = 90°！"
        : "Step 3：角 B, C でも同様に成り立ち、3 組の比がすべて 2R で等しい";
    drawText(ctx, headTxt, 360, 28, P.green, 15, "center", 800);

    ctx.strokeStyle = P.blue;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.stroke();
    drawGlowDot(ctx, cx, cy, 4, P.muted);
    drawText(ctx, "O", cx - 12, cy + 12, P.muted, 13);

    const angB = 2.45, angC = 0.45;
    const bx = cx + R * Math.cos(angB), by = cy + R * Math.sin(angB);
    const cxp = cx + R * Math.cos(angC), cyp = cy + R * Math.sin(angC);

    const angA0 = -1.25;
    const angA1 = angB - Math.PI;
    const angA = lerp(angA0, angA1, slide);
    const ax = cx + R * Math.cos(angA), ay = cy + R * Math.sin(angA);

    ctx.fillStyle = P.greenFill;
    ctx.strokeStyle = P.green;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.lineTo(cxp, cyp);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    ctx.strokeStyle = P.amber;
    ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(cxp, cyp); ctx.stroke();

    drawGlowDot(ctx, ax, ay, 5.5, P.cyan);
    drawText(ctx, slide > 0.7 ? "A'" : "A", ax + 14, ay - 12, P.cyan, 16);
    drawText(ctx, "B", bx - 16, by + 10, P.text, 15);
    drawText(ctx, "C", cxp + 16, cyp + 10, P.text, 15);
    drawText(ctx, "a", (bx + cxp) / 2, (by + cyp) / 2 + 16, P.amber, 16);

    if (slide > 0.65) {
      const a = sub(slide, 0.65, 1);
      drawText(ctx, "直径 2R", (ax + bx) / 2 - 28, (ay + by) / 2 - 8, P.purple, 14, "center", 800, a);
      drawText(ctx, "∠C = 90°", cxp + 34, cyp - 12, P.rose, 13, "center", 800, a);
    }

    roundRect(ctx, 404, 82, 286, 194, 12);
    ctx.fillStyle = P.panel;
    ctx.fill();
    ctx.strokeStyle = P.panelBorder;
    ctx.stroke();
    drawText(ctx, "円周角の定理：∠A' = ∠A", 547, 118, P.cyan, 15);
    drawText(ctx, "直角△A'BC：a = 2R sin A", 547, 156, P.text, 15, "center", 700, 0.35 + 0.65 * slide);
    const eqPill = stepIdx >= 2 ? "a/sinA = b/sinB = c/sinC = 2R" : "a / sin A = 2R";
    drawPill(ctx, eqPill, 547, 220, P.green, P.greenFill, P.green, 0.35 + 0.65 * slide, stepIdx >= 2 ? 14 : 17);
  }

  // =========================================================================
  // 11. 余弦定理（座標証明に完全連動：A(0,0), B(c,0), C(b cos A, b sin A)）
  // =========================================================================
  function animCosineRule(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { stepIdx, p } = st;
    const ax = 112, ay = 248;
    const bx = 356, by = 248;
    const cx = 216, cy = 104;
    const hx = cx, hy = ay;

    const coordP = stepIdx <= 0 ? easeOut(p) : 1;
    const distP = stepIdx >= 1 ? easeOut(stepIdx === 1 ? p : 1) : 0;
    const angleP = stepIdx >= 2 ? easeOut(stepIdx === 2 ? p : 1) : 0;

    const headTxt = stepIdx <= 0
      ? "Step 1：A(0,0), B(c,0), C(b cos A, b sin A) と座標平面に置く"
      : stepIdx === 1
        ? "Step 2：2 点 B, C の距離の 2 乗 a² = BC² を座標で計算・整理する"
        : "Step 3：cos A について解けば、3 辺の長さから角 A の鋭鈍・角度が求まる";
    drawText(ctx, headTxt, 360, 28, P.green, 14.5, "center", 800);

    drawAxes(ctx, ax, ay, -32, 280, -172, 34, "x", "y");

    // Step 2 で右側の直角三角形を強調（a² = (c - b cos A)² + (b sin A)²）
    if (distP > 0.05) {
      ctx.save();
      ctx.globalAlpha = distP;
      ctx.fillStyle = P.blueFill;
      ctx.beginPath();
      ctx.moveTo(cx, cy); ctx.lineTo(bx, by); ctx.lineTo(hx, hy);
      ctx.closePath(); ctx.fill();
      ctx.restore();
    }

    // 三角形 ABC
    ctx.strokeStyle = P.text;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.lineTo(cx, cy);
    ctx.closePath(); ctx.stroke();

    // 辺 a (BC) を強調
    ctx.strokeStyle = P.green;
    ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(cx, cy); ctx.stroke();

    // C の座標垂線
    ctx.save();
    ctx.strokeStyle = P.amber;
    ctx.setLineDash([5, 4]);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(hx, lerp(cy, hy, coordP));
    ctx.stroke();
    ctx.restore();
    if (coordP > 0.7) drawRightAngle(ctx, hx, hy, 1, 0, 0, -1, 10, P.amber);

    drawGlowDot(ctx, ax, ay, 4.5, P.cyan);
    drawGlowDot(ctx, bx, by, 4.5, P.blue);
    drawGlowDot(ctx, cx, cy, 5, P.purple);
    drawText(ctx, "A(0, 0)", ax - 8, ay + 24, P.cyan, 12.5);
    drawText(ctx, "B(c, 0)", bx, by + 22, P.blue, 13);
    drawText(ctx, "C(b cosA, b sinA)", cx + 10, cy - 16, P.purple, 12.5);
    drawText(ctx, "b", (ax + cx) / 2 - 14, (ay + cy) / 2 - 8, P.purple, 16);
    drawText(ctx, "a", (bx + cx) / 2 + 16, (by + cy) / 2 - 8, P.green, 17);
    drawText(ctx, "b sinA", hx - 30, (cy + hy) / 2, P.amber, 12, "center", 700, coordP);
    drawText(ctx, "b cosA", (ax + hx) / 2, ay + 16, P.amber, 11.5, "center", 700, coordP);

    roundRect(ctx, 416, 74, 276, 206, 12);
    ctx.fillStyle = P.panel;
    ctx.fill();
    ctx.strokeStyle = P.panelBorder;
    ctx.stroke();
    drawText(ctx, "a² = (b cosA − c)² + (b sinA)²", 554, 112, P.blue, 13.5, "center", 700, 0.3 + 0.7 * distP);
    drawText(ctx, "cos²A + sin²A = 1 で整理", 554, 146, P.muted, 12.5, "center", 600, distP);
    drawPill(ctx, "a² = b² + c² − 2bc cos A", 554, 188, P.green, P.greenFill, P.green, 0.35 + 0.65 * distP, 14.5);
    if (angleP > 0.1) {
      drawPill(ctx, "cos A = (b²+c²−a²) / 2bc", 554, 240, P.amber, P.amberFill, P.amber, angleP, 13.5);
    }
  }

  // =========================================================================
  // 12. 対数（log）の定義・計算ルール（4ステップ完全連動）
  // =========================================================================
  function animLogarithm(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { stepIdx, p } = st;

    // Step 2 (stepIdx === 1): a⁰=1, a⁻¹=1/a, a^(1/2)=√a の変換
    if (stepIdx === 1) {
      drawText(ctx, "Step 2：1・分数・ルートも「a の何乗か」に直せばすぐ読める！", 360, 32, P.green, 16, "center", 800);
      const rows = [
        ["2⁰ = 1", "log₂ 1 = 0", "真数が 1 なら常に 0", P.cyan, P.cyanFill],
        ["2⁻² = 1/4", "log₂ (1/4) = −2", "分数はマイナス乗", P.purple, P.purpleFill],
        ["5^(1/2) = √5", "log₅ √5 = 1/2", "ルートは 1/2 乗", P.amber, P.amberFill]
      ];
      rows.forEach((r, i) => {
        const y = 96 + i * 74;
        const a = easeOut(sub(p, i * 0.2, 0.45 + i * 0.2));
        ctx.save();
        ctx.globalAlpha = a;
        roundRect(ctx, 74, y - 24, 174, 48, 10);
        ctx.fillStyle = P.blueFill; ctx.fill(); ctx.strokeStyle = P.blue; ctx.lineWidth = 2; ctx.stroke();
        drawText(ctx, r[0], 161, y, P.text, 16);
        drawArrow(ctx, 256, y, 294, y, P.green, 2.5, 1);
        roundRect(ctx, 304, y - 24, 186, 48, 10);
        ctx.fillStyle = r[4]; ctx.fill(); ctx.strokeStyle = r[3]; ctx.stroke();
        drawText(ctx, r[1], 397, y, r[3], 16);
        drawText(ctx, r[2], 512, y, P.muted, 13.5, "left");
        ctx.restore();
      });
      return;
    }

    // Step 3 (stepIdx === 2): 積→和、肩 k は前へ
    if (stepIdx === 2) {
      const a1 = easeOut(sub(p, 0, 0.48));
      const a2 = easeOut(sub(p, 0.42, 0.92));
      drawText(ctx, "Step 3：対数は「指数そのもの」→ 積は和、肩の k は前に出る！", 360, 32, P.green, 16, "center", 800);

      ctx.save(); ctx.globalAlpha = a1;
      roundRect(ctx, 78, 76, 564, 86, 12);
      ctx.fillStyle = P.blueFill; ctx.fill(); ctx.strokeStyle = P.blue; ctx.lineWidth = 2; ctx.stroke();
      drawText(ctx, "指数法則：aᵖ · aᵠ = aᵖ⁺ᵠ", 218, 104, P.cyan, 15);
      drawText(ctx, "真数のかけ算 ＝ 対数の足し算", 502, 104, P.muted, 13);
      drawText(ctx, "logₐ(MN)  =  logₐ M  +  logₐ N", 360, 140, P.text, 19);
      ctx.restore();

      ctx.save(); ctx.globalAlpha = a2;
      roundRect(ctx, 78, 188, 564, 86, 12);
      ctx.fillStyle = P.greenFill; ctx.fill(); ctx.strokeStyle = P.green; ctx.lineWidth = 2; ctx.stroke();
      drawText(ctx, "指数法則：(aᵖ)ᵏ = aᵏᵖ", 218, 216, P.amber, 15);
      drawText(ctx, "肩の指数 k はそのまま前へ出す", 502, 216, P.muted, 13);
      drawText(ctx, "logₐ(Mᵏ)  =  k · logₐ M", 360, 252, P.green, 19);
      ctx.restore();
      return;
    }

    // Step 4 (stepIdx >= 3): 底の変換公式
    if (stepIdx >= 3) {
      const a = easeOut(p);
      drawText(ctx, "Step 4：底が違うときは「底の変換公式」で新しい底 c に揃える", 360, 32, P.green, 16, "center", 800);
      roundRect(ctx, 96, 84, 528, 118, 14);
      ctx.fillStyle = P.panel; ctx.fill(); ctx.strokeStyle = P.amber; ctx.lineWidth = 2; ctx.stroke();
      drawText(ctx, "logₐ b", 196, 142, P.blue, 28);
      drawArrow(ctx, 258, 142, 308, 142, P.green, 3, a);
      drawText(ctx, "log_c b  （元の真数が分子）", 464, 118, P.green, 17, "center", 800, a);
      ctx.strokeStyle = P.text; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(334, 142); ctx.lineTo(594, 142); ctx.stroke();
      drawText(ctx, "log_c a  （元の底が分母）", 464, 168, P.amber, 17, "center", 800, a);
      drawPill(ctx, "例：log₄ 8 = log₂ 8 / log₂ 4 = 3 / 2", 360, 256, P.cyan, P.cyanFill, P.cyan, a, 16);
      return;
    }

    // 導入・Step 1 (stepIdx <= 0): 逆関数反射グラフ＋言い換え
    const ox = 225, oy = 225, sc = 28;
    const refP = easeOut(sub(p, 0.15, 0.92));

    drawText(ctx, "Step 1：logₐ M ＝「a を何乗したら M になる？」（y = 2ˣ の逆操作）", 360, 28, P.green, 15, "center", 800);
    drawAxes(ctx, ox, oy, -120, 170, -165, 78, "x", "y");

    ctx.save();
    ctx.strokeStyle = P.muted; ctx.setLineDash([5, 5]); ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(ox - 70, oy + 70); ctx.lineTo(ox + 150, oy - 150); ctx.stroke();
    ctx.restore();
    drawText(ctx, "y = x", ox + 150, oy - 158, P.muted, 12);

    ctx.strokeStyle = P.blue; ctx.lineWidth = 2.8;
    ctx.beginPath();
    for (let x = -3.5; x <= 2.5; x += 0.08) {
      const sx = ox + x * sc, sy = oy - Math.pow(2, x) * sc;
      if (x === -3.5) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
    }
    ctx.stroke();
    drawText(ctx, "y = 2ˣ", ox + 2.2 * sc + 26, oy - 4.8 * sc, P.blue, 14);

    if (refP > 0.05) {
      ctx.save(); ctx.globalAlpha = refP; ctx.strokeStyle = P.green; ctx.lineWidth = 2.8;
      ctx.beginPath();
      for (let x = 0.14; x <= 5.6; x += 0.08) {
        const sx = ox + x * sc, sy = oy - Math.log2(x) * sc;
        if (x === 0.14) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
      }
      ctx.stroke();
      drawText(ctx, "y = log₂ x", ox + 4.9 * sc, oy - 2.7 * sc, P.green, 14);
      ctx.restore();
    }

    const px = ox + lerp(2, 4, refP) * sc;
    const py = oy - lerp(4, 2, refP) * sc;
    drawGlowDot(ctx, ox + 2 * sc, oy - 4 * sc, 5, P.blue);
    drawGlowDot(ctx, px, py, 5.5, P.green);

    roundRect(ctx, 438, 76, 250, 198, 12);
    ctx.fillStyle = P.panel; ctx.fill(); ctx.strokeStyle = P.panelBorder; ctx.stroke();
    drawText(ctx, "2³ = 8", 563, 118, P.blue, 24);
    drawText(ctx, "⇅  言い換え", 563, 158, P.amber, 14);
    drawText(ctx, "log₂ 8 = 3", 563, 198, P.green, 24);
    drawText(ctx, "「2 を何乗したら 8？」", 563, 242, P.muted, 13);
  }

  // =========================================================================
  // 13. 微分（全3ステップ完全連動：割線→接線 / べき関数公式 / 増減と極値）
  // =========================================================================
  function animDerivativeLimit(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { stepIdx, p } = st;

    // Step 2 (stepIdx === 1): (xⁿ)' = n xⁿ⁻¹ べき関数の微分公式
    if (stepIdx === 1) {
      drawText(ctx, "Step 2：べき関数の公式 (xⁿ)' = n xⁿ⁻¹ — 肩の数を前に出し、次数を 1 下げる", 360, 30, P.green, 15, "center", 800);
      const exs = [
        ["(x³)'", "3x²", "3 を前へ、3−1=2 乗", P.blue, P.blueFill],
        ["(5x²)'", "10x", "5×2=10、次数 2→1", P.purple, P.purpleFill],
        ["(4x)'", "4", "一次の係数が残る", P.cyan, P.cyanFill],
        ["(7)'", "0", "定数は傾き 0 で消える", P.amber, P.amberFill]
      ];
      exs.forEach((e, i) => {
        const y = 84 + i * 58;
        const a = easeOut(sub(p, i * 0.16, 0.36 + i * 0.16));
        ctx.save(); ctx.globalAlpha = a;
        roundRect(ctx, 84, y - 20, 124, 40, 8);
        ctx.fillStyle = e[4]; ctx.fill(); ctx.strokeStyle = e[3]; ctx.lineWidth = 2; ctx.stroke();
        drawText(ctx, e[0], 146, y, P.text, 17);
        drawArrow(ctx, 218, y, 266, y, P.green, 2.5, 1);
        roundRect(ctx, 276, y - 20, 118, 40, 8);
        ctx.fillStyle = P.greenFill; ctx.fill(); ctx.strokeStyle = P.green; ctx.stroke();
        drawText(ctx, e[1], 335, y, P.green, 18);
        drawText(ctx, e[2], 418, y, P.muted, 14, "left");
        ctx.restore();
      });
      return;
    }

    // Step 3+ (stepIdx >= 2): f'(x) の符号とグラフの増減・極値
    if (stepIdx >= 2) {
      const scan = easeInOut(stepIdx === 2 ? p : 1);
      const ox = 110, oy = 186;
      drawText(ctx, "Step 3：f'(x)＞0 で増加、f'(x)＜0 で減少、f'(x)＝0 が山・谷（極値）の候補", 360, 28, P.green, 14.5, "center", 800);
      drawAxes(ctx, ox, oy, -30, 520, -120, 110, "x", "y");

      const fn = (t) => 70 * Math.sin(t * Math.PI * 1.45 - 0.3);
      const dfn = (t) => 70 * Math.PI * 1.45 * Math.cos(t * Math.PI * 1.45 - 0.3);
      ctx.strokeStyle = P.blue; ctx.lineWidth = 3;
      ctx.beginPath();
      for (let i = 0; i <= 100; i++) {
        const t = i / 100;
        const px = ox + 30 + t * 440, py = oy - fn(t);
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // 移動する接点と接線
      const px = ox + 30 + scan * 440, py = oy - fn(scan);
      const sl = dfn(scan) / 440;
      const col = Math.abs(sl) < 0.08 ? P.amber : sl > 0 ? P.green : P.rose;
      ctx.strokeStyle = col; ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(px - 52, py + sl * 52);
      ctx.lineTo(px + 52, py - sl * 52);
      ctx.stroke();
      drawGlowDot(ctx, px, py, 6, col);

      const label = Math.abs(sl) < 0.08 ? "f'(x) = 0（極値：水平）" : sl > 0 ? "f'(x) ＞ 0（右上がり・増加）" : "f'(x) ＜ 0（右下がり・減少）";
      drawPill(ctx, label, 360, 304, col, sl > 0 ? P.greenFill : Math.abs(sl) < 0.08 ? P.amberFill : P.roseFill, col, 1, 15);
      return;
    }

    // 導入・Step 1 (stepIdx <= 0): 割線から接線へ h → 0 で完全に収束させる
    const ox = 150, oy = 272, sx = 115, sy = 42;
    const f = (x) => 0.45 * x * x;
    const h = stepIdx < 0 ? 1.4 : lerp(1.75, 0.03, easeInOut(p));
    const a = 1.0, fa = f(a), fah = f(a + h), slope = (fah - fa) / h;

    drawText(ctx, "Step 1：2 点を結ぶ割線で h → 0 とすると、傾きが接線 f'(a) へ収束する", 360, 28, P.green, 15, "center", 800);
    drawAxes(ctx, ox, oy, -70, 330, -220, 32, "x", "y");

    ctx.strokeStyle = P.blue; ctx.lineWidth = 2.8;
    ctx.beginPath();
    for (let x = -0.5; x <= 3.1; x += 0.05) {
      const px = ox + x * sx, py = oy - f(x) * sy;
      if (x === -0.5) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();

    const lineColor = h < 0.25 ? P.green : P.amber;
    ctx.strokeStyle = lineColor; ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(ox - 0.3 * sx, oy - (fa + slope * (-0.3 - a)) * sy);
    ctx.lineTo(ox + 3.0 * sx, oy - (fa + slope * (3.0 - a)) * sy);
    ctx.stroke();

    const p1x = ox + a * sx, p1y = oy - fa * sy;
    const p2x = ox + (a + h) * sx, p2y = oy - fah * sy;
    if (h > 0.12) {
      ctx.save(); ctx.strokeStyle = P.cyan; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(p1x, p1y); ctx.lineTo(p2x, p1y); ctx.lineTo(p2x, p2y); ctx.stroke();
      ctx.restore();
      drawText(ctx, `h = ${h.toFixed(2)}`, (p1x + p2x) / 2, p1y + 16, P.cyan, 13);
      drawText(ctx, "Δy", p2x + 18, (p1y + p2y) / 2, P.purple, 13);
    }

    drawGlowDot(ctx, p1x, p1y, 5.5, P.green);
    drawGlowDot(ctx, p2x, p2y, 5.5, P.amber);

    roundRect(ctx, 488, 72, 206, 178, 12);
    ctx.fillStyle = P.panel; ctx.fill(); ctx.strokeStyle = P.panelBorder; ctx.stroke();
    drawText(ctx, `幅 h = ${h.toFixed(2)}`, 591, 108, P.cyan, 16);
    drawText(ctx, `傾き Δy/h = ${slope.toFixed(2)}`, 591, 148, lineColor, 16);
    drawPill(ctx, h < 0.25 ? "接線の傾き f'(a)！" : "割線の傾き", 591, 204, lineColor, h < 0.25 ? P.greenFill : P.amberFill, lineColor, 1, 14);
  }

  // =========================================================================
  // 14. 定積分・区分求積法（全3ステップ完全連動：区分求積 → [F(x)]ₐᵇ → 上−下の面積）
  // =========================================================================
  function animIntegralRiemann(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { stepIdx, p } = st;

    // Step 3+ (stepIdx >= 2): x軸より下の負の面積 → 「上 − 下」で積分
    if (stepIdx >= 2) {
      const reveal = easeOut(stepIdx === 2 ? p : 1);
      const ox = 110, oy = 186;
      drawText(ctx, "Step 3：x 軸より下は負になる → 面積は必ず「(上の式) − (下の式)」を積分", 360, 28, P.green, 14.5, "center", 800);
      drawAxes(ctx, ox, oy, -30, 500, -120, 110, "x", "y");

      const f1 = (x) => 78 * Math.sin((x / 380) * Math.PI * 2);
      const endX = 380 * reveal;
      // 正の領域（上）と負の領域（下）を色分け塗り
      for (let x = 0; x < endX; x += 3) {
        const y = f1(x);
        ctx.fillStyle = y >= 0 ? P.greenFill : P.roseFill;
        ctx.fillRect(ox + 20 + x, y >= 0 ? oy - y : oy, 3, Math.abs(y));
      }
      ctx.strokeStyle = P.blue; ctx.lineWidth = 3;
      ctx.beginPath();
      for (let x = 0; x <= 380; x += 3) {
        const px = ox + 20 + x, py = oy - f1(x);
        if (x === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();

      drawText(ctx, "＋（x軸より上）", ox + 115, oy - 42, P.green, 14);
      drawText(ctx, "−（x軸より下）", ox + 305, oy + 46, P.rose, 14);
      drawPill(ctx, "面積 S = ∫ { (上のグラフ) − (下のグラフ) } dx", 360, 304, P.amber, P.amberFill, P.amber, 1, 14);
      return;
    }

    // 導入 / Step 1 (<=0): n = 4→8→16→32→64 の区分求積 / Step 2 (===1): F(b) − F(a) の3手順
    const ox = 115, oy = 272, sx = 320, sy = 185;
    const f = (x) => 0.15 + 0.78 * x * x;

    const counts = [4, 8, 16, 32, 64];
    const n = stepIdx === 1
      ? 64
      : counts[Math.min(counts.length - 1, Math.floor(clamp01(p) * counts.length))];

    const headTxt = stepIdx === 1
      ? "Step 2：定積分 ∫ₐᵇ f(x)dx ＝ ①原始関数 F(x) → ②[F(x)]ₐᵇ → ③F(b) − F(a)"
      : "Step 1：細い長方形を無限に増やして足した極限が定積分 ∫f(x)dx";
    drawText(ctx, headTxt, 360, 28, P.green, 14.5, "center", 800);
    drawAxes(ctx, ox, oy, -30, sx + 55, -sy - 30, 26, "x", "y");

    let areaSum = 0;
    const dx = 1 / n;
    for (let k = 1; k <= n; k++) {
      const x = k * dx;
      const y = f(x);
      areaSum += y * dx;
      const rx = ox + (x - dx) * sx;
      const rw = dx * sx;
      const rh = y * sy;
      ctx.fillStyle = P.greenFill;
      ctx.fillRect(rx, oy - rh, rw, rh);
      if (n <= 32) {
        ctx.strokeStyle = P.green;
        ctx.lineWidth = n <= 16 ? 1.4 : 0.8;
        ctx.strokeRect(rx, oy - rh, rw, rh);
      }
    }

    ctx.strokeStyle = P.blue; ctx.lineWidth = 3;
    ctx.beginPath();
    for (let i = 0; i <= 80; i++) {
      const x = i / 80;
      const px = ox + x * sx, py = oy - f(x) * sy;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();

    drawText(ctx, "a", ox, oy + 18, P.amber, 14);
    drawText(ctx, "b", ox + sx, oy + 18, P.amber, 14);

    roundRect(ctx, 480, 74, 214, 184, 12);
    ctx.fillStyle = P.panel; ctx.fill(); ctx.strokeStyle = P.panelBorder; ctx.stroke();
    if (stepIdx === 1) {
      drawText(ctx, "① 原始関数 F(x)", 587, 108, P.cyan, 14);
      drawText(ctx, "② [ F(x) ]ₐᵇ", 587, 146, P.amber, 16);
      drawText(ctx, "③ F(b) − F(a)", 587, 184, P.green, 17);
      drawPill(ctx, "上端 − 下端 で面積！", 587, 228, P.green, P.greenFill, P.green, 1, 13);
    } else {
      drawText(ctx, `分割数 n = ${n}`, 587, 110, P.cyan, 18);
      drawText(ctx, `長方形の和 ≈ ${areaSum.toFixed(3)}`, 587, 150, P.green, 15);
      drawText(ctx, `真の面積 = 0.410`, 587, 184, P.amber, 14);
      drawPill(ctx, "n → ∞ で ∫f(x)dx", 587, 226, P.green, P.greenFill, P.green, 1, 13);
    }
  }

  // =========================================================================
  // 15. 面積の 1/6 公式
  // =========================================================================
  function animAreaOneSixth(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { totalP } = st;
    const ox = 100, oy = 250;
    const reveal = easeOut(clamp01(totalP * 1.4));

    drawText(ctx, "放物線と直線の交点 α, β の間を囲む面積は |a|/6 · (β − α)³", 360, 30, P.green, 16, "center", 800);
    drawAxes(ctx, ox, oy, -30, 530, -190, 40, "x", "y");

    // 曲線 y = 0.004 (x - 240)^2 - 60, 直線との交点
    const fnP = (x) => 0.0042 * (x - 230) * (x - 230) - 95;
    const fnL = (x) => -0.14 * (x - 230) - 18;
    const alphaX = 112, betaX = 315;

    // 囲まれた領域を左から右へ塗りつぶし
    const curEnd = lerp(alphaX, betaX, reveal);
    ctx.fillStyle = P.greenFill;
    ctx.beginPath();
    for (let x = alphaX; x <= curEnd; x += 2) {
      if (x === alphaX) ctx.moveTo(ox + x, oy - fnL(x));
      else ctx.lineTo(ox + x, oy - fnL(x));
    }
    for (let x = curEnd; x >= alphaX; x -= 2) {
      ctx.lineTo(ox + x, oy - fnP(x));
    }
    ctx.closePath();
    ctx.fill();

    // 放物線
    ctx.strokeStyle = P.blue;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    for (let x = 40; x <= 420; x += 4) {
      const px = ox + x, py = oy - fnP(x);
      if (x === 40) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // 直線
    ctx.strokeStyle = P.purple;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(ox + 40, oy - fnL(40));
    ctx.lineTo(ox + 410, oy - fnL(410));
    ctx.stroke();

    // 交点 α, β
    drawGlowDot(ctx, ox + alphaX, oy - fnL(alphaX), 5.5, P.amber);
    drawGlowDot(ctx, ox + betaX, oy - fnL(betaX), 5.5, P.amber);
    drawText(ctx, "α", ox + alphaX, oy + 18, P.amber, 16);
    drawText(ctx, "β", ox + betaX, oy + 18, P.amber, 16);
    drawPill(ctx, "S = |a|/6 · (β − α)³", 550, 142, P.green, P.greenFill, P.green, 1, 17);
  }

  // =========================================================================
  // 16. ベクトルの内積と正射影（角度 θ による符号変化）
  // =========================================================================
  function animDotProduct(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const ox = 230, oy = 215;
    const lenA = 165, lenB = 135;
    const theta = lerp(0.18, Math.PI * 0.78, easeInOut(clamp01(st.totalP * 1.05)));

    drawText(ctx, "内積 a·b ＝ |a| ×（b の影 |b|cos θ）— 90° でちょうど 0！", 360, 30, P.green, 16, "center", 800);

    // a ベクトル（水平右）
    drawArrow(ctx, ox, oy, ox + lenA, oy, P.blue, 3.2, 1);
    drawText(ctx, "a", ox + lenA + 16, oy, P.blue, 18);

    // b ベクトル（角度 θ）
    const bx = ox + lenB * Math.cos(theta);
    const by = oy - lenB * Math.sin(theta);
    drawArrow(ctx, ox, oy, bx, by, P.purple, 3.2, 1);
    drawText(ctx, "b", bx + 12, by - 12, P.purple, 18);

    // 垂線と正射影（影）
    ctx.save();
    ctx.strokeStyle = P.muted;
    ctx.setLineDash([5, 4]);
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(bx, oy);
    ctx.stroke();
    ctx.restore();

    const cosT = Math.cos(theta);
    const projColor = Math.abs(cosT) < 0.08 ? P.amber : cosT > 0 ? P.green : P.rose;
    ctx.strokeStyle = projColor;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(ox, oy + 7);
    ctx.lineTo(bx, oy + 7);
    ctx.stroke();
    drawText(ctx, "|b|cos θ", (ox + bx) / 2, oy + 26, projColor, 14);

    // 角度弧
    ctx.strokeStyle = P.amber;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(ox, oy, 34, 0, -theta, true);
    ctx.stroke();
    const deg = Math.round((theta * 180) / Math.PI);
    drawText(ctx, `${deg}°`, ox + 46 * Math.cos(theta / 2), oy - 46 * Math.sin(theta / 2), P.amber, 14);

    // 右パネル
    roundRect(ctx, 456, 76, 232, 188, 12);
    ctx.fillStyle = P.panel;
    ctx.fill();
    ctx.strokeStyle = P.panelBorder;
    ctx.stroke();
    drawText(ctx, `なす角 θ = ${deg}°`, 572, 112, P.amber, 17);
    drawText(ctx, `cos θ = ${cosT.toFixed(2)}`, 572, 150, projColor, 17);
    const status = Math.abs(cosT) < 0.08 ? "垂直！ a·b = 0" : cosT > 0 ? "鋭角 → 内積 > 0" : "鈍角 → 内積 < 0";
    drawPill(ctx, status, 572, 210, projColor, cosT >= 0 ? P.greenFill : P.roseFill, projColor, 1, 15);
  }

  // =========================================================================
  // 17. 複素数平面・極形式の回転とド・モアブル
  // =========================================================================
  function animComplexRotation(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const cx = 235, cy = 182, sc = 76;
    const power = lerp(1, 4, easeInOut(clamp01(st.totalP * 1.1)));
    const baseAng = Math.PI / 5; // 36°
    const baseR = 1.12;

    drawText(ctx, "複素数を掛けると「絶対値は掛け算・偏角は足し算（回転）」", 360, 28, P.green, 16, "center", 800);
    drawAxes(ctx, cx, cy, -160, 165, -135, 125, "Re（実軸）", "Im（虚軸）");

    // 単位円
    ctx.strokeStyle = P.dim;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(cx, cy, sc, 0, Math.PI * 2);
    ctx.stroke();

    // z, z², z³, z⁴ の軌跡
    const maxK = Math.floor(power);
    for (let k = 1; k <= 4; k++) {
      if (k > power + 0.01) break;
      const r = Math.pow(baseR, k) * sc;
      const ang = k * baseAng;
      const px = cx + r * Math.cos(ang);
      const py = cy - r * Math.sin(ang);
      drawArrow(ctx, cx, cy, px, py, k === 1 ? P.blue : P.purple, 2, 1);
      drawGlowDot(ctx, px, py, 5, k === maxK ? P.green : P.purple);
      drawText(ctx, k === 1 ? "z" : `z${"²³⁴"[k - 2]}`, px + 14, py - 10, P.text, 14);
    }

    // 現在位置の滑らかな回転点
    const curR = Math.pow(baseR, power) * sc;
    const curAng = power * baseAng;
    const curX = cx + curR * Math.cos(curAng);
    const curY = cy - curR * Math.sin(curAng);
    drawGlowDot(ctx, curX, curY, 6.5, P.green);

    roundRect(ctx, 456, 84, 232, 178, 12);
    ctx.fillStyle = P.panel;
    ctx.fill();
    ctx.strokeStyle = P.panelBorder;
    ctx.stroke();
    drawText(ctx, "ド・モアブルの定理", 572, 118, P.amber, 16);
    drawText(ctx, "絶対値：r → rⁿ", 572, 158, P.blue, 15);
    drawText(ctx, "偏角：θ → nθ 回転", 572, 192, P.green, 15);
    drawPill(ctx, `現在 n ≈ ${power.toFixed(1)}`, 572, 234, P.purple, P.purpleFill, P.purple, 1, 13);
  }

  // =========================================================================
  // 18. 順列 P と組合せ C（順番の重複 r! で割る）
  // =========================================================================
  function animPermComb(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { stepIdx, p } = st;
    const groupP = stepIdx >= 1 ? easeInOut(stepIdx === 1 ? p : 1) : 0;

    drawText(ctx, "順列 ₃P₂ = 6 通りを「順番の違い 2! = 2」でまとめると組合せ ₃C₂ = 3 通り", 360, 30, P.green, 15, "center", 800);

    const pairs = [
      ["(A, B)", "(B, A)", "{A, B}", P.blue, P.blueFill],
      ["(A, C)", "(C, A)", "{A, C}", P.purple, P.purpleFill],
      ["(B, C)", "(C, B)", "{B, C}", P.amber, P.amberFill]
    ];

    for (let i = 0; i < 3; i++) {
      const y = 104 + i * 74;
      const x1 = lerp(175, 295, groupP);
      const x2 = lerp(315, 295, groupP);
      if (groupP < 0.85) {
        ctx.save();
        ctx.globalAlpha = 1 - sub(groupP, 0.4, 0.85);
        roundRect(ctx, x1 - 52, y - 22, 104, 44, 8);
        ctx.fillStyle = pairs[i][4];
        ctx.fill();
        ctx.strokeStyle = pairs[i][3];
        ctx.lineWidth = 2;
        ctx.stroke();
        drawText(ctx, pairs[i][0], x1, y, P.text, 16);

        roundRect(ctx, x2 - 52, y - 22, 104, 44, 8);
        ctx.fillStyle = pairs[i][4];
        ctx.fill();
        ctx.strokeStyle = pairs[i][3];
        ctx.stroke();
        drawText(ctx, pairs[i][1], x2, y, P.text, 16);
        ctx.restore();
      }

      if (groupP > 0.35) {
        const a = sub(groupP, 0.35, 0.9);
        roundRect(ctx, 240, y - 24, 114, 48, 24);
        ctx.save();
        ctx.globalAlpha = a;
        ctx.fillStyle = pairs[i][4];
        ctx.fill();
        ctx.strokeStyle = pairs[i][3];
        ctx.lineWidth = 2.4;
        ctx.stroke();
        ctx.restore();
        drawText(ctx, pairs[i][2], 297, y, P.text, 17, "center", 800, a);
      }
    }

    drawText(ctx, "順列 ₃P₂ = 3 × 2 = 6", 540, 128, P.blue, 17);
    drawText(ctx, "÷ 2! （並べ替えの重複）", 540, 168, P.rose, 15, "center", 700, 0.25 + 0.75 * groupP);
    drawPill(ctx, "組合せ ₃C₂ = ₃P₂ / 2! = 3", 540, 222, P.green, P.greenFill, P.green, 0.25 + 0.75 * groupP, 16);
  }

  // =========================================================================
  // 19. 二項定理（パスカルの三角形の生成）
  // =========================================================================
  function animBinomialPascal(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const rows = [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1]];
    const visibleRows = Math.min(rows.length, Math.max(2, Math.ceil(st.totalP * rows.length * 1.15)));

    drawText(ctx, "(a + b)ⁿ の係数 ₙCᵣ はパスカルの三角形で次々に決まる", 360, 28, P.green, 16, "center", 800);

    for (let r = 0; r < visibleRows; r++) {
      const y = 78 + r * 54;
      const row = rows[r];
      const sp = 68;
      const startX = 285 - ((row.length - 1) * sp) / 2;
      drawText(ctx, `n = ${r}`, 72, y, P.muted, 14);
      for (let c = 0; c < row.length; c++) {
        const x = startX + c * sp;
        const isLast = r === visibleRows - 1;
        roundRect(ctx, x - 22, y - 18, 44, 36, 8);
        ctx.fillStyle = isLast ? P.greenFill : P.blueFill;
        ctx.fill();
        ctx.strokeStyle = isLast ? P.green : P.blue;
        ctx.lineWidth = 1.8;
        ctx.stroke();
        drawText(ctx, `${row[c]}`, x, y, P.text, 16);
      }
    }

    drawPill(ctx, "一般項：ₙCᵣ aⁿ⁻ʳ bʳ", 585, 165, P.amber, P.amberFill, P.amber, 1, 15);
    drawText(ctx, "上の 2 数の和 ＝ 下の数", 585, 210, P.muted, 13);
  }

  // =========================================================================
  // 20. 正規分布の標準化 N(m, σ²) → N(0, 1)
  // =========================================================================
  function animNormalStandardize(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const morph = easeInOut(clamp01((st.totalP - 0.15) / 0.7));
    const ox = 360, oy = 258;

    drawText(ctx, "平均 m を 0 へ平行移動し、幅 σ で割って標準正規分布 N(0, 1) へ", 360, 30, P.green, 15, "center", 800);
    drawArrow(ctx, 70, oy, 650, oy, P.axis, 1.8, 1);
    drawArrow(ctx, ox, oy + 20, ox, 66, P.axis, 1.5, 1);

    const mu = lerp(110, 0, morph);
    const sig = lerp(85, 56, morph);
    const peak = lerp(115, 160, morph);

    // ±1σ の塗りつぶし
    ctx.fillStyle = morph > 0.6 ? P.greenFill : P.blueFill;
    ctx.beginPath();
    ctx.moveTo(ox + mu - sig, oy);
    for (let x = mu - sig; x <= mu + sig; x += 2) {
      const y = peak * Math.exp(-0.5 * Math.pow((x - mu) / sig, 2));
      ctx.lineTo(ox + x, oy - y);
    }
    ctx.lineTo(ox + mu + sig, oy);
    ctx.closePath();
    ctx.fill();

    // ベルカーブ
    ctx.strokeStyle = morph > 0.6 ? P.green : P.blue;
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let x = -270; x <= 270; x += 3) {
      const y = peak * Math.exp(-0.5 * Math.pow((x - mu) / sig, 2));
      if (x === -270) ctx.moveTo(ox + x, oy - y);
      else ctx.lineTo(ox + x, oy - y);
    }
    ctx.stroke();

    drawText(ctx, morph > 0.6 ? "0" : "m", ox + mu, oy + 18, P.amber, 15);
    drawText(ctx, morph > 0.6 ? "+1" : "m+σ", ox + mu + sig, oy + 18, P.cyan, 13);
    drawText(ctx, morph > 0.6 ? "−1" : "m−σ", ox + mu - sig, oy + 18, P.cyan, 13);
    drawPill(ctx, "Z = (X − m) / σ  〜  N(0, 1)", 360, 304, P.green, P.greenFill, P.green, 1, 15);
  }

  // =========================================================================
  // 21. 極限 lim (sin x / x) = 1（面積のはさみうち）
  // =========================================================================
  function animTrigLimitZero(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const cx = 135, cy = 258, R = 175;
    const xAng = lerp(0.95, 0.22, easeInOut(clamp01(st.totalP * 1.1)));

    drawText(ctx, "小三角形 ＜ 扇形 ＜ 大三角形（はさみうちで sin x / x → 1）", 360, 28, P.green, 15, "center", 800);

    const ax = cx + R, ay = cy;
    const px = cx + R * Math.cos(xAng), py = cy - R * Math.sin(xAng);
    const tx = cx + R, ty = cy - R * Math.tan(xAng);

    // 外側の直角三角形 (1/2 tan x)
    ctx.fillStyle = P.purpleFill;
    ctx.strokeStyle = P.purple;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(ax, ay);
    ctx.lineTo(tx, Math.max(50, ty));
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 扇形 (1/2 x)
    ctx.fillStyle = P.amberFill;
    ctx.strokeStyle = P.amber;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, R, 0, -xAng, true);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 内側の三角形 (1/2 sin x)
    ctx.fillStyle = P.blueFill;
    ctx.strokeStyle = P.blue;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(ax, ay);
    ctx.lineTo(px, py);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    const ratio = Math.sin(xAng) / xAng;
    const cosX = Math.cos(xAng);
    roundRect(ctx, 435, 78, 250, 185, 12);
    ctx.fillStyle = P.panel;
    ctx.fill();
    ctx.strokeStyle = P.panelBorder;
    ctx.stroke();
    drawText(ctx, `x = ${xAng.toFixed(2)} rad`, 560, 110, P.amber, 16);
    drawText(ctx, `cos x = ${cosX.toFixed(4)}`, 560, 146, P.blue, 15);
    drawText(ctx, `sin x / x = ${ratio.toFixed(4)}`, 560, 180, P.green, 17);
    drawPill(ctx, "cos x < sin x / x < 1  ⇒  1", 560, 228, P.green, P.greenFill, P.green, 1, 13);
  }

  // =========================================================================
  // 22. 円周角の定理（円周上を動いても角度 θ 一定）
  // =========================================================================
  function animInscribedAngle(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const cx = 250, cy = 182, R = 108;
    const angA = 2.45, angB = 0.65;
    const angP = lerp(-2.4, -0.7, easeInOut(clamp01(st.totalP * 1.1)));

    drawText(ctx, "弧 AB に対する円周角 ∠APB は常に中心角 ∠AOB の半分！", 360, 30, P.green, 16, "center", 800);

    ctx.strokeStyle = P.muted;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.stroke();

    const ax = cx + R * Math.cos(angA), ay = cy + R * Math.sin(angA);
    const bx = cx + R * Math.cos(angB), by = cy + R * Math.sin(angB);
    const px = cx + R * Math.cos(angP), py = cy + R * Math.sin(angP);

    // 弧 AB 強調
    ctx.strokeStyle = P.amber;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy, R, angB, angA);
    ctx.stroke();

    // 中心角
    ctx.strokeStyle = P.purple;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(cx, cy);
    ctx.lineTo(bx, by);
    ctx.stroke();

    // 円周角
    ctx.strokeStyle = P.green;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(px, py);
    ctx.lineTo(bx, by);
    ctx.stroke();

    drawGlowDot(ctx, cx, cy, 4.5, P.purple);
    drawGlowDot(ctx, px, py, 6, P.green);
    drawText(ctx, "O (2θ)", cx, cy - 16, P.purple, 14);
    drawText(ctx, "P (θ)", px, py - 18, P.green, 15);
    drawText(ctx, "A", ax - 16, ay + 8, P.amber, 15);
    drawText(ctx, "B", bx + 16, by + 8, P.amber, 15);

    drawPill(ctx, "∠APB = ½ ∠AOB （どこでも一定）", 545, 180, P.green, P.greenFill, P.green, 1, 15);
  }

  // =========================================================================
  // 23. 物理：等加速度直線運動（上の台車と下の v-t グラフ面積が完全連動）
  // =========================================================================
  function animUniformAccel(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const t = clamp01(st.totalP * 1.1);
    const v0 = 0.32, a = 0.58;
    const xPos = v0 * t + 0.5 * a * t * t; // 0 .. 0.61

    drawText(ctx, "v-t グラフの面積（長方形 v₀t ＋ 三角形 ½at²）が進んだ距離 x！", 360, 26, P.blue, 15, "center", 800);

    // 上部：物体の運動トラック
    const trX = 95, trW = 530, trY = 74;
    ctx.strokeStyle = P.dim;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(trX, trY + 14);
    ctx.lineTo(trX + trW, trY + 14);
    ctx.stroke();
    const ballX = trX + (xPos / 0.65) * (trW - 30);
    roundRect(ctx, ballX - 18, trY - 12, 36, 24, 6);
    ctx.fillStyle = P.cyanFill;
    ctx.fill();
    ctx.strokeStyle = P.cyan;
    ctx.lineWidth = 2;
    ctx.stroke();
    drawArrow(ctx, ballX + 18, trY, ballX + 18 + (v0 + a * t) * 70, trY, P.amber, 2.4, 1);

    // 下部：v-t グラフ
    const ox = 110, oy = 278, gw = 310, gh = 148;
    drawAxes(ctx, ox, oy, -12, gw + 24, -gh - 18, 16, "t", "v");

    const curX = ox + t * gw;
    const yV0 = oy - v0 * gh;
    const yVt = oy - (v0 + a * t) * gh;

    // 長方形 v₀ t
    ctx.fillStyle = P.blueFill;
    ctx.fillRect(ox, yV0, curX - ox, oy - yV0);
    // 三角形 ½ a t²
    ctx.fillStyle = P.greenFill;
    ctx.beginPath();
    ctx.moveTo(ox, yV0);
    ctx.lineTo(curX, yV0);
    ctx.lineTo(curX, yVt);
    ctx.closePath();
    ctx.fill();

    // 速度線
    ctx.strokeStyle = P.amber;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(ox, yV0);
    ctx.lineTo(curX, yVt);
    ctx.stroke();
    drawGlowDot(ctx, curX, yVt, 5, P.amber);

    drawText(ctx, "v₀", ox - 18, yV0, P.blue, 14);
    if (t > 0.25) {
      drawText(ctx, "v₀t", (ox + curX) / 2, (yV0 + oy) / 2, P.blue, 14);
      drawText(ctx, "½at²", ox + (curX - ox) * 0.68, yV0 - (yV0 - yVt) * 0.34, P.green, 14);
    }

    // 右側 3公式
    roundRect(ctx, 466, 126, 224, 162, 12);
    ctx.fillStyle = P.panel;
    ctx.fill();
    ctx.strokeStyle = P.panelBorder;
    ctx.stroke();
    drawText(ctx, "① v = v₀ + at", 578, 160, P.amber, 16);
    drawText(ctx, "② x = v₀t + ½at²", 578, 200, P.green, 16);
    drawText(ctx, "③ v² − v₀² = 2ax", 578, 240, P.purple, 15);
  }

  // =========================================================================
  // 24. 物理：斜方投射（水平等速 ＋ 鉛直投げ上げの合成）
  // =========================================================================
  function animProjectile(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const t = clamp01(st.totalP * 1.12);
    const ox = 95, oy = 270;
    const vx = 470, vy0 = 330, g = 330;

    drawText(ctx, "水平は「等速」、鉛直は「自由落下」— 2 方向を独立に分けて解く", 360, 28, P.blue, 15, "center", 800);
    drawAxes(ctx, ox, oy, -20, 540, -210, 22, "x（等速）", "y（重力）");

    // 放物線軌跡
    ctx.strokeStyle = P.green;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    const steps = 80;
    const maxI = Math.floor(t * steps);
    for (let i = 0; i <= maxI; i++) {
      const ti = i / steps;
      const px = ox + vx * ti;
      const py = oy - (vy0 * ti - 0.5 * g * ti * ti);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // 等時間間隔のストロボ点（水平は等間隔！）
    for (let k = 0; k <= 6; k++) {
      const tk = k / 6;
      if (tk > t) break;
      const px = ox + vx * tk;
      const py = oy - (vy0 * tk - 0.5 * g * tk * tk);
      drawGlowDot(ctx, px, oy, 3.5, P.blue);
      drawGlowDot(ctx, ox, py, 3.5, P.purple);
    }

    const cx = ox + vx * t;
    const cy = oy - (vy0 * t - 0.5 * g * t * t);
    const curVy = vy0 - g * t;
    drawArrow(ctx, cx, cy, cx + 52, cy, P.blue, 2.2, 1);
    drawArrow(ctx, cx, cy, cx, cy - curVy * 0.16, P.purple, 2.2, 1);
    drawGlowDot(ctx, cx, cy, 6.5, P.green);

    drawText(ctx, "vx = v₀cosθ（一定）", 545, 92, P.blue, 14);
    drawText(ctx, "vy = v₀sinθ − gt", 545, 122, P.purple, 14);
  }

  // =========================================================================
  // 25. 物理：等速円運動と単振動（正射影）
  // =========================================================================
  function animCircularSHM(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const cx = 168, cy = 182, R = 84;
    const omegaT = st.totalP * Math.PI * 2.5;
    const px = cx + R * Math.cos(omegaT);
    const py = cy - R * Math.sin(omegaT);

    drawText(ctx, "等速円運動の「真横からの影」が単振動（ばね振り子）になる", 360, 28, P.blue, 15, "center", 800);

    // 円軌道
    ctx.strokeStyle = P.blue;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.stroke();

    // 向心加速度矢印（中心向き）
    drawArrow(ctx, px, py, lerp(px, cx, 0.5), lerp(py, cy, 0.5), P.rose, 2.4, 1);
    drawGlowDot(ctx, px, py, 6, P.cyan);

    // ばねと単振動おもりを右側に連動描画
    const spX = 335;
    ctx.strokeStyle = P.muted;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(spX, py);
    ctx.stroke();
    ctx.setLineDash([]);

    // ジグザグばね
    ctx.strokeStyle = P.amber;
    ctx.lineWidth = 2;
    ctx.beginPath();
    const topY = 66;
    ctx.moveTo(spX, topY);
    const coils = 8;
    for (let i = 1; i <= coils; i++) {
      const y = lerp(topY, py - 12, i / coils);
      const x = spX + (i === coils ? 0 : (i % 2 === 0 ? -12 : 12));
      ctx.lineTo(x, y);
    }
    ctx.stroke();
    roundRect(ctx, spX - 18, py - 12, 36, 24, 5);
    ctx.fillStyle = P.greenFill;
    ctx.fill();
    ctx.strokeStyle = P.green;
    ctx.lineWidth = 2.2;
    ctx.stroke();

    // 右端に時間波形
    const wx = 415, ww = 250;
    drawArrow(ctx, wx, cy, wx + ww, cy, P.axis, 1.5, 1);
    ctx.strokeStyle = P.green;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (let i = 0; i <= 80; i++) {
      const u = i / 80;
      const x = wx + u * ww;
      const y = cy - R * Math.sin(omegaT - u * Math.PI * 2);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    drawPill(ctx, "x = A sin(ωt)   /   a = −ω²x", 540, 300, P.green, P.greenFill, P.green, 1, 14);
  }

  // =========================================================================
  // 26. 物理：進行波（v = fλ）と媒質の上下振動
  // =========================================================================
  function animWaveSpeed(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const ox = 72, oy = 182, gw = 576, amp = 64, lam = 160;
    const phase = st.totalP * Math.PI * 4;

    drawText(ctx, "波は右へ速さ v = fλ で進むが、媒質の点（赤）はその場で上下するだけ", 360, 28, P.blue, 15, "center", 800);
    drawArrow(ctx, ox - 12, oy, ox + gw + 18, oy, P.axis, 1.6, 1);

    ctx.strokeStyle = P.cyan;
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let x = 0; x <= gw; x += 3) {
      const y = oy - amp * Math.sin((2 * Math.PI * x) / lam - phase);
      if (x === 0) ctx.moveTo(ox + x, y);
      else ctx.lineTo(ox + x, y);
    }
    ctx.stroke();

    // 固定位置 x0 の媒質粒子（上下のみ）
    const x0 = 240;
    const y0 = oy - amp * Math.sin((2 * Math.PI * x0) / lam - phase);
    ctx.strokeStyle = P.rose;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(ox + x0, oy - amp - 12);
    ctx.lineTo(ox + x0, oy + amp + 12);
    ctx.stroke();
    ctx.setLineDash([]);
    drawGlowDot(ctx, ox + x0, y0, 7, P.rose);
    drawText(ctx, "媒質は上下振動", ox + x0, oy + amp + 28, P.rose, 13);

    // 波長 λ のブラケット（2つの山を追尾）
    const shiftX = ((phase / (2 * Math.PI)) * lam) % lam;
    const crest1 = ox + shiftX + lam * 0.25;
    const crest2 = crest1 + lam;
    if (crest2 < ox + gw) {
      drawArrow(ctx, crest1, oy - amp - 24, crest2, oy - amp - 24, P.amber, 2, 1);
      drawText(ctx, "1 波長 λ", (crest1 + crest2) / 2, oy - amp - 40, P.amber, 14);
    }
    drawPill(ctx, "v = fλ = λ / T", 580, 296, P.green, P.greenFill, P.green, 1, 16);
  }

  // =========================================================================
  // 27. 物理：定常波（左右の進行波の重ね合わせ）
  // =========================================================================
  function animStandingWave(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const ox = 85, oy = 180, gw = 550, lam = 220, amp = 42;
    const ph = st.totalP * Math.PI * 5;

    drawText(ctx, "同じ波が逆向きに重なると、動かない「節」と大きく揺れる「腹」ができる", 360, 28, P.blue, 15, "center", 800);
    drawArrow(ctx, ox - 10, oy, ox + gw + 16, oy, P.axis, 1.5, 1);

    // 右進行波（薄青）・左進行波（薄紫）
    const drawWave = (dir, col, width, scale = 1) => {
      ctx.strokeStyle = col;
      ctx.lineWidth = width;
      ctx.beginPath();
      for (let x = 0; x <= gw; x += 3) {
        const k = (2 * Math.PI * x) / lam;
        const y = dir === 0
          ? oy - 2 * amp * Math.sin(k) * Math.cos(ph)
          : oy - amp * Math.sin(k - dir * ph);
        if (x === 0) ctx.moveTo(ox + x, y);
        else ctx.lineTo(ox + x, y);
      }
      ctx.stroke();
    };

    ctx.save();
    ctx.globalAlpha = 0.45;
    drawWave(1, P.blue, 1.8);
    drawWave(-1, P.purple, 1.8);
    ctx.restore();
    drawWave(0, P.green, 3.2);

    // 節（Node）
    for (let m = 0; m <= 5; m++) {
      const nx = ox + m * (lam / 2);
      if (nx <= ox + gw + 2) {
        drawGlowDot(ctx, nx, oy, 5, P.rose);
        drawText(ctx, "節", nx, oy + 20, P.rose, 12);
      }
    }
    drawPill(ctx, "隣り合う節の間隔 = λ / 2", 360, 298, P.amber, P.amberFill, P.amber, 1, 14);
  }

  // =========================================================================
  // 28. 物理：ドップラー効果（移動音源の波面圧縮）
  // =========================================================================
  function animDoppler(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const t = st.totalP * 3.5;
    const vSound = 68, vSrc = 28;
    const srcX = 210 + vSrc * t;
    const srcY = 178;

    drawText(ctx, "音源が近づく前方は波長が縮み（高音）、後方は伸びる（低音）", 360, 28, P.blue, 15, "center", 800);

    for (let k = 0; k < 8; k++) {
      const emitT = k * 0.45;
      const age = t - emitT;
      if (age <= 0) continue;
      const cx = 210 + vSrc * emitT;
      const r = vSound * age;
      ctx.save();
      ctx.globalAlpha = clamp01(1 - age / 4.2);
      ctx.strokeStyle = P.cyan;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, srcY, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    drawGlowDot(ctx, srcX, srcY, 8, P.amber);
    drawArrow(ctx, srcX + 10, srcY, srcX + 44, srcY, P.amber, 2.4, 1);
    drawText(ctx, "音源 vs", srcX, srcY - 22, P.amber, 13);
    drawPill(ctx, "λ' 短い（高い音）", 570, 96, P.rose, P.roseFill, P.rose, 1, 13);
    drawPill(ctx, "λ' 長い（低い音）", 125, 96, P.blue, P.blueFill, P.blue, 1, 13);
    drawPill(ctx, "f' = { (V − v₀) / (V − vₛ) } f", 360, 302, P.green, P.greenFill, P.green, 1, 15);
  }

  // =========================================================================
  // 29. 物理：スネルの法則（光の屈折）
  // =========================================================================
  function animRefraction(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const midY = 175, midX = 330;
    const prog = easeOut(clamp01(st.totalP * 1.4));

    drawText(ctx, "媒質が変わると波の速さが変わり、進行方向が折れ曲がる（屈折）", 360, 28, P.blue, 15, "center", 800);

    // 水・ガラス領域（下半分）
    ctx.fillStyle = "rgba(56, 189, 248, 0.14)";
    ctx.fillRect(40, midY, 640, 135);
    ctx.strokeStyle = P.cyan;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(40, midY);
    ctx.lineTo(680, midY);
    ctx.stroke();

    // 法線
    ctx.strokeStyle = P.muted;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(midX, 58);
    ctx.lineTo(midX, 302);
    ctx.stroke();
    ctx.setLineDash([]);
    drawText(ctx, "法線", midX + 24, 68, P.muted, 12);

    // 入射光と屈折光
    const p1 = sub(prog, 0, 0.5);
    const p2 = sub(prog, 0.45, 1);
    drawArrow(ctx, 180, 68, midX, midY, P.amber, 3.2, p1);
    drawArrow(ctx, midX, midY, 412, 296, P.green, 3.2, p2);

    drawText(ctx, "空気（速い v₁, 屈折率 n₁）", 150, 146, P.text, 13);
    drawText(ctx, "水・ガラス（遅い v₂, 屈折率 n₂）", 160, 206, P.cyan, 13);
    drawText(ctx, "入射角 i", midX - 38, 128, P.amber, 14);
    drawText(ctx, "屈折角 r", midX + 34, 232, P.green, 14);
    drawPill(ctx, "n₁ sin i = n₂ sin r   (sin i / sin r = v₁ / v₂)", 538, 114, P.green, P.greenFill, P.green, 1, 13);
  }

  // =========================================================================
  // 30. 物理・化学：理想気体の状態方程式 PV = nRT（ピストン＋跳ねる分子）
  // =========================================================================
  function animIdealGas(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const t = st.time;
    const compress = 0.5 - 0.5 * Math.cos(st.totalP * Math.PI * 2);
    const cylX = 110, cylY = 82, cylH = 188;
    const pistonX = lerp(420, 285, compress);

    drawText(ctx, "体積 V を縮めると分子の壁への衝突頻度が増え、圧力 P が上がる", 360, 28, P.purple, 15, "center", 800);

    // シリンダー
    ctx.fillStyle = "rgba(96, 165, 250, 0.08)";
    ctx.fillRect(cylX, cylY, pistonX - cylX, cylH);
    ctx.strokeStyle = P.muted;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(450, cylY);
    ctx.lineTo(cylX, cylY);
    ctx.lineTo(cylX, cylY + cylH);
    ctx.lineTo(450, cylY + cylH);
    ctx.stroke();

    // ピストン
    roundRect(ctx, pistonX, cylY + 2, 22, cylH - 4, 4);
    ctx.fillStyle = P.amberFill;
    ctx.fill();
    ctx.strokeStyle = P.amber;
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // 決定的擬似乱数で分子 16 個を滑らかに反射運動させる
    const innerW = pistonX - cylX - 16;
    const innerH = cylH - 16;
    for (let i = 0; i < 16; i++) {
      const vx = 75 + (i * 37) % 65;
      const vy = 62 + (i * 53) % 58;
      const rawX = ((i * 43 + t * vx) % (innerW * 2));
      const rawY = ((i * 29 + t * vy) % (innerH * 2));
      const px = cylX + 8 + (rawX <= innerW ? rawX : innerW * 2 - rawX);
      const py = cylY + 8 + (rawY <= innerH ? rawY : innerH * 2 - rawY);
      drawGlowDot(ctx, px, py, 4.5, i % 2 === 0 ? P.cyan : P.blue);
    }

    const pRel = (420 - cylX) / (pistonX - cylX);
    roundRect(ctx, 480, 86, 206, 178, 12);
    ctx.fillStyle = P.panel;
    ctx.fill();
    ctx.strokeStyle = P.panelBorder;
    ctx.stroke();
    drawText(ctx, `体積 V: ${(1 / pRel).toFixed(2)} 倍`, 583, 122, P.cyan, 15);
    drawText(ctx, `圧力 P: ${pRel.toFixed(2)} 倍`, 583, 158, P.rose, 15);
    drawText(ctx, "P × V = 一定 (T 一定)", 583, 194, P.amber, 14);
    drawPill(ctx, "PV = nRT", 583, 236, P.green, P.greenFill, P.green, 1, 17);
  }

  // =========================================================================
  // 31. 化学：物質量（mol）の 3 方向換算ハブ
  // =========================================================================
  function animChemMol(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { stepIdx, p } = st;
    const cx = 360, cy = 186;
    const pulse = 1 + 0.05 * Math.sin(st.time * 4);

    drawText(ctx, "化学計算の司令塔「mol」— まず mol に直してから 3 方向へ換算！", 360, 28, P.purple, 15, "center", 800);

    const nodes = [
      { x: 140, y: 102, title: "質量 w [g]", sub: "× モル質量 M", color: P.amber, fill: P.amberFill, active: stepIdx >= 0 },
      { x: 580, y: 102, title: "気体体積 V [L]", sub: "× 22.4 L/mol", color: P.cyan, fill: P.cyanFill, active: stepIdx >= 1 },
      { x: 360, y: 298, title: "粒子数 N [個]", sub: "× 6.0×10²³", color: P.green, fill: P.greenFill, active: stepIdx >= 1 }
    ];

    for (const nd of nodes) {
      const a = nd.active ? 1 : 0.35;
      ctx.save();
      ctx.globalAlpha = a;
      drawArrow(ctx, cx, cy, lerp(cx, nd.x, 0.72), lerp(cy, nd.y, 0.72), nd.color, 2.4, 1);
      roundRect(ctx, nd.x - 96, nd.y - 26, 192, 52, 10);
      ctx.fillStyle = nd.fill;
      ctx.fill();
      ctx.strokeStyle = nd.color;
      ctx.lineWidth = 2;
      ctx.stroke();
      drawText(ctx, nd.title, nd.x, nd.y - 7, P.text, 15);
      drawText(ctx, nd.sub, nd.x, nd.y + 13, nd.color, 12);
      ctx.restore();
    }

    // 中央 mol ハブ
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, 48 * pulse, 0, Math.PI * 2);
    ctx.fillStyle = P.purpleFill;
    ctx.fill();
    ctx.strokeStyle = P.purple;
    ctx.lineWidth = 3;
    ctx.stroke();
    drawText(ctx, "物質量", cx, cy - 11, P.muted, 12);
    drawText(ctx, "n [mol]", cx, cy + 10, P.text, 19, "center", 800);
    ctx.restore();

    // 流れるドット
    const prog = (st.time * 0.7) % 1;
    for (const nd of nodes) {
      drawGlowDot(ctx, lerp(cx, nd.x, prog), lerp(cy, nd.y, prog), 4, nd.color);
    }
  }

  // =========================================================================
  // 32. 化学：中和滴定と pH（H⁺ + OH⁻ → H₂O）
  // =========================================================================
  function animChemNeutralization(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const t = clamp01(st.totalP * 1.1);
    const pairs = Math.floor(t * 4.5);

    drawText(ctx, "酸の H⁺ と塩基の OH⁻ が 1 : 1 で結びついて水 H₂O になる", 360, 28, P.purple, 15, "center", 800);

    // ビーカー
    const bx = 135, by = 115, bw = 210, bh = 165;
    const isNeutral = pairs >= 4;
    ctx.fillStyle = isNeutral ? "rgba(45, 212, 191, 0.16)" : "rgba(251, 113, 133, 0.16)";
    ctx.fillRect(bx + 4, by + 48, bw - 8, bh - 52);
    ctx.strokeStyle = P.muted;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(bx, by + bh);
    ctx.lineTo(bx + bw, by + bh);
    ctx.lineTo(bx + bw, by);
    ctx.stroke();

    // 4 組の H+ と OH-
    for (let i = 0; i < 4; i++) {
      const ix = bx + 36 + i * 46;
      const iy = by + 118;
      if (i < pairs) {
        drawPill(ctx, "H₂O", ix, iy, P.cyan, P.cyanFill, P.cyan, 1, 12);
      } else {
        drawPill(ctx, "H⁺", ix, iy, P.rose, P.roseFill, P.rose, 1, 12);
        // 上から降りてくる OH⁻
        if (i === pairs) {
          const drop = (t * 4.5) % 1;
          drawPill(ctx, "OH⁻", ix, lerp(68, iy - 22, easeInOut(drop)), P.blue, P.blueFill, P.blue, 1, 12);
        }
      }
    }

    // 右側 pH メーター
    const phVal = lerp(1.5, 7.0, Math.min(1, pairs / 4));
    roundRect(ctx, 415, 92, 248, 186, 12);
    ctx.fillStyle = P.panel;
    ctx.fill();
    ctx.strokeStyle = P.panelBorder;
    ctx.stroke();
    drawText(ctx, `現在の pH ≈ ${phVal.toFixed(1)}`, 539, 130, isNeutral ? P.teal : P.rose, 20);
    drawText(ctx, isNeutral ? "中和点！ [H⁺] = [OH⁻]" : "酸性（H⁺ が残っている）", 539, 170, P.text, 14);
    drawPill(ctx, "a c V = b c' V'", 539, 228, P.green, P.greenFill, P.green, 1, 16);
  }

  // =========================================================================
  // 33. 化学：化学平衡（正反応と逆反応の速度が一致）
  // =========================================================================
  function animChemEquilibrium(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const t = clamp01(st.totalP * 1.15);
    const eq = easeOut(t);

    drawText(ctx, "反応は止まっていない：正反応と逆反応の「速さ」がつり合う状態が平衡", 360, 28, P.purple, 15, "center", 800);

    roundRect(ctx, 90, 118, 150, 96, 12);
    ctx.fillStyle = P.blueFill;
    ctx.fill();
    ctx.strokeStyle = P.blue;
    ctx.lineWidth = 2.4;
    ctx.stroke();
    drawText(ctx, "反応物 A + B", 165, 166, P.text, 17);

    roundRect(ctx, 480, 118, 150, 96, 12);
    ctx.fillStyle = P.greenFill;
    ctx.fill();
    ctx.strokeStyle = P.green;
    ctx.lineWidth = 2.4;
    ctx.stroke();
    drawText(ctx, "生成物 C + D", 555, 166, P.text, 17);

    // 矢印の太さ・長さがつり合っていく
    const fwdW = lerp(5.5, 3.0, eq);
    const revW = lerp(0.8, 3.0, eq);
    drawArrow(ctx, 260, 146, 460, 146, P.amber, fwdW, 1);
    drawText(ctx, "正反応速度 v₁", 360, 126, P.amber, 13);
    drawArrow(ctx, 460, 188, 260, 188, P.purple, revW, 1);
    drawText(ctx, "逆反応速度 v₂", 360, 210, P.purple, 13);

    drawPill(ctx, eq > 0.7 ? "平衡成立！ v₁ = v₂（見かけの濃度一定）" : "正反応が速く、生成物が増加中…", 360, 284, P.green, P.greenFill, P.green, 1, 15);
  }

  // =========================================================================
  // 34. 情報Ⅰ：2進数・ビット重み (8, 4, 2, 1) と 16進数
  // =========================================================================
  function animBinaryBits(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const sampleNums = [5, 10, 13, 15];
    const num = sampleNums[Math.min(sampleNums.length - 1, Math.floor(st.totalP * sampleNums.length))];
    const weights = [8, 4, 2, 1];
    const hex = num.toString(16).toUpperCase();

    drawText(ctx, "2 進数 4 桁の重み「8, 4, 2, 1」＝ そのまま 16 進数 1 桁！", 360, 30, P.purple, 16, "center", 800);

    const startX = 116, bw = 88, gap = 18;
    const sumParts = [];
    for (let i = 0; i < 4; i++) {
      const bit = (num >> (3 - i)) & 1;
      const x = startX + i * (bw + gap);
      roundRect(ctx, x, 104, bw, 96, 10);
      ctx.fillStyle = bit ? P.greenFill : P.panel;
      ctx.fill();
      ctx.strokeStyle = bit ? P.green : P.dim;
      ctx.lineWidth = bit ? 2.6 : 1.5;
      ctx.stroke();
      drawText(ctx, `重み ${weights[i]}`, x + bw / 2, 86, P.muted, 13);
      drawText(ctx, `${bit}`, x + bw / 2, 144, bit ? P.green : P.dim, 34, "center", 800);
      drawText(ctx, bit ? `+${weights[i]}` : "0", x + bw / 2, 182, bit ? P.amber : P.dim, 14);
      if (bit) sumParts.push(weights[i]);
    }

    drawPill(ctx, `2進: ${num.toString(2).padStart(4, "0")}  ＝  10進: ${sumParts.join("+")} = ${num}  ＝  16進: ${hex}`, 360, 266, P.cyan, P.cyanFill, P.text, 1, 16);
  }

  // =========================================================================
  // 35. Σ記号の性質（線形性と定数の和）専用アニメーション
  // =========================================================================
  function animSigmaLinearity(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { stepIdx, p } = st;

    // Step 2 (定数の和 Σc = nc)
    if (stepIdx >= 2) {
      drawText(ctx, "定数 c を n 個足すと、高さ c × 幅 n の長方形面積 nc", 360, 36, P.amber, 17, "center", 800);
      const merge = stepIdx === 2 ? easeInOut(sub(p, 0.35, 0.85)) : 1;
      const bw = 82, bh = 98;
      const gap = lerp(22, 0, merge);
      const totalW = 5 * bw + 4 * gap;
      const startX = (W - totalW) / 2;
      const baseY = 236;
      for (let i = 0; i < 5; i++) {
        const x = startX + i * (bw + gap);
        roundRect(ctx, x, baseY - bh, bw, bh, merge > 0.7 ? 2 : 8);
        ctx.fillStyle = P.amberFill;
        ctx.fill();
        ctx.strokeStyle = P.amber;
        ctx.lineWidth = 2;
        ctx.stroke();
        drawText(ctx, "c", x + bw / 2, baseY - bh / 2, P.text, 22);
        drawText(ctx, i < 4 ? `k=${i + 1}` : "k=n", x + bw / 2, baseY + 22, P.muted, 13);
      }
      drawPill(ctx, "Σ (k=1 → n) c  =  c + c + … + c  =  nc", 360, 294, P.green, P.greenFill, P.green, 0.5 + 0.5 * merge, 16);
      return;
    }

    // Intro / Step 0 (展開して a_k と b_k を集める) / Step 1 (線形性 pΣa_k + qΣb_k)
    const split = stepIdx <= 0 ? easeInOut(sub(p, 0.35, 0.95)) : 1;
    const factorOut = stepIdx === 1 ? easeOut(p) : 0;

    drawText(ctx, "Σ(p aₖ + q bₖ) は aₖ 側と bₖ 側に分けて、定数 p, q を外に出せる", 360, 34, P.green, 16, "center", 800);

    const baseY = 258, bw = 44, gap = 12;
    const heightsA = [38, 62, 84, 108];
    const heightsB = [44, 34, 52, 40];

    for (let i = 0; i < 4; i++) {
      const cx = 248 + i * (bw + gap);
      const lx = 84 + i * (bw + gap);
      const rx = 428 + i * (bw + gap);

      const xa = lerp(cx, lx, split);
      const ha = heightsA[i];
      roundRect(ctx, xa, baseY - ha, bw, ha, 5);
      ctx.fillStyle = P.blueFill;
      ctx.fill();
      ctx.strokeStyle = P.blue;
      ctx.lineWidth = 2;
      ctx.stroke();
      drawText(ctx, `pa${"₁₂₃ₙ"[i]}`, xa + bw / 2, baseY - ha / 2, P.text, 12);

      const xb = lerp(cx, rx, split);
      const hb = heightsB[i];
      const yb = lerp(baseY - ha - hb, baseY - hb, split);
      roundRect(ctx, xb, yb, bw, hb, 5);
      ctx.fillStyle = P.purpleFill;
      ctx.fill();
      ctx.strokeStyle = P.purple;
      ctx.lineWidth = 2;
      ctx.stroke();
      drawText(ctx, `qb${"₁₂₃ₙ"[i]}`, xb + bw / 2, yb + hb / 2, P.text, 12);
    }

    if (split > 0.3) {
      const a = sub(split, 0.3, 0.9);
      drawText(ctx, "+", 362, 198, P.green, 32, "center", 800, a);
      drawPill(ctx, factorOut > 0.3 ? "p · Σ aₖ" : "p(a₁ + a₂ + … + aₙ)", 192, 298, P.blue, P.blueFill, P.blue, a, 15);
      drawPill(ctx, factorOut > 0.3 ? "q · Σ bₖ" : "q(b₁ + b₂ + … + bₙ)", 534, 298, P.purple, P.purpleFill, P.purple, a, 15);
    }
  }

  // =========================================================================
  // 36. 自然数の累乗の和（Σk² の導出・全3ステップ完全連動）
  // =========================================================================
  function animSquareSumTelescoping(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { stepIdx, p } = st;

    // Step 2 (stepIdx === 1): Σk と Σ1 を代入し、3Σk² を因数分解する
    if (stepIdx === 1) {
      const s1 = easeOut(sub(p, 0, 0.45));
      const s2 = easeOut(sub(p, 0.42, 0.92));
      drawText(ctx, "Step 2：Σk = ½n(n+1) と Σ1 = n を代入し、3Σk² を因数分解する", 360, 32, P.green, 15.5, "center", 800);

      roundRect(ctx, 74, 70, 572, 64, 12);
      ctx.fillStyle = P.panel; ctx.fill(); ctx.strokeStyle = P.amber; ctx.lineWidth = 2; ctx.stroke();
      drawText(ctx, "(n+1)³ − 1³  =  3 Σk²  +  3·½n(n+1)  +  n", 360, 102, P.amber, 16.5, "center", 800, s1);

      drawArrow(ctx, 360, 140, 360, 168, P.cyan, 2.5, s1);

      ctx.save(); ctx.globalAlpha = s2;
      roundRect(ctx, 74, 174, 572, 74, 12);
      ctx.fillStyle = P.blueFill; ctx.fill(); ctx.strokeStyle = P.blue; ctx.lineWidth = 2; ctx.stroke();
      drawText(ctx, "3 Σk²  =  n(n² + 3n + 3) − 3/2 n(n+1) − n", 360, 198, P.text, 15);
      drawText(ctx, "=  ½ n (n + 1)(2n + 1)", 360, 228, P.green, 18);
      ctx.restore();

      drawPill(ctx, "共通因数 ½n(n+1) でくくるとスッキリ因数分解できる！", 360, 294, P.cyan, P.cyanFill, P.cyan, s2, 14);
      return;
    }

    // Step 3+ (stepIdx >= 2): 両辺を 3 で割って Σk² 完成＆Σk³ も紹介
    if (stepIdx >= 2) {
      const a1 = easeOut(sub(p, 0, 0.55));
      const a2 = easeOut(sub(p, 0.48, 0.95));
      drawText(ctx, "Step 3：両辺を ÷3 して 2 乗和が完成！ 同様に 3 乗和も導ける", 360, 32, P.green, 16, "center", 800);

      ctx.save(); ctx.globalAlpha = a1;
      roundRect(ctx, 84, 76, 552, 92, 12);
      ctx.fillStyle = P.greenFill; ctx.fill(); ctx.strokeStyle = P.green; ctx.lineWidth = 2.4; ctx.stroke();
      drawText(ctx, "3 Σk² = ½ n(n+1)(2n+1)  を両辺 ÷ 3", 360, 104, P.amber, 14.5);
      drawText(ctx, "Σ k²  =  ⅙ n (n + 1)(2n + 1)", 360, 142, P.green, 21);
      ctx.restore();

      ctx.save(); ctx.globalAlpha = a2;
      roundRect(ctx, 84, 192, 552, 92, 12);
      ctx.fillStyle = P.purpleFill; ctx.fill(); ctx.strokeStyle = P.purple; ctx.lineWidth = 2; ctx.stroke();
      drawText(ctx, "同様に (k+1)⁴ − k⁴ の和から導ける 3 乗和：", 360, 220, P.cyan, 14.5);
      drawText(ctx, "Σ k³  =  { ½ n (n + 1) }²", 360, 258, P.purple, 21);
      ctx.restore();
      return;
    }

    // 導入・Step 1 (stepIdx <= 0): 恒等式を縦に並べて斜め相殺！
    const rows = [
      ["k=1:", "2³", "− 1³", "= 3·1² + 3·1 + 1"],
      ["k=2:", "3³", "− 2³", "= 3·2² + 3·2 + 1"],
      ["k=3:", "4³", "− 3³", "= 3·3² + 3·3 + 1"],
      ["k=n:", "(n+1)³", "− n³", "= 3·n² + 3·n + 1"]
    ];

    const cancelP = stepIdx < 0 ? 0 : easeOut(sub(p, 0.25, 0.92));

    drawText(ctx, "Step 1：恒等式 (k+1)³ − k³ = 3k² + 3k + 1 を k=1〜n で縦に足し合わせる", 360, 28, P.green, 15, "center", 800);

    for (let i = 0; i < rows.length; i++) {
      const y = 78 + i * 44;
      drawText(ctx, rows[i][0], 78, y, P.cyan, 14, "left");
      const isRemainLeft = i === rows.length - 1;
      const isRemainRight = i === 0;

      roundRect(ctx, 134, y - 15, 78, 30, 6);
      ctx.fillStyle = isRemainLeft ? P.greenFill : P.blueFill;
      ctx.fill();
      ctx.strokeStyle = isRemainLeft ? P.green : P.blue;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      drawText(ctx, rows[i][1], 173, y, P.text, 14);

      roundRect(ctx, 224, y - 15, 68, 30, 6);
      ctx.fillStyle = isRemainRight ? P.amberFill : P.purpleFill;
      ctx.fill();
      ctx.strokeStyle = isRemainRight ? P.amber : P.purple;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      drawText(ctx, rows[i][2], 258, y, P.text, 14);

      drawText(ctx, rows[i][3], 318, y, P.text, 15, "left");

      // 斜め相殺線（2³ と −2³、3³ と −3³、…）
      if (i < rows.length - 1 && cancelP > 0.05) {
        const cp = easeOut(sub(cancelP, i * 0.2, 0.45 + i * 0.2));
        if (cp > 0) {
          ctx.save();
          ctx.strokeStyle = P.rose;
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(156, y);
          ctx.lineTo(lerp(156, 276, cp), lerp(y, y + 44, cp));
          ctx.stroke();
          ctx.restore();
        }
      }
    }

    ctx.strokeStyle = P.muted;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(76, 244);
    ctx.lineTo(644, 244);
    ctx.stroke();

    drawPill(ctx, "左辺は (n+1)³ − 1³ だけ残る  ＝  3 Σk² + 3 Σk + n", 360, 286, P.amber, P.amberFill, P.amber, 0.35 + 0.65 * cancelP, 15);
  }

  // =========================================================================
  // 37. 一次方程式の天秤と移項（左右同じ操作でつり合いを保つ）
  // =========================================================================
  function animLinearEquationBalance(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { stepIdx, p } = st;
    const moveP = stepIdx <= 0 ? easeInOut(sub(p, 0.25, 0.95)) : 1;
    const divP = stepIdx >= 1 ? easeInOut(stepIdx === 1 ? p : 1) : 0;

    drawText(ctx, "方程式 ＝ 天秤のつり合い：両辺に同じ操作をして x だけ残す", 360, 28, P.green, 16, "center", 800);

    // 支点と腕
    const cx = 360, beamY = 236;
    ctx.fillStyle = P.dim;
    ctx.beginPath();
    ctx.moveTo(cx, beamY);
    ctx.lineTo(cx - 26, beamY + 46);
    ctx.lineTo(cx + 26, beamY + 46);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = P.muted;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(155, beamY);
    ctx.lineTo(565, beamY);
    ctx.stroke();

    // 左皿・右皿
    ctx.strokeStyle = P.blue;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(135, beamY - 6);
    ctx.lineTo(295, beamY - 6);
    ctx.stroke();
    ctx.strokeStyle = P.amber;
    ctx.beginPath();
    ctx.moveTo(425, beamY - 6);
    ctx.lineTo(585, beamY - 6);
    ctx.stroke();

    // 左の 2x ブロック（divP で半分に）
    const xCount = divP > 0.5 ? 1 : 2;
    for (let i = 0; i < xCount; i++) {
      const bx = 158 + i * 58;
      roundRect(ctx, bx, beamY - 58, 48, 46, 8);
      ctx.fillStyle = P.blueFill;
      ctx.fill();
      ctx.strokeStyle = P.blue;
      ctx.lineWidth = 2;
      ctx.stroke();
      drawText(ctx, "x", bx + 24, beamY - 35, P.text, 18);
    }

    // 移項する +3 → −3
    if (divP < 0.2) {
      const tx = lerp(272, 540, moveP);
      const ty = lerp(beamY - 34, 134, Math.sin(moveP * Math.PI) * 0.7);
      const isMoved = moveP > 0.5;
      roundRect(ctx, tx - 26, ty - 20, 52, 40, 8);
      ctx.fillStyle = isMoved ? P.roseFill : P.purpleFill;
      ctx.fill();
      ctx.strokeStyle = isMoved ? P.rose : P.purple;
      ctx.lineWidth = 2;
      ctx.stroke();
      drawText(ctx, isMoved ? "−3" : "+3", tx, ty, isMoved ? P.rose : P.text, 15);
    }

    // 右の定数ブロック（11 → 8 → 4）
    const rightVal = divP > 0.5 ? "4" : moveP > 0.8 ? "8" : "11";
    roundRect(ctx, 444, beamY - 60, 74, 48, 8);
    ctx.fillStyle = P.amberFill;
    ctx.fill();
    ctx.strokeStyle = P.amber;
    ctx.lineWidth = 2;
    ctx.stroke();
    drawText(ctx, rightVal, 481, beamY - 36, P.amber, 20);

    const eqText = divP > 0.5
      ? "両辺を ÷2  ⇒  x = 4"
      : moveP > 0.8
        ? "移項して整理：2x = 11 − 3 = 8"
        : "2x + 3 = 11（+3 を右辺へ移項すると −3）";
    drawPill(ctx, eqText, 360, 84, P.green, P.greenFill, P.green, 1, 15);
    drawText(ctx, "符号が変わるのは「両辺から 3 を引く」操作のショートカット！", 360, 306, P.muted, 13);
  }

  // =========================================================================
  // 38. 一次関数 y = ax + b（傾き a と切片 b の意味）
  // =========================================================================
  function animLinearGraph(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { totalP } = st;
    const ox = 200, oy = 228, sc = 42;
    const stepWalk = easeInOut(clamp01((totalP - 0.1) / 0.75));

    drawText(ctx, "一次関数 y = ax + b ：スタート地点が切片 b、右に1進むと a 上がる", 360, 28, P.green, 15, "center", 800);
    drawAxes(ctx, ox, oy, -120, 220, -170, 56, "x", "y");

    // 直線 y = 1.5x + 1
    const a = 1.2, b = 1;
    const drawProg = easeOut(clamp01(totalP * 2.2));
    const x1 = -2.2, x2 = lerp(-2.2, 4.2, drawProg);
    ctx.strokeStyle = P.blue;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(ox + x1 * sc, oy - (a * x1 + b) * sc);
    ctx.lineTo(ox + x2 * sc, oy - (a * x2 + b) * sc);
    ctx.stroke();

    // 切片 (0, b)
    drawGlowDot(ctx, ox, oy - b * sc, 5.5, P.amber);
    drawText(ctx, "切片 (0, b)", ox - 48, oy - b * sc, P.amber, 13);

    // 傾き階段（右に1、上にa）
    const curX = lerp(0, 2.5, stepWalk);
    const curY = a * curX + b;
    const baseStep = Math.floor(curX);
    for (let k = 0; k <= Math.min(2, baseStep); k++) {
      const kProg = k < baseStep ? 1 : curX - baseStep;
      const sx = ox + k * sc, sy = oy - (a * k + b) * sc;
      const mx = ox + (k + Math.min(1, kProg * 2)) * sc;
      ctx.strokeStyle = P.cyan;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(mx, sy);
      ctx.stroke();
      if (kProg > 0.5) {
        const ey = oy - (a * k + b + a * Math.min(1, (kProg - 0.5) * 2)) * sc;
        ctx.strokeStyle = P.green;
        ctx.beginPath();
        ctx.moveTo(ox + (k + 1) * sc, sy);
        ctx.lineTo(ox + (k + 1) * sc, ey);
        ctx.stroke();
      }
      if (k === 0 && kProg > 0.25) drawText(ctx, "+1", sx + sc / 2, sy + 14, P.cyan, 13);
      if (k === 0 && kProg > 0.75) drawText(ctx, "+a", sx + sc + 18, sy - (a * sc) / 2, P.green, 13);
    }
    drawGlowDot(ctx, ox + curX * sc, oy - curY * sc, 5.5, P.green);

    roundRect(ctx, 456, 86, 232, 174, 12);
    ctx.fillStyle = P.panel;
    ctx.fill();
    ctx.strokeStyle = P.panelBorder;
    ctx.stroke();
    drawText(ctx, "y = ax + b", 572, 122, P.blue, 20);
    drawText(ctx, "傾き a = Δy / Δx", 572, 162, P.green, 15);
    drawText(ctx, "y切片 b = x=0 の高さ", 572, 194, P.amber, 14);
    drawPill(ctx, "グラフは常に一直線", 572, 234, P.cyan, P.cyanFill, P.cyan, 1, 13);
  }

  // =========================================================================
  // 39. おうぎ形の弧の長さと面積（円全体に対する中心角の割合 a/360）
  // =========================================================================
  function animSectorArea(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { totalP } = st;
    const cx = 215, cy = 186, R = 104;
    const deg = Math.round(lerp(45, 240, easeInOut(clamp01(totalP * 1.05))));
    const rad = (deg * Math.PI) / 180;

    drawText(ctx, "おうぎ形は「円全体の a/360 ぶん」— 弧も面積も同じ割合！", 360, 28, P.green, 15, "center", 800);

    // 全体の薄い円
    ctx.strokeStyle = P.dim;
    ctx.lineWidth = 1.6;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // おうぎ形の塗り
    ctx.fillStyle = P.blueFill;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, R, 0, -rad, true);
    ctx.closePath();
    ctx.fill();

    // 半径と弧
    ctx.strokeStyle = P.amber;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + R, cy);
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + R * Math.cos(rad), cy - R * Math.sin(rad));
    ctx.stroke();

    ctx.strokeStyle = P.green;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, -rad, true);
    ctx.stroke();

    drawText(ctx, "r", cx + R * 0.52, cy + 16, P.amber, 16);
    drawText(ctx, `a = ${deg}°`, cx + 36, cy - 26, P.cyan, 14);
    drawText(ctx, "弧 ℓ", cx + (R + 20) * Math.cos(rad / 2), cy - (R + 20) * Math.sin(rad / 2), P.green, 15);

    const ratio = (deg / 360).toFixed(2);
    roundRect(ctx, 412, 74, 276, 208, 12);
    ctx.fillStyle = P.panel;
    ctx.fill();
    ctx.strokeStyle = P.panelBorder;
    ctx.stroke();
    drawText(ctx, `円に対する割合 = ${deg}/360 ≈ ${ratio}`, 550, 108, P.cyan, 14);
    drawText(ctx, "弧の長さ  ℓ = 2πr × (a/360)", 550, 148, P.green, 15);
    drawText(ctx, "面積  S = πr² × (a/360)", 550, 186, P.blue, 15);
    drawPill(ctx, "別公式：S = ½ ℓ r（三角形と同じ！）", 550, 240, P.amber, P.amberFill, P.amber, 1, 13.5);
  }

  // =========================================================================
  // 40. 錐体の体積 ＝ 柱体の 1/3（立方体を3つの四角錐に分割）
  // =========================================================================
  function animConeVolumeThird(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { totalP } = st;
    const fillP = easeInOut(clamp01((totalP - 0.12) / 0.78));
    const pours = fillP * 3; // 0..3 杯ぶん

    drawText(ctx, "底面積 S・高さ h が同じなら、錐体 3 杯でちょうど柱体 1 杯！", 360, 28, P.green, 15, "center", 800);

    // 左：円錐（1/3 の計量カップ）
    const lx = 185, topY = 98, botY = 258, rx = 56;
    ctx.fillStyle = P.amberFill;
    ctx.beginPath();
    ctx.moveTo(lx, topY);
    ctx.lineTo(lx - rx, botY);
    ctx.lineTo(lx + rx, botY);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = P.amber;
    ctx.lineWidth = 2.4;
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(lx, botY, rx, 14, 0, 0, Math.PI * 2);
    ctx.fillStyle = P.amberFill;
    ctx.fill();
    ctx.stroke();
    drawText(ctx, "錐体（1杯分）", lx, 294, P.amber, 14);
    drawText(ctx, "h", lx - rx - 16, (topY + botY) / 2, P.muted, 14);

    // 矢印 ×3
    drawArrow(ctx, 272, 178, 368, 178, P.cyan, 2.8, 1);
    drawPill(ctx, `${Math.min(3, Math.ceil(pours + 0.01))} / 3 杯目`, 320, 146, P.cyan, P.cyanFill, P.cyan, 1, 13);

    // 右：円柱（3段に積み上がる水位）
    const cx = 470, cTop = 98, cBot = 258, crx = 58, ch = cBot - cTop;
    const waterH = ch * clamp01(pours / 3);

    // 水位塗り
    ctx.fillStyle = P.greenFill;
    ctx.fillRect(cx - crx, cBot - waterH, crx * 2, waterH);
    ctx.beginPath();
    ctx.ellipse(cx, cBot - waterH, crx, 14, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(190, 242, 100, 0.36)";
    ctx.fill();

    // 1/3 目盛り線
    ctx.strokeStyle = P.dim;
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.4;
    for (let k = 1; k <= 2; k++) {
      const my = cBot - (ch * k) / 3;
      ctx.beginPath();
      ctx.moveTo(cx - crx, my);
      ctx.lineTo(cx + crx, my);
      ctx.stroke();
      drawText(ctx, `${k}/3`, cx + crx + 22, my, P.muted, 12);
    }
    ctx.setLineDash([]);

    // 円柱の外枠
    ctx.strokeStyle = P.blue;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(cx - crx, cTop); ctx.lineTo(cx - crx, cBot);
    ctx.moveTo(cx + crx, cTop); ctx.lineTo(cx + crx, cBot);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(cx, cTop, crx, 14, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(cx, cBot, crx, 14, 0, 0, Math.PI * 2);
    ctx.stroke();

    drawText(ctx, "柱体 V = Sh", cx, 294, P.blue, 14);
    drawPill(ctx, "錐体 V = ⅓ S h", 618, 178, P.green, P.greenFill, P.green, 1, 15);
  }

  // =========================================================================
  // 41. 判別式 D = b² − 4ac と放物線・x軸の共有点の個数
  // =========================================================================
  function animQuadraticDiscriminant(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { totalP } = st;
    const ox = 250, oy = 210;
    // 頂点の高さが下→0→上へ滑らかに移動（D > 0 → D = 0 → D < 0）
    const shiftY = lerp(-56, 54, easeInOut(clamp01(totalP * 1.05)));
    const isZero = Math.abs(shiftY) < 9;
    const statusColor = isZero ? P.amber : shiftY < 0 ? P.green : P.rose;

    drawText(ctx, "判別式 D = b² − 4ac の符号 ＝ 放物線と x 軸の交点の個数", 360, 28, P.green, 15, "center", 800);
    drawAxes(ctx, ox, oy, -170, 180, -145, 75, "x", "y");

    // 放物線 y = 0.011 x² + shiftY
    ctx.strokeStyle = statusColor;
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let x = -135; x <= 135; x += 3) {
      const px = ox + x;
      const py = oy - (0.01 * x * x + shiftY);
      if (x === -135) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // 交点ハイライト
    if (shiftY < -9) {
      const r = Math.sqrt(-shiftY / 0.01);
      drawGlowDot(ctx, ox - r, oy, 6, P.green);
      drawGlowDot(ctx, ox + r, oy, 6, P.green);
    } else if (isZero) {
      drawGlowDot(ctx, ox, oy, 6.5, P.amber);
    }

    roundRect(ctx, 458, 78, 230, 196, 12);
    ctx.fillStyle = P.panel;
    ctx.fill();
    ctx.strokeStyle = P.panelBorder;
    ctx.stroke();
    const dSign = isZero ? "D = 0" : shiftY < 0 ? "D > 0" : "D < 0";
    const countTxt = isZero ? "接する（重解 1 個）" : shiftY < 0 ? "異なる実数解 2 個" : "実数解なし（0 個）";
    drawText(ctx, dSign, 573, 120, statusColor, 24);
    drawPill(ctx, countTxt, 573, 168, statusColor, isZero ? P.amberFill : shiftY < 0 ? P.greenFill : P.roseFill, statusColor, 1, 14);
    drawText(ctx, "解の公式の √D の中身", 573, 214, P.muted, 13);
    drawText(ctx, "正→2個 / 0→1個 / 負→0個", 573, 242, P.text, 13);
  }

  // =========================================================================
  // 42. 三角関数の加法定理（α と β の回転を重ねる）
  // =========================================================================
  function animTrigAddition(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { totalP } = st;
    const cx = 205, cy = 228, R = 138;
    const alpha = 0.45; // 約26°
    const beta = lerp(0, 0.65, easeInOut(clamp01((totalP - 0.1) / 0.78)));
    const sumAng = alpha + beta;

    drawText(ctx, "角度 α の回転にさらに β だけ回転を重ねる → 加法定理", 360, 28, P.green, 15, "center", 800);
    drawAxes(ctx, cx, cy, -50, 180, -165, 36, "x", "y");

    ctx.strokeStyle = P.dim;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, -Math.PI * 0.62, true);
    ctx.stroke();

    // α の動径
    const ax = cx + R * Math.cos(alpha), ay = cy - R * Math.sin(alpha);
    drawArrow(ctx, cx, cy, ax, ay, P.blue, 2.4, 1);
    drawText(ctx, "α", cx + 52 * Math.cos(alpha / 2), cy - 52 * Math.sin(alpha / 2), P.blue, 14);

    // α + β の動径
    const px = cx + R * Math.cos(sumAng), py = cy - R * Math.sin(sumAng);
    drawArrow(ctx, cx, cy, px, py, P.green, 3, 1);
    drawGlowDot(ctx, px, py, 5.5, P.green);
    if (beta > 0.1) {
      ctx.strokeStyle = P.amber;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, 62, -alpha, -sumAng, true);
      ctx.stroke();
      drawText(ctx, "+β", cx + 78 * Math.cos(alpha + beta / 2), cy - 78 * Math.sin(alpha + beta / 2), P.amber, 14);
    }

    // 縦成分（sin(α+β)）
    ctx.strokeStyle = P.purple;
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px, cy);
    ctx.stroke();
    ctx.setLineDash([]);

    roundRect(ctx, 412, 74, 282, 210, 12);
    ctx.fillStyle = P.panel;
    ctx.fill();
    ctx.strokeStyle = P.panelBorder;
    ctx.stroke();
    drawText(ctx, "回転の合成（加法定理）", 553, 106, P.amber, 15);
    drawText(ctx, "sin(α+β) = sinα cosβ + cosα sinβ", 553, 148, P.green, 13.5);
    drawText(ctx, "cos(α+β) = cosα cosβ − sinα sinβ", 553, 184, P.blue, 13.5);
    drawPill(ctx, "α = β とおくと2倍角の公式へ！", 553, 240, P.purple, P.purpleFill, P.purple, 1, 13);
  }

  // =========================================================================
  // 43. 点と直線の距離（全3ステップ完全連動：平行移動 → 垂線の足 H → 公式完成）
  // =========================================================================
  function animPointLineDistance(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { stepIdx, p } = st;
    const ox = 152, oy = 248;

    const shiftP = stepIdx < 0 ? 0 : stepIdx === 0 ? easeInOut(p) : 1;
    const dropP = stepIdx <= 0 ? 0 : stepIdx === 1 ? easeOut(p) : 1;
    const finalP = stepIdx >= 2 ? easeOut(stepIdx === 2 ? p : 1) : 0;

    const headTxt = stepIdx <= 0
      ? "Step 1：点 P(x₁, y₁) が原点 O に重なるよう全体を (−x₁, −y₁) 平行移動する"
      : stepIdx === 1
        ? "Step 2：原点 O から直線へ法線 (a, b) 方向に垂線を引き、足 H(ta, tb) を求める"
        : "Step 3：距離 d = OH = |t|√(a²+b²) に t を代入して距離公式が完成！";
    drawText(ctx, headTxt, 360, 28, P.green, 14.5, "center", 800);
    drawAxes(ctx, ox, oy, -72, 278, -176, 40, "x", "y");

    // 平行移動量（P(296, 232) → 原点 O(152, 248) へスライド）
    const sx = lerp(0, ox - 274, shiftP);
    const sy = lerp(0, oy - 220, shiftP);

    const lx1 = 150 + sx, ly1 = 192 + sy;
    const lx2 = 432 + sx, ly2 = 86 + sy;
    ctx.strokeStyle = P.blue;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(lx1, ly1);
    ctx.lineTo(lx2, ly2);
    ctx.stroke();
    drawText(ctx, shiftP > 0.6 ? "aX + bY + C' = 0" : "ax + by + c = 0", lx2 - 44, ly2 - 14, P.blue, 13.5);

    const px = 274 + sx, py = 220 + sy;
    const dx = lx2 - lx1, dy = ly2 - ly1;
    const tProj = ((px - lx1) * dx + (py - ly1) * dy) / (dx * dx + dy * dy);
    const hx = lx1 + tProj * dx, hy = ly1 + tProj * dy;

    if (dropP > 0.02) {
      const ex = lerp(px, hx, dropP), ey = lerp(py, hy, dropP);
      ctx.strokeStyle = P.green;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(ex, ey);
      ctx.stroke();
      drawArrow(ctx, px, py, px + (hx - px) * 0.55, py + (hy - py) * 0.55, P.amber, 2.2, dropP);
      if (dropP > 0.7) {
        drawGlowDot(ctx, hx, hy, 4.5, P.green);
        drawText(ctx, "H(ta, tb)", hx - 22, hy - 16, P.green, 13);
        drawText(ctx, "d", (px + hx) / 2 + 16, (py + hy) / 2, P.green, 17);
      }
    }

    drawGlowDot(ctx, px, py, 5.5, P.rose);
    drawText(ctx, shiftP > 0.8 ? "O(0, 0)" : "P(x₁, y₁)", px + 38, py + 12, P.rose, 13.5);

    roundRect(ctx, 444, 78, 248, 198, 12);
    ctx.fillStyle = P.panel;
    ctx.fill();
    ctx.strokeStyle = P.panelBorder;
    ctx.stroke();
    drawText(ctx, "C' = ax₁ + by₁ + c", 568, 112, P.cyan, 14, "center", 700, 0.35 + 0.65 * shiftP);
    drawText(ctx, "t = −C' / (a² + b²)", 568, 148, P.amber, 14, "center", 700, 0.2 + 0.8 * dropP);
    drawPill(ctx, "d = |ax₁ + by₁ + c| / √(a²+b²)", 568, 200, P.green, P.greenFill, P.green, 0.3 + 0.7 * finalP, 13);
    drawText(ctx, "法線 (a, b) の長さで割る！", 568, 246, P.muted, 12.5, "center", 600, 0.3 + 0.7 * finalP);
  }

  // =========================================================================
  // 44. 集合・ベン図（和集合・共通部分・ド・モルガンの法則）
  // =========================================================================
  function animVennSets(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { stepIdx, p } = st;
    const mode = stepIdx <= 0 ? 0 : stepIdx === 1 ? 1 : 2;
    const pulse = 0.5 + 0.5 * easeOut(p);

    drawText(ctx, "ベン図で整理：共通部分 A∩B・和集合 A∪B・補集合（ド・モルガン）", 360, 28, P.green, 15, "center", 800);

    // 全体集合 U の枠
    roundRect(ctx, 84, 62, 344, 236, 14);
    ctx.fillStyle = mode === 2 ? "rgba(190, 242, 100, 0.16)" : "rgba(15, 23, 42, 0.55)";
    ctx.fill();
    ctx.strokeStyle = mode === 2 ? P.green : P.axis;
    ctx.lineWidth = 2;
    ctx.stroke();
    drawText(ctx, "全体集合 U", 132, 82, P.muted, 13);

    const ax = 212, bx = 300, cy = 186, r = 74;

    // モードに応じた領域塗り
    if (mode === 0) {
      // A∪B
      ctx.save();
      ctx.fillStyle = P.blueFill;
      ctx.beginPath(); ctx.arc(ax, cy, r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = P.purpleFill;
      ctx.beginPath(); ctx.arc(bx, cy, r, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    } else if (mode === 1) {
      // A∩B（重なりをクリップして強調）
      ctx.save();
      ctx.beginPath(); ctx.arc(ax, cy, r, 0, Math.PI * 2); ctx.clip();
      ctx.fillStyle = `rgba(190, 242, 100, ${0.22 + 0.25 * pulse})`;
      ctx.beginPath(); ctx.arc(bx, cy, r, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    } else {
      // 外側 (A∪B)の補集合 → 内側を暗く抜く
      ctx.fillStyle = P.bg;
      ctx.beginPath(); ctx.arc(ax, cy, r, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(bx, cy, r, 0, Math.PI * 2); ctx.fill();
    }

    // 円 A, B の輪郭
    ctx.strokeStyle = P.blue;
    ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(ax, cy, r, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = P.purple;
    ctx.beginPath(); ctx.arc(bx, cy, r, 0, Math.PI * 2); ctx.stroke();

    drawText(ctx, "A", ax - 34, cy, P.blue, 20);
    drawText(ctx, "B", bx + 34, cy, P.purple, 20);
    drawText(ctx, "A∩B", (ax + bx) / 2, cy, mode === 1 ? P.green : P.text, 13);

    roundRect(ctx, 452, 76, 236, 206, 12);
    ctx.fillStyle = P.panel;
    ctx.fill();
    ctx.strokeStyle = P.panelBorder;
    ctx.stroke();
    drawText(ctx, "集合の3大ルール", 570, 108, P.amber, 15);
    drawText(ctx, "n(A∪B) = n(A)+n(B)−n(A∩B)", 570, 148, mode === 0 ? P.green : P.muted, 12.5);
    drawText(ctx, "A∩B ：両方に入る（かつ）", 570, 184, mode === 1 ? P.green : P.muted, 13);
    drawPill(ctx, "補集合バーを切ると ∪ ⇄ ∩ 反転", 570, 238, P.green, P.greenFill, P.green, mode === 2 ? 1 : 0.65, 12.5);
  }

  // =========================================================================
  // 45. 漸化式と数学的帰納法（ドミノ倒しアニメーション）
  // =========================================================================
  function animRecurrenceDomino(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { totalP } = st;
    const count = 7;
    const wave = lerp(-0.5, count + 0.5, easeInOut(clamp01(totalP * 1.05)));

    drawText(ctx, "漸化式＆帰納法 ＝ ドミノ倒し：「初項 n=1」と「次へ渡すルール k→k+1」", 360, 28, P.green, 14.5, "center", 800);

    const baseY = 248;
    ctx.strokeStyle = P.axis;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(64, baseY);
    ctx.lineTo(656, baseY);
    ctx.stroke();

    for (let i = 0; i < count; i++) {
      const bx = 114 + i * 78;
      const tilt = clamp01(wave - i) * 1.05; // 0 → ~60°
      const fallen = tilt > 0.2;
      ctx.save();
      ctx.translate(bx, baseY);
      ctx.rotate(tilt);
      roundRect(ctx, -14, -96, 28, 96, 5);
      ctx.fillStyle = i === 0 ? P.amberFill : fallen ? P.greenFill : P.blueFill;
      ctx.fill();
      ctx.strokeStyle = i === 0 ? P.amber : fallen ? P.green : P.blue;
      ctx.lineWidth = 2.2;
      ctx.stroke();
      drawText(ctx, i === 6 ? "n" : `${i + 1}`, 0, -48, P.text, 14);
      ctx.restore();

      if (i < count - 1) {
        drawArrow(ctx, bx + 16, 122, bx + 62, 122, fallen ? P.green : P.dim, 1.8, 1);
      }
    }

    drawPill(ctx, "① n = 1 で成立（最初の1枚を倒す）", 212, 294, P.amber, P.amberFill, P.amber, 1, 13);
    drawPill(ctx, "② n = k ⇒ n = k+1（次へ連鎖）", 512, 294, P.green, P.greenFill, P.green, 1, 13);
  }

  // =========================================================================
  // 46. 二次曲線（楕円の焦点距離の和 PF₁ + PF₂ = 2a = 一定）
  // =========================================================================
  function animConicSections(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { totalP } = st;
    const cx = 246, cy = 186, a = 152, b = 96;
    const c = Math.sqrt(a * a - b * b);
    const ang = lerp(0.2, Math.PI * 2 + 0.2, clamp01(totalP));

    drawText(ctx, "楕円 ＝ 2つの焦点 F₁, F₂ からの距離の和 PF₁ + PF₂ = 2a（ひもが一定）", 360, 28, P.green, 15, "center", 800);
    drawAxes(ctx, cx, cy, -182, 182, -120, 120, "x", "y");

    // 楕円本体
    ctx.strokeStyle = P.blue;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.ellipse(cx, cy, a, b, 0, 0, Math.PI * 2);
    ctx.stroke();

    // 焦点 F1, F2
    const f1x = cx - c, f2x = cx + c;
    drawGlowDot(ctx, f1x, cy, 5.5, P.amber);
    drawGlowDot(ctx, f2x, cy, 5.5, P.amber);
    drawText(ctx, "F₁(−c,0)", f1x, cy + 20, P.amber, 12);
    drawText(ctx, "F₂(c,0)", f2x, cy + 20, P.amber, 12);

    // 動点 P と 2本の紐
    const px = cx + a * Math.cos(ang);
    const py = cy - b * Math.sin(ang);
    ctx.strokeStyle = P.green;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(f1x, cy); ctx.lineTo(px, py); ctx.lineTo(f2x, cy);
    ctx.stroke();
    drawGlowDot(ctx, px, py, 6, P.green);
    drawText(ctx, "P", px + 14, py - 12, P.green, 15);

    const d1 = Math.hypot(px - f1x, py - cy) / 30;
    const d2 = Math.hypot(px - f2x, py - cy) / 30;

    roundRect(ctx, 458, 76, 232, 206, 12);
    ctx.fillStyle = P.panel;
    ctx.fill();
    ctx.strokeStyle = P.panelBorder;
    ctx.stroke();
    drawText(ctx, "二次曲線の定義", 574, 108, P.amber, 15);
    drawText(ctx, `PF₁ = ${d1.toFixed(2)}`, 574, 146, P.cyan, 15);
    drawText(ctx, `PF₂ = ${d2.toFixed(2)}`, 574, 176, P.purple, 15);
    drawPill(ctx, `和 = ${(d1 + d2).toFixed(2)}（常に一定！）`, 574, 218, P.green, P.greenFill, P.green, 1, 13.5);
    drawText(ctx, "双曲線は「差が一定」、放物線は「焦点=準線」", 574, 258, P.muted, 11);
  }

  // =========================================================================
  // 47. 分散・標準偏差（平均からのズレを2乗して面積にする）
  // =========================================================================
  function animVarianceDeviation(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { stepIdx, p } = st;
    const sqP = stepIdx >= 1 ? easeOut(stepIdx === 1 ? p : 1) : 0;

    drawText(ctx, "分散 s² ＝「平均からのズレ (xᵢ − x̄)」を2乗して平均した散らばり度", 360, 28, P.green, 15, "center", 800);

    const axisY = 236;
    const meanX = 330;
    ctx.strokeStyle = P.axis;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(76, axisY); ctx.lineTo(584, axisY); ctx.stroke();

    // 平均ライン
    ctx.strokeStyle = P.amber;
    ctx.setLineDash([5, 4]);
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(meanX, 72); ctx.lineTo(meanX, axisY + 18); ctx.stroke();
    ctx.setLineDash([]);
    drawText(ctx, "平均 x̄", meanX, 260, P.amber, 14);

    // データ点（ズレのバーと2乗正方形）
    const pts = [-120, -56, 36, 140];
    pts.forEach((dx, i) => {
      const px = meanX + dx;
      const py = 104 + i * 32;
      drawArrow(ctx, meanX, py, px, py, dx < 0 ? P.rose : P.blue, 2.4, 1);
      drawGlowDot(ctx, px, py, 5, P.text);

      // ズレを2乗した正方形（右側で見える化）
      if (sqP > 0.05) {
        const side = Math.abs(dx) * 0.42 * sqP;
        const sx = dx > 0 ? meanX + 8 : meanX - 8 - side;
        roundRect(ctx, sx, py - side / 2, side, side, 3);
        ctx.fillStyle = dx < 0 ? P.roseFill : P.blueFill;
        ctx.fill();
        ctx.strokeStyle = dx < 0 ? P.rose : P.blue;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
    });

    drawPill(ctx, "そのまま足すと +/− が打ち消し合って 0！", 238, 298, P.rose, P.roseFill, P.rose, 1, 13);
    drawPill(ctx, "2乗して平均 → 分散 s²、√で標準偏差 s", 522, 298, P.green, P.greenFill, P.green, 0.3 + 0.7 * sqP, 13);
  }

  // =========================================================================
  // 48. 条件付き確率・ベイズの定理（全体空間が事象 A に絞られる）
  // =========================================================================
  function animBayesConditional(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { stepIdx, p } = st;
    const zoomP = stepIdx >= 1 ? easeInOut(stepIdx === 1 ? p : 1) : 0;

    drawText(ctx, "条件付き確率 P_A(B) ＝「A が起きた世界だけ」を新分母にする！", 360, 28, P.green, 15, "center", 800);

    // 全体矩形 U（zoomP で薄くなる）
    ctx.save();
    ctx.globalAlpha = lerp(1, 0.22, zoomP);
    roundRect(ctx, 74, 72, 360, 210, 12);
    ctx.fillStyle = "rgba(30, 41, 59, 0.65)";
    ctx.fill();
    ctx.strokeStyle = P.axis;
    ctx.lineWidth = 2;
    ctx.stroke();
    drawText(ctx, "全体 Ω（元の分母）", 156, 94, P.muted, 13);
    ctx.restore();

    // 事象 A（新しい分母）
    const ax = lerp(108, 92, zoomP);
    const ay = lerp(118, 96, zoomP);
    const aw = lerp(196, 310, zoomP);
    const ah = lerp(136, 166, zoomP);
    roundRect(ctx, ax, ay, aw, ah, 12);
    ctx.fillStyle = P.blueFill;
    ctx.fill();
    ctx.strokeStyle = P.blue;
    ctx.lineWidth = 2.8;
    ctx.stroke();
    drawText(ctx, "事象 A（新しい分母）", ax + aw * 0.34, ay + 24, P.blue, 14);

    // A ∩ B（分子）
    const abw = aw * 0.42;
    roundRect(ctx, ax + aw - abw - 10, ay + 42, abw, ah - 54, 10);
    ctx.fillStyle = P.greenFill;
    ctx.fill();
    ctx.strokeStyle = P.green;
    ctx.lineWidth = 2.6;
    ctx.stroke();
    drawText(ctx, "A ∩ B", ax + aw - abw / 2 - 10, ay + 42 + (ah - 54) / 2, P.green, 16);

    roundRect(ctx, 456, 84, 232, 186, 12);
    ctx.fillStyle = P.panel;
    ctx.fill();
    ctx.strokeStyle = P.panelBorder;
    ctx.stroke();
    drawText(ctx, "条件付き確率の公式", 572, 118, P.amber, 15);
    drawPill(ctx, "P_A(B) = P(A∩B) / P(A)", 572, 168, P.green, P.greenFill, P.green, 1, 14);
    drawText(ctx, "原因の確率へ逆算すると", 572, 212, P.muted, 13);
    drawText(ctx, "→ ベイズの定理！", 572, 240, P.cyan, 14);
  }

  // =========================================================================
  // 49. ニュートンの運動方程式 F = ma と仕事・運動エネルギー
  // =========================================================================
  function animNewtonForce(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { totalP } = st;
    const t = clamp01(totalP * 1.15);
    // x = 1/2 a t²（等加速）
    const bx = 110 + 360 * t * t;
    const floorY = 232;

    drawText(ctx, "運動方程式 ma = F ：一定の力 F を加え続けると速度 v がぐんぐん加速！", 360, 28, P.green, 15, "center", 800);

    // 床
    ctx.strokeStyle = P.axis;
    ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(60, floorY); ctx.lineTo(660, floorY); ctx.stroke();

    // 物体 m
    roundRect(ctx, bx - 34, floorY - 56, 68, 56, 8);
    ctx.fillStyle = P.blueFill;
    ctx.fill();
    ctx.strokeStyle = P.blue;
    ctx.lineWidth = 2.6;
    ctx.stroke();
    drawText(ctx, "m", bx, floorY - 28, P.text, 20);

    // 力 F（一定）
    drawArrow(ctx, bx + 34, floorY - 28, bx + 112, floorY - 28, P.rose, 3.4, 1);
    drawText(ctx, "力 F", bx + 92, floorY - 46, P.rose, 15);

    // 加速度 a（一定）
    drawArrow(ctx, bx - 10, floorY - 78, bx + 54, floorY - 78, P.amber, 2.4, 1);
    drawText(ctx, "a = F/m", bx + 22, floorY - 94, P.amber, 13);

    // 速度 v（時間に比例して伸びる）
    const vLen = 20 + 130 * t;
    drawArrow(ctx, bx, floorY - 122, bx + vLen, floorY - 122, P.green, 3, 1);
    drawText(ctx, `速度 v`, bx + vLen + 26, floorY - 122, P.green, 14);

    // エネルギーバー
    const ke = t * t;
    roundRect(ctx, 110, 268, 500, 34, 10);
    ctx.fillStyle = P.panel;
    ctx.fill();
    ctx.strokeStyle = P.panelBorder;
    ctx.stroke();
    roundRect(ctx, 114, 272, Math.max(8, 492 * ke), 26, 8);
    ctx.fillStyle = P.greenFill;
    ctx.fill();
    drawText(ctx, `した仕事 F·x ＝ 運動エネルギー ½mv² の増加（${Math.round(ke * 100)}%）`, 360, 285, P.text, 13);
  }

  // =========================================================================
  // 50. オームの法則 V = RI と直列・並列回路の電流フロー
  // =========================================================================
  function animOhmCircuit(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { time } = st;

    drawText(ctx, "オームの法則 V = RI ：電圧 V が押し出し、抵抗 R が電流 I を絞る", 360, 28, P.green, 15, "center", 800);

    // 回路長方形
    const x1 = 104, x2 = 414, y1 = 88, y2 = 252;
    ctx.strokeStyle = P.blue;
    ctx.lineWidth = 2.6;
    ctx.strokeRect(x1, y1, x2 - x1, y2 - y1);

    // 電源（左辺）
    ctx.fillStyle = P.bg;
    ctx.fillRect(x1 - 14, 146, 28, 48);
    ctx.strokeStyle = P.amber;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x1 - 16, 156); ctx.lineTo(x1 + 16, 156);
    ctx.lineWidth = 5;
    ctx.moveTo(x1 - 9, 178); ctx.lineTo(x1 + 9, 178);
    ctx.stroke();
    drawText(ctx, "電源 V", x1 - 36, 168, P.amber, 14);

    // 抵抗 R（上辺）
    const rx = 216, rw = 88;
    ctx.fillStyle = P.bg;
    ctx.fillRect(rx, y1 - 14, rw, 28);
    roundRect(ctx, rx, y1 - 14, rw, 28, 6);
    ctx.fillStyle = P.roseFill;
    ctx.fill();
    ctx.strokeStyle = P.rose;
    ctx.lineWidth = 2.4;
    ctx.stroke();
    drawText(ctx, "抵抗 R [Ω]", rx + rw / 2, y1, P.text, 13);

    // 流れる電荷粒子（時計回りに周回）
    const perim = 2 * ((x2 - x1) + (y2 - y1));
    for (let i = 0; i < 10; i++) {
      const dist = ((time * 95 + (i * perim) / 10) % perim);
      let px = x1, py = y1;
      const w = x2 - x1, h = y2 - y1;
      if (dist < w) { px = x1 + dist; py = y1; }
      else if (dist < w + h) { px = x2; py = y1 + (dist - w); }
      else if (dist < 2 * w + h) { px = x2 - (dist - w - h); py = y2; }
      else { px = x1; py = y2 - (dist - 2 * w - h); }
      drawGlowDot(ctx, px, py, 4, P.green);
    }
    drawText(ctx, "電流 I [A] →", 260, y2 + 22, P.green, 14);

    roundRect(ctx, 452, 80, 236, 192, 12);
    ctx.fillStyle = P.panel;
    ctx.fill();
    ctx.strokeStyle = P.panelBorder;
    ctx.stroke();
    drawPill(ctx, "V = R I", 570, 118, P.green, P.greenFill, P.green, 1, 18);
    drawText(ctx, "直列：R = R₁ + R₂", 570, 166, P.blue, 14);
    drawText(ctx, "並列：1/R = 1/R₁ + 1/R₂", 570, 198, P.purple, 14);
    drawText(ctx, "電力：P = IV = I²R", 570, 234, P.amber, 14);
  }

  // =========================================================================
  // 51. 凸レンズの3本の光線と写像公式 1/a + 1/b = 1/f
  // =========================================================================
  function animLensRay(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { totalP } = st;
    const axisY = 186, lensX = 360, f = 92;
    const objX = lerp(142, 224, easeInOut(clamp01(totalP)));
    const a = lensX - objX;
    const b = (a * f) / Math.max(12, a - f);
    const imgX = Math.min(660, lensX + b);
    const objH = 66;
    const imgH = Math.min(115, objH * (b / a));

    drawText(ctx, "凸レンズの作図：平行光線 → 焦点 F、中心通過 → 直進 で像が結ぶ", 360, 28, P.green, 15, "center", 800);

    // 光軸
    ctx.strokeStyle = P.axis;
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(46, axisY); ctx.lineTo(674, axisY); ctx.stroke();

    // 凸レンズ
    ctx.fillStyle = P.cyanFill;
    ctx.strokeStyle = P.cyan;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(lensX, axisY, 12, 108, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 焦点 F, F'
    drawGlowDot(ctx, lensX - f, axisY, 4.5, P.amber);
    drawGlowDot(ctx, lensX + f, axisY, 4.5, P.amber);
    drawText(ctx, "F", lensX - f, axisY + 18, P.amber, 13);
    drawText(ctx, "F'", lensX + f, axisY + 18, P.amber, 13);

    // 光源（物体）
    drawArrow(ctx, objX, axisY, objX, axisY - objH, P.blue, 3.4, 1);
    drawText(ctx, "物体", objX, axisY + 20, P.blue, 13);

    // 光線1：光軸に平行 → 焦点F'を通って像の先端へ
    ctx.strokeStyle = P.amber;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(objX, axisY - objH);
    ctx.lineTo(lensX, axisY - objH);
    ctx.lineTo(imgX, axisY + imgH);
    ctx.stroke();

    // 光線2：レンズ中心を直進
    ctx.strokeStyle = P.green;
    ctx.beginPath();
    ctx.moveTo(objX, axisY - objH);
    ctx.lineTo(imgX, axisY + imgH);
    ctx.stroke();

    // 倒立実像
    drawArrow(ctx, imgX, axisY, imgX, axisY + imgH, P.rose, 3.4, 1);
    drawText(ctx, "倒立実像", imgX, axisY - 18, P.rose, 13);

    drawPill(ctx, "写像公式：1/a + 1/b = 1/f　／　倍率 m = b/a", 360, 306, P.cyan, P.cyanFill, P.cyan, 1, 13.5);
  }

  // =========================================================================
  // 52. 運動量保存則と弾性衝突（衝突前後で mv の総和は不変）
  // =========================================================================
  function animMomentumCollision(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { totalP } = st;
    const hitT = 0.48;
    const floorY = 216, r = 24;

    let x1, x2, v1, v2;
    if (totalP < hitT) {
      const k = totalP / hitT;
      x1 = lerp(120, 336, k);
      x2 = 384;
      v1 = 4; v2 = 0;
    } else {
      const k = (totalP - hitT) / (1 - hitT);
      x1 = lerp(336, 366, k);
      x2 = lerp(384, 600, k);
      v1 = 0.5; v2 = 3.5;
    }

    drawText(ctx, "外力がはたらかなければ、衝突前後の運動量の合計 m₁v₁ + m₂v₂ は保存！", 360, 28, P.green, 14.5, "center", 800);

    ctx.strokeStyle = P.axis;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(54, floorY + r); ctx.lineTo(666, floorY + r); ctx.stroke();

    // 衝突の閃光
    if (Math.abs(totalP - hitT) < 0.08) {
      drawGlowDot(ctx, 360, floorY, 18, P.amber);
    }

    // 球1
    ctx.fillStyle = P.blueFill;
    ctx.strokeStyle = P.blue;
    ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(x1, floorY, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    drawText(ctx, "m₁", x1, floorY, P.text, 15);
    if (v1 > 0.2) drawArrow(ctx, x1, floorY - 40, x1 + v1 * 20, floorY - 40, P.blue, 2.6, 1);

    // 球2
    ctx.fillStyle = P.purpleFill;
    ctx.strokeStyle = P.purple;
    ctx.beginPath(); ctx.arc(x2, floorY, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    drawText(ctx, "m₂", x2, floorY, P.text, 15);
    if (v2 > 0.2) drawArrow(ctx, x2, floorY - 40, x2 + v2 * 20, floorY - 40, P.purple, 2.6, 1);

    const phase = totalP < hitT ? "衝突前：p = m₁v₁ + 0 = 4.0" : "衝突後：p' = m₁v₁' + m₂v₂' = 0.5 + 3.5 = 4.0（保存！）";
    drawPill(ctx, phase, 360, 294, P.green, P.greenFill, P.green, 1, 14);
  }

  // =========================================================================
  // 53. 地震波 P波・S波と初期微動継続時間（大森公式）
  // =========================================================================
  function animEarthquakePS(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { totalP } = st;
    const ox = 104, oy = 254;
    const t = clamp01(totalP * 1.15);

    drawText(ctx, "速い P波 と 遅い S波 の到着時間差（初期微動継続時間）から震源距離がわかる", 360, 28, P.green, 14, "center", 800);
    drawAxes(ctx, ox, oy, -16, 480, -184, 34, "震源距離 D [km]", "到着時刻 t [s]");

    // P波（傾き小さい=速い）と S波（傾き大きい=遅い）の走時曲線
    const maxD = 430 * easeOut(t);
    ctx.strokeStyle = P.cyan;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.lineTo(ox + maxD, oy - maxD * 0.22);
    ctx.stroke();

    ctx.strokeStyle = P.rose;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.lineTo(ox + maxD, oy - maxD * 0.39);
    ctx.stroke();

    drawText(ctx, "P波（速い・縦波）", ox + 360, oy - 72, P.cyan, 13);
    drawText(ctx, "S波（遅い・横波）", ox + 345, oy - 160, P.rose, 13);

    // 距離 D での初期微動継続時間 T
    if (maxD > 260) {
      const dx = ox + 260;
      const yp = oy - 260 * 0.22;
      const ys = oy - 260 * 0.39;
      ctx.strokeStyle = P.amber;
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(dx, yp); ctx.lineTo(dx, ys); ctx.stroke();
      drawGlowDot(ctx, dx, yp, 4.5, P.cyan);
      drawGlowDot(ctx, dx, ys, 4.5, P.rose);
      drawText(ctx, "初期微動継続時間 T", dx + 82, (yp + ys) / 2, P.amber, 13);
    }

    drawPill(ctx, "大森公式：D = k T （距離 D は時間差 T に比例！）", 360, 304, P.green, P.greenFill, P.green, 1, 14);
  }

  // =========================================================================
  // 54. 生物セントラルドグマ（DNA → 転写 mRNA → 翻訳 タンパク質）
  // =========================================================================
  function animBioCentralDogma(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { stepIdx, p } = st;
    const s1 = stepIdx >= 0 ? easeOut(stepIdx === 0 ? p : 1) : 0.4;
    const s2 = stepIdx >= 1 ? easeOut(stepIdx === 1 ? p : 1) : 0;

    drawText(ctx, "セントラルドグマ：DNA の塩基配列が mRNA へ転写され、タンパク質へ翻訳", 360, 28, P.green, 14.5, "center", 800);

    const nodes = [
      { x: 132, title: "DNA（核の中）", sub: "A-T / G-C の二重らせん", col: P.blue, fill: P.blueFill, a: 1 },
      { x: 360, title: "mRNA（写し）", sub: "T → U（ウラシル）に置換", col: P.amber, fill: P.amberFill, a: 0.25 + 0.75 * s1 },
      { x: 588, title: "タンパク質", sub: "コドン3塩基 → アミノ酸1個", col: P.green, fill: P.greenFill, a: 0.25 + 0.75 * s2 }
    ];

    nodes.forEach((n) => {
      ctx.save();
      ctx.globalAlpha = n.a;
      roundRect(ctx, n.x - 92, 92, 184, 108, 12);
      ctx.fillStyle = n.fill;
      ctx.fill();
      ctx.strokeStyle = n.col;
      ctx.lineWidth = 2.4;
      ctx.stroke();
      drawText(ctx, n.title, n.x, 128, n.col, 16);
      drawText(ctx, n.sub, n.x, 164, P.text, 12);
      ctx.restore();
    });

    drawArrow(ctx, 226, 146, 266, 146, P.amber, 3, s1);
    drawText(ctx, "転写", 246, 122, P.amber, 13, "center", 800, s1);
    drawArrow(ctx, 454, 146, 494, 146, P.green, 3, s2);
    drawText(ctx, "翻訳", 474, 122, P.green, 13, "center", 800, s2);

    // 塩基コドン例
    drawPill(ctx, "DNA: TAC  →  mRNA: AUG（開始コドン）  →  メチオニン", 360, 258, P.cyan, P.cyanFill, P.cyan, 0.3 + 0.7 * s2, 14);
    drawText(ctx, "一方向の遺伝情報の流れ ＝ セントラルドグマ", 360, 304, P.muted, 13);
  }

  // =========================================================================
  // 55. ユークリッドの互除法（長方形を正方形で敷き詰めて最大公約数 GCD を求める）
  // =========================================================================
  function animEuclidGcd(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { totalP } = st;
    // 105 × 42 → 42×42 が2個 + 残り 21×42 → 21×21 が2個（GCD = 21）
    const p1 = easeOut(sub(totalP, 0.05, 0.4));
    const p2 = easeOut(sub(totalP, 0.35, 0.7));
    const p3 = easeOut(sub(totalP, 0.65, 0.95));

    drawText(ctx, "ユークリッドの互除法：長方形を最大正方形で切り続けると最後に GCD が残る！", 360, 28, P.green, 14.5, "center", 800);

    const ox = 72, oy = 84, sc = 4; // 105*4=420, 42*4=168
    ctx.strokeStyle = P.muted;
    ctx.lineWidth = 2;
    ctx.strokeRect(ox, oy, 105 * sc, 42 * sc);

    // 1個目・2個目の 42×42 正方形
    if (p1 > 0.05) {
      ctx.save(); ctx.globalAlpha = p1;
      ctx.fillStyle = P.blueFill; ctx.strokeStyle = P.blue; ctx.lineWidth = 2;
      ctx.fillRect(ox, oy, 42 * sc, 42 * sc); ctx.strokeRect(ox, oy, 42 * sc, 42 * sc);
      drawText(ctx, "42×42", ox + 21 * sc, oy + 21 * sc, P.blue, 16);
      ctx.restore();
    }
    if (p2 > 0.05) {
      ctx.save(); ctx.globalAlpha = p2;
      ctx.fillStyle = P.purpleFill; ctx.strokeStyle = P.purple; ctx.lineWidth = 2;
      ctx.fillRect(ox + 42 * sc, oy, 42 * sc, 42 * sc); ctx.strokeRect(ox + 42 * sc, oy, 42 * sc, 42 * sc);
      drawText(ctx, "42×42", ox + 63 * sc, oy + 21 * sc, P.purple, 16);
      ctx.restore();
    }
    if (p3 > 0.05) {
      ctx.save(); ctx.globalAlpha = p3;
      ctx.fillStyle = P.greenFill; ctx.strokeStyle = P.green; ctx.lineWidth = 2.6;
      ctx.fillRect(ox + 84 * sc, oy, 21 * sc, 21 * sc); ctx.strokeRect(ox + 84 * sc, oy, 21 * sc, 21 * sc);
      ctx.fillRect(ox + 84 * sc, oy + 21 * sc, 21 * sc, 21 * sc); ctx.strokeRect(ox + 84 * sc, oy + 21 * sc, 21 * sc, 21 * sc);
      drawText(ctx, "21", ox + 94.5 * sc, oy + 10.5 * sc, P.green, 15);
      drawText(ctx, "21", ox + 94.5 * sc, oy + 31.5 * sc, P.green, 15);
      ctx.restore();
    }

    roundRect(ctx, 514, 84, 178, 168, 12);
    ctx.fillStyle = P.panel;
    ctx.fill();
    ctx.strokeStyle = P.panelBorder;
    ctx.stroke();
    drawText(ctx, "105 = 42×2 + 21", 603, 124, P.blue, 14);
    drawText(ctx, "42 = 21×2 + 0", 603, 160, P.green, 14);
    drawPill(ctx, "GCD = 21", 603, 210, P.green, P.greenFill, P.green, 0.3 + 0.7 * p3, 16);
    drawText(ctx, "gcd(a, b) = gcd(b, 余り r) を余り 0 まで繰り返す", 360, 294, P.amber, 14);
  }

  // =========================================================================
  // 56. 三角形の合同・相似（重ね合わせ・拡大縮小）
  // =========================================================================
  function animCongruenceSimilarity(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { stepIdx, p } = st;
    const slideP = stepIdx >= 1 ? easeInOut(stepIdx === 1 ? p : 1) : 0;

    drawText(ctx, "合同（≡）は形も大きさも同じ ／ 相似（∽）は角度が同じで辺の比が一定", 360, 28, P.green, 14.5, "center", 800);

    // 左の三角形 ABC
    const ax = 130, ay = 232;
    ctx.fillStyle = P.blueFill;
    ctx.strokeStyle = P.blue;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(ax, ay); ctx.lineTo(ax + 150, ay); ctx.lineTo(ax + 50, ay - 110);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    drawText(ctx, "△ABC", ax + 68, ay - 36, P.blue, 15);

    // 右の三角形 DEF（スライドして重なる／相似比kを示す）
    const dx = lerp(420, 130, slideP * 0.55);
    const scale = lerp(1, 0.72, stepIdx >= 2 ? easeOut(p) : 0);
    ctx.fillStyle = P.greenFill;
    ctx.strokeStyle = P.green;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(dx, ay); ctx.lineTo(dx + 150 * scale, ay); ctx.lineTo(dx + 50 * scale, ay - 110 * scale);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    drawText(ctx, "△DEF", dx + 68 * scale, ay - 36 * scale, P.green, 15);

    drawPill(ctx, "合同条件：3辺 / 2辺夾角 / 1辺両端角", 214, 288, P.blue, P.blueFill, P.blue, 1, 13);
    drawPill(ctx, "相似条件：3辺の比 / 2辺の比と夾角 / 2角相等", 516, 288, P.green, P.greenFill, P.green, 1, 13);
  }

  // =========================================================================
  // 57. 英語の5文型（S・V・O・C ブロック構造）
  // =========================================================================
  function animEnglish5Patterns(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { totalP } = st;
    const activeRow = Math.min(4, Math.floor(totalP * 5));

    drawText(ctx, "英語の5文型：修飾語 M を外すと、すべての英文は S・V・O・C の5種類だけ！", 360, 26, P.green, 14.5, "center", 800);

    const patterns = [
      { id: "第1文型", blocks: [["S", P.blue], ["V", P.rose]], note: "S が V する（完全自動詞）" },
      { id: "第2文型", blocks: [["S", P.blue], ["V", P.rose], ["C", P.amber]], note: "S ＝ C の関係（be / become / look）" },
      { id: "第3文型", blocks: [["S", P.blue], ["V", P.rose], ["O", P.green]], note: "S が O を V する（S ≠ O）" },
      { id: "第4文型", blocks: [["S", P.blue], ["V", P.rose], ["O₁", P.cyan], ["O₂", P.green]], note: "人(O₁) に 物(O₂) を与える（give 型）" },
      { id: "第5文型", blocks: [["S", P.blue], ["V", P.rose], ["O", P.green], ["C", P.amber]], note: "O ＝ C の状態にする（make / call 型）" }
    ];

    patterns.forEach((pt, idx) => {
      const y = 74 + idx * 52;
      const isAct = idx === activeRow;
      if (isAct) {
        roundRect(ctx, 42, y - 22, 636, 44, 10);
        ctx.fillStyle = "rgba(190, 242, 100, 0.12)";
        ctx.fill();
        ctx.strokeStyle = P.green;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
      drawText(ctx, pt.id, 94, y, isAct ? P.green : P.muted, 14);
      pt.blocks.forEach((bl, bi) => {
        const bx = 152 + bi * 54;
        roundRect(ctx, bx, y - 15, 44, 30, 6);
        ctx.fillStyle = isAct ? P.panel : "rgba(15, 23, 42, 0.5)";
        ctx.fill();
        ctx.strokeStyle = bl[1];
        ctx.lineWidth = isAct ? 2.2 : 1.4;
        ctx.stroke();
        drawText(ctx, bl[0], bx + 22, y, bl[1], 14);
      });
      drawText(ctx, pt.note, 392, y, isAct ? P.text : P.muted, 13.5, "left");
    });
  }

  // =========================================================================
  // 58. 需要と供給・均衡価格（市場メカニズム）
  // =========================================================================
  function animSupplyDemand(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { totalP } = st;
    const shift = easeInOut(sub(totalP, 0.45, 0.9)) * 48;
    const ox = 112, oy = 258;

    drawText(ctx, "市場メカニズム：需要曲線 D（右下がり）と供給曲線 S（右上がり）の交点が均衡価格", 360, 28, P.green, 14, "center", 800);
    drawAxes(ctx, ox, oy, -16, 330, -196, 30, "数量 Q", "価格 P");

    // 供給曲線 S（右上がり）
    ctx.strokeStyle = P.blue;
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(ox + 34, oy - 24); ctx.lineTo(ox + 286, oy - 178); ctx.stroke();
    drawText(ctx, "供給 S", ox + 296, oy - 178, P.blue, 14, "left");

    // 需要曲線 D（右下がり、後半で右へシフト）
    ctx.strokeStyle = P.rose;
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(ox + 34 + shift, oy - 176); ctx.lineTo(ox + 266 + shift, oy - 24); ctx.stroke();
    drawText(ctx, shift > 10 ? "需要 D'（増加）" : "需要 D", ox + 272 + shift, oy - 24, P.rose, 13, "left");

    // 交点 E
    const ex = ox + 150 + shift * 0.5;
    const ey = oy - 101 - shift * 0.31;
    ctx.strokeStyle = P.amber;
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(ox, ey); ctx.lineTo(ex, ey); ctx.lineTo(ex, oy);
    ctx.stroke();
    ctx.setLineDash([]);
    drawGlowDot(ctx, ex, ey, 6, P.green);
    drawText(ctx, "均衡点 E", ex + 42, ey - 14, P.green, 14);
    drawText(ctx, "P*", ox - 20, ey, P.amber, 13);
    drawText(ctx, "Q*", ex, oy + 16, P.amber, 13);

    roundRect(ctx, 476, 86, 214, 174, 12);
    ctx.fillStyle = P.panel;
    ctx.fill();
    ctx.strokeStyle = P.panelBorder;
    ctx.stroke();
    drawText(ctx, "価格の自動調節", 583, 120, P.amber, 15);
    drawText(ctx, "高すぎ → 売れ残り → 値下がり", 583, 158, P.blue, 12.5);
    drawText(ctx, "安すぎ → 品不足 → 値上がり", 583, 190, P.rose, 12.5);
    drawPill(ctx, "需要増 → 価格も数量も上昇", 583, 232, P.green, P.greenFill, P.green, 1, 12.5);
  }

  // =========================================================================
  // 公式 ID / 概念ガイド ID → 専用アニメーション関数のマッピング
  // =========================================================================
  const REGISTRY = {
    // Σ・数列・漸化式
    "concept-math-sigma": animConceptSigma,
    "math-sigma-linearity": animSigmaLinearity,
    "math-arithmetic-series": animArithmeticGauss,
    "math-square-sum": animSquareSumTelescoping,
    "math-geometric-series": animGeometricSeries,
    "math-telescoping-series": animTelescoping,
    "concept-math-recurrence-induction": animRecurrenceDomino,
    "math-mathematical-induction": animRecurrenceDomino,
    "math-affine-recurrence": animRecurrenceDomino,

    // 中学・高校 代数・関数・図形
    "concept-math-signed-letters": animLinearEquationBalance,
    "math-linear-equation": animLinearEquationBalance,
    "concept-math-function-graph": animLinearGraph,
    "math-line": animLinearGraph,
    "math-proportion": animLinearGraph,
    "math-jh-linear-model": animLinearGraph,
    "math-pythagoras": animPythagoras,
    "math-jh-pythagorean-applications": animPythagoras,
    "concept-math-geometry-proof": animCongruenceSimilarity,
    "math-jh-congruence-proof": animCongruenceSimilarity,
    "concept-math-solid-geometry": animSectorArea,
    "math-sector": animSectorArea,
    "math-jh-cone-net": animSectorArea,
    "math-cone-pyramid-volume": animConeVolumeThird,
    "math-sphere-volume-area": animConeVolumeThird,
    "math-quadratic-formula": animCompletingSquare,
    "math-completing-square": animCompletingSquare,
    "concept-math-quadratic-vertex": animCompletingSquare,
    "math-discriminant": animQuadraticDiscriminant,
    "math-quadratic-sign": animQuadraticDiscriminant,
    "concept-math-polynomial-factor": animSquareExpansion,
    "math-expansion": animSquareExpansion,
    "math-jh-factorization": animSquareExpansion,
    "concept-math-circle-theorems": animInscribedAngle,
    "math-inscribed-angle": animInscribedAngle,
    "concept-math-coord-line-circle": animPointLineDistance,
    "math-point-line-distance": animPointLineDistance,
    "math-circle-equation": animPointLineDistance,
    "concept-math-sets-logic": animVennSets,
    "math-de-morgan": animVennSets,
    "math-set-operations-elements": animVennSets,
    "math-event-inclusion-exclusion": animVennSets,
    "concept-math-mod-gcd": animEuclidGcd,
    "math-euclidean-gcd": animEuclidGcd,
    "math-a-modular-arithmetic": animEuclidGcd,

    // 三角比・三角関数
    "concept-math-trig-ratio": animUnitCircleTrig,
    "math-trig-projection": animUnitCircleTrig,
    "math-trig-identity": animUnitCircleTrig,
    "math-trig-table-angle": animUnitCircleTrig,
    "concept-math-radians-unitcircle": animUnitCircleWave,
    "math-trig-graph-period": animUnitCircleWave,
    "math-sine-rule": animSineRule,
    "math-cosine-rule": animCosineRule,
    "math-trig-addition": animTrigAddition,
    "math-trig-double-half": animTrigAddition,
    "math-trig-synthesis": animTrigAddition,

    // 対数・微積・極限・二次曲線
    "concept-math-log-exp": animLogarithm,
    "math-logarithm": animLogarithm,
    "math-log-change-base": animLogarithm,
    "concept-math-derivative-intro": animDerivativeLimit,
    "math-power-derivative": animDerivativeLimit,
    "math-derivative-tangent-normal": animDerivativeLimit,
    "concept-math-integral-intro": animIntegralRiemann,
    "math-definite-integral": animIntegralRiemann,
    "math-riemann-sum-limit": animIntegralRiemann,
    "math-area-one-sixth": animAreaOneSixth,
    "concept-math-limit-intro": animTrigLimitZero,
    "math-trig-limit-zero": animTrigLimitZero,
    "concept-math-conic-intro": animConicSections,
    "math-ellipse-focus-parametric": animConicSections,
    "math-hyperbola-focus-asymptote": animConicSections,
    "math-parabola-focus-directrix": animConicSections,

    // ベクトル・複素数・確率・統計
    "concept-math-vector-intro": animDotProduct,
    "math-dot-product": animDotProduct,
    "math-vector-projection": animDotProduct,
    "concept-math-complex-plane": animComplexRotation,
    "math-complex-polar-division": animComplexRotation,
    "math-de-moivre": animComplexRotation,
    "concept-math-counting-pc": animPermComb,
    "math-counting": animPermComb,
    "math-binomial": animBinomialPascal,
    "concept-math-stats-sigma-var": animVarianceDeviation,
    "math-variance": animVarianceDeviation,
    "math-correlation": animVarianceDeviation,
    "math-normal-standardization": animNormalStandardize,
    "math-conditional-probability": animBayesConditional,
    "math-bayes": animBayesConditional,

    // 物理
    "concept-physics-vectors-graphs": animUniformAccel,
    "physics-uniform-acceleration": animUniformAccel,
    "physics-vertical-free-fall": animUniformAccel,
    "physics-newton-second-law": animNewtonForce,
    "physics-mechanical-energy": animNewtonForce,
    "physics-kinetic-energy": animNewtonForce,
    "physics-momentum-conservation": animMomentumCollision,
    "physics-impulse-momentum": animMomentumCollision,
    "physics-elastic-collision": animMomentumCollision,
    "physics-uniform-gravity-projectile": animProjectile,
    "physics-circular-motion": animCircularSHM,
    "physics-shm-kinematics": animCircularSHM,
    "physics-spring-period": animCircularSHM,
    "concept-physics-waves-circuits": animWaveSpeed,
    "physics-wave-speed": animWaveSpeed,
    "physics-traveling-sine": animWaveSpeed,
    "physics-standing-string": animStandingWave,
    "physics-sound-doppler": animDoppler,
    "physics-refraction": animRefraction,
    "physics-middle-convex-lens-rays": animLensRay,
    "physics-thin-lens": animLensRay,
    "concept-physics-thermo": animIdealGas,
    "physics-ideal-gas": animIdealGas,
    "physics-kinetic-pressure": animIdealGas,
    "concept-physics-em-atoms": animOhmCircuit,
    "physics-resistivity": animOhmCircuit,
    "physics-household-loads": animOhmCircuit,
    "physics-sup-parallel-resistors": animOhmCircuit,
    "physics-sup-voltage-divider": animOhmCircuit,
    "physics-capacitor": animOhmCircuit,

    // 化学
    "concept-chemistry-mol": animChemMol,
    "chemistry-avogadro": animChemMol,
    "chemistry-molar-mass": animChemMol,
    "chemistry-gas-molar-volume": animChemMol,
    "chemistry-ideal-gas": animIdealGas,
    "concept-chemistry-ph-redox": animChemNeutralization,
    "chemistry-ph": animChemNeutralization,
    "chemistry-neutralization-equivalence": animChemNeutralization,
    "chemistry-equilibrium-constant": animChemEquilibrium,

    // 生物・地学
    "concept-biology-dna-energy": animBioCentralDogma,
    "bio-transcription-splicing": animBioCentralDogma,
    "bio-dna-semiconservative": animBioCentralDogma,
    "concept-earth-scale-waves": animEarthquakePS,
    "earth-mid-earthquake-ps": animEarthquakePS,
    "earth-basic-omori-magnitude": animEarthquakePS,

    // 英語・社会・情報Ⅰ
    "concept-english-5patterns": animEnglish5Patterns,
    "eng-basic-5patterns-overview": animEnglish5Patterns,
    "concept-social-economy-politics": animSupplyDemand,
    "ms-civ-market-price": animSupplyDemand,
    "civ-pub-market-failure": animSupplyDemand,
    "concept-info-bits-binary": animBinaryBits,
    "info-07-required-bits": animBinaryBits,
    "info-08-binary-hex": animBinaryBits
  };

  globalThis.DerivationAnimations = {
    PALETTE: P,
    has(id) {
      return Object.prototype.hasOwnProperty.call(REGISTRY, id);
    },
    get(id) {
      return REGISTRY[id] || null;
    },
    count() {
      return Object.keys(REGISTRY).length;
    }
  };
}

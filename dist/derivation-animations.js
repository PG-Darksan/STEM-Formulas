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
  // 1. Σ（シグマ）の読み方と計算の仕方（概念ガイド専用）
  // =========================================================================
  function animConceptSigma(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { stepIdx, p } = st;

    // Intro or Step 0: Σ 記号の解剖と k=1..4 の書き下し
    if (stepIdx <= 0) {
      const e = easeOut(p);
      // 左側に大きな Σ 構造
      const sx = 175, sy = 168;
      drawText(ctx, "Σ", sx, sy, P.green, 112, "center", 800, 1);
      drawText(ctx, "n = 4", sx, sy - 76, P.amber, 22, "center", 800, 0.7 + 0.3 * e);
      drawText(ctx, "k = 1", sx, sy + 76, P.cyan, 22, "center", 800, 0.7 + 0.3 * e);
      drawText(ctx, "k", sx + 68, sy + 4, P.purple, 44, "center", 800, 0.7 + 0.3 * e);

      // コールアウト吹き出し
      drawPill(ctx, "ゴール（終わり）", sx + 125, sy - 78, P.amber, P.amberFill, P.amber, 0.55 + 0.45 * sub(p, 0, 0.25));
      drawPill(ctx, "スタート（始まり）", sx + 125, sy + 78, P.cyan, P.cyanFill, P.cyan, 0.55 + 0.45 * sub(p, 0.05, 0.3));
      drawPill(ctx, "足す式", sx + 148, sy + 4, P.purple, P.purpleFill, P.purple, 0.55 + 0.45 * sub(p, 0.1, 0.35));

      // 右側：k = 1, 2, 3, 4 のブロックが順に積み上がる
      const baseX = 415, baseY = 258, bw = 46, gap = 16;
      const vals = [1, 2, 3, 4];
      let sumShown = 0;
      for (let i = 0; i < vals.length; i++) {
        const bp = easeOut(sub(p, 0.08 + i * 0.14, 0.32 + i * 0.14));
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
        drawText(ctx, `${vals[i]}`, bx + bw / 2, baseY - bh - 14, P.text, 16, "center", 800, bp);
        if (i < vals.length - 1 && bp > 0.7) {
          drawText(ctx, "+", bx + bw + gap / 2, baseY - 22, P.green, 18, "center", 800, bp);
        }
        if (bp > 0.6) sumShown += vals[i];
      }
      if (sumShown > 0) {
        drawPill(ctx, `合計 = ${sumShown}`, 540, 56, P.green, P.greenFill, P.green, Math.max(0.6, e), 16);
      }
      return;
    }

    // Step 1: Σ(k=1..4) (2k + 1) = 3 + 5 + 7 + 9 = 24
    if (stepIdx === 1) {
      drawText(ctx, "Σ (k=1 → 4)  (2k + 1)", 360, 38, P.green, 22, "center", 800);
      const ks = [1, 2, 3, 4];
      const vals = [3, 5, 7, 9];
      const startX = 92, bw = 112, gap = 28, baseY = 266;
      let total = 0;
      for (let i = 0; i < 4; i++) {
        const tp = easeOut(sub(p, i * 0.18, 0.25 + i * 0.18));
        if (tp <= 0) continue;
        const x = startX + i * (bw + gap);
        const h = vals[i] * 17 * tp;
        // バー本体（2k 部分 + 1 部分）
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

        drawText(ctx, `k = ${ks[i]}`, x + bw / 2, baseY + 22, P.cyan, 14, "center", 700, tp);
        drawText(ctx, `2(${ks[i]})+1 = ${vals[i]}`, x + bw / 2, baseY - h - 18, P.text, 14, "center", 800, tp);
        if (i < 3) drawText(ctx, "+", x + bw + gap / 2, baseY - 40, P.green, 22, "center", 800, tp);
        if (tp > 0.5) total += vals[i];
      }
      drawPill(ctx, `3 + 5 + 7 + 9 = ${total}`, 360, 314, P.green, P.greenFill, P.green, sub(p, 0.65, 0.9), 15);
      return;
    }

    // Step 2: 定数の和 Σ(k=1..5) 3 = 3 × 5 = 15
    if (stepIdx === 2) {
      drawText(ctx, "定数の和：Σ (k=1 → 5) 3  =  3 × 5 = 15", 360, 42, P.amber, 20, "center", 800);
      const merge = easeInOut(sub(p, 0.52, 0.88));
      const bw = 78, bh = 96;
      const gap = lerp(22, 0, merge);
      const totalW = 5 * bw + 4 * gap;
      const startX = (W - totalW) / 2;
      const baseY = 236;
      for (let i = 0; i < 5; i++) {
        const appear = easeOut(sub(p, i * 0.09, 0.22 + i * 0.09));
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
      // 合体後の幅・高さラベル
      if (merge > 0.4) {
        const a = sub(merge, 0.4, 1);
        drawText(ctx, "高さ 3", startX - 42, baseY - bh / 2, P.amber, 15, "center", 800, a);
        drawText(ctx, "5 個分（幅 5）→ 面積 3 × 5 = 15", 360, 294, P.green, 17, "center", 800, a);
      }
      return;
    }

    // Step 3+: 線形性の分解 Σ(2k + 3) = 2Σk + Σ3
    const split = easeInOut(sub(p, 0.15, 0.7));
    drawText(ctx, "和で分解し、定数倍を外へ出す：Σ(2k + 3) = 2Σk + Σ3", 360, 36, P.green, 18, "center", 800);
    const baseY = 266;
    const bw = 42, gap = 12;
    for (let k = 1; k <= 4; k++) {
      const h2k = k * 28;
      const h3 = 42;
      // 合成位置 vs 分離位置
      const cx = 252 + (k - 1) * (bw + gap);
      const lx = 90 + (k - 1) * (bw + gap);
      const rx = 430 + (k - 1) * (bw + gap);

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
    if (split > 0.35) {
      const a = sub(split, 0.35, 0.9);
      drawText(ctx, "+", 362, 210, P.green, 34, "center", 800, a);
      drawPill(ctx, "2 Σk = n(n+1)", 192, 298, P.blue, P.blueFill, P.blue, a, 14);
      drawPill(ctx, "Σ3 = 3n", 532, 298, P.amber, P.amberFill, P.amber, a, 14);
    }
  }

  // =========================================================================
  // 2. 等差数列の和 & Σk（ガウスの階段反転ペアリング）
  // =========================================================================
  function animArithmeticGauss(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { stepIdx, p } = st;
    const n = 5;
    const unitW = 46, unitH = 26;
    const ox = 155, baseY = 266;

    const flipP = stepIdx <= 0 ? 0 : stepIdx === 1 ? easeInOut(p) : 1;
    const lockP = stepIdx >= 2 ? easeInOut(stepIdx === 2 ? p : 1) : 0;

    drawText(ctx, "階段を複製して逆さまに合体 → 長方形の面積の半分！", 360, 34, P.green, 17, "center", 800);

    // 元の階段（青：1, 2, 3, 4, 5）
    for (let k = 1; k <= n; k++) {
      const x = ox + (k - 1) * unitW;
      const h = k * unitH;
      roundRect(ctx, x + 2, baseY - h, unitW - 4, h, 5);
      ctx.fillStyle = P.blueFill;
      ctx.fill();
      ctx.strokeStyle = P.blue;
      ctx.lineWidth = 2;
      ctx.stroke();
      drawText(ctx, `${k}`, x + unitW / 2, baseY - h / 2, P.text, 14);
    }

    // 複製された逆さま階段（紫：5, 4, 3, 2, 1）
    if (flipP > 0.01) {
      const totalH = (n + 1) * unitH;
      const shiftX = lerp(240, 0, lockP);
      const shiftY = lerp(-20, 0, lockP);
      ctx.save();
      ctx.globalAlpha = clamp01(flipP);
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
        drawText(ctx, `${n + 1 - k}`, x + unitW / 2, y + revH / 2, P.text, 14);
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
      drawText(ctx, `横 n = ${n}`, ox + totalW / 2, baseY + 24, P.cyan, 15, "center", 800, a);
      drawText(ctx, `縦 n+1 = ${n + 1}`, ox - 56, baseY - totalH / 2, P.amber, 15, "center", 800, a);
      drawPill(ctx, "2S = n(n + 1)  ⇒  S = ½ n(n + 1)", 535, 165, P.green, P.greenFill, P.green, a, 15);
    } else {
      drawText(ctx, "S = 1 + 2 + 3 + 4 + 5", 525, 145, P.blue, 17, "center", 800);
      if (flipP > 0.2) {
        drawText(ctx, "+  5 + 4 + 3 + 2 + 1", 525, 180, P.purple, 17, "center", 800, flipP);
      }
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
  // 8. 単位円と三角比（sin θ, cos θ, tan θ, sin²+cos²=1）
  // =========================================================================
  function animUnitCircleTrig(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { stepIdx, p, totalP } = st;
    const cx = 215, cy = 182, R = 112;

    // 角度が滑らかに動く（鋭角 → 鈍角 → 1周）
    const theta = stepIdx === 0
      ? lerp(0.35, Math.PI / 3, easeInOut(p))
      : lerp(Math.PI / 6, Math.PI * 1.35, easeInOut(clamp01((totalP - 0.1) / 0.85)));

    drawAxes(ctx, cx, cy, -R - 30, R + 34, -R - 28, R + 28, "x", "y");

    // 単位円
    ctx.save();
    ctx.strokeStyle = P.muted;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    const px = cx + R * Math.cos(theta);
    const py = cy - R * Math.sin(theta);

    // 角度の扇形
    ctx.save();
    ctx.fillStyle = P.amberFill;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, 30, 0, -theta, true);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // 直角三角形の投影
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

    drawText(ctx, `P(cos θ, sin θ)`, px + (Math.cos(theta) >= 0 ? 12 : -12), py - 16, P.text, 13, Math.cos(theta) >= 0 ? "left" : "right");
    drawText(ctx, "cos θ", (cx + px) / 2, cy + 18, P.blue, 13);
    drawText(ctx, "sin θ", px + (Math.cos(theta) >= 0 ? 28 : -28), (cy + py) / 2, P.green, 13);

    // 右側リアルタイム表示パネル
    roundRect(ctx, 412, 62, 266, 218, 12);
    ctx.fillStyle = P.panel;
    ctx.fill();
    ctx.strokeStyle = P.panelBorder;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    drawText(ctx, `角度 θ = ${deg}°`, 545, 96, P.amber, 18);
    drawText(ctx, `x = cos θ = ${cosV}`, 545, 136, P.blue, 17);
    drawText(ctx, `y = sin θ = ${sinV}`, 545, 172, P.green, 17);
    drawPill(ctx, "cos²θ + sin²θ = 1（半径 1）", 545, 224, P.purple, P.purpleFill, P.purple, 1, 14);
  }

  // =========================================================================
  // 9. 弧度法と三角関数の波グラフ（単位円 → サイン波展開）
  // =========================================================================
  function animUnitCircleWave(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const cx = 148, cy = 176, R = 84;
    const gx = 290, gw = 380;
    const theta = lerp(0, Math.PI * 2, clamp01(st.totalP * 1.15));

    drawText(ctx, "単位円上の高さ y = sin θ が、そのまま波のグラフになる", 360, 32, P.green, 16, "center", 800);

    // 単位円
    ctx.strokeStyle = P.muted;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.stroke();
    drawAxes(ctx, cx, cy, -R - 18, R + 22, -R - 18, R + 18, "", "");

    const px = cx + R * Math.cos(theta);
    const py = cy - R * Math.sin(theta);

    // グラフ軸
    drawArrow(ctx, gx - 10, cy, gx + gw + 18, cy, P.axis, 1.6, 1);
    drawArrow(ctx, gx, cy + R + 20, gx, cy - R - 20, P.axis, 1.6, 1);
    drawText(ctx, "π/2", gx + gw * 0.25, cy + 18, P.muted, 12);
    drawText(ctx, "π", gx + gw * 0.5, cy + 18, P.amber, 13);
    drawText(ctx, "3π/2", gx + gw * 0.75, cy + 18, P.muted, 12);
    drawText(ctx, "2π", gx + gw, cy + 18, P.amber, 13);

    // サイン波を現在角まで描画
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

    // 水平投影破線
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

    // 半径と高さ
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
  // 10. 正弦定理（円周角を保ったまま直径 2R の直角三角形へスライド）
  // =========================================================================
  function animSineRule(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { stepIdx, p } = st;
    const cx = 230, cy = 178, R = 106;
    const slide = stepIdx <= 0 ? 0 : stepIdx === 1 ? easeInOut(p) : 1;

    drawText(ctx, "頂点 A を円周上ですべらせると、円周角 A のまま直角三角形になる", 360, 30, P.green, 15, "center", 800);

    // 外接円
    ctx.strokeStyle = P.blue;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.stroke();
    drawGlowDot(ctx, cx, cy, 4, P.muted);
    drawText(ctx, "O", cx - 12, cy + 12, P.muted, 13);

    // 固定2点 B, C
    const angB = 2.45, angC = 0.45;
    const bx = cx + R * Math.cos(angB), by = cy + R * Math.sin(angB);
    const cxp = cx + R * Math.cos(angC), cyp = cy + R * Math.sin(angC);

    // A が最初の位置 (-1.25) から B の対角 (angB - PI) へ滑らかに移動
    const angA0 = -1.25;
    const angA1 = angB - Math.PI;
    const angA = lerp(angA0, angA1, slide);
    const ax = cx + R * Math.cos(angA), ay = cy + R * Math.sin(angA);

    // 三角形 ABC
    ctx.fillStyle = P.greenFill;
    ctx.strokeStyle = P.green;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(bx, by);
    ctx.lineTo(cxp, cyp);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 辺 a (BC) を強調
    ctx.strokeStyle = P.amber;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(cxp, cyp);
    ctx.stroke();

    drawGlowDot(ctx, ax, ay, 5.5, P.cyan);
    drawText(ctx, slide > 0.7 ? "A'" : "A", ax + 14, ay - 12, P.cyan, 16);
    drawText(ctx, "B", bx - 16, by + 10, P.text, 15);
    drawText(ctx, "C", cxp + 16, cyp + 10, P.text, 15);
    drawText(ctx, "a", (bx + cxp) / 2, (by + cyp) / 2 + 16, P.amber, 16);

    if (slide > 0.75) {
      const a = sub(slide, 0.75, 1);
      drawText(ctx, "直径 2R", (ax + bx) / 2 - 28, (ay + by) / 2 - 8, P.purple, 14, "center", 800, a);
      drawText(ctx, "∠C = 90°", cxp + 34, cyp - 12, P.rose, 13, "center", 800, a);
    }

    drawText(ctx, "円周角の定理より ∠A' = ∠A", 528, 128, P.cyan, 15);
    drawText(ctx, "直角三角形 A'BC で sin A' = a / 2R", 528, 168, P.text, 15, "center", 700, 0.35 + 0.65 * slide);
    drawPill(ctx, "a / sin A = 2R", 528, 224, P.green, P.greenFill, P.green, 0.35 + 0.65 * slide, 18);
  }

  // =========================================================================
  // 11. 余弦定理（垂線 h = b sin C と三平方）
  // =========================================================================
  function animCosineRule(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { stepIdx, p } = st;
    const bx = 110, by = 250;
    const cx = 370, cy = 250;
    const ax = 285, ay = 95;
    const hx = ax, hy = by;

    const altP = stepIdx >= 0 ? easeOut(stepIdx === 0 ? p : 1) : 1;
    const pythP = stepIdx >= 1 ? easeOut(stepIdx === 1 ? p : 1) : 0;

    drawText(ctx, "垂線 h = b sin C を下ろし、左の直角三角形に三平方を使う", 360, 32, P.green, 16, "center", 800);

    // 左の直角三角形をハイライト
    if (pythP > 0.05) {
      ctx.save();
      ctx.globalAlpha = pythP;
      ctx.fillStyle = P.blueFill;
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.lineTo(hx, hy);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // 三角形 ABC
    ctx.strokeStyle = P.text;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(bx, by);
    ctx.lineTo(cx, cy);
    ctx.closePath();
    ctx.stroke();

    // 垂線 AH
    ctx.save();
    ctx.strokeStyle = P.amber;
    ctx.setLineDash([6, 4]);
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(hx, lerp(ay, hy, altP));
    ctx.stroke();
    ctx.restore();
    if (altP > 0.8) drawRightAngle(ctx, hx, hy, -1, 0, 0, -1, 12, P.amber);

    drawText(ctx, "A", ax, ay - 16, P.text, 15);
    drawText(ctx, "B", bx - 16, by + 6, P.text, 15);
    drawText(ctx, "C", cx + 16, cy + 6, P.text, 15);
    drawText(ctx, "c", (ax + bx) / 2 - 14, (ay + by) / 2 - 10, P.green, 17);
    drawText(ctx, "b", (ax + cx) / 2 + 16, (ay + cy) / 2 - 8, P.purple, 17);
    drawText(ctx, "h = b sin C", hx + 46, (ay + hy) / 2, P.amber, 13, "center", 700, altP);
    drawText(ctx, "a − b cos C", (bx + hx) / 2, by + 20, P.blue, 13, "center", 700, pythP);
    drawText(ctx, "b cos C", (hx + cx) / 2, by + 20, P.purple, 13, "center", 700, altP);

    drawText(ctx, "c² = (a − b cos C)² + (b sin C)²", 548, 138, P.blue, 14, "center", 700, 0.3 + 0.7 * pythP);
    drawText(ctx, "cos²C + sin²C = 1 で整理すると", 548, 174, P.muted, 13, "center", 600, pythP);
    drawPill(ctx, "c² = a² + b² − 2ab cos C", 548, 220, P.green, P.greenFill, P.green, 0.3 + 0.7 * pythP, 15);
  }

  // =========================================================================
  // 12. 対数（log）の定義と逆関数（y = 2ˣ ↔ y = log₂ x の対称反射）
  // =========================================================================
  function animLogarithm(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { stepIdx, p } = st;
    const ox = 225, oy = 225, sc = 28;
    const refP = stepIdx <= 0 ? easeOut(sub(p, 0.25, 0.95)) : 1;

    drawText(ctx, "対数 log₂ x は指数 2ˣ の逆操作（直線 y = x で対称）", 360, 28, P.green, 16, "center", 800);
    drawAxes(ctx, ox, oy, -120, 170, -165, 78, "x", "y");

    // y = x の破線
    ctx.save();
    ctx.strokeStyle = P.muted;
    ctx.setLineDash([5, 5]);
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(ox - 70, oy + 70);
    ctx.lineTo(ox + 150, oy - 150);
    ctx.stroke();
    ctx.restore();
    drawText(ctx, "y = x", ox + 150, oy - 158, P.muted, 12);

    // y = 2^x
    ctx.strokeStyle = P.blue;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    for (let x = -3.5; x <= 2.5; x += 0.08) {
      const sx = ox + x * sc;
      const sy = oy - Math.pow(2, x) * sc;
      if (x === -3.5) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.stroke();
    drawText(ctx, "y = 2ˣ", ox + 2.2 * sc + 26, oy - 4.8 * sc, P.blue, 14);

    // y = log2 x
    if (refP > 0.05) {
      ctx.save();
      ctx.globalAlpha = refP;
      ctx.strokeStyle = P.green;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      for (let x = 0.14; x <= 5.6; x += 0.08) {
        const sx = ox + x * sc;
        const sy = oy - Math.log2(x) * sc;
        if (x === 0.14) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.stroke();
      drawText(ctx, "y = log₂ x", ox + 4.9 * sc, oy - 2.7 * sc, P.green, 14);
      ctx.restore();
    }

    // 点 (2, 4) ↔ (4, 2) の反射移動
    const px = ox + lerp(2, 4, refP) * sc;
    const py = oy - lerp(4, 2, refP) * sc;
    drawGlowDot(ctx, ox + 2 * sc, oy - 4 * sc, 5, P.blue);
    drawGlowDot(ctx, px, py, 5.5, P.green);
    drawText(ctx, "(2, 4)", ox + 2 * sc - 26, oy - 4 * sc - 10, P.blue, 12);
    if (refP > 0.7) drawText(ctx, "(4, 2)", ox + 4 * sc + 26, oy - 2 * sc + 12, P.green, 12);

    // 右側変換カード
    roundRect(ctx, 438, 76, 250, 198, 12);
    ctx.fillStyle = P.panel;
    ctx.fill();
    ctx.strokeStyle = P.panelBorder;
    ctx.stroke();
    drawText(ctx, "2³ = 8", 563, 118, P.blue, 24);
    drawText(ctx, "⇅  言い換え", 563, 158, P.amber, 14);
    drawText(ctx, "log₂ 8 = 3", 563, 198, P.green, 24);
    drawText(ctx, "「2 を何乗したら 8？」", 563, 242, P.muted, 13);
  }

  // =========================================================================
  // 13. 微分（割線 → 接線へ h → 0 で極限収束）
  // =========================================================================
  function animDerivativeLimit(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { totalP } = st;
    const ox = 150, oy = 272, sx = 115, sy = 42;
    const f = (x) => 0.45 * x * x;

    // h が 1.8 から 0.04 まで滑らかに縮む
    const h = lerp(1.75, 0.03, easeInOut(clamp01((totalP - 0.1) / 0.75)));
    const a = 1.0;
    const fa = f(a);
    const fah = f(a + h);
    const slope = (fah - fa) / h;

    drawText(ctx, "2 点を結ぶ割線で h → 0 とすると、傾きが接線 f'(a) へ収束する", 360, 28, P.green, 15, "center", 800);
    drawAxes(ctx, ox, oy, -70, 330, -220, 32, "x", "y");

    // 曲線 y = f(x)
    ctx.strokeStyle = P.blue;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    for (let x = -0.5; x <= 3.1; x += 0.05) {
      const px = ox + x * sx;
      const py = oy - f(x) * sy;
      if (x === -0.5) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // 割線（h → 0 で接線）
    const lineColor = h < 0.25 ? P.green : P.amber;
    ctx.strokeStyle = lineColor;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    const xL = -0.3, xR = 3.0;
    ctx.moveTo(ox + xL * sx, oy - (fa + slope * (xL - a)) * sy);
    ctx.lineTo(ox + xR * sx, oy - (fa + slope * (xR - a)) * sy);
    ctx.stroke();

    // Δx と Δy の直角三角形
    const p1x = ox + a * sx, p1y = oy - fa * sy;
    const p2x = ox + (a + h) * sx, p2y = oy - fah * sy;
    if (h > 0.12) {
      ctx.save();
      ctx.strokeStyle = P.cyan;
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(p1x, p1y);
      ctx.lineTo(p2x, p1y);
      ctx.lineTo(p2x, p2y);
      ctx.stroke();
      ctx.restore();
      drawText(ctx, `h = ${h.toFixed(2)}`, (p1x + p2x) / 2, p1y + 16, P.cyan, 13);
      drawText(ctx, "Δy", p2x + 18, (p1y + p2y) / 2, P.purple, 13);
    }

    drawGlowDot(ctx, p1x, p1y, 5.5, P.green);
    drawGlowDot(ctx, p2x, p2y, 5.5, P.amber);

    // 右パネル
    roundRect(ctx, 488, 72, 206, 178, 12);
    ctx.fillStyle = P.panel;
    ctx.fill();
    ctx.strokeStyle = P.panelBorder;
    ctx.stroke();
    drawText(ctx, `幅 h = ${h.toFixed(2)}`, 591, 108, P.cyan, 16);
    drawText(ctx, `傾き Δy/h = ${slope.toFixed(2)}`, 591, 148, lineColor, 16);
    drawPill(ctx, h < 0.25 ? "接線の傾き f'(a)！" : "割線の傾き", 591, 204, lineColor, h < 0.25 ? P.greenFill : P.amberFill, lineColor, 1, 14);
  }

  // =========================================================================
  // 14. 定積分・区分求積法（長方形の分割 n = 4 → 8 → 16 → 48）
  // =========================================================================
  function animIntegralRiemann(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { totalP } = st;
    const ox = 115, oy = 272, sx = 320, sy = 185;
    const f = (x) => 0.15 + 0.78 * x * x;

    const counts = [4, 8, 16, 32, 64];
    const idx = Math.min(counts.length - 1, Math.floor(totalP * counts.length));
    const n = counts[idx];

    drawText(ctx, "細い長方形を無限に増やして足し合わせた極限が定積分 ∫f(x)dx", 360, 28, P.green, 15, "center", 800);
    drawAxes(ctx, ox, oy, -30, sx + 55, -sy - 30, 26, "x", "y");

    // 長方形描画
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

    // 曲線
    ctx.strokeStyle = P.blue;
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let i = 0; i <= 80; i++) {
      const x = i / 80;
      const px = ox + x * sx;
      const py = oy - f(x) * sy;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    drawText(ctx, "a = 0", ox, oy + 18, P.muted, 13);
    drawText(ctx, "b = 1", ox + sx, oy + 18, P.muted, 13);

    // 情報カード
    roundRect(ctx, 492, 74, 200, 178, 12);
    ctx.fillStyle = P.panel;
    ctx.fill();
    ctx.strokeStyle = P.panelBorder;
    ctx.stroke();
    drawText(ctx, `分割数 n = ${n}`, 592, 110, P.cyan, 18);
    drawText(ctx, `長方形の和 ≈ ${areaSum.toFixed(3)}`, 592, 150, P.green, 15);
    drawText(ctx, `真の面積 = 0.410`, 592, 184, P.amber, 14);
    drawPill(ctx, "n → ∞ で ∫f(x)dx", 592, 224, P.green, P.greenFill, P.green, 1, 13);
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
  // 36. 自然数の累乗の和（Σk² を (k+1)³ − k³ の望遠鏡和で導出）
  // =========================================================================
  function animSquareSumTelescoping(ctx, W, H, st) {
    drawGrid(ctx, W, H);
    const { stepIdx, p } = st;

    const rows = [
      ["k=1:", "2³", "− 1³", "= 3·1² + 3·1 + 1"],
      ["k=2:", "3³", "− 2³", "= 3·2² + 3·2 + 1"],
      ["k=3:", "4³", "− 3³", "= 3·3² + 3·3 + 1"],
      ["k=n:", "(n+1)³", "− n³", "= 3·n² + 3·n + 1"]
    ];

    const cancelP = stepIdx <= 0 ? easeOut(sub(p, 0.4, 0.95)) : 1;
    const solveP = stepIdx >= 1 ? easeOut(stepIdx === 1 ? p : 1) : 0;

    drawText(ctx, "恒等式 (k+1)³ − k³ = 3k² + 3k + 1 を k=1〜n で縦に足し合わせる", 360, 28, P.green, 15, "center", 800);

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

    // 縦計の横線とまとめ
    ctx.strokeStyle = P.muted;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(76, 240);
    ctx.lineTo(644, 240);
    ctx.stroke();

    drawText(ctx, "(n+1)³ − 1³  =  3 Σk²  +  3 Σk  +  n", 360, 266, P.amber, 16, "center", 800, 0.35 + 0.65 * cancelP);
    if (solveP > 0.1) {
      drawPill(ctx, "整理して ÷ 3  ⇒  Σ k² = ⅙ n(n + 1)(2n + 1)", 360, 308, P.green, P.greenFill, P.green, solveP, 16);
    }
  }

  // =========================================================================
  // 公式 ID / 概念ガイド ID → 専用アニメーション関数のマッピング
  // =========================================================================
  const REGISTRY = {
    // Σ・数列
    "concept-math-sigma": animConceptSigma,
    "math-sigma-linearity": animSigmaLinearity,
    "math-arithmetic-series": animArithmeticGauss,
    "math-square-sum": animSquareSumTelescoping,
    "math-geometric-series": animGeometricSeries,
    "math-telescoping-series": animTelescoping,

    // 中学・高校 代数・幾何
    "math-pythagoras": animPythagoras,
    "math-jh-pythagorean-applications": animPythagoras,
    "math-quadratic-formula": animCompletingSquare,
    "math-completing-square": animCompletingSquare,
    "concept-math-quadratic-vertex": animCompletingSquare,
    "math-expansion": animSquareExpansion,
    "math-jh-factorization": animSquareExpansion,
    "math-inscribed-angle": animInscribedAngle,

    // 三角比・三角関数
    "concept-math-trig-ratio": animUnitCircleTrig,
    "math-trig-projection": animUnitCircleTrig,
    "math-trig-identity": animUnitCircleTrig,
    "math-trig-table-angle": animUnitCircleTrig,
    "concept-math-radians-unitcircle": animUnitCircleWave,
    "math-trig-graph-period": animUnitCircleWave,
    "math-sine-rule": animSineRule,
    "math-cosine-rule": animCosineRule,

    // 対数・微積・極限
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
    "math-normal-standardization": animNormalStandardize,

    // 物理
    "concept-physics-vectors-graphs": animUniformAccel,
    "physics-uniform-acceleration": animUniformAccel,
    "physics-vertical-free-fall": animUniformAccel,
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
    "physics-ideal-gas": animIdealGas,
    "physics-kinetic-pressure": animIdealGas,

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

    // 情報Ⅰ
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

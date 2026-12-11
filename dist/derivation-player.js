"use strict";
{
  // StudyLab — 全1,005項目＋用語＋概念ガイド対応 アニメーション導出動画プレイヤー
  const STAGE_W = 720;
  const STAGE_H = 340;
  const SPEEDS = [0.75, 1, 1.25, 1.5, 2];

  const activeInstances = new Set();

  const clamp = (v, min, max) => (v < min ? min : v > max ? max : v);
  const clamp01 = (v) => clamp(v, 0, 1);
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeOut = (t) => 1 - Math.pow(1 - clamp01(t), 3);

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${r < 10 ? "0" : ""}${r}`;
  }

  function escapeHtml(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // 日本語音声読み上げ用に数学・理科記号を読みやすい言葉へ整える
  function toSpeechText(raw) {
    return String(raw || "")
      .replace(/Σ/g, "シグマ")
      .replace(/π/g, "パイ")
      .replace(/θ/g, "シータ")
      .replace(/α/g, "アルファ")
      .replace(/β/g, "ベータ")
      .replace(/γ/g, "ガンマ")
      .replace(/Δ/g, "デルタ")
      .replace(/λ/g, "ラムダ")
      .replace(/ω/g, "オメガ")
      .replace(/Ω/g, "オーム")
      .replace(/μ/g, "ミュー")
      .replace(/σ/g, "シグマ")
      .replace(/∞/g, "無限大")
      .replace(/√/g, "ルート")
      .replace(/∫/g, "インテグラル")
      .replace(/∠/g, "角")
      .replace(/△/g, "三角形")
      .replace(/½/g, "2分の1")
      .replace(/⅓/g, "3分の1")
      .replace(/⅙/g, "6分の1")
      .replace(/⁻¹/g, "のマイナス1乗")
      .replace(/ⁿ⁻¹/g, "のn引く1乗")
      .replace(/²/g, "の2乗")
      .replace(/³/g, "の3乗")
      .replace(/⁴/g, "の4乗")
      .replace(/ⁿ/g, "のn乗")
      .replace(/ᵏ/g, "のk乗")
      .replace(/₀/g, "0")
      .replace(/₁/g, "1")
      .replace(/₂/g, "2")
      .replace(/₃/g, "3")
      .replace(/₄/g, "4")
      .replace(/ₙ/g, "エヌ")
      .replace(/ₖ/g, "ケイ")
      .replace(/ᵢ/g, "アイ")
      .replace(/ₐ/g, "エー")
      .replace(/ᵇ/g, "ビー")
      .replace(/°/g, "度")
      .replace(/′|'/g, "ダッシュ")
      .replace(/≠/g, "ノットイコール")
      .replace(/≦|≤/g, "以下")
      .replace(/≧|≥/g, "以上")
      .replace(/⇒/g, "ならば")
      .replace(/⇔/g, "同値")
      .replace(/→/g, "から")
      .replace(/⊥/g, "垂直")
      .replace(/∥/g, "平行")
      .replace(/≡/g, "合同")
      .replace(/∽/g, "相似")
      .replace(/±/g, "プラスマイナス")
      .replace(/×|·/g, "かける")
      .replace(/÷/g, "わる")
      .replace(/＝/g, "イコール")
      .replace(/−/g, "マイナス")
      .replace(/＋/g, "プラス")
      .replace(/…/g, "、")
      .replace(/[「」『』（）()【】]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  // 長い解説文を句点ごとに区切り、ブラウザの音声合成が途中で途切れないよう順番に読み上げる
  function splitSpeechChunks(raw) {
    const clean = toSpeechText(raw);
    if (!clean) return [];
    const parts = clean
      .split(/(?<=[。！？])/)
      .map((s) => s.trim())
      .filter(Boolean);
    const merged = [];
    for (const part of parts) {
      if (merged.length > 0 && merged[merged.length - 1].length + part.length <= 42) {
        merged[merged.length - 1] += " " + part;
      } else {
        merged.push(part);
      }
    }
    return merged.length > 0 ? merged : [clean];
  }

  let cachedJaVoice = null;
  function pickJapaneseVoice() {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
    if (cachedJaVoice) return cachedJaVoice;
    const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
    cachedJaVoice =
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("ja") && /google|kyoko|haruka|nanami|o-ren/i.test(v.name)) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("ja")) ||
      null;
    return cachedJaVoice;
  }

  function cancelSpeech() {
    try {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    } catch {
      // ignore
    }
  }

  // ==================== 汎用・全図解プログレッシブ描画エンジン ====================
  const DARK_COLORS = (globalThis.FormulaDiagramRenderer && globalThis.FormulaDiagramRenderer.COLORS) || {
    text: "#f3f5fc",
    muted: "#a7afc5",
    dim: "#6c7693",
    green: "#d4f989",
    blue: "#a3baff",
    purple: "#e7aaf5",
    amber: "#ffd27d",
    red: "#ff8e8e",
    teal: "#5eead4",
    rose: "#fda4af",
    orange: "#fdba74",
    sky: "#93c5fd",
    lime: "#bef264",
    cyan: "#67e8f9",
    coral: "#ff9e80",
    transparent: "rgba(0,0,0,0)",
    "green-fill": "rgba(212, 249, 137, 0.22)",
    "blue-fill": "rgba(163, 186, 255, 0.22)",
    "purple-fill": "rgba(231, 170, 245, 0.22)",
    "amber-fill": "rgba(255, 210, 125, 0.22)",
    "red-fill": "rgba(255, 142, 142, 0.22)",
    "teal-fill": "rgba(94, 234, 212, 0.20)",
    "rose-fill": "rgba(253, 164, 175, 0.20)",
    "orange-fill": "rgba(253, 186, 116, 0.20)",
    "sky-fill": "rgba(147, 197, 253, 0.20)",
    "lime-fill": "rgba(190, 242, 100, 0.20)",
    "cyan-fill": "rgba(103, 232, 249, 0.20)",
    "coral-fill": "rgba(255, 158, 128, 0.20)"
  };

  function resolveDarkColor(name, fallback) {
    if (!name) return fallback;
    if (Object.prototype.hasOwnProperty.call(DARK_COLORS, name)) return DARK_COLORS[name];
    return name;
  }

  function drawDiagramArrowHead(ctx, x1, y1, x2, y2, color, scale = 1) {
    const angle = Math.atan2(y2 - y1, x2 - x1);
    const len = 10 * scale;
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - len * Math.cos(angle - Math.PI / 6), y2 - len * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(x2 - len * Math.cos(angle + Math.PI / 6), y2 - len * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawAnimatedShape(ctx, shape, prog, highlight) {
    const t = easeOut(prog);
    if (t <= 0.005 || !Array.isArray(shape) || shape.length === 0) return;
    const type = shape[0];

    ctx.save();
    if (highlight && t < 0.99) {
      ctx.shadowColor = "rgba(212, 249, 137, 0.55)";
      ctx.shadowBlur = 10;
    }

    if (type === "line" || type === "arrow" || type === "dash") {
      const [, x1, y1, x2, y2, colorName] = shape;
      const stroke = resolveDarkColor(colorName, DARK_COLORS.text);
      const ex = lerp(x1, x2, t);
      const ey = lerp(y1, y2, t);
      ctx.strokeStyle = stroke;
      ctx.lineWidth = type === "dash" ? 1.6 : 2.3;
      if (type === "dash") ctx.setLineDash([6, 5]);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(ex, ey);
      ctx.stroke();
      if (type === "arrow" && t > 0.2) {
        drawDiagramArrowHead(ctx, x1, y1, ex, ey, stroke, Math.min(1, t * 1.5));
      }
      if (t > 0.02 && t < 0.96) {
        ctx.fillStyle = stroke;
        ctx.beginPath();
        ctx.arc(ex, ey, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (type === "circle") {
      const [, cx, cy, r, strokeName, fillName] = shape;
      const rr = Math.max(0.5, r);
      if (fillName && fillName !== "transparent") {
        ctx.save();
        ctx.globalAlpha = clamp01((t - 0.35) / 0.65);
        ctx.beginPath();
        ctx.arc(cx, cy, rr, 0, Math.PI * 2);
        ctx.fillStyle = resolveDarkColor(fillName, "transparent");
        ctx.fill();
        ctx.restore();
      }
      if (strokeName && strokeName !== "transparent") {
        ctx.beginPath();
        ctx.arc(cx, cy, rr, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * t);
        ctx.strokeStyle = resolveDarkColor(strokeName, DARK_COLORS.text);
        ctx.lineWidth = 2.1;
        ctx.stroke();
      }
    } else if (type === "rect") {
      const [, x, y, w, h, strokeName, fillName] = shape;
      if (fillName && fillName !== "transparent") {
        ctx.save();
        ctx.globalAlpha = clamp01((t - 0.25) / 0.75);
        ctx.fillStyle = resolveDarkColor(fillName, "transparent");
        ctx.fillRect(x, y, w, h);
        ctx.restore();
      }
      if (strokeName && strokeName !== "transparent") {
        ctx.strokeStyle = resolveDarkColor(strokeName, DARK_COLORS.text);
        ctx.lineWidth = 2.1;
        const perim = 2 * (Math.abs(w) + Math.abs(h));
        if (perim > 0) {
          ctx.setLineDash([perim * t, perim]);
          ctx.strokeRect(x, y, w, h);
        }
      }
    } else if (type === "path") {
      const [, d, strokeName, fillName] = shape;
      try {
        const p = new Path2D(d);
        if (fillName && fillName !== "transparent") {
          ctx.save();
          ctx.globalAlpha = clamp01(t);
          ctx.fillStyle = resolveDarkColor(fillName, "transparent");
          ctx.fill(p);
          ctx.restore();
        }
        if (strokeName && strokeName !== "transparent") {
          ctx.save();
          ctx.globalAlpha = clamp01(t * 1.15);
          ctx.strokeStyle = resolveDarkColor(strokeName, DARK_COLORS.text);
          ctx.lineWidth = 2.3;
          if (t < 0.99) {
            ctx.setLineDash([900 * t, 900]);
          }
          ctx.stroke(p);
          ctx.restore();
        }
      } catch {
        // ignore malformed path
      }
    } else if (type === "text") {
      const [, x, y, label, colorName, size, align] = shape;
      const fontSize = typeof size === "number" ? size : 20;
      ctx.globalAlpha = clamp01(t);
      ctx.fillStyle = resolveDarkColor(colorName, DARK_COLORS.text);
      ctx.font = `600 ${fontSize}px "Inter", "Hiragino Kaku Gothic ProN", "Yu Gothic UI", sans-serif`;
      ctx.textAlign = align || "center";
      ctx.textBaseline = "middle";
      ctx.fillText(String(label ?? ""), x, y + (1 - t) * 5);
    }

    ctx.restore();
  }

  // 図解の図形配列を「導入（軸・土台）＋各ステップ」に自動配分し、描かれる順番を自然にする
  function assignShapeStages(shapes, stepCount) {
    const count = Math.max(1, stepCount);
    const total = shapes.length;
    if (total === 0) return [];

    // 軸や補助背景（dim色）はイントロ／ステップ0に配置、それ以外はステップ順に配分
    const meta = shapes.map((s, idx) => {
      const type = s[0];
      const color = type === "line" || type === "arrow" || type === "dash" ? s[5] : s[4];
      const isBase = color === "dim" && (type === "arrow" || type === "line" || type === "dash");
      return { shape: s, idx, isBase };
    });

    const nonBase = meta.filter((m) => !m.isBase);
    const nonBaseTotal = Math.max(1, nonBase.length);

    let nonBaseCursor = 0;
    return meta.map((m) => {
      if (m.isBase) {
        return { shape: m.shape, stage: 0, orderInStage: m.idx / Math.max(1, total) };
      }
      const ratio = nonBaseCursor / nonBaseTotal;
      nonBaseCursor++;
      const stage = Math.min(count, 1 + Math.floor(ratio * count));
      const stageStart = (stage - 1) / count;
      const stageEnd = stage / count;
      const orderInStage = clamp01((ratio - stageStart) / Math.max(0.001, stageEnd - stageStart));
      return { shape: m.shape, stage, orderInStage };
    });
  }

  function drawRoundedPath(ctx, x, y, w, h, r) {
    const rr = Math.min(r || 8, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  function renderUniversalDiagramFrame(ctx, W, H, st, diagram, stagedShapes) {
    // 背景グリッド
    ctx.strokeStyle = "rgba(148, 163, 184, 0.07)";
    ctx.lineWidth = 1;
    for (let x = 40; x < W; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 40; y < H; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    if (!diagram || !stagedShapes || stagedShapes.length === 0) {
      // 図解がない場合のステップフロー図
      renderStepFlowFallback(ctx, W, H, st);
      return;
    }

    // 480x220 の図解を 720x340 に余白つきで中央配置（1.34倍）
    const scale = 1.34;
    const dw = 480 * scale;
    const dh = 220 * scale;
    const ox = (W - dw) / 2;
    const oy = (H - dh) / 2 - 4;

    // 図解ボードの薄い枠
    ctx.save();
    ctx.fillStyle = "rgba(15, 23, 42, 0.45)";
    ctx.strokeStyle = "rgba(148, 163, 184, 0.16)";
    ctx.lineWidth = 1.2;
    drawRoundedPath(ctx, ox - 12, oy - 10, dw + 24, dh + 20, 12);
    ctx.fill();
    ctx.stroke();

    ctx.translate(ox, oy);
    ctx.scale(scale, scale);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    const curStage = st.sceneIdx; // 0 = intro, 1..stepCount = steps, stepCount+1 = outro
    for (const item of stagedShapes) {
      let prog = 0;
      let isCurrent = false;
      if (curStage > item.stage) {
        prog = 1;
      } else if (curStage === item.stage) {
        isCurrent = true;
        const startT = item.orderInStage * 0.55;
        prog = clamp01((st.p - startT) / 0.42);
      } else if (curStage === 0 && item.stage === 1) {
        // イントロ中は薄くシルエットを先出し
        ctx.save();
        ctx.globalAlpha = 0.16 * easeOut(st.p);
        drawAnimatedShape(ctx, item.shape, 1, false);
        ctx.restore();
        continue;
      }
      if (prog > 0) {
        drawAnimatedShape(ctx, item.shape, prog, isCurrent);
      }
    }
    ctx.restore();

    // エンディング時の完了枠グロー
    if (st.sceneIdx > st.stepCount) {
      ctx.save();
      ctx.globalAlpha = 0.55 * easeOut(st.p);
      ctx.strokeStyle = "#bef264";
      ctx.lineWidth = 2;
      drawRoundedPath(ctx, ox - 12, oy - 10, dw + 24, dh + 20, 12);
      ctx.stroke();
      ctx.restore();
    }
  }

  function renderStepFlowFallback(ctx, W, H, st) {
    const n = Math.max(1, st.stepCount);
    const maxShow = Math.min(n, 6);
    const margin = 76;
    const span = W - margin * 2;
    const cy = H / 2 - 8;

    for (let i = 0; i < maxShow; i++) {
      const x = maxShow === 1 ? W / 2 : margin + (span * i) / (maxShow - 1);
      const done = st.stepIdx > i;
      const active = st.stepIdx === i;

      if (i < maxShow - 1) {
        const nx = margin + (span * (i + 1)) / (maxShow - 1);
        ctx.strokeStyle = done ? "#bef264" : "rgba(148,163,184,0.28)";
        ctx.lineWidth = done ? 3 : 2;
        ctx.beginPath();
        ctx.moveTo(x + 24, cy);
        ctx.lineTo(nx - 24, cy);
        ctx.stroke();
      }

      ctx.save();
      ctx.beginPath();
      ctx.arc(x, cy, active ? 26 : 22, 0, Math.PI * 2);
      ctx.fillStyle = active ? "rgba(190,242,100,0.25)" : done ? "rgba(96,165,250,0.22)" : "rgba(30,41,59,0.7)";
      ctx.fill();
      ctx.strokeStyle = active ? "#bef264" : done ? "#60a5fa" : "#475569";
      ctx.lineWidth = active ? 3 : 2;
      ctx.stroke();
      ctx.fillStyle = active ? "#bef264" : "#f8fafc";
      ctx.font = `700 15px "Inter", sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(done ? "✓" : `${i + 1}`, x, cy);
      ctx.restore();
    }
  }

  // ==================== タイムライン構築 ====================
  function renderMathHtml(tex, plainMath, textMode, renderFn) {
    if (plainMath) {
      return `<div class="dvp-plain-math">${escapeHtml(plainMath)}</div>`;
    }
    if (!tex) return "";
    if (textMode) {
      const lines = String(tex)
        .split(/\s*／\s*/)
        .map((s) => s.trim())
        .filter(Boolean);
      return `<div class="dvp-text-formula">${lines.map((l) => `<div>${escapeHtml(l)}</div>`).join("")}</div>`;
    }
    if (typeof renderFn === "function") {
      return renderFn(tex, true);
    }
    if (globalThis.katex && typeof globalThis.katex.renderToString === "function") {
      try {
        return globalThis.katex.renderToString(String(tex), {
          displayMode: true,
          throwOnError: false,
          strict: "ignore"
        });
      } catch {
        return `<code>${escapeHtml(tex)}</code>`;
      }
    }
    return `<code>${escapeHtml(tex)}</code>`;
  }

  function buildTrackScenes(item, presented, track, renderMathFn) {
    const isConcept = item.kind === "concept";
    const isTerm = item.kind === "term";
    const isTextMode = item.formulaMode === "text";
    const rawSteps = track.steps || [];

    const scenes = [];
    const mainFormula = isConcept
      ? item.symbol || ""
      : isTerm
        ? ""
        : presented.plainFormula || item.formula || "";
    const mainIsPlain = Boolean(!isConcept && !isTerm && presented.plainFormula);

    // Scene 0: Intro（日本語の読み上げ・読解に十分な長さを確保）
    const introSubtitle = isConcept
      ? `${presented.title} — ${item.quickRule || item.summary || ""}`
      : isTerm
        ? `${presented.title}：${item.definition || item.summary || ""}`
        : `${presented.title}（${track.label}）— ${presented.summary || ""}`;
    const introSpokenLen = toSpeechText(introSubtitle).length;

    scenes.push({
      kind: "intro",
      stepIdx: -1,
      badge: isConcept ? "概念ガイド" : isTerm ? "用語解説" : track.label,
      label: "導入",
      subtitle: introSubtitle,
      mathHtml: mainFormula
        ? renderMathHtml(mainIsPlain ? "" : mainFormula, mainIsPlain ? mainFormula : "", isTextMode, renderMathFn)
        : "",
      duration: clamp(4.2 + introSpokenLen * 0.11 + (mainFormula ? 1.5 : 0), 5.5, 13.0),
      speech: introSubtitle
    });

    // Steps 1..N（解説文の長さ＋数式の複雑さに応じて、読み切れる十分な時間を確保）
    let lastMathHtml = scenes[0].mathHtml;
    rawSteps.forEach((st, idx) => {
      const text = st.text || "";
      const rawMath = st.plainMath || st.math || "";
      const hasOwnMath = Boolean(rawMath);
      const mathHtml = hasOwnMath
        ? renderMathHtml(st.math || "", st.plainMath || "", false, renderMathFn)
        : lastMathHtml;
      if (hasOwnMath) lastMathHtml = mathHtml;

      const spokenLen = toSpeechText(text).length;
      const isComplexMath = hasOwnMath && (rawMath.length > 48 || /\\\\|aligned|frac|sum|int/.test(rawMath));
      const mathBonus = hasOwnMath ? (isComplexMath ? 3.2 : 2.0) : 0.4;
      const dur = clamp(5.2 + spokenLen * 0.125 + mathBonus, 6.8, 24.0);
      scenes.push({
        kind: "step",
        stepIdx: idx,
        badge: `Step ${idx + 1} / ${rawSteps.length}`,
        label: `Step ${idx + 1}`,
        subtitle: text,
        mathHtml,
        mathIsCarried: !hasOwnMath,
        duration: dur,
        speech: `ステップ${idx + 1}。${text}`
      });
    });

    // Outro: 完成・まとめ
    const outroSubtitle = isConcept
      ? `まとめ：${item.quickRule || item.summary || ""}`
      : isTerm
        ? `まとめ：${item.summary || item.definition || ""}`
        : (presented.example && presented.example.answer
            ? `導出完了！ 例題の答え目安：${presented.example.answer}`
            : `導出完了！ ${presented.summary || ""}`);
    const outroSpokenLen = toSpeechText(outroSubtitle).length;

    scenes.push({
      kind: "outro",
      stepIdx: rawSteps.length,
      badge: isConcept ? "ガイド完了" : isTerm ? "要点まとめ" : isTextMode ? "要点まとめ" : "導出完了",
      label: "まとめ",
      subtitle: outroSubtitle,
      mathHtml: mainFormula
        ? renderMathHtml(mainIsPlain ? "" : mainFormula, mainIsPlain ? mainFormula : "", isTextMode, renderMathFn)
        : lastMathHtml,
      duration: clamp(4.8 + outroSpokenLen * 0.10, 5.5, 11.0),
      speech: outroSubtitle
    });

    // 開始・終了時刻を付与
    let cursor = 0;
    for (const sc of scenes) {
      sc.start = cursor;
      cursor += sc.duration;
      sc.end = cursor;
    }
    return { scenes, totalDuration: cursor, stepCount: rawSteps.length };
  }

  // ==================== プレイヤー本体 ====================
  function createPlayer(opts) {
    const { item, presented, guide, diagram, renderMathFn, autoplay, onStepChange } = opts;

    // 再生トラック（基本導出＋別証があれば切替可能）
    const tracks = [];
    const primarySteps = item.kind === "term"
      ? (Array.isArray(item.points) && item.points.length > 0 ? item.points : [{ text: item.definition || item.summary || "" }])
      : (Array.isArray(presented.steps) && presented.steps.length > 0 ? presented.steps : [{ text: presented.summary || "" }]);

    tracks.push({
      id: "primary",
      label: item.kind === "concept"
        ? "基本の解説"
        : item.kind === "term"
          ? "要点の解説"
          : (guide && guide.primaryTitle) || (item.formulaMode === "text" ? "要点の整理" : "基本の導出"),
      steps: primarySteps,
      allowCustomAnim: true
    });

    if (guide && Array.isArray(guide.methods)) {
      guide.methods.forEach((m, idx) => {
        if (Array.isArray(m.steps) && m.steps.length > 0) {
          tracks.push({
            id: `alt-${idx}`,
            label: `別証${idx + 1}：${m.title}`,
            shortLabel: `別証${idx + 1}`,
            steps: m.steps,
            allowCustomAnim: false
          });
        }
      });
    }

    const customAnimFn = globalThis.DerivationAnimations ? globalThis.DerivationAnimations.get(item.id) : null;
    const hasCustomAnim = Boolean(customAnimFn);
    const hasSpeech = typeof window !== "undefined" && "speechSynthesis" in window;

    let trackIdx = 0;
    let timeline = buildTrackScenes(item, presented, tracks[0], renderMathFn);
    let stagedShapes = diagram && Array.isArray(diagram.shapes)
      ? assignShapeStages(diagram.shapes, timeline.stepCount)
      : [];

    // 再生状態
    let currentTime = 0;
    let isPlaying = false;
    let hasStarted = false;
    let speedIdx = 1; // 1.0x
    let voiceOn = false;
    let speakingSceneIdx = -1;
    let speechToken = 0;
    let isSpeechBusy = false;
    let speechStartedAt = 0;
    let speechHoldElapsed = 0;
    let postSpeechPause = 0;
    let lastRenderedSceneIdx = -2;
    let rafId = 0;
    let lastFrameTs = 0;
    let destroyed = false;

    // 再生中の下部ボタン折りたたみ状態
    let isControlsCollapsed = false;
    let isPointerInControls = false;
    let collapseTimer = 0;

    // ルートDOM構築
    const root = document.createElement("div");
    root.className = "dvp-player";
    root.dataset.subject = item.subject || "math";

    // トラック切替バー（別証がある場合のみ表示）
    let trackBar = null;
    if (tracks.length > 1) {
      trackBar = document.createElement("div");
      trackBar.className = "dvp-track-bar";
      trackBar.setAttribute("role", "tablist");
      trackBar.setAttribute("aria-label", "導出パターンの切替");
      tracks.forEach((tr, idx) => {
        const tb = document.createElement("button");
        tb.type = "button";
        tb.className = "dvp-track-btn";
        tb.setAttribute("role", "tab");
        tb.setAttribute("aria-selected", String(idx === 0));
        tb.textContent = idx === 0 ? "基本導出" : tr.shortLabel;
        tb.title = tr.label;
        tb.addEventListener("click", () => selectTrack(idx, isPlaying));
        trackBar.appendChild(tb);
      });
      root.appendChild(trackBar);
    }

    // 動画ステージ（16:9 相当のシアター枠）
    const stage = document.createElement("div");
    stage.className = "dvp-stage";

    // 上部HUD（チャプターバッジ＋種類バッジ＋全画面時の閉じるボタン）
    const hud = document.createElement("div");
    hud.className = "dvp-hud";
    const hudLeft = document.createElement("div");
    hudLeft.className = "dvp-hud-left";
    const sceneBadge = document.createElement("span");
    sceneBadge.className = "dvp-scene-badge";
    const hudTitle = document.createElement("span");
    hudTitle.className = "dvp-hud-title";
    hudTitle.textContent = presented.title;
    hudLeft.append(sceneBadge, hudTitle);

    const hudRight = document.createElement("div");
    hudRight.className = "dvp-hud-right";
    const kindBadge = document.createElement("span");
    kindBadge.className = "dvp-kind-badge" + (hasCustomAnim ? " is-custom" : "");
    kindBadge.textContent = hasCustomAnim ? "✦ 専用アニメーション" : "図解ステップ動画";
    const fsCloseBtn = document.createElement("button");
    fsCloseBtn.type = "button";
    fsCloseBtn.className = "dvp-fs-close";
    fsCloseBtn.setAttribute("aria-label", "全画面を閉じる");
    fsCloseBtn.textContent = "✕ 閉じる";
    fsCloseBtn.hidden = true;
    hudRight.append(kindBadge, fsCloseBtn);
    hud.append(hudLeft, hudRight);

    // Canvas
    const canvasWrap = document.createElement("div");
    canvasWrap.className = "dvp-canvas-wrap";
    const canvas = document.createElement("canvas");
    canvas.className = "dvp-canvas";
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", `${presented.title} の導出アニメーション`);
    canvasWrap.appendChild(canvas);

    // 数式オーバーレイ枠
    const mathStage = document.createElement("div");
    mathStage.className = "dvp-math-stage";
    mathStage.setAttribute("aria-live", "polite");

    // 字幕バー（上端に現在ステップの進捗ラインを表示）
    const subtitleBar = document.createElement("div");
    subtitleBar.className = "dvp-subtitle";
    subtitleBar.setAttribute("aria-live", "polite");
    const stepProgTrack = document.createElement("div");
    stepProgTrack.className = "dvp-step-prog-track";
    const stepProgFill = document.createElement("div");
    stepProgFill.className = "dvp-step-prog-fill";
    stepProgTrack.appendChild(stepProgFill);
    const subtitleTextEl = document.createElement("div");
    subtitleTextEl.className = "dvp-subtitle-text";
    subtitleBar.append(stepProgTrack, subtitleTextEl);

    const ICONS = {
      play: `<svg viewBox="0 0 20 20" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M5.5 3.8v12.4a.8.8 0 0 0 1.22.68l9.8-6.2a.8.8 0 0 0 0-1.36l-9.8-6.2A.8.8 0 0 0 5.5 3.8z"/></svg>`,
      pause: `<svg viewBox="0 0 20 20" width="16" height="16" fill="currentColor" aria-hidden="true"><rect x="4.5" y="3.5" width="4" height="13" rx="1"/><rect x="11.5" y="3.5" width="4" height="13" rx="1"/></svg>`,
      replay: `<svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 10a5.5 5.5 0 1 0 1.6-3.9L4.5 7.7"/><path d="M4.5 3.8v3.9h3.9"/></svg>`,
      prev: `<svg viewBox="0 0 20 20" width="15" height="15" fill="currentColor" aria-hidden="true"><rect x="4" y="4.5" width="2.2" height="11" rx=".6"/><path d="M15.2 4.8v10.4a.6.6 0 0 1-.95.48L7.2 10.48a.6.6 0 0 1 0-.96l7.05-5.2a.6.6 0 0 1 .95.48z"/></svg>`,
      next: `<svg viewBox="0 0 20 20" width="15" height="15" fill="currentColor" aria-hidden="true"><rect x="13.8" y="4.5" width="2.2" height="11" rx=".6"/><path d="M4.8 4.8v10.4a.6.6 0 0 0 .95.48l7.05-5.2a.6.6 0 0 0 0-.96l-7.05-5.2a.6.6 0 0 0-.95.48z"/></svg>`,
      volOff: `<svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7.5h3.2L10 4v12l-3.8-3.5H3z"/><path d="M13.5 7.5l4 5m0-5l-4 5"/></svg>`,
      volOn: `<svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7.5h3.2L10 4v12l-3.8-3.5H3z"/><path d="M13 7.2a4 4 0 0 1 0 5.6"/><path d="M15.3 4.8a7.2 7.2 0 0 1 0 10.4"/></svg>`,
      expand: `<svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 7.5v-4h4M12.5 3.5h4v4M16.5 12.5v4h-4M7.5 16.5h-4v-4"/></svg>`,
      compress: `<svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.5 3.5v4h-4M16.5 7.5h-4v-4M12.5 16.5v-4h4M3.5 12.5h4v4"/></svg>`,
      chevDown: `<svg viewBox="0 0 20 20" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 7.5l5 5 5-5"/></svg>`,
      chevUp: `<svg viewBox="0 0 20 20" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l5-5 5 5"/></svg>`
    };
    let lastPlayIconState = "";

    // 再生前ポスターオーバーレイ
    const poster = document.createElement("button");
    poster.type = "button";
    poster.className = "dvp-poster-overlay";
    poster.setAttribute("aria-label", `${presented.title} の動画を再生`);
    poster.innerHTML = `
      <span class="dvp-big-play" aria-hidden="true">${ICONS.play.replace('width="16" height="16"', 'width="28" height="28"')}</span>
      <span class="dvp-poster-meta">
        <span class="dvp-poster-cta">${item.kind === "concept" ? "概念解説動画を再生" : item.formulaMode === "text" ? "解説動画を再生" : "導出動画を再生"}</span>
        <span class="dvp-poster-dur">${formatTime(timeline.totalDuration)} · ${timeline.stepCount}ステップ${hasCustomAnim ? " · 専用アニメ" : ""}</span>
      </span>
    `;
    poster.addEventListener("click", (e) => {
      e.stopPropagation();
      play();
    });

    stage.append(hud, canvasWrap, mathStage, subtitleBar, poster);
    stage.addEventListener("click", (e) => {
      if (e.target.closest("button")) return;
      toggle();
    });
    root.appendChild(stage);

    // コントロールバー（シークバー＋スリム開閉バー＋折りたたみ可能なボタン一覧＆チャプター）
    const controls = document.createElement("div");
    controls.className = "dvp-controls";

    const scrubWrap = document.createElement("div");
    scrubWrap.className = "dvp-scrub-wrap";
    const scrubTrack = document.createElement("div");
    scrubTrack.className = "dvp-scrub-track";
    scrubTrack.setAttribute("role", "slider");
    scrubTrack.setAttribute("tabindex", "0");
    scrubTrack.setAttribute("aria-label", "動画の再生位置");
    scrubTrack.setAttribute("aria-valuemin", "0");
    scrubTrack.setAttribute("aria-valuemax", String(Math.round(timeline.totalDuration)));
    scrubTrack.setAttribute("aria-valuenow", "0");

    const scrubFill = document.createElement("div");
    scrubFill.className = "dvp-scrub-fill";
    const scrubThumb = document.createElement("div");
    scrubThumb.className = "dvp-scrub-thumb";
    const scrubTicks = document.createElement("div");
    scrubTicks.className = "dvp-scrub-ticks";
    const scrubTip = document.createElement("div");
    scrubTip.className = "dvp-scrub-tip";
    scrubTip.hidden = true;

    scrubTrack.append(scrubFill, scrubTicks, scrubThumb, scrubTip);
    scrubWrap.appendChild(scrubTrack);

    // 再生中に下部ボタン一覧を折りたたむためのスリム状態・開閉バー
    const controlsMini = document.createElement("div");
    controlsMini.className = "dvp-controls-mini";
    const miniStatus = document.createElement("span");
    miniStatus.className = "dvp-mini-status";
    const controlsToggleBtn = document.createElement("button");
    controlsToggleBtn.type = "button";
    controlsToggleBtn.className = "dvp-controls-toggle-btn";
    controlsToggleBtn.setAttribute("aria-expanded", "true");
    controlsToggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (isControlsCollapsed) {
        setControlsCollapsed(false);
        if (isPlaying) scheduleControlsCollapse(5000);
      } else {
        setControlsCollapsed(true);
      }
    });
    controlsMini.append(miniStatus, controlsToggleBtn);

    // 折りたたみ本体（操作ボタン行＋チャプター一覧行）
    const controlsBody = document.createElement("div");
    controlsBody.className = "dvp-controls-body";
    const controlsBodyInner = document.createElement("div");
    controlsBodyInner.className = "dvp-controls-body-inner";

    const barRow = document.createElement("div");
    barRow.className = "dvp-bar-row";

    const leftBtns = document.createElement("div");
    leftBtns.className = "dvp-btn-group";

    const playBtn = document.createElement("button");
    playBtn.type = "button";
    playBtn.className = "dvp-btn dvp-btn-play";
    playBtn.setAttribute("aria-label", "再生");
    playBtn.title = "再生 / 一時停止 (Space)";
    playBtn.innerHTML = ICONS.play;
    playBtn.addEventListener("click", toggle);

    const prevStepBtn = document.createElement("button");
    prevStepBtn.type = "button";
    prevStepBtn.className = "dvp-btn";
    prevStepBtn.setAttribute("aria-label", "前のステップへ");
    prevStepBtn.title = "前のステップ";
    prevStepBtn.innerHTML = ICONS.prev;
    prevStepBtn.addEventListener("click", () => {
      const idx = findSceneIndex(currentTime);
      jumpToScene(Math.max(0, idx - 1));
    });

    const nextStepBtn = document.createElement("button");
    nextStepBtn.type = "button";
    nextStepBtn.className = "dvp-btn";
    nextStepBtn.setAttribute("aria-label", "次のステップへ");
    nextStepBtn.title = "次のステップ";
    nextStepBtn.innerHTML = ICONS.next;
    nextStepBtn.addEventListener("click", () => {
      const idx = findSceneIndex(currentTime);
      jumpToScene(Math.min(timeline.scenes.length - 1, idx + 1));
    });

    const timeEl = document.createElement("span");
    timeEl.className = "dvp-time";

    leftBtns.append(playBtn, prevStepBtn, nextStepBtn, timeEl);

    const rightBtns = document.createElement("div");
    rightBtns.className = "dvp-btn-group";

    const speedBtn = document.createElement("button");
    speedBtn.type = "button";
    speedBtn.className = "dvp-btn dvp-btn-pill";
    speedBtn.title = "再生速度を切り替え";
    speedBtn.textContent = "1.0×";
    speedBtn.addEventListener("click", () => {
      speedIdx = (speedIdx + 1) % SPEEDS.length;
      speedBtn.textContent = `${SPEEDS[speedIdx].toFixed(SPEEDS[speedIdx] % 1 === 0 ? 1 : 2).replace(/0$/, "")}×`;
    });

    let voiceBtn = null;
    if (hasSpeech) {
      voiceBtn = document.createElement("button");
      voiceBtn.type = "button";
      voiceBtn.className = "dvp-btn dvp-btn-pill dvp-btn-voice";
      voiceBtn.setAttribute("aria-pressed", "false");
      voiceBtn.title = "音声読み上げの ON / OFF";
      voiceBtn.innerHTML = `${ICONS.volOff}<span>音声</span>`;
      voiceBtn.addEventListener("click", () => {
        voiceOn = !voiceOn;
        voiceBtn.setAttribute("aria-pressed", String(voiceOn));
        voiceBtn.innerHTML = voiceOn ? `${ICONS.volOn}<span>音声ON</span>` : `${ICONS.volOff}<span>音声</span>`;
        if (!voiceOn) {
          stopSpeechQueue();
        } else if (isPlaying) {
          speakScene(findSceneIndex(currentTime));
        }
      });
      rightBtns.appendChild(voiceBtn);
    }

    const expandBtn = document.createElement("button");
    expandBtn.type = "button";
    expandBtn.className = "dvp-btn";
    expandBtn.setAttribute("aria-label", "全画面表示に切り替え");
    expandBtn.title = "全画面表示 (Esc で解除)";
    expandBtn.innerHTML = ICONS.expand;
    expandBtn.addEventListener("click", toggleExpand);
    fsCloseBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      exitExpand();
    });

    rightBtns.append(speedBtn, expandBtn);
    barRow.append(leftBtns, rightBtns);

    // チャプター早送りピル（導入・Step 1・Step 2・…・まとめ）
    const chapterBar = document.createElement("div");
    chapterBar.className = "dvp-chapter-bar";
    chapterBar.setAttribute("role", "group");
    chapterBar.setAttribute("aria-label", "チャプター移動");

    controlsBodyInner.append(barRow, chapterBar);
    controlsBody.appendChild(controlsBodyInner);
    controls.append(scrubWrap, controlsMini, controlsBody);
    root.appendChild(controls);

    // ==================== 再生中の操作バー折りたたみ制御 ====================
    function clearCollapseTimer() {
      if (collapseTimer) {
        clearTimeout(collapseTimer);
        collapseTimer = 0;
      }
    }

    let lastToggleBtnCollapsed = null;
    function syncControlsCollapseUI() {
      root.classList.toggle("is-controls-collapsed", isControlsCollapsed);
      root.classList.toggle("is-playing", isPlaying);
      if (controlsMini.hidden !== !hasStarted) {
        controlsMini.hidden = !hasStarted;
      }
      if (lastToggleBtnCollapsed !== isControlsCollapsed) {
        lastToggleBtnCollapsed = isControlsCollapsed;
        controlsToggleBtn.setAttribute("aria-expanded", String(!isControlsCollapsed));
        controlsToggleBtn.setAttribute("aria-label", isControlsCollapsed ? "操作ボタンとチャプターを開く" : "操作ボタンとチャプターを折りたたむ");
        controlsToggleBtn.innerHTML = isControlsCollapsed
          ? `<span>操作を開く</span>${ICONS.chevDown}`
          : `<span>折りたたむ</span>${ICONS.chevUp}`;
      }
    }

    function setControlsCollapsed(collapsed) {
      clearCollapseTimer();
      isControlsCollapsed = Boolean(collapsed);
      syncControlsCollapseUI();
      if (isExpanded) {
        requestAnimationFrame(() => {
          if (!destroyed) drawCurrentFrame();
        });
      }
    }

    function scheduleControlsCollapse(delayMs = 1600, force = false) {
      clearCollapseTimer();
      if (!isPlaying || destroyed) return;
      collapseTimer = setTimeout(() => {
        collapseTimer = 0;
        if (!destroyed && isPlaying && (force || !isPointerInControls)) {
          setControlsCollapsed(true);
        }
      }, delayMs);
    }

    controls.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "mouse") {
        isPointerInControls = true;
        if (!isControlsCollapsed) clearCollapseTimer();
      }
    });
    controls.addEventListener("pointerleave", (e) => {
      if (e.pointerType === "mouse") {
        isPointerInControls = false;
        if (isPlaying && !isControlsCollapsed) {
          scheduleControlsCollapse(2400, false);
        }
      }
    });
    controlsBody.addEventListener("pointerdown", () => {
      if (isPlaying) scheduleControlsCollapse(5000, false);
    });

    // ==================== 内部ロジック ====================
    let chapterBtns = [];
    function rebuildTicks() {
      scrubTicks.innerHTML = "";
      chapterBar.innerHTML = "";
      chapterBtns = [];
      timeline.scenes.forEach((sc, i) => {
        if (i > 0) {
          const tick = document.createElement("span");
          tick.className = "dvp-scrub-tick";
          tick.style.left = `${(sc.start / timeline.totalDuration) * 100}%`;
          tick.title = `${sc.label} (${formatTime(sc.start)})`;
          scrubTicks.appendChild(tick);
        }
        const cb = document.createElement("button");
        cb.type = "button";
        cb.className = "dvp-chapter-btn";
        cb.textContent = sc.label;
        cb.title = `${sc.label} (${formatTime(sc.start)}) へ移動`;
        cb.addEventListener("click", () => {
          jumpToScene(i);
          if (!isPlaying) play();
          else scheduleControlsCollapse(1400, true);
        });
        chapterBar.appendChild(cb);
        chapterBtns.push(cb);
      });
      scrubTrack.setAttribute("aria-valuemax", String(Math.round(timeline.totalDuration)));
    }

    function stopSpeechQueue() {
      speechToken++;
      cancelSpeech();
      isSpeechBusy = false;
      speechHoldElapsed = 0;
      postSpeechPause = 0;
    }

    function selectTrack(idx, autoPlayAfter) {
      if (idx < 0 || idx >= tracks.length) return;
      trackIdx = idx;
      stopSpeechQueue();
      speakingSceneIdx = -1;
      lastRenderedSceneIdx = -2;
      currentTime = 0;
      timeline = buildTrackScenes(item, presented, tracks[trackIdx], renderMathFn);
      stagedShapes = diagram && Array.isArray(diagram.shapes)
        ? assignShapeStages(diagram.shapes, timeline.stepCount)
        : [];
      rebuildTicks();

      if (trackBar) {
        [...trackBar.children].forEach((b, i) => b.setAttribute("aria-selected", String(i === trackIdx)));
      }
      const useCustom = hasCustomAnim && tracks[trackIdx].allowCustomAnim;
      kindBadge.textContent = useCustom ? "✦ 専用アニメーション" : "図解ステップ動画";
      kindBadge.classList.toggle("is-custom", useCustom);

      const durSpan = poster.querySelector(".dvp-poster-dur");
      if (durSpan) {
        durSpan.textContent = `${formatTime(timeline.totalDuration)} · ${timeline.stepCount}ステップ${useCustom ? " · 専用アニメ" : ""}`;
      }

      if (autoPlayAfter) {
        play();
      } else {
        drawCurrentFrame();
      }
    }

    function findSceneIndex(t) {
      for (let i = timeline.scenes.length - 1; i >= 0; i--) {
        if (t >= timeline.scenes[i].start - 0.0001) return i;
      }
      return 0;
    }

    function speakScene(scIdx) {
      if (!voiceOn || !hasSpeech || destroyed) return;
      const sc = timeline.scenes[scIdx];
      if (!sc || !sc.speech) return;
      stopSpeechQueue();
      const myToken = speechToken;
      speakingSceneIdx = scIdx;
      const chunks = splitSpeechChunks(sc.speech);
      if (chunks.length === 0) return;

      isSpeechBusy = true;
      speechStartedAt = Date.now();
      speechHoldElapsed = 0;
      postSpeechPause = 0;

      const speakChunkAt = (chunkIdx) => {
        if (destroyed || !voiceOn || myToken !== speechToken) return;
        if (chunkIdx >= chunks.length) {
          isSpeechBusy = false;
          postSpeechPause = 0.6;
          return;
        }
        try {
          const utt = new SpeechSynthesisUtterance(chunks[chunkIdx]);
          utt.lang = "ja-JP";
          const v = pickJapaneseVoice();
          if (v) utt.voice = v;
          utt.rate = clamp(SPEEDS[speedIdx], 0.75, 1.8);
          utt.onend = () => {
            if (myToken !== speechToken) return;
            speakChunkAt(chunkIdx + 1);
          };
          utt.onerror = () => {
            if (myToken !== speechToken) return;
            isSpeechBusy = false;
            postSpeechPause = 0.3;
          };
          window.speechSynthesis.speak(utt);
        } catch {
          isSpeechBusy = false;
          postSpeechPause = 0;
        }
      };

      speakChunkAt(0);
    }

    function drawCanvas(sceneIdx, sceneP, totalP, elapsedTime) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = STAGE_W * dpr;
      const targetH = STAGE_H * dpr;
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.fillStyle = "#0e1526";
      ctx.fillRect(0, 0, STAGE_W, STAGE_H);

      const sc = timeline.scenes[sceneIdx] || timeline.scenes[0];
      // ステップの最初の 65% で描画・動きを 100% 完了させ、残り 35% は完成図をしっかり見ながら解説を聞き終えられるようにする
      const animP = clamp01(sceneP / 0.65);
      const stepAlignedTotalP = !sc
        ? clamp01(totalP)
        : sc.kind === "intro"
          ? clamp01(animP * 0.12)
          : sc.kind === "outro"
            ? 1
            : clamp01((sc.stepIdx + animP) / Math.max(1, timeline.stepCount));

      const animState = {
        sceneIdx,
        sceneCount: timeline.scenes.length,
        stepIdx: sc ? sc.stepIdx : 0,
        stepCount: timeline.stepCount,
        p: animP,
        rawP: clamp01(sceneP),
        totalP: stepAlignedTotalP,
        time: elapsedTime,
        item
      };

      const useCustom = hasCustomAnim && tracks[trackIdx].allowCustomAnim;
      if (useCustom && customAnimFn) {
        try {
          customAnimFn(ctx, STAGE_W, STAGE_H, animState);
        } catch {
          renderUniversalDiagramFrame(ctx, STAGE_W, STAGE_H, animState, diagram, stagedShapes);
        }
      } else {
        renderUniversalDiagramFrame(ctx, STAGE_W, STAGE_H, animState, diagram, stagedShapes);
      }

      ctx.restore();
    }

    function drawCurrentFrame() {
      // 未再生ポスター状態では見映えのよいプレビュー位置を描画
      const previewMode = !hasStarted && currentTime === 0;
      const renderT = previewMode ? Math.min(timeline.totalDuration * 0.62, timeline.totalDuration - 0.5) : currentTime;
      const scIdx = findSceneIndex(renderT);
      const sc = timeline.scenes[scIdx];
      const sceneP = sc && sc.duration > 0 ? clamp01((renderT - sc.start) / sc.duration) : 1;
      const totalP = timeline.totalDuration > 0 ? clamp01(renderT / timeline.totalDuration) : 0;

      drawCanvas(scIdx, sceneP, totalP, renderT);

      const displayScIdx = previewMode ? 0 : scIdx;
      const displaySc = timeline.scenes[displayScIdx];
      if (displayScIdx !== lastRenderedSceneIdx) {
        lastRenderedSceneIdx = displayScIdx;
        sceneBadge.textContent = displaySc.badge;
        sceneBadge.classList.toggle("is-done", displaySc.kind === "outro");
        subtitleTextEl.textContent = displaySc.subtitle;
        mathStage.innerHTML = displaySc.mathHtml || "";
        mathStage.hidden = !displaySc.mathHtml;
        mathStage.classList.toggle("is-carried", Boolean(displaySc.mathIsCarried));
        mathStage.classList.remove("is-flash");
        void mathStage.offsetWidth;
        mathStage.classList.add("is-flash");

        chapterBtns.forEach((cb, i) => {
          cb.classList.toggle("is-active", i === displayScIdx);
          cb.setAttribute("aria-current", i === displayScIdx ? "step" : "false");
        });

        if (typeof onStepChange === "function" && hasStarted) {
          onStepChange(displaySc.stepIdx, trackIdx);
        }
      }

      // ステップ進捗バー＆タイムラインUI更新
      stepProgFill.style.width = `${previewMode ? 0 : sceneP * 100}%`;
      const pct = timeline.totalDuration > 0 ? clamp01(currentTime / timeline.totalDuration) * 100 : 0;
      scrubFill.style.width = `${pct}%`;
      scrubThumb.style.left = `${pct}%`;
      scrubTrack.setAttribute("aria-valuenow", String(Math.round(currentTime)));
      const timeStr = `${formatTime(currentTime)} / ${formatTime(timeline.totalDuration)}`;
      if (timeEl.textContent !== timeStr) timeEl.textContent = timeStr;
      const isHoldingSpeech = Boolean(voiceOn && isSpeechBusy && sc && currentTime >= sc.end - 0.06);
      const nextMiniText = isPlaying
        ? (isHoldingSpeech ? `${timeStr} · 解説読み上げ中` : `${timeStr} · 再生中（タップで停止）`)
        : `${timeStr} · 一時停止`;
      if (miniStatus.textContent !== nextMiniText) miniStatus.textContent = nextMiniText;

      const isEnded = currentTime >= timeline.totalDuration - 0.02;
      const nextIconState = isPlaying ? "pause" : isEnded ? "replay" : "play";
      if (nextIconState !== lastPlayIconState) {
        lastPlayIconState = nextIconState;
        playBtn.innerHTML = ICONS[nextIconState];
        playBtn.setAttribute("aria-label", isPlaying ? "一時停止" : isEnded ? "もう一度再生" : "再生");
      }
      poster.hidden = hasStarted;
      syncControlsCollapseUI();
    }

    function tick(ts) {
      if (destroyed || !isPlaying) return;
      if (!lastFrameTs) lastFrameTs = ts;
      const dt = Math.min(0.1, (ts - lastFrameTs) / 1000);
      lastFrameTs = ts;

      const curScIdx = findSceneIndex(currentTime);
      const curSc = timeline.scenes[curScIdx];

      // 音声合成エンジンが非対応・無音で終了してしまった場合のスタック防止
      if (voiceOn && isSpeechBusy && Date.now() - speechStartedAt > 1800) {
        try {
          if (window.speechSynthesis && !window.speechSynthesis.speaking && !window.speechSynthesis.pending) {
            isSpeechBusy = false;
          }
        } catch {
          isSpeechBusy = false;
        }
      }

      // 音声読み上げ中は、そのステップの全文章を読み終えて一呼吸おくまで次のステップへ進めない
      const nextTime = currentTime + dt * SPEEDS[speedIdx];
      const atSceneEnd = Boolean(curSc && nextTime >= curSc.end - 0.03);
      if (voiceOn && atSceneEnd && isSpeechBusy && speechHoldElapsed < 45) {
        speechHoldElapsed += dt;
        currentTime = Math.min(curSc.end - 0.02, Math.max(currentTime, curSc.end - 0.03));
      } else if (voiceOn && atSceneEnd && postSpeechPause > 0) {
        postSpeechPause = Math.max(0, postSpeechPause - dt);
        currentTime = Math.min(curSc.end - 0.02, Math.max(currentTime, curSc.end - 0.03));
      } else {
        currentTime = Math.min(timeline.totalDuration, nextTime);
      }

      const newScIdx = findSceneIndex(currentTime);
      if (voiceOn && newScIdx !== speakingSceneIdx) {
        speakScene(newScIdx);
      }

      drawCurrentFrame();

      if (currentTime >= timeline.totalDuration - 0.01) {
        isPlaying = false;
        rafId = 0;
        setControlsCollapsed(false);
        drawCurrentFrame();
        return;
      }
      rafId = requestAnimationFrame(tick);
    }

    function play() {
      if (destroyed) return;
      // 他のプレイヤーを停止
      for (const inst of activeInstances) {
        if (inst !== api) inst.pause();
      }
      if (currentTime >= timeline.totalDuration - 0.05) {
        currentTime = 0;
        speakingSceneIdx = -1;
      }
      hasStarted = true;
      isPlaying = true;
      lastFrameTs = 0;
      const scIdx = findSceneIndex(currentTime);
      if (voiceOn && scIdx !== speakingSceneIdx) {
        speakScene(scIdx);
      }
      scheduleControlsCollapse(1400, true);
      drawCurrentFrame();
      if (!rafId) rafId = requestAnimationFrame(tick);
    }

    function pause() {
      isPlaying = false;
      clearCollapseTimer();
      isControlsCollapsed = false;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      stopSpeechQueue();
      drawCurrentFrame();
    }

    function toggle() {
      if (isPlaying) pause();
      else play();
    }

    function seekTo(sec) {
      hasStarted = true;
      currentTime = clamp(sec, 0, timeline.totalDuration);
      speakingSceneIdx = -1;
      stopSpeechQueue();
      const scIdx = findSceneIndex(currentTime);
      if (isPlaying && voiceOn) {
        speakScene(scIdx);
      }
      drawCurrentFrame();
    }

    function jumpToScene(scIdx) {
      const idx = clamp(scIdx, 0, timeline.scenes.length - 1);
      seekTo(timeline.scenes[idx].start + 0.02);
    }

    function jumpToStep(stepIdx, playNow = true) {
      // Scene 0 = intro, Scene 1+ = step 0+
      const targetScIdx = clamp(stepIdx + 1, 1, timeline.scenes.length - 1);
      jumpToScene(targetScIdx);
      if (playNow && !isPlaying) play();
    }

    // ==================== 全画面・拡大シアター表示（bodyポータル＋Native Fullscreen対応） ====================
    // 親要素の transform / animation / overflow の影響を一切受けないよう、拡大時は body 直下へ一時移動する
    let isExpanded = false;
    let portalPlaceholder = null;
    let portalHost = null;
    let enteredNativeFs = false;
    let nativeFsEnteredAt = 0;

    function getNativeFullscreenEl() {
      return document.fullscreenElement || document.webkitFullscreenElement || null;
    }

    function syncExpandUI(active) {
      fsCloseBtn.hidden = !active;
      expandBtn.innerHTML = active ? ICONS.compress : ICONS.expand;
      expandBtn.setAttribute("aria-label", active ? "全画面を閉じる" : "全画面表示に切り替え");
      expandBtn.title = active ? "全画面を閉じる (Esc)" : "全画面表示 (Esc で解除)";
      // 画面サイズ変化後に即座にフレームを再描画して鮮明に保つ
      requestAnimationFrame(() => {
        if (!destroyed) drawCurrentFrame();
      });
    }

    function mountPortal() {
      if (portalHost) return;
      portalPlaceholder = document.createComment("dvp-portal-placeholder");
      if (root.parentNode) {
        root.parentNode.insertBefore(portalPlaceholder, root);
      }
      portalHost = document.createElement("div");
      portalHost.className = "dvp-fs-host";
      portalHost.appendChild(root);
      document.body.appendChild(portalHost);
      document.documentElement.classList.add("is-dvp-fullscreen");
      document.body.classList.add("is-dvp-fullscreen");
      root.classList.add("is-expanded");
      isExpanded = true;
      syncExpandUI(true);
    }

    function unmountPortal() {
      enteredNativeFs = false;
      nativeFsEnteredAt = 0;
      if (portalHost) {
        if (portalPlaceholder && portalPlaceholder.parentNode) {
          portalPlaceholder.parentNode.insertBefore(root, portalPlaceholder);
          portalPlaceholder.parentNode.removeChild(portalPlaceholder);
        }
        if (portalHost.parentNode) portalHost.parentNode.removeChild(portalHost);
        portalHost = null;
        portalPlaceholder = null;
      }
      root.classList.remove("is-expanded");
      document.documentElement.classList.remove("is-dvp-fullscreen");
      document.body.classList.remove("is-dvp-fullscreen");
      isExpanded = false;
      syncExpandUI(false);
    }

    function enterExpand() {
      enteredNativeFs = false;
      nativeFsEnteredAt = 0;
      mountPortal();
      if (isPlaying && !isControlsCollapsed) {
        scheduleControlsCollapse(1200, true);
      }
      // PC ではブラウザのネイティブ全画面も試行（非対応・拒否・直後の自動解除時はビューポート全画面を維持）
      const reqFs = portalHost && (portalHost.requestFullscreen || portalHost.webkitRequestFullscreen);
      if (reqFs && window.innerWidth >= 720) {
        try {
          const res = reqFs.call(portalHost);
          if (res && typeof res.catch === "function") {
            res.catch(() => {
              enteredNativeFs = false;
              syncExpandUI(true);
            });
          }
        } catch {
          enteredNativeFs = false;
        }
      }
    }

    function exitExpand() {
      enteredNativeFs = false;
      nativeFsEnteredAt = 0;
      const fsEl = getNativeFullscreenEl();
      if (fsEl && (fsEl === portalHost || fsEl === root)) {
        const exitFs = document.exitFullscreen || document.webkitExitFullscreen;
        if (exitFs) {
          try {
            const res = exitFs.call(document);
            if (res && typeof res.catch === "function") res.catch(() => {});
          } catch {
            // ignore
          }
        }
      }
      if (isExpanded || portalHost) {
        unmountPortal();
      }
    }

    function toggleExpand() {
      const fsEl = getNativeFullscreenEl();
      if (isExpanded || (fsEl && (fsEl === portalHost || fsEl === root))) {
        exitExpand();
      } else {
        enterExpand();
      }
    }

    function onFullscreenChange() {
      const fsEl = getNativeFullscreenEl();
      if (fsEl && (fsEl === portalHost || fsEl === root)) {
        enteredNativeFs = true;
        nativeFsEnteredAt = Date.now();
        syncExpandUI(true);
      } else if (!fsEl && isExpanded && portalHost) {
        // ネイティブ全画面に正常滞在したあとユーザーが Esc 等で抜けた場合のみポータルも解除
        if (enteredNativeFs && Date.now() - nativeFsEnteredAt > 450) {
          unmountPortal();
        } else {
          enteredNativeFs = false;
          syncExpandUI(true);
        }
      }
    }
    document.addEventListener("fullscreenchange", onFullscreenChange);
    document.addEventListener("webkitfullscreenchange", onFullscreenChange);

    // シークバーのポインタードラッグ操作
    function pointerTimeFromEvent(e) {
      const rect = scrubTrack.getBoundingClientRect();
      const clientX = e.touches && e.touches[0] ? e.touches[0].clientX : e.clientX;
      const ratio = clamp01((clientX - rect.left) / Math.max(1, rect.width));
      return { ratio, sec: ratio * timeline.totalDuration };
    }

    let dragging = false;
    scrubTrack.addEventListener("pointerdown", (e) => {
      dragging = true;
      try { scrubTrack.setPointerCapture(e.pointerId); } catch {}
      const { sec } = pointerTimeFromEvent(e);
      seekTo(sec);
    });
    scrubTrack.addEventListener("pointermove", (e) => {
      const { ratio, sec } = pointerTimeFromEvent(e);
      const sc = timeline.scenes[findSceneIndex(sec)];
      scrubTip.textContent = `${sc ? sc.label : ""} (${formatTime(sec)})`;
      scrubTip.style.left = `${clamp(ratio * 100, 8, 92)}%`;
      scrubTip.hidden = false;
      if (dragging) seekTo(sec);
    });
    scrubTrack.addEventListener("pointerup", () => { dragging = false; });
    scrubTrack.addEventListener("pointercancel", () => { dragging = false; });
    scrubTrack.addEventListener("pointerleave", () => { if (!dragging) scrubTip.hidden = true; });
    scrubTrack.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") { e.preventDefault(); seekTo(currentTime - 2); }
      else if (e.key === "ArrowRight") { e.preventDefault(); seekTo(currentTime + 2); }
    });

    function destroy() {
      destroyed = true;
      clearCollapseTimer();
      document.removeEventListener("fullscreenchange", onFullscreenChange);
      document.removeEventListener("webkitfullscreenchange", onFullscreenChange);
      exitExpand();
      pause();
      activeInstances.delete(api);
    }

    const api = {
      element: root,
      play,
      pause,
      toggle,
      seekTo,
      jumpToStep,
      selectTrack,
      exitExpand,
      isExpanded: () => isExpanded,
      destroy,
      isPlaying: () => isPlaying
    };

    activeInstances.add(api);
    rebuildTicks();
    drawCurrentFrame();

    if (autoplay) {
      requestAnimationFrame(() => {
        if (!destroyed) play();
      });
    }

    return api;
  }

  function stopAll() {
    for (const inst of [...activeInstances]) {
      inst.destroy();
    }
    activeInstances.clear();
    cancelSpeech();
  }

  function exitActiveExpand() {
    for (const inst of [...activeInstances]) {
      if (inst.isExpanded && inst.isExpanded()) {
        inst.exitExpand();
        return true;
      }
    }
    return false;
  }

  function toggleActive() {
    const arr = [...activeInstances];
    if (arr.length === 0) return false;
    arr[arr.length - 1].toggle();
    return true;
  }

  globalThis.DerivationVideoPlayer = {
    createPlayer,
    stopAll,
    toggleActive,
    exitActiveExpand
  };
}

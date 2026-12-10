"use strict";
{
  // 概念・記号ガイド内の「手を動かして試せる」インタラクティブ学習ラボ
  function renderTex(tex, display) {
    if (globalThis.katex && typeof globalThis.katex.renderToString === "function") {
      try {
        return globalThis.katex.renderToString(String(tex), {
          displayMode: Boolean(display),
          throwOnError: false,
          strict: "ignore"
        });
      } catch {
        return `<code>${tex}</code>`;
      }
    }
    return `<code>${tex}</code>`;
  }

  // ==================== 1. Σ（シグマ）書き下し＆合計シミュレーター ====================
  function createSigmaLab() {
    const exprs = [
      { id: "k", label: "k", tex: "k", fn: (k) => k, termStr: (k) => `${k}`, formulaNote: (s, n) => s === 1 ? `公式 ½n(n+1) = ½·${n}·${n + 1} = ${(n * (n + 1)) / 2}` : null },
      { id: "2k+1", label: "2k + 1", tex: "(2k+1)", fn: (k) => 2 * k + 1, termStr: (k) => `${2 * k + 1}`, formulaNote: (s, n) => s === 1 ? `1から始まる奇数の和 ＝ n² + 2n = ${n * n + 2 * n}` : null },
      { id: "k2", label: "k²", tex: "k^2", fn: (k) => k * k, termStr: (k) => `${k * k}`, formulaNote: (s, n) => s === 1 ? `公式 ⅙n(n+1)(2n+1) = ${(n * (n + 1) * (2 * n + 1)) / 6}` : null },
      { id: "const3", label: "3（定数）", tex: "3", fn: () => 3, termStr: () => "3", formulaNote: (s, n) => `定数 3 × 項数 ${n - s + 1} 個 ＝ ${3 * (n - s + 1)}` },
      { id: "pow2", label: "2ᵏ", tex: "2^k", fn: (k) => Math.pow(2, k), termStr: (k) => `${Math.pow(2, k)}`, formulaNote: (s, n) => `等比数列の和（項数 ${n - s + 1} 個）` },
      { id: "kk1", label: "k(k+1)", tex: "k(k+1)", fn: (k) => k * (k + 1), termStr: (k) => `${k * (k + 1)}`, formulaNote: (s, n) => s === 1 ? `公式 ⅓n(n+1)(n+2) = ${(n * (n + 1) * (n + 2)) / 3}` : null }
    ];

    let exprIdx = 1; // デフォルト: 2k + 1
    let startK = 1;
    let endN = 4;

    const wrap = document.createElement("div");
    wrap.className = "clab-box";
    wrap.innerHTML = `
      <div class="clab-head">
        <span class="clab-badge">インタラクティブ実験</span>
        <h4 class="clab-title">Σ（シグマ）を動かして計算してみよう</h4>
      </div>
      <div class="clab-controls">
        <div class="clab-row">
          <span class="clab-label">右の式</span>
          <div class="clab-pills" data-role="exprs"></div>
        </div>
        <div class="clab-row clab-row-split">
          <label class="clab-slider-field">
            <span>下（スタート）: <strong data-role="start-val">k = 1</strong></span>
            <div class="clab-pills" data-role="starts"></div>
          </label>
          <label class="clab-slider-field">
            <span>上（ゴール）: <strong data-role="end-val">n = 4</strong></span>
            <input type="range" min="1" max="8" value="4" data-role="end-range" class="clab-range">
          </label>
        </div>
      </div>
      <div class="clab-result-math formula-scroll" data-role="math"></div>
      <div class="clab-bars" data-role="bars"></div>
      <div class="clab-note" data-role="note"></div>
    `;

    const exprBox = wrap.querySelector('[data-role="exprs"]');
    const startBox = wrap.querySelector('[data-role="starts"]');
    const startVal = wrap.querySelector('[data-role="start-val"]');
    const endVal = wrap.querySelector('[data-role="end-val"]');
    const endRange = wrap.querySelector('[data-role="end-range"]');
    const mathEl = wrap.querySelector('[data-role="math"]');
    const barsEl = wrap.querySelector('[data-role="bars"]');
    const noteEl = wrap.querySelector('[data-role="note"]');

    exprs.forEach((ex, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "clab-pill";
      b.textContent = ex.label;
      b.addEventListener("click", () => { exprIdx = i; update(); });
      exprBox.appendChild(b);
    });

    [0, 1, 2].forEach((s) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "clab-pill";
      b.textContent = `k = ${s}`;
      b.addEventListener("click", () => {
        startK = s;
        if (endN < startK) { endN = startK; endRange.value = String(endN); }
        update();
      });
      startBox.appendChild(b);
    });

    endRange.addEventListener("input", () => {
      endN = Math.max(startK, Number(endRange.value));
      endRange.value = String(endN);
      update();
    });

    function update() {
      [...exprBox.children].forEach((b, i) => b.setAttribute("aria-pressed", String(i === exprIdx)));
      [...startBox.children].forEach((b, i) => b.setAttribute("aria-pressed", String([0, 1, 2][i] === startK)));
      startVal.textContent = `k = ${startK}`;
      endVal.textContent = `n = ${endN}`;

      const ex = exprs[exprIdx];
      const items = [];
      let sum = 0;
      for (let k = startK; k <= endN; k++) {
        const v = ex.fn(k);
        sum += v;
        items.push({ k, v, str: ex.termStr(k) });
      }

      const expanded = items.map((it) => it.str).join(" + ");
      mathEl.innerHTML = renderTex(`\\sum_{k=${startK}}^{${endN}} ${ex.tex} = ${expanded} = \\mathbf{${sum}}`, true);

      const maxV = Math.max(1, ...items.map((it) => it.v));
      barsEl.innerHTML = items.map((it) => {
        const hPct = Math.max(14, Math.round((it.v / maxV) * 100));
        return `
          <div class="clab-bar-col">
            <span class="clab-bar-val">${it.v}</span>
            <div class="clab-bar-track"><div class="clab-bar-fill" style="height:${hPct}%"></div></div>
            <span class="clab-bar-k">k=${it.k}</span>
          </div>
        `;
      }).join("");

      const extra = ex.formulaNote ? ex.formulaNote(startK, endN) : null;
      noteEl.textContent = `項の個数：${endN - startK + 1} 個（k = ${startK} 〜 ${endN}）${extra ? ` ／ ${extra}` : ""}`;
    }

    update();
    return wrap;
  }

  // ==================== 2. 指数 ⇄ 対数（log）変換ラボ ====================
  function createLogLab() {
    const bases = [2, 3, 5, 10];
    const exps = [
      { label: "−2", val: -2, tex: "-2" },
      { label: "−1", val: -1, tex: "-1" },
      { label: "0", val: 0, tex: "0" },
      { label: "1/2", val: 0.5, tex: "\\frac{1}{2}" },
      { label: "1", val: 1, tex: "1" },
      { label: "2", val: 2, tex: "2" },
      { label: "3", val: 3, tex: "3" },
      { label: "4", val: 4, tex: "4" }
    ];
    let base = 2;
    let expIdx = 6; // 3

    const wrap = document.createElement("div");
    wrap.className = "clab-box";
    wrap.innerHTML = `
      <div class="clab-head">
        <span class="clab-badge">インタラクティブ実験</span>
        <h4 class="clab-title">指数 aᵖ = M ⇄ 対数 logₐ M = p 変換ラボ</h4>
      </div>
      <div class="clab-controls">
        <div class="clab-row"><span class="clab-label">底 a</span><div class="clab-pills" data-role="bases"></div></div>
        <div class="clab-row"><span class="clab-label">指数 p</span><div class="clab-pills" data-role="exps"></div></div>
      </div>
      <div class="clab-result-math formula-scroll" data-role="math"></div>
      <div class="clab-note" data-role="note"></div>
    `;

    const baseBox = wrap.querySelector('[data-role="bases"]');
    const expBox = wrap.querySelector('[data-role="exps"]');
    const mathEl = wrap.querySelector('[data-role="math"]');
    const noteEl = wrap.querySelector('[data-role="note"]');

    bases.forEach((bVal) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "clab-pill";
      b.textContent = `a = ${bVal}`;
      b.addEventListener("click", () => { base = bVal; update(); });
      baseBox.appendChild(b);
    });
    exps.forEach((eObj, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "clab-pill";
      b.textContent = eObj.label;
      b.addEventListener("click", () => { expIdx = i; update(); });
      expBox.appendChild(b);
    });

    function formatM(a, p) {
      if (p === 0.5) return { tex: `\\sqrt{${a}}`, jp: `√${a}` };
      if (p < 0) {
        const den = Math.pow(a, -p);
        return { tex: `\\frac{1}{${den}}`, jp: `1/${den}` };
      }
      const v = Math.pow(a, p);
      return { tex: `${v}`, jp: `${v}` };
    }

    function update() {
      [...baseBox.children].forEach((b, i) => b.setAttribute("aria-pressed", String(bases[i] === base)));
      [...expBox.children].forEach((b, i) => b.setAttribute("aria-pressed", String(i === expIdx)));
      const e = exps[expIdx];
      const m = formatM(base, e.val);
      mathEl.innerHTML = renderTex(`${base}^{${e.tex}} = ${m.tex} \\quad\\Longleftrightarrow\\quad \\log_{${base}} ${m.tex} = ${e.tex}`, true);
      noteEl.textContent = `日本語訳：「${base} を何乗したら ${m.jp} になる？」→ 答えは ${e.label} 乗！`;
    }
    update();
    return wrap;
  }

  // ==================== 3. 単位円・弧度法・sin/cos/tan ラボ ====================
  function createUnitCircleLab() {
    const presets = [
      { deg: 0, rad: "0", sin: "0", cos: "1", tan: "0" },
      { deg: 30, rad: "π/6", sin: "1/2", cos: "√3/2", tan: "1/√3" },
      { deg: 45, rad: "π/4", sin: "1/√2", cos: "1/√2", tan: "1" },
      { deg: 60, rad: "π/3", sin: "√3/2", cos: "1/2", tan: "√3" },
      { deg: 90, rad: "π/2", sin: "1", cos: "0", tan: "定義なし" },
      { deg: 120, rad: "2π/3", sin: "√3/2", cos: "−1/2", tan: "−√3" },
      { deg: 135, rad: "3π/4", sin: "1/√2", cos: "−1/√2", tan: "−1" },
      { deg: 150, rad: "5π/6", sin: "1/2", cos: "−√3/2", tan: "−1/√3" },
      { deg: 180, rad: "π", sin: "0", cos: "−1", tan: "0" },
      { deg: 270, rad: "3π/2", sin: "−1", cos: "0", tan: "定義なし" }
    ];
    let deg = 60;

    const wrap = document.createElement("div");
    wrap.className = "clab-box";
    wrap.innerHTML = `
      <div class="clab-head">
        <span class="clab-badge">インタラクティブ実験</span>
        <h4 class="clab-title">角度 θ を動かして sin・cos・tan・ラジアンを確認</h4>
      </div>
      <div class="clab-controls">
        <label class="clab-slider-field">
          <span>角度 θ：<strong data-role="deg-val">60°（π/3 rad）</strong></span>
          <input type="range" min="0" max="360" step="5" value="60" data-role="deg-range" class="clab-range">
        </label>
        <div class="clab-pills" data-role="presets"></div>
      </div>
      <div class="clab-uc-layout">
        <canvas width="220" height="220" class="clab-uc-canvas" data-role="canvas"></canvas>
        <div class="clab-uc-stats" data-role="stats"></div>
      </div>
    `;

    const degVal = wrap.querySelector('[data-role="deg-val"]');
    const degRange = wrap.querySelector('[data-role="deg-range"]');
    const presetBox = wrap.querySelector('[data-role="presets"]');
    const canvas = wrap.querySelector('[data-role="canvas"]');
    const statsEl = wrap.querySelector('[data-role="stats"]');

    presets.forEach((pr) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "clab-pill";
      b.textContent = `${pr.deg}°`;
      b.addEventListener("click", () => {
        deg = pr.deg;
        degRange.value = String(deg);
        update();
      });
      presetBox.appendChild(b);
    });

    degRange.addEventListener("input", () => {
      deg = Number(degRange.value);
      update();
    });

    function update() {
      [...presetBox.children].forEach((b, i) => b.setAttribute("aria-pressed", String(presets[i].deg === deg)));
      const rad = (deg * Math.PI) / 180;
      const exact = presets.find((p) => p.deg === deg);
      const radStr = exact ? exact.rad : `${(deg / 180).toFixed(2)}π`;
      degVal.textContent = `${deg}°（${radStr} rad）`;

      const ctx = canvas.getContext("2d");
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = 220 * dpr;
      canvas.height = 220 * dpr;
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.fillStyle = "#0e1526";
      ctx.fillRect(0, 0, 220, 220);

      const cx = 110, cy = 110, R = 82;
      ctx.strokeStyle = "#475569";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(14, cy); ctx.lineTo(206, cy);
      ctx.moveTo(cx, 14); ctx.lineTo(cx, 206);
      ctx.stroke();

      ctx.strokeStyle = "#94a3b8";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();

      const px = cx + R * Math.cos(rad);
      const py = cy - R * Math.sin(rad);

      ctx.fillStyle = "rgba(251, 191, 36, 0.22)";
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, 24, 0, -rad, true);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "#60a5fa";
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(px, cy); ctx.stroke();

      ctx.strokeStyle = "#bef264";
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(px, cy); ctx.lineTo(px, py); ctx.stroke();

      ctx.strokeStyle = "#fbbf24";
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(px, py); ctx.stroke();

      ctx.fillStyle = "#bef264";
      ctx.beginPath(); ctx.arc(px, py, 5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      const sinD = Math.sin(rad);
      const cosD = Math.cos(rad);
      const tanStr = exact
        ? exact.tan
        : Math.abs(cosD) < 0.001 ? "定義なし" : (sinD / cosD).toFixed(3);

      statsEl.innerHTML = `
        <div class="clab-stat-row"><span>sin θ（縦 y）</span><strong>${exact ? `${exact.sin} ` : ""}(${sinD.toFixed(3)})</strong></div>
        <div class="clab-stat-row"><span>cos θ（横 x）</span><strong>${exact ? `${exact.cos} ` : ""}(${cosD.toFixed(3)})</strong></div>
        <div class="clab-stat-row"><span>tan θ（傾き）</span><strong>${tanStr}</strong></div>
        <div class="clab-stat-row"><span>弧度法（ラジアン）</span><strong>${radStr} rad</strong></div>
      `;
    }
    update();
    return wrap;
  }

  // ==================== 4. 物質量（mol）3方向リアルタイム換算ラボ ====================
  function createMolLab() {
    const subs = [
      { name: "水 H₂O（液体）", M: 18, isGas: false },
      { name: "二酸化炭素 CO₂（気体）", M: 44, isGas: true },
      { name: "酸素 O₂（気体）", M: 32, isGas: true },
      { name: "アンモニア NH₃（気体）", M: 17, isGas: true },
      { name: "塩化ナトリウム NaCl（固体）", M: 58.5, isGas: false }
    ];
    let subIdx = 1;
    let mol = 0.5;

    const wrap = document.createElement("div");
    wrap.className = "clab-box";
    wrap.innerHTML = `
      <div class="clab-head">
        <span class="clab-badge">インタラクティブ実験</span>
        <h4 class="clab-title">物質量（mol）3方向リアルタイム換算</h4>
      </div>
      <div class="clab-controls">
        <div class="clab-pills" data-role="subs"></div>
        <label class="clab-slider-field">
          <span>物質量 n：<strong data-role="mol-val">0.50 mol</strong></span>
          <input type="range" min="0.25" max="4" step="0.25" value="0.5" data-role="mol-range" class="clab-range">
        </label>
      </div>
      <div class="clab-mol-grid" data-role="grid"></div>
    `;
    const subBox = wrap.querySelector('[data-role="subs"]');
    const molVal = wrap.querySelector('[data-role="mol-val"]');
    const molRange = wrap.querySelector('[data-role="mol-range"]');
    const grid = wrap.querySelector('[data-role="grid"]');

    subs.forEach((s, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "clab-pill";
      b.textContent = s.name;
      b.addEventListener("click", () => { subIdx = i; update(); });
      subBox.appendChild(b);
    });
    molRange.addEventListener("input", () => { mol = Number(molRange.value); update(); });

    function update() {
      [...subBox.children].forEach((b, i) => b.setAttribute("aria-pressed", String(i === subIdx)));
      const s = subs[subIdx];
      molVal.textContent = `${mol.toFixed(2)} mol（モル質量 ${s.M} g/mol）`;
      const mass = (mol * s.M).toFixed(2).replace(/\.00$/, "");
      const particles = (mol * 6.0).toFixed(2).replace(/\.00$/, "");
      const vol = s.isGas ? `${(mol * 22.4).toFixed(1)} L` : "気体ではないため 22.4 L/mol は不可";
      grid.innerHTML = `
        <div class="clab-mol-card"><span>質量 [g]</span><strong>${mass} g</strong><small>${mol} × ${s.M}</small></div>
        <div class="clab-mol-card"><span>粒子数 [個]</span><strong>${particles} × 10²³ 個</strong><small>${mol} × 6.0×10²³</small></div>
        <div class="clab-mol-card"><span>体積（標準状態）</span><strong>${vol}</strong><small>${s.isGas ? `${mol} × 22.4 L` : "液体・固体は密度で計算"}</small></div>
      `;
    }
    update();
    return wrap;
  }

  // ==================== 5. 8ビットスイッチ 2進⇄10進⇄16進ラボ ====================
  function createBinaryLab() {
    const bits = [1, 0, 1, 0, 1, 1, 0, 0]; // 172 = AC(16)
    const weights = [128, 64, 32, 16, 8, 4, 2, 1];

    const wrap = document.createElement("div");
    wrap.className = "clab-box";
    wrap.innerHTML = `
      <div class="clab-head">
        <span class="clab-badge">インタラクティブ実験</span>
        <h4 class="clab-title">8ビットのスイッチを押して 2進数・10進数・16進数を体験</h4>
      </div>
      <div class="clab-bits-row" data-role="bits"></div>
      <div class="clab-mol-grid" data-role="out"></div>
    `;
    const bitsRow = wrap.querySelector('[data-role="bits"]');
    const outEl = wrap.querySelector('[data-role="out"]');

    function update() {
      bitsRow.innerHTML = "";
      bits.forEach((bit, idx) => {
        if (idx === 4) {
          const sep = document.createElement("span");
          sep.className = "clab-bit-sep";
          sep.textContent = "|";
          bitsRow.appendChild(sep);
        }
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "clab-bit-btn" + (bit ? " is-on" : "");
        btn.setAttribute("aria-pressed", String(Boolean(bit)));
        btn.innerHTML = `<span class="clab-bit-w">${weights[idx]}</span><strong>${bit}</strong>`;
        btn.addEventListener("click", () => { bits[idx] = bits[idx] ? 0 : 1; update(); });
        bitsRow.appendChild(btn);
      });

      const dec = bits.reduce((acc, b, i) => acc + b * weights[i], 0);
      const binStr = bits.slice(0, 4).join("") + " " + bits.slice(4).join("");
      const hexStr = dec.toString(16).toUpperCase().padStart(2, "0");
      const activeWeights = weights.filter((_, i) => bits[i] === 1);
      outEl.innerHTML = `
        <div class="clab-mol-card"><span>2進数（8 bit = 1 B）</span><strong>${binStr}</strong><small>4桁ずつ上位・下位に分割</small></div>
        <div class="clab-mol-card"><span>10進数</span><strong>${dec}</strong><small>${activeWeights.length ? activeWeights.join(" + ") : "0"}</small></div>
        <div class="clab-mol-card"><span>16進数（2桁）</span><strong>${hexStr}</strong><small>上位 ${hexStr[0]} / 下位 ${hexStr[1]}</small></div>
      `;
    }
    update();
    return wrap;
  }

  // ==================== 6. 微分・積分ビジュアルラボ ====================
  function createCalculusLab(mode) {
    let val = mode === "integral" ? 8 : 1.0;

    const wrap = document.createElement("div");
    wrap.className = "clab-box";
    wrap.innerHTML = `
      <div class="clab-head">
        <span class="clab-badge">インタラクティブ実験</span>
        <h4 class="clab-title">${mode === "integral" ? "長方形の分割数 n を増やして定積分 ∫₀² x² dx を体感" : "点 x を動かして y = x² の接線の傾き f'(x) = 2x を体感"}</h4>
      </div>
      <div class="clab-controls">
        <label class="clab-slider-field">
          <span data-role="label"></span>
          <input type="range" min="${mode === "integral" ? 2 : -20}" max="${mode === "integral" ? 48 : 20}" step="${mode === "integral" ? 2 : 1}" value="${mode === "integral" ? 8 : 10}" data-role="range" class="clab-range">
        </label>
      </div>
      <div class="clab-uc-layout">
        <canvas width="260" height="190" class="clab-uc-canvas" data-role="canvas"></canvas>
        <div class="clab-uc-stats" data-role="stats"></div>
      </div>
    `;
    const labelEl = wrap.querySelector('[data-role="label"]');
    const rangeEl = wrap.querySelector('[data-role="range"]');
    const canvas = wrap.querySelector('[data-role="canvas"]');
    const statsEl = wrap.querySelector('[data-role="stats"]');

    rangeEl.addEventListener("input", () => {
      val = mode === "integral" ? Number(rangeEl.value) : Number(rangeEl.value) / 10;
      update();
    });

    function update() {
      const ctx = canvas.getContext("2d");
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = 260 * dpr;
      canvas.height = 190 * dpr;
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.fillStyle = "#0e1526";
      ctx.fillRect(0, 0, 260, 190);

      if (mode === "integral") {
        const n = Math.max(2, Math.round(val));
        labelEl.innerHTML = `分割数 n = <strong>${n}</strong>`;
        const ox = 34, oy = 164, sx = 95, sy = 32;
        ctx.strokeStyle = "#64748b";
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(16, oy); ctx.lineTo(246, oy); ctx.moveTo(ox, 16); ctx.lineTo(ox, 178); ctx.stroke();

        const dx = 2 / n;
        let area = 0;
        for (let k = 1; k <= n; k++) {
          const x = k * dx;
          const y = x * x;
          area += y * dx;
          ctx.fillStyle = "rgba(190, 242, 100, 0.24)";
          ctx.fillRect(ox + (x - dx) * sx, oy - y * sy, dx * sx, y * sy);
          if (n <= 24) {
            ctx.strokeStyle = "#bef264";
            ctx.lineWidth = 1;
            ctx.strokeRect(ox + (x - dx) * sx, oy - y * sy, dx * sx, y * sy);
          }
        }
        ctx.strokeStyle = "#60a5fa";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let i = 0; i <= 60; i++) {
          const x = (i / 60) * 2.1;
          const px = ox + x * sx, py = oy - x * x * sy;
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
        statsEl.innerHTML = `
          <div class="clab-stat-row"><span>長方形 ${n} 個の合計</span><strong>${area.toFixed(3)}</strong></div>
          <div class="clab-stat-row"><span>真の定積分 [⅓x³]₀²</span><strong>8/3 ≈ 2.667</strong></div>
          <div class="clab-stat-row"><span>誤差</span><strong>${Math.abs(area - 8 / 3).toFixed(3)}</strong></div>
        `;
      } else {
        const a = val;
        labelEl.innerHTML = `注目する点 x = <strong>${a.toFixed(1)}</strong>`;
        const ox = 130, oy = 160, sx = 50, sy = 32;
        ctx.strokeStyle = "#64748b";
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(14, oy); ctx.lineTo(246, oy); ctx.moveTo(ox, 12); ctx.lineTo(ox, 178); ctx.stroke();

        ctx.strokeStyle = "#60a5fa";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let x = -2.2; x <= 2.2; x += 0.05) {
          const px = ox + x * sx, py = oy - x * x * sy;
          if (x === -2.2) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();

        const fa = a * a;
        const slope = 2 * a;
        ctx.strokeStyle = "#bef264";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(ox + (a - 1.2) * sx, oy - (fa + slope * -1.2) * sy);
        ctx.lineTo(ox + (a + 1.2) * sx, oy - (fa + slope * 1.2) * sy);
        ctx.stroke();

        ctx.fillStyle = "#fbbf24";
        ctx.beginPath(); ctx.arc(ox + a * sx, oy - fa * sy, 5, 0, Math.PI * 2); ctx.fill();

        const dir = Math.abs(slope) < 0.05 ? "水平（極小・頂点）" : slope > 0 ? "右上がり（増加）" : "右下がり（減少）";
        statsEl.innerHTML = `
          <div class="clab-stat-row"><span>関数の値 f(${a.toFixed(1)})</span><strong>${fa.toFixed(2)}</strong></div>
          <div class="clab-stat-row"><span>接線の傾き f'(${a.toFixed(1)}) = 2x</span><strong>${slope.toFixed(1)}</strong></div>
          <div class="clab-stat-row"><span>グラフの向き</span><strong>${dir}</strong></div>
        `;
      }
      ctx.restore();
    }
    update();
    return wrap;
  }

  const FACTORY = {
    "concept-math-sigma": createSigmaLab,
    "concept-math-log-exp": createLogLab,
    "concept-math-trig-ratio": createUnitCircleLab,
    "concept-math-radians-unitcircle": createUnitCircleLab,
    "concept-math-derivative-intro": () => createCalculusLab("derivative"),
    "concept-math-integral-intro": () => createCalculusLab("integral"),
    "concept-chemistry-mol": createMolLab,
    "concept-info-bits-binary": createBinaryLab
  };

  globalThis.ConceptLabs = {
    has(conceptId) {
      return Object.prototype.hasOwnProperty.call(FACTORY, conceptId);
    },
    create(conceptId) {
      const fn = FACTORY[conceptId];
      return fn ? fn() : null;
    }
  };
}

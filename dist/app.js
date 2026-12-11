"use strict";
{
  const C = globalThis.FormulaCurriculum;
  const VS = globalThis.VisibilitySettings;

  // ==================== 検索正規化 ====================
  function normalizeSearch(str) {
    let s = String(str || "").normalize("NFKC").toLowerCase();
    // 全角カタカナ→ひらがな
    s = s.replace(/[\u30a1-\u30f6]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60));
    return s;
  }

  // ==================== KaTeX 描画 ====================
  function splitTopLevelEquations(tex) {
    const src = String(tex || "").trim();
    if (!src || (src.indexOf("\\qquad") === -1 && src.indexOf("\\quad") === -1)) return [src];
    const allowSingleQuad = src.length > 42 || /[,、;；]\s*\\quad(?![A-Za-z])/.test(src);
    const parts = [];
    let start = 0;
    let braceDepth = 0;
    let envDepth = 0;
    let lrDepth = 0;
    let i = 0;

    while (i < src.length) {
      const ch = src[i];
      if (ch === "\\") {
        if (src.startsWith("\\begin{", i)) {
          envDepth++;
          i += 7;
          continue;
        }
        if (src.startsWith("\\end{", i)) {
          envDepth = Math.max(0, envDepth - 1);
          i += 5;
          continue;
        }
        if (/^\\left(?![A-Za-z])/.test(src.slice(i))) {
          lrDepth++;
          i += 5;
          continue;
        }
        if (/^\\right(?![A-Za-z])/.test(src.slice(i))) {
          lrDepth = Math.max(0, lrDepth - 1);
          i += 6;
          continue;
        }
        if (braceDepth === 0 && envDepth === 0 && lrDepth === 0) {
          const m = src.slice(i).match(allowSingleQuad ? /^\\q?quad(?![A-Za-z])\s*/ : /^\\qquad(?![A-Za-z])\s*/);
          if (m) {
            const seg = src.slice(start, i).replace(/[,、;；\s]+$/, "").trim();
            if (seg) parts.push(seg);
            i += m[0].length;
            start = i;
            continue;
          }
        }
        i += 2; // skip escaped char
        continue;
      }
      if (ch === "{") braceDepth++;
      else if (ch === "}") braceDepth = Math.max(0, braceDepth - 1);
      i++;
    }
    const tail = src.slice(start).replace(/[,、;；\s]+$/, "").trim();
    if (tail) parts.push(tail);
    return parts.length > 1 ? parts : [src];
  }

  function renderMathRaw(tex, displayMode) {
    if (!tex) return "";
    if (globalThis.katex && typeof globalThis.katex.renderToString === "function") {
      try {
        return globalThis.katex.renderToString(String(tex), {
          displayMode: Boolean(displayMode),
          throwOnError: true,
          strict: "ignore"
        });
      } catch {
        return `<code>${escapeHtml(tex)}</code>`;
      }
    }
    return `<code>${escapeHtml(tex)}</code>`;
  }

  // 公式枠向け：複数式(\qquad・\quad区切り)はきれいな複数行に分け、1つの式は途中で変な改行をしない
  function renderFormulaBlock(tex) {
    if (!tex) return "";
    if (!(globalThis.katex && typeof globalThis.katex.renderToString === "function")) {
      return `<code>${escapeHtml(tex)}</code>`;
    }
    const parts = splitTopLevelEquations(tex);
    if (parts.length > 1) {
      try {
        const rendered = parts.map((p) =>
          `<div class="formula-line">${globalThis.katex.renderToString(p, {
            displayMode: true,
            throwOnError: true,
            strict: "ignore"
          })}</div>`
        );
        return rendered.join("");
      } catch {
        // Fallback to single block
      }
    }
    return `<div class="formula-line">${renderMathRaw(tex, true)}</div>`;
  }

  function renderMath(tex, displayMode) {
    if (displayMode) return renderFormulaBlock(tex);
    return renderMathRaw(tex, false);
  }

  let fitFormulaRaf = 0;
  // 横並びの列ごとのスクロール位置（非表示・☆保存・詳細を閉じたあとの再描画でも、見ていた位置のままにする）
  const rowScrollMemory = new Map();

  function captureRowScrollPositions(root) {
    const scope = root || document.getElementById("main-content") || document;
    scope.querySelectorAll(".cards-grid.is-row[data-row-key]").forEach((grid) => {
      if (grid.dataset.rowKey) {
        rowScrollMemory.set(grid.dataset.rowKey, grid.scrollLeft);
      }
    });
  }

  function restoreRowScrollPositions(root) {
    const scope = root || document.getElementById("main-content") || document;
    scope.querySelectorAll(".cards-row").forEach((row) => {
      if (typeof row._syncRow === "function") {
        row._syncRow();
      }
    });
  }

  // 横スクロールバー内だけで要素を見える位置へ寄せる（scrollIntoView のようにページ縦スクロールを動かさない）
  function scrollChildIntoHorizontalView(container, child) {
    if (!container || !child) return;
    const cRect = container.getBoundingClientRect();
    const bRect = child.getBoundingClientRect();
    if (cRect.width <= 0 || bRect.width <= 0) return;
    if (bRect.left < cRect.left) {
      container.scrollLeft += bRect.left - cRect.left - 8;
    } else if (bRect.right > cRect.right) {
      container.scrollLeft += bRect.right - cRect.right + 8;
    }
  }

  function fitFormulaBoxes(root) {
    const scope = root || document;
    const boxes = scope.querySelectorAll(
      ".card-formula-box:not(.is-text-mode), .detail-formula-hero:not(.is-text-mode), .step-math.formula-scroll"
    );
    for (const box of boxes) {
      const style = getComputedStyle(box);
      const padX = (parseFloat(style.paddingLeft) || 0) + (parseFloat(style.paddingRight) || 0);
      const availW = box.clientWidth - padX;
      if (availW <= 40) continue;
      const lines = box.querySelectorAll(".formula-line");
      for (const line of lines) {
        const katexEl = line.querySelector(".katex");
        if (!katexEl) continue;
        katexEl.style.fontSize = "";
        const naturalW = katexEl.scrollWidth;
        if (naturalW > availW + 1) {
          let ratio = (availW / naturalW) * 0.96;
          ratio = Math.max(0.68, Math.min(1, ratio));
          katexEl.style.fontSize = `${ratio.toFixed(3)}em`;
          const afterW = katexEl.scrollWidth;
          if (afterW > availW + 1) {
            const ratio2 = Math.max(0.64, ratio * (availW / afterW) * 0.97);
            katexEl.style.fontSize = `${ratio2.toFixed(3)}em`;
          }
        }
      }
    }
  }

  function scheduleFitFormulas(root) {
    if (fitFormulaRaf) cancelAnimationFrame(fitFormulaRaf);
    fitFormulaRaf = requestAnimationFrame(() => {
      fitFormulaRaf = 0;
      fitFormulaBoxes(root || document);
    });
  }

  function renderPlainFormulaHtml(plainText, large) {
    const lines = String(plainText || "")
      .split(/\s*／\s*/)
      .map((s) => s.trim())
      .filter(Boolean);
    const cls = large ? "formula-plain-text formula-plain-large" : "formula-plain-text";
    return `<div class="${cls}">${lines.map((line) => `<div class="plain-formula-line">${escapeHtml(line)}</div>`).join("")}</div>`;
  }

  function renderTextFormulaHtml(text, large) {
    const lines = String(text || "")
      .split(/\s*／\s*/)
      .map((s) => s.trim())
      .filter(Boolean);
    const cls = large ? "formula-text-box formula-text-large" : "formula-text-box";
    return `<div class="${cls}">${lines.map((line) => {
      const escaped = escapeHtml(line).replace(/(【[^】]+】)/g, '<span class="syntax-tag">$1</span>');
      return `<div class="formula-text-line">${escaped}</div>`;
    }).join("")}</div>`;
  }

  function escapeHtml(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ==================== 教材索引の構築 ====================
  function buildCatalog() {
    const formulas = (globalThis.FormulaData || []).map((f) => ({ ...f, kind: "formula" }));
    const terms = (globalThis.FormulaTerms || []).map((t) => ({ ...t, kind: "term" }));
    const concepts = (globalThis.ConceptGuides && Array.isArray(globalThis.ConceptGuides.list))
      ? globalThis.ConceptGuides.list.map((c) => ({ ...c, kind: "concept" }))
      : [];
    const guides = globalThis.FormulaGuides || {};
    const diagrams = globalThis.FormulaDiagrams || {};
    const byId = new Map();

    for (const f of formulas) byId.set(f.id, f);
    for (const t of terms) byId.set(t.id, t);
    for (const c of concepts) byId.set(c.id, c);

    // 用語の related 逆引き（公式 -> 関連用語）
    const relatedTermsByFormula = new Map();
    for (const t of terms) {
      for (const fid of t.related || []) {
        if (!relatedTermsByFormula.has(fid)) relatedTermsByFormula.set(fid, []);
        relatedTermsByFormula.get(fid).push(t);
      }
    }

    // 教科書目次の正規化
    const chapters = (globalThis.TextbookTopics || []).map((raw, idx) => {
      const [course, chapterTitle, subunits, explicitSubject] = raw;
      let subject = explicitSubject;
      if (!subject) {
        const firstId = subunits && subunits[0] && subunits[0][1] && subunits[0][1][0];
        const item = firstId ? byId.get(firstId) : null;
        subject = item ? item.subject : "math";
      }
      return {
        index: idx,
        course,
        subject,
        title: chapterTitle,
        subunits: (subunits || []).map(([subTitle, ids]) => ({ title: subTitle, ids: ids || [] }))
      };
    });

    // 検索用テキストを事前構築
    for (const item of [...formulas, ...terms, ...concepts]) {
      const guide = guides[item.id];
      const parts = [
        item.title,
        C.resolveUnit(item),
        C.getCourseLabel(C.resolveCourse(item)),
        C.subjects[item.subject] ? C.subjects[item.subject].label : item.subject,
        item.keywords || "",
        item.summary || "",
        item.formula || "",
        item.symbol || "",
        item.quickRule || "",
        item.definition || "",
        item.conditions || "",
        ...(Array.isArray(item.units) ? item.units : [])
      ];
      if (guide) {
        if (guide.primaryTitle) parts.push(guide.primaryTitle);
        for (const m of guide.methods || []) parts.push(m.title || "");
        for (const tp of guide.tips || []) parts.push(tp.title || "", tp.text || "");
      }
      if (globalThis.PlainMath && globalThis.PlainMath.overrides[item.id]) {
        const ov = globalThis.PlainMath.overrides[item.id];
        if (ov.title) parts.push(ov.title);
        if (ov.plainFormula) parts.push(ov.plainFormula);
      }
      item._searchHay = normalizeSearch(parts.join(" "));
    }

    return { formulas, terms, concepts, guides, diagrams, byId, relatedTermsByFormula, chapters };
  }

  // ==================== アプリ状態 ====================
  const state = {
    view: "formulas", // "formulas" | "terms" | "textbook" | "colors" | "half-reactions" | "exam" | "vocab" | "classics-timeline" | "other-apps"
    subject: "math",
    course: "all",
    field: "all",
    unit: "all",
    savedOnly: false,
    masteryFilter: "all", // "all" | "unmastered"
    search: "",
    detailId: null,
    renderedDetailId: null,
    pendingAutoplayVideo: false,
    savedListScrollY: null,
    pendingRestoreScrollY: null,
    openGroups: new Set(),
    groupAutoSignature: null,
    pushedDetailDepth: 0,
    lastUndoAction: null,
    studyMask: false,
    lastRenderedIds: [],
    prevStudyState: { view: "formulas", subject: "math", course: "all" },
    focusActivity: null, // 学習モード中の学習内容（null なら通常表示）
    lastNonFocus: null // 学習モードに入る直前の画面（英単語アプリを終えたときの戻り先）
  };

  let catalog = null;
  let allEntries = []; // 公式・要点＋用語（学習する教科・科目ダイアログの件数表示に使う）
  let undoTimer = null;
  let englishFrameLoaded = false;

  function ensureEnglishFrameLoaded() {
    const frame = document.getElementById("english-frame");
    if (!frame) return;
    if (!englishFrameLoaded) {
      englishFrameLoaded = true;
      // 学習モードでは枠を画面の高さに合わせ、枠内スクロール＋操作ボタンの画面下固定にする
      frame.src = "./english/index.html?embedded=1&layout=viewport&v=5";
    } else if (frame.contentWindow) {
      try {
        frame.contentWindow.postMessage({ type: "eijuku-ping-height" }, "*");
      } catch {
        // ignore
      }
    }
  }

  function pauseEnglishAudio() {
    if (!englishFrameLoaded) return;
    const frame = document.getElementById("english-frame");
    if (frame && frame.contentWindow) {
      try {
        frame.contentWindow.postMessage({ type: "eijuku-pause" }, "*");
      } catch {
        // ignore
      }
    }
  }

  function getActiveGrouping() {
    const saved = VS.readGrouping();
    if (saved) return saved;
    if (state.subject === "math" || state.subject === "social-middle") return "grade";
    return "field";
  }

  function showUndoToast(message, undoFn) {
    const toast = document.getElementById("undo-toast");
    const text = document.getElementById("undo-toast-text");
    if (!toast || !text) return;
    state.lastUndoAction = undoFn;
    text.textContent = message;
    toast.hidden = false;
    if (undoTimer) clearTimeout(undoTimer);
    undoTimer = setTimeout(() => {
      toast.hidden = true;
      state.lastUndoAction = null;
    }, 8000);
  }

  // ==================== URLハッシュと履歴管理 ====================
  function buildBaseHash() {
    if (state.view === "other-apps") return "#other-apps";
    if (state.view === "vocab") return "#english-vocab";
    if (state.view === "classics-timeline") return "#classics-timeline";
    if (state.view === "kobun-vocab") return "#kobun-vocab";
    if (state.view === "colors") return "#colors";
    if (state.view === "half-reactions") return "#half-reactions";
    if (state.view === "textbook") {
      const subj = state.subject === "all" ? "math" : state.subject;
      const crs = state.course || "all";
      return `#textbook/${subj}/${crs}`;
    }
    return "";
  }

  function syncUrlToView(replace) {
    const hash = buildBaseHash();
    const targetUrl = hash || (window.location.pathname + window.location.search);
    const historyState = {
      view: state.view,
      subject: state.subject,
      course: state.course,
      detailId: null
    };
    try {
      if (replace) window.history.replaceState(historyState, "", targetUrl);
      else window.history.pushState(historyState, "", targetUrl);
    } catch {
      // file:// restrictions fallback
    }
  }

  function applyHashRoute(hashStr, isInitialLoad) {
    const h = (hashStr || "").replace(/^#/, "");
    if (!h) {
      state.detailId = null;
      if (isInitialLoad) {
        state.view = "formulas";
        state.subject = "math";
        state.course = "all";
      }
      return;
    }

    if (h === "other-apps") {
      state.detailId = null;
      state.view = "other-apps";
      state.savedOnly = false;
      return;
    }
    if (h === "english-vocab" || h === "vocab") {
      state.detailId = null;
      state.view = "vocab";
      state.subject = "english";
      state.course = "all";
      state.savedOnly = false;
      return;
    }
    if (h === "english") {
      state.detailId = null;
      state.view = "formulas";
      state.subject = "english";
      state.course = "all";
      state.savedOnly = false;
      return;
    }
    if (h === "classics-timeline") {
      state.detailId = null;
      state.view = "classics-timeline";
      state.subject = "japanese";
      state.course = "all";
      state.savedOnly = false;
      return;
    }
    if (h === "kobun-vocab") {
      state.detailId = null;
      state.view = "kobun-vocab";
      state.subject = "japanese";
      state.course = "all";
      state.savedOnly = false;
      return;
    }
    if (h === "colors") {
      state.detailId = null;
      state.view = "colors";
      state.subject = "chemistry";
      return;
    }
    if (h === "half-reactions") {
      state.detailId = null;
      state.view = "half-reactions";
      state.subject = "chemistry";
      return;
    }
    if (h.startsWith("textbook/")) {
      const parts = h.split("/");
      const subj = parts[1];
      const crs = parts[2] || "all";
      state.detailId = null;
      state.view = "textbook";
      if (C.subjects[subj]) {
        state.subject = subj;
      }
      state.course = crs;
      return;
    }

    // 教材ID直リンク
    if (catalog && catalog.byId.has(h)) {
      const item = catalog.byId.get(h);
      state.detailId = h;
      if (isInitialLoad) {
        state.subject = item.subject;
        state.course = C.resolveCourse(item);
        state.view = item.kind === "term" ? "terms" : "formulas";
      }
      return;
    }
  }

  function openDetail(id, options) {
    if (!catalog.byId.has(id)) return;
    const replaceHistory = Boolean(options && options.replaceHistory);
    if (!document.body.classList.contains("is-detail-page")) {
      state.savedListScrollY = window.scrollY;
    }
    state.pendingRestoreScrollY = null;
    state.pendingAutoplayVideo = Boolean(options && options.autoplayVideo);
    state.detailId = id;

    const historyState = {
      view: state.view,
      subject: state.subject,
      course: state.course,
      detailId: id
    };

    try {
      if (replaceHistory) {
        window.history.replaceState(historyState, "", `#${id}`);
      } else {
        window.history.pushState(historyState, "", `#${id}`);
        state.pushedDetailDepth++;
      }
    } catch {
      // ignore
    }

    renderDetailPage();
  }

  function closeDetail(fromPopState) {
    if (globalThis.DerivationVideoPlayer) {
      globalThis.DerivationVideoPlayer.stopAll();
    }
    const page = document.getElementById("detail-page");
    const closedId = state.detailId;
    const wasOpen = Boolean((page && !page.hidden) || document.body.classList.contains("is-detail-page"));
    const restoreY = state.savedListScrollY;

    if (page) page.hidden = true;
    document.body.classList.remove("is-detail-page");
    state.renderedDetailId = null;
    state.pendingAutoplayVideo = false;

    if (wasOpen) {
      state.savedListScrollY = null;
      if (typeof restoreY === "number") {
        window.scrollTo(0, restoreY);
      }
      revealCardInRow(closedId);
      scheduleFitFormulas(document.getElementById("main-content"));
    }

    if (!fromPopState && closedId) {
      state.detailId = null;
      if (wasOpen && typeof restoreY === "number") {
        state.pendingRestoreScrollY = restoreY;
      }
      if (state.pushedDetailDepth > 0) {
        state.pushedDetailDepth--;
        try {
          window.history.back();
          return true;
        } catch {
          // fallback
        }
      }
      syncUrlToView(true);
      return false;
    } else {
      if (wasOpen && fromPopState && typeof restoreY === "number") {
        state.pendingRestoreScrollY = restoreY;
      }
      state.detailId = null;
      return false;
    }
  }

  // ==================== フィルタリング ====================
  function filterEntries(list, snapshot, options) {
    const ignoreMastery = Boolean(options && options.ignoreMastery);
    const expandedCourses = C.expandCourseFilter(state.course);
    const tokens = normalizeSearch(state.search).trim().split(/\s+/).filter(Boolean);

    return list.filter((item) => {
      if (!VS.isEntryVisible(item, snapshot)) return false;
      if (state.savedOnly && !snapshot.saved.has(item.id)) return false;
      if (!ignoreMastery && state.view === "formulas" && state.masteryFilter === "unmastered" && snapshot.mastered && snapshot.mastered.has(item.id)) return false;
      if (state.subject !== "all" && item.subject !== state.subject) return false;
      const itemCourse = C.resolveCourse(item);
      if (expandedCourses && !expandedCourses.includes(itemCourse)) return false;
      const itemField = C.resolveField(item);
      if (state.field !== "all" && (!itemField || itemField.id !== state.field)) return false;
      const itemUnit = C.resolveUnit(item);
      if (state.unit !== "all" && itemUnit !== state.unit) return false;
      if (tokens.length > 0) {
        for (const tk of tokens) {
          if (!item._searchHay.includes(tk)) return false;
        }
      }
      return true;
    });
  }

  function resetOpenGroups() {
    state.openGroups.clear();
    state.groupAutoSignature = null;
    rowScrollMemory.clear();
  }

  // ==================== UI 更新 ====================
  function updateBodySubjectAccent() {
    const subj = state.subject === "all" ? "math" : state.subject;
    document.body.setAttribute("data-subject", subj);
  }

  const SUB_COURSE_NAV_MAP = {
    "physics-basic": { subject: "physics", course: "physics-basic" },
    "chemistry-basic": { subject: "chemistry", course: "chemistry-basic" },
    "biology-basic": { subject: "biology", course: "biology-basic" },
    "earth-basic": { subject: "earth", course: "earth-basic" },
    "msocial-geo": { subject: "social-middle", course: "msocial-geo" },
    "msocial-hist": { subject: "social-middle", course: "msocial-hist" },
    "msocial-civics": { subject: "social-middle", course: "msocial-civics" },
    "civics-public": { subject: "civics", course: "civics-public" },
    "civics-seikei": { subject: "civics", course: "civics-seikei" },
    "civics-ethics": { subject: "civics", course: "civics-ethics" }
  };

  function isSubCourseActiveForSubject(subject, course) {
    for (const cfg of Object.values(SUB_COURSE_NAV_MAP)) {
      if (cfg.subject === subject && cfg.course === course) return true;
    }
    return false;
  }

  function getStageVisibility(snapshot) {
    return VS.getStageMode(snapshot);
  }

  // 教科・科目の表示設定が変わったあと、表示中の教科を選び直す（内容のある最初の教科へ）
  function resetToFirstSubject() {
    state.subject = pickDefaultSubject(computeAllowedCounts(VS.getSnapshot()));
    state.course = "all";
    state.field = "all";
    state.unit = "all";
    state.savedOnly = false;
    if (!ITEM_BASED_VIEWS.has(state.view)) state.view = "formulas";
    resetOpenGroups();
  }

  // 内容のある最初の教科（数学を外した場合などの既定の教科）
  function pickDefaultSubject(counts) {
    if (!counts) return "math";
    return Object.keys(C.subjects).find((subj) => (counts.bySubject.get(subj) || 0) > 0) || "math";
  }

  // 学年・科目の表示設定で残る項目数（分野・項目の個別非表示は含めない）を教科・科目ごとに数える
  function computeAllowedCounts(snapshot) {
    const bySubject = new Map();
    const byCourse = new Map();
    for (const list of [catalog.formulas, catalog.terms]) {
      for (const it of list) {
        if (!VS.isEntryAllowedByGradeCourse(it, snapshot.visibleGrades, snapshot.hiddenCourses, snapshot.hiddenSubjects)) continue;
        bySubject.set(it.subject, (bySubject.get(it.subject) || 0) + 1);
        const key = `${it.subject}::${C.resolveCourse(it)}`;
        byCourse.set(key, (byCourse.get(key) || 0) + 1);
      }
    }
    return { bySubject, byCourse };
  }

  function isCourseAvailable(subject, courseId, counts) {
    if (!courseId || courseId === "all") return true;
    const pair = C.coursePairs[courseId];
    const ids = pair ? pair.courses : [courseId];
    return ids.some((cid) => (counts.byCourse.get(`${subject}::${cid}`) || 0) > 0);
  }

  const ITEM_BASED_VIEWS = new Set(["formulas", "terms", "textbook", "exam"]);

  function applyStageVisibility(snapshot, counts) {
    const { hasMiddle, hasHigh, mode } = getStageVisibility(snapshot);

    // 「中学 / 高校 / すべて」ボタンの状態同期（学年を個別に選んでいる場合はどれも押されていない状態）
    document.querySelectorAll(".stage-btn[data-stage-mode]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.stageMode === mode));
    });

    // 学習する教科・科目に内容が1件もない教科・科目のボタンは隠す（左サイドバー・スマホの教科ボタン）
    const subjectHasItems = (subj) => (counts.bySubject.get(subj) || 0) > 0;
    // 英単語アプリ・古典文学史年表・古文単語は、親の教科（英語・国語）を外したら一緒に隠す
    const TOOL_NAV_PARENT = { "english-vocab": "english", "classics-timeline": "japanese", "kobun-vocab": "japanese" };
    document.querySelectorAll(".side-nav-btn[data-nav]").forEach((btn) => {
      const nav = btn.dataset.nav;
      if (TOOL_NAV_PARENT[nav]) {
        btn.hidden = !subjectHasItems(TOOL_NAV_PARENT[nav]);
      } else if (SUB_COURSE_NAV_MAP[nav]) {
        const cfg = SUB_COURSE_NAV_MAP[nav];
        btn.hidden = !isCourseAvailable(cfg.subject, cfg.course, counts);
      } else if (C.subjects[nav]) {
        btn.hidden = !subjectHasItems(nav);
      }
    });
    document.querySelectorAll("[data-subject-btn]").forEach((btn) => {
      const subj = btn.dataset.subjectBtn;
      if (C.subjects[subj]) btn.hidden = !subjectHasItems(subj);
    });

    // 社会グループ見出しも表示区分に合わせて自動調整
    const socialLabel = document.getElementById("side-nav-social-label");
    if (socialLabel) {
      socialLabel.textContent = hasMiddle && hasHigh ? "社会（中学・高校）" : hasMiddle ? "社会（中学）" : "社会（高校）";
    }
    // 見出しの下の教科がすべて隠れたら見出しも隠す
    document.querySelectorAll("#side-nav .side-nav-group-label").forEach((label) => {
      let el = label.nextElementSibling;
      let anyVisible = false;
      while (el && !el.classList.contains("side-nav-group-label") && el.tagName !== "HR") {
        if (el.matches(".side-nav-btn") && !el.hidden) {
          anyVisible = true;
          break;
        }
        el = el.nextElementSibling;
      }
      label.hidden = !anyVisible;
    });

    // 現在の教科・科目が表示対象から外れた場合は、内容のある教科・科目へ安全に切替
    if (ITEM_BASED_VIEWS.has(state.view) && state.subject !== "all" && !subjectHasItems(state.subject)) {
      const fallback = Object.keys(C.subjects).find(subjectHasItems);
      if (fallback) {
        state.subject = fallback;
        state.course = "all";
        state.field = "all";
        state.unit = "all";
      }
    }
    if (state.course !== "all" && state.subject !== "all" && !isCourseAvailable(state.subject, state.course, counts)) {
      state.course = "all";
      state.field = "all";
      state.unit = "all";
    }
  }

  function updateSidebarCounts(snapshot) {
    const allItems = [...catalog.formulas, ...catalog.terms];
    const countSubject = (subj) => allItems.filter((x) => x.subject === subj && VS.isEntryVisible(x, snapshot)).length;
    const countCourse = (subj, crs) => allItems.filter((x) => x.subject === subj && C.resolveCourse(x) === crs && VS.isEntryVisible(x, snapshot)).length;
    const classicCount = catalog.formulas.filter((x) => x.subject === "japanese" && x.classicMeta).length;
    const savedCount = [...snapshot.saved].filter((id) => {
      const it = catalog.byId.get(id);
      return it && VS.isEntryVisible(it, snapshot);
    }).length;
    const hiddenCount = snapshot.hidden.fields.size + snapshot.hidden.units.size + snapshot.hidden.items.size;

    const counts = {
      math: countSubject("math"),
      physics: countSubject("physics"),
      "physics-basic": countCourse("physics", "physics-basic"),
      chemistry: countSubject("chemistry"),
      "chemistry-basic": countCourse("chemistry", "chemistry-basic"),
      biology: countSubject("biology"),
      "biology-basic": countCourse("biology", "biology-basic"),
      earth: countSubject("earth"),
      "earth-basic": countCourse("earth", "earth-basic"),
      english: countSubject("english"),
      japanese: countSubject("japanese"),
      "classics-timeline": classicCount,
      "kobun-vocab": (globalThis.KobunVocabData || []).length,
      "social-middle": countSubject("social-middle"),
      "msocial-geo": countCourse("social-middle", "msocial-geo"),
      "msocial-hist": countCourse("social-middle", "msocial-hist"),
      "msocial-civics": countCourse("social-middle", "msocial-civics"),
      "japanese-history": countSubject("japanese-history"),
      "world-history": countSubject("world-history"),
      geography: countSubject("geography"),
      civics: countSubject("civics"),
      "civics-public": countCourse("civics", "civics-public"),
      "civics-seikei": countCourse("civics", "civics-seikei"),
      "civics-ethics": countCourse("civics", "civics-ethics"),
      info: countSubject("info"),
      saved: savedCount,
      hidden: hiddenCount
    };

    for (const [k, v] of Object.entries(counts)) {
      const el = document.querySelector(`[data-count-for="${k}"]`);
      if (el) el.textContent = String(v);
    }
    const hiddenNavBtn = document.getElementById("open-hidden-btn");
    if (hiddenNavBtn) hiddenNavBtn.dataset.empty = String(hiddenCount === 0);

    const isOtherApps = state.view === "other-apps";
    document.querySelectorAll("[data-nav]").forEach((btn) => {
      const nav = btn.dataset.nav;
      let active = false;
      if (nav === "other-apps") {
        active = isOtherApps;
      } else if (isOtherApps) {
        active = false;
      } else if (nav === "saved") {
        active = state.savedOnly;
      } else if (nav === "english-vocab") {
        active = !state.savedOnly && state.view === "vocab";
      } else if (nav === "classics-timeline") {
        active = !state.savedOnly && state.view === "classics-timeline";
      } else if (nav === "kobun-vocab") {
        active = !state.savedOnly && state.view === "kobun-vocab";
      } else if (SUB_COURSE_NAV_MAP[nav]) {
        const cfg = SUB_COURSE_NAV_MAP[nav];
        active = !state.savedOnly && state.subject === cfg.subject && state.course === cfg.course;
      } else if (nav === "english") {
        active = !state.savedOnly && state.subject === "english" && state.view !== "vocab";
      } else if (nav === "japanese") {
        active = !state.savedOnly && state.subject === "japanese" && state.view !== "classics-timeline" && state.view !== "kobun-vocab";
      } else if (C.subjects[nav]) {
        active = !state.savedOnly && state.subject === nav && !isSubCourseActiveForSubject(nav, state.course);
      }
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function renderTopBars(snapshot, counts) {
    updateBodySubjectAccent();

    const isVocab = state.view === "vocab";
    const isTimeline = state.view === "classics-timeline" || state.view === "kobun-vocab";
    const isOtherApps = state.view === "other-apps";
    document.body.classList.toggle("is-vocab-view", isVocab);
    document.body.classList.toggle("is-other-apps-view", isOtherApps);

    // 教科ボタン（用語集・入試対策のみ全教科を表示。PC版ではCSSで非表示）
    const allowAll = !isVocab && !isTimeline && !isOtherApps && (state.view === "terms" || state.view === "exam");
    if (!allowAll && state.subject === "all") {
      state.subject = pickDefaultSubject(counts);
    }
    const subjBar = document.getElementById("subject-bar");
    const allBtn = subjBar.querySelector('[data-subject-btn="all"]');
    allBtn.hidden = !allowAll;
    subjBar.classList.toggle("has-all", allowAll);

    subjBar.querySelectorAll("[data-subject-btn]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(!isOtherApps && btn.dataset.subjectBtn === state.subject));
    });

    // 科目ボタン
    const courseBar = document.getElementById("course-bar");
    const prevCourseScrollLeft = courseBar.scrollLeft;
    courseBar.innerHTML = "";
    const hideCourseBar = isVocab || isTimeline || isOtherApps || state.view === "colors" || state.view === "half-reactions" || state.subject === "all";
    courseBar.hidden = hideCourseBar;
    if (!hideCourseBar) {
      // 学習する教科・科目で内容が残る科目だけを並べる（ペアは片方でも残れば表示）
      const buttons = (C.subjectCourseButtons[state.subject] || []).filter((b) => !counts || isCourseAvailable(state.subject, b.id, counts));
      let prevLevel = null;
      let activeCourseBtn = null;
      for (const b of buttons) {
        const level = b.id === "all" ? null : (b.isPair ? "high" : (C.courses[b.id] ? C.courses[b.id].level : null));
        if (level && prevLevel && level !== prevLevel) {
          const sep = document.createElement("span");
          sep.className = "course-sep";
          sep.setAttribute("aria-hidden", "true");
          courseBar.appendChild(sep);
        }
        if (level) prevLevel = level;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "course-btn" + (b.isPair ? " is-pair" : "");
        btn.textContent = b.label;
        btn.dataset.courseBtn = b.id;
        const isActive = state.course === b.id;
        btn.setAttribute("aria-pressed", String(isActive));
        btn.addEventListener("click", () => {
          state.course = b.id;
          state.field = "all";
          state.unit = "all";
          resetOpenGroups();
          if (state.view === "textbook") syncUrlToView(true);
          renderAll();
        });
        courseBar.appendChild(btn);
        if (isActive) activeCourseBtn = btn;
      }
      courseBar.scrollLeft = prevCourseScrollLeft;
      if (activeCourseBtn && window.innerWidth <= 720) {
        scrollChildIntoHorizontalView(courseBar, activeCourseBtn);
      }
    }

    // ビュータブ（先頭タブの名称を教科に合わせて自然に切替）
    const formulasTab = document.getElementById("view-tab-formulas");
    if (formulasTab) {
      if (state.subject === "english") formulasTab.textContent = "文法・要点集";
      else if (state.subject === "japanese") formulasTab.textContent = "作品・古典・文法";
      else if (state.subject === "social-middle") formulasTab.textContent = "社会要点まとめ";
      else if (state.subject === "japanese-history" || state.subject === "world-history") formulasTab.textContent = "時代・要点まとめ";
      else if (state.subject === "geography") formulasTab.textContent = "地理要点まとめ";
      else if (state.subject === "civics") formulasTab.textContent = "公民要点まとめ";
      else if (state.subject === "info") formulasTab.textContent = "情報Ⅰ要点・公式";
      else formulasTab.textContent = "公式集";
    }

    const viewTabsEl = document.getElementById("view-tabs");
    document.querySelectorAll(".view-tab[data-view]").forEach((btn) => {
      const v = btn.dataset.view;
      // 教科専用タブは該当教科のときだけ上部バーへ表示し、タブバーをすっきり保つ（左サイドバーからはいつでも直接アクセス可）
      let showTab = true;
      if (v === "vocab") showTab = state.subject === "english" || state.view === "vocab";
      else if (v === "classics-timeline" || v === "kobun-vocab") showTab = state.subject === "japanese" || state.view === "classics-timeline" || state.view === "kobun-vocab";
      else if (v === "colors" || v === "half-reactions") showTab = state.subject === "chemistry" || state.view === "colors" || state.view === "half-reactions";
      btn.hidden = !showTab;

      const isActive = v === state.view;
      btn.setAttribute("aria-selected", String(isActive));
      btn.setAttribute("aria-pressed", String(isActive));
      if (isActive && showTab && window.innerWidth <= 720) {
        scrollChildIntoHorizontalView(viewTabsEl, btn);
      }
    });

    // 検索入力同期
    const searchEl = document.getElementById("global-search");
    if (searchEl && searchEl.value !== state.search) {
      searchEl.value = state.search;
    }
    const clearBtn = document.getElementById("search-clear-btn");
    if (clearBtn) clearBtn.hidden = !state.search;
  }

  function renderFilterBar(snapshot, counts) {
    const filterBar = document.getElementById("filter-bar");
    const isCatalogList = state.view === "formulas" || state.view === "terms";
    filterBar.hidden = !isCatalogList;

    // 暗記シートトグル（ビューバーに配置しているため filter-bar の表示有無に関わらず同期）
    const maskBtn = document.getElementById("study-mask-toggle");
    if (maskBtn) {
      maskBtn.hidden = state.view !== "formulas";
      maskBtn.setAttribute("aria-pressed", String(state.studyMask));
    }
    document.body.classList.toggle("is-study-mask", state.studyMask && state.view === "formulas");

    if (!isCatalogList) return;

    document.getElementById("filter-field-wrap").hidden = false;
    document.getElementById("filter-unit-wrap").hidden = false;
    document.getElementById("grouping-toggle").hidden = false;
    document.getElementById("card-layout-toggle").hidden = false;

    // 科目ドロップダウン
    const courseSel = document.getElementById("filter-course");
    courseSel.innerHTML = "";
    const courseOpts = state.subject === "all"
      ? [{ id: "all", label: "すべて" }]
      : (C.subjectCourseButtons[state.subject] || [{ id: "all", label: "すべて" }])
          .filter((o) => !counts || isCourseAvailable(state.subject, o.id, counts));
    for (const o of courseOpts) {
      const opt = document.createElement("option");
      opt.value = o.id;
      opt.textContent = o.label;
      opt.selected = state.course === o.id;
      courseSel.appendChild(opt);
    }

    // 分野ドロップダウン（選択中教科に従う）
    const fieldSel = document.getElementById("filter-field");
    fieldSel.innerHTML = "";
    const allF = document.createElement("option");
    allF.value = "all";
    allF.textContent = "すべての分野";
    fieldSel.appendChild(allF);

    const candidateFields = C.fields.filter(([, subj]) => state.subject === "all" || subj === state.subject);
    let fieldStillValid = state.field === "all";
    for (const [fid, subj, fname] of candidateFields) {
      const opt = document.createElement("option");
      opt.value = fid;
      opt.textContent = state.subject === "all" ? `${C.subjects[subj].label}：${fname}` : fname;
      if (state.field === fid) {
        opt.selected = true;
        fieldStillValid = true;
      }
      fieldSel.appendChild(opt);
    }
    if (!fieldStillValid) state.field = "all";

    // 単元ドロップダウン（選択中の教科・分野に従う）
    const unitSel = document.getElementById("filter-unit");
    unitSel.innerHTML = "";
    const allU = document.createElement("option");
    allU.value = "all";
    allU.textContent = "すべての単元";
    unitSel.appendChild(allU);

    const unitList = [];
    for (const [fid, subj, , units] of candidateFields) {
      if (state.field !== "all" && fid !== state.field) continue;
      for (const u of units) {
        if (!unitList.includes(u)) unitList.push(u);
      }
    }
    let unitStillValid = state.unit === "all";
    for (const u of unitList) {
      const opt = document.createElement("option");
      opt.value = u;
      opt.textContent = u;
      if (state.unit === u) {
        opt.selected = true;
        unitStillValid = true;
      }
      unitSel.appendChild(opt);
    }
    if (!unitStillValid) state.unit = "all";

    // 並び分けトグル
    const activeGrouping = getActiveGrouping();
    document.querySelectorAll("#grouping-toggle .seg-btn").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.dataset.grouping === activeGrouping));
    });

    // カードの並べ方（横並び／縦並び）
    const activeLayout = VS.readCardLayout();
    document.querySelectorAll("#card-layout-toggle .seg-btn").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.dataset.cardLayout === activeLayout));
    });

    // やさしい表記トグル（中学数学が表示対象のときだけ表示し、無関係な教科の画面をすっきりさせる）
    const plainBtn = document.getElementById("plain-math-toggle");
    const stageVis = getStageVisibility(snapshot);
    const isHighOnlyMathCourse = state.course !== "all" && !(C.courses[state.course] && C.courses[state.course].level === "middle");
    const showPlainMath = state.subject === "math" && stageVis.hasMiddle && !isHighOnlyMathCourse;
    plainBtn.hidden = !showPlainMath;
    plainBtn.setAttribute("aria-pressed", String(snapshot.plainMath));

    // モバイル絞り込みバッジ更新
    const mobBadge = document.getElementById("mobile-filter-badge");
    if (mobBadge) {
      let activeCount = 0;
      if (state.course !== "all") activeCount++;
      if (state.field !== "all") activeCount++;
      if (state.unit !== "all") activeCount++;
      if (activeCount > 0) {
        mobBadge.textContent = `${activeCount}件適用中`;
        mobBadge.hidden = false;
      } else {
        mobBadge.hidden = true;
      }
    }
  }

  // ==================== 公式集・用語集レンダリング ====================
  const HIDE_EYE_SVG = `<svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 2.5l15 15"/><path d="M8.6 8.6a2 2 0 0 0 2.8 2.8"/><path d="M6.4 5.3A8.3 8.3 0 0 1 10 4.5c4.2 0 7.2 3.3 8 5.5-.4 1.1-1.3 2.5-2.7 3.6"/><path d="M12.6 14.9A8 8 0 0 1 10 15.5c-4.2 0-7.2-3.3-8-5.5.4-1.2 1.4-2.6 2.9-3.7"/></svg>`;

  function createItemCard(item, snapshot) {
    const presented = globalThis.PlainMath
      ? globalThis.PlainMath.present(item, snapshot.plainMath)
      : { isPlain: false, title: item.title, formula: item.formula, plainFormula: null, summary: item.summary };

    const isMastered = item.kind === "formula" && Boolean(snapshot.mastered && snapshot.mastered.has(item.id));
    const card = document.createElement("article");
    card.className = "item-card" + (isMastered ? " is-mastered" : "");
    card.dataset.itemId = item.id;
    card.dataset.itemSubject = item.subject;

    const courseId = C.resolveCourse(item);
    const courseLabel = C.getCourseLabel(courseId);
    const yearNote = C.getDisplayGradeNote(item);
    const unitName = C.resolveUnit(item);

    const top = document.createElement("div");
    top.className = "card-top";

    const badges = document.createElement("div");
    badges.className = "card-badges";
    badges.innerHTML = `
      <span class="badge badge-${item.subject}">${escapeHtml(courseLabel)}</span>
      ${yearNote ? `<span class="badge">${escapeHtml(yearNote)}</span>` : ""}
      ${item.kind === "term" ? `<span class="badge badge-term">用語</span>` : ""}
      ${item.advanced ? `<span class="badge badge-advanced">発展</span>` : ""}
    `;

    const actions = document.createElement("div");
    actions.className = "card-quick-actions";

    if (item.kind === "formula") {
      const masterBtn = document.createElement("button");
      masterBtn.type = "button";
      masterBtn.className = "card-icon-btn card-master-btn";
      masterBtn.setAttribute("aria-pressed", String(isMastered));
      masterBtn.setAttribute("aria-label", isMastered ? "習得済みを解除" : "覚えたとして記録");
      masterBtn.title = isMastered ? "習得済み（クリックで解除）" : "覚えたとして記録";
      masterBtn.textContent = "✓";
      masterBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        VS.toggleMasteredId(item.id);
        renderAll({ preserveScroll: true });
      });
      actions.appendChild(masterBtn);

      const isSaved = snapshot.saved.has(item.id);
      const saveBtn = document.createElement("button");
      saveBtn.type = "button";
      saveBtn.className = "card-icon-btn card-save-btn";
      saveBtn.setAttribute("aria-pressed", String(isSaved));
      saveBtn.setAttribute("aria-label", isSaved ? "保存を解除" : "保存する");
      saveBtn.title = isSaved ? "保存済み" : "保存する";
      saveBtn.textContent = isSaved ? "★" : "☆";
      saveBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        VS.toggleSavedId(item.id);
        renderAll({ preserveScroll: true });
      });
      actions.appendChild(saveBtn);
    }

    const hideBtn = document.createElement("button");
    hideBtn.type = "button";
    hideBtn.className = "card-icon-btn card-hide-btn";
    hideBtn.setAttribute("aria-label", `${item.title} を非表示にする`);
    hideBtn.title = "この項目を非表示";
    hideBtn.innerHTML = HIDE_EYE_SVG;
    hideBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      VS.updateHidden((h) => h.items.add(item.id));
      showUndoToast(`「${item.title}」を非表示にしました。`, () => {
        VS.updateHidden((h) => h.items.delete(item.id));
        renderAll({ preserveScroll: true });
      });
      renderAll({ preserveScroll: true });
    });
    actions.appendChild(hideBtn);

    top.append(badges, actions);
    card.appendChild(top);

    const openBtn = document.createElement("button");
    openBtn.type = "button";
    openBtn.className = "card-open-btn";
    openBtn.addEventListener("click", () => openDetail(item.id));

    const titleEl = document.createElement("h3");
    titleEl.className = "card-title";
    titleEl.textContent = presented.title;
    openBtn.appendChild(titleEl);

    if (item.kind === "formula") {
      const fBox = document.createElement("div");
      fBox.className = "card-formula-box formula-scroll" + (item.formulaMode === "text" ? " is-text-mode" : "");
      if (item.formulaMode === "text") {
        fBox.innerHTML = renderTextFormulaHtml(item.formula, false);
      } else if (presented.plainFormula) {
        fBox.innerHTML = renderPlainFormulaHtml(presented.plainFormula, false);
      } else {
        fBox.innerHTML = renderFormulaBlock(item.formula);
      }
      fBox.addEventListener("click", (e) => {
        if (!state.studyMask) return;
        e.stopPropagation();
        fBox.classList.toggle("is-revealed");
        syncMaskRevealButton();
      });
      openBtn.appendChild(fBox);
    }

    const sumEl = document.createElement("p");
    sumEl.className = "card-summary";
    sumEl.textContent = presented.summary || item.definition || "";
    openBtn.appendChild(sumEl);

    // 図解プレビュー（面積プレビューまたは登録済みの模式図をカード表面に表示）
    if (globalThis.FormulaDiagramRenderer) {
      const customPreview = item.kind === "formula" && globalThis.AreaPreviews
        ? globalThis.AreaPreviews.get(item.id)
        : null;
      const rawCardDiag = customPreview || (item.kind === "term"
        ? (item.diagram || catalog.diagrams[item.id])
        : catalog.diagrams[item.id]);
      if (rawCardDiag) {
        const cardDiag = presented.diagramLabels && globalThis.PlainMath
          ? globalThis.PlainMath.applyLabelsToDiagram(rawCardDiag, presented.diagramLabels)
          : rawCardDiag;
        const fig = globalThis.FormulaDiagramRenderer.createFigure(cardDiag, "card-preview-figure");
        openBtn.appendChild(fig);
      }
    }

    card.appendChild(openBtn);

    const footer = document.createElement("div");
    footer.className = "card-footer-meta";
    const guide = catalog.guides[item.id];
    const methodCount = guide && Array.isArray(guide.methods) ? 1 + guide.methods.length : 1;
    const ctaText = item.kind === "formula"
      ? (methodCount > 1 ? `▶ 動画・導出 ${methodCount}通り →` : "▶ 動画・詳細 →")
      : "▶ 解説・定義 →";
    footer.innerHTML = `
      <span class="card-footer-unit">${escapeHtml(unitName)}</span>
      <span class="card-footer-cta">${ctaText}</span>
    `;
    card.appendChild(footer);

    return card;
  }

  const STEM_SUBJECTS = new Set(["math", "physics", "chemistry", "biology", "earth"]);

  function appendDesktopAllToggle(statusRight) {
    if (!statusRight) return;
    const isAll = state.subject === "all";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-sm btn-ghost desktop-all-subjects-btn";
    btn.setAttribute("aria-pressed", String(isAll));
    btn.textContent = isAll ? "全教科表示中（数学へ戻す）" : "全教科で横断表示";
    btn.addEventListener("click", () => {
      state.subject = isAll ? "math" : "all";
      state.course = "all";
      state.field = "all";
      state.unit = "all";
      resetOpenGroups();
      renderAll();
    });
    statusRight.appendChild(btn);
  }

  // スマホでは絞り込みパネルを開かなくても「学年別／分野別」を切り替えられるようにする
  function appendStatusGroupingToggle(statusRight) {
    if (!statusRight) return;
    const active = getActiveGrouping();
    const wrap = document.createElement("div");
    wrap.className = "segmented status-grouping-toggle";
    wrap.setAttribute("role", "group");
    wrap.setAttribute("aria-label", "並び分け");
    for (const [val, label] of [["grade", "学年別"], ["field", "分野別"]]) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "seg-btn";
      b.textContent = label;
      b.setAttribute("aria-pressed", String(active === val));
      b.addEventListener("click", () => {
        if (getActiveGrouping() === val) return;
        VS.writeGrouping(val);
        resetOpenGroups();
        renderAll();
      });
      wrap.appendChild(b);
    }
    statusRight.appendChild(wrap);
  }

  function renderCatalogView(main, snapshot) {
    const isTerms = state.view === "terms";
    const source = isTerms ? catalog.terms : catalog.formulas;
    const baseItems = isTerms ? filterEntries(source, snapshot, { ignoreMastery: true }) : filterEntries(source, snapshot, { ignoreMastery: true });
    const items = filterEntries(source, snapshot);

    const statusEl = document.getElementById("result-status");
    const statusProgress = document.getElementById("status-progress");
    const statusRight = document.getElementById("status-right");
    statusRight.innerHTML = "";

    const scopeLabel = state.savedOnly
      ? "保存済み"
      : (state.subject === "all" ? "全教科" : C.subjects[state.subject].label) +
        (state.course !== "all" ? `・${C.getCourseLabel(state.course)}` : "");

    const unitNoun = isTerms
      ? "用語"
      : (state.subject === "all" || STEM_SUBJECTS.has(state.subject) ? "公式・定理" : "要点・項目");
    statusEl.innerHTML = `${escapeHtml(scopeLabel)}｜<strong>${items.length}</strong> 件の${unitNoun}`;

    // 公式集では現在の表示範囲の習得進捗バーを表示
    if (statusProgress) {
      if (!isTerms && baseItems.length > 0 && snapshot.mastered) {
        const masteredInScope = baseItems.filter((it) => snapshot.mastered.has(it.id)).length;
        const pct = Math.round((masteredInScope / baseItems.length) * 100);
        statusProgress.hidden = false;
        statusProgress.innerHTML = `
          <span class="status-progress-label">習得 <strong>${masteredInScope}</strong> / ${baseItems.length}</span>
          <span class="status-progress-track" aria-hidden="true"><span class="status-progress-fill" style="width:${pct}%"></span></span>
        `;
      } else {
        statusProgress.hidden = true;
        statusProgress.innerHTML = "";
      }
    }

    if (isTerms && !state.savedOnly) {
      appendDesktopAllToggle(statusRight);
    }
    if (!isTerms && !state.savedOnly && baseItems.length > 0) {
      const unmasteredBtn = document.createElement("button");
      unmasteredBtn.type = "button";
      unmasteredBtn.className = "btn btn-sm btn-toggle status-unmastered-btn";
      const isOnlyUnmastered = state.masteryFilter === "unmastered";
      unmasteredBtn.setAttribute("aria-pressed", String(isOnlyUnmastered));
      unmasteredBtn.textContent = "未習得のみ";
      unmasteredBtn.title = "まだ「覚えた (✓)」を付けていない項目だけを表示";
      unmasteredBtn.addEventListener("click", () => {
        state.masteryFilter = isOnlyUnmastered ? "all" : "unmastered";
        renderAll();
      });
      statusRight.appendChild(unmasteredBtn);
    }
    appendStatusGroupingToggle(statusRight);

    if (state.savedOnly) {
      const backBtn = document.createElement("button");
      backBtn.type = "button";
      backBtn.className = "btn btn-sm btn-ghost";
      backBtn.textContent = "保存済み絞り込みを解除";
      backBtn.addEventListener("click", () => {
        state.savedOnly = false;
        resetOpenGroups();
        renderAll();
      });
      statusRight.appendChild(backBtn);
    }

    const nextNodes = [];

    // 検索語があるとき、一致する「最初の概念・記号ガイド」（Σの計算の仕方など）を上部に案内
    const matchedConcepts = [];
    if (!isTerms && !state.savedOnly && !state.studyMask && state.search.trim() && Array.isArray(catalog.concepts)) {
      const tokens = normalizeSearch(state.search).trim().split(/\s+/).filter(Boolean);
      for (const c of catalog.concepts) {
        if (state.subject !== "all" && c.subject !== state.subject) continue;
        if (tokens.every((t) => (c._searchHay || "").includes(t))) {
          matchedConcepts.push(c);
        }
      }
      if (matchedConcepts.length > 0) {
        const searchConceptBox = document.createElement("div");
        searchConceptBox.className = "concept-search-strip";
        const heading = document.createElement("div");
        heading.className = "concept-search-heading";
        heading.textContent = `一致する概念・記号ガイド（${matchedConcepts.length}件）`;
        searchConceptBox.appendChild(heading);
        searchConceptBox.appendChild(createUnitConceptBanner(matchedConcepts));
        nextNodes.push(searchConceptBox);
      }
    }

    if (items.length === 0) {
      if (matchedConcepts.length > 0) {
        state.lastRenderedIds = [];
        main.replaceChildren(...nextNodes);
        return;
      }
      const empty = document.createElement("div");
      empty.className = "empty-state";
      const p = document.createElement("p");
      p.style.margin = "0";
      if (!isTerms && state.masteryFilter === "unmastered" && baseItems.length > 0) {
        p.textContent = `${scopeLabel}の ${baseItems.length} 件はすべて習得済み`;
      } else {
        p.textContent = `${scopeLabel}に該当する項目は 0 件。検索語、「学習する教科・科目」、「非表示の項目」を確認`;
      }
      empty.appendChild(p);

      if (state.search || state.field !== "all" || state.unit !== "all" || state.savedOnly || state.masteryFilter !== "all") {
        // 検索語があるのに現在の教科で0件だった場合、他教科や古文単語からヒット候補を案内
        if (state.search.trim() && state.subject !== "all") {
          const tokens = normalizeSearch(state.search).trim().split(/\s+/).filter(Boolean);
          const matchTokens = (hay) => tokens.every((t) => hay.includes(t));
          const otherHitsBySubj = new Map();
          const poolAll = state.view === "terms" ? catalog.terms : catalog.formulas;
          for (const entry of poolAll) {
            if (entry.subject === state.subject || !VS.isEntryVisible(entry, snapshot)) continue;
            const hay = normalizeSearch(`${entry.title} ${entry.summary || ""} ${entry.definition || ""} ${entry.keywords || ""} ${entry.unit || ""}`);
            if (matchTokens(hay)) {
              otherHitsBySubj.set(entry.subject, (otherHitsBySubj.get(entry.subject) || 0) + 1);
            }
          }
          const kvHits = (globalThis.KobunVocabData || []).filter((w) =>
            matchTokens(normalizeSearch(`${w.word} ${w.kanji} ${w.meanings} ${w.core}`))
          ).length;

          if (otherHitsBySubj.size > 0 || kvHits > 0) {
            const sugBox = document.createElement("div");
            sugBox.className = "cross-search-suggestions";
            const label = document.createElement("div");
            label.className = "cross-search-label";
            label.textContent = "他の教科・教材に一致する項目があります：";
            sugBox.appendChild(label);
            const row = document.createElement("div");
            row.className = "cross-search-row";
            for (const [subjId, cnt] of otherHitsBySubj.entries()) {
              const sb = document.createElement("button");
              sb.type = "button";
              sb.className = "btn btn-sm btn-primary";
              sb.textContent = `${C.subjects[subjId].label} で見る（${cnt}件）`;
              sb.addEventListener("click", () => {
                state.subject = subjId;
                state.course = "all";
                state.field = "all";
                state.unit = "all";
                resetOpenGroups();
                renderAll();
              });
              row.appendChild(sb);
            }
            if (kvHits > 0) {
              const kb = document.createElement("button");
              kb.type = "button";
              kb.className = "btn btn-sm btn-primary";
              kb.textContent = `古文単語で見る（${kvHits}語）`;
              kb.addEventListener("click", () => {
                state.subject = "japanese";
                state.view = "kobun-vocab";
                syncUrlToView(false);
                renderAll();
              });
              row.appendChild(kb);
            }
            sugBox.appendChild(row);
            empty.appendChild(sugBox);
          }
        }

        const clearBtn = document.createElement("button");
        clearBtn.type = "button";
        clearBtn.className = "btn btn-sm btn-accent";
        clearBtn.textContent = !isTerms && state.masteryFilter === "unmastered" && baseItems.length > 0
          ? "習得済みも含めてすべて表示"
          : "絞り込み条件をリセット";
        clearBtn.addEventListener("click", () => {
          state.search = "";
          state.field = "all";
          state.unit = "all";
          state.savedOnly = false;
          state.masteryFilter = "all";
          resetOpenGroups();
          renderAll();
        });
        empty.appendChild(clearBtn);
      }
      state.lastRenderedIds = [];
      nextNodes.push(empty);
      main.replaceChildren(...nextNodes);
      return;
    }

    const grouping = getActiveGrouping();
    const stagesArr = buildCatalogHierarchy(items, grouping);
    const allGroups = stagesArr.flatMap((st) => st.groups);
    state.lastRenderedIds = allGroups.flatMap((g) => g.items.map((it) => it.id));

    applyAutoOpenGroups(allGroups, items.length, grouping, stagesArr);

    // 暗記シート中なのに開いているカードが1つもない場合は、先頭の科目・単元を自動で開く
    if (state.studyMask && !isTerms && allGroups.length > 0) {
      const hasOpenCards = allGroups.some((g) => {
        if (!state.openGroups.has(g.key)) return false;
        return !g.useSub || g.subs.some((sub) => state.openGroups.has(subGroupStateKey(g, sub)));
      });
      if (!hasOpenCards) {
        const first = allGroups[0];
        state.openGroups.add(first.key);
        if (first.useSub && first.subs.length > 0) {
          state.openGroups.add(subGroupStateKey(first, first.subs[0]));
        }
      }
    }

    // 概念・記号ガイド一覧ボタン（該当教科の入門ガイド＋インタラクティブ実験へ1クリック）
    if (!isTerms && !state.savedOnly && globalThis.ConceptGuides && typeof globalThis.ConceptGuides.listForSubject === "function") {
      const stageVis = getStageVisibility(snapshot);
      const subjectConcepts = globalThis.ConceptGuides.listForSubject(state.subject).filter((c) => {
        if (c.level === "middle" && !stageVis.hasMiddle) return false;
        if (c.level === "high" && !stageVis.hasHigh) return false;
        return true;
      });
      if (subjectConcepts.length > 0) {
        const cgBtn = document.createElement("button");
        cgBtn.type = "button";
        cgBtn.className = "btn btn-sm concept-index-trigger";
        cgBtn.id = "concept-index-btn";
        cgBtn.innerHTML = `<span aria-hidden="true">✦</span> 概念ガイド一覧 <span class="concept-index-count">${subjectConcepts.length}</span>`;
        cgBtn.title = "この教科の『最初の概念・記号ガイド』一覧を開く";
        cgBtn.addEventListener("click", () => openConceptsDialog(subjectConcepts));
        statusRight.appendChild(cgBtn);
      }
    }

    // すべて展開／すべて閉じるボタン（複数グループまたは単元があるとき）
    const expandableKeys = [];
    for (const g of allGroups) {
      expandableKeys.push(g.key);
      if (g.useSub) {
        for (const sub of g.subs) expandableKeys.push(subGroupStateKey(g, sub));
      }
    }
    if (expandableKeys.length >= 2) {
      const allOpened = expandableKeys.every((k) => state.openGroups.has(k));
      const expBtn = document.createElement("button");
      expBtn.type = "button";
      expBtn.className = "btn btn-sm btn-ghost status-expand-btn";
      expBtn.textContent = allOpened ? "すべて閉じる" : "すべて開く";
      expBtn.addEventListener("click", () => {
        if (allOpened) {
          state.openGroups.clear();
        } else {
          for (const k of expandableKeys) state.openGroups.add(k);
        }
        renderAll({ preserveScroll: true });
      });
      statusRight.appendChild(expBtn);
    }

    const listEl = document.createElement("div");
    listEl.className = "group-list";
    const showStageHeadings = stagesArr.length > 1;

    for (const stage of stagesArr) {
      if (showStageHeadings) {
        const stageHead = document.createElement("h2");
        stageHead.className = `stage-heading stage-heading-${stage.id}`;
        stageHead.innerHTML = `<span class="stage-heading-label">${escapeHtml(stage.label)}</span><span class="stage-heading-sub">${escapeHtml(stage.sub)}</span><span class="stage-heading-count">${stage.count}件</span>`;
        listEl.appendChild(stageHead);
      }
      for (const grp of stage.groups) {
        listEl.appendChild(createGroupSection(grp, snapshot));
      }
    }

    nextNodes.push(listEl);
    main.replaceChildren(...nextNodes);
  }

  // ==================== 一覧の階層：学校段階（中学／高校）→ 学年・科目 or 大分野 → 単元 → 公式カード ====================
  const SUBJECT_ORDER = {
    math: 0,
    physics: 100,
    chemistry: 200,
    biology: 300,
    earth: 400,
    english: 500,
    japanese: 600,
    "social-middle": 650,
    "japanese-history": 700,
    "world-history": 800,
    geography: 900,
    civics: 1000,
    info: 1100
  };
  // この件数以上で単元が2つ以上ある場合は「単元（大分野）」の段を挟む
  const SUBGROUP_MIN_ITEMS = 8;

  function getStageOfItem(item) {
    const meta = C.courses[C.resolveCourse(item)];
    return meta && meta.level === "middle" ? "middle" : "high";
  }

  // 教科書目次（章・小単元）の並び順を項目と単元の並びに使う
  let textbookRankCache = null;
  function getTextbookRanks() {
    if (textbookRankCache) return textbookRankCache;
    const itemRank = new Map(); // `${course}::${id}` -> 章・小単元の通し順
    catalog.chapters.forEach((ch, ci) => {
      ch.subunits.forEach((su, si) => {
        for (const id of su.ids) {
          const k = `${ch.course}::${id}`;
          const rank = ci * 100 + si;
          if (!itemRank.has(k) || itemRank.get(k) > rank) itemRank.set(k, rank);
        }
      });
    });
    textbookRankCache = { itemRank, unitRank: new Map() };
    return textbookRankCache;
  }

  function getItemTextbookRank(item) {
    const r = getTextbookRanks().itemRank.get(`${C.resolveCourse(item)}::${item.id}`);
    return r === undefined ? Number.MAX_SAFE_INTEGER : r;
  }

  // 単元の並び：入試単元表（高校科目）→ 教科書目次 → 分野定義 の順で決める
  function getUnitRank(subject, course, unit) {
    const cache = getTextbookRanks().unitRank;
    const key = `${subject}::${course}::${unit}`;
    if (cache.has(key)) return cache.get(key);
    let rank = Number.MAX_SAFE_INTEGER;
    const syl = C.examSyllabus.find((s) => s.subject === subject && s.course === course);
    const sylIdx = syl ? syl.units.indexOf(unit) : -1;
    if (sylIdx >= 0) {
      rank = sylIdx;
    } else {
      let best = Number.MAX_SAFE_INTEGER;
      for (const entry of [...catalog.formulas, ...catalog.terms]) {
        if (entry.subject !== subject || C.resolveCourse(entry) !== course || C.resolveUnit(entry) !== unit) continue;
        best = Math.min(best, getItemTextbookRank(entry));
      }
      if (best !== Number.MAX_SAFE_INTEGER) {
        rank = 1000 + best;
      } else {
        let fIdx = 0;
        for (const [, subj, , units] of C.fields) {
          if (subj !== subject) continue;
          const uIdx = units.indexOf(unit);
          if (uIdx >= 0) {
            rank = 10000000 + fIdx * 100 + uIdx;
            break;
          }
          fIdx++;
        }
      }
    }
    cache.set(key, rank);
    return rank;
  }

  function buildCatalogHierarchy(items, grouping) {
    const multiSubject = state.subject === "all";
    const stageMap = new Map();

    for (const item of items) {
      const stageId = getStageOfItem(item);
      if (!stageMap.has(stageId)) {
        stageMap.set(stageId, {
          id: stageId,
          label: stageId === "middle" ? "中学" : "高校",
          sub: stageId === "middle" ? "中1〜中3" : "高1〜高3・大学入試",
          order: stageId === "middle" ? 0 : 1,
          count: 0,
          groupMap: new Map()
        });
      }
      const stage = stageMap.get(stageId);
      stage.count++;

      const crs = C.resolveCourse(item);
      const unit = C.resolveUnit(item) || "その他";
      const subjLabel = C.subjects[item.subject] ? C.subjects[item.subject].label : item.subject;
      let gKey, gLabel, gOrder;
      let fieldId = null;
      let sKey, sLabel, sTag, sOrder;

      if (grouping === "grade") {
        gKey = `${stageId}|${item.subject}::${crs}`;
        gLabel = `${multiSubject ? `${subjLabel}・` : ""}${C.getCourseLabel(crs)}`;
        gOrder = (SUBJECT_ORDER[item.subject] ?? 500) + C.getCourseOrder(crs);
        sKey = unit;
        sLabel = unit;
        sTag = "";
        sOrder = getUnitRank(item.subject, crs, unit);
      } else {
        const f = C.resolveField(item);
        fieldId = f ? f.id : null;
        gKey = `${stageId}|${f ? f.id : `other-${item.subject}`}`;
        gLabel = `${multiSubject ? `${subjLabel}：` : ""}${f ? f.name : "その他"}`;
        gOrder = f ? C.fields.findIndex((row) => row[0] === f.id) : 5000 + (SUBJECT_ORDER[item.subject] ?? 500);
        sKey = `${crs}::${unit}`;
        sLabel = unit;
        sTag = C.getCourseLabel(crs);
        sOrder = C.getCourseOrder(crs) * 100000000 + getUnitRank(item.subject, crs, unit);
      }

      if (!stage.groupMap.has(gKey)) {
        stage.groupMap.set(gKey, {
          key: gKey,
          label: gLabel,
          order: gOrder,
          fieldId,
          subject: item.subject,
          course: grouping === "grade" ? crs : null, // 学年・科目別のときは見出し＝科目（数学Ⅰ・中1 など）
          items: [],
          subMap: new Map()
        });
      }
      const grp = stage.groupMap.get(gKey);
      grp.items.push(item);
      if (!grp.subMap.has(sKey)) {
        grp.subMap.set(sKey, { key: sKey, label: sLabel, tag: sTag, order: sOrder, subject: item.subject, course: crs, unit, items: [] });
      }
      grp.subMap.get(sKey).items.push(item);
    }

    const byTextbook = (a, b) => getItemTextbookRank(a) - getItemTextbookRank(b);
    const stages = [...stageMap.values()].sort((a, b) => a.order - b.order);
    for (const stage of stages) {
      stage.groups = [...stage.groupMap.values()].sort((a, b) => a.order - b.order || a.label.localeCompare(b.label, "ja"));
      for (const grp of stage.groups) {
        grp.subs = [...grp.subMap.values()].sort((a, b) => a.order - b.order || a.label.localeCompare(b.label, "ja"));
        for (const sub of grp.subs) sub.items.sort(byTextbook);
        grp.useSub = grp.items.length >= SUBGROUP_MIN_ITEMS && grp.subs.length >= 2;
        // 一覧・前後移動の並びも「単元順 → 教科書順」にそろえる
        grp.items = grp.subs.flatMap((sub) => sub.items);
      }
    }
    return stages;
  }

  function subGroupStateKey(grp, sub) {
    return `${grp.key}>>${sub.key}`;
  }

  // 絞り込み条件が変わったときだけ、見やすい初期の開閉状態を決める（以後は利用者の開閉を尊重）
  function applyAutoOpenGroups(allGroups, total, grouping, stagesArr) {
    const signature = JSON.stringify([
      state.view, state.subject, state.course, state.field, state.unit,
      state.search.trim(), state.savedOnly, grouping, stagesArr.map((st) => st.id).join(",")
    ]);
    if (state.groupAutoSignature === signature) return;
    state.groupAutoSignature = signature;

    const searching = Boolean(state.search.trim());
    const openAll = (withSubs) => {
      for (const g of allGroups) {
        state.openGroups.add(g.key);
        if (withSubs) for (const sub of g.subs) state.openGroups.add(subGroupStateKey(g, sub));
      }
    };

    if (total <= 12 || (searching && total <= 40)) {
      openAll(true);
    } else if (searching && total <= 90) {
      openAll(false);
    } else if (allGroups.length === 1) {
      const g = allGroups[0];
      state.openGroups.add(g.key);
      if (g.subs.length === 1) state.openGroups.add(subGroupStateKey(g, g.subs[0]));
    } else if (allGroups.length <= 3 && allGroups.every((g) => g.useSub)) {
      // 「Ⅱ・B」や中学（中1〜中3）など少数の科目だけのときは、単元の見出しまで最初から見せる
      openAll(false);
    }
  }

  function createCardsGrid(items, snapshot, rowKey) {
    const grid = document.createElement("div");
    const hasMiddleMathPlain = snapshot.plainMath && items.some((x) => x.subject === "math" && x.level === "middle");
    grid.className = "cards-grid" + (hasMiddleMathPlain ? " plain-math-active" : "");
    for (const item of items) {
      grid.appendChild(createItemCard(item, snapshot));
    }
    return VS.readCardLayout() === "row" ? createCardsRow(grid, items.length, `${state.view}|${rowKey || ""}`) : grid;
  }

  // 単元ごとにカードを横一列に並べる（スマホは左右スワイプ、PCは ‹ › ボタン・トラックパッドで移動）。
  // 縦に長く伸びないので、読み終えたあと単元の見出しまでスクロールして戻る必要がない。
  function createCardsRow(grid, count, rowKey) {
    grid.classList.add("is-row");
    grid.dataset.rowKey = rowKey;

    const row = document.createElement("div");
    row.className = "cards-row";

    const viewport = document.createElement("div");
    viewport.className = "cards-row-viewport";

    const makeArrow = (dir) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `cards-row-arrow ${dir < 0 ? "is-prev" : "is-next"}`;
      b.setAttribute("aria-label", dir < 0 ? "前のカードへ" : "次のカードへ");
      b.innerHTML = `<span aria-hidden="true">${dir < 0 ? "‹" : "›"}</span>`;
      b.addEventListener("click", () => {
        const { step, visible } = measure();
        if (!step) return;
        const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        grid.scrollBy({ left: dir * step * visible, behavior: reduce ? "auto" : "smooth" });
      });
      return b;
    };
    const prevBtn = makeArrow(-1);
    const nextBtn = makeArrow(1);
    viewport.append(prevBtn, grid, nextBtn);

    const status = document.createElement("div");
    status.className = "cards-row-status";
    status.innerHTML = `
      <span class="cards-row-pos" aria-live="off"></span>
      <span class="cards-row-track" aria-hidden="true"><span class="cards-row-thumb"></span></span>
      <span class="cards-row-hint">横にスワイプ</span>
    `;
    const posEl = status.querySelector(".cards-row-pos");
    const thumbEl = status.querySelector(".cards-row-thumb");

    function measure() {
      const first = grid.firstElementChild;
      if (!first) return { step: 0, visible: 1 };
      const gap = parseFloat(getComputedStyle(grid).columnGap) || 0;
      const step = first.getBoundingClientRect().width + gap;
      if (step <= 0) return { step: 0, visible: 1 };
      const visible = Math.max(1, Math.floor((grid.clientWidth + gap + 1) / step));
      return { step, visible };
    }

    let raf = 0;
    let restored = false;
    function update() {
      raf = 0;
      const { step, visible } = measure();
      if (!step) return;
      if (!restored) {
        // 表示されて幅が決まった最初の 1 回だけ、前回の位置へ戻す
        restored = true;
        const saved = rowScrollMemory.get(rowKey);
        if (saved) grid.scrollLeft = saved;
      } else {
        rowScrollMemory.set(rowKey, grid.scrollLeft);
      }
      const maxScroll = grid.scrollWidth - grid.clientWidth;
      const scrollable = maxScroll > 2;
      const atStart = grid.scrollLeft <= 2;
      const atEnd = grid.scrollLeft >= maxScroll - 2;
      const shown = Math.min(visible, count);
      const firstIdx = atEnd ? count - shown : Math.min(count - shown, Math.max(0, Math.round(grid.scrollLeft / step)));
      const lastIdx = firstIdx + shown;
      row.classList.toggle("is-scrollable", scrollable);
      prevBtn.hidden = !scrollable || atStart;
      nextBtn.hidden = !scrollable || atEnd;
      posEl.textContent = shown > 1 ? `${firstIdx + 1}–${lastIdx} / ${count}` : `${firstIdx + 1} / ${count}`;
      thumbEl.style.width = `${(shown / count) * 100}%`;
      thumbEl.style.left = `${(firstIdx / count) * 100}%`;
    }
    const scheduleUpdate = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    grid.addEventListener("scroll", scheduleUpdate, { passive: true });
    if (typeof ResizeObserver === "function") {
      new ResizeObserver(scheduleUpdate).observe(grid);
    } else {
      window.addEventListener("resize", scheduleUpdate);
      requestAnimationFrame(update);
    }

    row.append(viewport, status);
    row._syncRow = update;
    return row;
  }

  // 詳細ダイアログで前後に移動したあと閉じたとき、最後に見たカードが横並びの列の中で見えるようにする
  function revealCardInRow(itemId) {
    if (!itemId) return;
    const card = [...document.querySelectorAll(".cards-grid.is-row > .item-card")].find((el) => el.dataset.itemId === itemId);
    if (!card) return;
    const grid = card.parentElement; // position: relative の横並び列（offsetLeft はこの列の中での位置）
    const left = card.offsetLeft;
    if (left < grid.scrollLeft || left + card.offsetWidth > grid.scrollLeft + grid.clientWidth) {
      grid.scrollLeft = left;
    }
    // 閉じたあと戻る操作で一覧が描き直されても、この位置から表示する
    rowScrollMemory.set(grid.dataset.rowKey, grid.scrollLeft);
  }

  function formatMasteryBadge(items, snapshot) {
    if (state.view !== "formulas" || !snapshot.mastered || items.length === 0) return "";
    let masteredCount = 0;
    for (const it of items) {
      if (snapshot.mastered.has(it.id)) masteredCount++;
    }
    if (masteredCount === 0) return "";
    const allDone = masteredCount === items.length;
    return `<span class="group-mastery-badge${allDone ? " is-complete" : ""}" title="習得済み ${masteredCount} / ${items.length}件">✓ ${allDone ? "完了" : `${masteredCount}/${items.length}`}</span>`;
  }

  // 単元の先頭に表示する「まずはここから（最初の概念・記号ガイド）」カード
  function createUnitConceptBanner(concepts) {
    const wrap = document.createElement("div");
    wrap.className = "concept-banner-list";
    for (const c of concepts) {
      const card = document.createElement("div");
      card.className = "concept-banner-card";
      card.dataset.conceptSubject = c.subject;

      const main = document.createElement("div");
      main.className = "concept-banner-main";
      main.innerHTML = `
        <div class="concept-banner-top">
          <span class="concept-banner-badge">${escapeHtml(c.badge || "まずはここから")}</span>
          <span class="concept-banner-kind">概念・記号ガイド</span>
        </div>
        <h4 class="concept-banner-title">${escapeHtml(c.title)}</h4>
        <p class="concept-banner-rule">${escapeHtml(c.quickRule || c.summary || "")}</p>
      `;

      const actions = document.createElement("div");
      actions.className = "concept-banner-actions";

      const videoBtn = document.createElement("button");
      videoBtn.type = "button";
      videoBtn.className = "btn btn-sm concept-banner-video-btn";
      videoBtn.innerHTML = `<span aria-hidden="true">▶</span> 解説動画を見る`;
      videoBtn.addEventListener("click", () => openDetail(c.id, { autoplayVideo: true }));

      const readBtn = document.createElement("button");
      readBtn.type = "button";
      readBtn.className = "btn btn-sm btn-ghost concept-banner-read-btn";
      readBtn.textContent = "計算の仕方を読む →";
      readBtn.addEventListener("click", () => openDetail(c.id));

      actions.append(videoBtn, readBtn);
      card.append(main, actions);
      wrap.appendChild(card);
    }
    return wrap;
  }

  function getUnitConcepts(subject, unit, course) {
    if (state.view !== "formulas" || state.savedOnly || state.studyMask) return [];
    if (!globalThis.ConceptGuides || typeof globalThis.ConceptGuides.findForUnit !== "function") return [];
    return globalThis.ConceptGuides.findForUnit(subject, unit, course);
  }

  function createSubGroupSection(grp, sub, snapshot) {
    const stateKey = subGroupStateKey(grp, sub);
    const isOpen = state.openGroups.has(stateKey);
    const unitConcepts = getUnitConcepts(sub.subject, sub.unit, sub.course);

    const sec = document.createElement("section");
    sec.className = "subgroup-section";

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.className = "subgroup-toggle";
    toggleBtn.setAttribute("aria-expanded", String(isOpen));

    const preview = sub.items.slice(0, 4).map((it) => it.title).join("・") + (sub.items.length > 4 ? " ほか" : "");
    const masteryBadge = formatMasteryBadge(sub.items, snapshot);
    const conceptPill = unitConcepts.length > 0
      ? `<span class="subgroup-concept-tag" title="単元の最初に読む概念・記号ガイド付き">概念ガイド</span>`
      : "";
    toggleBtn.innerHTML = `
      <span class="subgroup-main">
        <span class="group-chevron" aria-hidden="true">▸</span>
        <span class="subgroup-text">
          <span class="subgroup-label-row">
            <span class="subgroup-label">${escapeHtml(sub.label)}</span>
            ${sub.tag ? `<span class="subgroup-tag">${escapeHtml(sub.tag)}</span>` : ""}
            ${conceptPill}
          </span>
          <span class="subgroup-preview">${escapeHtml(preview)}</span>
        </span>
      </span>
      <span class="group-meta">${masteryBadge}<span class="group-count-badge">${sub.items.length}件</span></span>
    `;

    // 単元ごと隠す（同じ名前の単元でも、ほかの科目（中学・高校）には影響しない）
    const headRow = document.createElement("div");
    headRow.className = "subgroup-head-row";
    headRow.appendChild(toggleBtn);
    if (sub.unit && sub.unit !== "その他" && !state.savedOnly) {
      const uKey = VS.unitKey(sub.subject, sub.course, sub.unit);
      const hideUnitBtn = document.createElement("button");
      hideUnitBtn.type = "button";
      hideUnitBtn.className = "group-hide-btn subgroup-hide-btn";
      hideUnitBtn.innerHTML = `<span class="hide-on-phone">単元を</span>隠す`;
      hideUnitBtn.setAttribute("aria-label", `単元「${sub.label}」を隠す`);
      hideUnitBtn.addEventListener("click", () => {
        VS.updateHidden((h) => h.units.add(uKey));
        showUndoToast(`単元「${sub.label}」を非表示にしました。`, () => {
          VS.updateHidden((h) => h.units.delete(uKey));
          renderAll({ preserveScroll: true });
        });
        renderAll({ preserveScroll: true });
      });
      headRow.appendChild(hideUnitBtn);
    }

    const panel = document.createElement("div");
    panel.className = "subgroup-panel";
    panel.hidden = !isOpen;
    function fillSubPanel() {
      panel.innerHTML = "";
      if (unitConcepts.length > 0) {
        panel.appendChild(createUnitConceptBanner(unitConcepts));
      }
      panel.appendChild(createCardsGrid(sub.items, snapshot, stateKey));
    }
    if (isOpen) fillSubPanel();

    toggleBtn.addEventListener("click", () => {
      const nowOpen = !state.openGroups.has(stateKey);
      if (nowOpen) {
        state.openGroups.add(stateKey);
        fillSubPanel();
        panel.hidden = false;
        scheduleFitFormulas(panel);
      } else {
        state.openGroups.delete(stateKey);
        panel.hidden = true;
        panel.innerHTML = "";
      }
      toggleBtn.setAttribute("aria-expanded", String(nowOpen));
      syncMaskRevealButton();
    });

    sec.append(headRow, panel);
    return sec;
  }

  function createGroupSection(grp, snapshot) {
    const isOpen = state.openGroups.has(grp.key);
    const sec = document.createElement("section");
    sec.className = "group-section";

    const headRow = document.createElement("div");
    headRow.className = "group-header-row";

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.className = "group-toggle";
    toggleBtn.dataset.groupKey = grp.key;
    toggleBtn.setAttribute("aria-expanded", String(isOpen));

    const left = document.createElement("span");
    left.className = "group-title-left";
    // 見出しの下に含まれる単元（大分野）を一行で示し、開く前に中身が分かるようにする
    const unitNames = [];
    for (const sub of grp.subs) {
      if (!unitNames.includes(sub.label)) unitNames.push(sub.label);
    }
    const unitsLine = unitNames.length >= 2
      ? `<span class="group-units-line">${grp.useSub ? `<span class="group-units-count">${grp.subs.length}単元</span>` : ""}${escapeHtml(unitNames.join(" / "))}</span>`
      : "";
    left.innerHTML = `<span class="group-chevron" aria-hidden="true">▸</span><span class="group-title-text"><span class="group-label-text">${escapeHtml(grp.label)}</span>${unitsLine}</span>`;

    const meta = document.createElement("span");
    meta.className = "group-meta";
    meta.innerHTML = `${formatMasteryBadge(grp.items, snapshot)}<span class="group-count-badge">${grp.items.length}件</span>`;

    toggleBtn.append(left, meta);
    headRow.appendChild(toggleBtn);

    if (grp.fieldId && C.fieldById.has(grp.fieldId)) {
      const hideFieldBtn = document.createElement("button");
      hideFieldBtn.type = "button";
      hideFieldBtn.className = "group-hide-btn";
      hideFieldBtn.innerHTML = `<span class="hide-on-phone">分野を</span>隠す`;
      hideFieldBtn.setAttribute("aria-label", `分野「${grp.label}」を隠す`);
      hideFieldBtn.addEventListener("click", () => {
        VS.updateHidden((h) => h.fields.add(grp.fieldId));
        showUndoToast(`分野「${grp.label}」を非表示にしました。`, () => {
          VS.updateHidden((h) => h.fields.delete(grp.fieldId));
          renderAll({ preserveScroll: true });
        });
        renderAll({ preserveScroll: true });
      });
      headRow.appendChild(hideFieldBtn);
    } else if (grp.course && C.subjects[grp.subject] && !state.savedOnly) {
      // 科目ごと隠す（数学Ⅰ・物理基礎・数学の中1 など）。戻すときは「学習する教科・科目」から
      const cKey = VS.courseKey(grp.subject, grp.course);
      const courseName = `${C.subjects[grp.subject].label}・${C.getCourseLabel(grp.course)}`;
      const hideCourseBtn = document.createElement("button");
      hideCourseBtn.type = "button";
      hideCourseBtn.className = "group-hide-btn";
      hideCourseBtn.innerHTML = `<span class="hide-on-phone">科目を</span>隠す`;
      hideCourseBtn.setAttribute("aria-label", `「${courseName}」を隠す`);
      hideCourseBtn.addEventListener("click", () => {
        VS.updateHiddenCourses((set) => set.add(cKey));
        showUndoToast(`「${courseName}」を非表示にした（「学習する教科・科目」で戻せる）`, () => {
          VS.updateHiddenCourses((set) => set.delete(cKey));
          renderAll({ preserveScroll: true });
        });
        renderAll({ preserveScroll: true });
      });
      headRow.appendChild(hideCourseBtn);
    }

    sec.appendChild(headRow);

    const panel = document.createElement("div");
    panel.className = "group-panel" + (grp.useSub ? " has-subgroups" : "");
    panel.hidden = !isOpen;

    function populate() {
      panel.innerHTML = "";
      if (grp.useSub) {
        const subList = document.createElement("div");
        subList.className = "subgroup-list";
        for (const sub of grp.subs) subList.appendChild(createSubGroupSection(grp, sub, snapshot));
        panel.appendChild(subList);
      } else {
        // 単元分割しないグループでも、含まれる単元の概念ガイドを重複なく先頭に表示
        const seenCid = new Set();
        const grpConcepts = [];
        for (const sub of grp.subs) {
          for (const c of getUnitConcepts(sub.subject, sub.unit, sub.course)) {
            if (!seenCid.has(c.id)) {
              seenCid.add(c.id);
              grpConcepts.push(c);
            }
          }
        }
        if (grpConcepts.length > 0) {
          panel.appendChild(createUnitConceptBanner(grpConcepts));
        }
        panel.appendChild(createCardsGrid(grp.items, snapshot, grp.key));
      }
    }

    if (isOpen) populate();

    toggleBtn.addEventListener("click", () => {
      const nowOpen = !state.openGroups.has(grp.key);
      if (nowOpen) {
        state.openGroups.add(grp.key);
        populate();
        panel.hidden = false;
        scheduleFitFormulas(panel);
      } else {
        state.openGroups.delete(grp.key);
        panel.hidden = true;
        panel.innerHTML = "";
      }
      toggleBtn.setAttribute("aria-expanded", String(nowOpen));
      syncMaskRevealButton();
    });

    sec.appendChild(panel);
    return sec;
  }

  // ==================== 教科書目次レンダリング ====================
  function renderTextbookView(main, snapshot) {
    const subj = state.subject === "all" ? "math" : state.subject;
    const expandedCourses = C.expandCourseFilter(state.course);
    const searchTokens = normalizeSearch(state.search).trim().split(/\s+/).filter(Boolean);

    const byCourse = new Map();
    let totalChapters = 0;
    let totalSubunits = 0;

    for (const ch of catalog.chapters) {
      if (ch.subject !== subj) continue;
      if (expandedCourses && !expandedCourses.includes(ch.course)) continue;

      const courseLabel = C.getCourseLabel(ch.course);
      const visibleSubunits = [];

      for (const su of ch.subunits) {
        const visibleItems = su.ids
          .map((id) => catalog.byId.get(id))
          .filter((entry) => entry && VS.isEntryVisible(entry, snapshot));

        if (visibleItems.length === 0) continue;

        if (searchTokens.length > 0) {
          const hay = normalizeSearch([
            courseLabel,
            ch.title,
            su.title,
            ...visibleItems.map((it) => `${it.title} ${it.keywords || ""}`)
          ].join(" "));
          let ok = true;
          for (const tk of searchTokens) {
            if (!hay.includes(tk)) { ok = false; break; }
          }
          if (!ok) continue;
        }

        visibleSubunits.push({ title: su.title, items: visibleItems });
      }

      if (visibleSubunits.length === 0) continue;

      if (!byCourse.has(ch.course)) byCourse.set(ch.course, []);
      byCourse.get(ch.course).push({ title: ch.title, subunits: visibleSubunits });
      totalChapters++;
      totalSubunits += visibleSubunits.length;
    }

    const statusEl = document.getElementById("result-status");
    const statusProgress = document.getElementById("status-progress");
    const statusRight = document.getElementById("status-right");
    const scopeText = `${C.subjects[subj].label}${state.course !== "all" ? `・${C.getCourseLabel(state.course)}` : ""}`;
    statusEl.innerHTML = `${escapeHtml(scopeText)}｜<strong>${totalChapters}</strong> 章・<strong>${totalSubunits}</strong> 小単元`;
    if (statusProgress) {
      statusProgress.hidden = true;
      statusProgress.innerHTML = "";
    }

    statusRight.innerHTML = "";

    const nextNodes = [];

    if (totalSubunits === 0) {
      const srcBtn = document.createElement("button");
      srcBtn.type = "button";
      srcBtn.className = "btn btn-sm btn-ghost";
      srcBtn.textContent = "照合した教科書・資料";
      srcBtn.addEventListener("click", () => openSourcesDialog(subj));
      statusRight.appendChild(srcBtn);

      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = `${scopeText}に該当する小単元は 0 件。「学習する教科・科目」や検索語を確認`;
      main.replaceChildren(empty);
      return;
    }

    const orderedCourses = [...byCourse.keys()].sort((a, b) => C.getCourseOrder(a) - C.getCourseOrder(b));
    const courseLevel = (cid) => (C.courses[cid] && C.courses[cid].level === "middle" ? "middle" : "high");
    const showStageHeadings = new Set(orderedCourses.map(courseLevel)).size > 1;
    let lastLevel = null;
    const chapterDetailsEls = [];

    for (const courseId of orderedCourses) {
      const chapters = byCourse.get(courseId);
      const level = courseLevel(courseId);
      if (showStageHeadings && level !== lastLevel) {
        const stageHead = document.createElement("h2");
        stageHead.className = `stage-heading stage-heading-${level}`;
        stageHead.innerHTML = level === "middle"
          ? `<span class="stage-heading-label">中学</span><span class="stage-heading-sub">中1〜中3</span>`
          : `<span class="stage-heading-label">高校</span><span class="stage-heading-sub">高1〜高3・大学入試</span>`;
        nextNodes.push(stageHead);
      }
      lastLevel = level;
      const sec = document.createElement("section");
      sec.className = "textbook-course-block";

      const courseSubCount = chapters.reduce((acc, ch) => acc + ch.subunits.length, 0);
      const h2 = document.createElement("h2");
      h2.className = "textbook-course-heading";
      h2.innerHTML = `<span>${escapeHtml(C.getCourseLabel(courseId))}</span><span class="group-count-badge">${chapters.length}章・${courseSubCount}小単元</span>`;
      sec.appendChild(h2);

      for (const ch of chapters) {
        const det = document.createElement("details");
        det.className = "chapter-details";
        // 初期状態は閉じる。検索語があるときは一致した章を自動展開
        if (searchTokens.length > 0) det.open = true;
        chapterDetailsEls.push(det);

        const sum = document.createElement("summary");
        sum.className = "chapter-summary";
        sum.innerHTML = `
          <span class="chapter-summary-left">${escapeHtml(ch.title)}</span>
          <span class="group-count-badge">${ch.subunits.length}小単元</span>
        `;
        det.appendChild(sum);

        const body = document.createElement("div");
        body.className = "chapter-body";

        for (const su of ch.subunits) {
          const suEl = document.createElement("div");
          suEl.className = "subunit-row";
          const suTitle = document.createElement("h3");
          suTitle.className = "subunit-title";
          suTitle.textContent = su.title;

          const itemsWrap = document.createElement("div");
          itemsWrap.className = "subunit-items";
          for (const it of su.items) {
            const isMastered = snapshot.mastered && snapshot.mastered.has(it.id);
            const isSaved = snapshot.saved && snapshot.saved.has(it.id);
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "subunit-item-btn" + (isMastered ? " is-mastered" : "");
            btn.dataset.openId = it.id;
            btn.innerHTML = `${isMastered ? `<span class="subunit-item-check" title="習得済み" aria-hidden="true">✓</span>` : ""}${isSaved ? `<span class="subunit-item-star" title="保存済み" aria-hidden="true">★</span>` : ""}<span>${escapeHtml(it.title)}</span><span class="subunit-item-tag${it.kind === "term" ? " is-term" : ""}">${it.kind === "term" ? "用語" : "公式"}</span>`;
            btn.addEventListener("click", () => openDetail(it.id));
            itemsWrap.appendChild(btn);
          }
          suEl.append(suTitle, itemsWrap);
          body.appendChild(suEl);
        }

        det.appendChild(body);
        sec.appendChild(det);
      }

      nextNodes.push(sec);
    }

    main.replaceChildren(...nextNodes);

    if (chapterDetailsEls.length >= 2) {
      const expBtn = document.createElement("button");
      expBtn.type = "button";
      expBtn.className = "btn btn-sm btn-ghost";
      const syncExpLabel = () => {
        const allOpen = chapterDetailsEls.every((d) => d.open);
        expBtn.textContent = allOpen ? "すべて閉じる" : "すべて開く";
      };
      syncExpLabel();
      expBtn.addEventListener("click", () => {
        const allOpen = chapterDetailsEls.every((d) => d.open);
        chapterDetailsEls.forEach((d) => { d.open = !allOpen; });
        syncExpLabel();
      });
      chapterDetailsEls.forEach((d) => d.addEventListener("toggle", syncExpLabel));
      statusRight.appendChild(expBtn);
    }

    const srcBtn = document.createElement("button");
    srcBtn.type = "button";
    srcBtn.className = "btn btn-sm btn-ghost";
    srcBtn.textContent = "照合した教科書・資料";
    srcBtn.addEventListener("click", () => openSourcesDialog(subj));
    statusRight.appendChild(srcBtn);
  }

  function openSourcesDialog(subject) {
    const dialog = document.getElementById("sources-dialog");
    const body = document.getElementById("sources-dialog-body");
    const sources = (globalThis.TextbookSources && globalThis.TextbookSources[subject]) || [];
    body.innerHTML = "";

    const p = document.createElement("p");
    p.className = "detail-summary";
    p.textContent = `${C.subjects[subject].label}の章・小単元の構成にあたって照合した教科書・学習指導要領の資料です。`;
    body.appendChild(p);

    const ul = document.createElement("ul");
    ul.className = "step-list";
    for (const s of sources) {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = s.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = `${s.title} ↗`;
      li.appendChild(a);
      ul.appendChild(li);
    }
    body.appendChild(ul);
    if (!dialog.open) dialog.showModal();
  }

  function openConceptsDialog(concepts) {
    const dialog = document.getElementById("concepts-dialog");
    const titleEl = document.getElementById("concepts-dialog-title");
    const body = document.getElementById("concepts-dialog-body");
    if (!dialog || !body) return;

    const scopeLabel = state.subject === "all"
      ? "全教科"
      : (C.subjects[state.subject] ? C.subjects[state.subject].label : state.subject);
    if (titleEl) {
      titleEl.textContent = `${scopeLabel}の概念・記号ガイド（${concepts.length}件）`;
    }

    body.innerHTML = "";
    const intro = document.createElement("p");
    intro.className = "concept-index-intro";
    intro.textContent = "公式を覚える前に知っておきたい記号の読み方・計算手順・専用アニメーション・実験ラボをまとめました。";
    body.appendChild(intro);

    const list = document.createElement("div");
    list.className = "concept-index-list";

    for (const c of concepts) {
      const card = document.createElement("div");
      card.className = "concept-index-item";
      const hasLab = globalThis.ConceptLabs && globalThis.ConceptLabs.has(c.id);
      const hasAnim = globalThis.DerivationAnimations && globalThis.DerivationAnimations.has(c.id);
      const courseLabel = C.getCourseLabel(C.resolveCourse(c));
      const subjLabel = C.subjects[c.subject] ? C.subjects[c.subject].label : c.subject;

      const meta = document.createElement("div");
      meta.className = "concept-index-meta";
      meta.innerHTML = `
        <span class="badge badge-${c.subject}">${escapeHtml(subjLabel)}</span>
        <span class="badge">${escapeHtml(courseLabel)}</span>
        ${hasAnim ? `<span class="badge is-custom-anim-badge">✦ アニメ</span>` : ""}
        ${hasLab ? `<span class="badge concept-lab-badge">実験ラボ</span>` : ""}
      `;

      const h3 = document.createElement("h3");
      h3.className = "concept-index-title";
      h3.textContent = c.title;

      const rule = document.createElement("p");
      rule.className = "concept-index-rule";
      rule.textContent = c.quickRule || c.summary || "";

      const info = document.createElement("div");
      info.className = "concept-index-info";
      info.append(meta, h3, rule);

      const acts = document.createElement("div");
      acts.className = "concept-index-actions";

      const vidBtn = document.createElement("button");
      vidBtn.type = "button";
      vidBtn.className = "btn btn-sm concept-banner-video-btn";
      vidBtn.innerHTML = `<span aria-hidden="true">▶</span> 動画`;
      vidBtn.addEventListener("click", () => {
        if (dialog.open) dialog.close();
        openDetail(c.id, { autoplayVideo: true });
      });

      const readBtn = document.createElement("button");
      readBtn.type = "button";
      readBtn.className = "btn btn-sm btn-ghost";
      readBtn.textContent = hasLab ? "読む・実験 →" : "読む →";
      readBtn.addEventListener("click", () => {
        if (dialog.open) dialog.close();
        openDetail(c.id);
      });

      acts.append(vidBtn, readBtn);
      card.append(info, acts);
      list.appendChild(card);
    }

    body.appendChild(list);
    if (!dialog.open) dialog.showModal();
  }

  // ==================== 概念・記号ガイド詳細ページ ====================
  function renderConceptDetailBody(concept, body, snapshot, autoplayVideo) {
    const h1 = document.createElement("h1");
    h1.id = "detail-title";
    h1.className = "detail-heading";
    h1.tabIndex = -1;
    h1.textContent = concept.title;
    body.appendChild(h1);

    if (concept.summary) {
      const sum = document.createElement("p");
      sum.className = "detail-summary";
      sum.textContent = concept.summary;
      body.appendChild(sum);
    }

    // 代表記号のヒーロー枠＋ひとこと要約
    if (concept.symbol) {
      const hero = document.createElement("div");
      hero.className = "detail-formula-hero formula-scroll";
      hero.innerHTML = renderFormulaBlock(concept.symbol);
      body.appendChild(hero);
    }
    if (concept.quickRule) {
      const ruleBox = document.createElement("div");
      ruleBox.className = "concept-quick-rule";
      ruleBox.innerHTML = `<span class="concept-quick-label">ひとことで言うと</span><p>${escapeHtml(concept.quickRule)}</p>`;
      body.appendChild(ruleBox);
    }

    // 1. 記号の読み方・パーツ分解
    if (Array.isArray(concept.anatomy) && concept.anatomy.length > 0) {
      const anaSec = document.createElement("section");
      anaSec.className = "detail-section";
      anaSec.innerHTML = `<h3 class="detail-section-title">記号の読み方・パーツ分解</h3>`;
      const grid = document.createElement("div");
      grid.className = "concept-anatomy-grid";
      for (const a of concept.anatomy) {
        const card = document.createElement("div");
        card.className = "concept-anatomy-card";
        card.innerHTML = `
          <div class="concept-anatomy-math">${renderMath(a.part, false)}</div>
          <div class="concept-anatomy-label">${escapeHtml(a.label)}</div>
          <p class="concept-anatomy-desc">${escapeHtml(a.desc)}</p>
        `;
        grid.appendChild(card);
      }
      anaSec.appendChild(grid);
      body.appendChild(anaSec);
    }

    // 2. 概念解説動画プレイヤー
    let videoPlayer = null;
    let videoSectionEl = null;
    const stepListItems = [];
    if (globalThis.DerivationVideoPlayer) {
      const vidSec = document.createElement("section");
      vidSec.className = "detail-section dvp-section";
      const vh = document.createElement("h3");
      vh.className = "detail-section-title";
      const hasCustom = globalThis.DerivationAnimations && globalThis.DerivationAnimations.has(concept.id);
      vh.innerHTML = `<span>概念解説動画</span><span class="group-count-badge${hasCustom ? " is-custom-anim-badge" : ""}">${hasCustom ? "✦ 専用アニメ" : "ステップ解説"}</span>`;
      vidSec.appendChild(vh);
      videoPlayer = globalThis.DerivationVideoPlayer.createPlayer({
        item: concept,
        presented: concept,
        guide: null,
        diagram: null,
        renderMathFn: renderMath,
        autoplay: autoplayVideo,
        onStepChange(activeStepIdx) {
          stepListItems.forEach((li, i) => li.classList.toggle("is-playing-step", i === activeStepIdx));
        }
      });
      vidSec.appendChild(videoPlayer.element);
      body.appendChild(vidSec);
      videoSectionEl = vidSec;
    }

    // 2.5 手を動かして試せるインタラクティブ実験ラボ（Σ・log・単位円・微積・mol・2進数）
    if (globalThis.ConceptLabs && globalThis.ConceptLabs.has(concept.id)) {
      const labEl = globalThis.ConceptLabs.create(concept.id);
      if (labEl) {
        const labSec = document.createElement("section");
        labSec.className = "detail-section clab-section";
        labSec.appendChild(labEl);
        body.appendChild(labSec);
      }
    }

    // 3. 基本の計算手順・考え方
    if (Array.isArray(concept.steps) && concept.steps.length > 0) {
      const stepSec = document.createElement("section");
      stepSec.className = "detail-section";
      const sh = document.createElement("h3");
      sh.className = "detail-section-title";
      sh.innerHTML = `<span>基本の計算手順・考え方</span><span class="group-count-badge">${concept.steps.length}ステップ</span>`;
      stepSec.appendChild(sh);

      const ol = document.createElement("ol");
      ol.className = "step-list";
      concept.steps.forEach((st, idx) => {
        const li = document.createElement("li");
        li.className = "step-item";
        const row = document.createElement("div");
        row.className = "step-item-head";
        const t = document.createElement("div");
        t.textContent = st.text;
        row.appendChild(t);
        if (videoPlayer) {
          const jumpBtn = document.createElement("button");
          jumpBtn.type = "button";
          jumpBtn.className = "step-jump-btn";
          jumpBtn.title = "この手順を動画で再生";
          jumpBtn.innerHTML = `<span aria-hidden="true">▶</span> 動画`;
          jumpBtn.addEventListener("click", () => {
            videoPlayer.jumpToStep(idx, true);
            if (videoSectionEl) videoSectionEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
          });
          row.appendChild(jumpBtn);
        }
        li.appendChild(row);
        if (st.math) {
          const m = document.createElement("div");
          m.className = "step-math formula-scroll";
          m.innerHTML = renderMath(st.math, true);
          li.appendChild(m);
        }
        ol.appendChild(li);
        stepListItems.push(li);
      });
      stepSec.appendChild(ol);
      body.appendChild(stepSec);
    }

    // 4. 手を動かして確認（基本例題）
    if (Array.isArray(concept.examples) && concept.examples.length > 0) {
      const exSec = document.createElement("section");
      exSec.className = "detail-section";
      exSec.innerHTML = `<h3 class="detail-section-title">手を動かして確認（基本例題）</h3>`;
      concept.examples.forEach((ex, idx) => {
        const box = document.createElement("div");
        box.className = "concept-example-block";
        const q = document.createElement("p");
        q.className = "concept-example-q";
        q.innerHTML = `<span class="concept-example-tag">${escapeHtml(ex.label || `例題${idx + 1}`)}</span> ${escapeHtml(ex.question)}`;
        box.appendChild(q);

        const ansDet = document.createElement("details");
        ansDet.className = "sub-details";
        const ansSum = document.createElement("summary");
        ansSum.textContent = "計算過程と答えを見る";
        const ansBody = document.createElement("div");
        ansBody.className = "sub-details-body";
        if (ex.math) {
          const m = document.createElement("div");
          m.className = "step-math formula-scroll";
          m.innerHTML = renderMath(ex.math, true);
          ansBody.appendChild(m);
        }
        if (ex.answer) {
          const a = document.createElement("p");
          a.style.margin = "8px 0 0";
          a.style.fontWeight = "700";
          a.style.color = "var(--accent)";
          a.textContent = `答え：${ex.answer}`;
          ansBody.appendChild(a);
        }
        ansDet.append(ansSum, ansBody);
        box.appendChild(ansDet);
        exSec.appendChild(box);
      });
      body.appendChild(exSec);
    }

    // 5. よくあるつまずき・注意点
    if (Array.isArray(concept.pitfalls) && concept.pitfalls.length > 0) {
      const pitSec = document.createElement("section");
      pitSec.className = "detail-section";
      pitSec.innerHTML = `<h3 class="detail-section-title">よくあるつまずき・注意点</h3>`;
      const list = document.createElement("div");
      list.className = "tip-list";
      for (const pf of concept.pitfalls) {
        const tc = document.createElement("div");
        tc.className = "tip-card tip-card-warn";
        tc.innerHTML = `<h4 class="tip-title">${escapeHtml(pf.title)}</h4><p class="tip-text">${escapeHtml(pf.text)}</p>`;
        list.appendChild(tc);
      }
      pitSec.appendChild(list);
      body.appendChild(pitSec);
    }

    // 6. この概念を使う公式一覧へジャンプ
    const targetUnits = new Set(concept.units || []);
    const relatedFormulas = catalog.formulas.filter((f) => {
      if (!VS.isEntryVisible(f, snapshot)) return false;
      if (f.subject === concept.subject && targetUnits.has(C.resolveUnit(f))) {
        if (concept.level === "middle" && f.level !== "middle") return false;
        return true;
      }
      return false;
    }).slice(0, 12);

    if (relatedFormulas.length > 0) {
      const relSec = document.createElement("section");
      relSec.className = "detail-section detail-section-quiet";
      const h = document.createElement("h3");
      h.className = "detail-section-title";
      h.textContent = "この概念を使う公式へ進む";
      const list = document.createElement("div");
      list.className = "related-list";
      for (const rf of relatedFormulas) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "subunit-item-btn";
        b.innerHTML = `${escapeHtml(rf.title)}<span class="subunit-item-tag">${escapeHtml(C.getCourseLabel(C.resolveCourse(rf)))}</span>`;
        b.addEventListener("click", () => openDetail(rf.id, { replaceHistory: true }));
        list.appendChild(b);
      }
      relSec.append(h, list);
      body.appendChild(relSec);
    }

    const footerNav = document.createElement("nav");
    footerNav.className = "detail-page-footer detail-page-footer-simple";
    footerNav.setAttribute("aria-label", "ページ移動");
    const footBack = document.createElement("button");
    footBack.type = "button";
    footBack.className = "btn btn-ghost detail-foot-back";
    footBack.textContent = "← 一覧へ戻る";
    footBack.addEventListener("click", () => closeDetail(false));
    footerNav.appendChild(footBack);
    body.appendChild(footerNav);

    const kbdHint = document.createElement("p");
    kbdHint.className = "detail-kbd-hint";
    kbdHint.textContent = "ショートカット：Space で動画再生/停止 · Esc で一覧へ戻る";
    body.appendChild(kbdHint);

    return h1;
  }

  // 公式詳細ページの冒頭に出す「前提・記号の読み方」クイックガイド
  function createPrereqConceptSection(concepts) {
    const sec = document.createElement("section");
    sec.className = "detail-section concept-prereq-section";

    const primary = concepts[0];
    const hasLab = globalThis.ConceptLabs && globalThis.ConceptLabs.has(primary.id);
    const head = document.createElement("div");
    head.className = "concept-prereq-head";
    head.innerHTML = `
      <div>
        <span class="concept-banner-badge">最初の概念・記号</span>
        <h3 class="concept-prereq-title">${escapeHtml(primary.title)}</h3>
      </div>
      <div class="concept-prereq-btns"></div>
    `;
    const btns = head.querySelector(".concept-prereq-btns");

    const vidBtn = document.createElement("button");
    vidBtn.type = "button";
    vidBtn.className = "btn btn-sm concept-banner-video-btn";
    vidBtn.innerHTML = `<span aria-hidden="true">▶</span> 概念動画`;
    vidBtn.addEventListener("click", () => openDetail(primary.id, { autoplayVideo: true }));

    const openBtn = document.createElement("button");
    openBtn.type = "button";
    openBtn.className = "btn btn-sm btn-ghost";
    openBtn.textContent = hasLab ? "詳しいガイド・実験ラボ →" : "詳しいガイド →";
    openBtn.addEventListener("click", () => openDetail(primary.id));

    btns.append(vidBtn, openBtn);
    sec.appendChild(head);

    const rule = document.createElement("p");
    rule.className = "concept-prereq-rule";
    rule.textContent = primary.quickRule || primary.summary || "";
    sec.appendChild(rule);

    // 記号パーツの早見チップ（最大4つ）
    if (Array.isArray(primary.anatomy) && primary.anatomy.length > 0) {
      const chips = document.createElement("div");
      chips.className = "concept-prereq-chips";
      for (const a of primary.anatomy.slice(0, 4)) {
        const chip = document.createElement("div");
        chip.className = "concept-prereq-chip";
        chip.innerHTML = `
          <span class="concept-prereq-chip-math">${renderMath(a.part, false)}</span>
          <span class="concept-prereq-chip-text"><strong>${escapeHtml(a.label)}</strong>：${escapeHtml(a.desc)}</span>
        `;
        chips.appendChild(chip);
      }
      sec.appendChild(chips);
    }

    // すぐ確認できる基本の計算例（折り畳み）
    if (Array.isArray(primary.examples) && primary.examples.length > 0) {
      const ex = primary.examples[0];
      const det = document.createElement("details");
      det.className = "sub-details concept-prereq-details";
      const sm = document.createElement("summary");
      sm.textContent = `基本の計算例をここですぐ見る：${ex.question}`;
      const sb = document.createElement("div");
      sb.className = "sub-details-body";
      if (ex.math) {
        const m = document.createElement("div");
        m.className = "step-math formula-scroll";
        m.innerHTML = renderMath(ex.math, true);
        sb.appendChild(m);
      }
      if (ex.answer) {
        const ans = document.createElement("p");
        ans.style.margin = "8px 0 0";
        ans.style.fontWeight = "700";
        ans.style.color = "var(--accent)";
        ans.textContent = `答え：${ex.answer}`;
        sb.appendChild(ans);
      }
      det.append(sm, sb);
      sec.appendChild(det);
    }

    // 2件目の関連概念があればコンパクトリンクを追加
    if (concepts.length > 1) {
      const extraRow = document.createElement("div");
      extraRow.className = "concept-prereq-extra";
      const label = document.createElement("span");
      label.textContent = "関連する基礎ガイド：";
      extraRow.appendChild(label);
      for (const extra of concepts.slice(1)) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "subunit-item-btn";
        b.textContent = `${extra.shortTitle || extra.title} →`;
        b.addEventListener("click", () => openDetail(extra.id));
        extraRow.appendChild(b);
      }
      sec.appendChild(extraRow);
    }

    return sec;
  }

  // ==================== 教材詳細ページ ====================
  function renderDetailPage() {
    if (globalThis.DerivationVideoPlayer) {
      globalThis.DerivationVideoPlayer.stopAll();
    }

    const page = document.getElementById("detail-page");
    const body = document.getElementById("detail-body");
    const plainBtn = document.getElementById("detail-plain-toggle");

    if (!state.detailId || !catalog.byId.has(state.detailId)) {
      if (page) page.hidden = true;
      document.body.classList.remove("is-detail-page");
      state.renderedDetailId = null;
      return;
    }

    const item = catalog.byId.get(state.detailId);
    const isItemSwitch = state.renderedDetailId !== item.id;
    const shouldAutoplayVideo = Boolean(state.pendingAutoplayVideo && isItemSwitch);
    state.pendingAutoplayVideo = false;

    const snapshot = VS.getSnapshot();

    // 概念・記号ガイド専用の詳細ページ描画
    if (item.kind === "concept") {
      const courseId = C.resolveCourse(item);
      const courseLabel = C.getCourseLabel(courseId);
      const metaEl = document.createElement("div");
      metaEl.className = "detail-meta-path";
      metaEl.innerHTML = `
        <span class="detail-meta-subj badge-${item.subject}">${escapeHtml(C.subjects[item.subject].label)}</span>
        <span class="detail-meta-trail">${escapeHtml(courseLabel)} / ${escapeHtml((item.units || []).join("・"))}</span>
        <span class="badge badge-concept">概念・記号ガイド</span>
      `;
      if (plainBtn) plainBtn.hidden = true;
      body.innerHTML = "";
      body.appendChild(metaEl);
      const h1 = renderConceptDetailBody(item, body, snapshot, shouldAutoplayVideo);

      if (page) {
        page.dataset.subject = item.subject;
        page.hidden = false;
      }
      document.body.classList.add("is-detail-page");
      document.documentElement.classList.remove("is-vocab-focus");

      if (isItemSwitch) {
        state.renderedDetailId = item.id;
        body.classList.remove("is-entering");
        void body.offsetWidth;
        body.classList.add("is-entering");
        body.addEventListener("animationend", () => body.classList.remove("is-entering"), { once: true });
        window.scrollTo(0, 0);
        h1.focus({ preventScroll: true });
      }
      scheduleFitFormulas(page || body);
      return;
    }

    // 一覧の並び順で前後の項目へ移動（ページ下部ナビゲーションと ←/→ キーで使用）
    const navIdx = state.lastRenderedIds.indexOf(item.id);
    const hasPrev = navIdx > 0;
    const hasNext = navIdx >= 0 && navIdx < state.lastRenderedIds.length - 1;
    const prevItemId = hasPrev ? state.lastRenderedIds[navIdx - 1] : null;
    const nextItemId = hasNext ? state.lastRenderedIds[navIdx + 1] : null;

    const presented = globalThis.PlainMath
      ? globalThis.PlainMath.present(item, snapshot.plainMath)
      : { isPlain: false, title: item.title, formula: item.formula, plainFormula: null, summary: item.summary, conditions: item.conditions, steps: item.steps, example: item.example, diagramLabels: null };

    const courseId = C.resolveCourse(item);
    const courseLabel = C.getCourseLabel(courseId);
    const yearNote = C.getDisplayGradeNote(item);
    const field = C.resolveField(item);
    const unitName = C.resolveUnit(item);

    // 教科・科目・単元の控えめな位置表示（学習の邪魔にならない最小限のパンくず）
    const metaParts = [courseLabel];
    if (yearNote) metaParts.push(yearNote);
    if (field) metaParts.push(field.name);
    if (unitName) metaParts.push(unitName);
    const metaEl = document.createElement("div");
    metaEl.className = "detail-meta-path";
    metaEl.innerHTML = `
      <span class="detail-meta-subj badge-${item.subject}">${escapeHtml(C.subjects[item.subject].label)}</span>
      <span class="detail-meta-trail">${metaParts.map(escapeHtml).join(" / ")}</span>
      ${item.kind === "term" ? `<span class="badge badge-term">用語</span>` : ""}
      ${item.advanced ? `<span class="badge badge-advanced">発展</span>` : ""}
    `;

    // 中学数学の「やさしい表記」切替だけ上部に控えめに配置
    if (plainBtn) {
      const isMidMath = globalThis.PlainMath && globalThis.PlainMath.isMiddleMath(item);
      plainBtn.hidden = !isMidMath;
      plainBtn.setAttribute("aria-pressed", String(snapshot.plainMath));
      plainBtn.onclick = () => {
        VS.writePlainMath(!VS.readPlainMath());
        renderAll();
      };
    }

    // 本文構築
    body.innerHTML = "";
    body.appendChild(metaEl);

    const h1 = document.createElement("h1");
    h1.id = "detail-title";
    h1.className = "detail-heading";
    h1.tabIndex = -1;
    h1.textContent = presented.title;
    body.appendChild(h1);

    if (presented.summary) {
      const sum = document.createElement("p");
      sum.className = "detail-summary";
      sum.textContent = presented.summary;
      body.appendChild(sum);
    }

    // 公式または定義
    if (item.kind === "formula") {
      const hero = document.createElement("div");
      hero.className = "detail-formula-hero formula-scroll" + (item.formulaMode === "text" ? " is-text-mode" : "");
      if (item.formulaMode === "text") {
        hero.innerHTML = renderTextFormulaHtml(item.formula, true);
      } else if (presented.plainFormula) {
        hero.innerHTML = renderPlainFormulaHtml(presented.plainFormula, true);
        if (item.formula) {
          const stdNote = document.createElement("div");
          stdNote.className = "detail-std-formula-note";
          stdNote.innerHTML = `<span class="std-formula-label">標準式</span>${renderFormulaBlock(item.formula)}`;
          hero.appendChild(stdNote);
        }
      } else {
        hero.innerHTML = renderFormulaBlock(item.formula);
      }
      body.appendChild(hero);
    } else if (item.definition) {
      const defSec = document.createElement("section");
      defSec.className = "detail-section";
      defSec.innerHTML = `<h3 class="detail-section-title">定義</h3><p style="margin:0;line-height:1.7">${escapeHtml(item.definition)}</p>`;
      body.appendChild(defSec);
    }

    // 前提となる最初の概念・記号の読み方ガイド（Σ, log, sin/cos, 微積, mol 等）
    const prereqConcepts = (globalThis.ConceptGuides && typeof globalThis.ConceptGuides.findForEntry === "function")
      ? globalThis.ConceptGuides.findForEntry(item, unitName)
      : [];
    if (prereqConcepts.length > 0) {
      body.appendChild(createPrereqConceptSection(prereqConcepts));
    }

    // 図解データ（動画プレイヤーと静止図解の両方で使用）
    const rawDiagram = item.kind === "term"
      ? (item.diagram || catalog.diagrams[item.id])
      : catalog.diagrams[item.id];
    const diagToDraw = rawDiagram
      ? (presented.diagramLabels && globalThis.PlainMath
          ? globalThis.PlainMath.applyLabelsToDiagram(rawDiagram, presented.diagramLabels)
          : rawDiagram)
      : null;

    // 導出・解説動画プレイヤー（全1,005項目＋全用語に対応）
    const guide = catalog.guides[item.id];
    let videoPlayer = null;
    let videoSectionEl = null;
    const primaryStepEls = [];
    const altStepElsByTrack = new Map();

    if (globalThis.DerivationVideoPlayer) {
      const vidSec = document.createElement("section");
      vidSec.className = "detail-section dvp-section";
      const vh = document.createElement("h3");
      vh.className = "detail-section-title";
      const isCustomAnim = globalThis.DerivationAnimations && globalThis.DerivationAnimations.has(item.id);
      const vidTitle = item.kind === "term"
        ? "解説動画"
        : (item.formulaMode === "text" ? "要点解説動画" : "導出動画");
      vh.innerHTML = `<span>${vidTitle}</span><span class="group-count-badge${isCustomAnim ? " is-custom-anim-badge" : ""}">${isCustomAnim ? "✦ 専用アニメ" : "ステップ動画"}</span>`;
      vidSec.appendChild(vh);

      videoPlayer = globalThis.DerivationVideoPlayer.createPlayer({
        item,
        presented,
        guide,
        diagram: diagToDraw,
        renderMathFn: renderMath,
        autoplay: shouldAutoplayVideo,
        onStepChange(activeStepIdx, activeTrackIdx) {
          primaryStepEls.forEach((li, i) => li.classList.toggle("is-playing-step", activeTrackIdx === 0 && i === activeStepIdx));
          for (const [tIdx, els] of altStepElsByTrack.entries()) {
            els.forEach((li, i) => li.classList.toggle("is-playing-step", activeTrackIdx === tIdx && i === activeStepIdx));
          }
        }
      });
      vidSec.appendChild(videoPlayer.element);
      body.appendChild(vidSec);
      videoSectionEl = vidSec;
    }

    // 成立条件と記号
    if (presented.conditions) {
      const condSec = document.createElement("section");
      condSec.className = "detail-section";
      condSec.innerHTML = `<h3 class="detail-section-title">成立条件と記号</h3><p style="margin:0;line-height:1.65">${escapeHtml(presented.conditions)}</p>`;
      body.appendChild(condSec);
    }

    // 用語のポイント
    if (item.kind === "term" && Array.isArray(item.points) && item.points.length > 0) {
      const ptSec = document.createElement("section");
      ptSec.className = "detail-section";
      const h = document.createElement("h3");
      h.className = "detail-section-title";
      h.textContent = "要点・性質";
      ptSec.appendChild(h);
      const ul = document.createElement("ul");
      ul.className = "step-list";
      item.points.forEach((pt, idx) => {
        const li = document.createElement("li");
        li.className = "step-item";
        const row = document.createElement("div");
        row.className = "step-item-head";
        const t = document.createElement("div");
        t.textContent = pt.text;
        row.appendChild(t);
        if (videoPlayer) {
          const jb = document.createElement("button");
          jb.type = "button";
          jb.className = "step-jump-btn";
          jb.title = "この要点を動画で再生";
          jb.innerHTML = `<span aria-hidden="true">▶</span> 動画`;
          jb.addEventListener("click", () => {
            videoPlayer.selectTrack(0, false);
            videoPlayer.jumpToStep(idx, true);
            if (videoSectionEl) videoSectionEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
          });
          row.appendChild(jb);
        }
        li.appendChild(row);
        if (pt.math) {
          const m = document.createElement("div");
          m.className = "step-math formula-scroll";
          m.innerHTML = renderMath(pt.math, true);
          li.appendChild(m);
        }
        ul.appendChild(li);
        primaryStepEls.push(li);
      });
      ptSec.appendChild(ul);
      body.appendChild(ptSec);
    }

    // 図解
    if (diagToDraw && globalThis.FormulaDiagramRenderer) {
      const diagSec = document.createElement("section");
      diagSec.className = "detail-section";
      const h = document.createElement("h3");
      h.className = "detail-section-title";
      h.textContent = "図解";
      diagSec.appendChild(h);
      diagSec.appendChild(globalThis.FormulaDiagramRenderer.createFigure(diagToDraw, "detail-figure"));
      body.appendChild(diagSec);
    }

    // 証明・導出（基本を開き、別証は方法名ごとの折り畳みで全件表示）
    const primarySteps = presented.steps || [];
    const altMethods = (guide && Array.isArray(guide.methods)) ? guide.methods : [];
    if (primarySteps.length > 0 || altMethods.length > 0) {
      const proofSec = document.createElement("section");
      proofSec.className = "detail-section";
      const totalWays = (primarySteps.length > 0 ? 1 : 0) + altMethods.length;
      const h = document.createElement("h3");
      h.className = "detail-section-title";
      h.innerHTML = `<span>証明・導出</span><span class="group-count-badge">${totalWays}通り</span>`;
      proofSec.appendChild(h);

      if (primarySteps.length > 0) {
        const subTitle = document.createElement("h4");
        subTitle.style.margin = "0 0 8px";
        subTitle.style.fontSize = "14px";
        subTitle.textContent = (guide && guide.primaryTitle) || "基本的な導出・証明";
        proofSec.appendChild(subTitle);

        const ol = document.createElement("ol");
        ol.className = "step-list";
        primarySteps.forEach((st, idx) => {
          const li = document.createElement("li");
          li.className = "step-item";
          const row = document.createElement("div");
          row.className = "step-item-head";
          const t = document.createElement("div");
          t.textContent = st.text;
          row.appendChild(t);
          if (videoPlayer) {
            const jb = document.createElement("button");
            jb.type = "button";
            jb.className = "step-jump-btn";
            jb.title = "このステップから動画を再生";
            jb.innerHTML = `<span aria-hidden="true">▶</span> 動画`;
            jb.addEventListener("click", () => {
              videoPlayer.selectTrack(0, false);
              videoPlayer.jumpToStep(idx, true);
              if (videoSectionEl) videoSectionEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
            });
            row.appendChild(jb);
          }
          li.appendChild(row);
          if (st.plainMath) {
            const m = document.createElement("div");
            m.className = "step-math formula-plain-text";
            m.textContent = st.plainMath;
            li.appendChild(m);
          } else if (st.math) {
            const m = document.createElement("div");
            m.className = "step-math formula-scroll";
            m.innerHTML = renderMath(st.math, true);
            li.appendChild(m);
          }
          ol.appendChild(li);
          primaryStepEls.push(li);
        });
        proofSec.appendChild(ol);
      }

      let validMethodTrackIdx = 0;
      for (const method of altMethods) {
        const hasSteps = Array.isArray(method.steps) && method.steps.length > 0;
        const thisTrackIdx = hasSteps ? ++validMethodTrackIdx : -1;
        const det = document.createElement("details");
        det.className = "sub-details";
        const sm = document.createElement("summary");
        sm.textContent = `別解・別証：${method.title}`;
        const sb = document.createElement("div");
        sb.className = "sub-details-body";
        const ol = document.createElement("ol");
        ol.className = "step-list";
        const mEls = [];
        (method.steps || []).forEach((st, sIdx) => {
          const li = document.createElement("li");
          li.className = "step-item";
          const row = document.createElement("div");
          row.className = "step-item-head";
          const t = document.createElement("div");
          t.textContent = st.text;
          row.appendChild(t);
          if (videoPlayer && thisTrackIdx > 0) {
            const jb = document.createElement("button");
            jb.type = "button";
            jb.className = "step-jump-btn";
            jb.title = "この別証のステップを動画で再生";
            jb.innerHTML = `<span aria-hidden="true">▶</span> 動画`;
            jb.addEventListener("click", () => {
              videoPlayer.selectTrack(thisTrackIdx, false);
              videoPlayer.jumpToStep(sIdx, true);
              if (videoSectionEl) videoSectionEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
            });
            row.appendChild(jb);
          }
          li.appendChild(row);
          if (st.math) {
            const m = document.createElement("div");
            m.className = "step-math formula-scroll";
            m.innerHTML = renderMath(st.math, true);
            li.appendChild(m);
          }
          ol.appendChild(li);
          mEls.push(li);
        });
        if (thisTrackIdx > 0) altStepElsByTrack.set(thisTrackIdx, mEls);
        sb.appendChild(ol);
        det.append(sm, sb);
        proofSec.appendChild(det);
      }

      body.appendChild(proofSec);
    }

    // 解くコツ
    if (guide && Array.isArray(guide.tips) && guide.tips.length > 0) {
      const tipSec = document.createElement("section");
      tipSec.className = "detail-section";
      const h = document.createElement("h3");
      h.className = "detail-section-title";
      h.textContent = "解くコツ・着眼点";
      tipSec.appendChild(h);
      const list = document.createElement("div");
      list.className = "tip-list";
      for (const tp of guide.tips) {
        const tc = document.createElement("div");
        tc.className = "tip-card";
        const tt = document.createElement("h4");
        tt.className = "tip-title";
        tt.textContent = tp.title;
        const tx = document.createElement("p");
        tx.className = "tip-text";
        tx.textContent = tp.text;
        tc.append(tt, tx);
        if (tp.math) {
          const m = document.createElement("div");
          m.className = "step-math formula-scroll";
          m.innerHTML = renderMath(tp.math, true);
          tc.appendChild(m);
        }
        list.appendChild(tc);
      }
      tipSec.appendChild(list);
      body.appendChild(tipSec);
    }

    // 例題と解答（解答は押すまで閉じる）
    const ex = presented.example;
    if (ex && ex.question) {
      const exSec = document.createElement("section");
      exSec.className = "detail-section";
      const h = document.createElement("h3");
      h.className = "detail-section-title";
      h.textContent = item.kind === "term" ? "具体例" : "例題と解答";
      exSec.appendChild(h);

      const q = document.createElement("p");
      q.style.margin = "0";
      q.textContent = ex.question;
      exSec.appendChild(q);

      const ansDet = document.createElement("details");
      ansDet.className = "sub-details";
      const ansSum = document.createElement("summary");
      ansSum.textContent = "解答を見る";
      const ansBody = document.createElement("div");
      ansBody.className = "sub-details-body";
      if (ex.plainMath) {
        const m = document.createElement("div");
        m.className = "step-math formula-plain-text";
        m.textContent = ex.plainMath;
        ansBody.appendChild(m);
      } else if (ex.math) {
        const m = document.createElement("div");
        m.className = "step-math formula-scroll";
        m.innerHTML = renderMath(ex.math, true);
        ansBody.appendChild(m);
      }
      if (ex.answer) {
        const a = document.createElement("p");
        a.style.margin = "8px 0 0";
        a.style.fontWeight = "700";
        a.style.color = "var(--accent)";
        a.textContent = `答え：${ex.answer}`;
        ansBody.appendChild(a);
      }
      ansDet.append(ansSum, ansBody);
      exSec.appendChild(ansDet);
      body.appendChild(exSec);
    }

    // 学習上の位置づけ
    if (item.curriculumNote) {
      const noteSec = document.createElement("section");
      noteSec.className = "detail-section";
      noteSec.innerHTML = `<h3 class="detail-section-title">学習上の位置づけ</h3><p style="margin:0;color:var(--muted)">${escapeHtml(item.curriculumNote)}</p>`;
      body.appendChild(noteSec);
    }

    // 学習後の記録・整理アクション（上部固定バーではなく本文を読み終えた位置に配置）
    const actionBar = document.createElement("div");
    actionBar.className = "detail-study-actions";
    actionBar.setAttribute("role", "group");
    actionBar.setAttribute("aria-label", "学習状況の記録");

    if (item.kind === "formula") {
      const isMastered = Boolean(snapshot.mastered && snapshot.mastered.has(item.id));
      const masterBtn = document.createElement("button");
      masterBtn.type = "button";
      masterBtn.id = "detail-master-btn";
      masterBtn.className = "btn detail-action-btn detail-master-btn";
      masterBtn.title = "覚えた印を切り替え (Mキー)";
      masterBtn.setAttribute("aria-pressed", String(isMastered));
      masterBtn.textContent = isMastered ? "✓ 習得済み" : "✓ 覚えた";
      masterBtn.addEventListener("click", () => {
        VS.toggleMasteredId(item.id);
        renderAll();
      });
      actionBar.appendChild(masterBtn);

      const isSaved = snapshot.saved.has(item.id);
      const saveBtn = document.createElement("button");
      saveBtn.type = "button";
      saveBtn.id = "detail-save-btn";
      saveBtn.className = "btn detail-action-btn detail-save-btn";
      saveBtn.title = "保存を切り替え (Sキー)";
      saveBtn.setAttribute("aria-pressed", String(isSaved));
      saveBtn.textContent = isSaved ? "★ 保存済み" : "☆ 保存";
      saveBtn.addEventListener("click", () => {
        VS.toggleSavedId(item.id);
        renderAll();
      });
      actionBar.appendChild(saveBtn);
    }

    const hideBtn = document.createElement("button");
    hideBtn.type = "button";
    hideBtn.id = "detail-hide-btn";
    hideBtn.className = "detail-hide-link";
    hideBtn.textContent = "この項目を非表示";
    hideBtn.addEventListener("click", () => {
      VS.updateHidden((h) => h.items.add(item.id));
      const usedHistoryBack = closeDetail(false);
      showUndoToast(`「${item.title}」を非表示にしました。`, () => {
        VS.updateHidden((h) => h.items.delete(item.id));
        renderAll({ preserveScroll: true });
      });
      if (!usedHistoryBack) {
        renderAll({ preserveScroll: true });
      }
    });
    actionBar.appendChild(hideBtn);
    body.appendChild(actionBar);

    // 関連教材（非表示の学年・項目は除外、移動時は履歴置換）
    const relatedEntries = [];
    const seenRel = new Set([item.id]);
    if (item.kind === "term") {
      for (const rid of item.related || []) {
        const target = catalog.byId.get(rid);
        if (target && !seenRel.has(rid) && VS.isEntryVisible(target, snapshot)) {
          seenRel.add(rid);
          relatedEntries.push(target);
        }
      }
    } else {
      for (const rt of catalog.relatedTermsByFormula.get(item.id) || []) {
        if (!seenRel.has(rt.id) && VS.isEntryVisible(rt, snapshot)) {
          seenRel.add(rt.id);
          relatedEntries.push(rt);
        }
      }
      // 同じ単元の他公式（最大4件）
      for (const other of catalog.formulas) {
        if (relatedEntries.length >= 6) break;
        if (!seenRel.has(other.id) && other.subject === item.subject && C.resolveUnit(other) === unitName && VS.isEntryVisible(other, snapshot)) {
          seenRel.add(other.id);
          relatedEntries.push(other);
        }
      }
    }

    if (relatedEntries.length > 0) {
      const relSec = document.createElement("section");
      relSec.className = "detail-section detail-section-quiet";
      const h = document.createElement("h3");
      h.className = "detail-section-title";
      h.textContent = item.kind === "term" ? "関連する公式" : "関連する用語・教材";
      const list = document.createElement("div");
      list.className = "related-list";
      for (const re of relatedEntries) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "subunit-item-btn";
        b.innerHTML = `${escapeHtml(re.title)}<span class="subunit-item-tag">${re.kind === "term" ? "用語" : C.getCourseLabel(C.resolveCourse(re))}</span>`;
        b.addEventListener("click", () => openDetail(re.id, { replaceHistory: true }));
        list.appendChild(b);
      }
      relSec.append(h, list);
      body.appendChild(relSec);
    }

    // 出典
    const mext = C.mextSources[item.subject] && C.mextSources[item.subject][item.level];
    if (item.source || mext) {
      const srcSec = document.createElement("section");
      srcSec.className = "detail-section detail-section-quiet";
      const h = document.createElement("h3");
      h.className = "detail-section-title";
      h.textContent = "出典・参照資料";
      const ul = document.createElement("ul");
      ul.className = "step-list";
      if (item.source) {
        const li = document.createElement("li");
        li.innerHTML = `<a href="${escapeHtml(item.source.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.source.title)} ↗</a>`;
        ul.appendChild(li);
      }
      if (mext) {
        const li = document.createElement("li");
        li.innerHTML = `<a href="${escapeHtml(mext.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(mext.title)} ↗</a>`;
        ul.appendChild(li);
      }
      srcSec.append(h, ul);
      body.appendChild(srcSec);
    }

    // ページ下部の前後移動・一覧へ戻るナビゲーション
    const footerNav = document.createElement("nav");
    footerNav.className = "detail-page-footer";
    footerNav.setAttribute("aria-label", "ページ移動");

    const footPrev = document.createElement("button");
    footPrev.type = "button";
    footPrev.id = "detail-prev-btn";
    footPrev.className = "detail-foot-btn detail-foot-prev";
    if (prevItemId && catalog.byId.has(prevItemId)) {
      const prevEntry = catalog.byId.get(prevItemId);
      const prevTitle = globalThis.PlainMath ? globalThis.PlainMath.present(prevEntry, snapshot.plainMath).title : prevEntry.title;
      footPrev.innerHTML = `<span class="detail-foot-dir">← 前の項目</span><span class="detail-foot-name">${escapeHtml(prevTitle)}</span>`;
      footPrev.addEventListener("click", () => openDetail(prevItemId, { replaceHistory: true }));
    } else {
      footPrev.disabled = true;
      footPrev.innerHTML = `<span class="detail-foot-dir">← 前の項目</span><span class="detail-foot-name">先頭の項目です</span>`;
    }

    const footBack = document.createElement("button");
    footBack.type = "button";
    footBack.className = "btn btn-ghost detail-foot-back";
    footBack.textContent = "一覧へ戻る";
    footBack.addEventListener("click", () => closeDetail(false));

    const footNext = document.createElement("button");
    footNext.type = "button";
    footNext.id = "detail-next-btn";
    footNext.className = "detail-foot-btn detail-foot-next";
    if (nextItemId && catalog.byId.has(nextItemId)) {
      const nextEntry = catalog.byId.get(nextItemId);
      const nextTitle = globalThis.PlainMath ? globalThis.PlainMath.present(nextEntry, snapshot.plainMath).title : nextEntry.title;
      footNext.innerHTML = `<span class="detail-foot-dir">次の項目 →</span><span class="detail-foot-name">${escapeHtml(nextTitle)}</span>`;
      footNext.addEventListener("click", () => openDetail(nextItemId, { replaceHistory: true }));
    } else {
      footNext.disabled = true;
      footNext.innerHTML = `<span class="detail-foot-dir">次の項目 →</span><span class="detail-foot-name">最後の項目です</span>`;
    }

    footerNav.append(footPrev, footBack, footNext);
    body.appendChild(footerNav);

    const kbdHint = document.createElement("p");
    kbdHint.className = "detail-kbd-hint";
    kbdHint.textContent = "ショートカット：Space で動画再生/停止 · ← / → で前後移動 · M で覚えた · S で保存 · Esc で一覧へ戻る";
    body.appendChild(kbdHint);

    if (page) {
      page.dataset.subject = item.subject;
      page.hidden = false;
    }
    document.body.classList.add("is-detail-page");
    document.documentElement.classList.remove("is-vocab-focus");

    if (isItemSwitch) {
      state.renderedDetailId = item.id;
      body.classList.remove("is-entering");
      void body.offsetWidth;
      body.classList.add("is-entering");
      body.addEventListener("animationend", () => body.classList.remove("is-entering"), { once: true });
      window.scrollTo(0, 0);
      h1.focus({ preventScroll: true });
    }
    scheduleFitFormulas(page || body);
  }

  // ==================== 学習モード（集中表示） ====================
  // 暗記・演習をしている間はメニュー・教科ボタン・広告などを隠し、学習内容と「学習を終える」だけを表示する
  function syncMaskRevealButton() {
    const btn = document.getElementById("focus-mask-reveal-btn");
    if (!btn) return;
    const boxes = [...document.querySelectorAll("#main-content .card-formula-box")];
    if (boxes.length === 0) {
      btn.hidden = true;
      return;
    }
    btn.hidden = false;
    const allRevealed = boxes.every((b) => b.classList.contains("is-revealed"));
    btn.textContent = allRevealed ? "すべて隠す" : "すべて表示";
    btn.setAttribute("aria-pressed", String(allRevealed));
  }

  function getStudyActivity() {
    const subjLabel = state.subject !== "all" && C.subjects[state.subject] ? C.subjects[state.subject].label : "全教科";
    if (state.view === "vocab") {
      return { id: "vocab", title: "英単語アプリ" };
    }
    if (state.view === "formulas" && state.studyMask && !state.savedOnly) {
      return { id: "mask", title: `${subjLabel}の暗記シート` };
    }
    if (state.view === "kobun-vocab" && globalThis.KobunVocabView && typeof globalThis.KobunVocabView.getMode === "function"
      && globalThis.KobunVocabView.getMode() === "quiz") {
      return { id: "kobun-quiz", title: "古文単語 4択問題集" };
    }
    if (state.view === "colors" && globalThis.ColorStudy && typeof globalThis.ColorStudy.getMode === "function"
      && globalThis.ColorStudy.getMode() === "card") {
      return { id: "color-card", title: "無機化合物の色 暗記カード" };
    }
    if (state.view === "exam" && globalThis.StudyPlan && typeof globalThis.StudyPlan.getState === "function"
      && globalThis.StudyPlan.getState().tab === "practice") {
      return { id: "exam-practice", title: `${subjLabel}の問題演習` };
    }
    return null;
  }

  function syncFocusMode() {
    const activity = getStudyActivity();
    const isFocus = Boolean(activity);
    const wasFocus = document.body.classList.contains("is-focus-mode");
    document.body.classList.toggle("is-focus-mode", isFocus);
    // 英単語アプリは枠内でスクロールするため、親ページ自体はスクロールさせない（詳細ページ表示中を除く）
    document.documentElement.classList.toggle("is-vocab-focus", isFocus && activity.id === "vocab" && !state.detailId);
    const bar = document.getElementById("focus-bar");
    if (bar) {
      bar.hidden = !isFocus;
      if (isFocus) document.documentElement.style.setProperty("--focus-bar-h", `${bar.offsetHeight}px`);
    }
    const titleEl = document.getElementById("focus-title");
    if (titleEl) titleEl.textContent = isFocus ? activity.title : "";

    const actionsEl = document.getElementById("focus-bar-actions");
    if (actionsEl) {
      if (isFocus && activity.id === "mask") {
        if (!document.getElementById("focus-mask-reveal-btn")) {
          actionsEl.innerHTML = "";
          const revealAllBtn = document.createElement("button");
          revealAllBtn.type = "button";
          revealAllBtn.id = "focus-mask-reveal-btn";
          revealAllBtn.className = "btn btn-sm btn-ghost";
          revealAllBtn.addEventListener("click", () => {
            const boxes = [...document.querySelectorAll("#main-content .card-formula-box")];
            const allRevealed = boxes.length > 0 && boxes.every((b) => b.classList.contains("is-revealed"));
            boxes.forEach((b) => b.classList.toggle("is-revealed", !allRevealed));
            syncMaskRevealButton();
          });
          actionsEl.appendChild(revealAllBtn);
        }
        syncMaskRevealButton();
      } else {
        actionsEl.innerHTML = "";
      }
    }

    state.focusActivity = isFocus ? activity.id : null;
    if (!isFocus) {
      state.lastNonFocus = { view: state.view, subject: state.subject, course: state.course };
    }
    if (isFocus !== wasFocus) {
      window.scrollTo(0, 0);
    }
  }

  function exitFocusMode() {
    const id = state.focusActivity;
    if (!id) return;
    if (id === "vocab") {
      const back = state.lastNonFocus && state.lastNonFocus.view !== "vocab"
        ? state.lastNonFocus
        : { view: "formulas", subject: "english", course: "all" };
      state.view = back.view;
      state.subject = back.subject;
      state.course = back.course;
      state.field = "all";
      state.unit = "all";
      state.savedOnly = false;
      syncUrlToView(false);
    } else if (id === "mask") {
      state.studyMask = false;
    } else if (id === "kobun-quiz") {
      globalThis.KobunVocabView.setMode("list");
    } else if (id === "color-card") {
      globalThis.ColorStudy.setMode("list");
    } else if (id === "exam-practice") {
      globalThis.StudyPlan.setTab("syllabus");
    }
    renderAll();
  }

  // ==================== 全体再描画 ====================
  function renderAll(options) {
    const preserveScroll = Boolean(options && options.preserveScroll);
    const main = document.getElementById("main-content");
    const prevScrollY = preserveScroll && !state.detailId ? window.scrollY : null;
    const mainTopBefore = prevScrollY !== null && main ? main.getBoundingClientRect().top + prevScrollY : null;
    if (main && (preserveScroll || typeof state.pendingRestoreScrollY === "number")) {
      captureRowScrollPositions(main);
    }

    const snapshot = VS.getSnapshot();
    const banner = document.getElementById("storage-banner");
    if (banner) {
      if (VS.isStorageRestricted()) {
        banner.textContent = "ローカル保存が制限されている。このタブを開いている間だけ学習状態を保持";
        banner.hidden = false;
      } else {
        banner.hidden = true;
      }
    }

    const allowedCounts = computeAllowedCounts(snapshot);
    applyStageVisibility(snapshot, allowedCounts);
    updateSidebarCounts(snapshot);
    renderTopBars(snapshot, allowedCounts);
    renderFilterBar(snapshot, allowedCounts);
    syncFocusMode();

    const statusEl = document.getElementById("result-status");
    const statusProgress = document.getElementById("status-progress");
    const statusRight = document.getElementById("status-right");
    const statusStrip = document.getElementById("status-strip");
    const englishHost = document.getElementById("english-host");
    const isVocab = state.view === "vocab";
    const isOtherApps = state.view === "other-apps";

    if (statusStrip) statusStrip.hidden = isVocab || isOtherApps;
    if (statusProgress && state.view !== "formulas") {
      statusProgress.hidden = true;
      statusProgress.innerHTML = "";
    }
    if (main) main.hidden = isVocab;
    if (englishHost) englishHost.hidden = !isVocab;

    if (isVocab) {
      ensureEnglishFrameLoaded();
      if (state.detailId) {
        renderDetailPage();
      }
      return;
    }

    pauseEnglishAudio();

    if (isOtherApps) {
      if (globalThis.OtherAppsView) {
        globalThis.OtherAppsView.render(main, {
          onBack() {
            const prev = state.prevStudyState || { view: "formulas", subject: "math", course: "all" };
            state.view = prev.view === "other-apps" ? "formulas" : prev.view;
            state.subject = prev.subject || "math";
            state.course = prev.course || "all";
            state.field = "all";
            state.unit = "all";
            state.savedOnly = false;
            syncUrlToView(false);
            renderAll();
            window.scrollTo(0, 0);
          }
        });
      }
      if (state.detailId) {
        renderDetailPage();
      }
      return;
    }

    if (state.view === "formulas" || state.view === "terms") {
      renderCatalogView(main, snapshot);
    } else if (state.view === "textbook") {
      renderTextbookView(main, snapshot);
    } else if (state.view === "classics-timeline") {
      const classicCount = catalog.formulas.filter((f) => f.subject === "japanese" && f.classicMeta).length;
      statusEl.innerHTML = `国語｜<strong>古典文学史年表（上代〜近世・時系列）</strong>（全 ${classicCount} 区分）`;
      statusRight.innerHTML = "";
      if (globalThis.ClassicsTimeline) {
        globalThis.ClassicsTimeline.render(main, {
          catalog,
          appState: state,
          normalizeSearch,
          openDetail
        });
      }
    } else if (state.view === "kobun-vocab") {
      const kvTotal = (globalThis.KobunVocabData || []).length;
      statusEl.innerHTML = `国語｜<strong>古文単語 完全網羅一覧＆4択問題集</strong>（全 ${kvTotal} 語）`;
      statusRight.innerHTML = "";
      if (globalThis.KobunVocabView) {
        globalThis.KobunVocabView.render(main);
      }
    } else if (state.view === "colors") {
      statusEl.innerHTML = `化学｜<strong>無機化合物の色</strong>（全 ${globalThis.ColorStudy.allCards.length} 枚）`;
      statusRight.innerHTML = "";
      globalThis.ColorStudy.render(main, {});
    } else if (state.view === "half-reactions") {
      statusEl.innerHTML = `化学｜<strong>覚えるべき半反応式一覧</strong>（全 ${globalThis.HalfReactions.allRows.length} 式）`;
      statusRight.innerHTML = "";
      globalThis.HalfReactions.render(main);
    } else if (state.view === "exam") {
      const subjLabel = state.subject === "all" ? "全教科" : C.subjects[state.subject].label;
      statusEl.innerHTML = `${escapeHtml(subjLabel)}｜<strong>入試対策</strong>`;
      statusRight.innerHTML = "";
      appendDesktopAllToggle(statusRight);
      globalThis.StudyPlan.render(main, {
        catalog,
        appState: state,
        snapshot,
        normalizeSearch,
        renderMath,
        openDetail,
        jumpToUnit(targetView, subject, course, unitName) {
          state.view = targetView;
          state.subject = subject;
          state.course = course;
          state.field = "all";
          state.unit = unitName;
          state.savedOnly = false;
          // 入試単元表から特定単元へ移った場合は、絞り込み結果の科目・単元が自動で開く
          resetOpenGroups();
          syncUrlToView(false);
          renderAll();
        }
      });
    }

    syncMaskRevealButton();
    if (state.detailId) {
      renderDetailPage();
      scheduleFitFormulas(main);
    } else if (typeof state.pendingRestoreScrollY === "number") {
      const restoreY = state.pendingRestoreScrollY;
      state.pendingRestoreScrollY = null;
      restoreRowScrollPositions(main);
      fitFormulaBoxes(main);
      window.scrollTo(0, restoreY);
      requestAnimationFrame(() => {
        if (!state.detailId) window.scrollTo(0, restoreY);
      });
    } else if (prevScrollY !== null) {
      restoreRowScrollPositions(main);
      fitFormulaBoxes(main);
      const mainTopAfter = main ? main.getBoundingClientRect().top + window.scrollY : mainTopBefore;
      const delta = mainTopBefore !== null && mainTopAfter !== null ? mainTopAfter - mainTopBefore : 0;
      const targetY = Math.max(0, Math.round(prevScrollY + delta));
      window.scrollTo(0, targetY);
    } else {
      scheduleFitFormulas(main);
    }
  }

  function openOtherAppsView() {
    if (state.view !== "other-apps") {
      state.prevStudyState = {
        view: state.view,
        subject: state.subject,
        course: state.course
      };
    }
    state.savedOnly = false;
    state.view = "other-apps";
    syncUrlToView(false);
    renderAll();
    window.scrollTo(0, 0);
  }

  // ==================== イベント結線 ====================
  function bindEvents() {
    // ブランドクリックで初期画面へ
    document.getElementById("brand-home-btn").addEventListener("click", () => {
      state.view = "formulas";
      state.subject = "math";
      state.course = "all";
      state.field = "all";
      state.unit = "all";
      state.savedOnly = false;
      state.search = "";
      resetOpenGroups();
      syncUrlToView(false);
      renderAll();
    });

    // 左ナビゲーション（科目・保存済み・非表示・その他のアプリ）
    document.querySelectorAll("[data-nav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nav = btn.dataset.nav;
        if (nav === "other-apps") {
          openOtherAppsView();
          return;
        }
        if (nav === "hidden") {
          const dlg = document.getElementById("hidden-dialog");
          VS.renderHiddenDialog(document.getElementById("hidden-dialog-body"), catalog.byId, () => renderAll({ preserveScroll: true }));
          if (!dlg.open) dlg.showModal();
          return;
        }
        if (nav === "saved") {
          state.savedOnly = !state.savedOnly;
          if (state.savedOnly && state.view !== "formulas") state.view = "formulas";
          resetOpenGroups();
          renderAll();
          return;
        }
        if (nav === "english-vocab") {
          state.savedOnly = false;
          state.view = "vocab";
          state.subject = "english";
          state.course = "all";
          state.field = "all";
          state.unit = "all";
          syncUrlToView(false);
          renderAll();
          return;
        }
        if (nav === "classics-timeline") {
          state.savedOnly = false;
          state.view = "classics-timeline";
          state.subject = "japanese";
          state.course = "all";
          state.field = "all";
          state.unit = "all";
          syncUrlToView(false);
          renderAll();
          return;
        }
        if (nav === "kobun-vocab") {
          state.savedOnly = false;
          state.view = "kobun-vocab";
          state.subject = "japanese";
          state.course = "all";
          state.field = "all";
          state.unit = "all";
          syncUrlToView(false);
          renderAll();
          return;
        }
        state.savedOnly = false;
        if (SUB_COURSE_NAV_MAP[nav]) {
          state.subject = SUB_COURSE_NAV_MAP[nav].subject;
          state.course = SUB_COURSE_NAV_MAP[nav].course;
        } else {
          state.subject = nav;
          state.course = "all";
        }
        state.field = "all";
        state.unit = "all";
        if (
          state.view === "colors" ||
          state.view === "half-reactions" ||
          state.view === "vocab" ||
          state.view === "classics-timeline" ||
          state.view === "kobun-vocab" ||
          state.view === "other-apps"
        ) {
          state.view = "formulas";
        }
        resetOpenGroups();
        syncUrlToView(true);
        renderAll();
      });
    });

    // モバイル向け「その他のアプリ」ショートカット
    const mobOtherAppsBtn = document.getElementById("mobile-other-apps-btn");
    if (mobOtherAppsBtn) {
      mobOtherAppsBtn.addEventListener("click", openOtherAppsView);
    }

    // 教科ボタン（モバイル・タブレット）
    document.querySelectorAll("[data-subject-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const subj = btn.dataset.subjectBtn;
        state.subject = subj;
        state.course = "all";
        state.field = "all";
        state.unit = "all";
        state.savedOnly = false;
        if (
          state.view === "colors" ||
          state.view === "half-reactions" ||
          state.view === "vocab" ||
          state.view === "classics-timeline" ||
          state.view === "kobun-vocab" ||
          state.view === "other-apps"
        ) {
          state.view = "formulas";
        }
        resetOpenGroups();
        syncUrlToView(true);
        renderAll();
      });
    });

    // ビュータブ
    document.querySelectorAll(".view-tab[data-view]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextView = btn.dataset.view;
        state.view = nextView;
        state.savedOnly = false;
        if (nextView === "colors" || nextView === "half-reactions") {
          state.subject = "chemistry";
        } else if (nextView === "vocab") {
          state.subject = "english";
        } else if (nextView === "classics-timeline" || nextView === "kobun-vocab") {
          state.subject = "japanese";
        } else if ((nextView === "formulas" || nextView === "textbook") && state.subject === "all") {
          state.subject = "math";
        }
        resetOpenGroups();
        syncUrlToView(false);
        renderAll();
      });
    });

    // グローバル検索
    const searchInput = document.getElementById("global-search");
    searchInput.addEventListener("input", () => {
      state.search = searchInput.value;
      resetOpenGroups();
      renderAll();
    });
    document.getElementById("search-clear-btn").addEventListener("click", () => {
      state.search = "";
      resetOpenGroups();
      renderAll();
      searchInput.focus();
    });

    // モバイル絞り込みパネル開閉
    const mobFilterToggle = document.getElementById("mobile-filter-toggle");
    if (mobFilterToggle) {
      mobFilterToggle.addEventListener("click", () => {
        const bar = document.getElementById("filter-bar");
        if (!bar) return;
        const opened = bar.classList.toggle("is-open");
        mobFilterToggle.setAttribute("aria-expanded", String(opened));
      });
    }

    // 絞り込みセレクト
    document.getElementById("filter-course").addEventListener("change", (e) => {
      state.course = e.target.value;
      state.field = "all";
      state.unit = "all";
      resetOpenGroups();
      if (state.view === "textbook") syncUrlToView(true);
      renderAll();
    });
    document.getElementById("filter-field").addEventListener("change", (e) => {
      state.field = e.target.value;
      state.unit = "all";
      resetOpenGroups();
      renderAll();
    });
    document.getElementById("filter-unit").addEventListener("change", (e) => {
      state.unit = e.target.value;
      resetOpenGroups();
      renderAll();
    });

    // 並び分け切替
    document.querySelectorAll("#grouping-toggle .seg-btn").forEach((b) => {
      b.addEventListener("click", () => {
        VS.writeGrouping(b.dataset.grouping);
        resetOpenGroups();
        renderAll();
      });
    });

    // カードの並べ方切替（開いている単元はそのまま）
    document.querySelectorAll("#card-layout-toggle .seg-btn").forEach((b) => {
      b.addEventListener("click", () => {
        if (VS.readCardLayout() === b.dataset.cardLayout) return;
        VS.writeCardLayout(b.dataset.cardLayout);
        renderAll({ preserveScroll: true });
      });
    });

    // やさしい表記切替
    document.getElementById("plain-math-toggle").addEventListener("click", () => {
      VS.writePlainMath(!VS.readPlainMath());
      renderAll({ preserveScroll: true });
    });

    // 学習する教科・科目ダイアログ（スマホは教科ボタンの「教科を編集」からも開く）
    function openVisibilityDialog() {
      const dlg = document.getElementById("visibility-dialog");
      VS.renderVisibilityDialog(document.getElementById("visibility-dialog-body"), () => {
        renderAll({ preserveScroll: true });
      }, { entries: allEntries });
      if (!dlg.open) dlg.showModal();
    }
    document.getElementById("side-visibility-btn").addEventListener("click", openVisibilityDialog);
    document.getElementById("filter-visibility-btn").addEventListener("click", openVisibilityDialog);
    document.getElementById("subject-edit-btn").addEventListener("click", openVisibilityDialog);

    // 初回の「学習する内容を選ぶ」（閉じた・あとでを押した場合は、これまでどおりすべて表示）
    const setupDialog = document.getElementById("setup-dialog");
    const skipSetup = () => {
      VS.markSetupDone();
      if (setupDialog.open) setupDialog.close();
    };
    document.getElementById("setup-later-btn").addEventListener("click", skipSetup);
    setupDialog.addEventListener("cancel", (e) => {
      e.preventDefault();
      skipSetup();
    });

    // 非表示管理ダイアログ
    document.getElementById("filter-hidden-btn").addEventListener("click", () => {
      const dlg = document.getElementById("hidden-dialog");
      VS.renderHiddenDialog(document.getElementById("hidden-dialog-body"), catalog.byId, () => renderAll({ preserveScroll: true }));
      if (!dlg.open) dlg.showModal();
    });

    // トースト
    document.getElementById("undo-toast-btn").addEventListener("click", () => {
      if (typeof state.lastUndoAction === "function") {
        const fn = state.lastUndoAction;
        state.lastUndoAction = null;
        document.getElementById("undo-toast").hidden = true;
        fn();
      }
    });
    document.getElementById("undo-toast-close").addEventListener("click", () => {
      document.getElementById("undo-toast").hidden = true;
    });

    // 教材詳細ページから一覧へ戻る
    document.getElementById("detail-close-btn").addEventListener("click", () => closeDetail(false));

    document.querySelectorAll("[data-close-dialog]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const dlg = document.getElementById(btn.dataset.closeDialog);
        if (dlg && dlg.open) dlg.close();
      });
    });

    // ブラウザーの戻る・進む
    window.addEventListener("popstate", (e) => {
      if (e.state && typeof e.state === "object") {
        state.view = e.state.view || state.view;
        state.subject = e.state.subject || state.subject;
        state.course = e.state.course || "all";
        if (e.state.detailId && catalog.byId.has(e.state.detailId)) {
          state.detailId = e.state.detailId;
          renderAll();
          return;
        }
        closeDetail(true);
        renderAll();
        return;
      }
      applyHashRoute(window.location.hash, false);
      if (!state.detailId) closeDetail(true);
      renderAll();
    });

    window.addEventListener("hashchange", () => {
      const h = (window.location.hash || "").replace(/^#/, "");
      if (h && catalog.byId.has(h)) {
        if (!document.body.classList.contains("is-detail-page")) {
          state.savedListScrollY = window.scrollY;
        }
        state.detailId = h;
        renderDetailPage();
      } else {
        applyHashRoute(window.location.hash, false);
        if (!state.detailId) closeDetail(true);
        renderAll();
      }
    });

    // 「中学 / 高校 / すべて」切替（PC：左サイドバー上部、スマホ：検索欄の下）
    function switchStage(mode) {
      VS.setStageMode(mode);
      resetOpenGroups();
      renderAll();
    }
    document.querySelectorAll(".stage-btn[data-stage-mode]").forEach((btn) => {
      btn.addEventListener("click", () => switchStage(btn.dataset.stageMode));
    });

    // 暗記シートトグル（開いている単元が無い場合は自動で先頭の単元を開き、すぐ暗記テストを始められるようにする）
    const studyMaskBtn = document.getElementById("study-mask-toggle");
    if (studyMaskBtn) {
      studyMaskBtn.addEventListener("click", () => {
        state.studyMask = !state.studyMask;
        renderAll();
      });
    }

    // 学習モード：終了ボタン／モジュール内の表示切替（4択・暗記カード・問題演習）に追従
    const focusExitBtn = document.getElementById("focus-exit-btn");
    if (focusExitBtn) focusExitBtn.addEventListener("click", exitFocusMode);
    // 各学習ツールが自分で再描画したときも、学習モードと数式の幅合わせを追従させる
    document.addEventListener("study-activity-change", () => {
      syncFocusMode();
      scheduleFitFormulas(document.getElementById("main-content"));
    });

    // トップへ戻るフローティングボタン
    const backToTopBtn = document.getElementById("back-to-top-btn");
    if (backToTopBtn) {
      const syncBackToTop = () => {
        backToTopBtn.hidden = window.scrollY < 360;
      };
      window.addEventListener("scroll", syncBackToTop, { passive: true });
      backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      syncBackToTop();
    }

    // リサイズ・フォント読み込み・アコーディオン開閉時に公式幅を再フィット
    let resizeFitTimer = 0;
    window.addEventListener("resize", () => {
      clearTimeout(resizeFitTimer);
      resizeFitTimer = setTimeout(() => {
        scheduleFitFormulas();
        const focusBar = document.getElementById("focus-bar");
        if (focusBar && !focusBar.hidden) {
          document.documentElement.style.setProperty("--focus-bar-h", `${focusBar.offsetHeight}px`);
        }
      }, 100);
    });
    document.addEventListener("toggle", () => scheduleFitFormulas(), true);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => scheduleFitFormulas());
    }

    // キーボードショートカット（Ctrl+K / ⌘K）
    const isMac = /Mac|iPhone|iPad/i.test(navigator.platform || "");
    const kbdEl = document.getElementById("search-kbd");
    if (kbdEl && isMac) kbdEl.textContent = "⌘K";

    // 埋め込み英語フレームの高さ自動同期＆進捗変更通知
    window.addEventListener("message", (event) => {
      const data = event && event.data;
      if (!data || typeof data !== "object") return;
      if (data.type === "eijuku-height") {
        const frame = document.getElementById("english-frame");
        const h = Number(data.height);
        if (frame && Number.isFinite(h) && h > 0) {
          frame.style.height = `${Math.max(540, Math.min(20000, Math.ceil(h)))}px`;
        }
      }
    });

    window.addEventListener("keydown", (e) => {
      const anyDialogOpen = Boolean(document.querySelector("dialog[open]"));
      const detailPage = document.getElementById("detail-page");
      const isDetailOpen = Boolean(detailPage && !detailPage.hidden && state.detailId);

      // 詳細ページを開いているときのキーボード操作（Space/Kで動画再生・停止、Escで一覧へ戻る、←/→で前後移動、Mで覚えた、Sで保存）
      if (isDetailOpen && !anyDialogOpen) {
        const tag = (e.target && e.target.tagName) || "";
        const role = (e.target && e.target.getAttribute && e.target.getAttribute("role")) || "";
        if (tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") {
          if (e.key === "Escape") {
            if (globalThis.DerivationVideoPlayer && globalThis.DerivationVideoPlayer.exitActiveExpand()) {
              e.preventDefault();
              return;
            }
            e.preventDefault();
            closeDetail(false);
            return;
          }
          if ((e.key === " " || (e.key.toLowerCase() === "k" && !e.ctrlKey && !e.metaKey && !e.altKey))
              && tag !== "BUTTON" && tag !== "A" && tag !== "SUMMARY" && role !== "slider") {
            if (globalThis.DerivationVideoPlayer && globalThis.DerivationVideoPlayer.toggleActive()) {
              e.preventDefault();
              return;
            }
          }
          if (e.key === "ArrowLeft" && role !== "slider") {
            const pb = document.getElementById("detail-prev-btn");
            if (pb && !pb.disabled) { e.preventDefault(); pb.click(); }
            return;
          }
          if (e.key === "ArrowRight" && role !== "slider") {
            const nb = document.getElementById("detail-next-btn");
            if (nb && !nb.disabled) { e.preventDefault(); nb.click(); }
            return;
          }
          if (e.key.toLowerCase() === "m" && !e.ctrlKey && !e.metaKey && !e.altKey) {
            const mb = document.getElementById("detail-master-btn");
            if (mb && !mb.hidden) { e.preventDefault(); mb.click(); }
            return;
          }
          if (e.key.toLowerCase() === "s" && !e.ctrlKey && !e.metaKey && !e.altKey) {
            const sb = document.getElementById("detail-save-btn");
            if (sb && !sb.hidden) { e.preventDefault(); sb.click(); }
            return;
          }
        }
      }

      if (e.key === "Escape" && state.focusActivity && !anyDialogOpen) {
        const tag = (e.target && e.target.tagName) || "";
        if (tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") {
          e.preventDefault();
          exitFocusMode();
          return;
        }
      }

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        if (anyDialogOpen || isDetailOpen || state.view === "vocab" || state.view === "other-apps") return;
        e.preventDefault();
        if (state.view === "colors") {
          globalThis.ColorStudy.focusSearchInList(document.getElementById("main-content"), {});
        } else if (state.view === "half-reactions") {
          globalThis.HalfReactions.focusSearch();
        } else {
          searchInput.focus();
          searchInput.select();
        }
      }
    });
  }

  function openSetupDialog() {
    const dlg = document.getElementById("setup-dialog");
    if (!dlg || dlg.open) return;
    VS.renderSetupDialog(document.getElementById("setup-dialog-body"), document.getElementById("setup-dialog-footer"), {
      entries: allEntries,
      onFinish() {
        if (dlg.open) dlg.close();
        resetToFirstSubject();
        syncUrlToView(true);
        renderAll();
        window.scrollTo(0, 0);
      },
      onSkip() {
        VS.markSetupDone();
        if (dlg.open) dlg.close();
      }
    });
    dlg.showModal();
  }

  function init() {
    catalog = buildCatalog();
    allEntries = [...catalog.formulas, ...catalog.terms];
    bindEvents();
    applyHashRoute(window.location.hash, true);

    // 初期履歴スナップショットを設定（戻る時のブラウザ自動スクロール復元が一覧位置を上書きしないよう手動管理にする）
    try {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }
      window.history.replaceState(
        {
          view: state.view,
          subject: state.subject,
          course: state.course,
          detailId: state.detailId
        },
        "",
        window.location.href
      );
    } catch {
      // ignore
    }

    renderAll();

    // 初回だけ、学習する内容（中学生／高校生 → 教科・科目）を選んでもらう。リンクで項目を直接開いた場合は出さない
    if (!VS.readSetupDone() && !state.detailId) {
      openSetupDialog();
    }
  }

  globalThis.FormulaAtlasApp = {
    getState: () => ({ ...state }),
    getCatalog: () => catalog,
    openDetail,
    openSetupDialog,
    renderAll
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
}

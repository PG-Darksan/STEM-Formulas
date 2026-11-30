"use strict";
{
  const PREFIX = "formula-atlas.";
  const KEYS = {
    saved: PREFIX + "saved.v1",
    visibleGrades: PREFIX + "visible-grades.v1",
    visibleMathCourses: PREFIX + "visible-math-courses.v1",
    hidden: PREFIX + "hidden.v1",
    grouping: PREFIX + "grouping.v1",
    plainMath: PREFIX + "plain-math.v1",
    practiceSolved: PREFIX + "practice-solved.v1",
    colorRecall: PREFIX + "color-recall.v1",
    stageChosen: PREFIX + "stage-chosen.v1"
  };

  let storageRestricted = false;
  let suppressSyncNotify = false;
  const memStore = new Map();

  function safeGet(key) {
    try {
      const val = window.localStorage.getItem(key);
      return val;
    } catch {
      storageRestricted = true;
      return memStore.has(key) ? memStore.get(key) : null;
    }
  }

  function safeSet(key, value) {
    memStore.set(key, value);
    let ok = true;
    try {
      window.localStorage.setItem(key, value);
    } catch {
      storageRestricted = true;
      ok = false;
    }
    if (
      !suppressSyncNotify &&
      globalThis.CloudAccount &&
      typeof globalThis.CloudAccount.notifyLocalChange === "function"
    ) {
      globalThis.CloudAccount.notifyLocalChange(key);
    }
    return ok;
  }

  function parseJson(raw, fallback) {
    if (raw == null) return fallback;
    try {
      return JSON.parse(raw);
    } catch {
      return fallback;
    }
  }

  function readSavedSet() {
    const arr = parseJson(safeGet(KEYS.saved), []);
    return new Set(Array.isArray(arr) ? arr.filter((x) => typeof x === "string") : []);
  }

  function toggleSavedId(id) {
    const set = readSavedSet();
    const added = !set.has(id);
    if (added) set.add(id);
    else set.delete(id);
    safeSet(KEYS.saved, JSON.stringify([...set]));
    return { saved: added, set };
  }

  function readVisibleGrades() {
    const C = globalThis.FormulaCurriculum;
    const raw = parseJson(safeGet(KEYS.visibleGrades), null);
    if (!Array.isArray(raw)) return new Set(C.allGradeIds);
    const expanded = [];
    for (const g of raw) {
      if (g === "high") {
        expanded.push("high-1", "high-2", "high-3");
      } else if (C.allGradeIds.includes(g)) {
        expanded.push(g);
      }
    }
    return new Set(expanded);
  }

  function updateVisibleGrades(mutator) {
    const set = readVisibleGrades();
    mutator(set);
    safeSet(KEYS.visibleGrades, JSON.stringify([...set]));
    return set;
  }

  function readVisibleMathCourses() {
    const C = globalThis.FormulaCurriculum;
    const raw = parseJson(safeGet(KEYS.visibleMathCourses), null);
    if (!Array.isArray(raw)) return new Set(C.allMathCourseIds);
    return new Set(raw.filter((c) => C.allMathCourseIds.includes(c)));
  }

  function updateVisibleMathCourses(mutator) {
    const set = readVisibleMathCourses();
    mutator(set);
    safeSet(KEYS.visibleMathCourses, JSON.stringify([...set]));
    return set;
  }

  function readHidden() {
    const C = globalThis.FormulaCurriculum;
    const raw = parseJson(safeGet(KEYS.hidden), null);
    if (!raw || typeof raw !== "object") {
      return { taxonomy: 2, fields: new Set(), items: new Set() };
    }
    const taxonomy = Number(raw.taxonomy || 1);
    const fieldSet = new Set();
    const rawFields = Array.isArray(raw.fields) ? raw.fields : [];
    for (const f of rawFields) {
      if (typeof f !== "string") continue;
      if (taxonomy < 2 && C.legacyFieldMap[f]) {
        fieldSet.add(C.legacyFieldMap[f]);
      } else {
        fieldSet.add(f);
      }
    }
    const itemSet = new Set(Array.isArray(raw.items) ? raw.items.filter((x) => typeof x === "string") : []);
    if (taxonomy < 2) {
      safeSet(KEYS.hidden, JSON.stringify({ taxonomy: 2, fields: [...fieldSet], items: [...itemSet] }));
    }
    return { taxonomy: 2, fields: fieldSet, items: itemSet };
  }

  function updateHidden(mutator) {
    const current = readHidden();
    mutator(current);
    safeSet(
      KEYS.hidden,
      JSON.stringify({
        taxonomy: 2,
        fields: [...current.fields],
        items: [...current.items]
      })
    );
    return current;
  }

  function readGrouping() {
    const val = safeGet(KEYS.grouping);
    if (val === "grade" || val === "field") return val;
    return null;
  }

  function writeGrouping(val) {
    if (val === "grade" || val === "field") {
      safeSet(KEYS.grouping, val);
    }
  }

  function readPlainMath() {
    const val = safeGet(KEYS.plainMath);
    if (val === "false") return false;
    return true;
  }

  function writePlainMath(enabled) {
    safeSet(KEYS.plainMath, enabled ? "true" : "false");
  }

  // 「中学／高校／すべて」を利用者が一度でも明示的に選んだか（初回の選択カード表示に使用）
  function readStageChosen() {
    return safeGet(KEYS.stageChosen) === "true";
  }

  function markStageChosen() {
    if (!readStageChosen()) safeSet(KEYS.stageChosen, "true");
  }

  // 学校段階の表示モード（"middle" | "high" | "all" | "custom" | "none"）
  function getStageMode(snapshot) {
    const C = globalThis.FormulaCurriculum;
    const vg = snapshot ? snapshot.visibleGrades : readVisibleGrades();
    const vm = snapshot ? snapshot.visibleMathCourses : readVisibleMathCourses();
    const middleIds = ["middle-1", "middle-2", "middle-3"];
    const highIds = ["high-1", "high-2", "high-3"];
    const middleCount = middleIds.filter((g) => vg.has(g)).length;
    const highCount = highIds.filter((g) => vg.has(g)).length;
    const mathCount = C.allMathCourseIds.filter((c) => vm.has(c)).length;
    const hasMiddle = middleCount > 0;
    const hasHigh = highCount > 0 || mathCount > 0;
    let mode = "none";
    if (hasMiddle && hasHigh) {
      const everything = middleCount === middleIds.length && highCount === highIds.length && mathCount === C.allMathCourseIds.length;
      mode = everything ? "all" : "custom";
    } else if (hasMiddle) {
      mode = "middle";
    } else if (hasHigh) {
      mode = "high";
    }
    return { mode, hasMiddle, hasHigh };
  }

  function setStageMode(mode) {
    const C = globalThis.FormulaCurriculum;
    if (mode === "middle") {
      updateVisibleGrades((set) => {
        set.clear();
        ["middle-1", "middle-2", "middle-3"].forEach((g) => set.add(g));
      });
      updateVisibleMathCourses((set) => set.clear());
    } else if (mode === "high") {
      updateVisibleGrades((set) => {
        set.clear();
        ["high-1", "high-2", "high-3"].forEach((g) => set.add(g));
      });
      updateVisibleMathCourses((set) => {
        C.allMathCourseIds.forEach((c) => set.add(c));
      });
    } else {
      updateVisibleGrades((set) => {
        C.allGradeIds.forEach((g) => set.add(g));
      });
      updateVisibleMathCourses((set) => {
        C.allMathCourseIds.forEach((c) => set.add(c));
      });
    }
    markStageChosen();
  }

  function readPracticeSolved() {
    const arr = parseJson(safeGet(KEYS.practiceSolved), []);
    return new Set(Array.isArray(arr) ? arr.filter((x) => typeof x === "string") : []);
  }

  function setPracticeSolved(problemId, solved) {
    const set = readPracticeSolved();
    if (solved) set.add(problemId);
    else set.delete(problemId);
    safeSet(KEYS.practiceSolved, JSON.stringify([...set]));
    return set;
  }

  function readColorRecall() {
    const raw = parseJson(safeGet(KEYS.colorRecall), {});
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
    const out = {};
    for (const [k, v] of Object.entries(raw)) {
      if (v === "known" || v === "again") out[k] = v;
    }
    return out;
  }

  function setColorRecall(cardId, status) {
    const map = readColorRecall();
    if (status === "known" || status === "again") {
      map[cardId] = status;
    } else {
      delete map[cardId];
    }
    safeSet(KEYS.colorRecall, JSON.stringify(map));
    return map;
  }

  function isEntryAllowedByGradeCourse(entry, visGrades, visMathCourses) {
    const C = globalThis.FormulaCurriculum;
    const course = C.resolveCourse(entry);
    const meta = C.courses[course];
    if (!meta) return true;
    if (meta.level === "middle") {
      return visGrades.has(entry.grade || meta.gradeId || course);
    }
    if (entry.subject === "math") {
      return visMathCourses.has(course);
    }
    // 高校の理科・英語・国語・地歴・公民は履修学年目安（high-1〜high-3）で独立制御
    const sciYear = C.resolveScienceYear(entry);
    return visGrades.has(sciYear || "high-1");
  }

  function isEntryVisible(entry, snapshot) {
    const visGrades = snapshot ? snapshot.visibleGrades : readVisibleGrades();
    const visMathCourses = snapshot ? snapshot.visibleMathCourses : readVisibleMathCourses();
    const hidden = snapshot ? snapshot.hidden : readHidden();

    if (!isEntryAllowedByGradeCourse(entry, visGrades, visMathCourses)) {
      return false;
    }
    const C = globalThis.FormulaCurriculum;
    const field = C.resolveField(entry);
    if (field && hidden.fields.has(field.id)) {
      return false;
    }
    if (hidden.items.has(entry.id)) {
      return false;
    }
    return true;
  }

  function getSnapshot() {
    return {
      saved: readSavedSet(),
      visibleGrades: readVisibleGrades(),
      visibleMathCourses: readVisibleMathCourses(),
      hidden: readHidden(),
      grouping: readGrouping(),
      plainMath: readPlainMath()
    };
  }

  function renderVisibilityDialog(container, onChange) {
    const C = globalThis.FormulaCurriculum;
    const visGrades = readVisibleGrades();
    const visMath = readVisibleMathCourses();

    container.innerHTML = "";

    const intro = document.createElement("p");
    intro.className = "detail-summary";
    intro.textContent = "非表示にした学年・科目の教材は、公式・要点集・用語集・教科書目次・入試対策・関連リンクから除かれます。高校数学とその他高校科目（高1〜高3目安）の設定は互いに独立します。";
    container.appendChild(intro);

    function createGroup(title, items, isChecked, onToggle, onSetAll) {
      const box = document.createElement("section");
      box.className = "settings-group";

      const head = document.createElement("div");
      head.className = "settings-group-head";
      const h3 = document.createElement("h3");
      h3.style.margin = "0";
      h3.style.fontSize = "14.5px";
      h3.textContent = title;
      const btns = document.createElement("div");
      btns.style.display = "flex";
      btns.style.gap = "6px";

      const allBtn = document.createElement("button");
      allBtn.type = "button";
      allBtn.className = "btn btn-sm btn-ghost";
      allBtn.textContent = "すべて表示";
      allBtn.addEventListener("click", () => { onSetAll(true); renderVisibilityDialog(container, onChange); onChange(); });

      const noneBtn = document.createElement("button");
      noneBtn.type = "button";
      noneBtn.className = "btn btn-sm btn-ghost";
      noneBtn.textContent = "すべて隠す";
      noneBtn.addEventListener("click", () => { onSetAll(false); renderVisibilityDialog(container, onChange); onChange(); });

      btns.append(allBtn, noneBtn);
      head.append(h3, btns);
      box.appendChild(head);

      const grid = document.createElement("div");
      grid.className = "checkbox-grid";
      for (const item of items) {
        const label = document.createElement("label");
        label.className = "checkbox-pill";
        const cb = document.createElement("input");
        cb.type = "checkbox";
        cb.checked = isChecked(item.id);
        cb.dataset.visibilityId = item.id;
        cb.addEventListener("change", () => {
          onToggle(item.id, cb.checked);
          onChange();
        });
        const span = document.createElement("span");
        span.textContent = item.label;
        label.append(cb, span);
        grid.appendChild(label);
      }
      box.appendChild(grid);
      container.appendChild(box);
    }

    createGroup(
      "中学校（全教科 共通）",
      [
        { id: "middle-1", label: "中1" },
        { id: "middle-2", label: "中2" },
        { id: "middle-3", label: "中3" }
      ],
      (id) => visGrades.has(id),
      (id, checked) => updateVisibleGrades((s) => (checked ? s.add(id) : s.delete(id))),
      (all) => updateVisibleGrades((s) => {
        for (const id of ["middle-1", "middle-2", "middle-3"]) {
          if (all) s.add(id); else s.delete(id);
        }
      })
    );

    createGroup(
      "高校数学（科目別・他教科と独立）",
      C.allMathCourseIds.map((id) => ({ id, label: C.getCourseLabel(id) })),
      (id) => visMath.has(id),
      (id, checked) => updateVisibleMathCourses((s) => (checked ? s.add(id) : s.delete(id))),
      (all) => updateVisibleMathCourses((s) => {
        for (const id of C.allMathCourseIds) {
          if (all) s.add(id); else s.delete(id);
        }
      })
    );

    createGroup(
      "高校 理科・英語・国語・地歴・公民（履修学年目安）",
      [
        { id: "high-1", label: "高1（基礎・総合中心）" },
        { id: "high-2", label: "高2（専門・探究前半）" },
        { id: "high-3", label: "高3（専門・探究後半）" }
      ],
      (id) => visGrades.has(id),
      (id, checked) => updateVisibleGrades((s) => (checked ? s.add(id) : s.delete(id))),
      (all) => updateVisibleGrades((s) => {
        for (const id of ["high-1", "high-2", "high-3"]) {
          if (all) s.add(id); else s.delete(id);
        }
      })
    );
  }

  function renderHiddenDialog(container, catalogById, onChange) {
    const C = globalThis.FormulaCurriculum;
    const hidden = readHidden();
    container.innerHTML = "";

    const totalCount = hidden.fields.size + hidden.items.size;
    if (totalCount === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = "非表示にしている分野・項目はありません。";
      container.appendChild(empty);
      return;
    }

    const topBar = document.createElement("div");
    topBar.style.display = "flex";
    topBar.style.justifyContent = "space-between";
    topBar.style.alignItems = "center";
    topBar.style.gap = "10px";
    const note = document.createElement("p");
    note.className = "detail-summary";
    note.textContent = "分野と項目の両方を非表示にした場合は、両方を復元すると一覧へ戻ります。";
    const restoreAllBtn = document.createElement("button");
    restoreAllBtn.type = "button";
    restoreAllBtn.className = "btn btn-sm btn-accent";
    restoreAllBtn.textContent = "すべて復元";
    restoreAllBtn.addEventListener("click", () => {
      updateHidden((h) => { h.fields.clear(); h.items.clear(); });
      renderHiddenDialog(container, catalogById, onChange);
      onChange();
    });
    topBar.append(note, restoreAllBtn);
    container.appendChild(topBar);

    if (hidden.fields.size > 0) {
      const sec = document.createElement("section");
      sec.className = "settings-group";
      const h3 = document.createElement("h3");
      h3.style.margin = "0 0 10px";
      h3.style.fontSize = "14.5px";
      h3.textContent = `非表示の分野（${hidden.fields.size}件）`;
      sec.appendChild(h3);

      for (const fid of hidden.fields) {
        const f = C.fieldById.get(fid);
        const row = document.createElement("div");
        row.style.display = "flex";
        row.style.justifyContent = "space-between";
        row.style.alignItems = "center";
        row.style.padding = "7px 0";
        row.style.borderTop = "1px solid var(--border)";
        const label = document.createElement("span");
        label.textContent = f ? `${C.subjects[f.subject].label}：${f.name}` : fid;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn btn-sm btn-ghost";
        btn.textContent = "復元";
        btn.addEventListener("click", () => {
          updateHidden((h) => h.fields.delete(fid));
          renderHiddenDialog(container, catalogById, onChange);
          onChange();
        });
        row.append(label, btn);
        sec.appendChild(row);
      }
      container.appendChild(sec);
    }

    if (hidden.items.size > 0) {
      const sec = document.createElement("section");
      sec.className = "settings-group";
      const h3 = document.createElement("h3");
      h3.style.margin = "0 0 10px";
      h3.style.fontSize = "14.5px";
      h3.textContent = `個別に非表示の項目（${hidden.items.size}件）`;
      sec.appendChild(h3);

      for (const iid of hidden.items) {
        const item = catalogById.get(iid);
        const row = document.createElement("div");
        row.style.display = "flex";
        row.style.justifyContent = "space-between";
        row.style.alignItems = "center";
        row.style.gap = "10px";
        row.style.padding = "7px 0";
        row.style.borderTop = "1px solid var(--border)";
        const label = document.createElement("span");
        if (item) {
          const subjLabel = C.subjects[item.subject] ? C.subjects[item.subject].label : item.subject;
          label.textContent = `${subjLabel}・${C.getCourseLabel(C.resolveCourse(item))}｜${item.title}`;
        } else {
          label.textContent = iid;
        }
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn btn-sm btn-ghost";
        btn.textContent = "復元";
        btn.addEventListener("click", () => {
          updateHidden((h) => h.items.delete(iid));
          renderHiddenDialog(container, catalogById, onChange);
          onChange();
        });
        row.append(label, btn);
        sec.appendChild(row);
      }
      container.appendChild(sec);
    }
  }

  function exportProgressState() {
    const hidden = readHidden();
    return {
      saved: [...readSavedSet()],
      visibleGrades: [...readVisibleGrades()],
      visibleMathCourses: [...readVisibleMathCourses()],
      hidden: {
        taxonomy: 2,
        fields: [...hidden.fields],
        items: [...hidden.items]
      },
      grouping: readGrouping(),
      plainMath: readPlainMath(),
      practiceSolved: [...readPracticeSolved()],
      colorRecall: readColorRecall(),
      stageChosen: readStageChosen()
    };
  }

  function importProgressState(data) {
    if (!data || typeof data !== "object") return;
    const C = globalThis.FormulaCurriculum;
    suppressSyncNotify = true;
    try {
      if (Array.isArray(data.saved)) {
        safeSet(KEYS.saved, JSON.stringify([...new Set(data.saved.filter((x) => typeof x === "string"))]));
      }
      if (Array.isArray(data.visibleGrades) && C) {
        const grades = data.visibleGrades.filter((g) => C.allGradeIds.includes(g));
        safeSet(KEYS.visibleGrades, JSON.stringify([...new Set(grades)]));
      }
      if (Array.isArray(data.visibleMathCourses) && C) {
        const courses = data.visibleMathCourses.filter((c) => C.allMathCourseIds.includes(c));
        safeSet(KEYS.visibleMathCourses, JSON.stringify([...new Set(courses)]));
      }
      if (data.hidden && typeof data.hidden === "object") {
        const fields = Array.isArray(data.hidden.fields)
          ? [...new Set(data.hidden.fields.filter((x) => typeof x === "string"))]
          : [];
        const items = Array.isArray(data.hidden.items)
          ? [...new Set(data.hidden.items.filter((x) => typeof x === "string"))]
          : [];
        safeSet(KEYS.hidden, JSON.stringify({ taxonomy: 2, fields, items }));
      }
      if (data.grouping === "grade" || data.grouping === "field") {
        safeSet(KEYS.grouping, data.grouping);
      }
      if (typeof data.plainMath === "boolean") {
        safeSet(KEYS.plainMath, data.plainMath ? "true" : "false");
      }
      if (Array.isArray(data.practiceSolved)) {
        safeSet(KEYS.practiceSolved, JSON.stringify([...new Set(data.practiceSolved.filter((x) => typeof x === "string"))]));
      }
      if (data.colorRecall && typeof data.colorRecall === "object" && !Array.isArray(data.colorRecall)) {
        const clean = {};
        for (const [k, v] of Object.entries(data.colorRecall)) {
          if (v === "known" || v === "again") clean[k] = v;
        }
        safeSet(KEYS.colorRecall, JSON.stringify(clean));
      }
      if (data.stageChosen === true) {
        safeSet(KEYS.stageChosen, "true");
      }
    } finally {
      suppressSyncNotify = false;
    }
  }

  globalThis.VisibilitySettings = {
    KEYS,
    isStorageRestricted: () => storageRestricted,
    readSavedSet,
    toggleSavedId,
    readVisibleGrades,
    updateVisibleGrades,
    readVisibleMathCourses,
    updateVisibleMathCourses,
    readHidden,
    updateHidden,
    readGrouping,
    writeGrouping,
    readPlainMath,
    writePlainMath,
    readPracticeSolved,
    setPracticeSolved,
    readColorRecall,
    setColorRecall,
    readStageChosen,
    markStageChosen,
    getStageMode,
    setStageMode,
    isEntryAllowedByGradeCourse,
    isEntryVisible,
    getSnapshot,
    exportProgressState,
    importProgressState,
    renderVisibilityDialog,
    renderHiddenDialog
  };
}

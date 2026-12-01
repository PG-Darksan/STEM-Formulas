"use strict";
{
  const PREFIX = "formula-atlas.";
  const KEYS = {
    saved: PREFIX + "saved.v1",
    visibleGrades: PREFIX + "visible-grades.v1",
    visibleMathCourses: PREFIX + "visible-math-courses.v1", // 旧形式（高校数学のみ）。移行と旧版向け同期のためだけに参照
    hiddenCourses: PREFIX + "hidden-courses.v1",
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

  // 旧形式「表示する高校数学の科目」から「非表示にする高校の科目」を求める。
  // 旧版の「中学」切替は数学の科目を空にしていたため、高校の学年が1つも表示されていなければ数学は隠さない。
  function hiddenCoursesFromLegacyMath(rawVisibleMath, visibleGrades) {
    const C = globalThis.FormulaCurriculum;
    if (!Array.isArray(rawVisibleMath)) return [];
    const visible = rawVisibleMath.filter((c) => C.allMathCourseIds.includes(c));
    if (visible.length === 0) {
      const hasHigh = ["high-1", "high-2", "high-3"].some((g) => visibleGrades.has(g));
      return hasHigh ? [...C.allMathCourseIds] : [];
    }
    return C.allMathCourseIds.filter((c) => !visible.includes(c));
  }

  function readHiddenCourses() {
    const C = globalThis.FormulaCurriculum;
    const raw = parseJson(safeGet(KEYS.hiddenCourses), null);
    if (Array.isArray(raw)) {
      return new Set(raw.filter((c) => C.allHighCourseIds.includes(c)));
    }
    // 初回のみ旧形式から移行して保存（以後は学年の切替に左右されない）
    const migrated = hiddenCoursesFromLegacyMath(parseJson(safeGet(KEYS.visibleMathCourses), null), readVisibleGrades());
    const prevSuppress = suppressSyncNotify;
    suppressSyncNotify = true;
    try {
      safeSet(KEYS.hiddenCourses, JSON.stringify(migrated));
    } finally {
      suppressSyncNotify = prevSuppress;
    }
    return new Set(migrated);
  }

  function updateHiddenCourses(mutator) {
    const set = readHiddenCourses();
    mutator(set);
    safeSet(KEYS.hiddenCourses, JSON.stringify([...set]));
    return set;
  }

  // 旧版との互換用：表示中の高校数学の科目
  function readVisibleMathCourses() {
    const C = globalThis.FormulaCurriculum;
    const hidden = readHiddenCourses();
    return new Set(C.allMathCourseIds.filter((c) => !hidden.has(c)));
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
  const MIDDLE_GRADE_IDS = ["middle-1", "middle-2", "middle-3"];
  const HIGH_GRADE_IDS = ["high-1", "high-2", "high-3"];

  function getStageMode(snapshot) {
    const vg = snapshot ? snapshot.visibleGrades : readVisibleGrades();
    const middleCount = MIDDLE_GRADE_IDS.filter((g) => vg.has(g)).length;
    const highCount = HIGH_GRADE_IDS.filter((g) => vg.has(g)).length;
    const hasMiddle = middleCount > 0;
    const hasHigh = highCount > 0;
    let mode = "none";
    if (hasMiddle && hasHigh) {
      mode = middleCount === 3 && highCount === 3 ? "all" : "custom";
    } else if (hasMiddle) {
      mode = middleCount === 3 ? "middle" : "custom";
    } else if (hasHigh) {
      mode = highCount === 3 ? "high" : "custom";
    }
    return { mode, hasMiddle, hasHigh };
  }

  // 「中学／高校／すべて」は学年だけを切り替える（科目の表示設定はそのまま残す）
  function setStageMode(mode) {
    const ids = mode === "middle" ? MIDDLE_GRADE_IDS : mode === "high" ? HIGH_GRADE_IDS : [...MIDDLE_GRADE_IDS, ...HIGH_GRADE_IDS];
    updateVisibleGrades((set) => {
      set.clear();
      ids.forEach((g) => set.add(g));
    });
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

  // 学年（中1〜高3：全教科共通）と高校の科目の両方が表示対象なら表示
  function isEntryAllowedByGradeCourse(entry, visGrades, hiddenCourses) {
    const C = globalThis.FormulaCurriculum;
    const course = C.resolveCourse(entry);
    const meta = C.courses[course];
    if (!meta) return true;
    const grade = C.resolveGradeId(entry);
    if (grade && !visGrades.has(grade)) return false;
    if (meta.level === "high" && hiddenCourses && hiddenCourses.has(course)) return false;
    return true;
  }

  function isEntryVisible(entry, snapshot) {
    const visGrades = snapshot ? snapshot.visibleGrades : readVisibleGrades();
    const hiddenCourses = snapshot ? snapshot.hiddenCourses : readHiddenCourses();
    const hidden = snapshot ? snapshot.hidden : readHidden();

    if (!isEntryAllowedByGradeCourse(entry, visGrades, hiddenCourses)) {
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
      hiddenCourses: readHiddenCourses(),
      hidden: readHidden(),
      grouping: readGrouping(),
      plainMath: readPlainMath()
    };
  }

  // 「表示する学年・科目」：学年（中1〜高3、全教科共通）＋ 高校の科目（教科ごと）
  function renderVisibilityDialog(container, onChange) {
    const C = globalThis.FormulaCurriculum;
    const visGrades = readVisibleGrades();
    const hiddenCourses = readHiddenCourses();
    const stage = getStageMode({ visibleGrades: visGrades });

    container.innerHTML = "";
    const rerender = () => {
      renderVisibilityDialog(container, onChange);
      onChange();
    };

    const intro = document.createElement("p");
    intro.className = "vis-intro";
    intro.textContent = "チェックを外した学年・科目の内容は、公式集・用語集・教科書目次・入試対策から隠れます。";
    container.appendChild(intro);

    function makeCheckbox(id, label, checked, onToggle) {
      const wrap = document.createElement("label");
      wrap.className = "checkbox-pill";
      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = checked;
      cb.dataset.visibilityId = id;
      cb.addEventListener("change", () => {
        onToggle(cb.checked);
        rerender();
      });
      const span = document.createElement("span");
      span.textContent = label;
      wrap.append(cb, span);
      return wrap;
    }

    function makeRow(label, children, gridClass) {
      const row = document.createElement("div");
      row.className = "vis-row";
      const lab = document.createElement("span");
      lab.className = "vis-row-label";
      lab.textContent = label;
      const grid = document.createElement("div");
      grid.className = `checkbox-grid vis-grid${gridClass ? ` ${gridClass}` : ""}`;
      for (const child of children) grid.appendChild(child);
      row.append(lab, grid);
      return row;
    }

    function makeHeadBtn(label, pressed, onClick) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "btn btn-sm btn-ghost vis-head-btn";
      if (pressed !== null) b.setAttribute("aria-pressed", String(pressed));
      b.textContent = label;
      b.addEventListener("click", () => {
        onClick();
        rerender();
      });
      return b;
    }

    function makeGroup(title, headButtons) {
      const box = document.createElement("section");
      box.className = "settings-group vis-group";
      const head = document.createElement("div");
      head.className = "settings-group-head";
      const h3 = document.createElement("h3");
      h3.className = "vis-group-title";
      h3.textContent = title;
      const btns = document.createElement("div");
      btns.className = "vis-head-btns";
      for (const b of headButtons) btns.appendChild(b);
      head.append(h3, btns);
      box.appendChild(head);
      return box;
    }

    function makeNote(text) {
      const p = document.createElement("p");
      p.className = "vis-note";
      p.textContent = text;
      return p;
    }

    // ---- 学年（全教科共通） ----
    const gradeGroup = makeGroup("学年", [
      makeHeadBtn("中学のみ", stage.mode === "middle", () => setStageMode("middle")),
      makeHeadBtn("高校のみ", stage.mode === "high", () => setStageMode("high")),
      makeHeadBtn("すべて", stage.mode === "all", () => setStageMode("all"))
    ]);
    const toggleGrade = (id) => (checked) => {
      updateVisibleGrades((set) => (checked ? set.add(id) : set.delete(id)));
      markStageChosen();
    };
    gradeGroup.appendChild(makeRow("中学", MIDDLE_GRADE_IDS.map((id) =>
      makeCheckbox(id, C.gradeLabels[id], visGrades.has(id), toggleGrade(id)))));
    gradeGroup.appendChild(makeRow("高校", HIGH_GRADE_IDS.map((id) =>
      makeCheckbox(id, C.gradeLabels[id], visGrades.has(id), toggleGrade(id)))));
    gradeGroup.appendChild(makeNote("学年は数学を含む全教科に共通です。高校の学年は履修の目安です（数学Ⅰ・A＝高1、数学Ⅱ・B＝高2、数学Ⅲ＝高3、数学C＝高2〜高3、理科の「基礎」科目＝高1、物理・化学・生物＝高2〜高3 など）。"));
    container.appendChild(gradeGroup);

    // ---- 高校の科目（教科ごと） ----
    const courseGroup = makeGroup("高校の科目", [
      makeHeadBtn("すべて表示", null, () => updateHiddenCourses((set) => set.clear()))
    ]);
    if (!stage.hasHigh) courseGroup.classList.add("is-inactive");
    courseGroup.appendChild(makeNote(stage.hasHigh
      ? "履修しない科目のチェックを外すと、その科目の内容が一覧から消え、教科ボタンもすっきりします。"
      : "いまは高校の学年を表示していません。ここの設定は高校の学年を表示したときに使われます。"));
    for (const grp of C.highCourseGroups) {
      courseGroup.appendChild(makeRow(grp.label, grp.courses.map((cid) => makeCheckbox(
        cid,
        C.courseShortLabels[cid] || C.getCourseLabel(cid),
        !hiddenCourses.has(cid),
        (checked) => updateHiddenCourses((set) => (checked ? set.delete(cid) : set.add(cid)))
      )), "vis-grid-courses"));
    }
    container.appendChild(courseGroup);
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
      hiddenCourses: [...readHiddenCourses()],
      visibleMathCourses: [...readVisibleMathCourses()], // 旧版向け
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
      if (Array.isArray(data.hiddenCourses) && C) {
        const courses = data.hiddenCourses.filter((c) => C.allHighCourseIds.includes(c));
        safeSet(KEYS.hiddenCourses, JSON.stringify([...new Set(courses)]));
      } else if (Array.isArray(data.visibleMathCourses) && C) {
        // 旧版のデータ：高校数学の表示設定だけを科目の非表示設定へ移す
        safeSet(KEYS.hiddenCourses, JSON.stringify(hiddenCoursesFromLegacyMath(data.visibleMathCourses, readVisibleGrades())));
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
    readHiddenCourses,
    updateHiddenCourses,
    readVisibleMathCourses,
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

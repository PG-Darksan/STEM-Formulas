"use strict";
{
  const PREFIX = "formula-atlas.";
  const KEYS = {
    saved: PREFIX + "saved.v1",
    mastered: PREFIX + "mastered.v1",
    visibleGrades: PREFIX + "visible-grades.v1",
    visibleMathCourses: PREFIX + "visible-math-courses.v1", // 旧形式（高校数学のみ）。移行と旧版向け同期のためだけに参照
    hiddenCourses: PREFIX + "hidden-courses.v1",
    hiddenSubjects: PREFIX + "hidden-subjects.v1",
    hidden: PREFIX + "hidden.v1",
    grouping: PREFIX + "grouping.v1",
    cardLayout: PREFIX + "card-layout.v1",
    plainMath: PREFIX + "plain-math.v1",
    practiceSolved: PREFIX + "practice-solved.v1",
    colorRecall: PREFIX + "color-recall.v1",
    stageChosen: PREFIX + "stage-chosen.v1",
    setupDone: PREFIX + "setup-done.v1"
  };

  let storageRestricted = false;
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
    try {
      window.localStorage.setItem(key, value);
      return true;
    } catch {
      storageRestricted = true;
      return false;
    }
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

  function readMasteredSet() {
    const arr = parseJson(safeGet(KEYS.mastered), []);
    return new Set(Array.isArray(arr) ? arr.filter((x) => typeof x === "string") : []);
  }

  function toggleMasteredId(id) {
    const set = readMasteredSet();
    const added = !set.has(id);
    if (added) set.add(id);
    else set.delete(id);
    safeSet(KEYS.mastered, JSON.stringify([...set]));
    return { mastered: added, set };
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

  // 科目の非表示キー：教科ごとに固有の科目（数学Ⅰ・物理基礎・中学地理など）は科目ID、
  // 全教科共通の中1〜中3は「教科::学年」（例：math::middle-1）で教科ごとに区別する
  function courseKey(subject, course) {
    const C = globalThis.FormulaCurriculum;
    const meta = C.courses[course];
    return meta && meta.subject ? course : `${subject}::${course}`;
  }

  function isValidCourseKey(key) {
    const C = globalThis.FormulaCurriculum;
    if (typeof key !== "string") return false;
    if (C.courses[key] && C.courses[key].subject) return true;
    const m = /^(.+)::(middle-[123])$/.exec(key);
    return Boolean(m && C.subjects[m[1]]);
  }

  function readHiddenCourses() {
    const raw = parseJson(safeGet(KEYS.hiddenCourses), null);
    if (Array.isArray(raw)) {
      return new Set(raw.filter(isValidCourseKey));
    }
    // 初回のみ旧形式から移行して保存（以後は学年の切替に左右されない）
    const migrated = hiddenCoursesFromLegacyMath(parseJson(safeGet(KEYS.visibleMathCourses), null), readVisibleGrades());
    safeSet(KEYS.hiddenCourses, JSON.stringify(migrated));
    return new Set(migrated);
  }

  function updateHiddenCourses(mutator) {
    const set = readHiddenCourses();
    mutator(set);
    safeSet(KEYS.hiddenCourses, JSON.stringify([...set]));
    return set;
  }

  // 学習しない教科（教科ごと丸ごと非表示）
  function readHiddenSubjects() {
    const C = globalThis.FormulaCurriculum;
    const raw = parseJson(safeGet(KEYS.hiddenSubjects), []);
    return new Set(Array.isArray(raw) ? raw.filter((s) => typeof s === "string" && C.subjects[s]) : []);
  }

  function updateHiddenSubjects(mutator) {
    const set = readHiddenSubjects();
    mutator(set);
    safeSet(KEYS.hiddenSubjects, JSON.stringify([...set]));
    return set;
  }

  // 単元の非表示キー（同じ名前の単元が中学と高校の両方にあるため、教科・科目ごとに区別する）
  function unitKey(subject, course, unit) {
    return `${subject}::${course}::${unit}`;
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
      return { taxonomy: 2, fields: new Set(), units: new Set(), items: new Set() };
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
    const unitSet = new Set(Array.isArray(raw.units) ? raw.units.filter((x) => typeof x === "string") : []);
    if (taxonomy < 2) {
      safeSet(KEYS.hidden, JSON.stringify({ taxonomy: 2, fields: [...fieldSet], units: [...unitSet], items: [...itemSet] }));
    }
    return { taxonomy: 2, fields: fieldSet, units: unitSet, items: itemSet };
  }

  function updateHidden(mutator) {
    const current = readHidden();
    mutator(current);
    safeSet(
      KEYS.hidden,
      JSON.stringify({
        taxonomy: 2,
        fields: [...current.fields],
        units: [...current.units],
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

  // 公式・用語カードの並べ方："row"＝単元ごとに横へ並べる（既定）／"grid"＝従来の縦に流れる一覧
  function readCardLayout() {
    return safeGet(KEYS.cardLayout) === "grid" ? "grid" : "row";
  }

  function writeCardLayout(val) {
    if (val === "row" || val === "grid") {
      safeSet(KEYS.cardLayout, val);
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

  // 初回の「学習する内容を選ぶ」設定を終えた（またはスキップした）か
  function readSetupDone() {
    return safeGet(KEYS.setupDone) === "true";
  }

  function markSetupDone() {
    if (!readSetupDone()) safeSet(KEYS.setupDone, "true");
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

  // 教科・学年（中1〜高3：全教科共通）・科目のすべてが表示対象なら表示
  function isEntryAllowedByGradeCourse(entry, visGrades, hiddenCourses, hiddenSubjects) {
    const C = globalThis.FormulaCurriculum;
    if (hiddenSubjects && hiddenSubjects.has(entry.subject)) return false;
    const course = C.resolveCourse(entry);
    const meta = C.courses[course];
    if (!meta) return true;
    const grade = C.resolveGradeId(entry);
    if (grade && !visGrades.has(grade)) return false;
    if (hiddenCourses && hiddenCourses.size > 0 && hiddenCourses.has(courseKey(entry.subject, course))) return false;
    return true;
  }

  function isEntryVisible(entry, snapshot) {
    const visGrades = snapshot ? snapshot.visibleGrades : readVisibleGrades();
    const hiddenCourses = snapshot ? snapshot.hiddenCourses : readHiddenCourses();
    const hiddenSubjects = snapshot ? snapshot.hiddenSubjects : readHiddenSubjects();
    const hidden = snapshot ? snapshot.hidden : readHidden();

    if (!isEntryAllowedByGradeCourse(entry, visGrades, hiddenCourses, hiddenSubjects)) {
      return false;
    }
    const C = globalThis.FormulaCurriculum;
    const field = C.resolveField(entry);
    if (field && hidden.fields.has(field.id)) {
      return false;
    }
    if (hidden.units && hidden.units.size > 0 && hidden.units.has(unitKey(entry.subject, C.resolveCourse(entry), C.resolveUnit(entry)))) {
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
      mastered: readMasteredSet(),
      visibleGrades: readVisibleGrades(),
      hiddenCourses: readHiddenCourses(),
      hiddenSubjects: readHiddenSubjects(),
      hidden: readHidden(),
      grouping: readGrouping(),
      plainMath: readPlainMath()
    };
  }

  // ==================== 学習する教科・科目（設定ダイアログと初回セットアップで共通） ====================
  const SUBJECT_GROUPS = [
    { label: "数学・理科", subjects: ["math", "physics", "chemistry", "biology", "earth"] },
    { label: "英語・国語", subjects: ["english", "japanese"] },
    { label: "社会", subjects: ["social-middle", "japanese-history", "world-history", "geography", "civics"] },
    { label: "情報", subjects: ["info"] }
  ];

  // 教科 → 科目 → 学年 ごとの項目数（公式・要点＋用語）。選んだ学年に内容がある科目だけを並べるのに使う
  let courseIndexCache = null;
  function getCourseIndex(entries) {
    if (courseIndexCache && courseIndexCache.entries === entries) return courseIndexCache.index;
    const C = globalThis.FormulaCurriculum;
    const index = new Map();
    for (const e of entries || []) {
      const course = C.resolveCourse(e);
      const grade = C.resolveGradeId(e) || "";
      if (!index.has(e.subject)) index.set(e.subject, new Map());
      const byCourse = index.get(e.subject);
      if (!byCourse.has(course)) byCourse.set(course, new Map());
      const byGrade = byCourse.get(course);
      byGrade.set(grade, (byGrade.get(grade) || 0) + 1);
    }
    courseIndexCache = { entries, index };
    return index;
  }

  function countCourse(index, subject, course, grades) {
    const byCourse = index.get(subject);
    const byGrade = byCourse && byCourse.get(course);
    if (!byGrade) return 0;
    let n = 0;
    for (const [g, c] of byGrade) {
      if (!g || grades.has(g)) n += c;
    }
    return n;
  }

  // 教科ごとに、選んだ学年で内容がある科目（中1〜中3・数学Ⅰ・物理基礎 など）
  function listSubjectCourses(index, subject, grades) {
    const C = globalThis.FormulaCurriculum;
    return (C.subjectCourseButtons[subject] || [])
      .filter((b) => b.id !== "all" && !b.isPair)
      .map((b) => ({
        id: b.id,
        label: b.label,
        key: courseKey(subject, b.id),
        level: C.courses[b.id] ? C.courses[b.id].level : "high",
        count: countCourse(index, subject, b.id, grades)
      }))
      .filter((c) => c.count > 0);
  }

  function readModel() {
    return {
      visibleGrades: readVisibleGrades(),
      hiddenSubjects: readHiddenSubjects(),
      hiddenCourses: readHiddenCourses()
    };
  }

  function writeModel(model) {
    safeSet(KEYS.visibleGrades, JSON.stringify([...model.visibleGrades]));
    safeSet(KEYS.hiddenSubjects, JSON.stringify([...model.hiddenSubjects]));
    safeSet(KEYS.hiddenCourses, JSON.stringify([...model.hiddenCourses]));
  }

  function getSubjectState(model, index, subject) {
    const courses = listSubjectCourses(index, subject, model.visibleGrades);
    const onCourses = courses.filter((c) => !model.hiddenCourses.has(c.key));
    const on = courses.length > 0 && onCourses.length > 0 && !model.hiddenSubjects.has(subject);
    const count = on ? onCourses.reduce((sum, c) => sum + c.count, 0) : 0;
    return { courses, on, count };
  }

  function setSubjectOn(model, index, subject, on) {
    if (!on) {
      model.hiddenSubjects.add(subject);
      return;
    }
    model.hiddenSubjects.delete(subject);
    const courses = listSubjectCourses(index, subject, model.visibleGrades);
    if (courses.length > 0 && courses.every((c) => model.hiddenCourses.has(c.key))) {
      for (const c of courses) model.hiddenCourses.delete(c.key);
    }
  }

  function toggleCourseInModel(model, index, subject, key) {
    if (model.hiddenCourses.has(key)) {
      model.hiddenCourses.delete(key);
      model.hiddenSubjects.delete(subject);
      return;
    }
    model.hiddenCourses.add(key);
    const courses = listSubjectCourses(index, subject, model.visibleGrades);
    if (courses.every((c) => model.hiddenCourses.has(c.key))) {
      // 最後の科目を外したら教科ごと外す（あとで教科を選び直すと、すべての科目が戻る）
      for (const c of courses) model.hiddenCourses.delete(c.key);
      model.hiddenSubjects.add(subject);
    }
  }

  function countSelectedSubjects(model, index) {
    let n = 0;
    for (const grp of SUBJECT_GROUPS) {
      for (const subject of grp.subjects) {
        if (getSubjectState(model, index, subject).on) n++;
      }
    }
    return n;
  }

  function setAllSubjects(model, index, on) {
    for (const grp of SUBJECT_GROUPS) {
      for (const subject of grp.subjects) {
        if (listSubjectCourses(index, subject, model.visibleGrades).length === 0) continue;
        if (on) {
          model.hiddenSubjects.delete(subject);
          for (const c of listSubjectCourses(index, subject, model.visibleGrades)) model.hiddenCourses.delete(c.key);
        } else {
          model.hiddenSubjects.add(subject);
        }
      }
    }
  }

  function makeChip(label, pressed, focusKey, onClick, extraClass) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = `pick-chip${extraClass ? ` ${extraClass}` : ""}`;
    b.setAttribute("aria-pressed", String(pressed));
    b.dataset.focusKey = focusKey;
    b.textContent = label;
    b.addEventListener("click", onClick);
    return b;
  }

  // 学年チップ（中1〜高3）。stages を省略すると中学・高校の両方を並べる
  function renderGradeChips(model, onModelChange, stages) {
    const C = globalThis.FormulaCurriculum;
    const wrap = document.createElement("div");
    wrap.className = "grade-chip-rows";
    const rows = [];
    if (!stages || stages.includes("middle")) rows.push(["中学", MIDDLE_GRADE_IDS]);
    if (!stages || stages.includes("high")) rows.push(["高校", HIGH_GRADE_IDS]);
    for (const [label, ids] of rows) {
      const row = document.createElement("div");
      row.className = "grade-chip-row";
      const lab = document.createElement("span");
      lab.className = "grade-chip-label";
      lab.textContent = label;
      const chips = document.createElement("div");
      chips.className = "pick-chip-list";
      for (const g of ids) {
        chips.appendChild(makeChip(C.gradeLabels[g], model.visibleGrades.has(g), `grade:${g}`, () => {
          if (model.visibleGrades.has(g)) model.visibleGrades.delete(g);
          else model.visibleGrades.add(g);
          onModelChange(`grade:${g}`);
        }));
      }
      row.append(lab, chips);
      wrap.appendChild(row);
    }
    return wrap;
  }

  // 教科カード（タップで選択）＋ 選んだ教科の科目チップ（中1・数学Ⅰ・物理基礎などを個別に外せる）
  function renderSubjectEditor(model, index, onModelChange) {
    const C = globalThis.FormulaCurriculum;
    const wrap = document.createElement("div");
    wrap.className = "subj-editor";
    let shown = 0;

    for (const grp of SUBJECT_GROUPS) {
      const cards = [];
      for (const subject of grp.subjects) {
        const st = getSubjectState(model, index, subject);
        if (st.courses.length === 0) continue;

        const card = document.createElement("div");
        card.className = `subj-card subj-card-${subject}${st.on ? " is-on" : ""}`;

        const head = document.createElement("button");
        head.type = "button";
        head.className = "subj-toggle";
        head.setAttribute("aria-pressed", String(st.on));
        head.dataset.focusKey = `subject:${subject}`;
        head.innerHTML = `<span class="subj-check" aria-hidden="true"></span><span class="subj-name"></span><span class="subj-count"></span>`;
        head.querySelector(".subj-name").textContent = C.subjects[subject].label;
        head.querySelector(".subj-count").textContent = st.on ? `${st.count}件` : "";
        head.setAttribute("aria-label", `${C.subjects[subject].label}を${st.on ? "外す" : "学習する"}`);
        head.addEventListener("click", () => {
          setSubjectOn(model, index, subject, !st.on);
          onModelChange(`subject:${subject}`);
        });
        card.appendChild(head);

        if (st.on && st.courses.length > 1) {
          const list = document.createElement("div");
          list.className = "pick-chip-list subj-courses";
          list.setAttribute("role", "group");
          list.setAttribute("aria-label", `${C.subjects[subject].label}の科目`);
          let prevLevel = null;
          for (const c of st.courses) {
            if (prevLevel && c.level !== prevLevel) {
              const sep = document.createElement("span");
              sep.className = "pick-chip-sep";
              sep.setAttribute("aria-hidden", "true");
              list.appendChild(sep);
            }
            prevLevel = c.level;
            list.appendChild(makeChip(c.label, !model.hiddenCourses.has(c.key), `course:${c.key}`, () => {
              toggleCourseInModel(model, index, subject, c.key);
              onModelChange(`course:${c.key}`);
            }, "is-small"));
          }
          card.appendChild(list);
        }
        cards.push(card);
      }
      if (cards.length === 0) continue;
      shown += cards.length;
      const sec = document.createElement("div");
      sec.className = "subj-group";
      const h = document.createElement("h4");
      h.className = "subj-group-label";
      h.textContent = grp.label;
      const grid = document.createElement("div");
      grid.className = "subj-grid";
      for (const card of cards) grid.appendChild(card);
      sec.append(h, grid);
      wrap.appendChild(sec);
    }

    if (shown === 0) {
      const p = document.createElement("p");
      p.className = "vis-note";
      p.textContent = "学年が未選択。選ぶと、その学年の教科が並ぶ";
      wrap.appendChild(p);
    }
    return wrap;
  }

  // 描き直したあとも、押したボタンにフォーカスとスクロール位置を残す
  function rerenderKeepingPlace(scrollEl, focusKey, render) {
    const top = scrollEl ? scrollEl.scrollTop : 0;
    render();
    if (scrollEl) scrollEl.scrollTop = top;
    if (focusKey) {
      const el = [...(scrollEl || document).querySelectorAll("[data-focus-key]")].find((x) => x.dataset.focusKey === focusKey);
      if (el) el.focus({ preventScroll: true });
    }
  }

  // 「学習する教科・科目」ダイアログ：学年（全教科共通）＋ 教科・科目（変更はすぐに反映して保存）
  function renderVisibilityDialog(container, onChange, opts) {
    const options = opts || {};
    const index = getCourseIndex(options.entries);
    const model = readModel();
    const stage = getStageMode({ visibleGrades: model.visibleGrades });

    const commit = (focusKey) => {
      writeModel(model);
      markStageChosen();
      markSetupDone();
      rerenderKeepingPlace(container, focusKey, () => renderVisibilityDialog(container, onChange, options));
      onChange();
    };

    container.innerHTML = "";

    const intro = document.createElement("p");
    intro.className = "vis-intro";
    intro.textContent = "選んだ教科・科目だけが、教科ボタン・公式集・用語集・教科書目次・入試対策に表示される。変更はすぐ反映";
    container.appendChild(intro);

    function makeHeadBtn(label, pressed, focusKey, onClick) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "btn btn-sm btn-ghost vis-head-btn";
      if (pressed !== null) b.setAttribute("aria-pressed", String(pressed));
      b.dataset.focusKey = focusKey;
      b.textContent = label;
      b.addEventListener("click", onClick);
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

    const setGrades = (ids, key) => () => {
      model.visibleGrades.clear();
      ids.forEach((g) => model.visibleGrades.add(g));
      commit(key);
    };

    // ---- 学年（全教科共通） ----
    const gradeGroup = makeGroup("学年", [
      makeHeadBtn("中学のみ", stage.mode === "middle", "stage:middle", setGrades(MIDDLE_GRADE_IDS, "stage:middle")),
      makeHeadBtn("高校のみ", stage.mode === "high", "stage:high", setGrades(HIGH_GRADE_IDS, "stage:high")),
      makeHeadBtn("すべて", stage.mode === "all", "stage:all", setGrades([...MIDDLE_GRADE_IDS, ...HIGH_GRADE_IDS], "stage:all"))
    ]);
    gradeGroup.appendChild(renderGradeChips(model, commit));
    gradeGroup.appendChild(makeNote("学年は全教科共通。高校の学年は履修の目安（数学Ⅰ・A＝高1、数学Ⅱ・B＝高2、数学Ⅲ＝高3、理科の「基礎」科目＝高1 など）。"));
    container.appendChild(gradeGroup);

    // ---- 教科・科目 ----
    const subjGroup = makeGroup("教科・科目", [
      makeHeadBtn("すべて選ぶ", null, "subjects:all", () => {
        setAllSubjects(model, index, true);
        commit("subjects:all");
      }),
      makeHeadBtn("すべて外す", null, "subjects:none", () => {
        setAllSubjects(model, index, false);
        commit("subjects:none");
      })
    ]);
    subjGroup.appendChild(makeNote("教科をタップで表示・非表示を切替。表示中の教科は、科目（中1・数学Ⅰ・物理基礎など）ごとにも外せる。単元だけを隠すときは、公式集の単元の見出しの「隠す」を使う"));
    subjGroup.appendChild(renderSubjectEditor(model, index, commit));
    container.appendChild(subjGroup);
  }

  // 初回だけ表示する「学習する内容を選ぶ」：①中学生／高校生 → ②学習する教科・科目。完了するまで保存しない
  function renderSetupDialog(bodyEl, footerEl, opts) {
    const options = opts || {};
    const index = getCourseIndex(options.entries);
    const C = globalThis.FormulaCurriculum;
    const current = readModel();
    const flow = {
      step: 1,
      stage: null,
      model: {
        visibleGrades: new Set(current.visibleGrades),
        // 最初は何も選ばない状態から、学習する教科だけを選んでもらう
        hiddenSubjects: new Set(Object.keys(C.subjects)),
        hiddenCourses: new Set(current.hiddenCourses)
      }
    };
    const STAGES = [
      { id: "middle", title: "中学生", sub: "中1〜中3の内容（高校受験の対策まで）", grades: MIDDLE_GRADE_IDS },
      { id: "high", title: "高校生", sub: "高1〜高3の内容（大学受験の対策まで）", grades: HIGH_GRADE_IDS },
      { id: "all", title: "中学・高校の両方", sub: "中学の復習や高校の先取りもしたい", grades: [...MIDDLE_GRADE_IDS, ...HIGH_GRADE_IDS] }
    ];

    function render(focusKey) {
      rerenderKeepingPlace(bodyEl, focusKey, () => {
        bodyEl.innerHTML = "";
        footerEl.innerHTML = "";
        if (flow.step === 1) renderStep1();
        else renderStep2();
      });
    }

    function head(kicker, title, desc) {
      const box = document.createElement("div");
      box.className = "setup-head";
      box.innerHTML = `<p class="setup-kicker"></p><h3 class="setup-title"></h3><p class="setup-desc"></p>`;
      box.querySelector(".setup-kicker").textContent = kicker;
      box.querySelector(".setup-title").textContent = title;
      box.querySelector(".setup-desc").textContent = desc;
      return box;
    }

    function renderStep1() {
      bodyEl.appendChild(head("はじめに（1 / 2）", "あなたに合うものを選んでください", "選んだ学年の内容だけを表示。「学習する教科・科目」でいつでも変更できる"));
      const list = document.createElement("div");
      list.className = "setup-options";
      for (const st of STAGES) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "setup-option";
        b.dataset.focusKey = `stage:${st.id}`;
        b.setAttribute("aria-pressed", String(flow.stage === st.id));
        b.innerHTML = `<span class="setup-option-title"></span><span class="setup-option-sub"></span><span class="setup-option-arrow" aria-hidden="true">›</span>`;
        b.querySelector(".setup-option-title").textContent = st.title;
        b.querySelector(".setup-option-sub").textContent = st.sub;
        b.addEventListener("click", () => {
          flow.stage = st.id;
          flow.model.visibleGrades = new Set(st.grades);
          flow.step = 2;
          render();
          bodyEl.scrollTop = 0;
        });
        list.appendChild(b);
      }
      bodyEl.appendChild(list);

      const skip = document.createElement("button");
      skip.type = "button";
      skip.className = "btn btn-ghost setup-skip-btn";
      skip.textContent = "選ばずにすべて表示する";
      skip.addEventListener("click", () => options.onSkip && options.onSkip());
      footerEl.appendChild(skip);
    }

    function renderStep2() {
      const model = flow.model;
      const onModelChange = (focusKey) => render(focusKey);
      bodyEl.appendChild(head("はじめに（2 / 2）", "学習する教科を選んでください", "選んだ教科だけを表示。科目（数学Ⅰ・物理基礎など）は個別にも外せる"));

      const gradeBox = document.createElement("section");
      gradeBox.className = "setup-section";
      const gh = document.createElement("h4");
      gh.className = "subj-group-label";
      gh.textContent = "学年";
      gradeBox.append(gh, renderGradeChips(model, onModelChange, flow.stage === "all" ? null : [flow.stage]));
      bodyEl.appendChild(gradeBox);

      const tools = document.createElement("div");
      tools.className = "setup-tools";
      const allBtn = document.createElement("button");
      allBtn.type = "button";
      allBtn.className = "btn btn-sm btn-ghost";
      allBtn.dataset.focusKey = "subjects:all";
      allBtn.textContent = "すべて選ぶ";
      allBtn.addEventListener("click", () => {
        setAllSubjects(model, index, true);
        onModelChange("subjects:all");
      });
      const noneBtn = document.createElement("button");
      noneBtn.type = "button";
      noneBtn.className = "btn btn-sm btn-ghost";
      noneBtn.dataset.focusKey = "subjects:none";
      noneBtn.textContent = "すべて外す";
      noneBtn.addEventListener("click", () => {
        setAllSubjects(model, index, false);
        onModelChange("subjects:none");
      });
      tools.append(allBtn, noneBtn);
      bodyEl.appendChild(tools);
      bodyEl.appendChild(renderSubjectEditor(model, index, onModelChange));

      const backBtn = document.createElement("button");
      backBtn.type = "button";
      backBtn.className = "btn btn-ghost";
      backBtn.textContent = "← 戻る";
      backBtn.addEventListener("click", () => {
        flow.step = 1;
        render(`stage:${flow.stage}`);
        bodyEl.scrollTop = 0;
      });
      const n = countSelectedSubjects(model, index);
      const doneBtn = document.createElement("button");
      doneBtn.type = "button";
      doneBtn.className = "btn btn-accent setup-done-btn";
      doneBtn.disabled = n === 0;
      doneBtn.textContent = n === 0 ? "教科を選んでください" : `${n}教科で始める`;
      doneBtn.addEventListener("click", () => {
        if (countSelectedSubjects(model, index) === 0) return;
        writeModel(model);
        markStageChosen();
        markSetupDone();
        if (options.onFinish) options.onFinish();
      });
      footerEl.append(backBtn, doneBtn);
    }

    render();
  }

  function renderHiddenDialog(container, catalogById, onChange) {
    const C = globalThis.FormulaCurriculum;
    const hidden = readHidden();
    container.innerHTML = "";

    const totalCount = hidden.fields.size + hidden.units.size + hidden.items.size;
    if (totalCount === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = "非表示の分野・単元・項目なし。教科・科目の表示は「学習する教科・科目」で変更";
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
    note.textContent = "分野・単元・項目を重ねて非表示にした場合は、すべて復元すると一覧へ戻る。教科・科目の表示は「学習する教科・科目」で変更";
    const restoreAllBtn = document.createElement("button");
    restoreAllBtn.type = "button";
    restoreAllBtn.className = "btn btn-sm btn-accent";
    restoreAllBtn.textContent = "すべて復元";
    restoreAllBtn.addEventListener("click", () => {
      updateHidden((h) => { h.fields.clear(); h.units.clear(); h.items.clear(); });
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
          rerenderKeepingPlace(container, null, () => renderHiddenDialog(container, catalogById, onChange));
          onChange();
        });
        row.append(label, btn);
        sec.appendChild(row);
      }
      container.appendChild(sec);
    }

    if (hidden.units.size > 0) {
      const sec = document.createElement("section");
      sec.className = "settings-group";
      const h3 = document.createElement("h3");
      h3.style.margin = "0 0 10px";
      h3.style.fontSize = "14.5px";
      h3.textContent = `非表示の単元（${hidden.units.size}件）`;
      sec.appendChild(h3);

      for (const key of hidden.units) {
        const [subj, course, ...rest] = key.split("::");
        const unit = rest.join("::");
        const row = document.createElement("div");
        row.style.display = "flex";
        row.style.justifyContent = "space-between";
        row.style.alignItems = "center";
        row.style.gap = "10px";
        row.style.padding = "7px 0";
        row.style.borderTop = "1px solid var(--border)";
        const label = document.createElement("span");
        const subjLabel = C.subjects[subj] ? C.subjects[subj].label : subj;
        label.textContent = `${subjLabel}・${C.getCourseLabel(course)}｜${unit}`;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn btn-sm btn-ghost";
        btn.textContent = "復元";
        btn.addEventListener("click", () => {
          updateHidden((h) => h.units.delete(key));
          rerenderKeepingPlace(container, null, () => renderHiddenDialog(container, catalogById, onChange));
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
          rerenderKeepingPlace(container, null, () => renderHiddenDialog(container, catalogById, onChange));
          onChange();
        });
        row.append(label, btn);
        sec.appendChild(row);
      }
      container.appendChild(sec);
    }
  }

  globalThis.VisibilitySettings = {
    KEYS,
    isStorageRestricted: () => storageRestricted,
    readSavedSet,
    toggleSavedId,
    readMasteredSet,
    toggleMasteredId,
    readVisibleGrades,
    updateVisibleGrades,
    readHiddenCourses,
    updateHiddenCourses,
    readHiddenSubjects,
    updateHiddenSubjects,
    courseKey,
    unitKey,
    readVisibleMathCourses,
    readHidden,
    updateHidden,
    readGrouping,
    writeGrouping,
    readCardLayout,
    writeCardLayout,
    readPlainMath,
    writePlainMath,
    readPracticeSolved,
    setPracticeSolved,
    readColorRecall,
    setColorRecall,
    readStageChosen,
    markStageChosen,
    readSetupDone,
    markSetupDone,
    getStageMode,
    setStageMode,
    isEntryAllowedByGradeCourse,
    isEntryVisible,
    getSnapshot,
    renderVisibilityDialog,
    renderSetupDialog,
    renderHiddenDialog
  };
}

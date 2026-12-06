"use strict";
{
  const planState = {
    tab: "syllabus", // "syllabus" | "practice"
    openCourses: null, // Set<courseId> initialized on first render
    sourceType: "exam", // "exam" | "examples"
    unsolvedOnly: false,
    selectedProblemId: null
  };

  function buildAllProblems(catalog, snapshot) {
    const VS = globalThis.VisibilitySettings;
    const C = globalThis.FormulaCurriculum;
    const out = [];

    if (planState.sourceType === "exam") {
      const list = globalThis.FormulaExamQuestions || [];
      for (const q of list) {
        const courseMeta = C.courses[q.course];
        const pseudoEntry = {
          id: q.id,
          subject: q.subject,
          level: courseMeta ? courseMeta.level : "high",
          course: q.course,
          grade: q.grade,
          unit: q.unit,
          year: q.year
        };
        if (!VS.isEntryVisible(pseudoEntry, snapshot)) continue;
        out.push({
          ...q,
          isExample: false
        });
      }
    } else {
      for (const f of catalog.formulas) {
        if (!f.example || !f.example.question) continue;
        if (!VS.isEntryVisible(f, snapshot)) continue;
        out.push({
          id: `example:${f.id}`,
          subject: f.subject,
          course: C.resolveCourse(f),
          unit: C.resolveUnit(f),
          difficulty: f.advanced ? "advanced" : "standard",
          title: `${f.title}（例題）`,
          question: f.example.question,
          givenMath: f.example.givenMath || null,
          steps: f.example.math
            ? [{ text: "公式を当てはめて計算する。", math: f.example.math }]
            : [],
          answer: f.example.answer,
          related: [f.id],
          isExample: true,
          sourceFormulaId: f.id
        });
      }
    }
    return out;
  }

  function render(container, ctx) {
    const { catalog, appState, snapshot, normalizeSearch, renderMath, openDetail, jumpToUnit } = ctx;
    const C = globalThis.FormulaCurriculum;
    const VS = globalThis.VisibilitySettings;

    container.innerHTML = "";
    const panel = document.createElement("div");
    panel.className = "tool-panel";

    // サブタブ切替（単元表 / 問題演習）
    const topBar = document.createElement("div");
    topBar.className = "tool-toolbar";

    const seg = document.createElement("div");
    seg.className = "segmented";
    seg.setAttribute("role", "group");
    seg.setAttribute("aria-label", "入試対策モード");

    const sylBtn = document.createElement("button");
    sylBtn.type = "button";
    sylBtn.className = "seg-btn";
    sylBtn.textContent = "単元表";
    sylBtn.setAttribute("aria-pressed", String(planState.tab === "syllabus"));
    sylBtn.addEventListener("click", () => {
      planState.tab = "syllabus";
      render(container, ctx);
    });

    const pracBtn = document.createElement("button");
    pracBtn.type = "button";
    pracBtn.className = "seg-btn";
    pracBtn.textContent = "問題演習";
    pracBtn.setAttribute("aria-pressed", String(planState.tab === "practice"));
    pracBtn.addEventListener("click", () => {
      planState.tab = "practice";
      render(container, ctx);
    });

    seg.append(sylBtn, pracBtn);
    topBar.appendChild(seg);

    const examCount = (globalThis.FormulaExamQuestions || []).length;
    const exampleCount = catalog.formulas.filter((f) => f.example && f.example.question).length;
    const infoChip = document.createElement("span");
    infoChip.className = "stat-chip";
    infoChip.textContent = `入試演習 ${examCount}問 ／ 公式ごとの例題 ${exampleCount}問`;
    topBar.appendChild(infoChip);

    panel.appendChild(topBar);

    const originalNote = document.createElement("p");
    originalNote.className = "plan-original-note";
    originalNote.textContent = "入試演習・例題はすべてオリジナルの問題で、実際の入試問題の転載ではない";
    panel.appendChild(originalNote);

    if (planState.tab === "syllabus") {
      renderSyllabus(panel, ctx);
    } else {
      renderPractice(panel, ctx);
    }

    container.appendChild(panel);
    notifyStudyActivityChange();
  }

  // 学習モード（集中表示）の切替判定のため、表示モードが変わったことを本体へ知らせる
  function notifyStudyActivityChange() {
    try {
      document.dispatchEvent(new CustomEvent("study-activity-change"));
    } catch {
      // ignore
    }
  }

  function renderSyllabus(panel, ctx) {
    const { catalog, appState, snapshot, normalizeSearch, jumpToUnit } = ctx;
    const C = globalThis.FormulaCurriculum;
    const VS = globalThis.VisibilitySettings;

    const searchTokens = normalizeSearch(appState.search).trim().split(/\s+/).filter(Boolean);
    const expandedCourses = C.expandCourseFilter(appState.course);

    const visibleBlocks = [];
    for (const block of C.examSyllabus) {
      if (appState.subject !== "all" && block.subject !== appState.subject) continue;
      if (expandedCourses && !expandedCourses.includes(block.course)) continue;

      const courseLabel = C.getCourseLabel(block.course);
      const rows = [];

      for (const unitName of block.units) {
        const allFormulas = catalog.formulas.filter((f) => f.subject === block.subject && C.resolveCourse(f) === block.course && C.resolveUnit(f) === unitName);
        const allTerms = catalog.terms.filter((t) => t.subject === block.subject && C.resolveCourse(t) === block.course && C.resolveUnit(t) === unitName);
        const allExams = (globalThis.FormulaExamQuestions || []).filter((q) => q.subject === block.subject && q.course === block.course && q.unit === unitName);

        const visFormulas = allFormulas.filter((f) => VS.isEntryVisible(f, snapshot));
        const visTerms = allTerms.filter((t) => VS.isEntryVisible(t, snapshot));
        const courseMeta = C.courses[block.course];
        const visExams = allExams.filter((q) => VS.isEntryVisible({
          id: q.id,
          subject: q.subject,
          level: courseMeta ? courseMeta.level : "high",
          course: q.course,
          grade: q.grade,
          unit: q.unit,
          year: q.year
        }, snapshot));

        if (searchTokens.length > 0) {
          const hay = normalizeSearch([
            courseLabel,
            unitName,
            ...visFormulas.map((f) => f.title),
            ...visTerms.map((t) => t.title),
            ...visExams.map((q) => q.title)
          ].join(" "));
          let matched = true;
          for (const tk of searchTokens) {
            if (!hay.includes(tk)) { matched = false; break; }
          }
          if (!matched) continue;
        }

        rows.push({
          unitName,
          totalRecorded: allFormulas.length + allTerms.length + allExams.length,
          visFormulas,
          visTerms,
          visExams
        });
      }

      if (rows.length > 0) {
        visibleBlocks.push({ ...block, courseLabel, rows });
      }
    }

    if (visibleBlocks.length === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = "条件に一致する入試単元がありません。教科・科目・検索条件を確認してください。";
      panel.appendChild(empty);
      return;
    }

    if (planState.openCourses === null) {
      planState.openCourses = new Set([visibleBlocks[0].course]);
    }

    for (const block of visibleBlocks) {
      const details = document.createElement("details");
      details.className = "chapter-details";
      const shouldOpen = searchTokens.length > 0 || planState.openCourses.has(block.course);
      if (shouldOpen) details.open = true;
      details.addEventListener("toggle", () => {
        if (searchTokens.length === 0) {
          if (details.open) planState.openCourses.add(block.course);
          else planState.openCourses.delete(block.course);
        }
      });

      const summary = document.createElement("summary");
      summary.className = "chapter-summary";
      const totalF = block.rows.reduce((acc, r) => acc + r.visFormulas.length, 0);
      const totalT = block.rows.reduce((acc, r) => acc + r.visTerms.length, 0);
      const totalE = block.rows.reduce((acc, r) => acc + r.visExams.length, 0);
      const headingLabel = appState.subject === "all"
        ? `${block.courseLabel}（${C.subjects[block.subject].label}）`
        : block.courseLabel;
      summary.innerHTML = `
        <span class="chapter-summary-left">${headingLabel}</span>
        <span class="group-count-badge">公式 ${totalF} ／ 用語 ${totalT} ／ 演習 ${totalE}</span>
      `;
      details.appendChild(summary);

      const body = document.createElement("div");
      body.className = "chapter-body";
      const wrap = document.createElement("div");
      wrap.className = "exam-table-wrap";
      const table = document.createElement("table");
      table.className = "exam-table";
      table.innerHTML = `
        <thead>
          <tr>
            <th>単元</th>
            <th>公式</th>
            <th>用語</th>
            <th>入試演習</th>
          </tr>
        </thead>
      `;
      const tbody = document.createElement("tbody");

      for (const r of block.rows) {
        const tr = document.createElement("tr");
        const tdUnit = document.createElement("td");
        tdUnit.style.fontWeight = "600";
        tdUnit.textContent = r.unitName;

        const tdF = document.createElement("td");
        const tdT = document.createElement("td");
        const tdE = document.createElement("td");

        if (r.totalRecorded === 0) {
          tdF.colSpan = 3;
          tdF.style.color = "var(--dim)";
          tdF.textContent = "未収録";
          tr.append(tdUnit, tdF);
          tbody.appendChild(tr);
          continue;
        }

        if (r.visFormulas.length + r.visTerms.length + r.visExams.length === 0) {
          tdF.colSpan = 3;
          tdF.style.color = "var(--muted)";
          tdF.textContent = "表示設定に該当する項目なし";
          tr.append(tdUnit, tdF);
          tbody.appendChild(tr);
          continue;
        }

        if (r.visFormulas.length > 0) {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "link-pill";
          btn.textContent = `${r.unitName} ${r.visFormulas.length}件`;
          btn.addEventListener("click", () => jumpToUnit("formulas", block.subject, block.course, r.unitName));
          tdF.appendChild(btn);
        } else {
          tdF.style.color = "var(--dim)";
          tdF.textContent = "—";
        }

        if (r.visTerms.length > 0) {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "link-pill";
          btn.textContent = `${r.unitName}の用語 ${r.visTerms.length}件`;
          btn.addEventListener("click", () => jumpToUnit("terms", block.subject, block.course, r.unitName));
          tdT.appendChild(btn);
        } else {
          tdT.style.color = "var(--dim)";
          tdT.textContent = "—";
        }

        if (r.visExams.length > 0) {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "link-pill";
          btn.textContent = `演習 ${r.visExams.length}問 →`;
          btn.addEventListener("click", () => {
            planState.tab = "practice";
            planState.sourceType = "exam";
            planState.selectedProblemId = r.visExams[0].id;
            render(panel.parentElement, ctx);
          });
          tdE.appendChild(btn);
        } else {
          tdE.style.color = "var(--dim)";
          tdE.textContent = "—";
        }
        tr.append(tdUnit, tdF, tdT, tdE);
        tbody.appendChild(tr);
      }

      table.appendChild(tbody);
      wrap.appendChild(table);
      body.appendChild(wrap);
      details.appendChild(body);
      panel.appendChild(details);
    }
  }

  function renderPractice(panel, ctx) {
    const { catalog, appState, snapshot, normalizeSearch, renderMath, openDetail } = ctx;
    const C = globalThis.FormulaCurriculum;
    const VS = globalThis.VisibilitySettings;

    const solvedSet = VS.readPracticeSolved();
    const expandedCourses = C.expandCourseFilter(appState.course);
    const searchTokens = normalizeSearch(appState.search).trim().split(/\s+/).filter(Boolean);

    const allVisibleProblems = buildAllProblems(catalog, snapshot).filter((p) => {
      if (appState.subject !== "all" && p.subject !== appState.subject) return false;
      if (expandedCourses && !expandedCourses.includes(p.course)) return false;
      if (searchTokens.length > 0) {
        const hay = normalizeSearch(`${p.title} ${p.unit} ${C.getCourseLabel(p.course)} ${p.question} ${p.answer || ""}`);
        for (const tk of searchTokens) {
          if (!hay.includes(tk)) return false;
        }
      }
      return true;
    });

    // 進度表示の母数 N は「未完了だけに絞る前」の件数
    const totalN = allVisibleProblems.length;
    const solvedInScope = allVisibleProblems.filter((p) => solvedSet.has(p.id)).length;

    const displayList = planState.unsolvedOnly
      ? allVisibleProblems.filter((p) => !solvedSet.has(p.id))
      : allVisibleProblems;

    // 演習コントロール＆問題セレクターを1つのコンパクトなパネルに統合
    const ctrl = document.createElement("div");
    ctrl.className = "tool-toolbar practice-toolbar-compact";

    const ctrlTop = document.createElement("div");
    ctrlTop.className = "practice-toolbar-row";

    const srcSeg = document.createElement("div");
    srcSeg.className = "segmented";
    const examSrcBtn = document.createElement("button");
    examSrcBtn.type = "button";
    examSrcBtn.className = "seg-btn";
    examSrcBtn.textContent = "入試演習";
    examSrcBtn.setAttribute("aria-pressed", String(planState.sourceType === "exam"));
    examSrcBtn.addEventListener("click", () => {
      planState.sourceType = "exam";
      planState.selectedProblemId = null;
      render(panel.parentElement, ctx);
    });

    const exSrcBtn = document.createElement("button");
    exSrcBtn.type = "button";
    exSrcBtn.className = "seg-btn";
    exSrcBtn.textContent = "公式ごとの例題";
    exSrcBtn.setAttribute("aria-pressed", String(planState.sourceType === "examples"));
    exSrcBtn.addEventListener("click", () => {
      planState.sourceType = "examples";
      planState.selectedProblemId = null;
      render(panel.parentElement, ctx);
    });
    srcSeg.append(examSrcBtn, exSrcBtn);

    const unsolvedLabel = document.createElement("label");
    unsolvedLabel.className = "checkbox-pill practice-unsolved-toggle";
    const unsolvedCb = document.createElement("input");
    unsolvedCb.type = "checkbox";
    unsolvedCb.checked = planState.unsolvedOnly;
    unsolvedCb.addEventListener("change", () => {
      planState.unsolvedOnly = unsolvedCb.checked;
      render(panel.parentElement, ctx);
    });
    unsolvedLabel.append(unsolvedCb, document.createTextNode("未解答のみ"));

    const progress = document.createElement("span");
    progress.className = "stat-chip";
    progress.setAttribute("role", "status");
    progress.innerHTML = `解けた <strong>${solvedInScope}</strong> / ${totalN}問`;

    ctrlTop.append(srcSeg, unsolvedLabel, progress);
    ctrl.appendChild(ctrlTop);

    if (displayList.length === 0) {
      panel.appendChild(ctrl);
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = planState.unsolvedOnly && totalN > 0
        ? "この条件の問題はすべて「解けた」と記録済みです。「未解答のみ」を外すか条件を変更してください。"
        : "条件に一致する演習問題がありません。教科・科目・表示設定や検索語を変更してください。";
      panel.appendChild(empty);
      return;
    }

    if (!displayList.some((p) => p.id === planState.selectedProblemId)) {
      planState.selectedProblemId = displayList[0].id;
    }
    const idx = displayList.findIndex((p) => p.id === planState.selectedProblemId);
    const problem = displayList[idx];
    const isSolved = solvedSet.has(problem.id);

    const selLabel = document.createElement("label");
    selLabel.className = "practice-select-row";
    selLabel.innerHTML = `<span class="filter-label" style="white-space:nowrap">問題</span>`;
    const sel = document.createElement("select");
    sel.className = "select-input";
    sel.id = "practice-problem-select";
    displayList.forEach((p, i) => {
      const o = document.createElement("option");
      o.value = p.id;
      const mark = solvedSet.has(p.id) ? "✓ " : "";
      o.textContent = `${mark}${i + 1}. [${C.getCourseLabel(p.course)}] ${p.title}`;
      o.selected = p.id === problem.id;
      sel.appendChild(o);
    });
    sel.addEventListener("change", () => {
      planState.selectedProblemId = sel.value;
      render(panel.parentElement, ctx);
    });
    selLabel.appendChild(sel);
    ctrl.appendChild(selLabel);
    panel.appendChild(ctrl);

    const goToOffset = (delta) => {
      if (displayList.length <= 1) return;
      const container = panel.parentElement; // パネルは描画後に親へ追加されるため、押した時点で取得する
      if (!container) return;
      planState.selectedProblemId = displayList[(idx + delta + displayList.length) % displayList.length].id;
      render(container, ctx);
      // 解説を読むために下へスクロールしていても、次の問題は先頭から表示する
      const cardEl = container.querySelector(".practice-card");
      if (cardEl && cardEl.getBoundingClientRect().top < 64) cardEl.scrollIntoView({ block: "start" });
    };

    // 問題カード本体
    const card = document.createElement("article");
    card.className = "practice-card";

    const badges = document.createElement("div");
    badges.className = "card-badges";
    badges.innerHTML = `
      <span class="badge badge-${problem.subject}">${C.subjects[problem.subject].label}</span>
      <span class="badge">${C.getCourseLabel(problem.course)}</span>
      <span class="badge">${problem.unit}</span>
      <span class="badge ${problem.difficulty === "advanced" ? "badge-advanced" : ""}">${problem.difficulty === "advanced" ? "発展" : "標準"}</span>
      ${isSolved ? `<span class="badge badge-term">解けた</span>` : ""}
    `;
    card.appendChild(badges);

    const title = document.createElement("h2");
    title.className = "detail-heading";
    title.style.fontSize = "18px";
    title.textContent = problem.title;
    card.appendChild(title);

    const qText = document.createElement("p");
    qText.className = "practice-question";
    qText.textContent = problem.question;
    card.appendChild(qText);

    if (problem.givenMath) {
      const mBox = document.createElement("div");
      mBox.className = "step-math formula-scroll";
      mBox.innerHTML = renderMath(problem.givenMath, true);
      card.appendChild(mBox);
    }

    // 解答と途中式（折りたたみ）
    const ansDetails = document.createElement("details");
    ansDetails.className = "sub-details";
    const ansSummary = document.createElement("summary");
    ansSummary.textContent = "解答と途中式を表示";
    const ansBody = document.createElement("div");
    ansBody.className = "sub-details-body";

    if (Array.isArray(problem.steps) && problem.steps.length > 0) {
      const ol = document.createElement("ol");
      ol.className = "step-list";
      for (const st of problem.steps) {
        const li = document.createElement("li");
        li.className = "step-item";
        const t = document.createElement("div");
        t.textContent = st.text;
        li.appendChild(t);
        if (st.math) {
          const sm = document.createElement("div");
          sm.className = "step-math formula-scroll";
          sm.innerHTML = renderMath(st.math, true);
          li.appendChild(sm);
        }
        ol.appendChild(li);
      }
      ansBody.appendChild(ol);
    }

    const finalAns = document.createElement("p");
    finalAns.style.margin = "12px 0 0";
    finalAns.style.fontWeight = "700";
    finalAns.style.color = "var(--accent)";
    finalAns.textContent = `答え：${problem.answer}`;
    ansBody.appendChild(finalAns);

    ansDetails.append(ansSummary, ansBody);
    card.appendChild(ansDetails);

    // 関連公式（表示許可されたものだけ）
    const relFormulas = (problem.related || [])
      .map((id) => catalog.byId.get(id))
      .filter((entry) => entry && VS.isEntryVisible(entry, snapshot));

    if (relFormulas.length > 0) {
      const relWrap = document.createElement("div");
      const relTitle = document.createElement("div");
      relTitle.className = "filter-label";
      relTitle.style.marginBottom = "6px";
      relTitle.textContent = "関連する公式・教材";
      const relList = document.createElement("div");
      relList.className = "related-list";
      for (const rf of relFormulas) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "subunit-item-btn";
        b.textContent = rf.title;
        b.addEventListener("click", () => openDetail(rf.id));
        relList.appendChild(b);
      }
      relWrap.append(relTitle, relList);
      card.appendChild(relWrap);
    }

    // 自己評価と前後の移動は、問題や解説の長さに関係なく画面下の同じ位置に固定
    const bar = document.createElement("div");
    bar.className = "study-action-bar";

    const prevBtn = document.createElement("button");
    prevBtn.type = "button";
    prevBtn.className = "btn study-action-side";
    prevBtn.id = "practice-prev-btn";
    prevBtn.textContent = "← 前";
    prevBtn.setAttribute("aria-label", "前の問題");
    prevBtn.disabled = displayList.length <= 1;
    prevBtn.addEventListener("click", () => goToOffset(-1));

    const markBtn = document.createElement("button");
    markBtn.type = "button";
    markBtn.id = "practice-toggle-solved";
    markBtn.className = (isSolved ? "btn btn-ghost" : "btn btn-accent") + " study-action-main";
    markBtn.textContent = isSolved ? "解けた印を外す" : "解けたと記録";
    markBtn.addEventListener("click", () => {
      VS.setPracticeSolved(problem.id, !isSolved);
      render(panel.parentElement, ctx);
    });

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "btn study-action-side";
    nextBtn.id = "practice-next-btn";
    nextBtn.textContent = "次 →";
    nextBtn.setAttribute("aria-label", "次の問題");
    nextBtn.disabled = displayList.length <= 1;
    nextBtn.addEventListener("click", () => goToOffset(1));

    const posLabel = document.createElement("span");
    posLabel.className = "study-action-progress";
    posLabel.textContent = `${idx + 1} / ${displayList.length}`;

    bar.append(prevBtn, posLabel, markBtn, nextBtn);
    card.appendChild(bar);
    panel.appendChild(card);
  }

  globalThis.StudyPlan = {
    render,
    setTab: (t) => { planState.tab = t; },
    getState: () => ({ ...planState })
  };
}

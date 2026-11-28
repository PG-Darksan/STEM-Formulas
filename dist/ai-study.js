"use strict";
{
  const SERVICES = [
    { name: "ChatGPT", url: "https://chatgpt.com/" },
    { name: "Gemini", url: "https://gemini.google.com/" },
    { name: "Claude", url: "https://claude.ai/" }
  ];

  // ページ内保持状態（リロードで初期化、localStorageには永続保存しない）
  const formState = {
    mode: "practice", // "practice" | "question"
    topic: "",
    range: "数学",
    difficulty: "標準",
    count: 3,
    extra: "",
    output: "",
    sourceEntryTitle: null,
    sourceEntrySummary: null,
    lastOpenedTopic: null
  };

  function buildPromptText() {
    const topic = formState.topic.trim();
    if (!topic) return "";

    const range = formState.range.trim() || "指定なし";
    const extra = formState.extra.trim();
    const lines = [];

    if (formState.mode === "practice") {
      lines.push("日本語で練習問題を作成してください。");
      lines.push(`【学習テーマ】${topic}`);
      lines.push(`【学習範囲】${range}`);
      lines.push(`【難易度】${formState.difficulty}`);
      lines.push(`【問題数】${formState.count}問`);
      if (extra) {
        lines.push(`【出題形式・条件】${extra}`);
      }
      lines.push("最初にすべての問題文だけを提示し、その後に各問題の解答と詳しい途中式・考え方を示してください。");
    } else {
      lines.push("日本語でわかりやすく解説してください。");
      lines.push(`【学習テーマ】${topic}`);
      lines.push(`【学習範囲】${range}`);
      if (formState.sourceEntryTitle && topic === formState.sourceEntryTitle && formState.sourceEntrySummary) {
        lines.push(`【教材の概要】${formState.sourceEntrySummary}`);
      }
      if (extra) {
        lines.push(`【質問内容】${extra}`);
      } else {
        lines.push("【質問内容】この公式・概念の意味と、どのような問題で使うのかを説明してください。");
      }
      lines.push("成立するための前提条件、記号の意味、具体的な計算例と途中式を含めて説明してください。");
    }

    return lines.join("\n");
  }

  function openExternalService(event, url) {
    // 修飾キーなし通常左クリックかつ条件を満たす場合のみ右半分ウィンドウ要求
    const unmodifiedLeft = event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey;
    const availW = window.screen && window.screen.availWidth ? window.screen.availWidth : 0;
    const availH = window.screen && window.screen.availHeight ? window.screen.availHeight : 760;
    const availLeft = window.screen && typeof window.screen.availLeft === "number" ? window.screen.availLeft : 0;
    const availTop = window.screen && typeof window.screen.availTop === "number" ? window.screen.availTop : 0;

    if (!unmodifiedLeft || availW < 960 || window.innerWidth < 420) {
      return; // 通常の外部リンク遷移に任せる
    }

    event.preventDefault();
    const halfW = Math.floor(availW / 2);
    const left = availLeft + (availW - halfW);
    const features = `popup=yes,width=${halfW},height=${availH},left=${left},top=${availTop},noopener,noreferrer`;
    const win = window.open(url, "stem_formulas_ai_window", features);
    if (win) {
      const leftWidth = availW - halfW;
      if (leftWidth >= 420 && window.innerWidth - leftWidth > 70) {
        const shell = document.getElementById("app-shell");
        const bar = document.getElementById("width-restore-bar");
        if (shell) {
          shell.style.maxWidth = `${leftWidth}px`;
          shell.classList.add("narrow-split");
        }
        if (bar) bar.hidden = false;
      }
    } else {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  }

  function restoreAppWidth() {
    const shell = document.getElementById("app-shell");
    const bar = document.getElementById("width-restore-bar");
    if (shell) {
      shell.style.maxWidth = "";
      shell.classList.remove("narrow-split");
    }
    if (bar) bar.hidden = true;
  }

  function openDialog(options) {
    const dialog = document.getElementById("ai-dialog");
    const body = document.getElementById("ai-dialog-body");
    if (!dialog || !body) return;

    const opts = options || {};
    const incomingRange = opts.range || "数学";
    formState.range = incomingRange;

    if (opts.entry) {
      // 教材詳細の「この項目をAIに質問」から開いた場合
      const newTopic = opts.entry.title;
      formState.sourceEntryTitle = opts.entry.title;
      formState.sourceEntrySummary = opts.entry.summary || "";
      if (formState.lastOpenedTopic !== newTopic) {
        formState.mode = "question";
        formState.topic = newTopic;
        formState.extra = "";
        formState.output = buildPromptText();
        formState.lastOpenedTopic = newTopic;
      }
    } else if (opts.presetTopic) {
      // 色の暗記・半反応式などから開いた場合
      if (formState.lastOpenedTopic !== opts.presetTopic) {
        formState.topic = opts.presetTopic;
        formState.sourceEntryTitle = null;
        formState.sourceEntrySummary = null;
        formState.lastOpenedTopic = opts.presetTopic;
        formState.output = buildPromptText();
      }
    } else {
      // ナビゲーションの「AI学習」から開いた場合
      formState.sourceEntryTitle = null;
      formState.sourceEntrySummary = null;
      if (formState.lastOpenedTopic === null) {
        formState.mode = "practice";
        formState.topic = "";
        formState.output = "";
        formState.lastOpenedTopic = "";
      }
    }

    renderForm(body);
    if (!dialog.open) {
      dialog.showModal();
    }
  }

  function renderForm(container) {
    container.innerHTML = "";
    const wrap = document.createElement("div");
    wrap.className = "form-grid";

    const intro = document.createElement("p");
    intro.className = "detail-summary";
    intro.textContent = "端末内で日本語の依頼文を組み立てます。外部AIの公式ページを開き、ご自身のアカウントで貼り付けて利用してください。APIキーの入力や依頼文の永続保存は行いません。";
    wrap.appendChild(intro);

    // モード切替
    const modeRow = document.createElement("div");
    modeRow.className = "segmented";
    modeRow.setAttribute("role", "group");
    modeRow.setAttribute("aria-label", "AI学習モード");

    const practiceBtn = document.createElement("button");
    practiceBtn.type = "button";
    practiceBtn.className = "seg-btn";
    practiceBtn.textContent = "練習問題を作る";
    practiceBtn.setAttribute("aria-pressed", String(formState.mode === "practice"));
    practiceBtn.addEventListener("click", () => {
      formState.mode = "practice";
      renderForm(container);
    });

    const questionBtn = document.createElement("button");
    questionBtn.type = "button";
    questionBtn.className = "seg-btn";
    questionBtn.textContent = "質問する";
    questionBtn.setAttribute("aria-pressed", String(formState.mode === "question"));
    questionBtn.addEventListener("click", () => {
      formState.mode = "question";
      renderForm(container);
    });

    modeRow.append(practiceBtn, questionBtn);
    wrap.appendChild(modeRow);

    // 学習テーマ
    const topicLabel = document.createElement("label");
    topicLabel.className = "form-label";
    topicLabel.textContent = "学習テーマ（必須・160文字以内）";
    const topicInput = document.createElement("input");
    topicInput.type = "text";
    topicInput.className = "text-input";
    topicInput.id = "ai-topic-input";
    topicInput.maxLength = 160;
    topicInput.placeholder = "例：一次不定方程式、面積の1/6公式、気体の状態方程式";
    topicInput.value = formState.topic;
    topicInput.addEventListener("input", () => {
      formState.topic = topicInput.value;
      formState.lastOpenedTopic = topicInput.value.trim();
    });
    topicLabel.appendChild(topicInput);
    wrap.appendChild(topicLabel);

    // 学習範囲
    const rangeLabel = document.createElement("label");
    rangeLabel.className = "form-label";
    rangeLabel.textContent = "教科・学習範囲";
    const rangeInput = document.createElement("input");
    rangeInput.type = "text";
    rangeInput.className = "text-input";
    rangeInput.id = "ai-range-input";
    rangeInput.value = formState.range;
    rangeInput.addEventListener("input", () => {
      formState.range = rangeInput.value;
    });
    rangeLabel.appendChild(rangeInput);
    wrap.appendChild(rangeLabel);

    // 練習問題モード専用の難易度・問題数
    if (formState.mode === "practice") {
      const row2 = document.createElement("div");
      row2.className = "form-row-2";

      const diffLabel = document.createElement("label");
      diffLabel.className = "form-label";
      diffLabel.textContent = "難易度";
      const diffSelect = document.createElement("select");
      diffSelect.className = "select-input";
      diffSelect.id = "ai-difficulty-select";
      for (const d of ["基礎", "標準", "発展"]) {
        const opt = document.createElement("option");
        opt.value = d;
        opt.textContent = d;
        opt.selected = formState.difficulty === d;
        diffSelect.appendChild(opt);
      }
      diffSelect.addEventListener("change", () => {
        formState.difficulty = diffSelect.value;
      });
      diffLabel.appendChild(diffSelect);

      const countLabel = document.createElement("label");
      countLabel.className = "form-label";
      countLabel.textContent = "問題数（1〜10）";
      const countInput = document.createElement("input");
      countInput.type = "number";
      countInput.className = "text-input";
      countInput.id = "ai-count-input";
      countInput.min = "1";
      countInput.max = "10";
      countInput.step = "1";
      countInput.value = String(formState.count);
      countInput.addEventListener("input", () => {
        const n = parseInt(countInput.value, 10);
        if (!Number.isNaN(n)) {
          formState.count = Math.min(10, Math.max(1, n));
        }
      });
      countLabel.appendChild(countInput);

      row2.append(diffLabel, countLabel);
      wrap.appendChild(row2);
    }

    // 任意入力欄
    const extraLabel = document.createElement("label");
    extraLabel.className = "form-label";
    extraLabel.textContent = formState.mode === "practice"
      ? "出題形式や条件（任意・1,200文字以内）"
      : "聞きたいこと（任意・空欄なら意味と使いどころを説明・1,200文字以内）";
    const extraArea = document.createElement("textarea");
    extraArea.className = "textarea-input";
    extraArea.id = "ai-extra-input";
    extraArea.maxLength = 1200;
    extraArea.style.minHeight = "76px";
    extraArea.placeholder = formState.mode === "practice"
      ? "例：計算ミスしやすいポイントを含めて、最後に検算手順も付けてください"
      : "例：別の公式との使い分けや、符号の決め方で注意する点を教えてください";
    extraArea.value = formState.extra;
    extraArea.addEventListener("input", () => {
      formState.extra = extraArea.value;
    });
    extraLabel.appendChild(extraArea);
    wrap.appendChild(extraLabel);

    const errMsg = document.createElement("p");
    errMsg.className = "form-error";
    errMsg.hidden = true;
    wrap.appendChild(errMsg);

    // 依頼文を作る・コピーボタン
    const actionRow = document.createElement("div");
    actionRow.style.display = "flex";
    actionRow.style.flexWrap = "wrap";
    actionRow.style.gap = "8px";
    actionRow.style.alignItems = "center";

    const buildBtn = document.createElement("button");
    buildBtn.type = "button";
    buildBtn.className = "btn btn-accent";
    buildBtn.id = "ai-build-btn";
    buildBtn.textContent = "依頼文を作る";

    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "btn";
    copyBtn.id = "ai-copy-btn";
    copyBtn.textContent = "依頼文をコピー";

    const copyFeedback = document.createElement("span");
    copyFeedback.className = "detail-summary";
    copyFeedback.setAttribute("role", "status");

    actionRow.append(buildBtn, copyBtn, copyFeedback);
    wrap.appendChild(actionRow);

    // 出力エリア
    const outLabel = document.createElement("label");
    outLabel.className = "form-label";
    outLabel.textContent = "AIに送る文（直接編集できます）";
    const outArea = document.createElement("textarea");
    outArea.className = "textarea-input";
    outArea.id = "ai-output-textarea";
    outArea.style.minHeight = "140px";
    outArea.value = formState.output;
    outArea.addEventListener("input", () => {
      formState.output = outArea.value;
    });
    outLabel.appendChild(outArea);
    wrap.appendChild(outLabel);

    buildBtn.addEventListener("click", () => {
      const trimmed = topicInput.value.trim();
      if (!trimmed) {
        errMsg.textContent = "学習テーマを入力してください。";
        errMsg.hidden = false;
        topicInput.focus();
        return;
      }
      if (trimmed.length > 160) {
        errMsg.textContent = "学習テーマは160文字以内で入力してください。";
        errMsg.hidden = false;
        topicInput.focus();
        return;
      }
      if (formState.mode === "practice") {
        const cntEl = document.getElementById("ai-count-input");
        const cntVal = cntEl ? parseInt(cntEl.value, 10) : formState.count;
        if (Number.isNaN(cntVal) || cntVal < 1 || cntVal > 10) {
          errMsg.textContent = "問題数は1〜10の整数で指定してください。";
          errMsg.hidden = false;
          return;
        }
        formState.count = cntVal;
      }
      errMsg.hidden = true;
      formState.topic = trimmed;
      formState.output = buildPromptText();
      outArea.value = formState.output;
      copyFeedback.textContent = "依頼文を更新しました。";
    });

    copyBtn.addEventListener("click", async () => {
      const text = outArea.value.trim();
      if (!text) {
        copyFeedback.textContent = "先に「依頼文を作る」を押して文面を作成してください。";
        return;
      }
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(outArea.value);
          copyFeedback.textContent = "クリップボードにコピーしました。";
          return;
        }
      } catch {
        // Fallback below
      }
      outArea.focus();
      outArea.select();
      const isMac = /Mac|iPhone|iPad/i.test(navigator.platform || "");
      copyFeedback.textContent = `自動コピーできない環境です。選択済みの文を ${isMac ? "⌘C" : "Ctrl+C"} でコピーしてください。`;
    });

    // 外部AIサービスリンク
    const serviceSection = document.createElement("div");
    serviceSection.className = "detail-section";
    const st = document.createElement("h3");
    st.className = "detail-section-title";
    st.textContent = "外部AIサービスを開く（コピーした依頼文を貼り付けて送信）";
    const sRow = document.createElement("div");
    sRow.className = "ai-services";

    for (const svc of SERVICES) {
      const a = document.createElement("a");
      a.className = "btn";
      a.href = svc.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = `${svc.name} を開く ↗`;
      a.addEventListener("click", (ev) => openExternalService(ev, svc.url));
      sRow.appendChild(a);
    }

    serviceSection.append(st, sRow);
    wrap.appendChild(serviceSection);

    container.appendChild(wrap);
  }

  globalThis.AIStudy = {
    openDialog,
    restoreAppWidth,
    getState: () => ({ ...formState })
  };
}

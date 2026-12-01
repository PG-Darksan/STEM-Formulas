"use strict";
{
  const STORAGE_KEY = "formula-atlas.kobun-vocab.v1";

  const POS_LIST = ["すべて", "形容詞", "形容動詞", "動詞", "敬語", "副詞・連語", "名詞・代名詞"];
  const RANK_LIST = ["すべて", "最重要", "重要", "発展"];

  const uiState = {
    mode: "list", // "list" | "quiz"
    pos: "すべて",
    rank: "すべて",
    status: "all", // "all" | "unlearned" | "review" | "known"
    query: "",
    hideMeanings: false,
    revealedIds: new Set(),
    // Quiz settings & runtime
    quizScope: "all", // "all" | "review" | "最重要" | pos name
    quizDirection: "ja2mod", // "ja2mod" (古語→現代語訳) | "mod2ja" (現代語訳→古語)
    quizCount: 10,
    quizActive: false,
    quizFinished: false,
    quizQuestions: [],
    quizIndex: 0,
    quizSelected: null,
    quizWrongIds: [],
    quizCorrectCount: 0
  };

  function loadProgress() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
    } catch {
      return {};
    }
  }

  function saveProgress(map) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
    } catch {
      // ignore
    }
    if (globalThis.CloudAccount && typeof globalThis.CloudAccount.notifyLocalChange === "function") {
      globalThis.CloudAccount.notifyLocalChange(STORAGE_KEY);
    }
  }

  function setWordStatus(id, status) {
    const map = loadProgress();
    if (status === "known" || status === "review") {
      map[id] = status;
    } else {
      delete map[id];
    }
    saveProgress(map);
    return map;
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function buildQuizQuestions(allWords, pool, count, direction) {
    const picked = shuffle(pool).slice(0, count === 0 ? pool.length : Math.min(count, pool.length));
    return picked.map((target) => {
      // 同じ品詞から誤答候補を優先的に選ぶと実践的
      const samePos = allWords.filter((w) => w.id !== target.id && w.pos === target.pos);
      const others = allWords.filter((w) => w.id !== target.id && w.pos !== target.pos);
      const distractorPool = samePos.length >= 3 ? samePos : [...samePos, ...others];
      const distractors = shuffle(distractorPool).slice(0, 3);
      const choices = shuffle([target, ...distractors]).map((item) => ({
        id: item.id,
        label: direction === "ja2mod" ? item.meanings : `${item.word}${item.kanji && item.kanji !== item.word ? `（${item.kanji}）` : ""}`,
        isCorrect: item.id === target.id
      }));
      return { target, choices, direction };
    });
  }

  function getFilteredWords(allWords, progress) {
    const q = uiState.query.trim().toLowerCase();
    return allWords.filter((w) => {
      if (uiState.pos !== "すべて" && w.pos !== uiState.pos) return false;
      if (uiState.rank !== "すべて" && w.rank !== uiState.rank) return false;
      const st = progress[w.id] || "";
      if (uiState.status === "known" && st !== "known") return false;
      if (uiState.status === "review" && st !== "review") return false;
      if (uiState.status === "unlearned" && st === "known") return false;
      if (q) {
        const hay = `${w.word} ${w.kanji} ${w.meanings} ${w.core} ${w.example} ${w.pos}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function render(container) {
    const allWords = globalThis.KobunVocabData || [];
    const progress = loadProgress();
    const total = allWords.length;
    const knownCount = allWords.filter((w) => progress[w.id] === "known").length;
    const reviewCount = allWords.filter((w) => progress[w.id] === "review").length;
    const pct = total > 0 ? Math.round((knownCount / total) * 100) : 0;

    container.innerHTML = "";
    const wrap = document.createElement("div");
    wrap.className = "kobun-wrap";

    // ヘッダー＆統計＋モード切替
    const header = document.createElement("section");
    header.className = "kobun-hero";
    header.innerHTML = `
      <div class="kobun-hero-top">
        <div>
          <h2 class="kobun-title">古文単語 完全網羅一覧＆4択問題集</h2>
          <p class="kobun-sub">中学〜大学入試必出の重要古語 <strong>${total}語</strong>（形容詞・形容動詞・動詞・敬語・副詞/呼応・重要名詞）を、核イメージ・例文・4択演習で総整理。</p>
        </div>
        <div class="kobun-mode-switch" role="tablist" aria-label="古文単語モード">
          <button type="button" class="kobun-mode-btn" data-kv-mode="list" aria-pressed="${uiState.mode === "list"}">単語一覧・暗記</button>
          <button type="button" class="kobun-mode-btn" data-kv-mode="quiz" aria-pressed="${uiState.mode === "quiz"}">4択問題集</button>
        </div>
      </div>
      <div class="kobun-stats">
        <div class="kobun-stat-pill"><span>習得済み</span><strong>${knownCount} / ${total}</strong>（${pct}%）</div>
        <div class="kobun-stat-pill is-review"><span>復習マーク</span><strong>${reviewCount}語</strong></div>
        <div class="kobun-progress-track" aria-hidden="true"><div class="kobun-progress-fill" style="width:${pct}%"></div></div>
      </div>
    `;
    header.querySelectorAll("[data-kv-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        uiState.mode = btn.dataset.kvMode;
        render(container);
      });
    });
    wrap.appendChild(header);

    if (uiState.mode === "list") {
      renderListMode(wrap, container, allWords, progress);
    } else {
      renderQuizMode(wrap, container, allWords, progress);
    }

    container.appendChild(wrap);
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

  function renderListMode(wrap, container, allWords, progress) {
    const controls = document.createElement("section");
    controls.className = "kobun-controls";

    // 検索＋暗記シートボタン
    const topRow = document.createElement("div");
    topRow.className = "kobun-control-row";
    topRow.innerHTML = `
      <input type="search" class="kobun-search" id="kobun-search-input" placeholder="古語・漢字・現代語訳・語源で検索..." value="${escapeHtml(uiState.query)}">
      <button type="button" class="btn btn-sm ${uiState.hideMeanings ? "btn-primary" : "btn-ghost"}" id="kobun-hide-btn">
        ${uiState.hideMeanings ? "現代語訳を表示する" : "現代語訳を隠す（暗記シート）"}
      </button>
    `;
    const searchInput = topRow.querySelector("#kobun-search-input");
    searchInput.addEventListener("input", (e) => {
      uiState.query = e.target.value;
      const pos = e.target.selectionStart;
      render(container);
      const next = container.querySelector("#kobun-search-input");
      if (next) {
        next.focus();
        if (typeof pos === "number") next.setSelectionRange(pos, pos);
      }
    });
    topRow.querySelector("#kobun-hide-btn").addEventListener("click", () => {
      uiState.hideMeanings = !uiState.hideMeanings;
      uiState.revealedIds.clear();
      render(container);
    });
    controls.appendChild(topRow);

    // 品詞フィルタ
    const posRow = document.createElement("div");
    posRow.className = "kobun-chip-row";
    for (const p of POS_LIST) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "kobun-chip";
      const cnt = p === "すべて" ? allWords.length : allWords.filter((w) => w.pos === p).length;
      b.textContent = `${p} (${cnt})`;
      b.setAttribute("aria-pressed", String(uiState.pos === p));
      b.addEventListener("click", () => {
        uiState.pos = p;
        render(container);
      });
      posRow.appendChild(b);
    }
    controls.appendChild(posRow);

    // 重要度＋学習状態フィルタ
    const subRow = document.createElement("div");
    subRow.className = "kobun-chip-row";
    for (const r of RANK_LIST) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "kobun-chip is-sub";
      b.textContent = r === "すべて" ? "重要度：すべて" : r;
      b.setAttribute("aria-pressed", String(uiState.rank === r));
      b.addEventListener("click", () => {
        uiState.rank = r;
        render(container);
      });
      subRow.appendChild(b);
    }
    const statusItems = [
      ["all", "状態：すべて"],
      ["unlearned", "未習得のみ"],
      ["review", "復習のみ"],
      ["known", "習得済み"]
    ];
    for (const [k, label] of statusItems) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "kobun-chip is-status";
      b.textContent = label;
      b.setAttribute("aria-pressed", String(uiState.status === k));
      b.addEventListener("click", () => {
        uiState.status = k;
        render(container);
      });
      subRow.appendChild(b);
    }
    controls.appendChild(subRow);
    wrap.appendChild(controls);

    const filtered = getFilteredWords(allWords, progress);

    const countInfo = document.createElement("div");
    countInfo.className = "kobun-result-meta";
    countInfo.textContent = `${filtered.length} 語を表示中`;
    wrap.appendChild(countInfo);

    if (filtered.length === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = "条件に一致する古文単語がありません。フィルタや検索語を変更してください。";
      wrap.appendChild(empty);
      return;
    }

    const grid = document.createElement("div");
    grid.className = "kobun-grid";

    for (const w of filtered) {
      const st = progress[w.id] || "";
      const isHidden = uiState.hideMeanings && !uiState.revealedIds.has(w.id);

      const card = document.createElement("article");
      card.className = `kobun-card${st === "known" ? " is-known" : st === "review" ? " is-review" : ""}`;
      card.innerHTML = `
        <div class="kobun-card-head">
          <div class="kobun-badges">
            <span class="badge badge-japanese">${escapeHtml(w.pos)}</span>
            <span class="badge ${w.rank === "最重要" ? "badge-advanced" : ""}">${escapeHtml(w.rank)}</span>
          </div>
          <div class="kobun-card-actions">
            <button type="button" class="kv-mark-btn ${st === "known" ? "is-active-known" : ""}" data-act="known" title="覚えた">✓</button>
            <button type="button" class="kv-mark-btn ${st === "review" ? "is-active-review" : ""}" data-act="review" title="復習が必要">!</button>
          </div>
        </div>
        <div class="kobun-word-row">
          <span class="kobun-word">${escapeHtml(w.word)}</span>
          ${w.kanji && w.kanji !== w.word ? `<span class="kobun-kanji">【${escapeHtml(w.kanji)}】</span>` : ""}
        </div>
        <div class="kobun-meaning-box ${isHidden ? "is-masked" : ""}" data-reveal="1">
          ${isHidden ? '<span class="kobun-mask-hint">タップして現代語訳を表示</span>' : escapeHtml(w.meanings)}
        </div>
        <p class="kobun-core"><strong>核・覚え方：</strong>${escapeHtml(w.core)}</p>
        <p class="kobun-example"><strong>例：</strong>${escapeHtml(w.example)}</p>
      `;

      card.querySelector('[data-act="known"]').addEventListener("click", () => {
        setWordStatus(w.id, st === "known" ? "" : "known");
        render(container);
      });
      card.querySelector('[data-act="review"]').addEventListener("click", () => {
        setWordStatus(w.id, st === "review" ? "" : "review");
        render(container);
      });
      if (uiState.hideMeanings) {
        card.querySelector('[data-reveal="1"]').addEventListener("click", () => {
          if (uiState.revealedIds.has(w.id)) uiState.revealedIds.delete(w.id);
          else uiState.revealedIds.add(w.id);
          render(container);
        });
      }
      grid.appendChild(card);
    }

    wrap.appendChild(grid);
  }

  function renderQuizMode(wrap, container, allWords, progress) {
    if (!uiState.quizActive) {
      const setup = document.createElement("section");
      setup.className = "kobun-quiz-setup";
      const reviewWords = allWords.filter((w) => progress[w.id] === "review");
      const scopes = [
        ["all", `全単語（${allWords.length}語）`],
        ["最重要", `最重要のみ（${allWords.filter((w) => w.rank === "最重要").length}語）`],
        ["review", `復習マークのみ（${reviewWords.length}語）`],
        ...POS_LIST.slice(1).map((p) => [p, `${p}（${allWords.filter((w) => w.pos === p).length}語）`])
      ];

      setup.innerHTML = `
        <h3 class="kobun-quiz-heading">4択問題集の条件を選択</h3>
        <div class="kobun-setup-group">
          <div class="kobun-setup-label">出題範囲</div>
          <div class="kobun-chip-row" id="kv-scope-row"></div>
        </div>
        <div class="kobun-setup-group">
          <div class="kobun-setup-label">出題形式</div>
          <div class="kobun-chip-row" id="kv-dir-row"></div>
        </div>
        <div class="kobun-setup-group">
          <div class="kobun-setup-label">問題数</div>
          <div class="kobun-chip-row" id="kv-cnt-row"></div>
        </div>
        <div class="kobun-setup-start">
          <button type="button" class="btn btn-primary" id="kv-start-btn">問題集をスタート</button>
        </div>
      `;

      const scopeRow = setup.querySelector("#kv-scope-row");
      for (const [val, label] of scopes) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "kobun-chip";
        b.textContent = label;
        b.setAttribute("aria-pressed", String(uiState.quizScope === val));
        b.addEventListener("click", () => {
          uiState.quizScope = val;
          render(container);
        });
        scopeRow.appendChild(b);
      }

      const dirRow = setup.querySelector("#kv-dir-row");
      for (const [val, label] of [
        ["ja2mod", "古語 → 現代語訳を答える"],
        ["mod2ja", "現代語訳 → 古語を答える"]
      ]) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "kobun-chip";
        b.textContent = label;
        b.setAttribute("aria-pressed", String(uiState.quizDirection === val));
        b.addEventListener("click", () => {
          uiState.quizDirection = val;
          render(container);
        });
        dirRow.appendChild(b);
      }

      const cntRow = setup.querySelector("#kv-cnt-row");
      for (const [val, label] of [[10, "10問"], [20, "20問"], [30, "30問"], [0, "範囲の全問"]]) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "kobun-chip";
        b.textContent = label;
        b.setAttribute("aria-pressed", String(uiState.quizCount === val));
        b.addEventListener("click", () => {
          uiState.quizCount = val;
          render(container);
        });
        cntRow.appendChild(b);
      }

      setup.querySelector("#kv-start-btn").addEventListener("click", () => {
        let pool = allWords;
        if (uiState.quizScope === "review") {
          pool = allWords.filter((w) => progress[w.id] === "review");
        } else if (uiState.quizScope === "最重要") {
          pool = allWords.filter((w) => w.rank === "最重要");
        } else if (uiState.quizScope !== "all") {
          pool = allWords.filter((w) => w.pos === uiState.quizScope);
        }
        if (pool.length === 0) {
          window.alert("選択した範囲に該当する単語がありません。別の範囲を選んでください。");
          return;
        }
        uiState.quizQuestions = buildQuizQuestions(allWords, pool, uiState.quizCount, uiState.quizDirection);
        uiState.quizIndex = 0;
        uiState.quizSelected = null;
        uiState.quizWrongIds = [];
        uiState.quizCorrectCount = 0;
        uiState.quizActive = true;
        uiState.quizFinished = false;
        render(container);
      });

      wrap.appendChild(setup);
      return;
    }

    if (uiState.quizFinished) {
      const totalQ = uiState.quizQuestions.length;
      const rate = totalQ > 0 ? Math.round((uiState.quizCorrectCount / totalQ) * 100) : 0;
      const res = document.createElement("section");
      res.className = "kobun-quiz-result";
      res.innerHTML = `
        <h3 class="kobun-quiz-heading">演習結果</h3>
        <div class="kobun-result-score">
          <strong>${uiState.quizCorrectCount} / ${totalQ} 問正解</strong>
          <span>（正答率 ${rate}%）</span>
        </div>
        <div class="kobun-result-actions">
          ${uiState.quizWrongIds.length > 0 ? '<button type="button" class="btn btn-primary" id="kv-retry-wrong">間違えた問題だけ再挑戦</button>' : ""}
          <button type="button" class="btn btn-ghost" id="kv-back-setup">条件を変えてもう1回</button>
          <button type="button" class="btn btn-ghost" id="kv-goto-list">単語一覧へ戻る</button>
        </div>
      `;
      if (uiState.quizWrongIds.length > 0) {
        const wrongList = document.createElement("div");
        wrongList.className = "kobun-wrong-list";
        wrongList.innerHTML = `<div class="kobun-setup-label">間違えた単語（自動で復習マークを付けました）</div>`;
        for (const wid of uiState.quizWrongIds) {
          const w = allWords.find((x) => x.id === wid);
          if (!w) continue;
          const row = document.createElement("div");
          row.className = "kobun-wrong-row";
          row.innerHTML = `<strong>${escapeHtml(w.word)}</strong><span>${escapeHtml(w.meanings)}</span>`;
          wrongList.appendChild(row);
        }
        res.appendChild(wrongList);

        res.querySelector("#kv-retry-wrong").addEventListener("click", () => {
          const wrongPool = allWords.filter((w) => uiState.quizWrongIds.includes(w.id));
          uiState.quizQuestions = buildQuizQuestions(allWords, wrongPool, 0, uiState.quizDirection);
          uiState.quizIndex = 0;
          uiState.quizSelected = null;
          uiState.quizWrongIds = [];
          uiState.quizCorrectCount = 0;
          uiState.quizFinished = false;
          render(container);
        });
      }
      res.querySelector("#kv-back-setup").addEventListener("click", () => {
        uiState.quizActive = false;
        uiState.quizFinished = false;
        render(container);
      });
      res.querySelector("#kv-goto-list").addEventListener("click", () => {
        uiState.quizActive = false;
        uiState.quizFinished = false;
        uiState.mode = "list";
        render(container);
      });
      wrap.appendChild(res);
      return;
    }

    // 出題中
    const q = uiState.quizQuestions[uiState.quizIndex];
    const totalQ = uiState.quizQuestions.length;
    const answered = uiState.quizSelected !== null;

    const card = document.createElement("section");
    card.className = "kobun-quiz-card";
    const promptMain =
      q.direction === "ja2mod"
        ? `${escapeHtml(q.target.word)}${q.target.kanji && q.target.kanji !== q.target.word ? ` <span class="kobun-kanji">【${escapeHtml(q.target.kanji)}】</span>` : ""}`
        : escapeHtml(q.target.meanings);

    card.innerHTML = `
      <div class="kobun-quiz-meta">
        <span>第 ${uiState.quizIndex + 1} 問 / ${totalQ} 問</span>
        <span class="badge badge-japanese">${escapeHtml(q.target.pos)}</span>
        <span class="badge ${q.target.rank === "最重要" ? "badge-advanced" : ""}">${escapeHtml(q.target.rank)}</span>
        <span class="kobun-kbd-hint">キー操作: 1〜4で選択 / Enterで次へ</span>
        <button type="button" class="btn btn-ghost btn-sm" id="kv-quit-btn">終了</button>
      </div>
      <div class="kobun-quiz-prompt-label">${q.direction === "ja2mod" ? "この古語の意味として最も適切なものを選べ" : "この意味を表す古語として最も適切なものを選べ"}</div>
      <div class="kobun-quiz-prompt">${promptMain}</div>
      <div class="kobun-choices" id="kv-choices"></div>
    `;

    card.querySelector("#kv-quit-btn").addEventListener("click", () => {
      uiState.quizActive = false;
      render(container);
    });

    const choicesBox = card.querySelector("#kv-choices");
    q.choices.forEach((ch, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "kobun-choice-btn";
      if (answered) {
        if (ch.isCorrect) btn.classList.add("is-correct");
        else if (uiState.quizSelected === idx) btn.classList.add("is-wrong");
      }
      btn.disabled = answered;
      btn.innerHTML = `<span class="kobun-choice-num">${idx + 1}</span><span>${escapeHtml(ch.label)}</span>`;
      btn.addEventListener("click", () => {
        uiState.quizSelected = idx;
        if (ch.isCorrect) {
          uiState.quizCorrectCount++;
          if (progress[q.target.id] !== "known") {
            setWordStatus(q.target.id, "known");
          }
        } else {
          if (!uiState.quizWrongIds.includes(q.target.id)) {
            uiState.quizWrongIds.push(q.target.id);
          }
          setWordStatus(q.target.id, "review");
        }
        render(container);
      });
      choicesBox.appendChild(btn);
    });

    if (answered) {
      const isOk = q.choices[uiState.quizSelected].isCorrect;
      const exp = document.createElement("div");
      exp.className = `kobun-quiz-explain ${isOk ? "is-ok" : "is-ng"}`;
      exp.innerHTML = `
        <div class="kobun-explain-judge">${isOk ? "◎ 正解！（習得済みに記録）" : "✕ 不正解（復習マークに登録）"}</div>
        <p><strong>${escapeHtml(q.target.word)}</strong>（${escapeHtml(q.target.kanji)}）：${escapeHtml(q.target.meanings)}</p>
        <p><strong>核・覚え方：</strong>${escapeHtml(q.target.core)}</p>
        <p><strong>例文：</strong>${escapeHtml(q.target.example)}</p>
      `;
      card.appendChild(exp);
    }

    // 「次の問題へ」は解説の長さに関係なく画面下の同じ位置に固定（解答するまでは押せない）
    const isLast = uiState.quizIndex + 1 >= totalQ;
    const bar = document.createElement("div");
    bar.className = "study-action-bar";
    bar.innerHTML = `
      <span class="study-action-progress">${uiState.quizIndex + 1} / ${totalQ}</span>
      <button type="button" class="btn btn-accent study-action-main" id="kv-next-btn"${answered ? "" : " disabled"}>
        ${answered ? (isLast ? "結果を見る" : "次の問題へ →") : "選択肢を選んでください"}
      </button>
    `;
    bar.querySelector("#kv-next-btn").addEventListener("click", () => {
      if (uiState.quizSelected === null) return;
      if (!isLast) {
        uiState.quizIndex++;
        uiState.quizSelected = null;
      } else {
        uiState.quizFinished = true;
      }
      render(container);
      scrollIntoViewIfAbove(container.querySelector(".kobun-quiz-card, .kobun-quiz-result"));
    });
    card.appendChild(bar);

    wrap.appendChild(card);
  }

  // 解説を読むために下へスクロールしていても、次の問題は先頭から表示する
  function scrollIntoViewIfAbove(el) {
    if (!el) return;
    if (el.getBoundingClientRect().top < 64) {
      el.scrollIntoView({ block: "start" });
    }
  }

  // クイズ中のキーボード操作（1〜4キーで解答、Enter/Spaceで次の問題へ）
  window.addEventListener("keydown", (e) => {
    if (!uiState.quizActive || uiState.quizFinished) return;
    if (document.querySelector("dialog[open]")) return;
    const tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    const main = document.getElementById("main-content");
    if (!main || !main.querySelector(".kobun-quiz-card")) return;

    if (uiState.quizSelected === null && /^[1-4]$/.test(e.key)) {
      const idx = Number(e.key) - 1;
      const btn = main.querySelectorAll(".kobun-choice-btn")[idx];
      if (btn && !btn.disabled) {
        e.preventDefault();
        btn.click();
      }
    } else if (uiState.quizSelected !== null && (e.key === "Enter" || e.key === " ")) {
      const nextBtn = main.querySelector("#kv-next-btn");
      if (nextBtn) {
        e.preventDefault();
        nextBtn.click();
      }
    }
  });

  globalThis.KobunVocabView = {
    render,
    getCount: () => (globalThis.KobunVocabData || []).length,
    getMode: () => uiState.mode,
    setMode: (mode) => {
      if (mode === "list" || mode === "quiz") uiState.mode = mode;
    }
  };
}

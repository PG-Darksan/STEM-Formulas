"use strict";
// 設定：表示テーマ（ダーク／ライト／端末に合わせる）・広告非表示（HisatorNotebook の利用者 ID）・引き継ぎ／バックアップ
// ログイン機能は廃止。記録はこのブラウザ（localStorage）に保存し、別端末へは引き継ぎコードか JSON ファイルで移す。
{
  const THEME_KEY = "formula-atlas.theme.v1"; // "dark" | "light" | "system"（未設定はダーク）
  const LEGACY_KEYS = ["formula-atlas.sync-meta.v1", "formula-atlas.account-cache.v1"]; // 旧ログイン機能の残り
  const BACKUP_APP = "study-atlas";
  const BACKUP_VERSION = 1;
  const CODE_PREFIX_Z = "SATL1Z-"; // deflate 圧縮 + base64url
  const CODE_PREFIX_PLAIN = "SATL1-"; // 非圧縮 base64url（圧縮に未対応のブラウザ向け）
  const BACKUP_PREFIX = "formula-atlas.";
  const BACKUP_EXTRA_KEYS = ["eijuku-study-v1", "eijuku-quiz-v1", "eijuku-study-prefs-v1"];
  // 端末ごとの表示設定・旧ログインの残りは引き継がない
  const BACKUP_EXCLUDE_KEYS = new Set([THEME_KEY, ...LEGACY_KEYS]);

  const ICONS = {
    sun: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>',
    moon: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
  };

  function safeGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function safeSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
      return true;
    } catch {
      return false;
    }
  }

  function safeRemove(key) {
    try {
      window.localStorage.removeItem(key);
    } catch {
      // ignore
    }
  }

  function escapeHtml(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatDateTime(ts) {
    if (!ts) return "—";
    const d = new Date(ts);
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}/${pad(d.getMonth() + 1)}/${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  // ==================== 表示テーマ ====================
  const systemLightQuery = window.matchMedia ? window.matchMedia("(prefers-color-scheme: light)") : null;

  function readThemePref() {
    const v = safeGet(THEME_KEY);
    return v === "light" || v === "system" ? v : "dark";
  }

  function resolveTheme(pref) {
    if (pref === "system") return systemLightQuery && systemLightQuery.matches ? "light" : "dark";
    return pref === "light" ? "light" : "dark";
  }

  function updateThemeButtons() {
    const current = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    const target = current === "light" ? "dark" : "light";
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      const icon = btn.querySelector(".quick-icon");
      const label = btn.querySelector(".quick-label");
      if (icon) icon.innerHTML = target === "light" ? ICONS.sun : ICONS.moon;
      if (label) label.textContent = target === "light" ? "ライトモード" : "ダークモード";
      const text = target === "light" ? "ライトモードに切り替え" : "ダークモードに切り替え";
      btn.setAttribute("aria-label", text);
      btn.title = text;
    });
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", current === "light" ? "#f4f6fb" : "#10131e");
  }

  function applyTheme() {
    const resolved = resolveTheme(readThemePref());
    const changed = document.documentElement.dataset.theme !== resolved;
    document.documentElement.dataset.theme = resolved;
    updateThemeButtons();
    if (changed) {
      // 図解（Canvas）はテーマごとの配色で描き直す
      if (globalThis.FormulaAtlasApp && typeof globalThis.FormulaAtlasApp.renderAll === "function") {
        globalThis.FormulaAtlasApp.renderAll();
      }
      document.dispatchEvent(new CustomEvent("themechange", { detail: { theme: resolved } }));
    }
    return resolved;
  }

  function setThemePref(pref) {
    safeSet(THEME_KEY, pref === "light" || pref === "system" ? pref : "dark");
    applyTheme();
  }

  function toggleTheme() {
    setThemePref(document.documentElement.dataset.theme === "light" ? "dark" : "light");
  }

  if (systemLightQuery) {
    const onSystemChange = () => {
      if (readThemePref() === "system") applyTheme();
    };
    if (typeof systemLightQuery.addEventListener === "function") systemLightQuery.addEventListener("change", onSystemChange);
    else if (typeof systemLightQuery.addListener === "function") systemLightQuery.addListener(onSystemChange);
  }
  window.addEventListener("storage", (event) => {
    if (event.key === THEME_KEY || event.key === null) applyTheme();
  });

  // ==================== 引き継ぎ・バックアップ ====================
  function isBackupKey(key) {
    if (!key || BACKUP_EXCLUDE_KEYS.has(key)) return false;
    return key.startsWith(BACKUP_PREFIX) || BACKUP_EXTRA_KEYS.includes(key);
  }

  function collectBackup() {
    const data = {};
    try {
      for (let i = 0; i < window.localStorage.length; i++) {
        const key = window.localStorage.key(i);
        if (isBackupKey(key)) data[key] = window.localStorage.getItem(key);
      }
    } catch {
      // 保存領域が使えない場合は空のまま
    }
    return { app: BACKUP_APP, version: BACKUP_VERSION, exportedAt: new Date().toISOString(), data };
  }

  function bytesToBase64Url(bytes) {
    let bin = "";
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function base64UrlToBytes(text) {
    const b64 = text.replace(/-/g, "+").replace(/_/g, "/");
    const padded = b64 + "===".slice((b64.length + 3) % 4);
    const bin = atob(padded);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  async function streamThrough(bytes, stream) {
    const res = new Response(new Blob([bytes]).stream().pipeThrough(stream));
    return new Uint8Array(await res.arrayBuffer());
  }

  async function encodeBackup(obj) {
    const bytes = new TextEncoder().encode(JSON.stringify(obj));
    if (typeof CompressionStream === "function") {
      try {
        return CODE_PREFIX_Z + bytesToBase64Url(await streamThrough(bytes, new CompressionStream("deflate")));
      } catch {
        // 非圧縮へ
      }
    }
    return CODE_PREFIX_PLAIN + bytesToBase64Url(bytes);
  }

  async function decodeBackupText(raw) {
    const text = String(raw || "").trim().replace(/\s+/g, "");
    if (!text) throw new Error("empty");
    let jsonText;
    if (text.startsWith("{")) {
      jsonText = String(raw).trim();
    } else if (text.startsWith(CODE_PREFIX_Z)) {
      if (typeof DecompressionStream !== "function") throw new Error("unsupported");
      const bytes = await streamThrough(base64UrlToBytes(text.slice(CODE_PREFIX_Z.length)), new DecompressionStream("deflate"));
      jsonText = new TextDecoder().decode(bytes);
    } else if (text.startsWith(CODE_PREFIX_PLAIN)) {
      jsonText = new TextDecoder().decode(base64UrlToBytes(text.slice(CODE_PREFIX_PLAIN.length)));
    } else {
      throw new Error("format");
    }
    const obj = JSON.parse(jsonText);
    if (!obj || obj.app !== BACKUP_APP || !obj.data || typeof obj.data !== "object") throw new Error("format");
    const data = {};
    for (const [k, v] of Object.entries(obj.data)) {
      if (isBackupKey(k) && typeof v === "string") data[k] = v; // 想定外のキー（広告非表示の登録など）は読み込まない
    }
    return { exportedAt: obj.exportedAt || null, data };
  }

  function restoreBackup(data) {
    const toRemove = [];
    try {
      for (let i = 0; i < window.localStorage.length; i++) {
        const key = window.localStorage.key(i);
        if (isBackupKey(key)) toRemove.push(key);
      }
      for (const key of toRemove) window.localStorage.removeItem(key);
      for (const [k, v] of Object.entries(data)) window.localStorage.setItem(k, v);
      return true;
    } catch {
      return false;
    }
  }

  function summarizeBackup(data) {
    const parse = (key) => {
      try {
        return JSON.parse(data[key] || "null");
      } catch {
        return null;
      }
    };
    const saved = parse("formula-atlas.saved.v1");
    const study = parse("eijuku-study-v1");
    const kobun = parse("formula-atlas.kobun-vocab.v1");
    const kobunKnown = kobun && typeof kobun === "object" ? Object.values(kobun).filter((v) => v === "known").length : 0;
    const parts = [];
    parts.push(`保存した公式 ${Array.isArray(saved) ? saved.length : 0}件`);
    parts.push(`英単語の習得 ${study && Array.isArray(study.known) ? study.known.length : 0}語`);
    parts.push(`古文単語の習得 ${kobunKnown}語`);
    return parts.join("・");
  }

  function downloadJson(obj) {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    const name = `総合学習帳-バックアップ-${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}.json`;
    const blob = new Blob([JSON.stringify(obj, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function copyText(textarea) {
    const value = textarea.value;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        await navigator.clipboard.writeText(value);
        return true;
      }
    } catch {
      // 下の方法を試す
    }
    try {
      textarea.focus();
      textarea.select();
      return document.execCommand("copy");
    } catch {
      return false;
    }
  }

  // ==================== 設定ダイアログ ====================
  const AD_ERRORS = {
    empty: "利用者 ID (UID) を入力してください。",
    format: "利用者 ID の形式が正しくありません。HisatorNotebook からコピーした ID をそのまま貼り付けてください。",
    "not-pro": "この利用者 ID は Pro 以上のプランではありません。HisatorNotebook でプランをご確認ください。",
    "rate-limit": "確認の回数が多すぎます。1分ほど待ってから再度お試しください。",
    storage: "ブラウザの保存領域が利用できないため、登録できません。",
    network: "確認できませんでした。インターネット接続を確認して、しばらくしてから再度お試しください。"
  };

  function planLabel(plan) {
    return plan === "max" ? "Max" : "Pro";
  }

  function renderThemeSection(body) {
    const pref = readThemePref();
    const sec = document.createElement("section");
    sec.className = "settings-group settings-section";
    sec.innerHTML = `
      <h3 class="settings-section-title">表示テーマ</h3>
      <div class="segmented settings-theme-seg" role="group" aria-label="表示テーマ">
        <button type="button" class="seg-btn" data-theme-pref="dark" aria-pressed="${pref === "dark"}">ダーク</button>
        <button type="button" class="seg-btn" data-theme-pref="light" aria-pressed="${pref === "light"}">ライト</button>
        <button type="button" class="seg-btn" data-theme-pref="system" aria-pressed="${pref === "system"}">端末に合わせる</button>
      </div>
      <p class="settings-note">「端末に合わせる」はスマホ・PC のダーク／ライト設定に自動で合わせます。画面上部の${escapeHtml("☀／☾")}ボタンでもすぐ切り替えられます。</p>
    `;
    sec.querySelectorAll("[data-theme-pref]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setThemePref(btn.dataset.themePref);
        renderSettings();
      });
    });
    body.appendChild(sec);
  }

  function renderAdFreeSection(body, message) {
    const AF = globalThis.AdFree;
    const st = AF ? AF.getStatus() : { isAdFree: false, uid: null, reason: null };
    const sec = document.createElement("section");
    sec.className = "settings-group settings-section";

    let desc;
    if (st.isAdFree) {
      desc = `HisatorNotebook ${planLabel(st.plan)} の利用者 ID で広告を非表示にしています。左下・画面下の PR カードと30分ごとの広告は表示されません。`;
    } else if (st.reason === "lapsed") {
      desc = "登録した利用者 ID が Pro 以上のプランではなくなったため、広告表示に戻りました。";
    } else if (st.reason === "unverified") {
      desc = "しばらくプランを確認できていないため、広告表示に戻っています。インターネットに接続すると自動で再確認します。";
    } else {
      desc = "HisatorNotebook の Pro 以上（Pro / Max）をご利用中の方は、利用者 ID (UID) を入力すると広告が非表示になります。";
    }

    sec.innerHTML = `
      <div class="settings-section-head">
        <h3 class="settings-section-title">広告非表示</h3>
        <span class="settings-badge ${st.isAdFree ? "is-active" : ""}">${st.isAdFree ? `✓ HisatorNotebook ${planLabel(st.plan)} で広告非表示中` : "広告あり"}</span>
      </div>
      <p class="settings-desc">${escapeHtml(desc)}</p>
    `;

    if (st.uid && (st.isAdFree || st.reason)) {
      const info = document.createElement("div");
      info.className = "settings-kv";
      info.innerHTML = `
        <div>登録中の利用者 ID：<code>${escapeHtml(st.uid)}</code></div>
        <div>最終確認：${escapeHtml(formatDateTime(st.checkedAt || st.verifiedAt))}</div>
      `;
      sec.appendChild(info);
    }

    if (st.isAdFree) {
      const row = document.createElement("div");
      row.className = "settings-actions";
      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "btn btn-ghost btn-sm";
      removeBtn.textContent = "登録を解除";
      removeBtn.addEventListener("click", () => {
        if (AF) AF.clearUid();
        renderSettings({ ad: { type: "info", text: "登録を解除しました。広告が表示されます。" } });
      });
      row.appendChild(removeBtn);
      sec.appendChild(row);
    } else {
      const form = document.createElement("form");
      form.className = "settings-form";
      form.innerHTML = `
        <label class="settings-label" for="adfree-uid-input">HisatorNotebook の利用者 ID (UID)</label>
        <div class="settings-input-row">
          <input type="text" id="adfree-uid-input" class="text-input" placeholder="利用者 ID を貼り付け" autocomplete="off" autocapitalize="off" spellcheck="false" value="${escapeHtml(st.uid || "")}">
          <button type="submit" class="btn btn-accent" id="adfree-submit-btn">確認して広告を非表示にする</button>
        </div>
        <p class="settings-note">HisatorNotebook の設定 →「Google アカウント」にある「利用者 ID (UID)」をコピーして貼り付けてください。</p>
      `;
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (!AF) return;
        const input = form.querySelector("#adfree-uid-input");
        const submitBtn = form.querySelector("#adfree-submit-btn");
        submitBtn.disabled = true;
        submitBtn.textContent = "確認中...";
        const result = await AF.applyUid(input.value);
        if (result.ok) {
          renderSettings({ ad: { type: "ok", text: `HisatorNotebook ${planLabel(result.status.plan)} を確認しました！広告を非表示にしました。` } });
        } else {
          renderSettings({ ad: { type: "error", text: AD_ERRORS[result.reason] || AD_ERRORS.network }, uid: input.value });
        }
      });
      sec.appendChild(form);
    }

    if (message && message.ad) {
      const msg = document.createElement("p");
      msg.className = `settings-message is-${message.ad.type}`;
      msg.setAttribute("role", message.ad.type === "error" ? "alert" : "status");
      msg.textContent = message.ad.text;
      sec.appendChild(msg);
    }
    if (message && message.uid) {
      const input = sec.querySelector("#adfree-uid-input");
      if (input) input.value = message.uid;
    }

    const shared = document.createElement("p");
    shared.className = "settings-note";
    shared.textContent = "雑学Webアプリ「ひらめきラボ」と共通の登録です。どちらかで登録すると、このブラウザでは両方の広告が非表示になります。";
    sec.appendChild(shared);
    body.appendChild(sec);
  }

  function renderTransferSection(body, message) {
    const sec = document.createElement("section");
    sec.className = "settings-group settings-section";
    sec.innerHTML = `
      <h3 class="settings-section-title">引き継ぎ・バックアップ</h3>
      <p class="settings-desc">記録（保存した公式・表示設定・英単語と古文単語の習得状況・問題演習など）はこのブラウザ（この端末）に自動保存されます。別の端末やブラウザへ移すときは、引き継ぎコードか JSON ファイルを使ってください。</p>

      <h4 class="settings-subtitle">書き出す（別の端末へ引き継ぎ）</h4>
      <div class="settings-actions">
        <button type="button" class="btn btn-accent btn-sm" id="transfer-generate-btn">引き継ぎコードを発行</button>
        <button type="button" class="btn btn-ghost btn-sm" id="transfer-copy-btn" disabled>コードをコピー</button>
        <button type="button" class="btn btn-ghost btn-sm" id="transfer-download-btn">JSONファイルを保存</button>
      </div>
      <textarea class="textarea-input settings-code" id="transfer-code-output" rows="3" readonly placeholder="「引き継ぎコードを発行」を押すとここに表示されます"></textarea>

      <h4 class="settings-subtitle">読み込む（復元）</h4>
      <textarea class="textarea-input settings-code" id="transfer-code-input" rows="3" placeholder="SATL1Z-... または JSON テキストを貼り付け"></textarea>
      <div class="settings-actions">
        <label class="btn btn-ghost btn-sm settings-file-btn">
          ファイルを選ぶ
          <input type="file" id="transfer-file-input" accept=".json,application/json,text/plain" hidden>
        </label>
        <button type="button" class="btn btn-accent btn-sm" id="transfer-restore-btn">上書き復元する</button>
      </div>
      <p class="settings-note">復元すると、この端末の記録は読み込んだ内容に置き換わります（表示テーマと広告非表示の登録はそのまま）。</p>
    `;

    const msgEl = document.createElement("p");
    msgEl.className = "settings-message";
    msgEl.hidden = true;
    sec.appendChild(msgEl);
    const showMsg = (type, text) => {
      msgEl.hidden = false;
      msgEl.className = `settings-message is-${type}`;
      msgEl.setAttribute("role", type === "error" ? "alert" : "status");
      msgEl.textContent = text;
    };
    if (message && message.transfer) showMsg(message.transfer.type, message.transfer.text);

    const out = sec.querySelector("#transfer-code-output");
    const copyBtn = sec.querySelector("#transfer-copy-btn");
    sec.querySelector("#transfer-generate-btn").addEventListener("click", async () => {
      try {
        out.value = await encodeBackup(collectBackup());
        copyBtn.disabled = false;
        showMsg("ok", "引き継ぎコードを発行しました。別の端末で「読み込む」に貼り付けて復元できます。");
      } catch {
        showMsg("error", "引き継ぎコードの発行に失敗しました。JSONファイルの保存をお試しください。");
      }
    });
    copyBtn.addEventListener("click", async () => {
      const ok = await copyText(out);
      showMsg(ok ? "ok" : "error", ok ? "引き継ぎコードをクリップボードにコピーしました。" : "自動コピーに失敗しました。枠内を選択して手動でコピーしてください。");
    });
    sec.querySelector("#transfer-download-btn").addEventListener("click", () => {
      downloadJson(collectBackup());
      showMsg("ok", "バックアップファイル（JSON）を保存しました。");
    });

    const input = sec.querySelector("#transfer-code-input");
    sec.querySelector("#transfer-file-input").addEventListener("change", async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      try {
        input.value = await file.text();
        showMsg("info", "ファイルを読み込みました。「上書き復元する」を押してください。");
      } catch {
        showMsg("error", "ファイルの読み込みに失敗しました。ファイル内容をご確認のうえ再度お試しください。");
      }
      e.target.value = "";
    });
    sec.querySelector("#transfer-restore-btn").addEventListener("click", async () => {
      if (!input.value.trim()) {
        showMsg("error", "引き継ぎコードまたはバックアップJSONを入力してください。");
        return;
      }
      let parsed;
      try {
        parsed = await decodeBackupText(input.value);
      } catch (err) {
        showMsg("error", err && err.message === "unsupported"
          ? "このブラウザでは圧縮された引き継ぎコードを読み込めません。JSONファイルでお試しください。"
          : "引き継ぎコードまたはJSONの形式が正しくありません。コピー漏れがないかご確認ください。");
        return;
      }
      const summary = summarizeBackup(parsed.data);
      const when = parsed.exportedAt ? `（${formatDateTime(Date.parse(parsed.exportedAt))} に書き出し）` : "";
      if (!window.confirm(`この端末の記録を、読み込んだ内容${when}で置き換えます。\n${summary}\nよろしいですか？`)) return;
      if (!restoreBackup(parsed.data)) {
        showMsg("error", "ブラウザの保存領域が利用できないため、復元できませんでした。");
        return;
      }
      showMsg("ok", "復元しました。画面を読み込み直します…");
      setTimeout(() => window.location.reload(), 600);
    });

    body.appendChild(sec);
  }

  function renderSettings(message) {
    const body = document.getElementById("settings-dialog-body");
    if (!body) return;
    body.innerHTML = "";
    renderThemeSection(body);
    renderAdFreeSection(body, message);
    renderTransferSection(body, message);
  }

  // options.focus === "adfree"：広告から開いたとき、利用者 ID の入力欄へすぐ移動する
  function openSettings(options) {
    const dlg = document.getElementById("settings-dialog");
    if (!dlg) return;
    renderSettings();
    if (!dlg.open) dlg.showModal();
    if (options && options.focus === "adfree") {
      const input = document.getElementById("adfree-uid-input");
      if (input) {
        input.scrollIntoView({ block: "center" });
        input.focus({ preventScroll: true });
      }
    }
    if (globalThis.AdFree) {
      globalThis.AdFree.reverify(false);
    }
  }

  function init() {
    // 旧ログイン機能の端末内キャッシュを片付ける（学習記録そのものは別のキーなので残る）
    LEGACY_KEYS.forEach(safeRemove);
    applyTheme();
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => btn.addEventListener("click", toggleTheme));
    document.querySelectorAll("[data-open-settings]").forEach((btn) => btn.addEventListener("click", () => openSettings()));
    if (globalThis.AdFree) {
      globalThis.AdFree.onChange(() => {
        const dlg = document.getElementById("settings-dialog");
        if (dlg && dlg.open) renderSettings();
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  globalThis.AppSettings = {
    THEME_KEY,
    readThemePref,
    setThemePref,
    toggleTheme,
    openSettings,
    collectBackup,
    encodeBackup,
    decodeBackupText
  };
}

const LANG_MAP = {
  python: "python",
  python3: "python3",
  javascript: "javascript",
  typescript: "typescript",
  java: "java",
  cpp: "cpp",
  "c++": "cpp",
  c: "c",
  csharp: "csharp",
  "c#": "csharp",
  go: "go",
  golang: "go",
  rust: "rust",
  kotlin: "kotlin",
  swift: "swift"
};
function normalizeLanguage(raw) {
  return LANG_MAP[raw.toLowerCase().trim()] ?? "unknown";
}
function detectLanguageFromURL() {
  const url = window.location.href;
  for (const [key, val] of Object.entries(LANG_MAP)) {
    if (url.includes(`/${key}/`) || url.includes(`lang=${key}`)) return val;
  }
  return "unknown";
}
function detectLanguageFromDOM() {
  const selectors = [
    '[data-cy="lang-select"] button',
    ".ant-select-selection-item",
    "[class*='language'] button",
    "[class*='lang'] [class*='selected']",
    "[class*='Select'] [class*='value']",
    "button[id*='lang']",
    "button[id*='headlessui-listbox-button']"
  ];
  for (const sel of selectors) {
    const el = document.querySelector(sel);
    if (el?.textContent) {
      const lang = normalizeLanguage(el.textContent.trim());
      if (lang !== "unknown") return lang;
    }
  }
  const allTexts = document.querySelectorAll("button, span, div");
  for (const el of allTexts) {
    const text = el.textContent?.trim() ?? "";
    if (LANG_MAP[text.toLowerCase()]) {
      return LANG_MAP[text.toLowerCase()];
    }
  }
  return detectLanguageFromURL();
}
function extractFromMonaco() {
  try {
    const monaco = window.monaco;
    if (!monaco) return null;
    const models = monaco.editor.getModels();
    if (!models || models.length === 0) return null;
    for (const model of models) {
      const value = model.getValue();
      if (value && value.length > 10 && !value.trim().startsWith("{")) {
        return value;
      }
    }
    return models[0]?.getValue() ?? null;
  } catch {
    return null;
  }
}
function extractFromCodeMirror() {
  try {
    const cm = document.querySelector(".CodeMirror");
    if (cm?.CodeMirror) return cm.CodeMirror.getValue() ?? null;
    return null;
  } catch {
    return null;
  }
}
function extractFromDOM() {
  try {
    const viewLines = document.querySelectorAll(".view-line");
    if (viewLines.length > 0) {
      const lines = [];
      for (const el of viewLines) {
        lines.push(el.textContent ?? "");
      }
      return lines.join("\n");
    }
    const textarea = document.querySelector(
      "textarea.inputarea, textarea[class*='editor']"
    );
    if (textarea) return textarea.value;
    const editable = document.querySelector("[contenteditable='true']");
    if (editable) return editable.innerText;
    return null;
  } catch {
    return null;
  }
}
function extractCode() {
  const monacoCode = extractFromMonaco();
  if (monacoCode && monacoCode.trim().length > 0) {
    return {
      code: monacoCode,
      language: detectLanguageFromDOM(),
      method: "monaco-api"
    };
  }
  const cmCode = extractFromCodeMirror();
  if (cmCode && cmCode.trim().length > 0) {
    return {
      code: cmCode,
      language: detectLanguageFromDOM(),
      method: "codemirror-api"
    };
  }
  const domCode = extractFromDOM();
  if (domCode && domCode.trim().length > 0) {
    return {
      code: domCode,
      language: detectLanguageFromDOM(),
      method: "dom-text"
    };
  }
  return {
    code: "",
    language: "unknown",
    method: "none"
  };
}
chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message.type === "EXTRACT_CODE") {
    try {
      const result = extractCode();
      sendResponse({
        type: "CODE_EXTRACTED",
        success: result.code.length > 0,
        code: result.code,
        language: result.language,
        method: result.method,
        error: result.code.length === 0 ? "Could not extract code from editor" : void 0
      });
    } catch (err) {
      sendResponse({
        type: "CODE_EXTRACTED",
        success: false,
        code: "",
        language: "unknown",
        error: err instanceof Error ? err.message : "Unknown extraction error"
      });
    }
  }
  return true;
});
const BUTTON_ID = "lca-inline-analyze-btn";
const FLOATING_BTN_ID = "lca-floating-analyze-btn";
const PANEL_ID = "lca-inline-complexity-panel";
function injectStyles() {
  if (document.getElementById("lca-injected-styles")) return;
  const style = document.createElement("style");
  style.id = "lca-injected-styles";
  style.textContent = `
    #${BUTTON_ID} {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      padding: 6px 14px;
      height: 32px;
      background: linear-gradient(135deg, #1d6fec, #1158c7);
      color: #ffffff !important;
      font-size: 12px;
      font-weight: 600;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 6px;
      cursor: pointer;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.35);
      transition: all 0.2s ease;
      z-index: 999;
      margin-right: 8px;
      vertical-align: middle;
    }
    #${BUTTON_ID}:hover {
      background: linear-gradient(135deg, #2979f2, #1a5cd8);
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(29, 111, 236, 0.45);
    }
    #${BUTTON_ID}:active {
      transform: translateY(0);
    }

    #${FLOATING_BTN_ID} {
      position: fixed;
      bottom: 24px;
      right: 24px;
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 16px;
      background: linear-gradient(135deg, #0d1117, #161b22);
      color: #58a6ff !important;
      font-size: 13px;
      font-weight: 700;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      border: 1px solid #30363d;
      border-left: 4px solid #58a6ff;
      border-radius: 30px;
      cursor: pointer;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(88, 166, 255, 0.2);
      transition: all 0.2s ease;
      z-index: 99999;
    }
    #${FLOATING_BTN_ID}:hover {
      background: #1c2230;
      color: #3fb950 !important;
      transform: scale(1.04) translateY(-2px);
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.6), 0 0 12px rgba(88, 166, 255, 0.4);
    }

    #${PANEL_ID} {
      position: fixed;
      top: 65px;
      right: 24px;
      width: 380px;
      max-height: 82vh;
      overflow-y: auto;
      background: #0d1117;
      color: #e6edf3;
      border: 1px solid #30363d;
      border-radius: 12px;
      box-shadow: 0 20px 48px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(255,255,255,0.06);
      z-index: 999999;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      animation: lcaSlideIn 0.2s ease forwards;
    }

    @keyframes lcaSlideIn {
      from { opacity: 0; transform: translateY(-10px) scale(0.98); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }

    .lca-panel-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 16px;
      background: #161b22;
      border-bottom: 1px solid #30363d;
      border-radius: 12px 12px 0 0;
    }
    .lca-panel-title {
      font-size: 13px;
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 6px;
      color: #e6edf3;
    }
    .lca-close-btn {
      background: none;
      border: none;
      color: #8b949e;
      font-size: 16px;
      cursor: pointer;
      padding: 4px 8px;
      border-radius: 4px;
      line-height: 1;
    }
    .lca-close-btn:hover {
      color: #ffffff;
      background: #30363d;
    }
    .lca-panel-body {
      padding: 14px 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .lca-cards-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
    }
    .lca-card {
      background: #1c2230;
      border: 1px solid #30363d;
      border-radius: 8px;
      padding: 10px 12px;
      position: relative;
    }
    .lca-card-label {
      font-size: 10px;
      font-weight: 700;
      text-transform: uppercase;
      color: #8b949e;
      margin-bottom: 4px;
    }
    .lca-card-value {
      font-family: "JetBrains Mono", monospace;
      font-size: 20px;
      font-weight: 700;
      color: #e6edf3;
    }
    .lca-badge {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      font-size: 10px;
      font-weight: 700;
      text-transform: uppercase;
      padding: 3px 8px;
      border-radius: 12px;
      width: fit-content;
    }
    .lca-badge.high { background: rgba(63, 185, 80, 0.15); color: #3fb950; border: 1px solid rgba(63, 185, 80, 0.3); }
    .lca-badge.medium { background: rgba(210, 153, 34, 0.15); color: #d29922; border: 1px solid rgba(210, 153, 34, 0.3); }
    .lca-badge.low { background: rgba(248, 81, 73, 0.15); color: #f85149; border: 1px solid rgba(248, 81, 73, 0.3); }
    
    .lca-ai-badge {
      font-size: 10px;
      font-weight: 700;
      background: linear-gradient(135deg, #1d6fec, #a855f7);
      color: #ffffff;
      padding: 2px 8px;
      border-radius: 10px;
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }

    .lca-suggestion-item {
      background: #161b22;
      border: 1px solid #30363d;
      border-left: 3px solid #f59e0b;
      border-radius: 6px;
      padding: 8px 10px;
      font-size: 11px;
      line-height: 1.4;
    }
    .lca-suggestion-title {
      font-weight: 600;
      color: #f59e0b;
      margin-bottom: 2px;
    }
    .lca-suggestion-desc {
      color: #8b949e;
    }
    .lca-op-row {
      display: flex;
      justify-content: space-between;
      padding: 4px 8px;
      background: #161b22;
      border-radius: 4px;
      font-size: 11px;
      margin-bottom: 4px;
    }
  `;
  document.head.appendChild(style);
}
async function runDirectAnalysis() {
  const { code, language } = extractCode();
  if (!code) {
    throw new Error("No code found in editor. Please write or paste code first.");
  }
  const effectiveLang = language !== "unknown" ? language : "python3";
  const response = await new Promise((resolve) => {
    chrome.runtime.sendMessage(
      {
        type: "ANALYZE_REQUEST",
        code,
        language: effectiveLang
      },
      (res) => {
        if (chrome.runtime.lastError) {
          resolve({ success: false, error: chrome.runtime.lastError.message });
        } else {
          resolve(res);
        }
      }
    );
  });
  if (!response?.success) {
    throw new Error(response?.error || "Analysis failed");
  }
  return response.result;
}
function showInPageComplexityPanel(result, language) {
  injectStyles();
  let panel = document.getElementById(PANEL_ID);
  if (!panel) {
    panel = document.createElement("div");
    panel.id = PANEL_ID;
    document.body.appendChild(panel);
  }
  panel.innerHTML = `
    <div class="lca-panel-header">
      <div class="lca-panel-title">
        ⚡ Complexity Analysis
        ${result.aiUsed ? '<span class="lca-ai-badge">🧠 AI VERIFIED</span>' : ""}
      </div>
      <button class="lca-close-btn" id="lca-panel-close-btn" title="Close">✕</button>
    </div>

    <div class="lca-panel-body">
      <div style="font-size:11px; color:#8b949e;">
        Language: <strong style="color:#58a6ff;">${language.toUpperCase()}</strong>
      </div>

      <div class="lca-cards-row">
        <div class="lca-card">
          <div class="lca-card-label">Time</div>
          <div class="lca-card-value">${result.time}</div>
        </div>
        <div class="lca-card">
          <div class="lca-card-label">Space</div>
          <div class="lca-card-value">${result.space}</div>
        </div>
      </div>

      <div style="display:flex; align-items:center; gap:8px;">
        <div class="lca-badge ${result.confidence}">
          ● ${result.confidence.toUpperCase()} CONFIDENCE
        </div>
      </div>

      ${result.uncertainties && result.uncertainties.length > 0 ? `
          <div style="background:rgba(210,153,34,0.12); border:1px solid rgba(210,153,34,0.3); border-radius:6px; padding:6px 10px; font-size:11px; color:#d29922;">
            ${result.uncertainties.join("<br/>")}
          </div>
        ` : ""}

      ${result.suggestions && result.suggestions.length > 0 ? `
          <div style="font-size:11px; font-weight:700; color:#8b949e; text-transform:uppercase;">💡 Optimization Suggestions & Solution Code</div>
          ${result.suggestions.map(
    (s, idx) => `
            <div class="lca-suggestion-item">
              <div class="lca-suggestion-title">${s.title} ${s.potentialImprovement ? `(${s.potentialImprovement})` : ""}</div>
              <div class="lca-suggestion-desc">${s.description}</div>
              ${s.suggestedCode ? `
                <div style="margin-top:6px; background:#0d1117; border:1px solid #30363d; border-radius:4px; overflow:hidden;">
                  <div style="display:flex; justify-content:space-between; align-items:center; padding:3px 6px; background:#161b22; border-bottom:1px solid #30363d;">
                    <span style="font-size:9px; font-weight:700; color:#58a6ff; text-transform:uppercase;">Optimal Solution</span>
                    <button class="lca-copy-code-btn" data-code-idx="${idx}" style="background:transparent; border:1px solid #30363d; color:#8b949e; font-size:10px; padding:2px 6px; border-radius:3px; cursor:pointer;">📋 Copy Code</button>
                  </div>
                  <pre style="margin:0; padding:6px 8px; font-family:'JetBrains Mono',monospace; font-size:11px; color:#e6edf3; overflow-x:auto; white-space:pre;"><code>${s.suggestedCode.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</code></pre>
                </div>
              ` : ""}
            </div>
          `
  ).join("")}
        ` : ""}

      ${result.operations && result.operations.length > 0 ? `
          <div style="font-size:11px; font-weight:700; color:#8b949e; text-transform:uppercase;">Operations Breakdown</div>
          ${result.operations.slice(0, 4).map(
    (op) => `
            <div class="lca-op-row">
              <span style="color:#8b949e;">${op.label}</span>
              <strong style="font-family:monospace; color:#58a6ff;">${op.complexity}</strong>
            </div>
          `
  ).join("")}
        ` : ""}
    </div>
  `;
  document.getElementById("lca-panel-close-btn")?.addEventListener("click", () => {
    panel?.remove();
  });
  panel.querySelectorAll(".lca-copy-code-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-code-idx"));
      const code = result.suggestions?.[idx]?.suggestedCode;
      if (code) {
        navigator.clipboard.writeText(code);
        btn.textContent = "✅ Copied!";
        setTimeout(() => {
          btn.textContent = "📋 Copy Code";
        }, 2e3);
      }
    });
  });
}
function handleAnalyzeClick(btnElement) {
  const originalHtml = btnElement.innerHTML;
  btnElement.innerHTML = `<span>⏳</span> Analyzing...`;
  runDirectAnalysis().then((result) => {
    const { language } = extractCode();
    showInPageComplexityPanel(result, language);
  }).catch((e) => {
    alert("Could not analyze code: " + (e instanceof Error ? e.message : String(e)));
  }).finally(() => {
    btnElement.innerHTML = originalHtml;
  });
}
function injectInPageButtons() {
  injectStyles();
  const runBtn = document.querySelector('[data-e2e-locator="console-run-button"]') || document.querySelector('button[data-cy="submit-code-btn"]') || Array.from(document.querySelectorAll("button")).find(
    (b) => /^(run|submit)$/i.test(b.textContent?.trim() || "")
  );
  const container = runBtn?.parentElement || document.querySelector(".editor-toolbar") || document.querySelector('[class*="editor"] [class*="toolbar"]');
  if (container) {
    if (!document.getElementById(BUTTON_ID)) {
      const btn = document.createElement("button");
      btn.id = BUTTON_ID;
      btn.innerHTML = `<span>⚡</span> Analyze Complexity`;
      btn.title = "Analyze Time & Space Complexity of your solution";
      btn.addEventListener("click", () => handleAnalyzeClick(btn));
      container.insertBefore(btn, container.firstChild);
    }
    const floatingBtn = document.getElementById(FLOATING_BTN_ID);
    if (floatingBtn) floatingBtn.remove();
  } else {
    if (!document.getElementById(BUTTON_ID) && !document.getElementById(FLOATING_BTN_ID)) {
      const floatBtn = document.createElement("button");
      floatBtn.id = FLOATING_BTN_ID;
      floatBtn.innerHTML = `<span style="font-size:16px;">⚡</span> Analyze Complexity`;
      floatBtn.title = "Click to analyze Time & Space Complexity directly on LeetCode / NeetCode";
      floatBtn.addEventListener("click", () => handleAnalyzeClick(floatBtn));
      document.body.appendChild(floatBtn);
    }
  }
}
function isSupportedProblemPage() {
  const host = window.location.hostname.toLowerCase();
  const path = window.location.pathname.toLowerCase();
  return (host.includes("leetcode.com") || host.includes("leetcode.cn") || host.includes("neetcode.io")) && (path.includes("/problems/") || path.includes("/practice") || path.includes("/question"));
}
if (isSupportedProblemPage()) {
  injectStyles();
  setTimeout(injectInPageButtons, 500);
  setTimeout(injectInPageButtons, 1500);
  setTimeout(injectInPageButtons, 3e3);
  const observer = new MutationObserver(() => {
    injectInPageButtons();
  });
  observer.observe(document.body, { childList: true, subtree: true });
}

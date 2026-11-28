# Complexity Analyzer for LeetCode

A Manifest V3 Chrome extension that analyzes the **Time & Space Complexity** of code solutions on **LeetCode**, **NeetCode**, or custom code inputs using static AST analysis and optional AI providers.

> **Note:** This repository contains the compiled extension build in the [`dist/`](./dist) directory, ready to be loaded directly into Chrome as an unpacked extension.

---

## Features

- **Automatic Code Extraction:** Detects and extracts your active solution code and language directly from `leetcode.com`, `leetcode.cn`, and `neetcode.io` tabs.
- **Custom Code Input:** Paste or edit code snippets directly in the extension popup for quick complexity checks.
- **Static / AST Analysis (Offline):** Works out of the box with zero API keys using built-in static analysis (including `acorn` AST parsing for JavaScript/TypeScript).
- **Hybrid & AI-Assisted Analysis:** Optionally enable AI-powered complexity analysis and explanations using your preferred provider:
  - **Google Gemini** (`gemini-1.5-flash` default)
  - **OpenAI**
  - **Groq**
  - **Anthropic**
  - **Ollama** (local `http://localhost:11434`, no API key required)
- **Multi-Language Support:** Supports Python / Python 3, JavaScript, TypeScript, Java, C++, C#, Go, Rust, Kotlin, and Swift.
- **Theme Support:** Configurable theme (`auto`, light, dark) with settings persisted via `chrome.storage`.

---

## Installation (Load Unpacked)

1. Clone or download this repository:
   ```bash
   git clone git@github.com:Vimaljain0611/code-complexity-add-on.git
   ```
2. Open Chrome (or any Chromium-based browser) and navigate to:
   ```text
   chrome://extensions/
   ```
3. Enable **Developer mode** using the toggle in the top-right corner.
4. Click **Load unpacked** and select the **`dist/`** folder from this repository.
5. Pin **Complexity Analyzer for LeetCode** to your toolbar and open a problem on LeetCode or NeetCode.

---

## Usage

1. Navigate to a problem on [LeetCode](https://leetcode.com) or [NeetCode](https://neetcode.io), or open the extension popup anywhere to paste custom code.
2. Click the **Complexity Analyzer** extension icon in your browser toolbar.
3. Run the analysis to view estimated **Time Complexity** and **Space Complexity**.
4. *(Optional)* Open the extension settings to switch analysis modes (`hybrid` / `static`), select an AI provider, and configure your API key or local Ollama endpoint.

---

## Project Structure

```text
.
├── README.md
└── dist/
    ├── manifest.json                 # Chrome Extension Manifest V3
    ├── background/
    │   └── serviceWorker.js          # Background service worker (analysis, settings, messaging)
    ├── content/
    │   └── leetcodeDetector.js       # Content script for LeetCode & NeetCode code extraction
    ├── chunks/
    │   ├── acorn-*.js                # Bundled Acorn JS AST parser
    │   └── storage-*.js              # Settings storage & Hybrid/Static analyzers
    ├── icons/                        # Extension icons (16, 32, 48, 128 px)
    ├── popup/
    │   ├── popup.css                 # Popup styles
    │   └── popup.js                  # Popup UI bundle
    └── src/popup/
        └── index.html                # Popup HTML entry point
```

---

## Permissions

Declared in [`dist/manifest.json`](./dist/manifest.json):

- `storage` — Persist user preferences and AI provider settings.
- `activeTab` & `scripting` — Read code from the active LeetCode or NeetCode editor tab on demand.
- **Host permissions:** `leetcode.com`, `leetcode.cn`, `neetcode.io`, and optional AI API endpoints (`generativelanguage.googleapis.com`, `api.openai.com`, `api.groq.com`, `api.anthropic.com`).

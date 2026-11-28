import { l as loadExtensionSettings, s as saveExtensionSettings, H as HybridAnalyzer, a as analyzeComplexitySync, D as DEFAULT_SETTINGS } from "../chunks/storage-6PjnDXkg.js";
chrome.runtime.onInstalled.addListener(async (details) => {
  console.log("[LCA] Extension installed/updated:", details.reason);
  const currentSettings = await loadExtensionSettings();
  if (!currentSettings.aiProvider) {
    await saveExtensionSettings(DEFAULT_SETTINGS);
  }
});
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "GET_SETTINGS") {
    loadExtensionSettings().then((settings) => sendResponse({ settings }));
    return true;
  }
  if (message.type === "SAVE_SETTINGS") {
    saveExtensionSettings(message.settings).then((success) => {
      sendResponse({ success });
    });
    return true;
  }
  if (message.type === "ANALYZE_REQUEST") {
    loadExtensionSettings().then(
      async (settings) => {
        try {
          const code = message.code;
          const language = message.language || "python3";
          let result;
          if (settings.aiEnabled && (settings.aiApiKey || settings.aiProvider === "ollama")) {
            const hybrid = new HybridAnalyzer(settings);
            result = await hybrid.analyze(code, language);
          } else {
            result = analyzeComplexitySync(code, language);
          }
          sendResponse({ success: true, result });
        } catch (err) {
          sendResponse({
            success: false,
            error: err instanceof Error ? err.message : String(err)
          });
        }
      }
    );
    return true;
  }
  if (message.type === "EXTRACT_CODE") {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const tab = tabs[0];
      if (!tab?.id) {
        sendResponse({
          type: "CODE_EXTRACTED",
          success: false,
          error: "No active tab",
          code: "",
          language: "unknown"
        });
        return;
      }
      chrome.tabs.sendMessage(tab.id, { type: "EXTRACT_CODE" }, (response) => {
        if (chrome.runtime.lastError) {
          sendResponse({
            type: "CODE_EXTRACTED",
            success: false,
            error: chrome.runtime.lastError.message ?? "Content script not ready",
            code: "",
            language: "unknown"
          });
        } else {
          sendResponse(response);
        }
      });
    });
    return true;
  }
  return false;
});
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === "complete" && tab.url) {
    const isSupported = tab.url.includes("leetcode.com") || tab.url.includes("leetcode.cn") || tab.url.includes("neetcode.io");
    if (isSupported) {
      chrome.action.setIcon({
        tabId,
        path: {
          16: "icons/icon16.png",
          32: "icons/icon32.png",
          48: "icons/icon48.png",
          128: "icons/icon128.png"
        }
      });
    }
  }
});

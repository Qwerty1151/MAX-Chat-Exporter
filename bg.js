// MAX Privacy Guard — background service worker (Manifest V3)
// Privacy goal: keep all protection logic local in the browser and avoid remote logging/analytics.

const LOG_KEY = 'logs';
const SETTINGS_KEY = 'settings';
const RULESET_ID = 'base';
const DYNAMIC_ALLOW_PREFIX = 50000; // id base for temporary per-site allow rules

function hashRuleId(input) {
  let h = 7;
  for (const c of input) h = ((h * 31 + c.charCodeAt(0)) | 0);
  return DYNAMIC_ALLOW_PREFIX + (Math.abs(h) % 100000);
}

async function pushLog(line) {
  const ts = new Date().toLocaleTimeString();
  const entry = `[${ts}] ${line}`;
  const { [LOG_KEY]: logs = [] } = await chrome.storage.local.get(LOG_KEY);
  logs.unshift(entry);
  if (logs.length > 200) logs.pop();
  await chrome.storage.local.set({ [LOG_KEY]: logs });
  chrome.runtime.sendMessage({ type: 'logs-updated' }).catch(() => {});
}

async function getSettings() {
  const { [SETTINGS_KEY]: settings } = await chrome.storage.local.get(SETTINGS_KEY);
  return settings || { enabled: true, allowMap: {} };
}

async function applyRulesetState(enabled) {
  await chrome.declarativeNetRequest.updateEnabledRulesets({
    enableRulesetIds: enabled ? [RULESET_ID] : [],
    disableRulesetIds: enabled ? [] : [RULESET_ID]
  });
}

chrome.runtime.onInstalled.addListener(async () => {
  const settings = await getSettings();
  await chrome.storage.local.set({ [LOG_KEY]: [], [SETTINGS_KEY]: settings });
  await applyRulesetState(settings.enabled !== false);
  await pushLog('расширение установлено/обновлено');
});

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg && msg.type === 'log') {
    pushLog(msg.line);
  } else if (msg && msg.type === 'getState') {
    chrome.storage.local.get([LOG_KEY, SETTINGS_KEY]).then(data => {
      sendResponse({ logs: data[LOG_KEY] || [], settings: data[SETTINGS_KEY] || { enabled: true, allowMap: {} } });
    });
    return true;
  } else if (msg && msg.type === 'clearLogs') {
    chrome.storage.local.set({ [LOG_KEY]: [] }).then(() => {
      chrome.runtime.sendMessage({ type: 'logs-updated' }).catch(() => {});
    });
  } else if (msg && msg.type === 'toggleSetting') {
    chrome.storage.local.get(SETTINGS_KEY).then(async data => {
      const settings = data[SETTINGS_KEY] || { enabled: true, allowMap: {} };
      settings[msg.key] = msg.value;
      await chrome.storage.local.set({ [SETTINGS_KEY]: settings });
      if (msg.key === 'enabled') await applyRulesetState(msg.value !== false);
      await pushLog(`${msg.key} → ${msg.value}`);
      sendResponse({ ok: true });
    }).catch(err => sendResponse({ ok: false, error: String(err) }));
    return true;
  } else if (msg && msg.type === 'repairSite') {
    // Add a temporary dynamic allow rule for the current first-party host.
    // This helps recover if an overly broad tracker rule breaks page loading.
    try {
      const url = new URL(msg.url);
      const host = url.hostname;
      const ruleId = hashRuleId(host);
      const allowRule = {
        id: ruleId,
        priority: 2000,
        action: { type: 'allow' },
        condition: { initiatorDomains: [host] }
      };
      chrome.declarativeNetRequest.updateDynamicRules({ removeRuleIds: [ruleId] })
        .then(() => chrome.declarativeNetRequest.updateDynamicRules({ addRules: [allowRule] }))
        .then(() => {
          pushLog(`добавлено временное разрешение для ${host}`);
          sendResponse({ ok: true });
        })
        .catch(err => {
          pushLog(`ошибка repairSite: ${err.message || err}`);
          sendResponse({ ok: false, error: String(err) });
        });
    } catch (err) {
      sendResponse({ ok: false, error: String(err) });
    }
    return true;
  }
});

// Inject main-world protections after navigation only when the extension is enabled.
chrome.tabs.onUpdated.addListener(async (tabId, info, tab) => {
  if (info.status !== 'complete' || !tab.url || !/^https?:\/\/web\.max\.ru\//.test(tab.url)) return;
  const settings = await getSettings();
  if (settings.enabled === false) return;
  chrome.scripting.executeScript({
    target: { tabId },
    files: ['injected.js'],
    world: 'MAIN'
  }).catch(() => {});
});

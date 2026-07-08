async function loadState(){
  return await chrome.runtime.sendMessage({type:'getState'});
}

async function init(){
  const logsEl = document.getElementById('logs');
  const enabledEl = document.getElementById('enabled');
  const clearBtn = document.getElementById('clear');
  const repairBtn = document.getElementById('repair');
  const statusEl = document.getElementById('status');
  const badgeEl = document.getElementById('badge');

  function render(state){
    const {logs, settings} = state;
    const enabled = settings.enabled !== false;
    logsEl.value = (logs||[]).join('\n');
    enabledEl.checked = enabled;
    statusEl.textContent = enabled ? 'Включено' : 'Выключено';
    badgeEl.textContent = enabled ? 'Защита включена' : 'Защита выключена';
    badgeEl.classList.toggle('off', !enabled);
  }

  render(await loadState());
  chrome.runtime.onMessage.addListener((msg)=>{
    if(msg && msg.type==='logs-updated'){ loadState().then(render); }
  });

  enabledEl.addEventListener('change', async e => {
    await chrome.runtime.sendMessage({type:'toggleSetting', key:'enabled', value:e.target.checked});
    render(await loadState());
  });

  clearBtn.addEventListener('click', ()=> chrome.runtime.sendMessage({type:'clearLogs'}));

  repairBtn.addEventListener('click', async ()=>{
    const [tab] = await chrome.tabs.query({active:true,currentWindow:true});
    if (tab && tab.url) {
      await chrome.runtime.sendMessage({type:'repairSite', url: tab.url});
      setTimeout(()=> chrome.tabs.reload(tab.id), 500);
    }
  });
}

init();

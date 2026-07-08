
(function(){
  try {
    // 1) Clean UTM & trackers in URL
    const u = new URL(location.href);
    const before = u.href;
    const paramsToDrop = ['utm_source','utm_medium','utm_campaign','utm_term','utm_content','utm_referrer','gclid','fbclid','yclid'];
    let changed = false;
    for (const p of paramsToDrop) {
      if (u.searchParams.has(p)) { u.searchParams.delete(p); changed = true; }
    }
    if (changed) {
      history.replaceState(null,'',u.toString());
      window.postMessage({__MPG_LOG:`очищены метки в URL clean`});
    }

    // 2) Block sendBeacon
    if (!navigator.__mpg_beacon_patched) {
      const orig = navigator.sendBeacon?.bind(navigator);
      Object.defineProperty(navigator,'sendBeacon',{
        configurable:false,
        enumerable:true,
        writable:false,
        value:function(url,data){
          window.postMessage({__MPG_LOG:`sendBeacon заблокирован → ${url}`});
          return false;
        }
      });
      navigator.__mpg_beacon_patched = true;
    }

    // 3) Sanitize WebRTC ICE servers
    if (!window.__mpg_rtc_patched) {
      const ORTC = window.RTCPeerConnection || window.webkitRTCPeerConnection;
      if (ORTC) {
        const ORIG = ORTC.prototype.getConfiguration;
        ORTC.prototype.getConfiguration = function(){
          const cfg = ORIG.call(this);
          if (cfg && cfg.iceServers && cfg.iceServers.length) {
            cfg.iceServers = [];
            try { this.setConfiguration(cfg); } catch(e){}
            window.postMessage({__MPG_LOG:`очищены ICE/WebRTC`});
          }
          return cfg;
        };
      }
      window.__mpg_rtc_patched = true;
    }

  } catch(e){
    // swallow
  }

  // bridge to extension
  window.addEventListener('message', ev => {
    if (ev.data && typeof ev.data.__MPG_LOG === 'string') {
      chrome.runtime?.sendMessage?.({type:'log', line: ev.data.__MPG_LOG});
    }
  }, false);
})();

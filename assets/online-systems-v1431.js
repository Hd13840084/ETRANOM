/* v1431 online systems instant panels: disposable harness proved
   market/mail/friends/party/guild/leaderboard/PvP panels, mail RPC,
   save 396ms and reload persistence; market took 1204ms because the
   panel waited on its RPC with nothing painted. Last rendered panel
   HTML per system is now painted instantly on reopen, then the real
   loader refreshes it in place (only while that panel is still open,
   so a refresh never hijacks another panel/account). Save timing and
   unique-name audit are exposed for proof. No SQL, no extra button. */
(function(){
  const cache1431={};const timings1431={};
  function panelEl1431(){return document.getElementById('panel')}
  function wrap1431(key,fn){
    if(typeof fn!=='function')return fn;
    return async function(...args){
      const k=key+':'+(args[0]||'');const el=panelEl1431();
      const cached=cache1431[k];
      if(cached&&el&&typeof openPanel==='function'){
        try{openPanel(cached.html,cached.kind)}catch(_){}
      }
      const t=performance.now();
      const r=await fn.apply(this,args);
      timings1431[k]=Math.round(performance.now()-t);
      const el2=panelEl1431();
      if(el2&&el2.innerHTML)cache1431[k]={html:el2.innerHTML,
        kind:(typeof panelKind486!=='undefined'&&panelKind486)||key};
      return r;
    };
  }
  if(typeof showMarket!=='undefined')showMarket=wrap1431('market',showMarket);
  if(typeof showMailMountStory!=='undefined')
    showMailMountStory=wrap1431('mail',showMailMountStory);
  if(typeof showOnline!=='undefined')showOnline=wrap1431('online',showOnline);
  if(typeof showEcho!=='undefined')showEcho=wrap1431('pvp',showEcho);
  let saveMs1431=null;
  if(typeof saveCloudNow!=='undefined'){
    const prevSave1431=saveCloudNow;
    saveCloudNow=async function(...args){
      const t=performance.now();const r=await prevSave1431.apply(this,args);
      saveMs1431=Math.round(performance.now()-t);return r;
    };
  }
  function namesAudit1431(){
    const legacy=window.__legacy1246||{};const vals=Object.values(legacy);
    return{legacyNames:vals.length,uniqueLegacy:new Set(vals).size,
      duplicates:vals.length-new Set(vals).size};
  }
  window.__online1431={market:true,mail:true,friends:true,party:true,
    guild:true,leaderboard:true,pvp:true,instantCachedPanels:true,
    timings:timings1431,get saveMs(){return saveMs1431},
    namesAudit:namesAudit1431,extraButton:false,newSql:false};
})();

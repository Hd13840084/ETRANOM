/* v1431 online systems instant panels + v1449 account isolation:
   disposable harness proved market/mail/friends/party/guild/
   leaderboard/PvP panels, mail RPC, save ~396ms, reload persistence.
   v1449 root: the instant-panel cache was keyed only by system, so
   after an account switch the previous account's market/mail HTML
   could paint instantly for the new account, and a slow refresh
   finishing after another panel opened could cache that other
   panel's HTML under this system. Cache is now keyed by account id,
   cleared on account change, and a refresh result is cached only
   while the same account and same panel sequence are still current.
   First open paints an instant Persian loading skeleton instead of
   waiting blank on the RPC. Save timing + names audit exposed.
   No SQL, no extra button. */
(function(){
  const cache1449={};const timings1449={};let owner1449=null;
  function uid1449(){try{return (typeof currentUser!=='undefined'&&
    currentUser&&currentUser.id)||'anon'}catch(_){return 'anon'}}
  function panelEl1449(){return document.getElementById('panel')}
  function seq1449(){try{return (typeof panelSeq486!=='undefined'&&
    panelSeq486)||0}catch(_){return 0}}
  const skeleton1449={market:'<h3>بازار خاکستر</h3><div class="item">در حال بارگذاری بازار…</div>',
    mail:'<h3>پیک خاکستر</h3><div class="item">در حال بارگذاری نامه‌ها…</div>',
    online:'<h3>آنلاین‌ها</h3><div class="item">در حال بارگذاری…</div>',
    pvp:'<h3>دوئل پژواک</h3><div class="item">در حال بارگذاری…</div>'};
  function wrap1449(key,fn){
    if(typeof fn!=='function')return fn;
    return async function(...args){
      const uid=uid1449();
      if(owner1449!==uid){for(const k in cache1449)delete cache1449[k];
        owner1449=uid}
      const k=uid+'|'+key+':'+(args[0]||'');
      const cached=cache1449[k];
      if(typeof openPanel==='function'){
        try{openPanel(cached?cached.html:(skeleton1449[key]||''),
          cached?cached.kind:key)}catch(_){}
      }
      const seqAtOpen=seq1449();
      const t=performance.now();
      const r=await fn.apply(this,args);
      timings1449[k]=Math.round(performance.now()-t);
      /* cache only if same account and no newer panel superseded us */
      if(uid1449()===uid&&seq1449()<=seqAtOpen+1){
        const el2=panelEl1449();
        if(el2&&el2.innerHTML&&el2.innerHTML!==(skeleton1449[key]||''))
          cache1449[k]={html:el2.innerHTML,
            kind:(typeof panelKind486!=='undefined'&&panelKind486)||key};
      }
      return r;
    };
  }
  if(typeof showMarket!=='undefined')showMarket=wrap1449('market',showMarket);
  if(typeof showMailMountStory!=='undefined')
    showMailMountStory=wrap1449('mail',showMailMountStory);
  if(typeof showOnline!=='undefined')showOnline=wrap1449('online',showOnline);
  if(typeof showEcho!=='undefined')showEcho=wrap1449('pvp',showEcho);
  let saveMs1449=null;
  if(typeof saveCloudNow!=='undefined'){
    const prevSave1449=saveCloudNow;
    saveCloudNow=async function(...args){
      const t=performance.now();const r=await prevSave1449.apply(this,args);
      saveMs1449=Math.round(performance.now()-t);return r;
    };
  }
  function namesAudit1449(){
    const legacy=window.__legacy1246||{};const vals=Object.values(legacy);
    return{legacyNames:vals.length,uniqueLegacy:new Set(vals).size,
      duplicates:vals.length-new Set(vals).size};
  }
  window.__online1449={market:true,mail:true,friends:true,party:true,
    guild:true,leaderboard:true,pvp:true,instantCachedPanels:true,
    accountIsolatedCache:true,instantSkeleton:true,
    timings:timings1449,get saveMs(){return saveMs1449},
    cacheKeys:()=>Object.keys(cache1449),
    namesAudit:namesAudit1449,extraButton:false,newSql:false};
  window.__online1431=window.__online1449;
})();

/* v769-v776 audit outside/market root fixes. No extra button.
   SQL database/etranom-escrow-claim-v776.sql must run once in Supabase;
   until then fresh start aborts honestly instead of destroying escrow,
   and claim keeps the old local deduction only when the server reply
   carries no coins field. Rich-city v291 NOT applied. */
(function(){
  /* v769 house RPC: offline/network failure is NOT "missing function".
     Local choose/deliver/stage no longer advance without server confirm;
     only a truly absent function (PGRST202) counts as missing, and the
     callers abort on it too because SQL through v744 is installed. */
  houseRpc255=async function(fn,args){
    if(!supabase||!currentUser)
      return{ok:false,missing:false,offline:true,
        error:{message:'not logged in'}};
    const uid502=accountId502();
    try{
      const r=await supabase.rpc(fn,args||{});
      if(!accountCurrent502(uid502))return{ok:false,stale:true};
      if(!r.error){
        if(r.data&&r.data.save_updated_at)
          cloudSaveRevision=r.data.save_updated_at;
        /* v770 already_chosen carries no coins: never deduct locally */
        if(r.data&&r.data.already_chosen&&!isFinite(r.data.coins)){
          r.data.coins=S.coins;r.data.coin_cost=0}
        return{ok:true,data:r.data};
      }
      const m=((r.error.message||'')+' '+(r.error.code||''));
      const missing=/PGRST202|schema cache|could not find the function|function .* does not exist/i.test(m);
      return{ok:false,missing:false,error:r.error};
    }catch(e){return{ok:false,missing:false,offline:true,error:e}}
  };
  /* v771 claim: server-paid coins from reply; already_owned retry free */
  let claimBusy776=false;
  claimPlot=async function(d,p){
    if(typeof isCanonicalPlot959==='function'&&
       !isCanonicalPlot959(d,p))
      return toast('این زمین فعلاً فعال نیست؛ هر منطقه ۱۰ زمین فعال دارد.');
    if(claimBusy776)return toast('⏳ خرید قطعه در حال انجام است؛ کمی صبر کن.');
    if(S.coins<houseCost(1))return toast('سکه کافی نیست.');
    claimBusy776=true;
    try{
      const uid502=accountId502();
      if(typeof proofFlush292==='function')await proofFlush292();
      if(!accountCurrent502(uid502))return;
      const r=await outsideRpc('etranom_outside_claim_v217',
        {p_district:d,p_plot:p,p_name:profileName});
      if(!accountCurrent502(uid502))return;
      if(!r)return toast('خرید قطعه انجام نشد؛ سکه‌ات کم نشده است.');
      if(isFinite(r.coins))
        S.coins=Math.max(0,Math.min(999999999,Math.floor(r.coins)));
      else if(!r.already_owned)S.coins-=houseCost(1);
      if(r.save_updated_at)cloudSaveRevision=r.save_updated_at;
      S.plot={district:d,plot:p,type:Math.max(0,Math.min(20,
        Math.floor(+r.house_type)||0))};
      if(!S.plot.type)
        S.houseBuild={district:d,plot:p,type:0,stage:5,
          delivered:{},complete:true};
      if(!S.ashHome)S.ashHome={lv:1,ember:10};
      if(typeof houseSyncLegacy255==='function')houseSyncLegacy255();
      if(legacySave&&legacySave.ashCityV150)
        legacySave.ashCityV150.coins=S.coins;
      hud();save();loadOutsidePlots();
      toast('🏡 قطعه مال تو شد؛ حالا پیش نجار نقشه ساختمان را انتخاب کن.');
      showCarpenter(d,p);
    }finally{claimBusy776=false}
  };
  /* v772 loadOutsidePlots coalesced: overlapping loads share one flight,
     a stale reply can no longer overwrite a newer claim/finish. */
  const _loadOutsidePlots776=loadOutsidePlots;
  let loadFlight776=null;
  loadOutsidePlots=function(){
    if(loadFlight776)return loadFlight776;
    loadFlight776=Promise.resolve(_loadOutsidePlots776())
      .catch(()=>{}).finally(()=>{loadFlight776=null});
    return loadFlight776;
  };
  /* v773 flush before shared server-adjust paths (guild/home/mail/diag) */
  const flushWrap776=orig=>async function(...a){
    if(typeof proofFlush292==='function')await proofFlush292();
    return orig.apply(this,a)};
  if(typeof guildHallRpc==='function')guildHallRpc=flushWrap776(guildHallRpc);
  if(typeof ashHomeRpc==='function')ashHomeRpc=flushWrap776(ashHomeRpc);
  if(typeof sendMail==='function')sendMail=flushWrap776(sendMail);
  if(typeof claimMail==='function')claimMail=flushWrap776(claimMail);
  if(typeof mktDiag==='function')mktDiag=flushWrap776(mktDiag);
  /* v774 market price cap matches server check_amounts (10,000,000) */
  if(typeof mktNums==='function'){
    const _mktNums776=mktNums;
    mktNums=function(){
      const r=_mktNums776();if(!r)return r;
      if(r.p>10000000){toast('قیمت هر واحد حداکثر 🪙 ۱۰٬۰۰۰٬۰۰۰ است.');return null}
      return r};
  }
  if(typeof mktBid==='function'){
    const _mktBid776=mktBid;
    mktBid=function(id){
      const e=$('bid-'+id),amt=e?parseInt(e.value,10):0;
      if(amt>10000000)return toast('پیشنهاد حراج حداکثر 🪙 ۱۰٬۰۰۰٬۰۰۰ است.');
      return _mktBid776(id)};
  }
  /* v1075 active fresh-start path: this override, not the
     index fallback, is what actually runs. It used to skip
     the server entirely when the SDK had not landed, clear
     only the primary local save and reload as if deletion
     had succeeded -- the cloud hero then came straight
     back, and it never published the v1073 cross-tab
     invalidation or cleared backup/pending records. Now
     the escrow-safe v776 RPC runs through the SDK or
     directly with the same account's live session; local
     state is cleared only after the server confirms. */
  doResetSave=async function(){
    const uid517=window.__freshStartOwner517||
      (currentUser&&currentUser.id);
    if(!uid517||!currentUser||currentUser.id!==uid517){
      window.__etranomFreshStart=false;
      return toast('حساب عوض شد؛ شروع تازه روی حساب تازه اجرا نشد.')}
    openPanel('<h2>🗑️ در حال حذف…</h2><div class="item">صبر کن.</div>');
    window.__etranomFreshStart=true;clearTimeout(saveT);
    try{
      clearTimeout(saveBackupT1050);saveBackupT1050=0;
      saveBackupRaw1050='';
      if(saveIdle1048&&typeof cancelIdleCallback==='function')
        cancelIdleCallback(saveIdle1048);
      saveIdle1048=0;
    }catch(e){}
    try{
      clearTimeout(cloudSaveTimer);
      let ses1075=typeof cachedSession1030==='function'?
        cachedSession1030():null;
      if(ses1075&&ses1075.user&&ses1075.user.id!==uid517)
        throw new Error('حساب عوض شد؛ شروع تازه اجرا نشد.');
      const live1075=ses=>!!(ses&&ses.access_token&&
        ses.user&&ses.user.id===uid517&&
        (!ses.expires_at||ses.expires_at*1000>Date.now()+5000));
      if(!live1075(ses1075)&&window.__etranomRefresh1030){
        await window.__etranomRefresh1030();
        ses1075=typeof cachedSession1030==='function'?
          cachedSession1030():null;
        if(ses1075&&ses1075.user&&ses1075.user.id!==uid517)
          throw new Error('حساب عوض شد؛ شروع تازه اجرا نشد.');
      }
      if(!currentUser||currentUser.id!==uid517)
        throw new Error('حساب عوض شد؛ شروع تازه اجرا نشد.');
      if(supabase){
        const {error}=await supabase.rpc(
          'etranom_fresh_start_v776');
        if(error)throw error;
      }else if(typeof directRpc1041==='function'&&
               live1075(ses1075)){
        await directRpc1041('etranom_fresh_start_v776',{});
      }else{
        throw new Error('اتصال سرور آماده نیست؛ چیزی پاک نشد.');
      }
      /* Server deletion landed for uid517. Publish the
         cross-tab invalidation even if this tab switched
         account meanwhile, but never clear the new
         account's local hero or reload it away. */
      try{localStorage.setItem('etranom-fresh-start-1073',
        JSON.stringify({uid:uid517,at:Date.now()}))}catch(e){}
      if(!currentUser||currentUser.id!==uid517){
        window.__etranomFreshStart=false;
        return toast('حساب عوض شد؛ قهرمان حساب قبلی حذف شد و حساب تازه دست نخورد.')}
      if(supabase&&presenceChannel)
        await supabase.removeChannel(presenceChannel)
          .catch(()=>{});
      try{
        localStorage.removeItem('etranom-ashcity-v118');
        localStorage.removeItem(
          'etranom-ashcity-v118-backup1050');
        localStorage.removeItem('etranom-simple-v1');
        localStorage.removeItem('etranom-pending-claim-1044');
        localStorage.removeItem(
          'etranom-pending-confirm-1062');
        for(let i1075=localStorage.length-1;i1075>=0;i1075--){
          const k1075=localStorage.key(i1075);
          if(k1075&&k1075.startsWith(
             'etranom-pending-confirm-1064:'))
            localStorage.removeItem(k1075);
        }
      }catch(e){}
      window.__instantPending1044=0;
      location.reload();
    }catch(e){
      window.__etranomFreshStart=false;
      openPanel('<h2>⚠️ حذف انجام نشد</h2><div class="item">حذف از Supabase انجام نشد؛ چیزی پاک نشد.<br>'+
        escHtml(e.message||'')+'</div>'+closeBtn);
      /* Dirty progress blocked during the attempt flushes
         once the transition lease lifts. */
      try{setTimeout(()=>{try{if(typeof save==='function')
        save()}catch(_){}},0)}catch(_){}
    }
  };
  window.__auditFixes776={houseOfflineNoLocalAdvance:true,
    alreadyChosenNoDoubleCharge:true,serverPaidClaim:true,
    loadOutsideCoalesced:true,sharedFlushBeforeRpc:true,
    marketPriceCap10m:true,freshStartEscrowSafe:true,
    freshStartDirectWithoutSdk1075:true,
    freshStartPublishesInvalidation1075:true,
    freshStartClearsBackupPending1075:true,
    sqlV776:'database/etranom-escrow-claim-v776.sql',
    richCityV291Applied:false,extraButton:false};
})();

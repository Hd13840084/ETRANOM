/* v255 house integrity: cloud restore for materials/plot/build progress,
   server-first choose/deliver/stage/finish. Local state only advances after
   the v253 RPC succeeds; the old local flow remains only when the RPC is
   not installed yet (or offline), never after a server rejection. */
const _applyCloudCityState255=applyCloudCityState;
applyCloudCityState=function(city){
  _applyCloudCityState255(city);
  if(!city||typeof city!=='object')return;
  const num=v=>Math.max(0,Math.min(1000000,Math.floor(+v)||0));
  if(city.mats&&typeof city.mats==='object')
    S.mats={wood:num(city.mats.wood),stone:num(city.mats.stone),
      iron:num(city.mats.iron)};
  const plotOk=p=>p&&Number.isInteger(p.district)&&p.district>=1&&p.district<=10&&
    Number.isInteger(p.plot)&&p.plot>=1&&p.plot<=100;
  if(plotOk(city.plot))
    S.plot={district:city.plot.district,plot:city.plot.plot,
      type:Math.max(0,Math.min(20,Math.floor(+city.plot.type)||0))};
  const b=city.houseBuild;
  if(b&&plotOk(b)&&Number.isInteger(b.type)&&b.type>=0&&b.type<=20&&
     Number.isInteger(b.stage)&&b.stage>=0&&b.stage<=5){
    const delivered={};
    if(b.delivered&&typeof b.delivered==='object')
      for(const k of['wood','stone','skin','iron','shard'])
        if(num(b.delivered[k])>0)delivered[k]=num(b.delivered[k]);
    S.houseBuild={district:b.district,plot:b.plot,type:b.type,stage:b.stage,
      delivered,complete:!!b.complete,
      place:[-1,0,1].includes(b.place)?b.place:0,
      readyAt:isFinite(b.readyAt)?Math.max(0,+b.readyAt):0,
      cancelled963:b.cancelled963&&Number.isInteger(b.cancelled963.type)&&
        Number.isInteger(b.cancelled963.stage)?{type:b.cancelled963.type,
        stage:b.cancelled963.stage,at:+b.cancelled963.at||0}:undefined};
  }
  hud();
};
async function houseFlush255(){
  if(!supabase||!currentUser||typeof saveCloudNow!=='function')return;
  clearTimeout(cloudSaveTimer);
  for(let i=0;i<50&&cloudSaving;i++)
    await new Promise(r=>setTimeout(r,100));
  await saveCloudNow();
}
async function houseRpc255(fn,args){
  if(!supabase||!currentUser)return{ok:false,missing:true,offline:true};
  const uid502=accountId502();
  try{
    const r=await supabase.rpc(fn,args||{});
    if(!accountCurrent502(uid502))return{ok:false,stale:true}; /* v507 stale house reply dropped */
    if(!r.error){
      if(r.data&&r.data.save_updated_at)
        cloudSaveRevision=r.data.save_updated_at;
      return{ok:true,data:r.data};
    }
    const m=((r.error.message||'')+' '+(r.error.code||''));
    const missing=/PGRST202|schema cache|could not find the function|function .* does not exist/i.test(m);
    return{ok:false,missing,error:r.error};
  }catch(e){return{ok:false,missing:true,offline:true,error:e}}
}
function houseServerToast255(r){
  const m=(r&&r.error&&r.error.message)||'';
  if(/insufficient material/.test(m))
    return toast('مواد در ذخیره ابری کافی نیست؛ اول صبر کن ذخیره شود و دوباره تحویل بده.');
  if(/stage materials incomplete/.test(m))
    return toast('مواد این مرحله در سرور کامل تحویل نشده است.');
  if(/level too low/.test(m))return toast('سطح لازم این ساختمان را نداری.');
  if(/finish current build/.test(m))
    return toast('اول ساخت فعلی را کامل کن؛ نقشه وسط ساخت عوض نمی‌شود.');
  if(/already built or higher/.test(m))
    return toast('این ساختمان یا بالاترش را ساخته‌ای.');
  return toast('سرور ساخت خانه را تأیید نکرد؛ چیزی از کوله‌ات کم نشد.');
}
function houseSyncLegacy255(){
  if(!legacySave||typeof legacySave!=='object')return;
  legacySave.ashCityV150=legacySave.ashCityV150||{};
  legacySave.ashCityV150.mats=S.mats;
  legacySave.ashCityV150.skin=S.skin;
  legacySave.ashCityV150.loot=S.loot;
  legacySave.ashCityV150.plot=S.plot;
  legacySave.ashCityV150.houseBuild=S.houseBuild;
}
chooseHouseType253=async function(d,p,t){
  if(S.lv<houseLevel(t))return toast('سطح '+fa(houseLevel(t))+' لازم است.');
  const b=houseBuildState253();
  if(b&&!b.complete&&b.type&&b.type!==t)
    return toast('اول ساخت فعلی را کامل کن؛ نقشه وسط ساخت عوض نمی‌شود.');
  if(b&&!b.complete&&b.type===t)return showHouseBuild253(d,p);
  const uid502=accountId502();await houseFlush255();if(!accountCurrent502(uid502))return;
  const r=await houseRpc255('etranom_house_build_choose_v253',{p_type:t});
  if(r.stale||!accountCurrent502(uid502))return;
  if(!r.ok&&!r.missing)return houseServerToast255(r);
  S.houseBuild={district:d,plot:p,type:t,stage:0,delivered:{},
    complete:false,startedAt:Date.now()};
  houseSyncLegacy255();save();showHouseBuild253(d,p);
};
chooseHouseType=chooseHouseType253;
deliverHouseMats253=async function(d,p){
  const b=houseBuildState253();if(!b||b.complete||b.district!==d||b.plot!==p)return toast('ساخت فعالی در این قطعه نداری.'); /* v408/v453 deliver feedback */
  const stage=b.stage+1;let moved=0,rejected=false;
  const uid502=accountId502();await houseFlush255();if(!accountCurrent502(uid502))return;
  for(const m of houseStageMats(b.type,stage)){
    const need=m.n-(b.delivered[m.key]||0),
      take=Math.max(0,Math.min(need,matHave(m.key)));
    if(take<=0)continue;
    const r=await houseRpc255('etranom_house_build_deliver_v253',
      {p_stage:stage,p_material:m.key,p_amount:take});
    if(r.stale||!accountCurrent502(uid502))return; /* v507 stale delivery dropped */
    if(!r.ok&&!r.missing){houseServerToast255(r);rejected=true;break}
    matTake(m.key,take);
    b.delivered[m.key]=(b.delivered[m.key]||0)+take;moved+=take;
  }
  if(!moved&&!rejected)return toast('ماده‌ای برای تحویل نداری.');
  houseSyncLegacy255();hud();save();
  if(moved)toast('📦 مواد به انبار ساخت قطعه تحویل شد.');
  showHouseBuild253(d,p);
};
buildHouseStage253=async function(d,p){
  const b=houseBuildState253();if(!b||b.complete||b.district!==d||b.plot!==p)return toast('ساخت فعالی در این قطعه نداری.'); /* v408/v453 build feedback */
  const stage=b.stage+1,mats=houseStageMats(b.type,stage);
  if(!mats.every(m=>(b.delivered[m.key]||0)>=m.n))
    return toast('مواد این مرحله کامل تحویل نشده است.');
  const uid502=accountId502();await houseFlush255();if(!accountCurrent502(uid502))return;
  const r=stage>=5
    ?await houseRpc255('etranom_house_build_finish_v253',{p_type:b.type})
    :await houseRpc255('etranom_house_build_stage_v253',{p_stage:stage});
  if(r.stale||!accountCurrent502(uid502))return; /* v507 stale stage dropped */
  if(!r.ok&&!r.missing)return houseServerToast255(r);
  b.stage=stage;b.delivered={};b.builtAt=Date.now();
  if(b.stage>=5){b.complete=true;if(myPlot())myPlot().type=b.type}
  houseSyncLegacy255();hud();save();
  toast('🏗️ مرحله '+fa(b.stage)+' از ۵ ساخته شد!');
  if(b.complete)showPlot(d,p);else showHouseBuild253(d,p);
};
buildHouseStage=buildHouseStage253;
window.__houseIntegrity255=function(){
  return{mats:Object.assign({},S.mats||{}),plot:S.plot||null,
    build:window.__houseBuild253?window.__houseBuild253():null}};

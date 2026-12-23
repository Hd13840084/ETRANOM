/* v256 server coin cost for house plans: choosing a plan charges the
   upgrade difference houseCost(type)-houseCost(max(current,1)) on the
   server (plot claim already paid the type-1 price), deducted from the
   cloud save in the same transaction as recording the plan. Local coins
   only change after the server confirms; the offline/missing-RPC fallback
   deducts the same difference locally. Re-choosing the in-progress plan
   never charges again. */
function houseCoinCost256(t){
  const cur=(myPlot()&&myPlot().type)||0;
  return Math.max(0,houseCost(t)-houseCost(Math.max(cur,1)));
}
chooseHouseType253=async function(d,p,t){
  const mine=myPlot();if(!mine||mine.district!==d||mine.plot!==p||!Number.isInteger(t)||t<1||t>20)return toast('این قطعه مال تو نیست یا ساختمان درست نیست.');if(t<=(mine.type||0))return toast('این ساختمان یا بالاترش را ساخته‌ای.'); /* v408 own-plot and no-downgrade guards */
  if(S.lv<houseLevel(t))return toast('سطح '+fa(houseLevel(t))+' لازم است.');
  const b=houseBuildState253();
  if(b&&!b.complete&&b.type&&b.type!==t)
    return toast('اول ساخت فعلی را کامل کن؛ نقشه وسط ساخت عوض نمی‌شود.');
  if(b&&!b.complete&&b.type===t)return showHouseBuild253(d,p);
  const cost=houseCoinCost256(t);
  if(S.coins<cost)
    return toast('سکه کافی نیست؛ هزینه ارتقای این ساختمان 🪙 '+fa(cost)+' است.');
  const uid502=accountId502();await houseFlush255();if(!accountCurrent502(uid502))return;
  const r=await houseRpc255('etranom_house_build_choose_v253',{p_type:t});
  if(r.stale||!accountCurrent502(uid502))return; /* v507 stale plan dropped */
  if(!r.ok&&!r.missing){
    const m=(r.error&&r.error.message)||'';
    if(/insufficient coins/.test(m))
      return toast('سکه در ذخیره ابری کافی نیست؛ چیزی کم نشد و نقشه ثبت نشد.');
    return houseServerToast255(r);
  }
  if(r.ok&&r.data&&isFinite(r.data.coins))S.coins=Math.max(0,Math.min(999999999,Math.floor(r.data.coins))); /* v393 server reply cap */
  else S.coins-=cost;
  S.houseBuild={district:d,plot:p,type:t,stage:0,delivered:{},
    complete:false,startedAt:Date.now()};
  houseSyncLegacy255();
  if(legacySave&&legacySave.ashCityV150)legacySave.ashCityV150.coins=S.coins;
  hud();save();showHouseBuild253(d,p);
  if(cost>0)toast('🪙 هزینه ارتقای ساختمان پرداخت شد: '+fa(cost)+' سکه.');
};
chooseHouseType=chooseHouseType253;
window.__houseCoinCost256=function(t){return{type:t,cost:houseCoinCost256(t),
  coins:S.coins}};

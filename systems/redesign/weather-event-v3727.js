// ETRANOM V3727-V3735 daily weather blessing + rotating world event reward
export const WEATHERS=[
 {id:'ash_rain',name:'باران خاکستر',effect:'materials',amount:8},
 {id:'purple_fog',name:'مه ارغوانی',effect:'xp',amount:60},
 {id:'ash_sun',name:'آفتاب خاکستری',effect:'gold',amount:120},
 {id:'ruin_storm',name:'طوفان ویرانه',effect:'heal',amount:9999}];
export const EVENTS=[
 {id:'market_day',name:'روز بازار رن',needWins:0,gold:150,xp:0},
 {id:'hunt_day',name:'روز شکار جنگل سوخته',needWins:3,gold:100,xp:80},
 {id:'guild_day',name:'روز انجمن تورن',needWins:5,gold:250,xp:50}];
export function weatherOfDay(dayIndex){return WEATHERS[((dayIndex%4)+4)%4];}
export function eventOfDay(dayIndex){return EVENTS[((dayIndex%3)+3)%3];}
export function claimWeather(prog,dayIndex,dayKey){
  if(prog.weatherClaimDay===dayKey)return {ok:false,reason:'claimed'};
  const w=weatherOfDay(dayIndex);prog.weatherClaimDay=dayKey;
  if(w.effect==='materials'){
    if(typeof prog.materials==='number')prog.materials+=w.amount;
    else{prog.materials=prog.materials||{};prog.materials.ash=(prog.materials.ash||0)+w.amount;}
  }
  if(w.effect==='xp')prog.xp=(prog.xp||0)+w.amount;
  if(w.effect==='gold')prog.gold=(prog.gold||0)+w.amount;
  if(w.effect==='heal')prog.hp=prog.maxHp||243;
  return {ok:true,weather:w};
}
export function claimEvent(prog,dayIndex,dayKey){
  if(prog.eventClaimDay===dayKey)return {ok:false,reason:'claimed'};
  const e=eventOfDay(dayIndex);
  if((prog.wins||0)<e.needWins)return {ok:false,reason:'wins',need:e.needWins,event:e};
  prog.eventClaimDay=dayKey;
  const scale=1+Math.floor(((prog.level||1)-1)/10);
  const gold=e.gold*scale,xp=e.xp*scale;
  prog.gold=(prog.gold||0)+gold;prog.xp=(prog.xp||0)+xp;prog.eventsDone=(prog.eventsDone||0)+1;
  return {ok:true,event:e,gold,xp};
}
export function auditWeatherEventV3727(){
  const p={gold:0,xp:0,materials:0,wins:10,level:21,hp:10,maxHp:243};
  const w=claimWeather(p,2,'d1'),w2=claimWeather(p,2,'d1');
  const e=claimEvent(p,0,'d1');
  return {ok:w.ok&&!w2.ok&&e.ok&&p.gold===120+450&&p.eventsDone===1,gold:p.gold,weather:w.weather.name,event:e.event.name};
}

// ETRANOM V3645-V3653 settlements services + professions live logic
export const SETTLEMENTS_V3645=[
 {id:'grainfield',nameFa:'آبادی کشتزار',npcs:['امید آسیابان','طلا نانوا','وارو کدخدا','وسا گیاه‌شناس'],service:'نان و غله',cost:30,effect:'hp'},
 {id:'rootwood',nameFa:'آبادی ریشه‌چوب',npcs:['داران اره‌کش','نیما نجار','سورین شکارچی'],service:'چوب و شکار',cost:40,effect:'material'},
 {id:'ironhollow',nameFa:'آبادی سنگ‌آهن',npcs:['کاوه معدنچی','روها ذوب‌کار','بوران سنگ‌تراش'],service:'سنگ و آهن',cost:50,effect:'power'}];
export const PROFESSIONS_V3645=['آهنگری','کیمیاگری','افسونگری','آشپزی','ماهیگیری','معدن‌کاری','گیاه‌شناسی','خیاطی','جواهرسازی','مهندسی باروت'];
export function settlementService(prog,id){
  const s=SETTLEMENTS_V3645.find(x=>x.id===id); if(!s) return {ok:false};
  if((prog.gold||0)<s.cost) return {ok:false,reason:'gold',cost:s.cost};
  prog.gold-=s.cost; prog.settlement=id;
  prog.materials=prog.materials||{};
  if(s.effect==='hp') prog.hp=Math.min(prog.maxHp||243,(prog.hp||243)+80);
  else if(s.effect==='material') prog.materials['چوب ریشه']=(prog.materials['چوب ریشه']||0)+3;
  else {prog.materials['سنگ آهن']=(prog.materials['سنگ آهن']||0)+3; prog.power=(prog.power||0)+1;}
  prog.settlementVisits=(prog.settlementVisits||0)+1;
  return {ok:true,settlement:s};
}
export function trainProfession(prog,name){
  if(!PROFESSIONS_V3645.includes(name)) return {ok:false};
  prog.professions=prog.professions||{};
  const lv=prog.professions[name]||0;
  if(lv>=10) return {ok:false,reason:'max'};
  const cost=40*(lv+1);
  if((prog.gold||0)<cost) return {ok:false,reason:'gold',cost};
  prog.gold-=cost; prog.professions[name]=lv+1;
  prog.xp=(prog.xp||0)+30*(lv+1);
  return {ok:true,level:lv+1,cost};
}
export function auditSettlementsV3645(){
  const p={gold:5000,hp:100,materials:{}};
  const a=SETTLEMENTS_V3645.map(s=>settlementService(p,s.id).ok);
  const pr=PROFESSIONS_V3645.map(n=>trainProfession(p,n).ok);
  return {ok:a.every(Boolean)&&pr.every(Boolean)&&SETTLEMENTS_V3645.length===3&&PROFESSIONS_V3645.length===10,visits:p.settlementVisits,gold:p.gold};
}

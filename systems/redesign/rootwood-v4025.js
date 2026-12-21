// ETRANOM V4025-V4033 Rootwood sawmill carpenter
export function upgradeSawmill(prog){
  prog.sawTier=prog.sawTier||1;
  if(prog.sawTier>=10)return {ok:false,reason:'max'};
  const cost=160*prog.sawTier;
  if((prog.gold||0)<cost)return {ok:false,reason:'gold',need:cost};
  prog.gold-=cost;prog.sawTier+=1;prog.power=(prog.power||0)+2;
  return {ok:true,tier:prog.sawTier,cost};
}
export function dailyWood(prog,day){
  prog.woodDone=prog.woodDone||{};
  if(prog.woodDone[day])return {ok:false,reason:'done'};
  prog.woodDone[day]=true;
  const wood=2+(prog.sawTier||1);
  prog.materials=(prog.materials||0)+wood;prog.xp=(prog.xp||0)+25;
  return {ok:true,wood,materials:prog.materials};
}
export function craftBow(prog){
  if((prog.materials||0)<6)return {ok:false,reason:'materials',need:6};
  if((prog.gold||0)<60)return {ok:false,reason:'gold',need:60};
  prog.materials-=6;prog.gold-=60;prog.power=(prog.power||0)+4;prog.bows=(prog.bows||0)+1;
  return {ok:true,power:prog.power,bows:prog.bows};
}
export function auditRootwoodV4025(){
  const p={gold:400,power:10,xp:0,materials:10};
  const a=upgradeSawmill(p),b=dailyWood(p,'2026-12-21'),c=dailyWood(p,'2026-12-21'),d=craftBow(p);
  return {ok:a.ok&&b.ok&&!c.ok&&d.ok&&p.sawTier===2&&p.gold===180&&p.power===16&&p.materials===8,tier:p.sawTier,gold:p.gold,power:p.power,materials:p.materials};
}

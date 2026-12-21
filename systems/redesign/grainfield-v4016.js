// ETRANOM V4016-V4024 Grainfield mill bakery
export function upgradeMill(prog){
  prog.millTier=prog.millTier||1;
  if(prog.millTier>=10)return {ok:false,reason:'max'};
  const cost=150*prog.millTier;
  if((prog.gold||0)<cost)return {ok:false,reason:'gold',need:cost};
  prog.gold-=cost;prog.millTier+=1;prog.power=(prog.power||0)+1;
  return {ok:true,tier:prog.millTier,cost};
}
export function dailyBread(prog,day){
  prog.breadDone=prog.breadDone||{};
  if(prog.breadDone[day])return {ok:false,reason:'done'};
  if((prog.gold||0)<30)return {ok:false,reason:'gold',need:30};
  prog.breadDone[day]=true;prog.gold-=30;
  prog.hp=Math.min(243+20*((prog.millTier||1)-1),(prog.hp||243)+80);prog.xp=(prog.xp||0)+20;
  return {ok:true,hp:prog.hp,xp:prog.xp};
}
export function grainHarvest(prog,day){
  prog.harvestDone=prog.harvestDone||{};
  if(prog.harvestDone[day])return {ok:false,reason:'done'};
  if((prog.wins||0)<2)return {ok:false,reason:'wins',need:2};
  prog.harvestDone[day]=true;
  const gold=80+30*(prog.millTier||1);
  prog.gold=(prog.gold||0)+gold;prog.herbs=(prog.herbs||0)+3;
  return {ok:true,gold,herbs:prog.herbs};
}
export function auditGrainfieldV4016(){
  const p={gold:400,power:10,hp:100,xp:0,herbs:0,wins:5};
  const a=upgradeMill(p),b=dailyBread(p,'2026-12-21'),c=dailyBread(p,'2026-12-21'),d=grainHarvest(p,'2026-12-21');
  return {ok:a.ok&&b.ok&&!c.ok&&d.ok&&p.millTier===2&&p.gold===360&&p.hp===180&&p.herbs===3,tier:p.millTier,gold:p.gold,hp:p.hp,herbs:p.herbs};
}

// ETRANOM V4034-V4042 Ironhollow mine smelter
export function upgradeSmelter(prog){
  prog.smelterTier=prog.smelterTier||1;
  if(prog.smelterTier>=10)return {ok:false,reason:'max'};
  const cost=180*prog.smelterTier;
  if((prog.gold||0)<cost)return {ok:false,reason:'gold',need:cost};
  prog.gold-=cost;prog.smelterTier+=1;prog.power=(prog.power||0)+2;
  return {ok:true,tier:prog.smelterTier,cost};
}
export function dailyOre(prog,day){
  prog.oreDone=prog.oreDone||{};
  if(prog.oreDone[day])return {ok:false,reason:'done'};
  prog.oreDone[day]=true;
  const ore=2+(prog.smelterTier||1);
  prog.ore=(prog.ore||0)+ore;prog.xp=(prog.xp||0)+30;
  return {ok:true,ore,total:prog.ore};
}
export function forgeIngot(prog){
  if((prog.ore||0)<4)return {ok:false,reason:'ore',need:4};
  if((prog.gold||0)<40)return {ok:false,reason:'gold',need:40};
  prog.ore-=4;prog.gold-=40;prog.power=(prog.power||0)+3;prog.ingots=(prog.ingots||0)+1;
  return {ok:true,power:prog.power,ingots:prog.ingots};
}
export function auditIronhollowV4034(){
  const p={gold:500,power:10,xp:0,ore:6};
  const a=upgradeSmelter(p),b=dailyOre(p,'2026-12-21'),c=dailyOre(p,'2026-12-21'),d=forgeIngot(p);
  return {ok:a.ok&&b.ok&&!c.ok&&d.ok&&p.smelterTier===2&&p.gold===280&&p.power===15&&p.ore===6,tier:p.smelterTier,gold:p.gold,power:p.power,ore:p.ore};
}

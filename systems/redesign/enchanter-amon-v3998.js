// ETRANOM V3998-V4006 Amon enchanter shop
export function upgradeEnchanter(prog){
  prog.enchanterTier=prog.enchanterTier||1;
  if(prog.enchanterTier>=10)return {ok:false,reason:'max'};
  const cost=180*prog.enchanterTier;
  if((prog.gold||0)<cost)return {ok:false,reason:'gold',need:cost};
  prog.gold-=cost;prog.enchanterTier+=1;prog.power=(prog.power||0)+2;
  return {ok:true,tier:prog.enchanterTier,cost};
}
export function dailyEnchant(prog,day){
  prog.enchantDone=prog.enchantDone||{};
  if(prog.enchantDone[day])return {ok:false,reason:'done'};
  const cost=80;
  if((prog.gold||0)<cost)return {ok:false,reason:'gold',need:cost};
  prog.enchantDone[day]=true;prog.gold-=cost;prog.power=(prog.power||0)+1;
  return {ok:true,cost,power:prog.power};
}
export function craftRune(prog){
  if((prog.ore||0)<3)return {ok:false,reason:'ore',need:3};
  if((prog.gold||0)<50)return {ok:false,reason:'gold',need:50};
  prog.ore-=3;prog.gold-=50;prog.power=(prog.power||0)+3;prog.runes=(prog.runes||0)+1;
  return {ok:true,runes:prog.runes,power:prog.power};
}
export function auditEnchanterV3998(){
  const p={gold:600,power:10,ore:5};
  const a=upgradeEnchanter(p),b=dailyEnchant(p,'2026-12-21'),c=dailyEnchant(p,'2026-12-21'),d=craftRune(p);
  return {ok:a.ok&&b.ok&&!c.ok&&d.ok&&p.enchanterTier===2&&p.gold===290&&p.power===16&&p.ore===2,tier:p.enchanterTier,gold:p.gold,power:p.power};
}

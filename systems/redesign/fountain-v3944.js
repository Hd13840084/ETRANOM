// ETRANOM V3944-V3952 central fountain tiers blessing bottling
export function upgradeFountain(prog){
  prog.fountainTier=prog.fountainTier||1;
  if(prog.fountainTier>=10)return {ok:false,reason:'max'};
  const cost=100*prog.fountainTier;
  if((prog.gold||0)<cost)return {ok:false,reason:'gold',need:cost};
  prog.gold-=cost;prog.fountainTier+=1;prog.power=(prog.power||0)+1;
  prog.hp=243+prog.fountainTier*10;
  return {ok:true,tier:prog.fountainTier,cost,hp:prog.hp};
}
export function fountainBlessing(prog,day){
  prog.fountainBlessed=prog.fountainBlessed||{};
  if(prog.fountainBlessed[day])return {ok:false,reason:'done'};
  const tier=prog.fountainTier||1;
  prog.fountainBlessed[day]=true;prog.hp=243+tier*10;prog.xp=(prog.xp||0)+20*tier;
  return {ok:true,hp:prog.hp,xp:20*tier};
}
export function bottleFountainWater(prog){
  if((prog.gold||0)<20)return {ok:false,reason:'gold',need:20};
  prog.gold-=20;prog.potions=(prog.potions||0)+1;prog.fountainBottles=(prog.fountainBottles||0)+1;
  return {ok:true,potions:prog.potions};
}
export function auditFountainV3944(){
  const p={gold:300,power:0,hp:50,xp:0,potions:0};
  const a=upgradeFountain(p),b=fountainBlessing(p,'2026-12-21'),c=fountainBlessing(p,'2026-12-21'),d=bottleFountainWater(p);
  return {ok:a.ok&&b.ok&&!c.ok&&d.ok&&p.fountainTier===2&&p.hp===263&&p.gold===180&&p.potions===1,tier:p.fountainTier,hp:p.hp,gold:p.gold};
}

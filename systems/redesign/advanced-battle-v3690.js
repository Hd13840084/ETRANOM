// ETRANOM V3690-V3698 advanced battle: combo, guard, potion, flee, crit training
export function comboHit(prog){
  const base=24+(prog.level||1)*4+(prog.power||0);
  const combo=prog.combo||0;
  const dmg=Math.round(base*(1+combo*0.08));
  prog.combo=Math.min(10,combo+1); prog.comboHits=(prog.comboHits||0)+1;
  return {ok:true,dmg,combo:prog.combo};
}
export function guardStance(prog){
  prog.guardStance=true; prog.guards=(prog.guards||0)+1;
  return {ok:true,reduction:0.5};
}
export function incomingDamage(prog,raw){
  const dmg=prog.guardStance?Math.ceil(raw*0.5):raw;
  prog.guardStance=false; prog.hp=Math.max(1,(prog.hp||100)-dmg);
  return {ok:true,dmg,hp:prog.hp};
}
export function battlePotion(prog){
  if((prog.potions||0)<1) return {ok:false,reason:'potion'};
  prog.potions--; const heal=Math.round(((prog.maxHp||200))*0.4);
  prog.hp=Math.min(prog.maxHp||200,(prog.hp||100)+heal);
  prog.battlePotionsUsed=(prog.battlePotionsUsed||0)+1;
  return {ok:true,heal,hp:prog.hp};
}
export function fleeBattle(prog){
  prog.combo=0; prog.flees=(prog.flees||0)+1; prog.region=prog.region||1;
  return {ok:true,flees:prog.flees};
}
export function critTraining(prog){
  const cost=100+((prog.critLevel||0)*100);
  if((prog.gold||0)<cost) return {ok:false,reason:'gold',cost};
  if((prog.critLevel||0)>=10) return {ok:false,reason:'max'};
  prog.gold-=cost; prog.critLevel=(prog.critLevel||0)+1; prog.power=(prog.power||0)+2;
  return {ok:true,critLevel:prog.critLevel,critChance:18+prog.critLevel*2};
}
export function auditAdvancedBattleV3690(){
  const p={level:10,power:20,gold:1000,potions:2,hp:50,maxHp:200};
  const c=comboHit(p),g=guardStance(p),i=incomingDamage(p,40),bp=battlePotion(p),ct=critTraining(p);
  return {ok:c.dmg>0&&i.dmg===20&&bp.ok&&ct.ok&&p.power===22,dmg:c.dmg,hp:p.hp,crit:ct.critChance};
}

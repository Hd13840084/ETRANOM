// ETRANOM V3935-V3943 north gate guards and daily defense
export const WAVES=[['موج گرگ‌های خاکستر',25,180,90],['موج مردگان جنگل سوخته',60,420,210],['موج جادوگران مرده',110,900,450]];
export function upgradeGateGuard(prog){
  prog.gateGuardLevel=prog.gateGuardLevel||1;
  if(prog.gateGuardLevel>=10)return {ok:false,reason:'max'};
  const cost=120*prog.gateGuardLevel;
  if((prog.gold||0)<cost)return {ok:false,reason:'gold',need:cost};
  prog.gold-=cost;prog.gateGuardLevel+=1;prog.power=(prog.power||0)+2;
  return {ok:true,level:prog.gateGuardLevel,cost};
}
export function defendWave(prog,i,day){
  if(i<0||i>=WAVES.length)return {ok:false,reason:'kind'};
  prog.gateDefenseDone=prog.gateDefenseDone||{};
  const key=day+':'+i;
  if(prog.gateDefenseDone[key])return {ok:false,reason:'done'};
  const w=WAVES[i];
  if((prog.power||0)<w[1])return {ok:false,reason:'power',need:w[1]};
  prog.gateDefenseDone[key]=true;prog.gold=(prog.gold||0)+w[2];prog.xp=(prog.xp||0)+w[3];
  prog.gateDefenses=(prog.gateDefenses||0)+1;
  return {ok:true,name:w[0],gold:w[2],xp:w[3]};
}
export function repairGate(prog){
  if((prog.materials||0)<5)return {ok:false,reason:'materials'};
  prog.materials-=5;prog.gold=(prog.gold||0)+150;prog.power=(prog.power||0)+1;prog.gateRepairs=(prog.gateRepairs||0)+1;
  return {ok:true,gold:150};
}
export function auditGateDefenseV3935(){
  const p={gold:500,power:70,materials:5,xp:0};
  const a=upgradeGateGuard(p),b=defendWave(p,1,'2026-12-21'),c=defendWave(p,1,'2026-12-21'),d=defendWave(p,2,'2026-12-21'),e=repairGate(p);
  return {ok:a.ok&&b.ok&&!c.ok&&!d.ok&&e.ok&&p.gateGuardLevel===2&&p.power===73&&p.gold===950,level:p.gateGuardLevel,power:p.power,gold:p.gold};
}

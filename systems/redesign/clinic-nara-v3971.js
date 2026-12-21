// ETRANOM V3971-V3979 Nara clinic advanced
export function upgradeClinic(prog){
  prog.clinicTier=prog.clinicTier||1;
  if(prog.clinicTier>=10)return {ok:false,reason:'max'};
  const cost=130*prog.clinicTier;
  if((prog.gold||0)<cost)return {ok:false,reason:'gold',need:cost};
  prog.gold-=cost;prog.clinicTier+=1;prog.power=(prog.power||0)+1;
  return {ok:true,tier:prog.clinicTier,cost};
}
export function clinicTreat(prog,day){
  prog.clinicDone=prog.clinicDone||{};
  if(prog.clinicDone[day])return {ok:false,reason:'done'};
  const tier=prog.clinicTier||1,cost=Math.max(5,30-2*tier);
  if((prog.gold||0)<cost)return {ok:false,reason:'gold',need:cost};
  prog.clinicDone[day]=true;prog.gold-=cost;
  prog.hp=243+tier*15;prog.mana=196+tier*5;
  return {ok:true,cost,hp:prog.hp,mana:prog.mana};
}
export function craftAntidote(prog){
  if((prog.herbs||0)<3)return {ok:false,reason:'herbs',need:3};
  prog.herbs-=3;prog.potions=(prog.potions||0)+1;prog.antidotes=(prog.antidotes||0)+1;
  let power=false;
  if(prog.antidotes%5===0){prog.power=(prog.power||0)+1;power=true;}
  return {ok:true,potions:prog.potions,power};
}
export function healthBlessing(prog,day){
  prog.healthBlessDone=prog.healthBlessDone||{};
  if(prog.healthBlessDone[day])return {ok:false,reason:'done'};
  prog.healthBlessDone[day]=true;
  const xp=10+5*(prog.clinicTier||1);
  prog.xp=(prog.xp||0)+xp;prog.hp=243+(prog.clinicTier||1)*15;
  return {ok:true,xp,hp:prog.hp};
}
export function auditClinicV3971(){
  const p={gold:500,power:0,herbs:6,xp:0,hp:10,potions:0};
  const a=upgradeClinic(p),b=clinicTreat(p,'2026-12-21'),c=clinicTreat(p,'2026-12-21'),d=craftAntidote(p),e=healthBlessing(p,'2026-12-21');
  return {ok:a.ok&&b.ok&&!c.ok&&d.ok&&e.ok&&p.clinicTier===2&&p.herbs===3&&p.potions===1&&p.gold===344&&p.hp===273,tier:p.clinicTier,gold:p.gold,hp:p.hp};
}

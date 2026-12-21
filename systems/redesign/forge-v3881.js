// ETRANOM V3881-V3889 advanced forge refine sharpen polish
export function refine(prog){
  prog.refineLevel=prog.refineLevel||0;
  if(prog.refineLevel>=10)return {ok:false,reason:'max'};
  const gold=100*(prog.refineLevel+1),mat=2+prog.refineLevel;
  if((prog.gold||0)<gold)return {ok:false,reason:'gold',need:gold};
  if((prog.materials||0)<mat)return {ok:false,reason:'materials',need:mat};
  prog.gold-=gold;prog.materials-=mat;prog.refineLevel++;prog.power=(prog.power||0)+3;
  return {ok:true,level:prog.refineLevel,power:3};
}
export function sharpen(prog,day){
  prog.sharpenDone=prog.sharpenDone||{};
  if(prog.sharpenDone[day])return {ok:false,reason:'done'};
  if((prog.gold||0)<30)return {ok:false,reason:'gold',need:30};
  prog.gold-=30;prog.sharpenDone[day]=true;prog.power=(prog.power||0)+1;prog.sharpens=(prog.sharpens||0)+1;
  return {ok:true,power:1};
}
export function polish(prog){
  if((prog.materials||0)<2)return {ok:false,reason:'materials',need:2};
  prog.materials-=2;prog.hp=(prog.hp||0)+40;prog.polishes=(prog.polishes||0)+1;
  return {ok:true,hp:40};
}
export function auditForgeV3881(){
  const p={gold:1000,materials:20,power:0,hp:100};
  const a=refine(p),b=sharpen(p,'2026-12-21'),c=sharpen(p,'2026-12-21'),d=polish(p);
  return {ok:a.ok&&b.ok&&!c.ok&&d.ok&&p.power===4&&p.hp===140&&p.gold===870,power:p.power,gold:p.gold};
}

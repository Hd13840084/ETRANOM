// ETRANOM V3953-V3961 Ash City watchtower scouting
export const SCOUTS=[['دیده‌بانی جنگل سوخته',1,3,80],['دیده‌بانی آبادی‌ها',11,6,200],['دیده‌بانی قلعه تاریک',51,12,600]];
export function upgradeWatchtower(prog){
  prog.watchtowerLevel=prog.watchtowerLevel||1;
  if(prog.watchtowerLevel>=10)return {ok:false,reason:'max'};
  const cost=140*prog.watchtowerLevel;
  if((prog.gold||0)<cost)return {ok:false,reason:'gold',need:cost};
  prog.gold-=cost;prog.watchtowerLevel+=1;prog.power=(prog.power||0)+2;
  return {ok:true,level:prog.watchtowerLevel,cost};
}
export function scout(prog,i,day){
  if(i<0||i>=SCOUTS.length)return {ok:false,reason:'kind'};
  prog.scoutDone=prog.scoutDone||{};
  const key=day+':'+i;
  if(prog.scoutDone[key])return {ok:false,reason:'done'};
  const s=SCOUTS[i];
  if((prog.level||1)<s[1])return {ok:false,reason:'level',need:s[1]};
  prog.scoutDone[key]=true;prog.materials=(prog.materials||0)+s[2];prog.gold=(prog.gold||0)+s[3];
  prog.scouts=(prog.scouts||0)+1;
  let gem=false;
  if(prog.scouts%5===0){prog.gems=(prog.gems||0)+1;gem=true;}
  return {ok:true,name:s[0],materials:s[2],gold:s[3],gem};
}
export function auditWatchtowerV3953(){
  const p={gold:500,power:0,level:11,materials:0,gems:0,scouts:4};
  const a=upgradeWatchtower(p),b=scout(p,1,'2026-12-21'),c=scout(p,1,'2026-12-21'),d=scout(p,2,'2026-12-21');
  return {ok:a.ok&&b.ok&&b.gem&&!c.ok&&!d.ok&&p.watchtowerLevel===2&&p.materials===6&&p.gems===1&&p.gold===560,level:p.watchtowerLevel,materials:p.materials,gold:p.gold};
}

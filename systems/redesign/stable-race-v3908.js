// ETRANOM V3908-V3916 Mira stable mount feed train race
export const RACES=[['مسابقه روستا',1,120,60],['مسابقه جنگل سوخته',3,300,150],['مسابقه دروازه شمالی',6,650,320],['مسابقه قهرمان خاکستر',10,1400,700]];
export function feedMount(prog){
  if((prog.herbs||0)<2)return {ok:false,reason:'herbs'};
  prog.herbs-=2;prog.mountEnergy=(prog.mountEnergy||0)+1;return {ok:true,energy:prog.mountEnergy};
}
export function trainMount(prog){
  prog.mountLevel=prog.mountLevel||1;
  if(prog.mountLevel>=10)return {ok:false,reason:'max'};
  const cost=80*prog.mountLevel;
  if((prog.gold||0)<cost)return {ok:false,reason:'gold',need:cost};
  prog.gold-=cost;prog.mountLevel+=1;prog.power=(prog.power||0)+2;
  return {ok:true,level:prog.mountLevel,cost};
}
export function raceMount(prog,i,day){
  if(i<0||i>=RACES.length)return {ok:false,reason:'kind'};
  prog.raceDone=prog.raceDone||{};const key=day+':'+i;
  if(prog.raceDone[key])return {ok:false,reason:'done'};
  const r=RACES[i];
  if((prog.mountLevel||1)<r[1])return {ok:false,reason:'level',need:r[1]};
  if((prog.mountEnergy||0)<1)return {ok:false,reason:'energy'};
  prog.mountEnergy-=1;prog.raceDone[key]=true;
  prog.gold=(prog.gold||0)+r[2];prog.xp=(prog.xp||0)+r[3];prog.races=(prog.races||0)+1;
  return {ok:true,name:r[0],gold:r[2],xp:r[3]};
}
export function auditStableRaceV3908(){
  const p={gold:500,xp:0,power:0,herbs:4,mountLevel:1,mountEnergy:0};
  const a=feedMount(p),b=trainMount(p),c=raceMount(p,0,'2026-12-21'),d=raceMount(p,0,'2026-12-21'),e=raceMount(p,3,'2026-12-21');
  return {ok:a.ok&&b.ok&&c.ok&&!d.ok&&e.reason==='level'&&p.gold===540&&p.xp===60&&p.power===2&&p.mountLevel===2,gold:p.gold,xp:p.xp,level:p.mountLevel};
}

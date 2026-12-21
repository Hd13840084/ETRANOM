// ETRANOM V3836-V3844 daily training and NPC duels
export const TRAININGS=[['تمرین شمشیر',10,60,40],['تمرین تیراندازی',25,90,60],['تمرین جادو',45,130,90]];
export const DUELS=[['آردن نگهبان',30,150],['تورن رئیس انجمن',60,300],['برام آهنگر',90,500]];
export function train(prog,kind,today){
  if(kind<0||kind>=TRAININGS.length)return {ok:false,reason:'kind'};
  prog.trainDone=prog.trainDone||{};const key=today+':'+kind;
  if(prog.trainDone[key])return {ok:false,reason:'already'};
  const t=TRAININGS[kind];
  if((prog.power||0)<t[1])return {ok:false,reason:'power',need:t[1]};
  prog.trainDone[key]=true;prog.trainings=(prog.trainings||0)+1;
  prog.xp=(prog.xp||0)+t[2];prog.gold=(prog.gold||0)+t[3];
  return {ok:true,xp:t[2],gold:t[3],total:prog.trainings};
}
export function duel(prog,kind,today){
  if(kind<0||kind>=DUELS.length)return {ok:false,reason:'kind'};
  prog.duelDone=prog.duelDone||{};const key=today+':'+kind;
  if(prog.duelDone[key])return {ok:false,reason:'already'};
  const d=DUELS[kind];
  if((prog.power||0)<d[1])return {ok:false,reason:'power',need:d[1]};
  prog.duelDone[key]=true;prog.duelsWon=(prog.duelsWon||0)+1;
  prog.gold=(prog.gold||0)+d[2];prog.xp=(prog.xp||0)+80;
  return {ok:true,gold:d[2],xp:80,total:prog.duelsWon};
}
export function auditTrainingDuelV3836(){
  const p={power:100,gold:0,xp:0};
  let ok=true;
  for(let i=0;i<3;i++)ok=train(p,i,'2026-12-21').ok&&ok;
  for(let i=0;i<3;i++)ok=duel(p,i,'2026-12-21').ok&&ok;
  const dup=train(p,0,'2026-12-21');
  return {ok:ok&&!dup.ok&&p.trainings===3&&p.duelsWon===3&&p.gold===1140,gold:p.gold};
}

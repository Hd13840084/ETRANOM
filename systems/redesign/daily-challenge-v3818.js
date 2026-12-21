// ETRANOM V3818-V3826 daily challenge tiers streak chest
export const TIERS=[['برنزی',15,100,50],['نقره‌ای',40,220,110],['طلایی',80,400,200]];
export function challenge(prog,tier,today){
  if(tier<0||tier>=TIERS.length)return {ok:false,reason:'tier'};
  prog.challengeDone=prog.challengeDone||{};
  const key=today+':'+tier;
  if(prog.challengeDone[key])return {ok:false,reason:'already'};
  const need=TIERS[tier][1];
  if((prog.power||0)<need)return {ok:false,reason:'power',need};
  prog.challengeDone[key]=true;prog.challenges=(prog.challenges||0)+1;
  const gold=TIERS[tier][2]+Math.min(100,prog.level||1)*2,xp=TIERS[tier][3];
  prog.gold=(prog.gold||0)+gold;prog.xp=(prog.xp||0)+xp;
  return {ok:true,gold,xp,total:prog.challenges};
}
export function weeklyChest(prog){
  const ready=Math.floor((prog.challenges||0)/7)-(prog.challengeChests||0);
  if(ready<=0)return {ok:false,reason:'notready',need:7-((prog.challenges||0)%7)};
  prog.challengeChests=(prog.challengeChests||0)+1;
  prog.gold=(prog.gold||0)+500;prog.materials=(prog.materials||0)+10;prog.power=(prog.power||0)+2;
  return {ok:true,gold:500,materials:10,power:2};
}
export function auditDailyChallengeV3818(){
  const p={gold:0,power:100,level:20,xp:0,materials:0};
  let ok=true;
  for(let d=1;d<=3;d++)for(let t=0;t<3;t++)ok=challenge(p,t,'2026-12-'+(20+d)).ok&&ok;
  const dup=challenge(p,0,'2026-12-21'),chest=weeklyChest(p);
  return {ok:ok&&!dup.ok&&chest.ok&&p.challenges===9&&p.power===102,gold:p.gold};
}

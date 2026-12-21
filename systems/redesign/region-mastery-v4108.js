// ETRANOM V4108-V4116 region mastery: 10 regions x 10 levels, cap 100, real saved progress.
export const MASTERY_TIERS=[
 {wins:3,gold:120,xp:60,power:1,fa:'آشنای منطقه'},
 {wins:10,gold:350,xp:180,power:2,fa:'شکارچی منطقه'},
 {wins:25,gold:900,xp:450,power:4,fa:'فرمانروای منطقه'},
];
export function regionUnlocked(prog,region){return (prog.level||1)>=(region-1)*10+1;}
export function claimMastery(prog,region,tier){
  if(region<1||region>10||!MASTERY_TIERS[tier])return{ok:false,reason:'invalid'};
  if(!regionUnlocked(prog,region))return{ok:false,reason:'level',need:(region-1)*10+1};
  prog.regionWins=prog.regionWins||{};prog.masteryClaimed=prog.masteryClaimed||{};
  const wins=prog.regionWins[region]||0,t=MASTERY_TIERS[tier],key=region+':'+tier;
  if(wins<t.wins)return{ok:false,reason:'wins',need:t.wins,wins};
  if(prog.masteryClaimed[key])return{ok:false,reason:'claimed'};
  prog.masteryClaimed[key]=true;prog.gold=(prog.gold||0)+t.gold;prog.xp=(prog.xp||0)+t.xp;prog.power=(prog.power||0)+t.power;
  return{ok:true,tier:t.fa,gold:t.gold,xp:t.xp,power:t.power};
}
export function recordRegionWin(prog,region){
  if(region<1||region>10||!regionUnlocked(prog,region))return{ok:false};
  prog.regionWins=prog.regionWins||{};prog.regionWins[region]=(prog.regionWins[region]||0)+1;
  return{ok:true,wins:prog.regionWins[region]};
}
export function auditRegionMasteryV4108(){
  const p={level:11,gold:0,xp:0,power:0};
  for(let i=0;i<10;i++)recordRegionWin(p,2);
  const a=claimMastery(p,2,0),b=claimMastery(p,2,1),c=claimMastery(p,2,1),d=claimMastery(p,3,0);
  return{ok:a.ok&&b.ok&&!c.ok&&!d.ok&&p.gold===470&&p.power===3,gold:p.gold,xp:p.xp,power:p.power};
}

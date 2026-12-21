// ETRANOM V4117-V4125 Ash Star Forge + live presence rank, unified saved progress.
export const STAR_TIERS=['معمولی','غیرمعمول','کمیاب','حماسی','افسانه‌ای','اسطوره‌ای'];
export function forgeCost(star){return{gold:150+star*150,materials:3+star*2,gems:star>=3?1:0};}
export function upgradeStar(prog){
  prog.gearStar=prog.gearStar||0;
  if(prog.gearStar>=5)return{ok:false,reason:'max'};
  const c=forgeCost(prog.gearStar);
  if((prog.gold||0)<c.gold||(prog.materials||0)<c.materials||(prog.gems||0)<c.gems)
    return{ok:false,reason:'resources',cost:c};
  prog.gold-=c.gold;prog.materials-=c.materials;prog.gems-=c.gems;prog.gearStar++;
  prog.power=(prog.power||0)+3+prog.gearStar;
  return{ok:true,star:prog.gearStar,rarity:STAR_TIERS[prog.gearStar],cost:c};
}
export function presenceScore(prog){
  return (prog.level||1)*100+(prog.wins||0)*10+(prog.bossKills||0)*50+Math.floor((prog.gold||0)/10)+(prog.power||0)*5;
}
export function presenceRank(prog){
  const s=presenceScore(prog);
  const ranks=[[0,'تازه‌وارد خاکستر'],[1000,'ماجراجوی خاکستر'],[3000,'قهرمان خاکستر'],[7000,'فرمانروای خاکستر'],[15000,'افسانه خاکستر']];
  let r=ranks[0][1];for(const x of ranks)if(s>=x[0])r=x[1];
  return{score:s,rank:r};
}
export function auditStarForgeV4117(){
  const p={level:50,gold:5000,materials:50,gems:5,wins:100,bossKills:10,power:100};
  let ok=true;for(let i=0;i<5;i++)ok=upgradeStar(p).ok&&ok;
  const max=upgradeStar(p),rank=presenceRank(p);
  return{ok:ok&&!max.ok&&p.gearStar===5&&rank.score>7000,star:p.gearStar,rarity:STAR_TIERS[p.gearStar],score:rank.score,rank:rank.rank};
}

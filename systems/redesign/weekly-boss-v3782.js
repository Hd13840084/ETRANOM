// ETRANOM V3782-V3790 weekly boss power rank
export function weekKey(date){const d=new Date(date);const y=d.getUTCFullYear();const start=Date.UTC(y,0,1);const w=Math.ceil((((d-start)/86400000)+1)/7);return y+'-W'+w;}
export function weeklyBoss(prog,week){
  if(prog.weeklyBossWeek===week)return {ok:false,reason:'already'};
  const power=prog.power||0,level=Math.min(100,prog.level||1);
  const need=20+level*2;
  if(power<need)return {ok:false,reason:'power',need,power};
  prog.weeklyBossWeek=week;
  const gold=300+level*20,xp=100+level*10;
  prog.gold=(prog.gold||0)+gold;prog.xp=(prog.xp||0)+xp;prog.bossKills=(prog.bossKills||0)+1;prog.wins=(prog.wins||0)+1;
  return {ok:true,gold,xp,need};
}
export const POWER_RANKS=[['تازه‌وارد',0],['شکارچی خاکستر',50],['نگهبان شهر',120],['قهرمان ارغوانی',250],['فرمانروای خاکستر',500]];
export function powerRank(prog){
  const s=(prog.power||0)+(prog.wins||0)*2+(prog.bossKills||0)*10;
  let rank=POWER_RANKS[0][0];for(const r of POWER_RANKS)if(s>=r[1])rank=r[0];
  return {score:s,rank};
}
export function claimRankReward(prog){
  const r=powerRank(prog);prog.rankClaimed=prog.rankClaimed||[];
  if(prog.rankClaimed.includes(r.rank))return {ok:false,reason:'already',rank:r.rank};
  prog.rankClaimed.push(r.rank);const gold=100+r.score;prog.gold=(prog.gold||0)+gold;
  return {ok:true,rank:r.rank,gold,score:r.score};
}
export function auditWeeklyBossV3782(){
  const p={level:10,power:100,gold:0,xp:0,wins:20,bossKills:2};
  const a=weeklyBoss(p,'2026-W52'),b=weeklyBoss(p,'2026-W52'),c=claimRankReward(p);
  return {ok:a.ok&&!b.ok&&c.ok&&p.bossKills===3,gold:p.gold,rank:c.rank};
}

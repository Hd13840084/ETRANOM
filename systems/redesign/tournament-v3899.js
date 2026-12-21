// ETRANOM V3899-V3907 weekly tournament tiers champion
export const TIERS=[
 ['برنزی',30,200,100],
 ['نقره‌ای',70,450,220],
 ['طلایی',130,900,450],
 ['قهرمان خاکستر',220,1800,900]
];
export function enterTournament(prog,i,week){
  if(i<0||i>=TIERS.length)return {ok:false,reason:'kind'};
  prog.tournamentDone=prog.tournamentDone||{};
  const key=week+':'+i;
  if(prog.tournamentDone[key])return {ok:false,reason:'done'};
  const t=TIERS[i];
  if((prog.power||0)<t[1])return {ok:false,reason:'power',need:t[1]};
  prog.tournamentDone[key]=true;prog.gold=(prog.gold||0)+t[2];prog.xp=(prog.xp||0)+t[3];
  prog.tournaments=(prog.tournaments||0)+1;
  if(i===3)prog.power=(prog.power||0)+5;
  return {ok:true,name:t[0],gold:t[2],xp:t[3]};
}
export function auditTournamentV3899(){
  const p={gold:0,xp:0,power:150};
  const a=enterTournament(p,2,'2026-W52'),b=enterTournament(p,2,'2026-W52'),c=enterTournament(p,3,'2026-W52');
  return {ok:a.ok&&!b.ok&&c.reason==='power'&&p.gold===900&&p.xp===450,gold:p.gold,xp:p.xp};
}

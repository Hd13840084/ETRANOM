// ETRANOM V3800-V3808 caravan escort routes guard
export const ROUTES=[['کشتزار',10,120],['ریشه‌چوب',25,200],['سنگ‌آهن',40,280]];
export function escort(prog,i,today){
  if(i<0||i>=ROUTES.length)return {ok:false,reason:'route'};
  if(prog.caravanDay===today)return {ok:false,reason:'already'};
  const need=ROUTES[i][1];
  if((prog.power||0)<need)return {ok:false,reason:'power',need};
  prog.caravanDay=today;
  const gold=ROUTES[i][2]+Math.min(100,prog.level||1)*5+(prog.caravanGuard||0)*20;
  const xp=40+i*30;prog.gold=(prog.gold||0)+gold;prog.xp=(prog.xp||0)+xp;
  prog.materials=(prog.materials||0)+2+i;prog.caravans=(prog.caravans||0)+1;
  return {ok:true,gold,xp,materials:2+i};
}
export function upgradeGuard(prog){
  const lvl=prog.caravanGuard||0;
  if(lvl>=5)return {ok:false,reason:'max'};
  const cost=150*(lvl+1);
  if((prog.gold||0)<cost)return {ok:false,reason:'gold',cost};
  prog.gold-=cost;prog.caravanGuard=lvl+1;prog.power=(prog.power||0)+2;
  return {ok:true,level:prog.caravanGuard,cost};
}
export function auditCaravanV3800(){
  const p={gold:1000,power:50,level:10,xp:0,materials:0};
  const a=escort(p,2,'2026-12-21'),b=escort(p,0,'2026-12-21'),c=upgradeGuard(p);
  return {ok:a.ok&&!b.ok&&c.ok&&p.caravans===1&&p.power===52,gold:p.gold};
}

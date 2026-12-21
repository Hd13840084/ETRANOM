// ETRANOM V3745-V3753 seven-day login calendar, offline reward, stamina meal
export const LOGIN_REWARDS=[{gold:100,xp:20},{gold:150,herbs:2},{gold:200,potions:1},{gold:300,ore:3},{gold:400,xp:80},{gold:600,potions:2},{gold:1000,xp:150,ore:5}];
function dayNum(s){return Math.floor(Date.parse(s+'T00:00:00Z')/86400000);}
export function claimLogin(prog,today){
  if(prog.loginCalLast===today)return {ok:false,reason:'already'};
  const gap=prog.loginCalLast?dayNum(today)-dayNum(prog.loginCalLast):1;
  prog.loginCalDay=(gap===1)?((prog.loginCalDay||0)%7)+1:1;
  prog.loginCalLast=today;
  const r=LOGIN_REWARDS[prog.loginCalDay-1];
  for(const k of Object.keys(r))prog[k]=(prog[k]||0)+r[k];
  return {ok:true,day:prog.loginCalDay,reward:r};
}
export function offlineReward(prog,nowMs){
  const last=(prog.offlineLast==null?nowMs:prog.offlineLast);
  const hours=Math.min(24,Math.max(0,Math.floor((nowMs-last)/3600000)));
  prog.offlineLast=nowMs;
  const gold=hours*10,xp=hours*5;
  prog.gold=(prog.gold||0)+gold;prog.xp=(prog.xp||0)+xp;
  return {ok:hours>0,hours,gold,xp};
}
export function staminaMeal(prog){
  if((prog.herbs||0)<2)return {ok:false,reason:'herbs'};
  prog.herbs-=2;prog.hp=Math.min(243,(prog.hp||121)+60);
  return {ok:true,hp:prog.hp};
}
export function auditLoginOfflineV3745(){
  const p={gold:0,xp:0,offlineLast:0};
  const a=claimLogin(p,'2026-12-21'),b=claimLogin(p,'2026-12-21'),c=claimLogin(p,'2026-12-22');
  const o=offlineReward(p,10*3600000);p.herbs=2;const m=staminaMeal(p);
  return {ok:a.ok&&!b.ok&&c.day===2&&o.hours===10&&o.gold===100&&m.ok,gold:p.gold,day:c.day};
}

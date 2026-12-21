// ETRANOM V3773-V3781 life skills tools
export const LIFE_SKILLS=['ماهیگیری رود ورداش','معدن‌کاری سنگ‌آهن','گیاه‌شناسی ریشه‌چوب'];
export function trainLife(prog,i){
  prog.lifeLevels=prog.lifeLevels||[0,0,0];
  if(i<0||i>2)return {ok:false,reason:'skill'};
  const lv=prog.lifeLevels[i]||0;
  if(lv>=10)return {ok:false,reason:'max'};
  const gold=60*(lv+1);
  if((prog.gold||0)<gold)return {ok:false,reason:'gold',gold};
  prog.gold-=gold;prog.lifeLevels[i]=lv+1;
  const gain=2+lv;
  if(i===0)prog.fish=(prog.fish||0)+gain;
  if(i===1)prog.ore=(prog.ore||0)+gain;
  if(i===2)prog.herbs=(prog.herbs||0)+gain;
  return {ok:true,skill:LIFE_SKILLS[i],level:lv+1,gain};
}
export function buyTool(prog){
  prog.toolLevel=prog.toolLevel||0;
  if(prog.toolLevel>=5)return {ok:false,reason:'max'};
  const gold=200*(prog.toolLevel+1);
  if((prog.gold||0)<gold)return {ok:false,reason:'gold',gold};
  prog.gold-=gold;prog.toolLevel++;prog.power=(prog.power||0)+2;
  return {ok:true,level:prog.toolLevel,power:2};
}
export function lifeDaily(prog,today){
  if(prog.lifeDailyDay===today)return {ok:false,reason:'already'};
  prog.lifeDailyDay=today;
  const total=(prog.lifeLevels||[]).reduce((a,b)=>a+b,0);
  const gold=50+total*10;prog.gold=(prog.gold||0)+gold;prog.xp=(prog.xp||0)+30+total*5;
  return {ok:true,gold,xp:30+total*5,total};
}
export function auditLifeSkillsV3773(){
  const p={gold:5000,power:0};
  const a=trainLife(p,0),b=trainLife(p,1),c=buyTool(p),d=lifeDaily(p,'2026-12-21'),e=lifeDaily(p,'2026-12-21');
  return {ok:a.ok&&b.ok&&c.ok&&d.ok&&!e.ok&&p.fish===2&&p.ore===2&&p.power===2,gold:p.gold};
}

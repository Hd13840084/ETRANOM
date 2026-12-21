// ETRANOM V4089-V4097 adventurer guide: next-goal chain from real progress.
export const GUIDE_STEPS=[
 {id:'first_win',fa:'نخستین پیروزی در نبرد',check:p=>(p.wins||0)>=1,gold:50,xp:30},
 {id:'visit_districts',fa:'بازدید از بخش‌های شهر خاکستر',check:p=>(p.districtVisits||0)>=3,gold:80,xp:40},
 {id:'travel',fa:'سفر به یک آبادی یا منطقه',check:p=>(p.travels||0)>=1,gold:80,xp:40},
 {id:'ten_wins',fa:'۱۰ پیروزی در نبرد',check:p=>(p.wins||0)>=10,gold:200,xp:100},
 {id:'boss',fa:'شکست یک باس یا مینی‌باس',check:p=>(p.bossKills||0)>=1,gold:300,xp:150},
 {id:'level11',fa:'رسیدن به سطح ۱۱ و منطقه ۲',check:p=>(p.level||1)>=11,gold:400,xp:200},
 {id:'tower4',fa:'رسیدن به طبقه ۴ برج باستانی',check:p=>(p.towerFloor||0)>=4,gold:500,xp:250},
 {id:'level50',fa:'رسیدن به سطح ۵۰',check:p=>(p.level||1)>=50,gold:1500,xp:800},
 {id:'level100',fa:'رسیدن به سطح ۱۰۰، سقف جهان',check:p=>(p.level||1)>=100,gold:5000,xp:2000},
];
export function nextGoal(prog){
  prog.guideClaimed=prog.guideClaimed||{};
  for(const s of GUIDE_STEPS)if(!prog.guideClaimed[s.id])return s;
  return null;
}
export function claimGuide(prog){
  const s=nextGoal(prog);
  if(!s)return{ok:false,reason:'complete'};
  if(!s.check(prog))return{ok:false,reason:'not_done',step:s.fa};
  prog.guideClaimed[s.id]=true;
  prog.gold=(prog.gold||0)+s.gold;prog.xp=(prog.xp||0)+s.xp;
  return{ok:true,step:s.fa,gold:s.gold,xp:s.xp};
}
export function auditGuideV4089(){
  const p={gold:0,xp:0,wins:12,districtVisits:5,travels:2,bossKills:1,level:11,towerFloor:4};
  let n=0;while(claimGuide(p).ok)n++;
  const next=nextGoal(p);
  return{ok:n===7&&next&&next.id==='level50'&&p.gold===1610,claimed:n,next:next?next.id:null,gold:p.gold};
}

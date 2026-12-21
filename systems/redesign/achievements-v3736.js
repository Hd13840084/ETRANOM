// ETRANOM V3736-V3744 achievements claim, badges, equip title from real progress
export const ACHIEVEMENTS=[
 {id:'wins10',name:'شکارچی جنگل سوخته',stat:'wins',need:10,gold:200,power:0,title:'شکارچی خاکستر'},
 {id:'wins50',name:'کهنه‌سرباز خاکستر',stat:'wins',need:50,gold:800,power:2,title:'کهنه‌سرباز خاکستر'},
 {id:'boss5',name:'باس‌کش شهر خاکستر',stat:'bossKills',need:5,gold:1000,power:3,title:'باس‌کش خاکستر'},
 {id:'level25',name:'ماجراجوی منطقه سوم',stat:'level',need:25,gold:1500,power:3,title:'ماجراجوی ارغوانی'},
 {id:'level50',name:'قهرمان نیمه راه',stat:'level',need:50,gold:3000,power:5,title:'قهرمان خاکستر'},
 {id:'gold10000',name:'ثروتمند بازار رن',stat:'gold',need:10000,gold:2000,power:0,title:'بازرگان خاکستر'},
 {id:'level100',name:'فرمانروای قلعه تاریک',stat:'level',need:100,gold:10000,power:15,title:'فرمانروای خاکستر'}];
export function unlockedAchievements(prog){
  return ACHIEVEMENTS.filter(a=>(prog[a.stat]||0)>=a.need);
}
export function claimAchievements(prog){
  prog.achClaimed=prog.achClaimed||{};
  let gold=0,power=0,claimed=[];
  for(const a of unlockedAchievements(prog)){
    if(prog.achClaimed[a.id])continue;
    prog.achClaimed[a.id]=true;gold+=a.gold;power+=a.power;claimed.push(a.id);
  }
  prog.gold=(prog.gold||0)+gold;prog.power=(prog.power||0)+power;
  prog.badges=Object.keys(prog.achClaimed).length;
  return {ok:claimed.length>0,claimed,gold,power,badges:prog.badges};
}
export function equipBestTitle(prog){
  const un=unlockedAchievements(prog);
  if(!un.length)return {ok:false,reason:'none'};
  prog.title=un[un.length-1].title;
  return {ok:true,title:prog.title};
}
export function auditAchievementsV3736(){
  const p={wins:60,bossKills:6,level:30,gold:500,power:0};
  const c=claimAchievements(p),c2=claimAchievements(p),t=equipBestTitle(p);
  return {ok:c.ok&&!c2.ok&&t.ok&&c.badges===4&&p.power===8,badges:c.badges,gold:p.gold,title:t.title};
}

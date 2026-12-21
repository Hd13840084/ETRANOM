// ETRANOM V4172-V4198 Ash City life: 10 locked NPCs, daily errands, city reputation.
export const CITY_NPCS=[
 {id:'bram',name:'برام',place:'آهنگری',need:'ore',needFa:'سنگ معدن',amount:2,gold:90,xp:35,line:'آتش کوره هنوز زنده است؛ اگر سنگ معدن بیاوری، تیغه‌ات را مثل روز اول می‌کنم.'},
 {id:'ella',name:'الا',place:'مسافرخانه',need:'herbs',needFa:'گیاه دارویی',amount:2,gold:70,xp:30,line:'مسافر خسته در شهر خاکستر همیشه یک کاسه سوپ گرم دارد.'},
 {id:'liora',name:'لیورا',place:'کیمیاگری',need:'herbs',needFa:'گیاه دارویی',amount:3,gold:110,xp:45,line:'خاکستر و گیاه، اگر درست ترکیب شوند، از شمشیر هم تیزترند.'},
 {id:'toren',name:'تورن',place:'انجمن ماجراجویان',need:'materials',needFa:'مواد ساخت',amount:3,gold:120,xp:50,line:'انجمن به ماجراجویی نیاز دارد که فقط قوی نباشد؛ قابل اعتماد هم باشد.'},
 {id:'nara',name:'نارا',place:'درمانگاه',need:'potions',needFa:'معجون',amount:1,gold:80,xp:40,line:'هر معجونی که به درمانگاه می‌رسد، شاید یک نفر را از جنگل برگرداند.'},
 {id:'amon',name:'آمون',place:'افسونگر',need:'gems',needFa:'جواهر',amount:1,gold:220,xp:70,line:'جواهر خام صدا دارد؛ افسون یعنی گوش دادن به همان صدا.'},
 {id:'sena',name:'سنا',place:'معبد آتش',need:'materials',needFa:'مواد ساخت',amount:2,gold:85,xp:42,line:'شعلهٔ معبد برای کسی می‌سوزد که راه برگشت را گم نکرده باشد.'},
 {id:'mira',name:'میرا',place:'اصطبل',need:'herbs',needFa:'گیاه دارویی',amount:2,gold:75,xp:32,line:'اسب‌ها قبل از ما خطر را بو می‌کشند؛ به آن‌ها خوب برس.'},
 {id:'arden',name:'آردن',place:'نگهبانی',need:'ore',needFa:'سنگ معدن',amount:2,gold:95,xp:44,line:'دیوار شهر فقط سنگ نیست؛ نگهبانانی است که شب بیدار می‌مانند.'},
 {id:'ren',name:'رن',place:'بازار بازیکنان',need:'materials',needFa:'مواد ساخت',amount:2,gold:105,xp:38,line:'در بازار رن، اعتبار از طلا سنگین‌تر است.'},
];
export const REP_TIERS=[
 {rep:10,title:'آشنای شهر خاکستر',gold:200,potions:1,power:1},
 {rep:25,title:'دوست شهر خاکستر',gold:500,potions:2,power:2},
 {rep:50,title:'قهرمان شهر خاکستر',gold:1200,potions:3,power:4},
 {rep:100,title:'افسانهٔ شهر خاکستر',gold:3000,potions:5,power:8},
];
export function repTitle(rep){
  let t='تازه‌وارد شهر خاکستر';
  for(const x of REP_TIERS) if(rep>=x.rep) t=x.title;
  return t;
}
export function doErrand(prog,npcId,day){
  const n=CITY_NPCS.find(x=>x.id===npcId);
  if(!n) return {ok:false,reason:'npc'};
  prog.cityErrands=prog.cityErrands||{};
  const key=day+':'+npcId;
  if(prog.cityErrands[key]) return {ok:false,reason:'done',name:n.name};
  if((prog[n.need]||0)<n.amount) return {ok:false,reason:'need',need:n.needFa,amount:n.amount,have:prog[n.need]||0,name:n.name};
  prog[n.need]-=n.amount;
  prog.cityErrands[key]=true;
  prog.cityRep=(prog.cityRep||0)+2;
  prog.gold=(prog.gold||0)+n.gold;
  prog.xp=(prog.xp||0)+n.xp;
  return {ok:true,name:n.name,gold:n.gold,xp:n.xp,rep:prog.cityRep,title:repTitle(prog.cityRep)};
}
export function claimRepTier(prog,tier){
  const t=REP_TIERS[tier];
  if(!t) return {ok:false,reason:'tier'};
  prog.cityRep=prog.cityRep||0; prog.cityRepClaimed=prog.cityRepClaimed||{};
  if(prog.cityRep<t.rep) return {ok:false,reason:'rep',need:t.rep,rep:prog.cityRep};
  if(prog.cityRepClaimed[tier]) return {ok:false,reason:'claimed',title:t.title};
  prog.cityRepClaimed[tier]=true;
  prog.gold=(prog.gold||0)+t.gold;
  prog.potions=(prog.potions||0)+t.potions;
  prog.power=(prog.power||0)+t.power;
  return {ok:true,title:t.title,gold:t.gold,potions:t.potions,power:t.power};
}
export function auditCityLifeV4172(){
  const p={gold:0,xp:0,power:0,potions:0,ore:4,herbs:5,materials:5,gems:1};
  const a=doErrand(p,'bram','2026-12-21');
  const dup=doErrand(p,'bram','2026-12-21');
  const b=doErrand(p,'amon','2026-12-21');
  p.cityRep=25;
  const c=claimRepTier(p,0), d=claimRepTier(p,1), e=claimRepTier(p,1), f=claimRepTier(p,3);
  return {ok:CITY_NPCS.length===10&&a.ok&&!dup.ok&&b.ok&&c.ok&&d.ok&&!e.ok&&!f.ok&&repTitle(25)==='دوست شهر خاکستر',
    npcs:CITY_NPCS.length,gold:p.gold,xp:p.xp,power:p.power,potions:p.potions,title:repTitle(p.cityRep)};
}

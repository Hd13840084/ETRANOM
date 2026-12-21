/* ETRANOM V4531-V4620 walk-only trails: sequential trail markers in Ash City,
   Burnt Forest zones and settlements, plus companion/mount walk spots.
   No buttons, no travel buttons: walk the trail in order. */
export const TRAILS={
 city:[[null,'trail-fountain',.50,.62,'🚩 مسیر خاکستر ۱ · فواره'],[null,'trail-market',.66,.62,'🚩 مسیر خاکستر ۲ · بازار'],[null,'trail-gate',.50,.20,'🚩 مسیر خاکستر ۳ · دروازه شمالی']],
 region:[['region','trail-z1',.14,.86,'🚩 ردپای جنگل ۱'],['region','trail-z2',.30,.86,'🚩 ردپای جنگل ۲'],['region','trail-z3',.46,.86,'🚩 ردپای جنگل ۳'],['region','trail-z4',.62,.86,'🚩 ردپای جنگل ۴'],['region','trail-z5',.78,.86,'🚩 ردپای جنگل ۵'],['region','trail-z6',.92,.86,'🚩 ردپای جنگل ۶ · ویرانه']],
 grainfield:[['grainfield','trail-g1',.30,.86,'🚩 مسیر کشتزار ۱'],['grainfield','trail-g2',.70,.86,'🚩 مسیر کشتزار ۲']],
 rootwood:[['rootwood','trail-r1',.30,.86,'🚩 مسیر ریشه‌چوب ۱'],['rootwood','trail-r2',.70,.86,'🚩 مسیر ریشه‌چوب ۲']],
 ironhollow:[['ironhollow','trail-i1',.30,.86,'🚩 مسیر سنگ‌آهن ۱'],['ironhollow','trail-i2',.70,.86,'🚩 مسیر سنگ‌آهن ۲']]};
export const SPOTS=[...Object.values(TRAILS).flat(),
 [null,'companion-bowl',.86,.86,'🐺 کاسه گرگ خاکستر'],[null,'mount-track',.14,.86,'🐴 میدان تمرین مرکب'],
 ['region','dig-cache',.52,.44,'🪙 گنج مدفون جنگل'],['region','ancient-tree',.36,.44,'🌳 درخت باستانی']];
export function walkTrail(prog,area,id,today){
 const trail=TRAILS[area||'city']||[];const idx=trail.findIndex(s=>s[1]===id);
 if(idx<0)return{ok:false};
 prog.trailDay=prog.trailDay||{};prog.trailStep=prog.trailStep||{};
 const key=area||'city';
 if(prog.trailDay[key]!==today){prog.trailDay[key]=today;prog.trailStep[key]=0;}
 if(idx!==prog.trailStep[key])return{ok:false,need:trail[prog.trailStep[key]][4]};
 prog.trailStep[key]++;prog.xp=(prog.xp||0)+20;
 const done=prog.trailStep[key]>=trail.length;
 if(done){prog.gold=(prog.gold||0)+trail.length*40;prog.power=(prog.power||0)+1;}
 return{ok:true,done,step:prog.trailStep[key],total:trail.length};
}
export function walkSpot(prog,id){
 switch(id){
  case 'companion-bowl':
   if((prog.fish||0)<1)return{ok:false,need:'ماهی'};
   prog.fish--;prog.power=(prog.power||0)+1;prog.xp=(prog.xp||0)+25;break;
  case 'mount-track':prog.staminaFull=1;prog.xp=(prog.xp||0)+30;break;
  case 'dig-cache':prog.gold=(prog.gold||0)+150;prog.materials=(prog.materials||0)+2;break;
  case 'ancient-tree':prog.herbs=(prog.herbs||0)+3;prog.xp=(prog.xp||0)+40;break;
  default:return{ok:false};
 }
 return{ok:true,id};
}
export function audit(){
 const p={gold:0,xp:0,power:0,fish:1,herbs:0,materials:0};
 let ok=walkTrail(p,null,'trail-fountain','d').ok;
 ok=ok&&!walkTrail(p,null,'trail-gate','d').ok;
 ok=ok&&walkTrail(p,null,'trail-market','d').ok;
 const fin=walkTrail(p,null,'trail-gate','d');ok=ok&&fin.ok&&fin.done;
 ok=ok&&walkSpot(p,'companion-bowl').ok&&!walkSpot(p,'companion-bowl').ok;
 ok=ok&&walkSpot(p,'dig-cache').ok&&walkSpot(p,'ancient-tree').ok;
 return{ok,spots:SPOTS.length,gold:p.gold,power:p.power,xp:p.xp};
}

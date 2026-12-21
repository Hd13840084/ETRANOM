/* ETRANOM V4621-V4710 walk-only camps & lanterns: rest at campfires,
   light city lanterns, drink settlement wells, follow wolf tracks.
   No buttons, no travel buttons: walk over the spot. */
export const SPOTS=[
 [null,'lantern-west',.24,.36,'🏮 چراغ غربی شهر'],[null,'lantern-east',.76,.36,'🏮 چراغ شرقی شهر'],
 [null,'lantern-south',.50,.88,'🏮 چراغ جنوبی شهر'],[null,'notice-board',.60,.50,'📌 تابلوی اعلان شهر'],
 ['region','campfire-z2',.30,.34,'🔥 آتش اردوگاه خارزار'],['region','campfire-z4',.62,.34,'🔥 آتش اردوگاه ورداش'],
 ['region','campfire-z6',.92,.34,'🔥 آتش اردوگاه ویرانه'],['region','wolf-tracks',.46,.62,'🐾 ردپای گرگ خاکستر'],
 ['region','ash-spring',.78,.62,'💧 چشمه خاکستر'],
 ['grainfield','well-grain',.50,.50,'🪣 چاه کشتزار'],['rootwood','well-root',.50,.50,'🪣 چاه ریشه‌چوب'],
 ['ironhollow','well-iron',.50,.50,'🪣 چاه سنگ‌آهن']];
export function walkCamp(prog,id){
 switch(id){
  case 'lantern-west':case 'lantern-east':case 'lantern-south':
   prog.xp=(prog.xp||0)+15;prog.gold=(prog.gold||0)+10;break;
  case 'notice-board':prog.xp=(prog.xp||0)+30;break;
  case 'campfire-z2':case 'campfire-z4':case 'campfire-z6':
   prog.hp=9999;prog.manaFull=1;prog.staminaFull=1;prog.xp=(prog.xp||0)+20;break;
  case 'wolf-tracks':prog.xp=(prog.xp||0)+35;prog.herbs=(prog.herbs||0)+1;break;
  case 'ash-spring':prog.hp=9999;prog.xp=(prog.xp||0)+25;break;
  case 'well-grain':prog.herbs=(prog.herbs||0)+2;prog.xp=(prog.xp||0)+20;break;
  case 'well-root':prog.materials=(prog.materials||0)+2;prog.xp=(prog.xp||0)+20;break;
  case 'well-iron':prog.ore=(prog.ore||0)+2;prog.xp=(prog.xp||0)+20;break;
  default:return{ok:false};
 }
 return{ok:true,id};
}
export function lanternBonus(prog,today){
 const c=prog.walkClaims||{};
 const lit=['lantern-west','lantern-east','lantern-south'].filter(id=>c['camp-city-'+id]===today).length;
 if(lit<3||c['camp-lantern-bonus']===today)return{ok:false,lit};
 c['camp-lantern-bonus']=today;prog.walkClaims=c;
 prog.gold=(prog.gold||0)+90;prog.power=(prog.power||0)+1;
 return{ok:true,lit,gold:90};
}
export function audit(){
 const p={gold:0,xp:0,power:0,herbs:0,materials:0,ore:0,walkClaims:{}};
 let ok=walkCamp(p,'campfire-z2').ok&&p.hp===9999;
 ok=ok&&walkCamp(p,'well-iron').ok&&p.ore===2;
 ok=ok&&!walkCamp(p,'nope').ok;
 ['lantern-west','lantern-east','lantern-south'].forEach(id=>{walkCamp(p,id);p.walkClaims['camp-city-'+id]='d';});
 const b=lanternBonus(p,'d');ok=ok&&b.ok&&!lanternBonus(p,'d').ok;
 return{ok,spots:SPOTS.length,gold:p.gold,xp:p.xp,power:p.power};
}

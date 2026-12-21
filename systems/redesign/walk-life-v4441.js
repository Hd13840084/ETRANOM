/* ETRANOM V4441-V4530 walk-only RPG life. No buttons, no travel buttons:
   Ash City well/training/garden, Burnt Forest gathering, settlement daily work. */
export const SPOTS=[
 [null,'city-well',.50,.86,'⛲ چاه شهر خاکستر'],[null,'training-dummy',.14,.56,'🎯 آدمک تمرین'],[null,'flower-garden',.38,.86,'🌸 باغ گل شهر'],
 ['region','fishing-dock',.66,.30,'🎣 اسکله رود ورداش'],['region','ore-vein',.18,.30,'⛏ رگه سنگ خاکستر'],['region','herb-patch',.38,.30,'🌿 بوته گیاه سوخته'],['region','ruins-altar',.88,.30,'🕯 محراب ویرانه'],
 ['grainfield','village-well',.50,.68,'💧 چاه کشتزار'],['rootwood','apiary',.50,.68,'🍯 زنبورستان ریشه‌چوب'],['ironhollow','cartwright',.50,.68,'🛞 گاری‌سازی سنگ‌آهن']];
export function walkSpot(prog,area,id){
 const s=SPOTS.find(x=>x[0]===area&&x[1]===id);if(!s)return{ok:false};
 switch(id){
  case 'city-well':prog.hp=243;prog.xp=(prog.xp||0)+15;break;
  case 'training-dummy':prog.power=(prog.power||0)+1;prog.xp=(prog.xp||0)+30;break;
  case 'flower-garden':prog.herbs=(prog.herbs||0)+2;prog.xp=(prog.xp||0)+20;break;
  case 'fishing-dock':prog.fish=(prog.fish||0)+2;prog.xp=(prog.xp||0)+25;break;
  case 'ore-vein':prog.ore=(prog.ore||0)+2;prog.xp=(prog.xp||0)+25;break;
  case 'herb-patch':prog.herbs=(prog.herbs||0)+3;prog.xp=(prog.xp||0)+25;break;
  case 'ruins-altar':{
   if((prog.power||0)<60)return{ok:false,need:60};
   prog.power=(prog.power||0)+3;prog.gold=(prog.gold||0)+180;break;}
  case 'village-well':prog.hp=243;prog.herbs=(prog.herbs||0)+1;break;
  case 'apiary':prog.gold=(prog.gold||0)+70;prog.xp=(prog.xp||0)+25;break;
  case 'cartwright':prog.materials=(prog.materials||0)+2;prog.gold=(prog.gold||0)+50;break;
 }
 return{ok:true,id,label:s[4]};
}
export function audit(){
 const p={gold:0,xp:0,power:70,hp:10,herbs:0,materials:0,ore:0,fish:0};
 let ok=true;for(const s of SPOTS)ok=walkSpot(p,s[0],s[1]).ok&&ok;
 const weak=walkSpot({power:0},'region','ruins-altar');
 ok=ok&&!weak.ok&&p.hp===243&&p.power===74&&p.fish===2&&p.gold===300;
 return{ok,spots:SPOTS.length,power:p.power,gold:p.gold,fish:p.fish};
}

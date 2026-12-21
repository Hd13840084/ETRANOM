/* ETRANOM V4351-V4440 walk-only world life. No buttons, no travel buttons:
   settlement work spots, region shrines/camps, Ash City night lanterns. */
export const SPOTS=[
 ['grainfield','mill',.30,.42,'🌾 آسیاب امید'],['grainfield','bakery',.70,.42,'🍞 نانوایی طلا'],
 ['rootwood','sawmill',.30,.42,'🪵 چوب‌بری داران'],['rootwood','hunter',.70,.42,'🏹 کلبه سورین'],
 ['ironhollow','mine',.30,.42,'⛏ معدن کاوه'],['ironhollow','smelter',.70,.42,'🔥 ذوب‌خانه روها'],
 ['region','shrine-west',.24,.72,'🔥 زیارتگاه ریشه'],['region','camp',.52,.72,'⛺ اردوگاه ورداش'],
 ['region','shrine-east',.80,.72,'🗿 زیارتگاه ویرانه'],
 [null,'lantern-west',.20,.78,'🏮 چراغ غرب شهر'],[null,'lantern-east',.80,.78,'🏮 چراغ شرق شهر'],
 [null,'stable-yard',.86,.56,'🐴 حیاط اصطبل میرا']];
export function walkSpot(prog,area,id){
 const s=SPOTS.find(x=>x[0]===area&&x[1]===id);if(!s)return{ok:false};
 switch(id){
  case 'mill':prog.herbs=(prog.herbs||0)+3;prog.xp=(prog.xp||0)+25;break;
  case 'bakery':prog.hp=243;prog.xp=(prog.xp||0)+20;break;
  case 'sawmill':prog.materials=(prog.materials||0)+3;prog.xp=(prog.xp||0)+25;break;
  case 'hunter':prog.power=(prog.power||0)+1;prog.xp=(prog.xp||0)+30;break;
  case 'mine':prog.ore=(prog.ore||0)+3;prog.xp=(prog.xp||0)+25;break;
  case 'smelter':prog.power=(prog.power||0)+1;prog.ore=(prog.ore||0)+1;break;
  case 'shrine-west':prog.hp=243;prog.xp=(prog.xp||0)+30;break;
  case 'camp':prog.hp=243;prog.staminaFull=1;prog.xp=(prog.xp||0)+20;break;
  case 'shrine-east':{
   if((prog.power||0)<40)return{ok:false,need:40};
   prog.power=(prog.power||0)+2;prog.gold=(prog.gold||0)+120;break;}
  case 'lantern-west':case 'lantern-east':prog.xp=(prog.xp||0)+15;prog.gold=(prog.gold||0)+20;break;
  case 'stable-yard':prog.staminaFull=1;prog.xp=(prog.xp||0)+20;break;
 }
 return{ok:true,id,label:s[4]};
}
export function audit(){
 const p={gold:0,xp:0,power:50,hp:10,herbs:0,materials:0,ore:0};
 let ok=true;for(const s of SPOTS)ok=walkSpot(p,s[0],s[1]).ok&&ok;
 const weak=walkSpot({power:0},'region','shrine-east');
 ok=ok&&!weak.ok&&p.hp===243&&p.power===54&&p.ore===4;
 return{ok,spots:SPOTS.length,power:p.power,ore:p.ore,gold:p.gold};
}

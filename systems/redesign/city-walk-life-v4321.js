/* ETRANOM V4321-V4350 Ash City walk-over life spots. No buttons:
   fountain wish, training yard, caravan, reading corner, festival plaza. */
export const SPOTS=[
 ['fountain',.50,.56,'فواره مرکزی'],['training',.78,.34,'میدان تمرین'],
 ['caravan',.50,.92,'کاروان جنوب'],['reading',.16,.34,'گوشه مطالعه'],
 ['festival',.62,.70,'میدان جشنواره']];
export function walkSpot(prog,spot){
 switch(spot){
  case 'fountain':prog.hp=243;prog.staminaFull=1;prog.xp=(prog.xp||0)+10;break;
  case 'training':prog.power=(prog.power||0)+1;prog.xp=(prog.xp||0)+20;break;
  case 'caravan':{
   const need=25;
   if((prog.power||0)<need)return{ok:false,need};
   prog.gold=(prog.gold||0)+90;prog.xp=(prog.xp||0)+45;prog.materials=(prog.materials||0)+2;break;}
  case 'reading':prog.xp=(prog.xp||0)+35;break;
  case 'festival':prog.gold=(prog.gold||0)+40;prog.herbs=(prog.herbs||0)+2;break;
  default:return{ok:false};
 }
 return{ok:true,spot};
}
export function audit(){
 const p={gold:0,xp:0,power:30,hp:10,herbs:0,materials:0};
 let ok=true;for(const s of SPOTS)ok=walkSpot(p,s[0]).ok&&ok;
 const weak=walkSpot({power:0},'caravan');
 ok=ok&&!weak.ok&&p.hp===243&&p.power===31&&p.gold===130;
 return{ok,spots:SPOTS.length,gold:p.gold,power:p.power};
}

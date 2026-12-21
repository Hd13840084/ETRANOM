/* ETRANOM V5071-V5160 walk-only guard patrol: walk the 5 patrol points in order.
   No buttons, no travel buttons: movement and interaction only. */
export const SPOTS=[[null, "patrol-gate", 0.5, 0.16, "🛡 گشت ۱ · دروازه شمالی"], [null, "patrol-market", 0.72, 0.5, "🛡 گشت ۲ · بازار رن"], [null, "patrol-fountain", 0.5, 0.56, "🛡 گشت ۳ · فواره مرکزی"], [null, "patrol-stable", 0.84, 0.72, "🛡 گشت ۴ · اصطبل میرا"], [null, "patrol-south", 0.5, 0.88, "🛡 گشت ۵ · دروازه جنوبی"]];
export function patrolStep(prog,id,today){
 const idx=SPOTS.findIndex(s=>s[1]===id);if(idx<0)return{ok:false};
 prog.patrol=prog.patrol||{day:null,step:0};
 if(prog.patrol.day!==today)prog.patrol={day:today,step:0};
 if(idx!==prog.patrol.step)return{ok:false,next:prog.patrol.step};
 prog.patrol.step+=1;prog.xp=(prog.xp||0)+15;prog.gold=(prog.gold||0)+10;
 let done=false;
 if(prog.patrol.step>=SPOTS.length){done=true;prog.gold+=150;prog.power=(prog.power||0)+1;}
 return{ok:true,step:prog.patrol.step,done};
}
export function audit(){
 const p={xp:0,gold:0,power:0};
 let ok=!patrolStep(p,'patrol-market','d').ok;
 SPOTS.forEach(s=>{ok=patrolStep(p,s[1],'d').ok&&ok;});
 ok=ok&&p.gold===200&&p.power===1&&p.xp===75;
 ok=ok&&patrolStep(p,'patrol-gate','d2').ok;
 return{ok,spots:SPOTS.length,gold:p.gold,power:p.power};
}

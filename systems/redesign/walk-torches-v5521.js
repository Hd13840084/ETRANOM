/* ETRANOM V5521-V5610 walk-only مشعل‌های خاکستر: walk over the spot. No buttons, no travel buttons. */
export const SPOTS=[[null, "torch-fountain", 0.42, 0.52, "🔥 مشعل فواره"], [null, "torch-market", 0.62, 0.62, "🔥 مشعل بازار"], [null, "torch-gate", 0.5, 0.18, "🔥 مشعل دروازه شمالی"], ["region", "torch-forest", 0.3, 0.42, "🔥 مشعل جنگل سوخته"], ["region", "torch-ruins", 0.78, 0.42, "🔥 مشعل ویرانه‌ها"], ["grainfield", "torch-grain", 0.35, 0.4, "🔥 مشعل کشتزار"], ["rootwood", "torch-root", 0.35, 0.4, "🔥 مشعل ریشه‌چوب"], ["ironhollow", "torch-iron", 0.35, 0.4, "🔥 مشعل سنگ‌آهن"]];
export function visit(prog,id,today){
 if(!SPOTS.some(s=>s[1]===id))return{ok:false};
 prog.torches=prog.torches||{day:null,done:[]};
 if(prog.torches.day!==today)prog.torches={day:today,done:[]};
 if(prog.torches.done.includes(id))return{ok:false,already:true};
 prog.torches.done.push(id);prog.xp=(prog.xp||0)+20;prog.gold=(prog.gold||0)+15;prog.hp=Math.min(999,(prog.hp||100)+20);prog.stamina=Math.min(999,(prog.stamina||60)+20);
 let complete=prog.torches.done.length>=SPOTS.length;
 if(complete){prog.gold+=160;prog.power=(prog.power||0)+1;}
 return{ok:true,complete,count:prog.torches.done.length};
}
export function audit(){
 const p={xp:0,gold:0,power:0,hp:50,stamina:10};
 let ok=true;for(const s of SPOTS)ok=visit(p,s[1],'d').ok&&ok;
 ok=ok&&visit(p,SPOTS[0][1],'d').already===true&&p.power===1;
 return{ok,spots:SPOTS.length,gold:p.gold,power:p.power};
}

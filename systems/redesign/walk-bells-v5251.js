/* ETRANOM V5251-V5340 walk-only زنگ‌های خاکستر: walk over the spot. No buttons, no travel buttons. */
export const SPOTS=[[null, "bell-temple", 0.22, 0.3, "🔔 زنگ معبد سنا"], [null, "bell-guild", 0.78, 0.3, "🔔 زنگ تالار انجمن"], [null, "bell-gate", 0.5, 0.12, "🔔 زنگ دروازه شمالی"], ["region", "bell-ruins", 0.82, 0.3, "🔔 زنگ ویرانه ریشه‌پوش"], ["grainfield", "bell-grain", 0.5, 0.3, "🔔 زنگ کشتزار"], ["ironhollow", "bell-iron", 0.5, 0.3, "🔔 زنگ سنگ‌آهن"]];
export function visit(prog,id,today){
 if(!SPOTS.some(s=>s[1]===id))return{ok:false};
 prog.bells=prog.bells||{day:null,done:[]};
 if(prog.bells.day!==today)prog.bells={day:today,done:[]};
 if(prog.bells.done.includes(id))return{ok:false,already:true};
 prog.bells.done.push(id);prog.xp=(prog.xp||0)+25;prog.gold=(prog.gold||0)+20;
 let complete=prog.bells.done.length>=SPOTS.length;
 if(complete){prog.gold+=150;prog.power=(prog.power||0)+1;}
 return{ok:true,complete,count:prog.bells.done.length};
}
export function audit(){
 const p={xp:0,gold:0,power:0};
 let ok=true;for(const s of SPOTS)ok=visit(p,s[1],'d').ok&&ok;
 ok=ok&&visit(p,SPOTS[0][1],'d').already===true&&p.power===1;
 return{ok,spots:SPOTS.length,gold:p.gold,power:p.power};
}

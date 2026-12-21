/* ETRANOM V5341-V5430 walk-only ردپای شکار: walk over the spot. No buttons, no travel buttons. */
export const SPOTS=[["region", "track-1", 0.18, 0.45, "🐾 ردپای ۱ · جنگل سوخته"], ["region", "track-2", 0.38, 0.55, "🐾 ردپای ۲ · بیشه خارزار"], ["region", "track-3", 0.55, 0.45, "🐾 ردپای ۳ · تپه‌های خاکستر"], ["region", "track-4", 0.72, 0.55, "🐾 ردپای ۴ · رود ورداش"], ["region", "track-5", 0.88, 0.45, "🐾 ردپای ۵ · دشت جنوبی"]];
export function visit(prog,id,today){
 const i=SPOTS.findIndex(s=>s[1]===id);if(i<0)return{ok:false};
 prog.tracks=prog.tracks||{day:null,step:0};
 if(prog.tracks.day!==today)prog.tracks={day:today,step:0};
 if(i!==prog.tracks.step)return{ok:false,next:prog.tracks.step+1};
 prog.tracks.step+=1;prog.xp=(prog.xp||0)+20;prog.gold=(prog.gold||0)+15;
 let done=prog.tracks.step>=SPOTS.length;
 if(done){prog.gold+=180;prog.power=(prog.power||0)+1;prog.materials=(prog.materials||0)+4;}
 return{ok:true,done,step:prog.tracks.step};
}
export function audit(){
 const p={xp:0,gold:0,power:0,materials:0};
 let ok=visit(p,SPOTS[1][1],'d').ok===false;
 for(const s of SPOTS)ok=visit(p,s[1],'d').ok&&ok;
 ok=ok&&p.gold===255&&p.power===1&&p.materials===4;
 return{ok,spots:SPOTS.length,gold:p.gold,power:p.power};
}

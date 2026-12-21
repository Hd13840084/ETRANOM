/* ETRANOM V5701-V5790 walk-only نذر زیارتگاه‌ها: walk over the spot. No buttons, no travel buttons. */
export const SPOTS=[[null, "offer-temple", 0.24, 0.34, "🕯 نذر معبد سنا · ۲ گیاه"], [null, "offer-fountain", 0.5, 0.58, "🕯 نذر فواره · ۲ مواد"], ["region", "offer-root", 0.68, 0.38, "🕯 نذر ریشه باستانی · ۳ مواد"], ["region", "offer-ruins", 0.86, 0.58, "🕯 نذر ویرانه · ۲ سنگ معدن"], ["grainfield", "offer-grain", 0.55, 0.38, "🕯 نذر کشتزار · ۲ گیاه"], ["ironhollow", "offer-iron", 0.55, 0.38, "🕯 نذر سنگ‌آهن · ۲ سنگ معدن"]];
export const COSTS={"offer-temple": ["herbs", 2, "گیاه"], "offer-fountain": ["materials", 2, "مواد"], "offer-root": ["materials", 3, "مواد"], "offer-ruins": ["ore", 2, "سنگ معدن"], "offer-grain": ["herbs", 2, "گیاه"], "offer-iron": ["ore", 2, "سنگ معدن"]};
export function visit(prog,id,today){
 if(!SPOTS.some(s=>s[1]===id))return{ok:false};
 prog.offerings=prog.offerings||{day:null,done:[]};
 if(prog.offerings.day!==today)prog.offerings={day:today,done:[]};
 if(prog.offerings.done.includes(id))return{ok:false,already:true};
 const [res,amt]=COSTS[id];
 if((prog[res]||0)<amt)return{ok:false,need:amt-(prog[res]||0),res};
 prog[res]-=amt;prog.offerings.done.push(id);prog.xp=(prog.xp||0)+35;prog.gold=(prog.gold||0)+25;
 let complete=prog.offerings.done.length>=SPOTS.length;
 if(complete){prog.gold+=200;prog.power=(prog.power||0)+2;prog.gems=(prog.gems||0)+1;}
 return{ok:true,complete,count:prog.offerings.done.length};
}
export function audit(){
 const p={xp:0,gold:0,power:0,herbs:99,materials:99,ore:99,gems:0};
 let ok=true;for(const s of SPOTS)ok=visit(p,s[1],'d').ok&&ok;
 ok=ok&&visit(p,SPOTS[0][1],'d').already===true&&p.power===2&&visit({herbs:0},SPOTS[0][1],'d').need===2;
 return{ok,spots:SPOTS.length,gold:p.gold,power:p.power};
}

/* ETRANOM V4981-V5070 walk-only gathering: walk over a node, it respawns after 2 minutes.
   No buttons, no travel buttons: movement and interaction only. */
export const SPOTS=[[null, "herb-bed", 0.22, 0.62, "🌿 بستر گیاه خاکستر"], [null, "ore-cart", 0.78, 0.62, "⛏ گاری سنگ معدن"], [null, "wood-pile", 0.5, 0.85, "🪵 توده چوب ریشه"], ["region", "herb-wild", 0.35, 0.45, "🌿 گیاه وحشی جنگل"], ["region", "ore-vein", 0.62, 0.45, "⛏ رگه سنگ معدن"], ["region", "fish-pool", 0.5, 0.3, "🎣 برکه ماهی ورداش"], ["grainfield", "wheat-field", 0.35, 0.5, "🌾 مزرعه گندم"], ["rootwood", "root-grove", 0.65, 0.5, "🌲 بیشه ریشه"], ["ironhollow", "iron-vein", 0.5, 0.4, "⛏ رگه آهن"]];
export const COOLDOWN_MS=120000;
export function gather(prog,id,now){
 const s=SPOTS.find(x=>x[1]===id);if(!s)return{ok:false};
 prog.gatherAt=prog.gatherAt||{};
 if(now-(prog.gatherAt[id]||0)<COOLDOWN_MS)return{ok:false,wait:COOLDOWN_MS-(now-(prog.gatherAt[id]||0))};
 prog.gatherAt[id]=now;
 if(id.includes('herb')||id.includes('wheat'))prog.herbs=(prog.herbs||0)+2;
 else if(id.includes('ore')||id.includes('iron'))prog.ore=(prog.ore||0)+2;
 else if(id.includes('fish'))prog.fish=(prog.fish||0)+2;
 else prog.materials=(prog.materials||0)+2;
 prog.xp=(prog.xp||0)+10;
 return{ok:true,id};
}
export function audit(){
 const p={xp:0,herbs:0,ore:0,fish:0,materials:0,gatherAt:{}};
 let ok=gather(p,'herb-bed',1000000000).ok&&p.herbs===2&&p.xp===10;
 ok=ok&&!gather(p,'herb-bed',1000001000).ok;
 ok=ok&&gather(p,'herb-bed',1000000000+COOLDOWN_MS).ok&&p.herbs===4;
 ok=ok&&gather(p,'fish-pool',1000005000).ok&&p.fish===2;
 ok=ok&&!gather(p,'nope',1000005000).ok;
 return{ok,spots:SPOTS.length,xp:p.xp,herbs:p.herbs,fish:p.fish};
}

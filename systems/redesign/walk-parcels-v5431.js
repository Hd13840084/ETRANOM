/* ETRANOM V5431-V5520 walk-only بسته‌رسانی شهر: walk over the spot. No buttons, no travel buttons. */
export const SPOTS=[[null, "parcel-bram", 0.8, 0.38, "📦 بسته برای برام"], [null, "parcel-ella", 0.2, 0.38, "📦 بسته برای الا"], [null, "parcel-liora", 0.18, 0.68, "📦 بسته برای لیورا"], [null, "parcel-toren", 0.82, 0.68, "📦 بسته برای تورن"], ["grainfield", "parcel-tala", 0.65, 0.45, "📦 بسته برای طلا"], ["rootwood", "parcel-nima", 0.65, 0.45, "📦 بسته برای نیما"], ["ironhollow", "parcel-roha", 0.65, 0.45, "📦 بسته برای روها"]];
export function visit(prog,id,today){
 if(!SPOTS.some(s=>s[1]===id))return{ok:false};
 prog.parcels=prog.parcels||{day:null,done:[]};
 if(prog.parcels.day!==today)prog.parcels={day:today,done:[]};
 if(prog.parcels.done.includes(id))return{ok:false,already:true};
 prog.parcels.done.push(id);prog.xp=(prog.xp||0)+25;prog.gold=(prog.gold||0)+20;
 let complete=prog.parcels.done.length>=SPOTS.length;
 if(complete){prog.gold+=150;prog.power=(prog.power||0)+1;}
 return{ok:true,complete,count:prog.parcels.done.length};
}
export function audit(){
 const p={xp:0,gold:0,power:0};
 let ok=true;for(const s of SPOTS)ok=visit(p,s[1],'d').ok&&ok;
 ok=ok&&visit(p,SPOTS[0][1],'d').already===true&&p.power===1;
 return{ok,spots:SPOTS.length,gold:p.gold,power:p.power};
}

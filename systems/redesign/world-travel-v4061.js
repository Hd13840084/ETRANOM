// ETRANOM V4061-V4069 world travel: Ash City, 3 settlements, 10 regions, cap 100.
export const WORLD_PLACES=[
 {id:'ash_city',fa:'شهر خاکستر',level:1},{id:'grainfield',fa:'آبادی کشتزار',level:1},
 {id:'rootwood',fa:'آبادی ریشه‌چوب',level:1},{id:'ironhollow',fa:'آبادی سنگ‌آهن',level:1},
 ...Array.from({length:10},(_,i)=>({id:'region_'+(i+1),fa:'منطقه '+(i+1),level:i*10+1})),
];
export function travelTo(prog,id){
 const p=WORLD_PLACES.find(x=>x.id===id);if(!p)return{ok:false,reason:'place'};
 if((prog.level||1)<p.level)return{ok:false,reason:'level',need:p.level};
 const cost=id==='ash_city'?0:20;
 if((prog.gold||0)<cost)return{ok:false,reason:'gold',need:cost};
 prog.gold-=cost;prog.currentPlace=p.fa;prog.travels=(prog.travels||0)+1;prog.xp=(prog.xp||0)+15;
 return{ok:true,place:p.fa,cost,travels:prog.travels};
}
export function auditWorldTravelV4061(){
 const p={level:11,gold:100,xp:0};
 const a=travelTo(p,'grainfield'),b=travelTo(p,'region_2'),c=travelTo(p,'region_3'),d=travelTo(p,'ash_city');
 return{ok:a.ok&&b.ok&&!c.ok&&d.ok&&p.gold===60&&p.xp===45&&WORLD_PLACES.length===14,places:WORLD_PLACES.length,gold:p.gold,xp:p.xp};
}

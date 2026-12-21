// ETRANOM V4043-V4051 Region 1 six zones: Burnt Forest to Rootbound Ruins, levels 1-10.
export const REGION_ONE_ZONES=[
 {id:'burnt_forest',fa:'جنگل سوخته',min:1,max:2,power:0,gold:60,xp:40,materials:1},
 {id:'thorn_grove',fa:'بیشه خارزار',min:3,max:4,power:25,gold:110,xp:80,materials:2},
 {id:'ash_hills',fa:'تپه‌های خاکستر',min:5,max:6,power:55,gold:180,xp:130,materials:2},
 {id:'vardash_river',fa:'رود ورداش',min:7,max:8,power:90,gold:280,xp:200,materials:3},
 {id:'southern_plains',fa:'دشت جنوبی',min:9,max:9,power:130,gold:420,xp:300,materials:3},
 {id:'rootbound_ruins',fa:'ویرانه‌های ریشه‌پوش',min:10,max:10,power:180,gold:650,xp:450,materials:4},
];
export function huntZone(prog,index,day){
 const z=REGION_ONE_ZONES[index]; if(!z)return{ok:false,reason:'zone'};
 if((prog.level||1)<z.min)return{ok:false,reason:'level',need:z.min};
 if((prog.power||0)<z.power)return{ok:false,reason:'power',need:z.power};
 prog.zoneHuntDone=prog.zoneHuntDone||{}; const key=day+':'+z.id;
 if(prog.zoneHuntDone[key])return{ok:false,reason:'done'};
 prog.zoneHuntDone[key]=true;prog.gold=(prog.gold||0)+z.gold;prog.xp=(prog.xp||0)+z.xp;
 prog.materials=(prog.materials||0)+z.materials;prog.wins=(prog.wins||0)+1;prog.currentZone=z.fa;
 if(index===5)prog.bossKills=(prog.bossKills||0)+1;
 return{ok:true,zone:z.fa,gold:z.gold,xp:z.xp,materials:z.materials};
}
export function auditRegionOneZonesV4043(){
 const p={level:10,power:200,gold:0,xp:0,materials:0,wins:0};
 const a=huntZone(p,0,'2026-12-21'),b=huntZone(p,5,'2026-12-21'),c=huntZone(p,5,'2026-12-21');
 const low=huntZone({level:1,power:999},5,'2026-12-21');
 return{ok:a.ok&&b.ok&&!c.ok&&!low.ok&&p.gold===710&&p.xp===490&&p.materials===5&&p.bossKills===1,zones:REGION_ONE_ZONES.length,gold:p.gold,xp:p.xp,materials:p.materials};
}

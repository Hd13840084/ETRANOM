// ETRANOM V4052-V4060 Ash City five districts, source services inside the city.
export const ASH_DISTRICTS=[
 {id:'central',fa:'مرکزی و فواره',gold:0,xp:30,heal:true},
 {id:'commercial',fa:'تجاری و بازار رن',gold:90,xp:20,materials:1},
 {id:'services',fa:'خدمات و حرفه‌ها',gold:40,xp:50,herbs:2},
 {id:'social',fa:'اجتماعی و ماجراجویان',gold:70,xp:60,power:0},
 {id:'residential',fa:'مسکونی و آرام',gold:25,xp:35,herbs:1},
];
export function visitDistrict(prog,index,day){
 const d=ASH_DISTRICTS[index];if(!d)return{ok:false,reason:'district'};
 prog.districtDone=prog.districtDone||{};const key=day+':'+d.id;
 if(prog.districtDone[key])return{ok:false,reason:'done'};
 prog.districtDone[key]=true;prog.gold=(prog.gold||0)+d.gold;prog.xp=(prog.xp||0)+d.xp;
 prog.materials=(prog.materials||0)+(d.materials||0);prog.herbs=(prog.herbs||0)+(d.herbs||0);
 if(d.heal)prog.hp=243+(prog.level||1)*10;
 prog.currentDistrict=d.fa;prog.districtVisits=(prog.districtVisits||0)+1;
 return{ok:true,district:d.fa,gold:d.gold,xp:d.xp};
}
export function auditAshDistrictsV4052(){
 const p={level:2,gold:0,xp:0,materials:0,herbs:0,hp:10};
 let ok=true;for(let i=0;i<5;i++)ok=visitDistrict(p,i,'2026-12-21').ok&&ok;
 const again=visitDistrict(p,0,'2026-12-21');
 return{ok:ok&&!again.ok&&p.gold===225&&p.xp===195&&p.hp===263&&p.districtVisits===5,gold:p.gold,xp:p.xp,hp:p.hp};
}

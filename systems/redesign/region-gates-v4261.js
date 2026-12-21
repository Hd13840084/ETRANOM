/* ETRANOM V4261-V4290 walk-through region gates: east portal to next region,
   west portal back, campfire rest. Level lock 10/region, cap 100. No buttons. */
export const REGIONS=['جنگل سوخته','کوهستان برفی','بیابان شن‌خفته','باتلاق تاریک','سرزمین نفرین‌شده','سرزمین باستانی','جنگل ژرف','آتشفشان','سرزمین یخی','قلعه تاریک نهایی'];
export function levelOf(prog){return Math.min(100,1+Math.floor((prog.xp||0)/100));}
export function gateNeed(region){return (region-1)*10+1;}
export function enterNextRegion(prog){
 prog.regionNum=prog.regionNum||1;
 if(prog.regionNum>=10)return{ok:false,done:true,region:10};
 const need=gateNeed(prog.regionNum+1);
 if(levelOf(prog)<need)return{ok:false,need,region:prog.regionNum};
 prog.regionNum++;
 const first=!(prog.regionSeen||{})[prog.regionNum];
 prog.regionSeen=prog.regionSeen||{};prog.regionSeen[prog.regionNum]=1;
 const gold=first?prog.regionNum*100:0,xp=first?prog.regionNum*50:0;
 prog.gold=(prog.gold||0)+gold;prog.xp=(prog.xp||0)+xp;
 return{ok:true,region:prog.regionNum,name:REGIONS[prog.regionNum-1],first,gold,xp};
}
export function backRegion(prog){
 prog.regionNum=prog.regionNum||1;
 if(prog.regionNum<=1)return{ok:false,city:true,region:1};
 prog.regionNum--;
 return{ok:true,region:prog.regionNum,name:REGIONS[prog.regionNum-1]};
}
export function campfireRest(prog){
 prog.hp=243+(levelOf(prog)-1)*12;prog.staminaFull=1;
 return{ok:true,hp:prog.hp};
}
export function audit(){
 const p={xp:950,gold:0,power:50}; // level 10
 const locked=enterNextRegion(p);
 p.xp=1000;const ok1=enterNextRegion(p);
 const back=backRegion(p);const rest=campfireRest(p);
 const ok=!locked.ok&&locked.need===11&&ok1.ok&&ok1.region===2&&ok1.gold===200&&back.region===1&&rest.hp>243;
 return{ok,regions:REGIONS.length,need:locked.need,region:ok1.region};
}

// ETRANOM V3699-V3707 hidden place per region, weekly mission, secret chest
export function searchHidden(prog){
  const region=prog.region||1;
  prog.hiddenRegions=prog.hiddenRegions||{};
  if(prog.hiddenRegions[region]) return {ok:false,reason:'found',region};
  if((prog.wins||0)<region*3) return {ok:false,reason:'wins',need:region*3};
  prog.hiddenRegions[region]=true;
  prog.hiddenRegionCount=Object.keys(prog.hiddenRegions).length;
  prog.gold=(prog.gold||0)+200*region; prog.materials=(prog.materials||0)+5*region; prog.power=(prog.power||0)+2;
  return {ok:true,region,count:prog.hiddenRegionCount,gold:200*region};
}
export function weeklyMission(prog,weekKey){
  if(prog.weeklyDoneKey===weekKey) return {ok:false,reason:'done'};
  if((prog.wins||0)<10) return {ok:false,reason:'wins',need:10};
  prog.weeklyDoneKey=weekKey; prog.gold=(prog.gold||0)+500; prog.xp=(prog.xp||0)+200;
  prog.weeklyDone=(prog.weeklyDone||0)+1;
  return {ok:true,gold:500,xp:200};
}
export function secretChest(prog){
  const count=prog.hiddenRegionCount||0;
  if(count<1) return {ok:false,reason:'hidden'};
  if((prog.secretChests||0)>=count) return {ok:false,reason:'limit',count};
  prog.secretChests=(prog.secretChests||0)+1;
  prog.gold=(prog.gold||0)+300; prog.materials=(prog.materials||0)+10;
  return {ok:true,chests:prog.secretChests};
}
export function auditHiddenWeeklyV3699(){
  const p={region:1,wins:20,gold:0,materials:0,power:0,xp:0};
  const h=searchHidden(p),w=weeklyMission(p,'2026-W52'),c=secretChest(p);
  return {ok:h.ok&&w.ok&&c.ok&&p.power===2,gold:p.gold,count:p.hiddenRegionCount};
}

// ETRANOM V3926-V3934 Liora herb garden plant harvest brew
export const CROPS=[['گیاه خاکستر',20,3],['ریشه ارغوانی',60,6],['گل فواره',150,12]];
export function plantCrop(prog,i,day){
  if(i<0||i>=CROPS.length)return {ok:false,reason:'kind'};
  prog.gardenPlanted=prog.gardenPlanted||{};
  if(prog.gardenPlanted[day])return {ok:false,reason:'planted'};
  const c=CROPS[i];
  if((prog.gold||0)<c[1])return {ok:false,reason:'gold',need:c[1]};
  prog.gold-=c[1];prog.gardenPlanted[day]=i+1;
  return {ok:true,name:c[0],cost:c[1]};
}
export function harvestCrop(prog,day){
  prog.gardenPlanted=prog.gardenPlanted||{};prog.gardenHarvested=prog.gardenHarvested||{};
  const planted=prog.gardenPlanted[day];
  if(!planted)return {ok:false,reason:'empty'};
  if(prog.gardenHarvested[day])return {ok:false,reason:'done'};
  const c=CROPS[planted-1];
  prog.gardenHarvested[day]=true;prog.herbs=(prog.herbs||0)+c[2];prog.gardenTotal=(prog.gardenTotal||0)+1;
  return {ok:true,name:c[0],herbs:c[2]};
}
export function brewGardenPotion(prog){
  if((prog.herbs||0)<4)return {ok:false,reason:'herbs'};
  prog.herbs-=4;prog.potions=(prog.potions||0)+1;prog.power=(prog.power||0)+1;
  return {ok:true,potions:prog.potions};
}
export function auditHerbGardenV3926(){
  const p={gold:200,herbs:0,power:0,potions:0};
  const a=plantCrop(p,1,'2026-12-21'),b=plantCrop(p,0,'2026-12-21'),c=harvestCrop(p,'2026-12-21'),d=harvestCrop(p,'2026-12-21'),e=brewGardenPotion(p);
  return {ok:a.ok&&!b.ok&&c.ok&&c.herbs===6&&!d.ok&&e.ok&&p.herbs===2&&p.gold===140&&p.power===1,herbs:p.herbs,gold:p.gold};
}

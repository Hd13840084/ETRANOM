// ETRANOM V3863-V3871 sea voyage islands boat
export const ISLANDS=[
 ['جزیره خاکستر',20,150,80,4],
 ['جزیره ریشه‌های شناور',50,350,180,8],
 ['جزیره قلب ارغوانی',90,700,350,14]
];
export function sail(prog,i,day){
  if(i<0||i>=ISLANDS.length)return {ok:false,reason:'kind'};
  prog.sailDone=prog.sailDone||{};const key=day+':'+i;
  if(prog.sailDone[key])return {ok:false,reason:'done'};
  const s=ISLANDS[i];
  if((prog.power||0)<s[1])return {ok:false,reason:'power',need:s[1]};
  const boat=prog.boatLevel||0;
  const gold=s[2]+boat*25, xp=s[3]+boat*10, materials=s[4]+boat;
  prog.gold=(prog.gold||0)+gold;prog.xp=(prog.xp||0)+xp;prog.materials=(prog.materials||0)+materials;
  prog.sailDone[key]=true;prog.voyages=(prog.voyages||0)+1;
  return {ok:true,name:s[0],gold,xp,materials};
}
export function upgradeBoat(prog){
  const lvl=prog.boatLevel||0;
  if(lvl>=5)return {ok:false,reason:'max'};
  const cost=200*(lvl+1);
  if((prog.gold||0)<cost)return {ok:false,reason:'gold',need:cost};
  prog.gold-=cost;prog.boatLevel=lvl+1;prog.power=(prog.power||0)+2;
  return {ok:true,level:prog.boatLevel,cost};
}
export function auditVoyageV3863(){
  const p={gold:1000,xp:0,power:100,materials:0};
  const a=sail(p,2,'2026-12-21'),b=sail(p,2,'2026-12-21'),c=upgradeBoat(p),d=sail(p,0,'2026-12-21');
  return {ok:a.ok&&a.gold===700&&!b.ok&&c.ok&&d.ok&&d.gold===175&&p.voyages===2&&p.power===102,gold:p.gold,voyages:p.voyages};
}

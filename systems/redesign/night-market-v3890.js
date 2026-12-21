// ETRANOM V3890-V3898 night market daily stock sell
export const STOCK=[
 ['گیاه نادر شب',60,'herbs',3],
 ['مواد کمیاب شب',90,'materials',4],
 ['اکسیر قدرت شب',200,'power',2],
 ['طومار تجربه شب',150,'xp',250]
];
export function buyNight(prog,i,day){
  if(i<0||i>=STOCK.length)return {ok:false,reason:'kind'};
  prog.nightBought=prog.nightBought||{};
  const key=day+':'+i;
  if(prog.nightBought[key])return {ok:false,reason:'done'};
  const s=STOCK[i];
  if((prog.gold||0)<s[1])return {ok:false,reason:'gold',need:s[1]};
  prog.gold-=s[1];prog[s[2]]=(prog[s[2]]||0)+s[3];prog.nightBought[key]=true;prog.nightBuys=(prog.nightBuys||0)+1;
  return {ok:true,name:s[0],amount:s[3]};
}
export function sellHerbs(prog){
  if((prog.herbs||0)<5)return {ok:false,reason:'herbs',need:5};
  prog.herbs-=5;prog.gold=(prog.gold||0)+80;prog.nightSells=(prog.nightSells||0)+1;
  return {ok:true,gold:80};
}
export function auditNightMarketV3890(){
  const p={gold:500,herbs:10,materials:0,power:0,xp:0};
  const a=buyNight(p,0,'2026-12-21'),b=buyNight(p,0,'2026-12-21'),c=buyNight(p,2,'2026-12-21'),d=sellHerbs(p);
  return {ok:a.ok&&!b.ok&&c.ok&&d.ok&&p.power===2&&p.herbs===8&&p.gold===320,gold:p.gold,herbs:p.herbs};
}

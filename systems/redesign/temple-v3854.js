// ETRANOM V3854-V3862 fire temple prayer donation blessing
export const PRAYERS=[
 ['نیایش شعله',0,40,0],
 ['نیایش خاکستر',50,90,1],
 ['نیایش ارغوانی',150,180,2]
];
export function pray(prog,i,day){
  if(i<0||i>=PRAYERS.length)return {ok:false,reason:'kind'};
  prog.prayDone=prog.prayDone||{};const key=day+':'+i;
  if(prog.prayDone[key])return {ok:false,reason:'done'};
  const p=PRAYERS[i];
  if((prog.gold||0)<p[1])return {ok:false,reason:'gold',need:p[1]};
  prog.gold-=p[1];prog.xp=(prog.xp||0)+p[2];prog.power=(prog.power||0)+p[3];
  prog.prayDone[key]=true;prog.prayers=(prog.prayers||0)+1;
  return {ok:true,name:p[0],xp:p[2],power:p[3]};
}
export const DONATIONS=[100,500,1000];
export function donate(prog,i){
  if(i<0||i>=DONATIONS.length)return {ok:false,reason:'kind'};
  const amount=DONATIONS[i];
  if((prog.gold||0)<amount)return {ok:false,reason:'gold',need:amount};
  prog.gold-=amount;prog.donated=(prog.donated||0)+amount;
  prog.reputation=(prog.reputation||0)+amount/10;
  const tier=Math.floor(prog.donated/1000);
  let bonus=0;
  if(tier>(prog.donationTier||0)){bonus=(tier-(prog.donationTier||0))*2;prog.power=(prog.power||0)+bonus;prog.donationTier=tier;}
  return {ok:true,amount,donated:prog.donated,reputation:prog.reputation,bonus};
}
export function auditTempleV3854(){
  const p={gold:2000,xp:0,power:0};
  const a=pray(p,2,'2026-12-21'),b=pray(p,2,'2026-12-21'),c=donate(p,2),d=donate(p,0);
  return {ok:a.ok&&!b.ok&&c.ok&&c.bonus===2&&d.ok&&p.power===4&&p.xp===180&&p.donated===1100,power:p.power,donated:p.donated};
}

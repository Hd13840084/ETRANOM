// ETRANOM V3845-V3853 ash festival tokens shop
export const SHOP=[
 ['قدرت جشنواره',10,'power',3],
 ['بسته مواد جشنواره',5,'materials',8],
 ['گیاه جشنواره',3,'herbs',6],
 ['طلای جشنواره',8,'gold',300]
];
export function claimTokens(prog){
  const earned=Math.floor((prog.wins||0)/2);
  const ready=earned-(prog.festivalClaimed||0);
  if(ready<=0)return {ok:false,reason:'notready',need:2-((prog.wins||0)%2)};
  prog.festivalClaimed=earned;prog.festivalTokens=(prog.festivalTokens||0)+ready;
  return {ok:true,tokens:ready,total:prog.festivalTokens};
}
export function buyFestival(prog,kind){
  if(kind<0||kind>=SHOP.length)return {ok:false,reason:'kind'};
  const s=SHOP[kind];
  if((prog.festivalTokens||0)<s[1])return {ok:false,reason:'tokens',need:s[1]};
  prog.festivalTokens-=s[1];prog[s[2]]=(prog[s[2]]||0)+s[3];
  return {ok:true,name:s[0],amount:s[3],tokens:prog.festivalTokens};
}
export function auditFestivalV3845(){
  const p={wins:30,power:0,materials:0,herbs:0,gold:0};
  const c=claimTokens(p),a=buyFestival(p,0),b=buyFestival(p,1),d=claimTokens(p);
  return {ok:c.ok&&c.tokens===15&&a.ok&&b.ok&&!d.ok&&p.power===3&&p.materials===8&&p.festivalTokens===0,tokens:p.festivalTokens};
}

// ETRANOM V3672-V3680 bank interest, auction, mail, repair, loyalty
export function bankInterest(prog,day){
  if(prog.bankInterestDay===day) return {ok:false,reason:'today'};
  const bal=prog.bankBalance||0;
  if(bal<=0) return {ok:false,reason:'empty'};
  const interest=Math.min(500,Math.floor(bal*0.02));
  prog.bankInterestDay=day; prog.bankBalance=bal+interest;
  return {ok:true,interest,balance:prog.bankBalance};
}
export function auctionSell(prog,price){
  const fee=Math.round(price*0.05);
  prog.gold=(prog.gold||0)+price-fee; prog.auctions=(prog.auctions||0)+1;
  return {ok:true,fee,net:price-fee,gold:prog.gold};
}
export function claimMail(prog,day){
  if(prog.mailDay===day) return {ok:false,reason:'today'};
  prog.mailDay=day; prog.mailStreak=(prog.mailStreak||0)+1;
  const gold=50+Math.min(200,prog.mailStreak*10);
  prog.gold=(prog.gold||0)+gold; prog.materials=(prog.materials||0)+2;
  return {ok:true,gold,streak:prog.mailStreak};
}
export function repairAll(prog){
  const cost=40;
  if((prog.gold||0)<cost) return {ok:false,reason:'gold',cost};
  prog.gold-=cost; prog.durability=100; prog.repairs=(prog.repairs||0)+1;
  return {ok:true,cost,durability:100};
}
export function auditEconomyMailV3672(){
  const p={gold:1000,bankBalance:10000};
  const i=bankInterest(p,'d1'),a=auctionSell(p,200),m=claimMail(p,'d1'),r=repairAll(p);
  return {ok:i.interest===200&&a.fee===10&&m.gold===60&&r.ok,gold:p.gold,balance:p.bankBalance};
}

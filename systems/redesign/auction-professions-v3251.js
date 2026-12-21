// ETRANOM V3251-V3340 auction, professions, daily chain (pure logic)
export function auctionFee(price){return Math.max(1,Math.floor(Math.max(0,price|0)*0.05));}
export function auctionNet(price){price=Math.max(0,price|0);return price-auctionFee(price);}
export function professionXp(level){return 50+Math.max(0,level|0)*40;}
export function fishReward(level){level=Math.max(0,level|0);return{gold:20+level*8,materials:1+Math.floor(level/3)};}
export function cookHeal(level,maxHp){return Math.floor(Math.max(0,maxHp|0)*(0.25+Math.min(10,Math.max(0,level|0))*0.02));}
export function dailyChainReward(streak){streak=Math.max(1,streak|0);return{gold:60+streak*15,xp:30+streak*10};}
export function auditAuctionProfessionsV3251(){
 const c=[auctionFee(1000)===50,auctionNet(1000)===950,professionXp(2)===130,fishReward(3).gold===44,cookHeal(5,200)===70,dailyChainReward(2).gold===90];
 return{ok:c.every(Boolean),passed:c.filter(Boolean).length,total:c.length};
}

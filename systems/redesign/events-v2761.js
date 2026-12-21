export function warScore(power){return 10+Math.floor(power/5);}
export function bossDamage(power){return 30+power;}
export function lotteryPrize(roll){return roll===0?300:roll<4?60:0;}
export function auditEventsV2761(){return{ok:warScore(50)===20&&bossDamage(20)===50&&lotteryPrize(0)===300&&lotteryPrize(9)===0,features:6};}

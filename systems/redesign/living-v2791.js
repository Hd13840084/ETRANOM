export function levelFromXp(xp){return Math.min(100,1+Math.floor((xp||0)/100));}
export function auditLivingV2791(){return{ok:levelFromXp(0)===1&&levelFromXp(9900)===100,cap:100};}

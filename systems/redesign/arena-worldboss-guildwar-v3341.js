// ETRANOM V3341-V3430 arena ladder, world boss, guild war (pure logic)
export function arenaOpponentPower(rating){return 120+Math.max(0,rating|0)*2;}
export function arenaRatingDelta(win){return win?18:-12;}
export function worldBossDamage(power,level){return 50+Math.max(0,power|0)*2+Math.max(1,level|0)*10;}
export function worldBossReward(damage){damage=Math.max(0,damage|0);return{gold:Math.floor(damage/2),season:Math.floor(damage/20)};}
export function guildWarScore(members,power){return Math.min(5,Math.max(1,members|0))*100+Math.max(0,power|0)*5;}
export function auditArenaWorldbossGuildwarV3341(){
 const c=[arenaOpponentPower(10)===140,arenaRatingDelta(true)===18&&arenaRatingDelta(false)===-12,worldBossDamage(10,5)===120,worldBossReward(200).gold===100&&worldBossReward(200).season===10,guildWarScore(3,20)===400];
 return{ok:c.every(Boolean),passed:c.filter(Boolean).length,total:c.length};
}

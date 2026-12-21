// ETRANOM V3161-V3250 guild buildings, housing, companion & mount (pure logic)
export function guildUpgradeCost(level){level=Math.max(0,level|0);return{gold:200+level*150,materials:3+level*2};}
export function guildBonus(level){return Math.min(50,Math.max(0,level|0)*5);}
export function housingComfort(furniture){return Math.min(100,Math.max(0,furniture|0)*10);}
export function housingHeal(comfort,maxHp){return Math.floor(Math.max(0,maxHp|0)*(0.2+housingComfort(comfort)/500));}
export function companionPower(level,training){return 10+Math.max(0,level|0)*3+Math.max(0,training|0)*4;}
export function mountBonus(level){return Math.min(30,Math.max(0,level|0)*6);}
export function auditGuildHousingCompanionV3161(){
 const c=[guildUpgradeCost(0).gold===200&&guildUpgradeCost(2).materials===7,guildBonus(3)===15&&guildBonus(99)===50,housingComfort(4)===40,housingHeal(5,200)===60,companionPower(2,3)===28,mountBonus(2)===12&&mountBonus(99)===30];
 return{ok:c.every(Boolean),passed:c.filter(Boolean).length,total:c.length};
}

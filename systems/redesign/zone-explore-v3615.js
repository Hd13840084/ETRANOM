// ETRANOM V3615-V3617 pure logic: zone explore, craft, companion. Unified balance.
export function zoneLevel(region,zone){const base=(region-1)*10+1;return zone<=4?base+(zone-1)*2:base+7+zone-4;}
export function monsterFor(region,zone,slot){const lv=zoneLevel(region,zone);const boss=zone===6,mini=slot===5;
 const hp=Math.round((60+lv*14)*(boss?3:mini?2:1));return{name:boss?'باس منطقه '+region:mini?'مینی‌باس محدوده '+zone:'هیولای محدوده '+zone+'-'+(slot+1),level:lv,hp,maxHp:hp,atk:Math.round((8+lv*2)*(boss?1.4:mini?1.25:1)),boss,mini};}
export function fightTurn(player,monster,rng=Math.random){const crit=rng()<0.18;
 const dmg=Math.round((24+player.level*4+(player.power||0)+(player.companionPower||0))*(0.85+rng()*0.4)*(crit?1.7:1));
 monster.hp-=dmg;let taken=0;
 if(monster.hp>0){taken=Math.max(1,Math.round(monster.atk*(0.8+rng()*0.4)-player.level));player.hp-=taken;}
 return{dmg,crit,taken,monsterDead:monster.hp<=0,playerDead:player.hp<=0};}
export function rewardFor(monster){return{xp:20+monster.level*4+(monster.boss?120:monster.mini?50:0),
 gold:12+monster.level*2+(monster.boss?150:monster.mini?60:0),
 material:monster.boss?'قلب باس':monster.mini?'چرم کمیاب':'خاکستر خام',matCount:monster.boss?3:monster.mini?2:1};}
export const RECIPES_V3616=[{name:'معجون خاکستر',need:{'خاکستر خام':3},power:0,heal:60},
 {name:'زره چرم کمیاب',need:{'چرم کمیاب':2,'خاکستر خام':2},power:6},
 {name:'تیغ قلب باس',need:{'قلب باس':1,'چرم کمیاب':2},power:14}];
export function canCraft(mats,r){return Object.entries(r.need).every(([k,v])=>(mats[k]||0)>=v);}
export function craft(mats,r){if(!canCraft(mats,r))return false;
 for(const[k,v]of Object.entries(r.need))mats[k]-=v;return true;}
export function auditZoneExploreV3615(){const m=monsterFor(1,6,0),p={level:10,hp:300,power:6,companionPower:8};
 let turns=0;while(m.hp>0&&p.hp>0&&turns<60){fightTurn(p,m,()=>0.5);turns++;}
 const mats={'خاکستر خام':3};const okCraft=craft(mats,RECIPES_V3616[0]);
 return{ok:zoneLevel(1,1)===1&&zoneLevel(1,6)===10&&zoneLevel(10,6)===100&&m.hp<=0&&okCraft&&mats['خاکستر خام']===0,turns,playerHp:p.hp};}

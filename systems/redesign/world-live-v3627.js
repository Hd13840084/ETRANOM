// ETRANOM V3627-V3635 pure logic.
export function regionUnlocked(level,region){return level>=(region-1)*10+1;}
export function worldBoss(region){const lv=region*10;const hp=800+lv*90;
 return{name:'باس جهانی منطقه '+region,level:lv,hp,maxHp:hp,atk:18+lv*2};}
export function contributionShare(myDmg,totalDmg){return totalDmg>0?Math.min(1,myDmg/totalDmg):0;}
export const ACHIEVEMENTS_V3630=[
 {id:'first_dungeon',name:'اولین سیاه‌چال',check:p=>(p.dungeonClears||0)>=1},
 {id:'tower_10',name:'طبقه ۱۰ برج',check:p=>(p.towerFloor||0)>=10},
 {id:'chests_10',name:'۱۰ صندوق',check:p=>(p.chestsOpened||0)>=10},
 {id:'pvp_1100',name:'رتبه PvP بالای ۱۱۰۰',check:p=>(p.pvpRating||1000)>=1100},
 {id:'ash_warden',name:'نگهبان خاکستر',check:p=>!!p.ashWarden}];
export function unlockedAchievements(p){return ACHIEVEMENTS_V3630.filter(a=>a.check(p)).map(a=>a.name);}
export function auditWorldLiveV3627(){
 const p={level:21,dungeonClears:1,towerFloor:10,chestsOpened:10,pvpRating:1100,ashWarden:true};
 return{ok:regionUnlocked(21,3)&&!regionUnlocked(20,3)&&worldBoss(1).level===10&&
  contributionShare(60,100)===0.6&&unlockedAchievements(p).length===5,
  achievements:unlockedAchievements(p)};}

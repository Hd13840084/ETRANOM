// ETRANOM V3618-V3626 pure logic. Unified balance, no fake completion.
export function dungeonWave(region,wave){const lv=(region-1)*10+Math.min(10,wave*2);
 const hp=Math.round((70+lv*16)*(wave===6?2.6:1+wave*0.12));
 return{name:wave===6?'باس سیاه‌چال منطقه '+region:'موج '+wave+' سیاه‌چال',level:lv,hp,maxHp:hp,atk:Math.round((9+lv*2)*(wave===6?1.35:1))};}
export function towerFloor(region,floor){const lv=Math.min(100,(region-1)*10+Math.ceil(floor/2));
 const boss=[4,8,12,16,20].includes(floor);const hp=Math.round((80+lv*17)*(boss?2.8:1));
 return{name:(boss?'باس طبقه ':'نگهبان طبقه ')+floor,level:lv,hp,maxHp:hp,atk:Math.round((10+lv*2)*(boss?1.4:1)),boss,checkpoint:boss};}
export function battle(player,enemy,rng=Math.random){let php=120+player.level*15,turns=0,log=[];
 while(enemy.hp>0&&php>0&&turns<80){turns++;const crit=rng()<0.18;
  const dmg=Math.round((24+player.level*4+(player.power||0)+(player.companionPower||0))*(0.85+rng()*0.4)*(crit?1.7:1));
  enemy.hp-=dmg;log.push(dmg);
  if(enemy.hp>0)php-=Math.max(1,Math.round(enemy.atk*(0.8+rng()*0.4)-player.level));}
 return{win:enemy.hp<=0,php:Math.max(0,php),turns,log};}
export const CHESTS_V3620=[{tier:'معمولی',gold:[20,60],mat:'خاکستر خام',count:2},
 {tier:'کمیاب',gold:[80,160],mat:'چرم کمیاب',count:2},
 {tier:'حماسی',gold:[200,400],mat:'چرم کمیاب',count:4},
 {tier:'افسانه‌ای',gold:[500,900],mat:'قلب باس',count:1},
 {tier:'اسطوره‌ای',gold:[1200,2000],mat:'قلب باس',count:3}];
export function openChest(tier,rng=Math.random){const c=CHESTS_V3620[tier]||CHESTS_V3620[0];
 return{tier:c.tier,gold:Math.round(c.gold[0]+rng()*(c.gold[1]-c.gold[0])),mat:c.mat,count:c.count};}
export function marketFee(price){return Math.max(1,Math.round(price*0.05));}
export function pvpRatingChange(win,rating,opp){const expected=1/(1+Math.pow(10,(opp-rating)/400));
 return Math.round(32*((win?1:0)-expected));}
export function auditAdventureV3618(){
 const p={level:10,power:6,companionPower:8};
 const d=battle(p,dungeonWave(1,6),()=>0.5);
 const t=battle(p,towerFloor(1,4),()=>0.5);
 const c=openChest(4,()=>0.5);
 return{ok:d.win&&t.win&&c.gold>=1200&&c.gold<=2000&&marketFee(1000)===50&&pvpRatingChange(true,1000,1000)===16&&towerFloor(10,20).level===100,
  dungeon:d,tower:t,chest:c};}

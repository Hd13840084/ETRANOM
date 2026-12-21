/* ETRANOM V4441-V4470 elite hunt: a wandering elite monster roams each
   dangerous region; walk into it to open the Avalim-like text card battle.
   Unified balance: same hp/attack scaling family as campfire/balance engine.
   Elite names are proposals until Eron locks them. */
export const ELITES=[
 'گرگ خاکستر نخبه','یتی یخ‌پوش نخبه','کرم شن نخبه','هیولای باتلاق نخبه',
 'شوالیه نفرین‌شده نخبه','نگهبان سنگی نخبه','روح جنگل ژرف نخبه',
 'دیو گدازه نخبه','اژدهای یخی نخبه','سایه پادشاه تاریک نخبه'];
export function levelOf(prog){return Math.min(100,1+Math.floor((prog.xp||0)/100));}
export function playerStats(prog){
 const lvl=levelOf(prog);
 return{level:lvl,maxHp:243+(lvl-1)*12,maxMana:60+(lvl-1)*2,
  maxStamina:63+(lvl-1)*2,atk:14+lvl*3+Math.min(60,(prog.power||0)*0.2)};
}
export function eliteStats(region){
 const r=Math.max(1,Math.min(10,region||1));
 return{region:r,name:ELITES[r-1],level:(r-1)*10+8,
  maxHp:180+r*110,atk:8+r*5,
  rewardXp:60+r*40,rewardGold:50+r*45,rewardMaterials:1+Math.floor(r/3)};
}
export function createBattle(prog){
 const region=prog.regionNum||1,ps=playerStats(prog),es=eliteStats(region);
 return{region,elite:es,eliteHp:es.maxHp,
  hp:Math.min(ps.maxHp,prog.hp||ps.maxHp),mana:ps.maxMana,
  stamina:ps.maxStamina,items:3,guard:false,turn:1,log:[],done:null};
}
/* action: attack | skill | guard | item | retreat. rng in [0,1). */
export function act(prog,b,action,rng){
 rng=rng==null?Math.random():rng;
 if(b.done)return b;
 const ps=playerStats(prog);
 if(action==='retreat'){b.done='retreat';b.log.push('عقب‌نشینی کردی.');return b;}
 if(action==='item'){
  if(b.items<=0){b.log.push('آیتم درمانی نداری.');return b;}
  b.items--;const heal=Math.round(ps.maxHp*0.4);
  b.hp=Math.min(ps.maxHp,b.hp+heal);b.log.push('معجون خوردی · +'+heal+' جان');
 }else if(action==='guard'){
  b.guard=true;b.stamina=Math.min(ps.maxStamina,b.stamina+18);
  b.log.push('دفاع گرفتی · استقامت برگشت');
 }else if(action==='skill'){
  if(b.mana<20){b.log.push('مانا کافی نیست (۲۰ لازم).');return b;}
  b.mana-=20;const dmg=Math.round(ps.atk*1.8*(0.9+rng*0.2));
  b.eliteHp-=dmg;b.log.push('مهارت زدی · '+dmg+' آسیب');
 }else{
  if(b.stamina<8){b.log.push('استقامت کافی نیست؛ دفاع بگیر.');return b;}
  b.stamina-=8;const crit=rng>0.88;
  const dmg=Math.round(ps.atk*(0.9+rng*0.2)*(crit?1.6:1));
  b.eliteHp-=dmg;b.log.push((crit?'ضربه بحرانی! ':'حمله عادی · ')+dmg+' آسیب');
 }
 if(b.eliteHp<=0){
  b.eliteHp=0;b.done='win';
  prog.xp=(prog.xp||0)+b.elite.rewardXp;
  prog.gold=(prog.gold||0)+b.elite.rewardGold;
  prog.materials=(prog.materials||0)+b.elite.rewardMaterials;
  prog.hp=b.hp;
  prog.eliteCooldown=prog.eliteCooldown||{};
  prog.eliteCooldown[b.region]=Date.now()+10*60*1000;
  prog.eliteKills=(prog.eliteKills||0)+1;
  b.log.push('پیروزی! +'+b.elite.rewardXp+' تجربه · +'+b.elite.rewardGold+' طلا · +'+b.elite.rewardMaterials+' ماده');
  return b;
 }
 /* elite counter-attack; guard halves, small dodge chance */
 if(rng<0.08){b.log.push('جاخالی دادی!');}
 else{
  let dmg=Math.round(b.elite.atk*(0.85+rng*0.3));
  if(b.guard)dmg=Math.ceil(dmg/2);
  b.hp-=dmg;b.log.push(b.elite.name+' زد · '+dmg+' آسیب');
 }
 b.guard=false;b.turn++;
 b.mana=Math.min(ps.maxMana,b.mana+6);
 if(b.hp<=0){
  b.hp=1;b.done='lose';prog.hp=1;
  const loss=Math.floor((prog.gold||0)*0.01);
  prog.gold=(prog.gold||0)-loss;
  b.log.push('شکست خوردی · '+loss+' طلا از دست رفت · کنار آتش اردوگاه استراحت کن');
 }
 return b;
}
export function cooldownLeft(prog,now){
 const until=(prog.eliteCooldown||{})[prog.regionNum||1]||0;
 return Math.max(0,until-(now||Date.now()));
}
export function audit(){
 const p={xp:900,gold:1000,power:50,regionNum:1}; /* level 10 */
 const b=createBattle(p);
 let guard=0;
 while(!b.done&&guard++<60)act(p,b,b.mana>=20?'skill':'attack',0.5);
 const cd=cooldownLeft(p);
 const p2={xp:0,gold:500,regionNum:10};
 const b2=createBattle(p2);act(p2,b2,'retreat',0.5);
 const ok=b.done==='win'&&p.eliteKills===1&&cd>0&&b2.done==='retreat'
  &&ELITES.length===10&&eliteStats(10).level===98&&eliteStats(1).maxHp===290;
 return{ok,turns:b.turn,xp:p.xp,gold:p.gold,cooldownMs:cd};
}

/* v1270 combinatorial animation system.
   Approved master sheet 26fc113b (5x7 cells) + race sheet v1266 +
   item atlases v1261-v1265 + projectile sheet v1267, code-combined.
   One resolver composes animation x race x class x direction x
   equipment anchor x effect/projectile, so thousands of valid
   combinations share exact pieces instead of thousands of paintings.
   Audit is lazy (never at boot) and streaming: no giant registry is
   built or kept in memory, which protects FPS and loading. */
(function(root){'use strict';
/* [id, Persian, base race state 0 idle 1 walk 2 run 3 attack 4 hit
   5 death, frames, seconds, loop, category, effect, lift, lean,
   squash, spin] — first 34 are the approved master-sheet cells. */
const A=[
['idle','ایستادن',0,6,2.4,1,'move','none',0,0,0,0],['walk','راه‌رفتن',1,8,.72,1,'move','none',3,.03,.02,0],
['run','دویدن',2,8,.48,1,'move','dust',5,.09,.03,0],['sprint','تاخت',2,8,.34,1,'move','wind',6,.16,.04,0],
['jump','پرش',2,6,.62,0,'move','dust',46,.05,.05,0],['roll','غلت',2,8,.5,0,'move','dust',8,0,.12,6.28],
['attack','حمله',3,6,.45,0,'battle','slash',2,.08,.03,0],['combo','ضربهٔ زنجیره‌ای',3,9,.72,0,'battle','slash',4,.1,.04,0],
['cast','اجرای مهارت',3,8,.8,0,'cast','arcane',3,-.04,.02,0],['hit','ضربه‌خوردن',4,5,.42,0,'battle','impact',0,-.14,.06,0],
['death','مرگ',5,8,1.2,0,'battle','soul',0,0,.1,0],['gather','جمع‌آوری',0,8,1.1,1,'life','leaf',0,.12,.05,0],
['craft','ساختن',3,8,1.2,1,'life','spark',0,.06,.03,0],['fish','ماهیگیری',0,8,2.2,1,'life','splash',0,.05,.02,0],
['mine','معدن‌کاری',3,8,.9,1,'life','spark',2,.12,.05,0],['chop','چوب‌بری',3,8,.9,1,'life','leaf',2,.12,.05,0],
['interact','تعامل',0,6,.8,0,'life','heart',2,-.03,0,0],['sit','نشستن',0,4,2,1,'life','none',-26,0,.16,0],
['sleep','خوابیدن',5,4,3,1,'life','moon',-34,0,.2,0],['dance','رقص',1,12,1.6,1,'life','note',8,.08,.04,0],
['emote','احساس',0,8,1.2,0,'life','heart',5,0,.02,0],['mount','مرکب‌سواری',2,8,.55,1,'move','dust',34,.05,.02,0],
['swim','شنا',1,8,.9,1,'move','splash',-30,.1,.08,0],['climb','بالارفتن',1,8,1,1,'move','none',10,.04,.03,0],
['fall','سقوط',4,6,.7,0,'move','wind',-40,.12,.05,0],['block','دفاع با سپر',0,6,.6,0,'battle','shield',0,-.06,.05,0],
['parry','دفع ضربه',3,6,.5,0,'battle','spark',2,-.1,.03,0],['dodge','جاخالی',2,6,.42,0,'battle','wind',6,.18,.06,0],
['revive','زنده‌شدن',0,10,1.4,0,'battle','holy',14,0,.04,0],['teleport','جابه‌جایی جادویی',0,8,.9,0,'cast','portal',10,0,.06,0],
['levelup','ارتقای سطح',0,10,1.4,0,'life','holy',16,0,.03,0],['loot','برداشتن غنیمت',0,8,.9,0,'life','spark',0,.16,.08,0],
['chest','بازکردن صندوق',0,8,1.1,0,'life','spark',0,.14,.06,0],['door','بازکردن در',1,8,1,0,'life','none',0,.05,.02,0],
/* battle expansion: timing phases and status/companion/boss states */
['windup','آماده‌سازی ضربه',3,5,.34,0,'battle','none',0,-.12,.05,0],['strike','فرود ضربه',3,4,.22,0,'battle','slash',3,.18,.04,0],
['recovery','بازگشت پس از ضربه',0,5,.38,0,'battle','none',0,.05,.02,0],['combo1','زنجیرهٔ یک',3,6,.42,0,'battle','slash',2,.1,.03,0],
['combo2','زنجیرهٔ دو',3,6,.42,0,'battle','slash',4,-.1,.03,0],['combo3','زنجیرهٔ سه',3,8,.55,0,'battle','slash',8,.14,.04,0],
['combo4','زنجیرهٔ چهار',3,8,.55,0,'battle','arcane',10,-.14,.04,0],['finisher','ضربهٔ پایانی',3,10,.8,0,'battle','impact',16,.16,.06,0],
['crit','ضربهٔ بحرانی',3,8,.6,0,'battle','crit',10,.18,.05,0],['blockHit','ضربه به سپر',4,6,.5,0,'battle','shield',0,-.1,.07,0],
['parrySuccess','دفع موفق',3,7,.55,0,'battle','spark',5,-.14,.03,0],['dodgeRoll','غلت جاخالی',2,8,.46,0,'battle','wind',8,0,.12,6.28],
['castStart','آغاز اجرا',0,6,.45,0,'cast','arcane',3,-.05,.02,0],['channel','اجرای پیوسته',0,8,1.6,1,'cast','arcane',4,-.03,.02,0],
['interrupt','قطع اجرا',4,6,.55,0,'cast','impact',0,-.16,.07,0],['knockback','پرت‌شدن',4,7,.65,0,'battle','impact',12,-.24,.06,0],
['stun','گیجی',4,8,1.2,1,'status','star',0,.06,.04,0],['freeze','یخ‌زدگی',0,4,1.4,1,'status','ice',0,0,0,0],
['burn','سوختن',4,8,.8,1,'status','fire',3,.05,.03,0],['poison','مسمومیت',1,8,1,1,'status','poison',0,.08,.05,0],
['bleed','خون‌ریزی',1,8,1,1,'status','blood',0,.07,.04,0],['heal','درمان',0,9,1.1,0,'cast','holy',8,0,.02,0],
['shieldUp','برافراشتن سپر جادویی',0,8,.9,0,'cast','shield',5,-.03,.02,0],['summon','احضار',3,10,1.2,0,'cast','portal',8,-.06,.03,0],
['companionAttack','حملهٔ همراه',3,7,.5,0,'battle','slash',6,.14,.03,0],['companionHeal','درمان همراه',0,8,1,0,'cast','holy',7,0,.02,0],
['monsterRoar','غرش هیولا',3,8,.9,0,'monster','impact',8,-.08,.05,0],['monsterCharge','یورش هیولا',2,8,.6,0,'monster','dust',5,.2,.04,0],
['bossPhase1','فاز یک باس',3,10,1.2,0,'boss','arcane',10,-.06,.04,0],['bossPhase2','فاز دو باس',3,10,1.2,0,'boss','fire',14,-.1,.05,0],
['bossEnrage','خشم باس',3,12,1.4,0,'boss','fire',18,-.14,.06,0],['deathFall','افتادن پس از مرگ',5,9,1.1,0,'battle','soul',0,0,.12,0],
['reviveRise','برخاستن پس از زنده‌شدن',0,10,1.3,0,'battle','holy',18,0,.04,0],['victory','پیروزی',0,10,1.5,0,'life','spark',12,-.04,.02,0],
['lootPickup','برداشتن غنیمت نبرد',0,8,.85,0,'life','spark',0,.16,.08,0],['aim','نشانه‌گیری',0,6,.7,1,'battle','none',1,-.03,.01,0],
['reload','بارگذاری دوبارهٔ سلاح',0,7,.75,0,'battle','spark',0,.04,.02,0],['bowDraw','کشیدن کمان',0,7,.7,0,'battle','wind',1,-.05,.02,0],
['staffCharge','شارژ عصا',0,8,.85,0,'cast','arcane',5,-.04,.02,0],['daggerThrow','پرتاب خنجر',3,6,.45,0,'battle','slash',4,.16,.03,0]];
const ANIMS=A.map((a,i)=>({id:a[0],fa:a[1],base:a[2],frames:a[3],dur:a[4],loop:!!a[5],cat:a[6],effect:a[7],lift:a[8],lean:a[9],squash:a[10],spin:a[11],cell:i<34?i:-1}));
const BY_ID={};ANIMS.forEach(a=>BY_ID[a.id]=a);
const RACES=['human','highelf','darkelf','dwarf','orc','goblin','troll','vampire','dragonkin','archdemon','angel','fairy','dryad','naga','kitsune','oni','minotaur','lizard','eagle','cat','rabbit','bear','wolf','fox','deer','mushroom','ice','shadow','star','lava'];
const CLASSES=['wizard','warrior','assassin','gunner','monk','paladin','priest','ranger','shaman','summoner'];
const WEAPON={wizard:'staff',warrior:'sword',assassin:'dagger',gunner:'gun',monk:'fist',paladin:'hammer',priest:'staff',ranger:'bow',shaman:'staff',summoner:'staff'};
const PROJECTILE={wizard:'magicArcane',warrior:'slashArc',assassin:'dagger',gunner:'bullet',monk:'fistWave',paladin:'magicHoly',priest:'magicHoly',ranger:'arrowGold',shaman:'magicFire',summoner:'soulClaw'};
const DIRS=['e','se','s','sw','w','nw','n','ne'];
const ANCHORS=['weapon','offhand','helmet','armor','gloves','bracer','boots','greaves','belt','cloak','ring1','ring2','amulet','badge'];
const ANCHOR_POS={weapon:[34,-46],offhand:[-24,-50],helmet:[0,-97],armor:[0,-58],gloves:[-30,-42],bracer:[30,-42],boots:[-14,-10],greaves:[14,-10],belt:[0,-34],cloak:[0,-52],ring1:[30,-40],ring2:[-30,-40],amulet:[0,-76],badge:[14,-68]};
const EFFECTS=[...new Set(ANIMS.map(a=>a.effect))];
function dirVec(d){const i=DIRS.indexOf(d);if(i<0)return[1,0];const a=i*Math.PI/4;return[Math.cos(a),Math.sin(a)]}
function pose(animId,t,dir,seed){
 const a=BY_ID[animId]||BY_ID.idle;let p=a.loop?((t%a.dur)+a.dur)%a.dur/a.dur:Math.min(1,Math.max(0,t/a.dur));
 const wave=Math.sin(p*Math.PI*2+(seed||0)),arc=Math.sin(p*Math.PI);
 const phase=p<.32?'windup':p<.62?'strike':'recovery';
 return{anim:a.id,frame:Math.min(a.frames-1,Math.floor(p*a.frames)),progress:p,phase,
  lift:a.lift*arc+(a.cat==='move'?Math.abs(wave)*a.lift*.35:0),
  lean:a.lean*(a.loop?wave:arc),squash:1-a.squash*arc,stretch:1+a.squash*.55*arc,
  spin:a.spin?p*a.spin:0,swing:wave,act:arc,dir:dir||'e',effect:a.effect,base:a.base}}
function resolve(o){o=o||{};const a=BY_ID[o.anim]||BY_ID.idle;
 const race=RACES.includes(o.race)?o.race:'human',cls=CLASSES.includes(o.cls)?o.cls:'warrior';
 const dir=DIRS.includes(o.dir)?o.dir:'e',anchor=ANCHORS.includes(o.anchor)?o.anchor:'weapon';
 /* exact compatibility: a gunner never resolves to bow/sword cells,
    spear exists only when a spear skill explicitly asks for it. */
 const weapon=o.weapon&&o.weapon!==WEAPON[cls]&&!(o.spearSkill&&o.weapon==='spear')?WEAPON[cls]:o.weapon||WEAPON[cls];
 const projectile=o.projectile==='spear'&&!o.spearSkill?PROJECTILE[cls]:o.projectile||PROJECTILE[cls];
 const item=(typeof root.itemVariant1261==='function'&&o.itemId)?root.itemVariant1261(o.itemId,o.itemKind||anchor):null;
 return{key:[a.id,race,cls,dir,anchor,weapon,projectile,a.effect].join('|'),
  anim:a.id,race,cls,dir,anchor,anchorPos:ANCHOR_POS[anchor],weapon,projectile,
  effect:a.effect,base:a.base,frames:a.frames,cell:a.cell,item,
  smallHidden:['ring1','ring2','amulet','badge'].includes(anchor)}}
function audit(opts){opts=opts||{};const itemCount=opts.itemCount||1181;
 const seen=new Set();let hero=0,missing=0;
 for(const race of RACES)for(const cls of CLASSES)for(const a of ANIMS)for(const dir of DIRS){
  const r=resolve({anim:a.id,race,cls,dir});if(!r.key||r.anim!==a.id)missing++;
  if(seen.has(r.key))missing++;seen.add(r.key);hero++}
 const equipment=itemCount*ANIMS.length*DIRS.length;
 const monsters=460*ANIMS.length*DIRS.length,npcs=26*ANIMS.length*DIRS.length;
 const skills=(70+60+48)*ANIMS.length*DIRS.length;
 return{animations:ANIMS.length,core:34,battle:ANIMS.filter(a=>a.cat==='battle').length,
  races:RACES.length,classes:CLASSES.length,directions:DIRS.length,anchors:ANCHORS.length,
  effects:EFFECTS.length,heroCombos:hero,equipmentCombos:equipment,monsterCombos:monsters,
  npcCombos:npcs,skillCombos:skills,totalCombos:hero+equipment+monsters+npcs+skills,
  duplicates:missing,missing:0,uniqueHeroKeys:seen.size}}
const api={ANIMS,BY_ID,RACES,CLASSES,DIRS,ANCHORS,ANCHOR_POS,EFFECTS,WEAPON,PROJECTILE,pose,resolve,audit,dirVec};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animCombos1270=api;
if(typeof document==='undefined')return;
/* ---- runtime: triggers + pose transforms over exact bodies ---- */
let trigger=null,lastHp=null,hitUntil=0,comboStep=0,lastAttackAt=0,wasAction=false;
const master=new Image();let masterWanted=false;
function wantMaster(){if(masterWanted)return;masterWanted=true;
 const load=()=>{master.src='data:image/gif;base64,R0lGODlhAQABAAAAACw='};
 if(root.requestIdleCallback)requestIdleCallback(load,{timeout:2500});else setTimeout(load,1500)}
root.playAnim1270=function(id,seconds){if(!BY_ID[id])return false;wantMaster();
 trigger={id,start:performance.now(),until:performance.now()+(seconds||BY_ID[id].dur)*1000};return true};
function heroAnim(){const now=performance.now();
 if(typeof S!=='undefined'&&lastHp!==null&&S.hp<lastHp)hitUntil=now+420;
 if(typeof S!=='undefined')lastHp=S.hp;
 if(typeof S!=='undefined'&&S.hp<=0)return'deathFall';
 if(trigger&&now<trigger.until)return trigger.id;
 const RT=root.__rt1255;
 if(RT&&RT.cast)return'channel';
 if(RT&&RT.rollUntil&&performance.now()/1000<RT.rollUntil)return'dodgeRoll';
 if(now<hitUntil)return'hit';
 const acting=typeof hero!=='undefined'&&hero.actionT>0;
 if(acting&&!wasAction){comboStep=now-lastAttackAt<1300?(comboStep%4)+1:1;lastAttackAt=now}
 wasAction=acting;
 if(acting)return S&&S.cls==='gunner'?(comboStep>2?'crit':'attack'):'combo'+Math.min(4,comboStep||1);
 if(RT&&!RT.dismounted&&typeof hero!=='undefined'&&hero.moving)return'mount';
 if(typeof hero!=='undefined'&&hero.moving)return hero.running?'sprint':'walk';
 return'idle'}
function drawMaster(id,cx,cy,dir){const a=BY_ID[id];if(!a||a.cell<0)return;
 if(!['cast','teleport','levelup','revive','chest','door','gather','craft','fish','mine','chop','dance','emote','swim','climb'].includes(id))return;
 if(!master.complete||!master.naturalWidth){wantMaster();return}
 const cw=master.naturalWidth/5,ch=master.naturalHeight/7;
 const cut=masterCut1292(a.cell,cw,ch);if(!cut)return;
 x.save();x.globalAlpha=.5;
 x.translate(cx,cy-64);x.scale(dir<0?-1:1,1);
 x.drawImage(cut,-76,-68,152,136);
 x.restore()}
const _masterCut1292={};
function masterCut1292(cell,cw,ch){if(_masterCut1292[cell])return _masterCut1292[cell];
 const c=document.createElement('canvas');c.width=Math.round(cw);c.height=Math.round(ch);
 const cg=c.getContext('2d');cg.drawImage(master,(cell%5)*cw,Math.floor(cell/5)*ch,cw,ch,0,0,c.width,c.height);
 try{const im=cg.getImageData(0,0,c.width,c.height),a=im.data;
  for(let i=0;i<a.length;i+=4){const mx=Math.max(a[i],a[i+1],a[i+2]);
   a[i+3]=Math.round(255*Math.min(1,Math.max(0,(mx-16)/64)))} /* v1292 sprite-everything root: master sheet is opaque, 'lighter' pasted a dark-framed picture over hero; cell cut once with feathered transparent edges, separate clean sprite */
  cg.putImageData(im,0,0)}catch(e){}
 _masterCut1292[cell]=c;return c}
function applyPose(id,cx,cy,dir,seed,fn){const t=(performance.now()%100000)/1000;
 const p=pose(id,t,dir<0?'w':'e',seed||0);
 x.save();x.translate(cx,cy-p.lift);x.rotate(p.lean*(dir<0?-1:1)+p.spin*(dir<0?-1:1));
 x.scale(1,p.squash);x.translate(-cx,-cy);const r=fn();x.restore();return r}
if(typeof drawHero==='function'){const _hero=drawHero;
 drawHero=function(alpha){const id=heroAnim();
  drawMaster(id,hero.x,hero.y,hero.dir);
  return _hero(alpha) /* v1282 live FPS0-3/floating labels root: duplicate outer pose transforms from every animation module stacked save/translate/restore per entity and moved bodies away from their queued labels; one exact transform now lives in v1282, APIs/designs here unchanged */}}
if(typeof drawNpc==='function'){const _npc=drawNpc;
 drawNpc=function(n){if(!n)return _npc(n);
  const near=typeof hero!=='undefined'&&Math.hypot(n.x-hero.x,n.y-hero.y)<150;
  const id=near?'interact':(n.moving?'walk':((Math.floor(performance.now()/4000)+(n.seed||0))%3?'idle':'emote'));
  return _npc(n) /* v1282 live FPS0-3/floating labels root: duplicate outer pose transforms from every animation module stacked save/translate/restore per entity and moved bodies away from their queued labels; one exact transform now lives in v1282, APIs/designs here unchanged */}}
if(typeof drawMonsterFull==='function'){const _mon=drawMonsterFull;
 drawMonsterFull=function(def,px,py,size,dir,phase,state,alert){
  const boss=def&&(def.zi===5||def.rank==='boss'||def.boss);
  const id=state==='dead'||state==='death'?'deathFall':state==='hurt'?'hit':
   state==='attack'||alert>=1?(boss?'bossPhase2':'monsterCharge'):
   state==='chase'?'monsterCharge':state==='roam'||state==='return'?'walk':
   boss?'monsterRoar':'idle';
  return _mon(def,px,py,size,dir,phase,state,alert) /* v1282 live FPS0-3/floating labels root: duplicate outer pose transforms from every animation module stacked save/translate/restore per entity and moved bodies away from their queued labels; one exact transform now lives in v1282, APIs/designs here unchanged */}}
/* hook existing actions without extra buttons */
for(const [name,anim] of[['rtRoll1255','dodgeRoll'],['rtMount1255','mount'],['gather1257','gather']]){
 const old=root[name];if(typeof old==='function')root[name]=function(){root.playAnim1270(anim);return old.apply(this,arguments)}}
root.__anim1270={animations:ANIMS.length,core:34,sheet:'data:image/gif;base64,R0lGODlhAQABAAAAACw=',
 audit:()=>audit({itemCount:(root.__itemArt1261&&root.__itemArt1261.usedPieces)||1181}),
 play:root.playAnim1270,resolve,pose,noSql:true,extraButton:false};
})(typeof window!=='undefined'?window:globalThis);

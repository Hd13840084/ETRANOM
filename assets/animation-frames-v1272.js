/* v1272 animation frames deepened, ONLY animations/frames.
   Eron's creation order, from the beginning, creation only:
   1 race -> 2 class (choosing class changes the character shape/design)
   -> 3 customization -> then items precompose into that character.
   Class-appropriate equipment only: a gunner has NO shield at all
   (no shield slot, no shield in the design); shield belongs only to
   warrior/paladin designs. Every other class holds its own weapon. */
(function(root){'use strict';
const C=root.__animCombos1270||null,P=root.__precomposed1271||null;
const RACES=C?C.RACES:['human','orc'],CLASSES=C?C.CLASSES:['gunner','warrior'];
const DIRS=C?C.DIRS:['e','se','s','sw','w','nw','n','ne'];
const ANIMS=C?C.ANIMS:[];
const FLOW=['race','class','customization','item'];
/* class shape/design: silhouette scale, stance lean, weapon, offhand.
   Choosing the class visibly reshapes the same race body. */
const CLASS_SHAPE={
 wizard:{w:.94,h:1.04,lean:-.03,weapon:'staff',offhand:null,projectile:'magicArcane',fa:'جادوگر'},
 warrior:{w:1.12,h:1.02,lean:.02,weapon:'sword',offhand:'shield',projectile:'slashArc',fa:'جنگجو'},
 assassin:{w:.9,h:.98,lean:.07,weapon:'dagger',offhand:'dagger',projectile:'dagger',fa:'آدمکش'},
 gunner:{w:1,h:1.01,lean:.04,weapon:'gun',offhand:null,projectile:'bullet',fa:'تفنگدار'},
 monk:{w:1.05,h:1,lean:.05,weapon:'fist',offhand:null,projectile:'fistWave',fa:'راهب'},
 paladin:{w:1.14,h:1.05,lean:-.01,weapon:'hammer',offhand:'shield',projectile:'magicHoly',fa:'پالادین'},
 priest:{w:.95,h:1.03,lean:-.02,weapon:'staff',offhand:null,projectile:'magicHoly',fa:'کشیش'},
 ranger:{w:.96,h:1.02,lean:.03,weapon:'bow',offhand:null,projectile:'arrowGold',fa:'کماندار'},
 shaman:{w:1.02,h:1,lean:.01,weapon:'staff',offhand:null,projectile:'magicFire',fa:'شمن'},
 summoner:{w:.93,h:1.04,lean:-.04,weapon:'staff',offhand:null,projectile:'soulClaw',fa:'احضارگر'}};
const SHIELD_CLASSES=CLASSES.filter(c=>CLASS_SHAPE[c]&&CLASS_SHAPE[c].offhand==='shield');
function shape(cls){return CLASS_SHAPE[cls]||CLASS_SHAPE.warrior}
function allowedSlots(cls){const s=['weapon','helmet','armor','gloves','bracer','boots','greaves','belt','cloak','ring1','ring2','amulet','badge'];
 if(shape(cls).offhand)s.splice(1,0,'offhand');return s}
/* design2: race first, class reshapes, customization, item precomposed.
   Inappropriate pieces are stripped from the design itself: gunner
   design can never contain a shield/offhand piece. */
function design2(o){o=o||{};const cls=CLASSES.includes(o.cls)?o.cls:'warrior';
 const sh=shape(cls),items={...(o.items||{})};
 if(!sh.offhand)delete items.offhand;
 if(cls==='gunner'){delete items.offhand;delete items.shield}
 const base=P&&P.design?P.design({race:o.race,cls,dir:o.dir,anim:o.anim,items,
  custom:o.custom,weapon:sh.weapon,projectile:sh.projectile,
  spearSkill:!!o.spearSkill}):null;
 const key=['design1272',FLOW.join('>'),o.race||'human',cls,sh.w,sh.h,sh.weapon,
  sh.offhand||'none',o.dir||'e',o.anim||'idle',
  Object.keys(items).sort().map(k=>k+'='+items[k]).join(','),
  base?base.key:''].join('|');
 return{key,race:o.race||'human',cls,shape:sh,flow:FLOW.slice(),
  weapon:sh.weapon,offhand:sh.offhand,shield:sh.offhand==='shield',
  projectile:o.spearSkill?'spear':sh.projectile,items,
  wholeCharacter:true,overlay:false,precomposed:true,creationOnly:true}}
/* battle frame sequences: windup/strike/recovery frame windows,
   combo chains, status, boss phases, companion, monster, NPC. */
const SEQUENCES={
 comboChain:['combo1','combo2','combo3','combo4','finisher'],
 gunnerChain:['aim','attack','reload','crit'],
 castChain:['castStart','channel','cast','recovery'],
 defense:['block','blockHit','parry','parrySuccess','dodgeRoll'],
 status:['stun','freeze','burn','poison','bleed','knockback','interrupt'],
 boss:['monsterRoar','bossPhase1','monsterCharge','bossPhase2','bossEnrage','deathFall'],
 companion:['companionAttack','companionHeal','victory'],
 npc:['idle','interact','emote','walk','gather','craft'],
 life:['gather','mine','chop','fish','craft','loot','chest','door','sit','sleep','dance']};
function frameAt(animId,t){const a=ANIMS.find(x=>x.id===animId);
 if(!a)return{anim:'idle',frame:0,phase:'windup'};
 const p=a.loop?(((t%a.dur)+a.dur)%a.dur)/a.dur:Math.min(1,Math.max(0,t/a.dur));
 return{anim:a.id,frame:Math.min(a.frames-1,Math.floor(p*a.frames)),
  frames:a.frames,progress:p,phase:p<.32?'windup':p<.62?'strike':'recovery',
  effect:a.effect,base:a.base,cell:a.cell}}
function audit(opts){opts=opts||{};const itemCount=opts.itemCount||1181;
 let grid=0,duplicates=0,shieldLeaks=0;const seen=new Set();
 for(let i=0;i<itemCount;i+=3)for(const race of RACES)for(const cls of CLASSES){
  const d=design2({race,cls,anim:'combo3',dir:'se',
   items:{weapon:'item-'+i,armor:'armor-'+i,offhand:'shield-'+i,helmet:'helm-'+i}});
  if(cls==='gunner'&&(d.shield||d.items.offhand))shieldLeaks++;
  if(seen.has(d.key))duplicates++;seen.add(d.key);grid++}
 const animCount=ANIMS.length||74;
 const designs=BigInt(itemCount)*BigInt(RACES.length)*BigInt(CLASSES.length)*
  BigInt(DIRS.length)*BigInt(animCount);
 const seqFrames=Object.values(SEQUENCES).flat().length;
 return{flow:FLOW.slice(),races:RACES.length,classes:CLASSES.length,
  directions:DIRS.length,animations:animCount,shieldClasses:SHIELD_CLASSES.slice(),
  gunnerShield:false,gridStreamed:grid,uniqueGridKeys:seen.size,
  duplicates,shieldLeaks,sequences:Object.keys(SEQUENCES).length,
  sequenceSteps:seqFrames,designs:designs.toString(),
  npcCombos:26*animCount*DIRS.length,monsterCombos:460*animCount*DIRS.length,
  companionCombos:animCount*DIRS.length*CLASSES.length,
  wholeCharacter:true,overlay:false,creationOnly:true}}
const api={FLOW,CLASS_SHAPE,SHIELD_CLASSES,SEQUENCES,shape,allowedSlots,design2,frameAt,audit};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1272=api;
if(typeof document==='undefined')return;
/* runtime: companion gets the same frame pose language */
if(typeof drawCompanion==='function'&&C){const _comp=drawCompanion;
 drawCompanion=function(){return _comp()} /* v1282 live FPS0-3/floating labels root: duplicate outer pose transforms from every animation module stacked save/translate/restore per entity and moved bodies away from their queued labels; one exact transform now lives in v1282, APIs/designs here unchanged */}
root.__anim1272={flow:FLOW.slice(),gunnerShield:false,shieldClasses:SHIELD_CLASSES.slice(),
 audit:()=>audit({itemCount:1181}),design2,frameAt,noSql:true,extraButton:false};
})(typeof window!=='undefined'?window:globalThis);

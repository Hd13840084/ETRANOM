/* v1799 companion's promised role actually happens in live
   in-map combat (items/materials/drops/quests stage).
   Root verified in code: the companion panel promises three
   distinct roles every 3 rounds — ember «آسیب آتشین هر ۳ دور»,
   owl «درمان و مانا هر ۳ دور», wisp «سپر خاکستر هر ۳ دور» —
   and companionInfo power grows with level and bond. But the
   real role logic companionAssist() returns unless old card
   battle exists (if(!c||!battle)return), and card battle is
   the only caller. Live Albion-like combat instead had one
   generic random tick: every companion kind dealt the same
   damage scaled from the hero's physAtk, owl never healed or
   restored mana, wisp never shielded, and feeding/bonding
   never strengthened the live assist — while companion XP
   still advanced from live kills.
   Fix, ETRANOM-distinct: count landed live hits through the
   existing wearTick call in damageFoe1255 (original called
   exactly once); every 3rd landed hit outside card battle,
   with a live target, apply the companion's own role at its
   own power, mirroring card-battle amounts: ember burns the
   target (never below 1 HP here — the player's own hit and
   kill/loot hooks still finish it, no 0-HP undead foe), owl
   heals power*1.4 and restores up to 6 mana capped by
   maxHp/maxMp, wisp grants an ash shield of power capped at
   twice power. The shield absorbs through statDamage only
   for foe -> hero hits outside card battle, never hero -> foe,
   and expires after a short combat window so it cannot be
   banked outside combat. Counter and shield reset when the
   companion kind changes or is removed. Card battle is
   untouched (no double assist). The old generic tick remains
   in the danger module; this restores the promised distinct
   role on top of it. Any fault falls back to the originals.
   No new HUD/menu button, loop, SQL, gradient or blur. */
(function(){
'use strict';
var SHIELD_WINDOW_MS1799=20000;
/* pure: role amounts at a given companion power */
function roleAmounts1799(power){
 var p=Math.max(1,Math.round(+power||0));
 return{power:p,
  emberDmg:Math.max(1,Math.round(p*.9)),
  owlHeal:Math.round(p*1.4),
  owlMana:6,
  shieldGain:p,
  shieldCap:p*2};
}
/* pure: absorb incoming damage with a shield pool;
   returns {dmg,shield,absorbed} */
function absorb1799(shield,dmg){
 var s=Math.max(0,Math.floor(+shield||0));
 var d=Math.max(0,Math.floor(+dmg||0));
 var a=Math.min(s,d);
 return{dmg:d-a,shield:s-a,absorbed:a};
}
var state1799={kind:null,hits:0,shield:0,shieldUntil:0};
function reset1799(kind){
 state1799.kind=kind||null;
 state1799.hits=0;state1799.shield=0;state1799.shieldUntil=0;
}
function inCard1799(){
 try{return typeof battle!=='undefined'&&!!battle}catch(e){
  return false}
}
function liveTarget1799(){
 try{
  var rt=(typeof window!=='undefined')?window.__rt1255:null;
  var t=rt&&rt.target;
  return(t&&!t.dead)?t:null;
 }catch(e){return null}
}
function applyRole1799(c){
 var a=roleAmounts1799(c.power);
 if(c.kind==='ember'){
  var t=liveTarget1799();
  if(t&&typeof t.hp==='number'&&t.hp>1){
   t.hp=Math.max(1,t.hp-a.emberDmg);
   t.aggro=true;
  }
 }else if(c.kind==='owl'){
  if(typeof S==='undefined'||!S)return;
  var heal=0,mana=0;
  if(typeof maxHp==='function')
   heal=Math.min(a.owlHeal,Math.max(0,maxHp()-(+S.hp||0)));
  if(typeof maxMp==='function')
   mana=Math.min(a.owlMana,Math.max(0,maxMp()-(+S.mp||0)));
  if(heal>0)S.hp=(+S.hp||0)+heal;
  if(mana>0)S.mp=(+S.mp||0)+mana;
  if((heal>0||mana>0)){
   if(typeof hud==='function')hud();
   if(typeof save==='function')save();
  }
 }else if(c.kind==='wisp'){
  state1799.shield=Math.min(a.shieldCap,
   state1799.shield+a.shieldGain);
  state1799.shieldUntil=Date.now()+SHIELD_WINDOW_MS1799;
 }
}
try{
 if(typeof wearTick==='function'){
  var prevWearTick1799=wearTick;
  wearTick=function(action){
   var out=prevWearTick1799.apply(this,arguments);
   try{
    if(!inCard1799()&&typeof companionInfo==='function'){
     var c=companionInfo();
     if(!c){if(state1799.kind)reset1799(null)}
     else{
      if(state1799.kind!==c.kind)reset1799(c.kind);
      if(liveTarget1799()){
       state1799.hits++;
       if(state1799.hits>=3){
        state1799.hits=0;
        applyRole1799(c);
       }
      }
     }
    }
   }catch(e){}
   return out;
  };
 }
}catch(e){}
try{
 if(typeof statDamage==='function'){
  var prevStatDamage1799=statDamage;
  statDamage=function(att,def,skill){
   var out=prevStatDamage1799.apply(this,arguments);
   try{
    if(out&&!out.miss&&out.dmg>0&&
       state1799.shield>0&&
       Date.now()<=state1799.shieldUntil&&
       !inCard1799()&&liveTarget1799()&&
       att&&def&&att.kind!=='class'&&def.kind==='class'){
     var r=absorb1799(state1799.shield,out.dmg);
     state1799.shield=r.shield;
     out=Object.assign({},out,{dmg:r.dmg});
    }
   }catch(e){}
   return out;
  };
 }
}catch(e){}
try{
 if(typeof window!=='undefined')window.__companionLiveRole1799={
  roleAmounts:roleAmounts1799,
  absorb:absorb1799,
  state:function(){return{kind:state1799.kind,
   hits:state1799.hits,shield:state1799.shield}},
  extraButton:false,newSql:false};
}catch(e){}
})();

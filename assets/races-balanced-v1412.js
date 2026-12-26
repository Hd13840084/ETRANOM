/* v1412 balanced races approved Eron 18:17: exact sheet sprite-cut atlas 6x5, brute identity preserved, dragonborn/elegant mostly human. Creation/world/combat same bodies. */
(function(){'use strict';
const img=new Image();img.src='assets/races-balanced-v1412.webp?v=1412';
const ids=['human','highelf','darkelf','dwarf','orc','goblin','troll','vampire','dragonkin','archdemon','angel','fairy','dryad','naga','kitsune','oni','minotaur','lizard','eagle','cat','rabbit','bear','wolf','fox','deer','mushroom','ice','shadow','star','lava'];
window.__racesBalanced1412={ids,img,applied:true,brute:['orc','goblin','troll','oni','minotaur','lizard','bear','wolf']};
if(typeof raceBg1257==='function'){const prevBg=raceBg1257;raceBg1257=function(r){const i=Math.max(0,ids.indexOf(r[0]));return 'background-image:url(assets/races-balanced-v1412.webp?v=1412);background-size:600% 500%;background-position:'+(i%6)*20+'% '+Math.floor(i/6)*25+'%';}}
try{const _pv1442=function(raceId,cu,cls){const i=Math.max(0,ids.indexOf(raceId));
 /* v1442 creation preview = same balanced cell + whole-design grade from
    every customization field and class, matching world/battle draw */
 const d=window.__anim1429&&window.__anim1429.design1442?window.__anim1429.design1442(cu||{},cls||'warrior',raceId):null;
 return 'background-image:url(assets/races-balanced-v1412.webp?v=1412);background-size:600% 500%;background-position:'+(i%6)*20+'% '+Math.floor(i/6)*25+'%'+(d?';filter:'+d.filter+';width:'+Math.round(100*d.wScale)+'%':'')};
 if(window.__animFrames1373)window.__animFrames1373.previewStyle31=_pv1442;
 if(window.__animFrames1301)window.__animFrames1301.previewStyle31=_pv1442; /* v1442 buildCustom1257 reads 1301 preview: balanced cell, not old custom sheet */
 window.__racePreview1442=_pv1442}catch(_){}
const prevHero=typeof drawHero==='function'?drawHero:null;
drawHero=function(alpha){
 const raceId=(typeof S!=='undefined'&&S.race1257)||'human';
 const gunner=typeof S!=='undefined'&&S.cls==='gunner';
 if(gunner&&raceId==='human'&&prevHero)return prevHero(alpha); /* human gunner unified rifle body preserved */
 if(!img.complete||!img.naturalWidth)return prevHero?prevHero(alpha):false;
 const i=Math.max(0,ids.indexOf(raceId)),cw=img.naturalWidth/6,ch=img.naturalHeight/5;
 const H=(typeof scene!=='undefined'&&scene==='in')?112:104,W=H*.9;
 const moving=typeof hero!=='undefined'&&hero.moving&&!hero.blocked1389;
 const bob=moving?Math.abs(Math.sin((hero.phase||0)*6.283))*3:Math.sin(T*2)*.7;
 const lean=moving?Math.sin((hero.phase||0)*6.283)*.035:(hero.actionT>0?.06:0);
 const lunge=hero.actionT>0?Math.sin((1-hero.actionT/.45)*3.1416)*7*(hero.dir<0?-1:1):0;
 x.save();x.globalAlpha=1; /* v1446 fallback race body opaque too, never ghost */x.translate(hero.x+lunge,hero.y-bob);x.rotate(lean);x.scale(hero.dir<0?-1:1,1);
 x.imageSmoothingEnabled=true;x.imageSmoothingQuality=(window.__fpsNow1373||60)>=47?'high':'medium'; /* v1420 race resample tier, design unchanged */
 x.drawImage(img,(i%6)*cw,Math.floor(i/6)*ch,cw,ch,-W/2,-H,W,H);x.drawImage(img,(i%6)*cw,Math.floor(i/6)*ch,cw,ch,-W/2,-H,W,H); /* v1446 double-draw sheer cell to opaque */
 if(gunner){ /* rifle in hands, never shield/bow, balanced race body kept */
  x.fillStyle='#2b1c10';x.fillRect(2,-H*.52,42,6);x.fillStyle='#8a5a2a';x.fillRect(-8,-H*.5,16,8);
  x.fillStyle='#c9a86a';x.fillRect(38,-H*.53,7,3);}
 x.restore();window.__heroPainted1332=performance.now();return true;
};
})();

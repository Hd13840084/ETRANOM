import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/outside-errands-v899.js','utf8');
assert(html.includes('outside-errands-v899'));
assert(html.includes('<div id="fps" style="visibility:hidden"></div>'));
assert(html.includes('outside errands sanitized both restore paths'));
assert((html.match(/outsideErrands899:\{\}/g)||[]).length>=2,
  'default and fresh hero state');
let panel='',toastMsg='';
const track={style:{display:'none'},textContent:''};
const sandbox={console,OUT_W:20480,OUT_H:20000,scene:'outside',
 hero:{x:10240,y:10000,actionT:0},entranceAnim:false,
 S:{lv:2,xp:0,coins:100,outsideErrands899:{}},
 outsidePlots:[{district:3,plot:1,house_type:2}],
 DISTRICTS:Array.from({length:10},(_,i)=>['منطقه '+(i+1)]),
 IT:'<div>',closeBtn:'</div>',fa:n=>String(n),
 openPanel:h=>{panel=h},tehranDay:()=>12,myPlot:()=>null,
 dist:(x1,y1,x2,y2)=>Math.hypot(x1-x2,y1-y2),
 districtRect:d=>({x:((d-1)%5)*4096,y:Math.floor((d-1)/5)*10000,
   w:4096,h:10000}),
 plotPos:(d,p)=>{const r=sandbox.districtRect(d);
   return{x:r.x+320+((p-1)%10)*380,
     y:r.y+700+Math.floor((p-1)/10)*880}},
 drawEnvSpriteAt:()=>true,solidAt:()=>false,
 npcPanel:()=>{sandbox._prevNpc=(sandbox._prevNpc||0)+1},
 findNear:()=>sandbox._prevNear||null,
 interact:()=>{sandbox._prevInteract=(sandbox._prevInteract||0)+1},
 questTrack:()=>{track.style.display='none'},
 $:id=>id==='questTrack'?track:null,
 toast:m=>{toastMsg=m},hud:()=>{},save:()=>{},
 coinGot:n=>n,gainXp:n=>n};
sandbox.window=sandbox;
sandbox.__outsideCommons898={centre:d=>{
  const r=sandbox.districtRect(d);return{x:r.x+2030,y:r.y+4660}}};
vm.createContext(sandbox);vm.runInContext(js,sandbox);
const W=sandbox.__outsideErrands899;
assert.equal(W.districts,10);assert.equal(W.dailyErrands,10);
assert.equal(W.physicalPosts,10);assert.equal(W.extraButton,false);
assert.equal(W.newSql,false);assert.equal(W.turnInResidentOnly,true);
const detail=W.detail();
assert.equal(detail.length,30,'10 posts x3 separate entities');
assert.equal(W.detail(),detail,'static detail cached once for FPS');
assert(W.near(10240,10000,1500).length<detail.length,
  'spatial grid culls detail');
const c3=sandbox.__outsideCommons898.centre(3);
assert.equal(sandbox.solidAt(c3.x+105,c3.y-35),true,
  'errand post footprint solid');
assert.equal(sandbox.solidAt(c3.x+55,c3.y+35),false,
  'soft flower open');
assert.equal(sandbox.solidAt(c3.x,c3.y),false,'common centre open');
assert.equal(sandbox.solidAt(c3.x,c3.y-300),false,'lane open');
/* objective kinds rotate by Tehran day + district */
assert.equal(W.objective(3),0,'landmark objective');
assert.equal(W.objective(4),1,'common objective');
assert.equal(W.objective(5),2,'warden objective');
/* post wins over common board, npc and stood-at plot win over post */
sandbox.hero.x=c3.x+105;sandbox.hero.y=c3.y-35;
sandbox._prevNear={type:'outsideCommon898',district:3,x:c3.x,y:c3.y};
let near=sandbox.findNear();
assert.equal(near.type,'outsideErrandPost899');
assert(near.label.includes('تابلوی کار محله'));
sandbox._prevNear={type:'npc',x:c3.x,y:c3.y};
assert.equal(sandbox.findNear().type,'npc','npc wins');
sandbox._prevNear={type:'plot',x:c3.x+120,y:c3.y};
assert.equal(sandbox.findNear().type,'plot','stood-at plot wins');
sandbox._prevNear={type:'outsideCommon898',district:3,x:c3.x,y:c3.y};
/* accept at physical post, complete at landmark, turn in at resident */
sandbox.interact();
assert(panel.includes('تابلوی کار محله'),'post panel');
assert(panel.includes('قبول کار محله'),'accept row');
sandbox.acceptOutsideErrand899(3);
assert.equal(W.state(3),'active');
sandbox.acceptOutsideErrand899(3);
assert.equal(W.state(3),'active','no double accept');
sandbox._prevNear={type:'outsideLandmark897',district:3,x:0,y:0};
sandbox.hero.x=10240;sandbox.hero.y=10000;
sandbox.interact();
assert.equal(W.state(3),'ready','landmark visit completes');
sandbox.questTrack();
assert.equal(track.style.display,'block');
assert(track.textContent.includes('آماده تحویل'),'tracker ready');
const before=sandbox.S.coins;
sandbox.npcPanel({id:'outside-resident-district-3',district893:3,
  npc:'ساکن منطقه 3',desc:'سلام'});
assert(panel.includes('تحویل کار'),'resident turn-in row');
sandbox.turnOutsideErrand899(3);
assert.equal(W.state(3),'done');
assert(sandbox.S.coins>before,'honest reward paid once');
const paid=sandbox.S.coins;
sandbox.turnOutsideErrand899(3);
assert.equal(sandbox.S.coins,paid,'no double reward');
/* common objective completes at its own post */
const c4=sandbox.__outsideCommons898.centre(4);
sandbox.acceptOutsideErrand899(4);
sandbox.hero.x=c4.x+105;sandbox.hero.y=c4.y-35;
sandbox._prevNear={type:'outsideCommon898',district:4,x:c4.x,y:c4.y};
sandbox.interact();
assert.equal(W.state(4),'ready','common visit completes');
/* warden objective completes by talking to that district warden */
sandbox.acceptOutsideErrand899(5);
sandbox.npcPanel({id:'outside-warden-5'});
assert.equal(W.state(5),'ready','warden talk completes');
assert(sandbox._prevNpc>0,'warden panel preserved');
/* wrong district/kind never completes */
sandbox.acceptOutsideErrand899(6);
assert.equal(W.mark(6,(W.objective(6)+1)%3),false);
assert.equal(W.state(6),'active');
/* depth entities near hero only */
sandbox.hero.x=c3.x;sandbox.hero.y=c3.y;
const ents=sandbox.__depthExtra852();
assert(Array.isArray(ents)&&ents.length>0&&ents.length<30,
  'near-only depth entities');
console.log('outside-errands-v899 ok: 10 daily neighbourhood errands, physical posts, landmark/common/warden objectives, resident turn-in, depth/footprint, spatial grid FPS, no extra button/SQL');

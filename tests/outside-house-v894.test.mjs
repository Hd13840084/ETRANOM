import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/outside-house-v894.js','utf8');
const rich=fs.readFileSync('assets/outside-rich-v223.js','utf8');
const env=fs.readFileSync('assets/env-props-v235.js','utf8');
const districts=fs.readFileSync('assets/outside-districts-v892.js','utf8');
assert(html.includes('outside-house-v894'));
assert(html.includes('<div id="fps" style="visibility:hidden"></div>'));
assert(rich.includes('yard gate lantern pair'));
assert(rich.includes('gate lantern footprints'));
assert(env.includes('keys894'),'drawn key set cached for FPS');
assert(districts.includes('enterOwnHouse894()'));
assert(districts.includes('داخل خانه‌ات قابل راه رفتن است'));
let panel='',prevNear=0,prevInteract=0;
const sandbox={console,OUT_W:20480,OUT_H:20000,scene:'outside',
 hero:{x:320,y:742,actionT:0},curB:null,near:null,entranceAnim:null,
 moveTarget:null,T:0,heroAlpha:1,viewBox:null,compPos:null,
 S:{plot:{district:1,plot:1,type:3},houseBuild:null,
   ashHome:{lv:2,ember:40,used:3,capacity:20,
     storage:{skin:2,'named:غنیمت':1},trophies:{'غنیمت':1}}},
 DISTRICTS:Array.from({length:10},(_,i)=>['منطقه '+(i+1)]),
 HOUSE_TYPES:Array.from({length:20},(_,i)=>'خانه '+(i+1)),
 INDOOR:{},IT:'<div class="item">',closeBtn:'<button>بستن</button>',
 fa:n=>String(n),dist:(x1,y1,x2,y2)=>Math.hypot(x1-x2,y1-y2),
 districtRect:d=>({x:((d-1)%5)*4096,y:Math.floor((d-1)/5)*10000,w:4096,h:10000}),
 plotPos:(d,p)=>{const r=sandbox.districtRect(d);
   return{x:r.x+320+((p-1)%10)*380,y:r.y+700+Math.floor((p-1)/10)*880}},
 outLandmarkSpot669:d=>{const r=sandbox.districtRect(d);
   return[r.x+1500,r.y+1500]},
 myPlot:()=>sandbox.S.plot,houseLevel:t=>1+(t-1)*5,
 houseStageName253:s=>'مرحله '+s,
 houseMatsText253:(t,s)=>'مواد '+t+'-'+s,
 openPanel:h=>{panel=h},closePanel:()=>{},toast:m=>m,
 loadPlate:(img,src)=>({src,naturalWidth:1056,naturalHeight:1320}),
 plateReady:()=>true,Image:class{},
 label:()=>{},drawHero:()=>{},drawHeroRing:()=>{},drawCompanion:()=>{},
 drawEnvSpriteAt:()=>true,drawInteriorRoom603:()=>{},
 x:{save(){},restore(){},fillRect(){},beginPath(){},ellipse(){},
   fill(){},stroke(){},drawImage(){},set fillStyle(v){},
   set strokeStyle(v){},set lineWidth(v){},set shadowColor(v){},
   set shadowBlur(v){},set imageSmoothingEnabled(v){},
   set imageSmoothingQuality(v){}},
 findNear:()=>{prevNear++;return null},
 interact:()=>{prevInteract++},
 solidAt:()=>false,drawInterior:()=>{},drawMini:()=>{}};
sandbox.window=sandbox;vm.createContext(sandbox);
vm.runInContext(js,sandbox);
const H=sandbox.__outsideHouse894;
assert.equal(H.physicalInterior,true);
assert.equal(H.tierPlates,5);
assert.equal(H.landmarkDetail,20);
assert.equal(H.extraButton,false);
assert.equal(H.newSql,false);
assert.equal(H.layout(1).plate,'grain-farmhouse');
assert.equal(H.layout(6).plate,'root-hunters');
assert.equal(H.layout(11).plate,'inn');
assert.equal(H.layout(16).plate,'guild');
assert.equal(H.layout(20).plate,'temple');
/* furniture lower footprint solid, exit corridor + centre aisle open */
assert.equal(H.solid(704,1668),false,'exit corridor open');
assert.equal(H.solid(704,1320),false,'centre aisle open');
const L=H.layout(3);
assert.equal(H.solid(L.keeper[0],L.keeper[1]),false,'hearth open floor');
/* physical entry at the gold ring in front of the own house */
let near=sandbox.findNear();
assert.equal(near.type,'outsideHouse894');
assert(near.label.includes('ورود به خانه‌ات'));
sandbox.interact();
assert(sandbox.entranceAnim,'entrance animation started');
assert.equal(sandbox.entranceAnim.b.id,'outside-own-house');
assert.equal(sandbox.entranceAnim.b.returnScene,'outside');
assert.equal(sandbox.INDOOR['outside-own-house'].keeper.length,2);
/* inside: hearth / storage / exit interact points */
sandbox.scene='in';sandbox.curB=sandbox.entranceAnim.b;
sandbox.entranceAnim=null;
sandbox.hero.x=L.keeper[0];sandbox.hero.y=L.keeper[1]+72;
near=sandbox.findNear();
assert.equal(near.type,'outsideHearth894');
sandbox.interact();
assert(panel.includes('خانه 3 تو'));
assert(panel.includes('انبار روح'));
assert(panel.includes('تالار غنیمت'));
assert(panel.includes('showAshHome()'));
assert(panel.includes('مواد 4-5'),'next house five stage materials');
sandbox.hero.x=L.storage[0];sandbox.hero.y=L.storage[1];
near=sandbox.findNear();
assert.equal(near.type,'outsideStorage894');
sandbox.hero.x=704;sandbox.hero.y=1660;
near=sandbox.findNear();
assert.equal(near.type,'exit');
/* landmark / dock detail depth entities + footprint collision */
const detail=H.detail();
assert.equal(detail.length,20);
sandbox.scene='outside';sandbox.curB=null;
const p=detail[0];
assert.equal(sandbox.solidAt(p.x,p.y),true,'detail footprint solid');
assert.equal(sandbox.solidAt(p.x+200,p.y),false,'path around open');
const ents=sandbox.__depthExtra852();
assert(Array.isArray(ents));
console.log('outside-house-v894 ok: physical own-house interior tier plates, hearth/storage/exit, yard gate lanterns, dock/landmark detail depth/collision, FPS drawn-key cache, no extra button/SQL');

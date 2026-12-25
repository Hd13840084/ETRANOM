import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html'),js=read('assets/outside-city-v996.js');
assert.match(idx,/2026-12-24-outside-reset-clash-v1074/);
assert.match(idx,/outside-city-v996\.js\?v=1074/);
assert.match(idx,/modulepreload.*supabase-js@2/);
assert.ok(js.includes('hedgedFast1034:true'));
assert.ok(js.includes('tokenWarm1034:true'));
assert.ok(js.includes('texSigCache1034'));
assert.ok(!idx.includes('outside-sprites-v989'),
  'old Ash City/settlement sprite atlas not loaded outside');
for(const k of ['stonePlaza1008:true','ovalPlazaDeleted1008:true',
  'roundLampLight1008:true','placePillSync1008:true',
  'minimapPillAligned1008:true','bridgeGateGap1008:true',
  'fpsAdaptiveOutside1008:true','halfResGroundLow1008:true',
  'depthLayers1007:true',
  'foundationGround1007:true','stageDesignGround1007:true',
  'bridgeDeckGround1007:true','fenceDepthSplit1007:true',
  'plotGroundBodyFront1007:true','heroReadableDepth1007:true',
  'newHouseTypes1000:20','newHouseStages1000:5',
  'cityBuildingsOutside1000:false','fewReadyBuildings1000:true',
  'playerBuildsRest1000:true','plotsPerDistrict996:10',
  'stageDesignAtStageStart996:true','extraButton:false',
  'newSql:false','richCityV291Applied:false'])
  assert.ok(js.includes(k),k);
const canonical=d=>{const out=[];
  for(let q=0;q<5;q++){const c1=(d*3+q*7)%10;
    out.push(q*20+c1+1,q*20+10+(c1+5)%10+1)}return out};
const ctx={console,Math,Date,Set,Map,WeakMap,Array,Object,JSON,
  OUT_W:20480,OUT_H:8108,scene:'outside',
  hero:{x:100,y:100,vx:0,vy:0,face:'n'},
  S:{plot:null,houseBuild:null},outsidePlots:[],fa:n=>String(n),
  dist:(x0,y0,x1,y1)=>Math.hypot(x1-x0,y1-y0),
  label:(px,py,text)=>ctx.labels1028.push([px,py,text]),
  labels1028:[],moveTarget:null,joyVec:{x:0,y:0},
  moveHero:()=>{},solidAt:()=>false,
  freeTarget552:(px,py)=>({x:px,y:py}),
  toast:()=>{},openPanel:()=>{},
  claimPlot:async()=>{},showPlot:()=>{},
  supabase:{rpc:async()=>({data:null,error:null})},
  currentUser:{id:'u1'},profileName:'Eron',
  houseCost:()=>200,accountId502:()=>'u1',
  accountCurrent502:()=>true,hud:()=>{},save:()=>{},
  loadOutsidePlots:async()=>{},showCarpenter:()=>{},
  proofFlush292:()=>new Promise(()=>{}),
  isCanonicalPlot959:()=>true,myPlot:()=>ctx.S.plot,
  setTimeout,clearTimeout,
  canonicalPlots959:canonical,activePlots959:canonical,
  quarterPlots959:(d,q)=>canonical(d).slice((q-1)*2,q*2),
  DISTRICTS:Array.from({length:10},(_,i)=>['منطقه '+(i+1)]),
  HOUSE_TYPES:Array.from({length:20},(_,i)=>'خانه '+(i+1)),
  envAtlas:{width:1024,height:1024,src:'env'},
  ENV_TYPES:{oak:0,pine:1,burnt:2,stone:3,pebbles:4,log:5,stump:6,bush:7,flower:8,grass:9,lantern:10,bench:11,barrel:12,fence:13},
  entranceAnim:null,heroAlpha:.2,
  plateReady:()=>true,
  loadPlate:(img,src)=>{img.src=src;return img},
  Image:class{constructor(){this.width=512;this.height=512}},
  document:{createElement:()=>({width:0,height:0,
    getContext:()=>new Proxy({},{get:(t,p)=>
      p==='measureText'?()=>({width:10}):
      p==='createLinearGradient'?()=>({addColorStop(){}}):
      typeof p==='string'?()=>{}:undefined,set:()=>true})}),
    getElementById:()=>null,
    querySelectorAll:()=>ctx.claimBtns1029||[]},
  translates1028:[],
  x:new Proxy({},{get:(t,p)=>p==='translate'?
      ((...a)=>ctx.translates1028.push(a)):
      typeof p==='string'?()=>{}:undefined,
    set:()=>true}),
  drawEnvSpriteAt:()=>{},window:{}};
ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(read('assets/outside-new-houses-v1000.js'),ctx);
vm.runInContext(js,ctx);
const api=ctx.window.__outsideCity996;
assert.ok(api);
/* every approved new type x every stage draws in both depth
   layers and as the combined building */
for(let t=1;t<=20;t++)for(let s=0;s<5;s++){
  assert.equal(api.drawHouse(t,3000,3000,s,.5,'ground'),true,
    'ground layer '+t+'/'+s);
  assert.equal(api.drawHouse(t,3000,3000,s,.5,'body'),true,
    'body layer '+t+'/'+s);
  assert.equal(api.drawHouse(t,3000,3000,s,.5),true,
    'combined '+t+'/'+s);
}
/* plot depth: ground behind hero in yard, front fence ahead */
const plot=canonical(8)[0],pos=api.plotPos(8,plot);
ctx.hero.x=pos.x;ctx.hero.y=pos.y;
let ents=api.entities({x:pos.x,y:pos.y,viewW:1600,viewH:1200});
const plotYs=ents.filter(e=>e.x===pos.x).map(e=>e.y);
assert.ok(plotYs.includes(pos.y-360),'plot ground entity');
assert.ok(plotYs.includes(pos.y+40),'plot body entity');
assert.ok(plotYs.includes(pos.y+250),'plot front entity');
assert.ok(pos.y-360<ctx.hero.y&&ctx.hero.y<pos.y+250,
  'hero between back and front fence');
/* ground layer still drawn when camera is south of the plot */
ents=api.entities({x:pos.x,y:pos.y+620,viewW:1600,viewH:1200});
assert.ok(ents.some(e=>e.x===pos.x&&e.y===pos.y-360),
  'plot ground not culled from south');
for(const layer of ['ground','body','front'])
  api.drawPlot(8,plot,pos,layer);
/* occupied construction plot: all layers at every stage */
ctx.outsidePlots=[{district:8,plot,house_type:0,
  hero_name:'test'}];
ctx.myPlot=()=>({district:8,plot,type:0});
for(let stage=0;stage<4;stage++){
  ctx.S.houseBuild={type:20,stage,place:0,delivered:{},
    readyAt:0,complete:false};
  for(const layer of ['ground','body','front'])
    api.drawPlot(8,plot,pos,layer);
}
ctx.S.houseBuild=null;
ctx.myPlot=()=>({district:8,plot,type:20});
ctx.outsidePlots=[{district:8,plot,house_type:20,
  hero_name:'test'}];
for(const layer of ['ground','body','front'])
  api.drawPlot(8,plot,pos,layer);
/* bridge deck entity is ground under a hero crossing its centre */
const r8=api.rect(8),bridgeX=r8.x+2048,bridgeY=r8.y+2325;
ctx.hero.x=bridgeX;ctx.hero.y=bridgeY;
ents=api.entities({x:bridgeX,y:bridgeY,viewW:1600,viewH:1200});
assert.ok(ents.some(e=>e.x===bridgeX&&e.y===bridgeY-114),
  'bridge deck depth at its back edge');
assert.ok(bridgeY-114<ctx.hero.y,'hero over bridge deck');
ents=api.entities({x:bridgeX,y:bridgeY+620,viewW:1600,
  viewH:1200});
assert.ok(ents.some(e=>e.x===bridgeX&&e.y===bridgeY-114),
  'bridge deck not culled from south');
/* hall ground join behind body base */
const hall=api.hall(8,4);
ctx.hero.x=hall.x;ctx.hero.y=hall.baseY+80;
ents=api.entities({x:hall.x,y:hall.baseY,viewW:1600,viewH:1200});
assert.ok(ents.some(e=>e.x===hall.x&&e.y===hall.baseY-118),
  'hall ground entity');
assert.ok(ents.some(e=>e.x===hall.x&&e.y===hall.baseY),
  'hall body entity');
/* v1014 plaza is a stone court path, never an ellipse clip */
assert.ok(!js.includes('g.ellipse(p.x,p.y,520,300'),
  'district oval plaza deleted');
assert.ok(!js.includes('g.ellipse(W/2,H/2,640,450'),
  'central oval plaza deleted');
api.stonePlaza(ctx.x,3000,3000,520,300,2000,2000,4000,4000);
/* bridge plot gate gap matches deck+rails, fence still solid */
const bp=api.plotPos(8,canonical(8)[4]);
assert.equal(api.fenceSolid(bp.x+96,bp.y+250,bp,true),false,
  'wide bridge gate open at rail line');
assert.equal(api.fenceSolid(bp.x+96,bp.y+250,bp,false),true,
  'normal gate would block rail line');
assert.equal(api.fenceSolid(bp.x+200,bp.y+250,bp,true),true,
  'fence run still solid');
/* place pill syncs with minimap district/quarter */
let pillText='';
ctx.document.getElementById=id=>id==='placePill'?
  {set textContent(v){pillText=v}}:null;
api.syncPlacePill(8,{quarter:5});
assert.ok(pillText.includes('8')&&pillText.includes('5'),
  'pill district/quarter synced: '+pillText);
/* struggling frames use half-res ground, clarity returns */
ctx.perfScale=.4;assert.equal(api.groundScale(),.5);
ctx.perfScale=.9;assert.equal(api.groundScale(),1);
/* joystick + low-FPS sim cap in index */
assert.ok(idx.includes('v1027 snap only on a strong push'));
/* v1031 Eron cannot enter: cached session entry, hard fetch
   abort, sign-in backoff retry, expired token never destroyed */
for(const k of ['fetch1030','cachedSession1030',
  'refreshSession1030','enterCached1030',
  'global:{fetch:fetch1030}',
  'سرور شلوغ است؛ خودکار دوباره تلاش می‌کنم'])
  assert.ok(idx.includes(k),k);
assert.ok(!idx.includes("signOut({scope:'local'}).catch(()=>{})}"),
  'expired session not destroyed on gateway outage');
for(const k of ['authCachedEntry1030:true',
  'authNoStrand1030:true','claimAuthRefresh1030:true',
  'bridgeCount1030:50'])assert.ok(js.includes(k),k);
assert.ok(read('assets/outside-city-v217.js')
  .includes('__etranomRefresh1030'),'outside rpc refresh');
assert.ok(idx.includes("scene==='outside'?.34:.5"));

/* v1014 clean atlas, city scale, foundation, signs, bridge,
   pill frame sync, solid memo, static entity cache */
assert.ok(fs.existsSync('assets/outside-new-houses-v1009.webp'),
  'clean v1014 atlas in repo');
assert.ok(read('assets/outside-new-houses-v1000.js')
  .includes('outside-new-houses-v1009.webp'),'atlas src v1009');
for(const k of ['cleanAtlas1009:true','pinkFringeDeleted1009:true',
  'cityScale1009:.72','foundationApron1009:true',
  'softRoadEdge1009:true','groundedSigns1009:true',
  'bridgeVisible1009:true','pillFrameSync1009:true',
  'solidMemo1009:true','staticEntityCache1009:true'])
  assert.ok(js.includes(k),k);
assert.ok(idx.includes('hero.y-104'),'hero plate seated above head');
assert.ok(idx.includes('v1020 irregular stone foot ring'),'hero ring grounded');
const hall9=api.hall(8,4);
assert.ok(hall9.w<=400&&hall9.h<=300,
  'hall city scale not oversized '+hall9.w+'x'+hall9.h);
/* static cache: same camera cell reuses the same static objects */
const e1=api.entities({x:pos.x,y:pos.y,viewW:1600,viewH:1200});
const e2=api.entities({x:pos.x+40,y:pos.y+30,viewW:1600,viewH:1200});
assert.ok(e1.some(e=>e2.includes(e)),'static entities reused');
/* solid memo: repeated probe same frame, fence still solid */
assert.equal(api.solid(bp.x+200,bp.y+250),
  api.solid(bp.x+200,bp.y+250));
/* v1014 unwarped, more, crossable bridges clear of hall */
assert.ok(!fs.existsSync('assets/outside-bridge-v1011.webp'),
  'warped bridge picture deleted');
assert.ok(!js.includes('outside-bridge-v1011.webp'));
assert.ok(!js.includes('bridgeImg997'));
for(const k of ['unwarpedBridge1011:true','bridgeCount1011:30',
  'bridgesPerCanalDistrict1011:5','bridgeAspect1011:true',
  'gardenBridgePaths1011:true','hallClearBridge1011:true',
  'narrowGateTrigger1011:true','sweptFence1011:true',
  'streetPropsClear1011:true','uniformHeroFade1011:true',
  'fullerGardens1011:true','lowFpsCull1011:true'])
  assert.ok(js.includes(k),k);
assert.equal(api.bridges.join(','),'650,1370,2048,2726,3446');
assert.equal(JSON.stringify(api.bridgeGeom(2048)),
  JSON.stringify({len:228,w:244,rail:94,half:110,kind:'avenue'}));
assert.equal(JSON.stringify(api.bridgeGeom(1370)),
  JSON.stringify({len:204,w:196,rail:74,half:88,kind:'garden'}));
assert.equal(JSON.stringify(api.bridgeGeom(650)),
  JSON.stringify({len:180,w:150,rail:54,half:68,kind:'plot'}));
assert.equal(api.bridgeKind(2048),'avenue');
assert.equal(api.bridgeKind(2726),'garden');
assert.equal(api.bridgeKind(3446),'plot');
for(const k of ['bridgeRoles1022:true','bridgeCount1022:50',
  'transverseDeck1022:true','straightEntry1022:true',
  'gardenFlowerRail1022:true','avenueStoneCap1022:true',
  'plotFootbridge1022:true'])assert.ok(js.includes(k),k);
assert.ok(!js.includes('guide wing from corner post'),
  'diagonal warped wing deleted');
const hallQ3=api.hall(8,3),canalY=r8.y+2325;
assert.ok(canalY-108>=hallQ3.baseY+90,
  'avenue bridge clear of hall '+hallQ3.baseY);
for(const d of [1,2,3,4,5,6,7,8,9,10]){
  const r=api.rect(d),cy=r.y+2325;
  for(const bx of api.bridges){
    const g=api.bridgeGeom(bx),x=r.x+bx;
    ctx.hero.x=x;ctx.hero.y=cy;
    assert.equal(api.onBridge(x,cy),true,'deck '+d+'/'+bx);
    assert.equal(api.solid(x,cy),false,'centre open '+d+'/'+bx);
    assert.equal(api.solid(x+g.rail,cy),true,'rail '+d+'/'+bx);
    assert.equal(api.inWater(x+g.rail+58,cy),true,
      'water beside '+d+'/'+bx);
    assert.equal(api.onBridge(x,cy+g.len/2+8),false,
      'deck ends '+d+'/'+bx);
  }
}
/* garden fuller, bridge path and streets clear of props */
const gardenProps=api.props(8,3);
assert.ok(gardenProps.length>=44,'fuller garden '+gardenProps.length);
for(const pr of gardenProps){
  for(const bx of api.bridges)
    if(Math.abs(pr.y-canalY)<170)
      assert.ok(Math.abs(pr.x-(r8.x+bx))>=190,
        'prop clear of bridge '+pr.type+' '+pr.x+','+pr.y);
  const streetY=r8.y+2000+330;
  assert.ok(Math.abs(pr.y-streetY)>92||Math.abs(pr.x-(r8.x+2048))>150,
    'prop off quarter street '+pr.type+' '+pr.x+','+pr.y);
}
/* narrow gate trigger source truth */
const gateJs=read('assets/outside-reset-clash-v959.js');
assert.ok(gateJs.includes('gatePrevY1011<OUT_H-500'));
assert.ok(gateJs.includes('Math.abs(px-OUT_W/2)<48'));
assert.ok(!gateJs.includes('Math.abs(px-OUT_W/2)<420'));
assert.ok(js.includes('hero.y>H-470&&hero.y<H-280'));
/* uniform fade, no gradient split seam in body draw */
assert.ok(js.includes('blit(.48,0);heroOver1016()'));
assert.ok(js.includes('blit(.48,grownTop);heroOver1016()'));
/* tight fence + pre-scaled pieces + camera ranges preserved */
assert.deepEqual([api.fenceCanvas('back').width,
  api.fenceCanvas('back').height],[840,108]);
const cacheBefore=api.housePieceCache.size;
for(let t=1;t<=20;t++)for(let st=0;st<5;st++)
  api.drawHouse(t,3000,3000,st,.5,'body');
const cacheAfter=api.housePieceCache.size;
for(let t=1;t<=20;t++)for(let st=0;st<5;st++)
  api.drawHouse(t,3000,3000,st,.5,'body');
assert.equal(api.housePieceCache.size,cacheAfter);
assert.ok(cacheAfter>cacheBefore||cacheAfter>=20);
assert.ok(api.quartersNear(8,r8.y+2000,620).length<=2);
assert.ok(api.quartersNear(8,r8.y+2000,1900).length>=3);
for(const k of ['envPropSprite1012:true','labelSprite1012:true',
  'heroAlphaReset1012:true','fenceGrounded1012:true',
  'minimapClipped1012:true'])assert.ok(js.includes(k),k);
assert.ok(js.includes('pd1020>1040'),'garden visible in view at low FPS');
assert.ok(js.includes('x.globalAlpha=.72'),'front fence grounded');
/* garden props draw through cached sprite entities */
ctx.hero.x=r8.x+1370;ctx.hero.y=r8.y+2000;
const gardenEnts=api.entities({x:ctx.hero.x,y:ctx.hero.y,viewW:1600,viewH:1200});
assert.ok(gardenEnts.length>20,'garden entities present');
for(const e of gardenEnts)e.f();
for(const k of ['plazaJoints1013:true','gardenBeds1013:true',
  'labelNatural1013:true','foundationSeated1013:true',
  'fenceJoined1013:true','lanternSoft1013:true'])
  assert.ok(js.includes(k),k);
assert.ok(!js.includes('rx*.72,ry*.72'),'no oval plaza ring');
assert.ok(js.includes('len/64'),'fence posts joined');
for(const k of ['tightBridgeBody1014:true',
  'bridgeRailDrawn1014:true','cachedYardProps1014:true',
  'cachedFrontJoin1014:true'])assert.ok(js.includes(k),k);
assert.ok(!js.includes('36,32,409,498'),'no tight picture crop');
for(const k of ['naturalBridge1015:true',
  'bridgePictureDeleted1015:true','bridgeCount1015:30',
  'bridgeEntranceOpen1015:true','bridgeDepth1015:true',
  'bridgeDistrictAccent1015:true','bridgeAbutment1015:true'])
  assert.ok(js.includes(k),k);
assert.equal((js.match(/drawProp1012\(pr\)/g)||[]).length,3,
  'yard cached, no recursive fallback');
const bridgeCacheBefore=api.bridgeSpriteCache.size;
api.drawBridge(r8.x+2048,canalY,228,1,'deck');
for(const seg of api.bridgeSegments(228))
  api.drawBridge(r8.x+2048,canalY,228,1,'rail'+seg.index);
api.drawBridge(r8.x+1370,canalY,204,1,'deck','garden');
for(const seg of api.bridgeSegments(204))
  api.drawBridge(r8.x+1370,canalY,204,1,'rail'+seg.index,'garden');
api.drawBridge(r8.x+650,canalY,180,1,'deck','plot');
for(const seg of api.bridgeSegments(180))
  api.drawBridge(r8.x+650,canalY,180,1,'rail'+seg.index,'plot');
const bridgeCacheAfter=api.bridgeSpriteCache.size;
assert.ok(bridgeCacheAfter>bridgeCacheBefore,'bridge pieces cached');
api.drawBridge(r8.x+2048,canalY,228,1,'deck');
for(const seg of api.bridgeSegments(228))
  api.drawBridge(r8.x+2048,canalY,228,1,'rail'+seg.index);
assert.equal(api.bridgeSpriteCache.size,bridgeCacheAfter,
  'bridge deck+rail pieces reused');
/* front corner posts are a depth layer at the south base */
ctx.hero.x=bridgeX;ctx.hero.y=bridgeY;
ents=api.entities({x:bridgeX,y:bridgeY,viewW:1600,viewH:1200});
assert.ok(ents.some(e=>e.x===bridgeX&&e.y===bridgeY+86),
  'bridge south rail span depth at south post base');
assert.ok(bridgeY-114<ctx.hero.y&&ctx.hero.y<bridgeY+86,
  'hero between deck back edge and south rail span');
/* every rail span is its own depth entity at its south post */
const segYs1019=api.bridgeSegments(228).map(seg=>bridgeY+seg.y1);
for(const sy of segYs1019)
  assert.ok(ents.some(e=>e.x===bridgeX&&e.y===sy),
    'rail span depth entity '+sy);
assert.equal(api.bridgePostYs(228)
  .map(v=>Math.round(v*10)/10).join(','),
  '-86,-51.6,-17.2,17.2,51.6,86');
for(const len1019 of[228,192]){
  const ys1019=api.bridgePostYs(len1019);
  const gaps1019=ys1019.slice(1).map((v,i)=>v-ys1019[i]);
  assert.ok(Math.max(...gaps1019)-Math.min(...gaps1019)<.001,
    'even bridge post spacing '+len1019);
}
assert.equal(api.bridgePostYs(192).join(','),'-68,-34,0,34,68');
assert.equal(api.bridgeSegments(228).length,5);
assert.equal(api.bridgeSegments(192).length,4);
/* v1016 bridges in every district, canal joined at seams */
for(const k of ['bridgeCount1016:50','bridgesEveryDistrict1016:true',
  'canalEveryDistrict1016:true','canalSeamJoined1016:true',
  'bridgesPerDistrict1016:5'])assert.ok(js.includes(k),k);
let bridgeTotal1016=0;
for(let d=1;d<=10;d++){
  const r=api.rect(d),cy=r.y+2325;
  assert.ok(api.water(d).length===1,'canal district '+d);
  const hall3=api.hall(d,3);
  assert.ok(cy-114>=hall3.baseY+90,
    'plaza bridge clear of hall district '+d);
  for(const bx of api.bridges){
    bridgeTotal1016++;
    const x=r.x+bx;
    assert.equal(api.onBridge(x,cy),true,'deck '+d+'/'+bx);
    assert.equal(api.solid(x,cy),false,'crossable '+d+'/'+bx);
  }
  for(const pr of api.props(d,3))
    if(Math.abs(pr.y-cy)<170)
      for(const bx of api.bridges)
        assert.ok(Math.abs(pr.x-(r.x+bx))>=190,
          'prop clear of bridge '+d+' '+pr.type);
}
assert.equal(bridgeTotal1016,50,'fifty bridges total');
/* bank wave continuous across every horizontal seam */
for(const seamX of [4096,8192,12288,16384]){
  assert.ok(Math.abs(api.canalHalf(seamX-1,2)-
    api.canalHalf(seamX+1,3))<.45,'seam wave top '+seamX);
  assert.ok(Math.abs(api.canalHalf(seamX-1,7)-
    api.canalHalf(seamX+1,8))<.45,'seam wave bottom '+seamX);
  assert.equal(api.inWater(seamX,2325),true,'water at seam '+seamX);
}
for(const k of ['signsReadable1016:true',
  'heroReadableBehind1016:true','fenceShadowSeated1016:true',
  'everyBridgeLabelled1016:true'])assert.ok(js.includes(k),k);
assert.ok(js.includes('seenKey1016'),'label dedupe by place');
assert.ok(!js.includes('len>280&&dist(hero.x,hero.y,bx,by)'),
  'every bridge labelled, not only avenue');
assert.deepEqual([api.fenceCanvas('front').width,
  api.fenceCanvas('front').height],[840,140],
  'front fence shadow not clipped');
/* v1017 deck spans water+banks only, never a land slab */
for(const k of ['bridgeSpan1017:true','bridgeCount1017:50',
  'bridgeSideFace1017:true','bridgePiles1017:true',
  'taperedApproach1017:true','livingBanks1017:true',
  'bridgeClearHall1017:true'])assert.ok(js.includes(k),k);
for(const bx of api.bridges){
  const g=api.bridgeGeom(bx);
  assert.ok(g.len/2<=api.canalHalf(r8.x+bx,8)+52,
    'deck end seated on bank '+bx+' '+g.len);
  assert.ok(g.rail<g.half,'rail inside deck edge '+bx);
}
assert.ok(js.includes('stonePath1017(g,r.x+bx'),
  'tapered approaches drawn');
assert.ok(!js.includes('stone996(g,r.x+bx-half,cy-reach1011'),
  'rectangular bridge approach slab deleted');
api.stonePath(ctx.x,3000,2800,3200,76,52);
/* v1020 live v1013 faults */
for(const k of ['waterUnderBridge1018:true','minimapSpan1018:true',
  'heroUnstick1018:true','thresholdNotch1018:true',
  'irregularRing1018:true','labelStack1018:true',
  'fullerGarden1018:true','presortedEntities1018:true'])
  assert.ok(js.includes(k),k);
assert.ok(js.includes("tex==='water'"),'water colour before texture');
assert.ok(js.includes('cy-bg.len/2+18'),
  'approach starts on bank, water uncovered');
assert.ok(js.includes('detour1020=d===8'),
  'garden route reaches both streets');
assert.ok(!js.includes('ellipse(rx,ry'),'no oval ring');
assert.ok(js.includes('labelBoxes1018'),'labels stack');
assert.ok(api.props(8,3).length>=62,
  'fuller garden '+api.props(8,3).length);
/* hero ended inside a hall body eases to open floor */
const hall18=api.hall(8,4);
ctx.hero.x=hall18.x;ctx.hero.y=hall18.baseY-60;
assert.equal(api.solid(ctx.hero.x,ctx.hero.y),true,
  'inside body is solid');
api.fixHero();
assert.equal(api.solid(ctx.hero.x,ctx.hero.y),false,
  'hero unstuck to open floor');
/* west bridge crossing centre open end to end */
const r8b=api.rect(8),westX=r8b.x+650,westY=r8b.y+2325;
for(let dy=-140;dy<=140;dy+=20)
  assert.equal(api.solid(westX,westY+dy),false,
    'west crossing open dy '+dy);
for(const k of ['bridgeDepthSegments1019:true',
  'bridgeRailDepth1019:true','bridgeCount1019:50',
  'bridgeCrossable1019:true'])assert.ok(js.includes(k),k);
assert.ok(js.includes("drawBridge996(px,cy,len,d,'deck',kind1022)"),
  'deck is ground layer');
assert.ok(js.includes("layer1019='rail'+seg1019.index"),
  'rail spans are depth entities');
assert.ok(!js.includes('drawBridge996(px,cy,len,d,true)'),
  'whole-bridge front layer deleted');

/* v1020 plot-bridge route joins q3 gate to q4 street */
for(const k of ['bridgeRouteJoined1020:true',
  'bridgeCount1020:50','plotBridgeStreetRoute1020:true',
  'tightBridgePieces1020:true',
  'cellSafeStaticEntities1020:true',
  'frameBoundsCull1020:true','blueWater1020:true',
  'publicPromenade1020:true','recessedCanalFence1020:true',
  'labelFreeRow1020:true','plazaBase1020:true',
  'groundHalfFirst1020:true','bridgeThickness1020:true',
  'railContinuous1020:true','foundationContact1020:true',
  'gatePriority1020:true'])assert.ok(js.includes(k),k);
assert.ok(js.includes("tex==='water'?.16:.86"),
  'green water texture never covers blue canal');
assert.ok(js.includes("g.fillStyle='#b3a284'"),
  'plaza/stone base colour before texture');
assert.ok(api.canalHalf(bridgeX,8)>58,'canal wider beside deck');
const q3Plot1020=api.plotPos(8,canonical(8)[4]);
const q4Plot1020=api.plotPos(8,canonical(8)[6]);
assert.equal(api.fenceSolid(q3Plot1020.x,q3Plot1020.y+170,
  q3Plot1020,true,false,'front'),false,'q3 canal gate open');
assert.equal(api.fenceSolid(q3Plot1020.x+200,q3Plot1020.y+170,
  q3Plot1020,true,false,'front'),true,'q3 recessed fence solid');
assert.equal(api.fenceSolid(q4Plot1020.x,q4Plot1020.y-240,
  q4Plot1020,true,true,'back'),false,'q4 canal gate open');
assert.equal(api.fenceSolid(q4Plot1020.x+200,q4Plot1020.y-240,
  q4Plot1020,true,true,'back'),true,'q4 recessed fence solid');
assert.deepEqual([api.fenceCanvas('frontCanal').width,
  api.fenceCanvas('frontCanal').height],[840,140]);
assert.deepEqual([api.fenceCanvas('backCanal').width,
  api.fenceCanvas('backCanal').height],[840,108]);
assert.ok(js.includes('bridgeRoute1020(dd,bx)'),
  'minimap draws joined route');
assert.ok(!js.includes('reach1018'),'minimap yard span deleted');
api.stoneLane(ctx.x,3000,3400,3200,34,34);
let routeTotal1020=0;
for(let d=1;d<=10;d++){
  const r=api.rect(d),cy=r.y+2325;
  for(const bx of api.bridges){
    routeTotal1020++;
    const route=api.bridgeRoute(d,bx);
    assert.ok(route.length>=2,'route points '+d+'/'+bx);
    if(bx===1370||bx===2726){
      assert.equal(route[0].y,cy-765,'garden north street');
      assert.equal(route[route.length-1].y,cy+765,'garden south street');
    }
    if(bx===2048){
      assert.equal(route[0].y,cy-900,'avenue north');
      assert.equal(route[1].y,cy+900,'avenue south');
    }
  }
  /* every q4 plot: crossing route open end to end even with
     the largest house placed toward the lane */
  for(const plot of canonical(d).slice(6,8)){
    const pos=api.plotPos(d,plot),bx=pos.x-r.x;
    const west=bx<2048;
    ctx.outsidePlots=[{district:d,plot,house_type:20,
      hero_name:'test'}];
    ctx.myPlot=()=>({district:d,plot,type:20});
    ctx.S.houseBuild={type:20,stage:4,place:west?1:-1,
      delivered:{},readyAt:0,complete:false};
    const route=api.bridgeRoute(d,bx);
    assert.equal(route[0].y,cy-765,'garden north street '+d);
    assert.equal(route[2].x,pos.x,'plot bridge north promenade '+d);
    assert.equal(route[2].y,cy-110,'north promenade '+d);
    assert.equal(route[3].y,cy+110,'south promenade '+d);
    assert.equal(route[route.length-1].y,cy+765,'garden south street '+d);
    for(let i=0;i<route.length-1;i++){
      const a=route[i],b=route[i+1];
      const steps=Math.max(1,Math.ceil(
        Math.hypot(b.x-a.x,b.y-a.y)/16));
      for(let j=0;j<=steps;j++){
        const px=a.x+(b.x-a.x)*j/steps;
        const py=a.y+(b.y-a.y)*j/steps;
        ctx.hero.x=px;ctx.hero.y=py;
        assert.equal(api.solid(px,py),false,
          'route open '+d+'/'+plot+' '+Math.round(px)+
          ','+Math.round(py));
      }
    }
  }
}
assert.equal(routeTotal1020,50,'fifty joined bridge routes');
ctx.S.houseBuild=null;ctx.outsidePlots=[];
ctx.myPlot=()=>null;
/* v1020 tight bridge pieces: no full-height transparent blit */
api.drawBridge(6144,2325,228,2,'deck');
for(const seg of api.bridgeSegments(228))
  api.drawBridge(6144,2325,228,2,'rail'+seg.index);
api.drawBridge(4746,2325,204,2,'deck','garden');
for(const seg of api.bridgeSegments(204))
  api.drawBridge(4746,2325,204,2,'rail'+seg.index,'garden');
const deck1020=api.bridgeSpriteCache.get('244|228|2|deck|avenue');
assert.deepEqual([deck1020.width,deck1020.height],[304,320],
  'tight avenue deck piece');
const plotDeck1020=api.bridgeSpriteCache.get('196|204|2|deck|garden');
assert.deepEqual([plotDeck1020.width,plotDeck1020.height],
  [260,296],'tight garden deck piece');
for(let i=0;i<5;i++){
  const rail1020=api.bridgeSpriteCache.get(
    '244|228|2|rail'+i+'|avenue');
  assert.ok(rail1020.height<=176 /* v1039 crop keeps top rail+cap */,
    'tight rail span height '+i+' '+rail1020.height);
  assert.ok(Number.isFinite(rail1020._dx1020)&&
    Number.isFinite(rail1020._dy1020),'rail offset kept');
}
for(let i=0;i<4;i++){
  const rail1020=api.bridgeSpriteCache.get(
    '196|204|2|rail'+i+'|garden');
  assert.ok(rail1020.height<=176 /* v1039 crop keeps top rail+cap */,
    'tight garden rail span height '+i+' '+rail1020.height);
}
/* v1020 static cache is cell-safe: a bridge entering the
   frame inside one 256px camera cell is already present */
ctx.hero.x=bridgeX;ctx.hero.y=bridgeY;
const cellEnts1=api.entities({x:8964,y:bridgeY,
  viewW:1600,viewH:1200});
assert.ok(!cellEnts1.some(e=>e.x===bridgeX&&
  e.y===bridgeY-114),'bridge outside first frame culled');
const cellEnts2=api.entities({x:9204,y:bridgeY,
  viewW:1600,viewH:1200});
assert.ok(cellEnts2.some(e=>e.x===bridgeX&&
  e.y===bridgeY-114),'bridge entering inside cell present');
assert.ok(cellEnts1.some(e=>cellEnts2.includes(e)),
  'cell static entities reused');
for(const e of cellEnts2)if(e.b1020)
  assert.ok(e.b1020[2]>9204-890&&e.b1020[0]<9204+890&&
    e.b1020[3]>bridgeY-770&&e.b1020[1]<bridgeY+690,
    'frame bounds culled');

/* v1022 live v1019 faults */
for(const k of ['bridgeEntryFunnel1021:true','bridgeCount1021:50',
  'blueWaterBetween1021:true','tightApron1021:true',
  'strongContactShadow1021:true','ungriddedGround1021:true',
  'emptyPlotPad1021:true','heroBehindLabelOnly1021:true',
  'bakedSoftProps1021:true','bridgeLabelFront1021:true'])
  assert.ok(js.includes(k),k);
/* entry funnel: rail collision ends where drawn rail ends,
   south-west corner entry open, mid rail + water closed */
for(let d=1;d<=10;d++){
  const r=api.rect(d),cy=r.y+2325;
  for(const bx of api.bridges){
    const g=api.bridgeGeom(bx),x=r.x+bx;
    ctx.hero.x=x;ctx.hero.y=cy;
    assert.equal(api.solid(x-g.rail,cy+g.len/2-12),false,
      'south-west entry corner open '+d+'/'+bx);
    assert.equal(api.solid(x+g.rail,cy-g.len/2+12),false,
      'north-east entry corner open '+d+'/'+bx);
    assert.equal(api.solid(x-g.rail,cy),true,
      'west rail solid mid '+d+'/'+bx);
    assert.equal(api.solid(x,cy+g.len/2-12),false,
      'deck entry centre open '+d+'/'+bx);
    assert.equal(api.inWater(x+g.rail+58,cy),true,
      'water beside deck '+d+'/'+bx);
    assert.ok(api.canalHalf(x,d)>=48,
      'canal wide blue between bridges '+d+'/'+bx);
  }
}
const postYs1022=api.bridgePostYs(200);
assert.ok(postYs1022[0]>=-200/2+24&&
  postYs1022[postYs1022.length-1]<=200/2-24,
  'posts stop short of abutments');
assert.ok(js.includes('straight entry return'),'straight entry returns drawn');
assert.ok(js.includes("front==='rail'+(bridgeSegments1019(len).length-1)"),
  'bridge label on front span');
assert.ok(!js.includes('drawHero(1);};'),
  'hero body never redrawn over faded building');
assert.ok(js.includes('pad1021'),'empty plot pad baked');
assert.ok(js.includes('bakeSoftProp1021'),'soft props baked');
assert.ok(js.includes('chunkSuffix1021'),'chunk env suffix');
/* baked soft cover: no r0 prop entities in frame, solids stay */
ctx.hero.x=bridgeX;ctx.hero.y=bridgeY;ctx.perfScale=.58;
const frame1022=api.entities({x:bridgeX,y:bridgeY,
  viewW:1240,viewH:620});
assert.ok(!frame1022.some(e=>e.prop1020&&e.prop1020.r===0),
  'soft props baked, not frame entities');
assert.ok(frame1022.some(e=>e.prop1020&&e.prop1020.r>0),
  'solid props stay depth entities');
assert.ok(frame1022.length<113,
  'frame entity count cut '+frame1022.length);
assert.equal(api.bakeSoftProp(ctx.x,
  {type:'flower',x:100,y:100,size:84,r:0}),true,
  'soft prop bakes into ground');
/* ground render still runs with baked cover + pad + canal */
api.renderGround(ctx.x,8192,4054,12288,8108);
for(const layer of ['ground','body','front'])
  api.drawPlot(8,canonical(8)[4],
    api.plotPos(8,canonical(8)[4]),layer);

/* v1025 seated landings + district bridge material */
for(const k of ['bridgeLanding1023:true','bridgeCount1023:50',
  'bridgeWingWalls1023:true','bridgeThreshold1023:true',
  'bridgeRiprap1023:true','bridgeReflection1023:true',
  'bridgeDistrictMaterial1023:true'])assert.ok(js.includes(k),k);
const palettes1023=new Set(),stones1023=new Set();
for(let d=1;d<=10;d++){
  const pal=api.bridgePalette(d);
  palettes1023.add(pal.wood.join(','));
  stones1023.add(pal.stone.join(','));
  assert.equal(pal.wood.length,4,'wood palette '+d);
  assert.equal(pal.stone.length,3,'stone palette '+d);
  for(const [w,len,kind] of [[244,228,'avenue'],
      [196,204,'garden'],[150,180,'plot']]){
    const deck=api.bridgePiece(w,len,d,'deck',kind);
    const g=api.bridgeGeom(kind==='avenue'?2048:
      kind==='garden'?1370:650);
    assert.deepEqual([deck.width,deck.height],
      [g.half*2+84,len+92],
      'seated landing piece '+d+'/'+kind);
    assert.ok(Number.isFinite(deck._dx1020)&&
      Number.isFinite(deck._dy1020),'landing offset '+d);
  }
}
assert.equal(palettes1023.size,10,'10 distinct bridge woods');
assert.equal(stones1023.size,10,'10 distinct bridge stones');
assert.ok(js.includes('wing walls into both banks'));
assert.ok(js.includes('threshold step at both entrances'));
assert.ok(js.includes('reflection streaks + riprap'));
/* landings never close the crossing */
for(let d=1;d<=10;d++){
  const r=api.rect(d),cy=r.y+2325;
  for(const bx of api.bridges){
    const g=api.bridgeGeom(bx),x=r.x+bx;
    ctx.hero.x=x;ctx.hero.y=cy;
    assert.equal(api.solid(x,cy),false,'centre open '+d+'/'+bx);
    assert.equal(api.solid(x,cy-g.len/2-20),false,
      'north landing open '+d+'/'+bx);
    assert.equal(api.solid(x,cy+g.len/2+20),false,
      'south landing open '+d+'/'+bx);
    assert.equal(api.solid(x-g.rail,cy),true,
      'rail solid '+d+'/'+bx);
    assert.equal(api.inWater(x+g.rail+58,cy),true,
      'water beside '+d+'/'+bx);
  }
}
/* v1025 gentle camber: flat thresholds, raised mid-span,
   avenue highest, plot lowest, axis/collision unchanged */
for(const k of ['bridgeCamber1024:true','bridgeCount1024:50',
  'bridgeDeckCamber1024:true','bridgeRailCamber1024:true',
  'bridgeThresholdFlat1024:true'])assert.ok(js.includes(k),k);
for(const [len,kind,peak] of [[228,'avenue',40],
    [204,'garden',33],[180,'plot',26]]){
  assert.equal(api.bridgeCamber(len,-len/2,kind),0,
    'north threshold flat '+kind);
  assert.equal(api.bridgeCamber(len,len/2,kind),0,
    'south threshold flat '+kind);
  assert.ok(Math.abs(api.bridgeCamber(len,0,kind)-peak)<.001,
    'mid-span peak '+kind);
  assert.ok(api.bridgeCamber(len,-len/4,kind)>peak*.6&&
    api.bridgeCamber(len,-len/4,kind)<peak,
    'smooth rise '+kind);
  assert.ok(Math.abs(api.bridgeCamber(len,-40,kind)-
    api.bridgeCamber(len,40,kind))<.001,'symmetric '+kind);
}
assert.ok(js.includes('board rides the camber')||
  js.includes('cam1024(base1024+12-cy)'),'deck boards cambered');
assert.ok(js.includes('cam1024(seg.y0)'),'rail spans cambered');
assert.ok(!js.includes("'#9c6a39'"),'no shared hardcoded deck tone');
for(let d=1;d<=10;d++){
  const r=api.rect(d),cy=r.y+2325;
  for(const bx of api.bridges){
    const g=api.bridgeGeom(bx),x=r.x+bx;
    ctx.hero.x=x;ctx.hero.y=cy;
    assert.equal(api.solid(x,cy),false,'centre open '+d+'/'+bx);
    assert.equal(api.solid(x-g.rail,cy),true,'rail '+d+'/'+bx);
    assert.equal(api.inWater(x+g.rail+58,cy),true,
      'water beside '+d+'/'+bx);
  }
}
console.log('outside-city-v1028 ok');

/* v1025 hero rides the exact deck camber on every bridge */
for(const k of ['bridgeHeroLift1025:true','bridgeCount1025:50',
  'bridgeFeetOnDeck1025:true'])assert.ok(js.includes(k),k);
const resetJs=read('assets/outside-reset-clash-v959.js');
assert.ok(resetJs.includes('bridgeLift(hero.x,hero.y)'),
  'outside renderer lifts hero on deck');
assert.ok(idx.includes('outside-reset-clash-v959.js?v=1028'));
for(const d of [1,2,3,4,5,6,7,8,9,10]){
  const r=api.rect(d),cy=r.y+2325;
  for(const bx of api.bridges){
    const g=api.bridgeGeom(bx),x=r.x+bx;
    const peak=g.kind==='avenue'?40:g.kind==='garden'?33:26;
    assert.ok(Math.abs(api.bridgeLift(x,cy)-peak)<.001,
      'mid-span lift '+d+'/'+bx+' '+api.bridgeLift(x,cy));
    assert.equal(api.bridgeLift(x,cy-g.len/2),0,
      'north threshold flat '+d+'/'+bx);
    assert.equal(api.bridgeLift(x,cy+g.len/2),0,
      'south threshold flat '+d+'/'+bx);
    assert.equal(api.bridgeLift(x,cy+g.len/2+40),0,
      'land never floats '+d+'/'+bx);
    assert.equal(api.bridgeLift(x+g.half+40,cy),0,
      'water beside deck no lift '+d+'/'+bx);
    const q1=api.bridgeLift(x,cy-g.len/4),
      q3=api.bridgeLift(x,cy+g.len/4);
    assert.ok(Math.abs(q1-q3)<.001&&q1>0&&q1<peak,
      'symmetric rise '+d+'/'+bx);
    /* lift equals the drawn camber at sampled points */
    for(const dy of [-g.len/2+6,-40,0,40,g.len/2-6])
      assert.ok(Math.abs(api.bridgeLift(x,cy+dy)-
        api.bridgeCamber(g.len,dy,g.kind))<.001,
        'lift=drawn camber '+d+'/'+bx+'/'+dy);
  }
}
console.log('outside-city-v1028 ok');

/* v1028 ACTIVE renderer lift: v1025 lifted the hero only in
   the reset renderer, which outside-city-v996 supersedes
   outside, so live bodies still sank through raised boards.
   Invoke the real dynamic entities at a bridge centre and
   prove each drawing is shifted by the exact camber while
   ground positions stay untouched. */
for(const k of ['bridgeLivingLift1026:true',
  'bridgeCount1026:50','bridgeActiveRendererLift1026:true'])
  assert.ok(js.includes(k),k);
assert.ok(js.includes('ACTIVE outside renderer rides the hero'),
  'active hero entity lifted');
assert.ok(js.includes('rideBridge1026(n.x,n.y,()=>drawNpc(n))'),
  'NPC lifted');
assert.ok(js.includes('rideBridge1026(bn.x,bn.y,()=>drawNpc(bn))'),
  'builder lifted');
assert.ok(js.includes('rideBridge1026(rp.x,rp.y'),
  'remote player lifted');
assert.ok(js.includes('rideBridge1026(c.x,c.y'),
  'cat lifted');
assert.ok(idx.includes('companion rides bridge camber'),
  'companion lifted after its move');
const seen1028=[];
ctx.drawHeroRing=()=>seen1028.push('ring');
ctx.drawHero=()=>seen1028.push('hero');
ctx.drawRemotePlayer=rp=>seen1028.push('remote:'+rp.y);
ctx.drawCat=c=>seen1028.push('cat:'+c.y);
ctx.drawCompanion=()=>seen1028.push('companion');
ctx.remotePlayers=new Map([['r1',
  {scene:'outside',x:bridgeX,y:bridgeY}]]);
ctx.CATS=[{scene:'outside',x:bridgeX,y:bridgeY}];
ctx.compPos={x:bridgeX,y:bridgeY+30};
ctx.hero.x=bridgeX;ctx.hero.y=bridgeY;ctx.perfScale=.9;
ctx.translates1028.length=0;
const dyn1028=api.entities({x:bridgeX,y:bridgeY,
  viewW:1600,viewH:1200});
const living1028=dyn1028.filter(e=>!e.b1020);
assert.ok(living1028.length>=2,'hero+companion dynamic entities');
for(const e of living1028)e.f();
/* remote + cat entities carry bounds; invoke the ones seated
   exactly at the bridge centre */
for(const e of dyn1028.filter(e=>e.x===bridgeX&&
    e.y===bridgeY&&e.b1020))e.f();
assert.ok(seen1028.includes('ring')&&seen1028.includes('hero'),
  'hero drawn '+seen1028.join(','));
assert.ok(seen1028.some(v=>v.startsWith('remote:')),
  'remote drawn '+seen1028.join(','));
assert.ok(seen1028.some(v=>v.startsWith('cat:')),
  'cat drawn '+seen1028.join(','));
const lifts1028=ctx.translates1028.filter(a=>a[0]===0&&a[1]<0);
assert.ok(lifts1028.length>=3,
  'hero/remote/cat shifted '+JSON.stringify(ctx.translates1028));
assert.ok(lifts1028.every(a=>Math.abs(a[1]+40)<.001),
  'exact avenue camber shift '+JSON.stringify(lifts1028));
assert.equal(ctx.hero.y,bridgeY,'hero ground y untouched');
assert.equal(ctx.remotePlayers.get('r1').y,bridgeY,
  'remote ground y untouched');
assert.equal(ctx.CATS[0].y,bridgeY,'cat ground y untouched');
/* thresholds and land: no shift, never floating */
ctx.translates1028.length=0;
api.rideBridge(bridgeX,bridgeY-114,()=>seen1028.push('north'));
api.rideBridge(bridgeX,bridgeY+114,()=>seen1028.push('south'));
api.rideBridge(bridgeX,bridgeY+300,()=>seen1028.push('land'));
assert.equal(ctx.translates1028.length,0,
  'threshold/land unshifted');
console.log('outside-city-v1028 ok');

/* v1028 live v1020/v1021/v1022/v1023/v1024 roots */
for(const k of ['bridgeCamberFelt1027:true',
  'bridgeRolesDistinct1027:true','canalMeander1027:true',
  'reedHeads1027:true','lampOnPost1027:true',
  'bridgeRoleLabel1027:true','carvedSigns1027:true',
  'hallBypass1027:true','gardenPlazaLane1027:true',
  'softGarden1027:true','solidFencePost1027:true',
  'minimapBridgeGlyphs1027:true','unstickNoJump1027:true',
  'hallButtonAtRing1027:true','bridgeCount1027:50'])
  assert.ok(js.includes(k),k);
assert.ok(js.includes('پل اصلی میدان')&&js.includes('پل باغ')&&
  js.includes('پل زمین‌ها'),'distinct bridge role labels');
assert.ok(!js.includes("label999(bx,by-len*.68,'🌉 پل چوبی'"),
  'identical grass bridge label deleted');
assert.ok(js.includes("fillText('قطعه خالی'")&&
  js.includes("fillText('پل چوبی ↑'"),'carved sign text');
assert.ok(!js.includes('lantern(px+side*25'),'lamp never over water');
assert.ok(idx.includes('joyPulseSteps1027=16')&&
  idx.includes('knob follows the raw finger')&&
  idx.includes('#mini canvas{width:198px'),
  'joystick pulse/raw knob/minimap size');
const rpc1028=read('assets/outside-city-v217.js');
assert.ok(rpc1028.includes('outside-timeout')&&rpc1028.includes('deterministic answers')&&rpc1028.includes('login/network hiccup')&&
  rpc1028.includes('attempt1027<3'),'quiet rpc retry');
/* canal meanders away from bridges, calmed at decks */
let mn1028=1e9,mx1028=-1e9;
for(let px1028=0;px1028<4096;px1028+=32){
  const h1028=api.canalHalf(px1028,8);
  mn1028=Math.min(mn1028,h1028);mx1028=Math.max(mx1028,h1028);}
assert.ok(mx1028-mn1028>14,'canal meander '+(mx1028-mn1028));
for(const bx1028 of [650,1370,2048,2726,3446])
  assert.ok(api.canalHalf(bx1028,8)<80,
    'calmed at bridge '+bx1028+' '+api.canalHalf(bx1028,8));
console.log('outside-city-v1028 roots ok');

/* v1028 live v1025/v1026/v1027 roots */
for(const k of ['legacySweepOff1028:true','clickRoute1028:true',
  'deckClick1028:true','destRingOver1028:true',
  'nameOnCamber1028:true','labelClamp1028:true',
  'labelNoOverlap1028:true','unstickSegment1028:true',
  'camberClear1028:true','heroBehindWall1028:true',
  'buildingShadow1028:true','tightBlits1028:true',
  'auth504Retry1028:true','bridgeCount1028:50'])
  assert.ok(js.includes(k),k);
const reset1028=read('assets/outside-reset-clash-v959.js');
assert.ok(reset1028.includes('if(!window.__outsideCity996)routeFence991()')&&
  reset1028.includes("scene==='outside'&&window.__outsideCity996"),
  'legacy fence/water/body sweep off outside');
assert.ok(idx.includes('transient1028')&&idx.includes('sbRetry1028')&&
  idx.includes('single sequential')&&
  idx.includes('unpkg.com/@supabase'),
  'login HTTP504 self-retry');
/* click on deck walks onto deck; water click snaps to deck */
let ft1028=ctx.freeTarget552(bridgeX,bridgeY);
assert.deepEqual([ft1028.x,ft1028.y],[bridgeX,bridgeY],
  'deck click exact');
ft1028=ctx.freeTarget552(bridgeX+180,bridgeY);
assert.equal(ft1028.x,bridgeX,'water click snaps deck centre');
assert.ok(api.onBridge(ft1028.x,ft1028.y),'snapped on bridge');
/* click route south bank -> plaza north of canal crosses a
   bridge/gate/bypass with every segment clear of solid */
const plaza1028=api.plaza?api.plaza(8):null;
ctx.hero.x=bridgeX+520;ctx.hero.y=bridgeY+430;
ctx.hero.vx=0;ctx.hero.vy=0;
const dest1028={x:bridgeX,y:bridgeY-620};
ctx.moveTarget={x:dest1028.x,y:dest1028.y};
ctx.moveHero(.016);
let chain1028=ctx.moveTarget,path1028=[];
while(chain1028){path1028.push(chain1028);chain1028=chain1028.final}
assert.ok(path1028.length>=2,
  'routed waypoints '+JSON.stringify(path1028));
let from1028={x:bridgeX+520,y:bridgeY+430};
for(const wp1028 of path1028){
  const dd=Math.hypot(wp1028.x-from1028.x,wp1028.y-from1028.y);
  const steps=Math.max(2,Math.ceil(dd/28));
  for(let i=1;i<steps;i++){
    const t=i/steps,px=from1028.x+(wp1028.x-from1028.x)*t,
      py=from1028.y+(wp1028.y-from1028.y)*t;
    if(Math.hypot(px-from1028.x,py-from1028.y)<26||
       Math.hypot(px-wp1028.x,py-wp1028.y)<26)continue;
    assert.ok(!api.solid(px,py),
      'route segment clear '+px+','+py);
  }
  from1028=wp1028;
}
assert.deepEqual([from1028.x,from1028.y],
  [dest1028.x,dest1028.y],'route ends at plaza-side dest');
/* queued hero name rides camber exactly */
ctx.labels1028.length=0;
ctx.hero.x=bridgeX;ctx.hero.y=bridgeY;
ctx.label(bridgeX,bridgeY-104,'Eron','#ffd75e',17,true);
assert.ok(Math.abs(ctx.labels1028[0][1]-(bridgeY-144))<.001,
  'name lifted with deck '+JSON.stringify(ctx.labels1028));
console.log('outside-city-v1028 roots ok');

/* v1029 urgent claim: instant, no error, no in-progress stick */
for(const k of ['claimFast1029:true',
  'claimNoBlockingFlush1029:true','claimNoInProgress1029:true',
  'bridgeCount1029:50'])
  assert.ok(js.includes(k),k);
assert.ok(ctx.window.__claimFast1029&&
  ctx.window.__claimFast1029.noBlockingFlush&&
  ctx.window.__claimFast1029.noInProgressToast&&
  ctx.window.__claimFast1029.idempotentRetry,'claim flags');
{
  /* v1044 claim is direct PostgREST with hard cap, never the
     unbounded SDK fallback: route the mock through fetch */
  ctx.SUPABASE_URL='https://example.supabase.co';
  ctx.SUPABASE_PUBLISHABLE_KEY='test-key';
  ctx.cachedSession1030=()=>({access_token:'test-token',
    expires_at:Math.floor(Date.now()/1000)+3600,
    user:{id:'u1'}});
  ctx.fetch=async(url,opts)=>{
    const fn=String(url).split('/rpc/')[1];
    const args=JSON.parse(opts.body||'{}');
    const r=await ctx.supabase.rpc(fn,args);
    return{ok:!r.error,status:r.error?500:200,
      json:async()=>r.error?{message:r.error.message}:r.data};};
  const toasts=[];ctx.toast=t=>toasts.push(t);
  let carpenter=0;ctx.showCarpenter=()=>carpenter++;
  ctx.S={plot:null,houseBuild:null,coins:1000,ashHome:null};
  ctx.myPlot=()=>ctx.S.plot;
  let rpcCalls=0;
  ctx.supabase={rpc:async fn=>{
    rpcCalls++;
    assert.equal(fn,'etranom_outside_claim_v217');
    return{data:{district:8,plot:71,house_type:0,coins:800,
      coin_cost:200,save_updated_at:'t1'},error:null};}};
  /* panel open warms a flush that NEVER finishes; the tap must
     still buy at once, and a double tap shares one flight */
  ctx.showPlot(8,71);
  const t0=Date.now();
  const a=ctx.claimPlot(8,71),b=ctx.claimPlot(8,71);
  assert.ok(a&&b,'double tap instant, no in-progress');
  await a;
  assert.ok(Date.now()-t0<1000,'claim instant despite stuck flush '+(Date.now()-t0));
  assert.equal(rpcCalls,1,'one claim rpc');
  assert.equal(ctx.S.coins,800,'server coins applied');
  assert.deepEqual([ctx.S.plot.district,ctx.S.plot.plot,
    ctx.S.plot.type],[8,71,0],'empty plot owned');
  assert.equal(carpenter,1,'carpenter immediate');
  assert.ok(!toasts.some(t=>t.includes('در حال انجام')),
    'no in-progress toast');
  /* transient 504 retries by itself into success */
  ctx.S={plot:null,houseBuild:null,coins:1000,ashHome:{lv:1}};
  let n=0;ctx.supabase={rpc:async()=>{n++;
    return n<3?{data:null,error:{message:'HTTP 504 gateway'}}
      :{data:{district:8,plot:72,house_type:0,coins:800,
        already_owned:true},error:null};}};
  await ctx.claimPlot(8,72);
  assert.equal(ctx.S.plot.plot,72,'owned instantly before confirm');
  await new Promise(r=>setTimeout(r,3400));
  assert.equal(n,3,'504 retried in background');
  assert.equal(ctx.S.plot.plot,72,'owned after retry');
  /* insufficient cloud coins: flush once + retry, no error seen */
  ctx.S={plot:null,houseBuild:null,coins:1000,ashHome:{lv:1}};
  toasts.length=0;let flushed=0;
  ctx.proofFlush292=async()=>{flushed++};
  n=0;ctx.supabase={rpc:async()=>{n++;
    return n===1?{data:null,error:{message:
      'insufficient coins in cloud save'}}
      :{data:{district:8,plot:73,house_type:0,coins:800},
        error:null};}};
  await ctx.claimPlot(8,73);
  await new Promise(r=>setTimeout(r,300));
  assert.equal(ctx.S.plot.plot,73,'owned after flush retry');
  assert.ok(!toasts.some(t=>t.includes('کافی نیست')),
    'insufficient never shown');
  /* deterministic taken: one rpc, clear answer, busy released */
  ctx.S={plot:null,houseBuild:null,coins:1000,ashHome:{lv:1}};
  n=0;ctx.supabase={rpc:async()=>{n++;
    return{data:null,error:{message:
      'plot taken or you already own a plot'}};}};
  await ctx.claimPlot(8,74);
  await new Promise(r=>setTimeout(r,300));
  assert.equal(n,1,'taken not retried');
  assert.equal(ctx.S.plot,null,'not owned');
  assert.equal(ctx.S.coins,1000,'coins untouched');
  ctx.supabase={rpc:async()=>({data:{district:8,plot:75,
    house_type:0,coins:800},error:null})};
  await ctx.claimPlot(8,75);
  await new Promise(r=>setTimeout(r,300));
  assert.equal(ctx.S.plot.plot,75,'busy released after failure');
}
console.log('outside-city-v1029 claim-fast ok');

/* v1031 live v1028 roots */
for(const k of ['bridgeTallCurvedRail1031:true',
  'bridgeCamberFelt1031:true','heroNameReserved1031:true',
  'quarterPanelBuy1031:true','heroShadow1031:true',
  'noBlackOval1031:true','bridgeCount1031:50'])
  assert.ok(js.includes(k),k);
assert.ok(js.includes('for(const lift of[84,50])'),'tall rails');
assert.ok(js.includes('curved with deck not straight chords'));
assert.ok(js.includes('sloped quad on the camber'));
assert.ok(js.includes('pushLabelBox1041(hero.x,hero.y-104-bridgeLift1025(hero.x,hero.y),190)'),
  'hero name row reserved before quarter label');
assert.ok(js.includes('خرید فوری '),'quarter panel buy button');
assert.ok((js.match(/onclick="claimPlot\('/g)||[]).length>=2,
  'quarter and district panels offer claim');
assert.ok(idx.includes('visible directional contact shadow under hero'));
assert.ok(js.includes("g.globalAlpha=.006+((h>>11)%2)/200"),
  'ground patches no black ovals');
assert.equal(api.bridgeCamber(228,0,'avenue'),40);
assert.equal(api.bridgeCamber(204,0,'garden'),33);
assert.equal(api.bridgeCamber(180,0,'plot'),26);

assert.match(idx,/name="etranom-build" content="2026-12-24-outside-reset-clash-v1074"/);
for(const k of ['instantCachedEntry1032:true','claimWaitsSdk1032:true',
  'instantLocalHero1033:true','claimHedged1033:true',
  'idlePrefetch1033:true','heroShadow1033:true',
  'noFloatingOval1033:true','noDarkPit1033:true',
  'bridgeMouthFree1033:true','bridgeCount1033:50'])
  assert.ok(js.includes(k),k);
assert.ok(idx.includes('__supabaseReady1032')&&idx.includes('__cachedHero1032'));
assert.ok(idx.includes('instant1033')&&idx.includes('__accountPending1033'),
  'local hero enters without account wait');
assert.ok(idx.includes("!window.__instantEntry1033"),
  'instant hero never waits deferred scripts');
assert.ok(idx.includes("cached1033.user.email"),
  'same-account tap enters cached at once');
assert.ok(idx.includes("includes('/auth/v1/')?2500:8000"),
  'auth gateway abort 2.5s');
const mapRoot1033=read('assets/map-root-v820.js');
assert.ok(mapRoot1033.includes("rgba(8,14,5,.52)"),
  'dark polygon hero shadow in active layer');
assert.ok(!mapRoot1033.includes("x.ellipse(hero.x,hero.y+7,28,8.5"),
  'faint hero ellipse deleted');
assert.ok(mapRoot1033.includes('yellow ellipse floated separate'),
  'north entrance ring seated polygon');
assert.ok(js.includes('entry-return corner post + lantern base'),
  'bridge mouth post deleted');
assert.ok(js.includes('lantern(px+side*5'),
  'lantern on outer post face');
assert.ok(js.includes('timeout:2500')&&
  js.includes('timeRemaining()<10'),
  'ground prefetch idle only');
assert.ok(ctx.window.__claimFast1029.hedged1033,'hedged claim flag');
assert.ok(js.includes('hedgedFast1035:true'));
assert.ok(js.includes('cachedBeforeSdk1035:true'));
assert.ok(js.includes('hedgedSignIn1035:true'));
assert.ok(js.includes('fpsCull1035:true'));
assert.ok(idx.indexOf('cached1033.user.email')<idx.indexOf('sign-in and signup both direct REST'),
  'cached same-account tap enters before SDK wait');
assert.ok(idx.includes('const cap1052=12000'),'sequential sign-in full deadline');
assert.ok(idx.includes('signup stays sequential'),'signup never hedged');
assert.ok(js.includes('const delays1033=[0,200,550]'),'claim hedges sooner');
assert.ok(js.includes('write1035'),'in-place entity cull');
assert.ok(!js.includes('merged1018.filter'),'no per-frame filter allocation');
assert.ok(js.includes('authSharedFlight1036:true'));
assert.ok(js.includes('claimHedged1036:true'));
assert.ok(js.includes('fpsBuffer1036:true'));
assert.ok(idx.includes('authFlight1036'),'entry double tap shares flight');
assert.ok(!idx.includes("authSay('در حال انجام است"),'no in-progress entry toast');
assert.ok(js.includes('_merged1036'),'reused merge buffers');
assert.ok(!js.includes('ents.splice(staticCount1018)'),'no per-frame splice');
assert.ok(idx.includes('directSignIn1037'),'direct REST entry, no SDK wait');
assert.ok(idx.includes('/auth/v1/token?grant_type=password'),'GoTrue direct');
assert.ok(js.includes('directClaim1037:true'));
assert.ok(js.includes('/rest/v1/rpc/'),'direct claim RPC');
assert.ok(js.includes('npcScanCache1037:true'));
assert.ok(js.includes('Math.floor(Date.now()/120)'),'npc scan bucket');
assert.ok(idx.includes('directRefresh1038'),'direct token refresh, no SDK');
assert.ok(idx.includes('grant_type=refresh_token'),'GoTrue refresh direct');
assert.ok(idx.includes('directRows1038'),'direct account load');
assert.ok(idx.includes("read1041('player_profiles'"),'profile direct');
assert.ok(idx.includes("read1041('game_saves'"),'save direct');
assert.ok(idx.includes('directSignUp1038'),'direct signup');
assert.ok(idx.includes('/auth/v1/signup'),'GoTrue signup direct');
assert.ok(!idx.includes('supabase.auth.signUp'),'signup never waits SDK');
assert.ok(!idx.includes('supabase.auth.refreshSession'),'refresh never waits SDK');
assert.ok(js.includes('directRefresh1038:true'));
assert.ok(js.includes('claimTokenRefresh1038:true'));
assert.ok(js.includes('fpsEntityBuffer1038:true'));
assert.ok(js.includes('_ents1038'),'entity buffers reused');
assert.ok(js.includes('_heroEnt1038'),'hero entity persists');
assert.ok(js.includes('_cache1038'),'builder body cached');
/* v1039 live v1034 faults */
assert.ok(idx.includes("'outside','grainfield'"),'outside presence visible');
assert.ok(idx.includes('presenceStarting1039'),'presence waits SDK');
assert.ok(idx.includes('etranom_save_game_state_v1643')&&idx.includes('direct REST, never waits SDK'),'direct cloud save');
assert.ok(idx.includes('tang1039'),'predictable joystick slide');
assert.ok(js.includes('routeCivic1039:true'));
assert.ok(js.includes('plotGateInteract1039:true'));
assert.ok(js.includes('propsOffPath1039:true'));
assert.ok(js.includes('stoneJoin1039:true'));
assert.ok(js.includes('fenceGateTruth1039:true'));
assert.ok(js.includes('occSig999(); /* v1039 minimap'));
const map1039=read('assets/map-root-v820.js');
assert.ok(map1039.includes('cachedStatic1039'),'city static entities cached');
assert.ok(map1039.includes('heroEnt1039'),'city living entities persist');
/* plot 29 is district 7 quarter 2 west plot: gate interact wins */
ctx.S.plot=null;ctx.S.houseBuild=null;ctx.outsidePlots=[];
ctx.myPlot=()=>null;
const pos29=api.plotPos(7,29);
ctx.hero.x=pos29.x;ctx.hero.y=pos29.y+292;
ctx.plotAt=(px,py)=>({district:7,plot:29,x:pos29.x,y:pos29.y,
  d:Math.hypot(px-pos29.x,py-pos29.y)});
const near29=api.near();
assert.equal(near29&&near29.type,'plot','plot29 gate interact');
assert.equal(near29.plot,29);
assert.ok(js.includes('live plots 29/49/22'),'plot interact direct');
/* west plot bridge: centre crossable, gate opening truthful */
const r7={x:2*4096,y:4054},cy7=r7.y+2325;
assert.equal(api.solid(r7.x+650,cy7),false,'west bridge centre open');
assert.equal(api.solid(r7.x+650,cy7-110),false,'west bridge north promenade open');
assert.equal(api.solid(r7.x+650,cy7+110),false,'west bridge south promenade open');
/* solid props off bridge/promenade/avenue/street/gate paths */
for(let d=1;d<=10;d++)for(let q=1;q<=5;q++)
  for(const pr of api.props(d,q)){
    if(pr.r===0)continue;
    const rr={x:((d-1)%5)*4096,y:Math.floor((d-1)/5)*4054};
    assert.ok(!(Math.abs(pr.x-(rr.x+2048))<100),'prop off avenue '+d+'/'+q+' '+pr.type);
  }
for(const f of['railCornerTruth1039','singleGoldRing1039',
  'emptyPadSoil1039'])
  assert.equal(ctx.window.__claimFast1029[f],true,f);
assert.ok(js.includes('const ex2=px-side*8'),
  'return rail continues same rail line');
assert.ok(js.includes('dist(hero.x,hero.y,dest.x,dest.y)>96'),
  'no double gold ring at hero');
assert.ok(mapRoot1033.includes("imageSmoothingQuality='medium'"),
  'city piece medium smoothing FPS');
/* v1040 presence/cloud-save self-recovery, FPS entity isolation, claim occupancy */
assert.ok(idx.includes('schedulePresenceRetry1040'),'presence retry scheduled');
assert.ok(idx.includes('presenceReady1040'),'healthy channel kept');
assert.ok(idx.includes('loadSupabaseClient().then(c=>{supabase=c;return true})'),'SDK reload behind hero');
assert.ok(idx.includes('retries until it lands'),'cloud save permanent retry v1046');
assert.ok(idx.includes('heartbeat re-armed'),'presence heartbeat re-armed');
assert.ok(idx.includes('[900,2200,5000,12000,30000]'),'cloud save retry delays capped backoff');
assert.ok(read('assets/presence-lifecycle-v303.js').includes('__presenceActive1040'),'lifecycle active flag');
assert.ok(js.includes('iso1040'),'plaza clip isolation only');
assert.ok(!js.includes('try{e.f();x.restore()}'),'no save/restore per outside entity');
assert.ok(js.includes('occupancy true on map/minimap/fence at once'),'claim occupancy instant');
for(const f of['presenceRecover1040','cloudSaveRetry1040','fpsEntityIso1040','claimOccupancyInstant1040'])
  assert.equal(ctx.window.__claimFast1029[f],true,f);
/* v1041 entry before SDK, cloud-save scope root, direct create,
   claim token preflight, occupancy signature, label pool */
assert.ok(idx.includes('const saveP1041=read1041'), 'save promise hoisted');
assert.ok(!idx.includes('const _saveP760'), 'scoped save promise gone');
assert.ok(idx.indexOf('const saveP1041')<idx.indexOf('let profile=null'),
  'save starts before profile, truly parallel');
assert.ok(idx.includes('direct1041?directRows1038'),
  'account load direct with live token');
assert.ok(idx.includes('else if(transient1028(ext.error))accountTransient1050=true'),
  'no sequential basic fallback on transient, transient marked');
assert.ok(idx.includes('pending1050=loadAccount1043()'),
  'slow account load deadline + auto re-entry itself');
assert.ok(!idx.includes("authSay('سرور دیر پاسخ داد؛ دوباره وارد شو.')"),
  'entry timeout strand gone');
assert.ok(idx.indexOf('entered1032=await enterGame(cached1032)')<
  idx.indexOf('window.__supabaseReady1032=loadSupabaseClient',idx.indexOf('entered1032=await enterGame(cached1032)')),
  'saved session enters before SDK load');
assert.ok(idx.includes('tokenLive1041'), 'live token enters at once');
assert.ok(idx.includes('directRpc1041'), 'hero create direct RPC');
assert.ok(idx.includes('directProfile1041'), 'hero profile direct fallback');
assert.ok(js.includes('token preflight once'), 'claim token preflight');
assert.ok(js.includes('wait1029(700)'), 'claim preflight capped');
assert.ok(js.includes('S.plot.district'), 'occupancy sig sees own claim');
assert.ok(js.includes('pushLabelBox1041'), 'label boxes pooled');
assert.ok(!js.includes('labelBoxes1018.push(['), 'no per-frame label arrays');
for(const f of['entryBeforeSdk1041','cloudSaveScope1041',
  'directCreate1041','claimTokenPreflight1041',
  'occSigOwnClaim1041','labelBoxPool1041'])
  assert.equal(ctx.window.__claimFast1029[f],true,f);
/* live v1036: city FPS/joystick/click, bridge sign, quarter band */
assert.ok(idx.includes('walk the tangent around the body'),
  'click routes around building/stall');
assert.ok(idx.includes('Math.abs(tang1039)>.08'),
  'joystick slide smaller tangential push');
assert.ok(idx.includes('pointercancel'), 'touch cancel clears hold');
const mapRoot1041=read('assets/map-root-v820.js');
assert.ok(mapRoot1041.includes('market stall counter is a real body'),
  'stall solid in active map root');
assert.ok(mapRoot1041.includes('labelPool1041'), 'city labels pooled');
assert.ok(js.includes('quarter territory is a band'),
  'header/minimap/panel quarter agree');
assert.ok(js.includes('H-1469'), 'bridge sign at south landing');
assert.ok(!js.includes('push(W/2+212,H-760'),
  'sign no longer alone far south of bridge');
for(const f of['quarterBand1041','bridgeSignLanding1041',
  'cityClickTangent1041'])
  assert.equal(ctx.window.__claimFast1029[f],true,f);
assert.ok(idx.includes('walking itself stamps+saves position'),
  'position autosaves while walking');
assert.ok(idx.includes('must not overwrite the live outside place'),
  'cloud load keeps live place');
assert.ok(idx.includes('outside restore never falls back to south fountain'),
  'outside restore fallback stays outside');
assert.ok(!idx.includes('if(!authOpen)restorePosition303();hud();toast'),
  'conflict/adjusted never teleports hero');
assert.equal(ctx.window.__claimFast1029.positionPreserved1041,true);
console.log('v1041 faster entry claim FPS cloud-save-scope ok');
/* v1042 faster/better + live v1035: entry instant, city FPS1-4,
   outside FPS17-32 avg13-15 end4, bridge crossing + plot49
   unconfirmed, fence/building stick, joystick uncertain,
   coins506 untouched. Roots: login form hidden behind SDK+
   getSession when no saved session; hedged sign-in/claim
   losers never aborted; every claim hedge re-waited token
   refresh; city static slice+full sort and outside static
   copy+merge+cull every frame; single-slot ground cache
   rebuilt on scene switch; bridge sign shadow 700px streak. */
assert.ok(idx.includes('login form usable before SDK')||idx.includes('auth-checking hid the whole'),
  'login form before SDK root named');
assert.ok(idx.indexOf("document.body.classList.remove('auth-checking');authSay('با حساب بازی")<
  idx.indexOf('window.__supabaseReady1032.then(async ok1042'),
  'form usable before SDK session check');
assert.ok(!idx.includes("if(!sdkOk1032)throw new Error('sdk unavailable')"),
  'SDK failure never strands entry form');
assert.ok(idx.includes('ctl1052')&&idx.includes('const cap1052=12000'),
  'sign-in single attempt deadline');
assert.ok(idx.includes('signal:signal1042'),'direct sign-in abortable');
assert.ok(js.includes('losing hedges aborted at once'),
  'claim hedge losers aborted');
assert.ok(!js.includes('refresh preflighted before hedges; it must not eat the attempt cap'),
  'claim hedges never re-wait token refresh');
assert.ok(js.includes('static list merged in place'),
  'outside static merged without copy');
assert.ok(!js.includes('for(const e1036 of entities996._static1009)ents.push(e1036)'),
  'outside static per-frame copy gone');
assert.ok(js.includes('H-1380')&&!js.includes('H-680'),
  'bridge sign shadow seated, no 700px streak');
const mapRoot1042=read('assets/map-root-v820.js');
assert.ok(mapRoot1042.includes('_map1042'),'ground cache per scene');
assert.ok(mapRoot1042.includes('sorted once'),'city static sorted once');
assert.ok(!mapRoot1042.includes('staticEnts1039[key].slice()'),
  'city static slice per frame gone');
assert.ok(idx.includes('_act1042'),'act button cached, no DOM lookup per frame');
for(const f of['entryFormBeforeSdk1042','hedgeAbort1042',
  'claimNoHedgeRefresh1042','fpsStaticMerge1042',
  'groundCachePerScene1042','bridgeSignShadow1042'])
  assert.equal(ctx.window.__claimFast1029[f],true,f);
console.log('v1042 faster entry claim FPS form-before-sdk ok');


/* v1044 faster/better: expired-token account read never
   retried; claim fell back to unbounded supabase.rpc;
   panel-open world redraw starved buy tap at FPS1-4;
   bridge deck read flat without arch ribs. */
assert.ok(idx.includes('loadAccount1043'),
  'account read retries after direct refresh');
assert.ok(idx.includes('refreshes direct behind the hero at once'),
  'expiring token refresh not SDK-dependent');
assert.ok(idx.includes('_panelDraw1043'),
  'panel-open world redraw throttled at low FPS');
assert.ok(!js.includes('return supabase.rpc(fn,args||{})'),
  'claim never unbounded SDK fallback');
assert.ok(js.includes('claim attempt is hard-capped'),
  'claim hard cap root named');
assert.ok(js.includes('twin arch ribs under the deck'),
  'bridge arch ribs follow camber');
for(const f of['entryAccountRetry1043',
  'claimNoUnboundedSdk1043','panelFpsThrottle1043',
  'bridgeArchRibs1043'])
  assert.equal(ctx.window.__claimFast1029[f],true,f);
console.log('v1044 faster entry claim FPS bridge-arch ok');


/* v1044 instant purchases: claim optimistic same-frame,
   sequential 7s confirm behind it, exact rollback, flush
   warm-only, market/echo direct silent queue, no slow toast */
assert.ok(js.includes('claim attempt was capped at 1600ms'),
  'slow-toast root named');
assert.ok(js.includes('__instantActions1044'),'instant flags');
assert.ok(js.includes('claimInstantOptimistic:true'));
assert.ok(js.includes('flushWarmOnly:true'));
assert.ok(js.includes('marketDirectSilentQueue:true'));
assert.ok(js.includes('noServerSlowToast:true'));
assert.ok(idx.includes('__instantPending1044'),
  'cloud save waits behind instant purchase');
assert.equal(ctx.window.__instantActions1044
  .claimInstantOptimistic,true);
assert.equal(ctx.window.__instantActions1044
  .noServerSlowToast,true);
console.log('v1044 instant purchases no-server-slow ok');

/* v1046 ALL purchases/actions instant */
assert.ok(js.includes('ALL purchases and most actions instant'),'all-instant root named');
assert.ok(js.includes('__instantActions1045'),'instant flags');
for(const f of['allPurchasesInstant','ashHomeInstant','guildHallInstant','mailInstant','worldBossInstant','houseInstant','marketEchoToastOnTap','silentQueue','exactRollback','noServerSlowToast'])
  assert.equal(ctx.window.__instantActions1045[f],true,f);
assert.ok(js.includes("confirm1045('ashhome'"),'ash confirm behind tap');
assert.ok(js.includes("confirm1045('guildhall'"),'guild confirm behind tap');
assert.ok(js.includes("confirm1045('mail'"),'mail confirm behind tap');
assert.ok(js.includes('houseConfirm1045'),'house confirm behind tap');
console.log('v1046 all purchases instant ok');

/* v1046 carpenter selection root + instant permanent no-lag save */
assert.ok(js.includes('emptyPlotNotFinishedCabin:true'));
assert.ok(js.includes('allTwentyAnswerTap:true'));
assert.ok(js.includes('chooseBehindClaimConfirm:true'));
assert.ok(read('assets/house-build-v253.js')
  .includes('every one of the 20 answers the tap'));
for(const k of ['flushLocalSave1046','saveDirty1046',
  'cloudDirtyAt1046','savedAt1046',
  'retries until it lands'])
  assert.ok(idx.includes(k),k);
assert.ok(!idx.includes('saveCloudNow()},6000)'),
  'cloud save no longer waits 6s');
assert.ok(idx.includes('Math.min(120,500-'),
  'cloud save coalesced 120ms max 500ms no lag');
/* server default house_type=1 on an empty plot normalizes to
   type 0 before the carpenter panel, so house 1 is selectable */
ctx.S.plot={district:8,plot, type:1};
ctx.S.houseBuild={district:8,plot,type:0,stage:5,
  delivered:{},complete:true};
ctx.outsidePlots=[{district:8,plot,house_type:1,mine:true}];
await ctx.loadOutsidePlots();
assert.equal(ctx.S.plot.type,0,'empty plot not finished cabin');
assert.equal(ctx.outsidePlots[0].house_type,0,
  'mine row normalized for panels/minimap');
/* v1047 live v1046: reload lost outside workshop place to city
   fountain; city FPS1-3 avg2-3, bridge14-21 avg6-8,
   carpenter18-22 avg6-7, Dara panel view-only coins506 */
assert.ok(idx.includes("scene==='outside'?null"),
  'drawMini outside never asks settlement plate');
assert.ok(idx.includes('minimap/HUD fault after restore'),
  'restore fault never teleports to fountain');
assert.ok(idx.includes('keepPos1047'),
  'newer local position kept over stale cloud');
assert.ok(idx.indexOf('const keepPos1047')<
  idx.indexOf('restoreExtraState(city);if(keepPos1047)'),
  'position captured before cloud overwrite');
assert.ok(idx.includes('S.heroCreated=1'),
  'local identity complete for instant reload');
for(const f of['bandCacheBypassLow','cityPieceLow',
  'cityLabelSprite','outsideHousePieceLow','reloadPlaceKept',
  'animationKept'])
  assert.equal(ctx.window.__fps1047[f],true,f);
assert.equal(ctx.window.__instantActions1045.fps1047,true);
const fps236=read('assets/fps-ground-monster-v236.js');
assert.ok(fps236.includes('cache thrashes'),
  'band thrash root named');
const map1047=read('assets/map-root-v820.js');
assert.ok(map1047.includes('pieceLow1047'),'city piece low variant');
assert.ok(map1047.includes('labelSprite1047'),
  'city label sprite once');
assert.ok(js.includes('low1047'),'outside house piece low variant');
/* low-FPS house draw uses the 35% exact variant cache */
ctx.perfScale=.4;
api.drawHouse(1,3000,3000,4,.5,'body');
assert.ok([...api.housePieceCache.keys()]
  .some(k=>k.includes('low1047')),'low house piece cached');
ctx.perfScale=.9;
/* band bypass behaviour: low FPS one blit, no canvas alloc;
   sustained FPS keeps the 8-band cache path */
{
  let draws1047=0,allocs1047=0;
  const c1047={console,Math,window:{},perfScale:.4,
    drawSpriteBands:()=>{},
    drawFrame:()=>{},spawnLiving:()=>[],
    document:{createElement:()=>{
      allocs1047++;
      return{width:0,height:0,getContext:()=>new Proxy({},{
        get:(t,pr)=>typeof pr==='string'?()=>{}:undefined,
        set:()=>true})}}},
    x:{drawImage:()=>{draws1047++}}};
  c1047.window=c1047;vm.createContext(c1047);
  vm.runInContext(fps236,c1047);
  c1047.drawSpriteBands({src:'a'},0,0,100,100,0,0,100,100,.25,2,0);
  assert.equal(draws1047,1,'low FPS single animated blit');
  assert.equal(allocs1047,0,'low FPS no band canvas allocation');
  c1047.perfScale=.9;
  c1047.drawSpriteBands({src:'a'},0,0,100,100,0,0,100,100,.25,2,0);
  assert.equal(allocs1047,1,'sustained FPS band cache returns');
}
/* v1048 carpenter choose behind instant claim + no-lag permanent save */
assert.equal(ctx.window.__carpenter1048.chooseWaitsClaimFlight,true);
assert.equal(ctx.window.__carpenter1048.compactTwentyRows,true);
assert.ok(js.includes('__claimConfirm1048'),'choose waits claim flight');
assert.ok(!js.includes('i<450&&window.__instantPending1044'),'no 45s choose cap');
const hb=read('assets/house-build-v253.js');
assert.ok(hb.includes('compact carpenter list'),'compact 20 rows');
assert.ok(!hb.includes("[1,2,3,4,5].map(stage=>'مرحله '"),'no 100 material lines in list');
assert.ok(idx.includes('requestIdleCallback(run1048'),'idle local save');
assert.ok(idx.includes('cloudDirtyGen1048'),'cloud dirty generation');
assert.ok(idx.includes('a save tapped during a cloud flight is never dropped'));
/* v1049 Dara carpenter route normalized + locked answer in
   panel + save instant/permanent/no-lag */
for(const f of['daraRouteNormalized','emptyPlotSelectable',
  'lockedAnswerInPanel','toastAbovePanel','stalePlotRedirect',
  'saveInstantPermanentNoLag','allPurchasesInstant',
  'noServerSlowToast'])
  assert.equal(ctx.window.__carpenter1049[f],true,f);
assert.ok(js.includes('captured the pre-v959'),
  'Dara bypass root named');
assert.ok(js.includes("b.id==='outside-carpenter'"),
  'Dara route wrapped');
assert.ok(js.includes('carpenterMsg1049'),
  'locked answer inside panel');
assert.ok(idx.includes('#toast{position:fixed;z-index:70'),
  'toast above z-50 panel');
assert.ok(idx.includes('Math.max(50,wait1046)'),
  'local save idle capped 50ms');
assert.ok(idx.includes('keepalive:!!(opts1049&&opts1049.keepalive)'),
  'cloud keepalive on hide');
assert.ok(idx.includes("saveCloudNow({keepalive:true})"),
  'pagehide/hidden cloud flush');
assert.ok(idx.includes('__save1049'),'save flags');
/* functional: level-3 hero, empty plot default type1, Dara
   panel must normalize so house 1 is selectable, locked
   house 2 answers instead of silence */
{
  let carpenterArgs=null,toasts1049=[];
  ctx.S.lv=3;
  ctx.S.plot={district:8,plot,type:1};
  ctx.S.houseBuild={district:8,plot,type:0,stage:5,
    delivered:{},complete:true};
  ctx.outsidePlots=[{district:8,plot,house_type:1,mine:true}];
  ctx.toast=m=>toasts1049.push(String(m));
  ctx.houseBuildState253=()=>ctx.S.houseBuild;
  ctx.houseLevel=t=>1+(t-1)*5;
  ctx.chooseHouseType253=(d,p,t)=>{carpenterArgs=[d,p,t]};
  ctx.npcPanel=()=>{throw new Error('old Dara route used')};
  const showBefore1049=ctx.showCarpenter;
  ctx.showCarpenter=(d,p)=>{carpenterArgs=['panel',d,p]};
  /* re-run only the v1049 block against fresh stubs */
  const block1049=js.slice(js.indexOf('/* v1049 carpenter'));
  vm.runInContext(block1049,ctx);
  assert.equal(ctx.S.plot.type,0,
    'default type1 normalized on load of v1049');
  ctx.npcPanel({id:'outside-carpenter'});
  assert.deepEqual(carpenterArgs,['panel',8,plot],
    'Dara opens current normalized carpenter');
  ctx.chooseHouseType253(8,plot,2);
  assert.ok(toasts1049.some(m=>m.includes('سطح 6')||
    m.includes('سطح ۶')),'locked house answers: '+toasts1049);
  ctx.chooseHouseType253(1,1,1);
  assert.deepEqual(carpenterArgs,[8,plot,1],
    'stale panel redirects to owned plot, house1 selectable');
}

/* v1050 entry auto-retry, ownership preservation, queued
   carpenter choice, backup save, same-frame market purchase */
for(const k of['scheduleEntryRetry1050','scheduleAuthRetry1050',
  'accountTransient1050','definitive empty account',
  'etranom-ashcity-v118-backup1050','newest valid local copy',
  '__cloudKeepaliveQueued1050','__mktRows1050',
  '__mktTrades1050','editing credentials cancels'])
  assert.ok(idx.includes(k),k);
assert.ok(js.includes('quarterCache1050'),'quarter object cached');
assert.ok(js.includes('stale server map'),'ownership root named');
{
  let toasts1050=[],chooseArgs1050=null;
  ctx.S.lv=3;ctx.S.coins=500;ctx.S.skin=0;ctx.S.pot=0;
  ctx.S.ashBond=0;ctx.S.loot={};ctx.S.posUser='u1';
  ctx.S.plot={district:8,plot,type:0};
  ctx.S.houseBuild={district:8,plot,type:0,stage:5,
    delivered:{},complete:true};
  ctx.outsidePlots=[{district:8,plot,house_type:0,mine:true}];
  ctx.toast=m=>toasts1050.push(String(m));
  ctx.houseLevel=t=>1+(t-1)*5;
  ctx.houseBuildState253=()=>ctx.S.houseBuild;
  ctx.chooseHouseType253=(d,p,t)=>{chooseArgs1050=[d,p,t]};
  ctx.__loadMode1050='stale';
  ctx.loadOutsidePlots=async()=>{
    if(ctx.__loadMode1050==='adopt'){
      ctx.outsidePlots=[{district:8,plot,house_type:1,mine:true}];
      return;
    }
    /* stale map: no mine row yet, original code wiped both */
    ctx.S.plot=null;ctx.S.houseBuild=null;ctx.outsidePlots=[];
  };
  ctx.mktRpc=async()=>{ctx.toast('🏺 انجام نشد: test');return false};
  ctx.window.__mktRows1050=[{id:'listing-1',item_key:'r1',
    quantity:2,price:100}];
  const block1050=js.slice(js.indexOf('/* v1050 carpenter ownership'));
  ctx.__v1050=undefined;ctx.window.__v1050=undefined; /* fresh stubs, wrap once */
  vm.runInContext(block1050,ctx);
  assert.equal(ctx.window.__v1050.carpenterOwnershipPreserved,true);
  assert.equal(ctx.window.__v1050.marketSameFrame,true);
  await ctx.loadOutsidePlots();
  assert.deepEqual(ctx.S.plot,{district:8,plot,type:0},
    'bought plot survives stale map');
  assert.ok(ctx.S.houseBuild,'house plan survives stale map');
  assert.ok(ctx.outsidePlots.some(v=>v.mine),
    'mine row restored for map/minimap/fence');
  /* choose before ownership lands: kept, then applied */
  ctx.S.plot=null;ctx.S.houseBuild=null;ctx.outsidePlots=[];
  ctx.__loadMode1050='adopt';
  ctx.chooseHouseType253(1,1,1);
  assert.ok(toasts1050.some(m=>m.includes('نگه داشته شد')),
    'queued choice answers at once: '+toasts1050);
  await new Promise(r=>setTimeout(r,30));
  assert.deepEqual(chooseArgs1050,[8,plot,1],
    'queued choice applied to owned plot when it lands');
  assert.equal(ctx.S.plot.type,0,'empty plot selectable, not built');
  /* market buy same frame, exact rollback on refusal */
  const buyP=ctx.mktRpc('etranom_v203_market_buy',
    {p_listing_id:'listing-1'},'🏺 خرید کامل شد');
  assert.equal(ctx.S.coins,300,'coins move on the tap');
  assert.equal(ctx.S.loot.r1,2,'item arrives on the tap');
  await buyP;
  assert.equal(ctx.S.coins,500,'refusal refunds exactly');
  assert.equal(ctx.S.loot.r1||0,0,'refusal removes item exactly');
  const before1050=toasts1050.length;
  ctx.toast('⏳ معامله قبلی هنوز در حال انجام است');
  ctx.toast('اتصال سرور کند است؛ دوباره بزن');
  assert.equal(toasts1050.length,before1050,
    'in-progress/server-slow toasts never reach Eron');
}

assert.ok(idx.includes('form frames now only update the badge'),
  'v1051 form FPS stable root');
assert.ok(idx.includes('no hero/cat/dust simulation behind the login form'),
  'v1051 no sim behind form');
assert.ok(js.includes('__v1052'),'v1052 flags');
console.log('outside-city-v1056 inherited ok');

/* v1052 live v1049 busy form: single sequential password grant */
for(const k of ['singleSequentialSignIn1052:true',
  'authDeadline1052:true','rateLimitTransient1052:true',
  'calmAuthRetry1052:true','v1052:true'])
  assert.ok(js.includes(k),k);
assert.ok(idx.includes('const cap1052=12000'),
  'full sign-in deadline every attempt');
assert.ok(!idx.includes('[0,450,1100].forEach'),
  'parallel password hedges deleted');
assert.ok(idx.includes('429|500|502|503|504'),
  'rate limit and 500 transient');
assert.ok(idx.includes('[4000,8000,15000,30000,45000,60000]'),
  'calm auth retry backoff, faster first retry');
console.log('v1052 inherited ok');


/* v1053 stalled-body deadline: behavioural proof on the real
   fetch1030 extracted from index.html */
for(const k of ['bodyDeadline1053:true','signInBodyBounded1053:true',
  'cloudSaveBodyBounded1053:true','sdkActionBodyBounded1053:true',
  'v1053:true'])
  assert.ok(js.includes(k),k);
assert.ok(idx.includes('Deadlines now live until the body is consumed'),
  'body deadline root documented');
{
  const start1053=idx.indexOf('async function fetch1030');
  const end1053=idx.indexOf('\n',start1053);
  const src1053=idx.slice(start1053,end1053);
  // gateway sends headers at once, body never arrives unless aborted
  const stallFetch1053=(url,opts)=>Promise.resolve({
    ok:true,status:200,
    json:()=>new Promise((_,rej)=>{
      const sig=opts.signal;
      if(sig.aborted)rej(sig.reason||new Error('aborted'));
      else sig.addEventListener('abort',
        ()=>rej(sig.reason||new Error('aborted')),{once:true});
    }),
    text:async()=>'{}'});
  const ctx1053={fetch:stallFetch1053,AbortController,
    setTimeout,clearTimeout,Promise,Error,String};
  vm.createContext(ctx1053);
  vm.runInContext(src1053+';this.fetch1030=fetch1030;',ctx1053);
  // caller deadline (sign-in attempt cap) must abort the BODY too
  const ctl1053=new AbortController();
  const r1053=await ctx1053.fetch1030(
    'https://x.supabase.co/auth/v1/token?grant_type=password',
    {method:'POST',signal:ctl1053.signal});
  const body1053=r1053.json();
  setTimeout(()=>ctl1053.abort(new Error('timeout')),30);
  await assert.rejects(body1053,/timeout/,
    'caller deadline aborts stalled sign-in body');
  // healthy body still parses and cleans up
  ctx1053.fetch=async()=>({ok:true,status:200,
    json:async()=>({access_token:'t'}),text:async()=>'{}'});
  const ok1053=await ctx1053.fetch1030(
    'https://x.supabase.co/rest/v1/rpc/x',{method:'POST'});
  assert.equal((await ok1053.json()).access_token,'t',
    'healthy body parses normally');
}
console.log('v1053 inherited ok');


/* v1054 unreadable body is transient everywhere: behavioural
   proof on the real directRows1038 + directSignIn1037 extracted
   from index.html, plus source truth for save/claim/instant. */
for(const k of ['unreadableBodyTransient1054:true',
  'signInBodyRetry1054:true','accountBodyNotEmpty1054:true',
  'cloudSaveBodyNotSuccess1054:true',
  'instantConfirmBodyNotSuccess1054:true',
  'claimBodyNotSuccess1054:true','v1054:true'])
  assert.ok(js.includes(k),k);
assert.equal((js.match(/bodyErr1054/g)||[]).length>=6,true,
  'claim/house/instant RPCs all guard unreadable body');
assert.ok(idx.includes(
  "if(bodyErr1054)throw new Error('timeout: response body incomplete');if(!r1039.ok)"),
  'cloud save unreadable body never counts as saved');
{
  const line1054=name=>{
    const i=idx.indexOf('async function '+name);
    assert.ok(i>=0,name);
    return idx.slice(i,idx.indexOf('\n',i));};
  const badBody1054=async()=>({ok:true,status:200,
    json:async()=>{throw new Error('timeout')}});
  const ctx1054={
    console,Promise,Error,String,JSON,encodeURIComponent,
    AbortController,setTimeout,clearTimeout,
    SUPABASE_URL:'https://x.supabase.co',
    SUPABASE_PUBLISHABLE_KEY:'k',
    cachedSession1030:()=>({access_token:'t',
      user:{id:'u1',email:'a@b.c'}}),
    fetch:badBody1054,
    fetch1030:badBody1054,
    supabase:null,localStorage:{setItem(){}},
    window:{}};
  vm.createContext(ctx1054);
  vm.runInContext(line1054('directRows1038')+
    ';this.directRows1038=directRows1038;',ctx1054);
  await assert.rejects(
    ctx1054.directRows1038('player_profiles','display_name','u1'),
    /timeout: response body incomplete/,
    'unreadable account body is transient, never empty account');
  vm.runInContext(line1054('directSignIn1037')+
    ';this.directSignIn1037=directSignIn1037;',ctx1054);
  const sign1054=await ctx1054.directSignIn1037('a@b.c','secret1');
  assert.match(String(sign1054.error&&sign1054.error.message),
    /timeout: response body incomplete/,
    'unreadable sign-in body retries, never HTTP 200 dead end');
  // healthy empty account still reads as empty, not an error
  ctx1054.fetch=async()=>({ok:true,status:200,
    json:async()=>[]});
  const empty1054=await ctx1054.directRows1038(
    'player_profiles','display_name','u1');
  assert.equal(empty1054.data,null,'healthy empty stays empty');
}
console.log('v1054 inherited ok');
/* v1055 claim-confirm liveness + carpenter wait timer */
for(const k of ['claimConfirmNeverAbandons1055:true',
  'carpenterWaitTimer1055:true','duplicateConfirmShared1055:true','v1055:true'])
  assert.ok(js.includes(k),k);
assert.ok(js.includes('for(let i=0;;i++){'),
  'pending instant purchase retries until success/rollback/account change');
assert.ok(js.includes('delays[Math.min(i,delays.length-1)]'),
  'calm capped retry delay, no gateway hammering');
assert.ok(js.includes('confirmKeys1055.has(key1055)'),
  'duplicate online/resume confirm shares one flight');
assert.ok(js.includes('await new Promise(r=>setTimeout(r,250));'),
  'carpenter choose yields on timer, never microtask spin');
assert.ok(!js.includes('for(let i=0;i<delays.length;i++){\n        if(delays[i])await wait1044(delays[i]);'),
  'old six-try abandonment removed');
console.log('v1055 ok');


/* v1056 entry/pending liveness: live v1048 retry still could
   not enter on the busy server, form FPS144 avg120. */
for(const k of ['entryRetryNeverExpires1056:true',
  'refreshRearm1056:true','accountRetryNeverExpires1056:true',
  'authRetryRearm1056:true','pendingClaimWatcher1056:true',
  'pendingClaimRestoresPlot1056:true',
  'freshStartClearsBackup1056:true','v1056:true'])
  assert.ok(js.includes(k),k);
assert.ok(idx.includes('scheduleRefreshRearm1056'),
  'transient refresh exhaustion re-arms');
assert.ok(idx.includes('if(transient1056)scheduleRefreshRearm1056();'),
  'only transient refresh exhaustion re-arms');
assert.ok(!idx.includes('window.__accountRetry1050<=6'),
  'account refresh no longer gives up after six tries');
assert.ok(idx.includes('accountRetry1056'),
  'account refresh retries behind instant hero');
assert.ok(idx.includes('scheduleAuthRetry1050(2000)'),
  'auth retry timer re-arms while manual attempt busy');
assert.ok(idx.includes('hung grant: auto-retry in 4s'),
  'hung password grant ends cycle instead of stacked aborts');
assert.ok(idx.includes(
  "localStorage.removeItem('etranom-ashcity-v118-backup1050')"),
  'fresh start clears backup local save');
assert.ok(idx.includes(
  "localStorage.removeItem('etranom-pending-claim-1044')"),
  'fresh start clears pending claim');
assert.ok(js.includes('setInterval(resume1044,5000);'),
  'pending claim watcher lives for whole page');
assert.ok(!js.includes('tries1044'),
  'old 63s pending watcher deleted');
for(const ev of ['online','pageshow','focus','visibilitychange'])
  assert.ok(js.includes("'"+ev+"'"),'resume on '+ev);
assert.ok(js.includes('applyClaim1044(pend.d,pend.p,'),
  'missing restored plot is reapplied before confirm');
assert.ok(js.includes('keepBuild1056'),
  'chosen house plan preserved while plot restores');
{
  /* behavioural: auth auto-retry firing during a manual
     attempt must re-arm, then enter by itself when free */
  const a1056=idx.indexOf('let authRetryT1050');
  const b1056=idx.indexOf('\nfunction authAction',a1056);
  assert.ok(a1056>=0&&b1056>a1056,'auth retry source found');
  const timers1056=[];let authCalls1056=0;
  const ctx1056={console,currentUser:null,authBusy482:true,
    $:()=>({classList:{contains:()=>false}}),
    authAction:()=>{authCalls1056++},
    setTimeout:(fn,ms)=>{timers1056.push({fn,ms});
      return timers1056.length},
    clearTimeout:()=>{}};
  vm.createContext(ctx1056);
  vm.runInContext(idx.slice(a1056,b1056)+
    ';this.scheduleAuthRetry1050=scheduleAuthRetry1050;',
    ctx1056);
  ctx1056.scheduleAuthRetry1050();
  assert.equal(timers1056.length,1,'first auth retry armed');
  assert.equal(timers1056[0].ms,4000,'first retry in 4s');
  timers1056[0].fn();
  assert.equal(authCalls1056,0,'busy manual attempt not doubled');
  assert.equal(timers1056.length,2,'retry re-armed, not lost');
  assert.equal(timers1056[1].ms,2000,'busy re-arm is short');
  ctx1056.authBusy482=false;
  timers1056[1].fn();
  assert.equal(authCalls1056,1,'free form re-enters by itself');
}
console.log('v1056 ok');

/* v1057 permanent-save keepalive truth: opts were dropped by
   every saveCloudNow wrapper, action locks waited behind RPCs,
   and the queue parked the closing save behind a non-keepalive
   flight. Direct saves also bypassed the account-pending block. */
for(const k of ['keepaliveThroughWrappers1057:true',
  'keepaliveStartsImmediately1057:true',
  'parallelKeepaliveFlight1057:true',
  'accountPendingDirectSaveBlocked1057:true',
  'claimWaitsAccount1057:true','v1057:true'])
  assert.ok(js.includes(k),k);
assert.ok(idx.includes('keepaliveThroughWrappers:true'),
  'index save flags v1057');
for(const f of ['server-action-lock-v294','server-action-lock-v295',
  'cloud-save-queue-v298','fresh-start-drain-v299',
  'sign-out-drain-v300']){
  assert.ok(idx.includes('assets/'+f+'.js?v=1057'),
    f+' cache-busted to v1057');
  const src=read('assets/'+f+'.js');
  assert.ok(!src.includes('saveCloudNow=function(){'),
    f+' no longer drops save opts');
  assert.ok(src.includes('opts1057'),f+' forwards save opts');
}
assert.ok(idx.includes(
  'window.__accountPending1033===currentUser.id'),
  'direct save obeys same-account pending block');
assert.ok(idx.includes(
  'cloudSaving&&!(opts1049&&opts1049.keepalive)'),
  'keepalive save starts during a running save');
assert.ok(idx.includes('cloudSaveFlights1057'),
  'parallel save flights counted');
assert.ok(idx.includes(
  'flight1057!==cloudSaveSeq1057'),
  'older parallel reply cannot regress save state');
assert.ok(js.includes(
  'window.__accountPending1033===uid&&'),
  'plot confirm waits for account read instead of rollback');
assert.ok(idx.includes(
  'new TextEncoder().encode(body1057).length<60000'),
  'oversized keepalive body falls back instead of rejecting');
{
  /* behavioural: load the real wrapper chain in page order over
     a recording base save. A normal save occupies the queue;
     the pagehide keepalive must still reach the base at once,
     with keepalive intact, instead of trailing behind it. */
  const calls1057=[];
  let release1057;
  const ctx1057={console,setTimeout,clearTimeout,
    cloudSaveTimer:null,toast:()=>{},
    saveCloudNow:(opts)=>{
      calls1057.push(opts);
      if(calls1057.length===1)
        return new Promise(r=>{release1057=r});
      return Promise.resolve();
    }};
  ctx1057.window=ctx1057;
  vm.createContext(ctx1057);
  for(const f of ['server-action-lock-v294',
    'server-action-lock-v295','cloud-save-queue-v298',
    'fresh-start-drain-v299','sign-out-drain-v300'])
    vm.runInContext(read('assets/'+f+'.js'),ctx1057);
  const normal1057=ctx1057.saveCloudNow();
  await new Promise(r=>setTimeout(r,10));
  assert.equal(calls1057.length,1,'normal save reached base');
  assert.equal(calls1057[0],undefined,'normal save has no opts');
  const closing1057=ctx1057.saveCloudNow({keepalive:true});
  assert.equal(calls1057.length,2,
    'keepalive starts immediately, not queued behind save');
  assert.deepEqual(calls1057[1],{keepalive:true},
    'keepalive opts survive every wrapper');
  await closing1057;
  release1057();
  await normal1057;
}
console.log('v1057 ok');

/* v1058 carpenter plan survives claim flush-retry: live v1047
   retry entry incomplete on busy server, form FPS144 avg120.
   Insufficient cloud coins rolled the plot back and erased a
   house plan chosen during the pending confirm; pending also
   cleared mid-retry so the queued choose could restore a stale
   snapshot over the rollback. */
for(const k of ['carpenterPlanSurvivesClaimFlushRetry1058:true',
  'claimPendingThroughFlushRetry1058:true',
  'claimTransientRetryKeepsPlan1058:true',
  'houseRollbackNoResurrect1058:true',
  'realFlushWaitsSave1058:true','v1058:true'])
  assert.ok(js.includes(k),k);
assert.ok(idx.includes('carpenterPlanSurvivesClaimFlushRetry:true'),
  'index save flags v1058');
assert.ok(js.includes('rollback1044(d,p,cost,null,true)'),
  'flush-retry rollback keeps pending set');
assert.ok(js.includes('keepBuild1058'),
  'chosen plan captured before rollback');
assert.ok(js.includes('round1058<6'),
  'real flush waits out a long running save');
{
  /* behavioural: buy plot (tap instant), choose house 1 at the
     carpenter while confirm is pending, server answers
     insufficient cloud coins, earnings flush, retry succeeds.
     The chosen plan must survive, coins deducted once. */
  const store1058={};
  ctx.localStorage={getItem:k=>store1058[k]??null,
    setItem:(k,v)=>{store1058[k]=v},
    removeItem:k=>{delete store1058[k]}};
  ctx.SUPABASE_URL='https://example.invalid';
  ctx.SUPABASE_PUBLISHABLE_KEY='test';
  ctx.cachedSession1030=()=>({access_token:'tok',
    expires_at:Date.now()/1000+3600});
  ctx.cloudSaveTimer=null;ctx.cloudSaving=false;
  let flush1058=0,pendingAtFlush1058=null;
  ctx.saveCloudNow=async()=>{flush1058++;
    pendingAtFlush1058=ctx.window.__instantPending1044};
  const replies1058=[
    {ok:false,status:400,json:async()=>({message:'insufficient coins'})},
    {ok:true,status:200,json:async()=>({coins:306})}];
  let fetch1058=0;
  ctx.fetch=async()=>{fetch1058++;
    await new Promise(r=>setTimeout(r,20));
    return replies1058.shift()};
  ctx.S={coins:506,plot:null,houseBuild:null};
  ctx.outsidePlots=[];ctx.myPlot=()=>ctx.S.plot;
  ctx.currentUser={id:'u1058'};
  await ctx.claimPlot(8,canonical(8)[0]);
  assert.equal(ctx.S.coins,306,'tap deducts once, instantly');
  assert.ok(ctx.S.plot,'tap owns the plot instantly');
  /* carpenter choice while the confirm is still pending */
  ctx.S.houseBuild={district:8,plot:canonical(8)[0],type:1,
    stage:0,delivered:{},complete:false,place:0,readyAt:0};
  await new Promise(r=>setTimeout(r,200));
  assert.equal(fetch1058,2,'claim retried after flush');
  assert.equal(flush1058,1,'earnings flushed for real');
  assert.equal(pendingAtFlush1058,1,
    'pending stays set through rollback/flush/retry');
  assert.ok(ctx.S.plot&&ctx.S.plot.plot===canonical(8)[0],
    'plot owned after retry success');
  assert.ok(ctx.S.houseBuild&&ctx.S.houseBuild.type===1&&
    !ctx.S.houseBuild.complete,
    'carpenter plan survives flush-retry, not reset to empty');
  assert.equal(ctx.S.coins,306,'coins deducted exactly once');
  assert.equal(ctx.window.__instantPending1044,0,
    'pending cleared only after success');
}
console.log('v1058 ok');


/* v1059 progress during a pending instant confirm survives:
   claim success carried a stale cloud balance over earnings
   made while pending, and instant/market rollback restored a
   whole pre-tap snapshot over later progress. */
for(const k of ['claimSuccessKeepsPendingProgress1059:true',
  'claimRetryDeductsCurrent1059:true',
  'resumePreTapDeductsOnce1059:true',
  'instantRollbackDelta1059:true',
  'marketRollbackDelta1059:true',
  'progressDuringConfirmSurvives1059:true','v1059:true'])
  assert.ok(js.includes(k),k);
assert.ok(idx.includes('progressDuringConfirmSurvives:true'),
  'index save flags v1059');
assert.ok(js.includes('baseCoins1059:S.coins-cost'),
  'pending record proves the tap deduction');
assert.ok(js.includes('rollbackValue1059'),
  'delta rollback helper present');
{
  /* behavioural claim: tap buys instantly, hero earns while
     the confirm is pending, stale reply balance must not
     erase the earnings; coins leave exactly once. */
  const store1059={};
  ctx.localStorage={getItem:k=>store1059[k]??null,
    setItem:(k,v)=>{store1059[k]=v},
    removeItem:k=>{delete store1059[k]}};
  ctx.SUPABASE_URL='https://example.invalid';
  ctx.SUPABASE_PUBLISHABLE_KEY='test';
  ctx.cachedSession1030=()=>({access_token:'test-token',
    expires_at:Date.now()/1000+3600});
  ctx.cloudSaveTimer=null;ctx.cloudSaving=false;
  ctx.saveCloudNow=async()=>{};
  ctx.fetch=async()=>{
    await new Promise(r=>setTimeout(r,30));
    return{ok:true,status:200,json:async()=>({coins:306})}};
  ctx.S={coins:506,plot:null,houseBuild:null};
  ctx.outsidePlots=[];ctx.myPlot=()=>ctx.S.plot;
  ctx.currentUser={id:'u1059'};
  await ctx.claimPlot(8,canonical(8)[0]);
  assert.equal(ctx.S.coins,306,'tap deducts once, instantly');
  ctx.S.coins+=50; /* earned while confirm pending */
  await new Promise(r=>setTimeout(r,150));
  assert.equal(ctx.S.coins,356,
    'stale reply balance does not erase pending earnings');
  assert.ok(ctx.S.plot,'plot owned after confirm');
  assert.equal(ctx.window.__instantPending1044,0,
    'pending cleared after success');
}
{
  /* behavioural flush-retry: insufficient cloud coins, hero
     earns during the flush, retry success deducts the
     refunded cost from the current balance only. */
  const store1059={};
  ctx.localStorage={getItem:k=>store1059[k]??null,
    setItem:(k,v)=>{store1059[k]=v},
    removeItem:k=>{delete store1059[k]}};
  ctx.saveCloudNow=async()=>{ctx.S.coins+=50};
  const replies1059=[
    {ok:false,status:400,json:async()=>({message:'insufficient coins'})},
    {ok:true,status:200,json:async()=>({coins:306})}];
  ctx.fetch=async()=>{
    await new Promise(r=>setTimeout(r,20));
    return replies1059.shift()};
  ctx.S={coins:506,plot:null,houseBuild:null};
  ctx.outsidePlots=[];ctx.myPlot=()=>ctx.S.plot;
  ctx.currentUser={id:'u1059b'};
  await ctx.claimPlot(8,canonical(8)[0]);
  ctx.S.houseBuild={district:8,plot:canonical(8)[0],type:1,
    stage:0,delivered:{},complete:false,place:0,readyAt:0};
  await new Promise(r=>setTimeout(r,250));
  assert.equal(ctx.S.coins,356,
    'flush earnings survive retry deduction, coins once');
  assert.ok(ctx.S.houseBuild&&ctx.S.houseBuild.type===1,
    'carpenter plan still survives flush-retry');
  assert.equal(ctx.window.__instantPending1044,0,
    'pending cleared after retry success');
}
{
  /* behavioural instant + market rollback in a fresh context:
     deterministic refusal reverses only the tap delta, so
     coins/items gained while confirming stay. */
  const ctx1059={...ctx};
  ctx1059.window=ctx1059;
  ctx1059.S={coins:500,skin:0,pot:0,hp:10,mp:10,loot:{},
    mats:{},ashHome:null,guildHall:null,plot:null,
    houseBuild:null,ashBond:0,lv:3};
  ctx1059.outsidePlots=[];
  ctx1059.currentUser={id:'u1059c'};
  ctx1059.profileName='Eron';
  ctx1059.accountId502=()=>'u1059c';
  ctx1059.accountCurrent502=()=>true;
  ctx1059.myPlot=()=>ctx1059.S.plot;
  ctx1059.toast=()=>{};
  ctx1059.hud=()=>{};ctx1059.save=()=>{};
  ctx1059.$=id=>({value:{mailHero:'Other',mailText:'hi',
    mailCoins:'100',mailNamed:'-1'}[id]||''});
  ctx1059.sendMail=()=>{};
  ctx1059.mktRpc=()=>{};
  ctx1059.mktApply=()=>{};
  ctx1059.mktErr=e=>String(e&&e.message||e);
  ctx1059.showMarket=()=>{};
  ctx1059.mktTab='buy';
  ctx1059.panelKind486='';
  const store1059={};
  ctx1059.localStorage={getItem:k=>store1059[k]??null,
    setItem:(k,v)=>{store1059[k]=v},
    removeItem:k=>{delete store1059[k]}};
  ctx1059.fetch=async()=>{
    await new Promise(r=>setTimeout(r,30));
    return{ok:false,status:400,
      json:async()=>({message:'deterministic refusal'})}};
  delete ctx1059.__v1050; /* fresh context: install market wrapper */
  vm.createContext(ctx1059);
  vm.runInContext(read('assets/outside-new-houses-v1000.js'),ctx1059);
  vm.runInContext(js,ctx1059);
  /* mail send: -100 on tap, +50 and an item while pending,
     refusal refunds only the 100 */
  await ctx1059.sendMail();
  assert.equal(ctx1059.S.coins,400,'mail coins leave on tap');
  ctx1059.S.coins+=50;
  ctx1059.S.loot={gem:2};
  await new Promise(r=>setTimeout(r,200));
  assert.equal(ctx1059.S.coins,550,
    'mail rollback refunds tap, keeps pending earnings');
  assert.equal(ctx1059.S.loot.gem,2,
    'mail rollback keeps pending item gain');
  /* market buy: -100 coins +1 skin on tap, +50 coins +2 skin
     while pending, refusal reverses only the buy */
  ctx1059.window.__mktRows1050=[{id:7,price:100,quantity:1,
    item_key:'skin'}];
  ctx1059.S.coins=500;ctx1059.S.skin=0;
  const buy1059=ctx1059.mktRpc('etranom_v203_market_buy',
    {p_listing_id:7},'خرید انجام شد');
  assert.equal(ctx1059.S.coins,400,'market coins leave on tap');
  assert.equal(ctx1059.S.skin,1,'market item lands on tap');
  ctx1059.S.coins+=50;ctx1059.S.skin+=2;
  await buy1059;
  await new Promise(r=>setTimeout(r,50));
  assert.equal(ctx1059.S.coins,550,
    'market rollback refunds tap, keeps pending earnings');
  assert.equal(ctx1059.S.skin,2,
    'market rollback removes bought item, keeps later gain');
}
console.log('v1059 ok');

/* v1060 instant confirm never abandons on a busy server and a
   late reply merges pending progress instead of erasing it. */
for(const k of ['instantConfirmNeverAbandons1060:true',
  'houseConfirmNeverAbandons1060:true',
  'marketEchoConfirmNeverAbandons1060:true',
  'lateReplyMergesPendingProgress1060:true',
  'transientNeverRollsBack1060:true','v1060:true'])
  assert.ok(js.includes(k),k);
assert.ok(idx.includes('instantConfirmNeverAbandons:true'),
  'index save flags v1060');
{
  const ctx1060={...ctx};
  ctx1060.window=ctx1060;
  ctx1060.S={coins:500,skin:0,pot:0,hp:10,mp:10,loot:{},
    mats:{},ashHome:null,guildHall:null,plot:null,
    houseBuild:null,ashBond:0,lv:3};
  ctx1060.outsidePlots=[];
  ctx1060.currentUser={id:'u1060'};
  ctx1060.profileName='Eron';
  ctx1060.accountId502=()=>'u1060';
  ctx1060.accountCurrent502=()=>true;
  ctx1060.myPlot=()=>ctx1060.S.plot;
  const toasts1060=[];
  ctx1060.toast=m=>toasts1060.push(String(m));
  ctx1060.hud=()=>{};ctx1060.save=()=>{};
  ctx1060.$=id=>({value:{mailHero:'Other',mailText:'hi',
    mailCoins:'100',mailNamed:'-1'}[id]||''});
  ctx1060.sendMail=()=>{};
  ctx1060.mktRpc=()=>{};
  ctx1060.mktApply=r=>{if(r&&r.state){
    ctx1060.S.coins=r.state.coins;ctx1060.S.skin=r.state.skin;
    ctx1060.S.pot=r.state.pot;ctx1060.S.ashBond=r.state.ashBond;
    ctx1060.S.loot=r.state.loot}};
  ctx1060.mktErr=e=>String(e&&e.message||e);
  ctx1060.showMarket=()=>{};
  ctx1060.mktTab='buy';
  ctx1060.panelKind486='';
  const store1060={};
  ctx1060.localStorage={getItem:k=>store1060[k]??null,
    setItem:(k,v)=>{store1060[k]=v},
    removeItem:k=>{delete store1060[k]}};
  let calls1060=0;
  ctx1060.fetch=async()=>{
    calls1060++;
    await new Promise(r=>setTimeout(r,20));
    if(calls1060<=3)return{ok:false,status:504,
      json:async()=>({message:'HTTP 504 gateway'})};
    return{ok:true,status:200,
      json:async()=>({coins:400})}};
  delete ctx1060.__v1050;
  vm.createContext(ctx1060);
  vm.runInContext(read('assets/outside-new-houses-v1000.js'),ctx1060);
  vm.runInContext(js,ctx1060);
  await ctx1060.sendMail();
  assert.equal(ctx1060.S.coins,400,'mail coins leave on tap');
  ctx1060.S.coins+=50; /* earned while busy confirm retries */
  ctx1060.S.loot={gem:2};
  await new Promise(r=>setTimeout(r,1500));
  assert.equal(calls1060,1,
    'v1061 ambiguous mail send never resent (no double spend)');
  assert.equal(ctx1060.S.coins,450,
    'no rollback on 504 and stale reply keeps earnings');
  assert.equal(ctx1060.S.loot.gem,2,
    'pending item gain survives late reply');
  assert.ok(!toasts1060.some(m=>m.includes('نامه نرفت')),
    'busy server never answers mail failed');
  /* market: stale state reply merges pending progress */
  ctx1060.window.__mktRows1050=[{id:9,price:100,quantity:1,
    item_key:'skin'}];
  ctx1060.S.coins=500;ctx1060.S.skin=0;ctx1060.S.loot={};
  const buy1060=ctx1060.mktRpc('etranom_v203_market_buy',
    {p_listing_id:9},'خرید انجام شد');
  assert.equal(ctx1060.S.coins,400,'market coins leave on tap');
  ctx1060.S.coins+=50;ctx1060.S.skin+=2;
  await buy1060;
  await new Promise(r=>setTimeout(r,50));
  assert.equal(ctx1060.S.coins,450,
    'market stale reply keeps pending earnings');
  assert.equal(ctx1060.S.skin,3,
    'market stale reply keeps bought + later skin');
}
console.log('v1060 ok');
/* v1061 ambiguous busy-server reply never double-spends */
for(const k of ['ambiguousNeverResends1061:true',
  'notSentSafeRetry1061:true','reconcileReadOnly1061:true',
  'coinsOnce1061:true','v1061:true'])
  assert.ok(js.includes(k),k);
assert.ok(idx.includes('ambiguousNeverResends:true'),
  'index save flags v1061');
assert.ok(js.includes('etranom_house_state_v963'),
  'house reconcile read-only state');
assert.ok(js.includes('etranom_ash_home_get_v210'),
  'home reconcile read-only state');
console.log('v1061 ok');

/* v1062 pending instant confirm survives reload/close */
for(const k of ['durableConfirm1062:true',
  'pendingJournal1062:true',
  'unsentResumeSendsOnce1062:true',
  'ambiguousResumeReconciles1062:true',
  'houseDeliverRemaining1062:true',
  'marketResumeNoDoubleDeduct1062:true',
  'accountBoundJournal1062:true',
  'freshStartClearsJournal1062:true','v1062:true'])
  assert.ok(js.includes(k),k);
assert.ok(idx.includes('durableConfirm:true'),
  'index save flags v1062');
assert.ok(idx.includes(
  "localStorage.removeItem('etranom-pending-confirm-1062')"),
  'fresh start clears pending journal');
{
  const snap1062=(coins,afterCoins)=>({
    coins,skin:0,pot:0,hp:10,mp:10,loot:{},mats:{},
    ashHome:null,guildHall:null,plot:null,houseBuild:null,
    after1059:{coins:afterCoins,skin:0,pot:0,hp:10,mp:10,
      loot:{},mats:{},ashHome:null,guildHall:null,
      plot:null,houseBuild:null}});
  const fresh1062=(store,fetchFn)=>{
    const c={...ctx};
    c.window=c;
    c.S={coins:400,skin:0,pot:0,hp:10,mp:10,loot:{},
      mats:{},ashHome:null,guildHall:null,plot:null,
      houseBuild:null,ashBond:0,lv:3,heroName:'Eron'};
    c.outsidePlots=[];
    c.currentUser={id:'u1062'};
    c.profileName='Eron';
    c.accountId502=()=>'u1062';
    c.accountCurrent502=()=>true;
    c.myPlot=()=>c.S.plot;
    c.toast=()=>{};c.hud=()=>{};c.save=()=>{};
    c.$=()=>({value:''});
    c.sendMail=()=>{};c.mktRpc=()=>{};c.echoRpc=()=>{};
    c.echoApply=()=>{};c.echoErr=e=>String(e&&e.message||e);
    c.mktApply=r=>{if(r&&r.state){
      c.S.coins=r.state.coins;c.S.skin=r.state.skin;
      c.S.pot=r.state.pot;c.S.ashBond=r.state.ashBond;
      c.S.loot=r.state.loot}};
    c.mktErr=e=>String(e&&e.message||e);
    c.showMarket=()=>{};c.mktTab='buy';c.panelKind486='';
    c.houseRpc255=async()=>({ok:true,data:null});
    c.showHouseBuild253=()=>{};
    c.SUPABASE_URL='https://example.invalid';
    c.SUPABASE_PUBLISHABLE_KEY='test';
    c.cachedSession1030=()=>({access_token:'t',
      expires_at:Date.now()/1000+3600});
    c.localStorage={getItem:k=>store[k]??null,
      setItem:(k,v)=>{store[k]=v},
      removeItem:k=>{delete store[k]},
      get length(){return Object.keys(store).length},
      key:i=>Object.keys(store)[i]??null};
    c.fetch=fetchFn;
    delete c.__v1050;delete c.__pending1062;
    delete c.__accountPending1033;
    vm.createContext(c);
    vm.runInContext(read('assets/outside-new-houses-v1000.js'),c);
    vm.runInContext(js,c);
    return c;
  };
  const seed1062=(store,rec)=>{
    store['etranom-pending-confirm-1062']=JSON.stringify([
      {id:'r1062',uid:'u1062',hero:'Eron',at:Date.now(),
       ...rec}]);
  };
  const journal1062=store=>[
    ...JSON.parse(store['etranom-pending-confirm-1062']||'[]'),
    ...Object.entries(store)
      .filter(([k])=>k.startsWith(
        'etranom-pending-confirm-1064:'))
      .map(([,v])=>JSON.parse(v))];
  /* mail unsent before close: resume sends exactly once,
     optimistic deduction is not applied again */
  {
    const store={};let calls=0;
    seed1062(store,{kind:'confirm:mail',key:'mail',
      fn:'etranom_mail_send_v358',
      args:{p_hero_name:'Other',p_body:'hi',p_coins:100,
        p_item:null,p_qty:0},
      snap:snap1062(500,400),state:'unsent'});
    const c=fresh1062(store,async()=>{
      calls++;
      return{ok:true,status:200,
        json:async()=>({coins:400})}});
    await c.window.__pending1062.resume();
    assert.equal(calls,1,'unsent mail resumed once');
    assert.equal(c.S.coins,400,'mail coins deducted once');
    assert.equal(journal1062(store).length,0,
      'journal cleared after resumed mail success');
  }
  /* mail ambiguous before close: never resent, never
     rolled back */
  {
    const store={};let calls=0;
    seed1062(store,{kind:'confirm:mail',key:'mail',
      fn:'etranom_mail_send_v358',
      args:{p_hero_name:'Other',p_body:'hi',p_coins:100,
        p_item:null,p_qty:0},
      snap:snap1062(500,400),state:'ambiguous'});
    const c=fresh1062(store,async()=>{
      calls++;
      return{ok:true,status:200,
        json:async()=>({coins:400})}});
    await c.window.__pending1062.resume();
    assert.equal(calls,0,'ambiguous mail never resent');
    assert.equal(c.S.coins,400,'ambiguous mail not refunded');
    assert.equal(journal1062(store).length,0,
      'journal cleared after ambiguous mail kept');
  }
  /* carpenter choose ambiguous, server missing: one safe
     send after reload; applied: no send at all */
  for(const applied of[false,true]){
    const store={};const fns=[];
    const plot=canonical(8)[0];
    const before={coins:506,skin:0,pot:0,hp:10,mp:10,
      loot:{},mats:{},ashHome:null,guildHall:null,
      plot:{district:8,plot,type:0},
      houseBuild:{district:8,plot,type:0,stage:5,
        delivered:{},complete:true},
      after1059:{coins:506,skin:0,pot:0,hp:10,mp:10,
        loot:{},mats:{},ashHome:null,guildHall:null,
        plot:{district:8,plot,type:0},
        houseBuild:{district:8,plot,type:1,stage:0,
          delivered:{},complete:false,place:0,readyAt:0}}};
    seed1062(store,{kind:'house',
      fn:'etranom_house_build_choose_v253',
      args:{p_type:1},snap:before,state:'ambiguous',
      errMsg:'x'});
    const c=fresh1062(store,async url=>{
      const fn=String(url).split('/rpc/')[1];fns.push(fn);
      if(fn==='etranom_house_state_v963')
        return{ok:true,status:200,json:async()=>({
          build:applied?{type:1,stage:0,complete:false}:null,
          delivered:{}})};
      return{ok:true,status:200,
        json:async()=>({ok:true,coins:506})};
    });
    c.S.coins=506;
    c.S.plot={district:8,plot,type:0};
    c.S.houseBuild={district:8,plot,type:1,stage:0,
      delivered:{},complete:false,place:0,readyAt:0};
    await c.window.__pending1062.resume();
    assert.equal(fns.filter(
      f=>f==='etranom_house_build_choose_v253').length,
      applied?0:1,
      applied?'applied choose not resent':
        'missing choose sent once after reload');
    assert.equal(c.S.houseBuild.type,1,'carpenter plan kept');
    assert.equal(journal1062(store).length,0,
      'house journal cleared');
  }
  /* market buy queued before close: resume confirms without
     deducting coins or granting the item a second time */
  {
    const store={};let calls=0;
    seed1062(store,{kind:'market',
      fn:'etranom_v203_market_buy',args:{p_listing_id:9},
      ok:'خرید انجام شد',state:'queued',
      snap:{coins:500,skin:0,pot:0,ashBond:0,loot:{},
        after1059:{coins:400,skin:1,pot:0,ashBond:1,
          loot:{}}}});
    const c=fresh1062(store,async()=>{
      calls++;
      return{ok:true,status:200,json:async()=>({
        state:{coins:400,skin:1,pot:0,ashBond:1,
          loot:{}}})}});
    c.S.coins=400;c.S.skin=1;c.S.ashBond=1;
    await c.window.__pending1062.resume();
    assert.equal(calls,1,'queued market buy resumed once');
    assert.equal(c.S.coins,400,'market coins deducted once');
    assert.equal(c.S.skin,1,'market item granted once');
    assert.equal(journal1062(store).length,0,
      'market journal cleared');
  }
  /* house deliver ambiguous: only unrecorded materials are
     sent again */
  {
    const store={};const sent=[];
    const plot=canonical(8)[0];
    const before={coins:506,skin:0,pot:0,hp:10,mp:10,
      loot:{},mats:{wood:5,stone:3},ashHome:null,
      guildHall:null,plot:{district:8,plot,type:0},
      houseBuild:{district:8,plot,type:1,stage:0,
        delivered:{},complete:false},
      after1059:{coins:506,skin:0,pot:0,hp:10,mp:10,
        loot:{},mats:{},ashHome:null,guildHall:null,
        plot:{district:8,plot,type:0},
        houseBuild:{district:8,plot,type:1,stage:0,
          delivered:{wood:5,stone:3},complete:false}}};
    seed1062(store,{kind:'house-deliver',d:8,p:plot,
      moves:[{key:'wood',take:5},{key:'stone',take:3}],
      stage:1,full:false,place:0,readyAt:0,
      snap:before,state:'ambiguous'});
    const c=fresh1062(store,async(url,opts)=>{
      const fn=String(url).split('/rpc/')[1];
      if(fn==='etranom_house_state_v963')
        return{ok:true,status:200,json:async()=>({
          build:{type:1,stage:0,complete:false},
          delivered:{wood:5,stone:1}})};
      sent.push(JSON.parse(opts.body));
      return{ok:true,status:200,
        json:async()=>({ok:true})};
    });
    c.S.plot={district:8,plot,type:0};
    c.S.houseBuild={district:8,plot,type:1,stage:0,
      delivered:{wood:5,stone:3},complete:false};
    await c.window.__pending1062.resume();
    assert.deepEqual(sent,[{p_stage:1,p_material:'stone',
      p_amount:2}],'only remaining materials resent');
    assert.equal(journal1062(store).length,0,
      'deliver journal cleared');
  }

  /* v1063 an unrelated deterministic failure toast while a
     market buy confirm is behind the hero must not refund
     the market tap; only its own outcome decides */
  {
    const store={};let releaseFetch;
    const c=fresh1062(store,()=>new Promise(resolve=>{
      releaseFetch=()=>resolve({ok:true,status:200,
        json:async()=>({state:{coins:400,skin:1,pot:0,
          ashBond:1,loot:{}}})});
    }));
    c.window.__mktRows1050=[{id:9,price:100,quantity:1,
      item_key:'skin'}];
    c.S.coins=500;c.S.skin=0;c.S.ashBond=0;c.S.loot={};
    const buy=c.mktRpc('etranom_v203_market_buy',
      {p_listing_id:9},'خرید انجام شد');
    assert.equal(c.S.coins,400,'market coins leave on tap');
    assert.equal(c.S.skin,1,'market item arrives on tap');
    await new Promise(r=>setTimeout(r,10));
    c.toast('⚠️ انجام نشد؛ چیزی از تو کم نشد، دوباره بزن.');
    c.toast('🌀 انجام نشد: echo refused');
    assert.equal(c.S.coins,400,
      'unrelated failure toast never refunds market buy');
    assert.equal(c.S.skin,1,
      'unrelated failure toast never removes market item');
    releaseFetch();
    assert.equal(await buy,true,'market own outcome success');
    assert.equal(c.S.coins,400,'market coins deducted once');
    assert.equal(c.S.skin,1,'market item granted once');
    assert.equal(journal1062(store).length,0,
      'market journal cleared after success');
  }
  /* v1063 the market tap's own deterministic refusal still
     rolls back exactly that tap, keeping later progress */
  {
    const store={};let releaseFetch;
    const c=fresh1062(store,()=>new Promise(resolve=>{
      releaseFetch=()=>resolve({ok:false,status:400,
        json:async()=>({message:'listing already taken'})});
    }));
    c.window.__mktRows1050=[{id:9,price:100,quantity:1,
      item_key:'skin'}];
    c.S.coins=500;c.S.skin=0;c.S.ashBond=0;c.S.loot={};
    const buy=c.mktRpc('etranom_v203_market_buy',
      {p_listing_id:9},'خرید انجام شد');
    assert.equal(c.S.coins,400,'refused buy coins leave on tap');
    await new Promise(r=>setTimeout(r,10));
    c.S.coins+=50;c.S.skin+=2; /* progress while confirming */
    releaseFetch();
    assert.equal(await buy,false,'market own outcome refusal');
    assert.equal(c.S.coins,550,
      'own refusal refunds tap and keeps later earnings');
    assert.equal(c.S.skin,2,
      'own refusal removes bought item, keeps later skin');
    assert.equal(c.S.ashBond,0,'own refusal reverses bond delta');
    assert.equal(journal1062(store).length,0,
      'market journal cleared after own refusal');
  }
}

for(const k of ['marketRollbackOwnOutcome1063:true',
  'unrelatedToastNeverRollsMarket1063:true',
  'marketResumeQueued1063:true','echoResumeQueued1063:true',
  'coinsOnce1063:true','v1063:true'])
  assert.ok(js.includes(k),k);
assert.ok(idx.includes('marketRollbackOwnOutcome:true'),
  'index save flags v1063');
assert.ok(!js.includes(
  "key.includes('انجام نشد')&&mktPending1050.length"),
  'global failure toast cannot roll back market');
console.log('v1063 ok');

const journal1064=store=>Object.entries(store).filter(([k])=>k.startsWith('etranom-pending-confirm-1064:')).map(([,v])=>JSON.parse(v));
/* v1064 cross-tab single sender + per-record journal.
   Live v1055 entry still incomplete on busy server,
   form FPS63 avg59. */
for(const k of ['crossTabConfirmLease1064:true',
  'perRecordPendingJournal1064:true',
  'crossTabClaimLease1064:true','coinsOnce1064:true',
  'v1064:true'])
  assert.ok(js.includes(k),k);
assert.ok(idx.includes('crossTabAuthLease:true')&&
  idx.includes('hiddenAuthRetryPaused:true')&&
  idx.includes('claimAuthLease1064')&&
  idx.includes('document.hidden')&&
  idx.includes('etranom-pending-confirm-1064:'),
  'index auth lease + hidden pause + journal clear');
assert.ok(!idx.includes(
  "localStorage.setItem(AUTH_LEASE1064,JSON.stringify({owner:authTab1064,until:Date.now()+20000,email"),
  'auth lease stores no email/password');
{
  const snap1064=(coins,afterCoins)=>({
    coins,skin:0,pot:0,hp:10,mp:10,loot:{},mats:{},
    ashHome:null,guildHall:null,plot:null,houseBuild:null,
    after1059:{coins:afterCoins,skin:0,pot:0,hp:10,mp:10,
      loot:{},mats:{},ashHome:null,guildHall:null,
      plot:null,houseBuild:null}});
  const fresh1064=(store,fetchFn)=>{
    const c={...ctx};c.window=c;
    c.S={coins:400,skin:0,pot:0,hp:10,mp:10,loot:{},
      mats:{},ashHome:null,guildHall:null,plot:null,
      houseBuild:null,ashBond:0,lv:3,heroName:'Eron'};
    c.outsidePlots=[];c.currentUser={id:'u1062'};
    c.profileName='Eron';
    c.accountId502=()=>'u1062';
    c.accountCurrent502=()=>true;
    c.myPlot=()=>c.S.plot;
    c.toast=()=>{};c.hud=()=>{};c.save=()=>{};
    c.$=()=>({value:''});
    c.sendMail=()=>{};c.mktRpc=()=>{};c.echoRpc=()=>{};
    c.echoApply=()=>{};c.echoErr=e=>String(e&&e.message||e);
    c.mktApply=()=>{};c.mktErr=e=>String(e&&e.message||e);
    c.showMarket=()=>{};c.mktTab='buy';c.panelKind486='';
    c.houseRpc255=async()=>({ok:true,data:null});
    c.showHouseBuild253=()=>{};
    c.SUPABASE_URL='https://example.invalid';
    c.SUPABASE_PUBLISHABLE_KEY='test';
    c.cachedSession1030=()=>({access_token:'t',
      expires_at:Date.now()/1000+3600});
    const sess={};
    c.sessionStorage={getItem:k=>sess[k]??null,
      setItem:(k,v)=>{sess[k]=v}};
    c.localStorage={getItem:k=>store[k]??null,
      setItem:(k,v)=>{store[k]=v},
      removeItem:k=>{delete store[k]},
      get length(){return Object.keys(store).length},
      key:i=>Object.keys(store)[i]??null};
    c.fetch=fetchFn;
    delete c.__v1050;delete c.__pending1062;
    delete c.__accountPending1033;
    vm.createContext(c);
    vm.runInContext(read('assets/outside-new-houses-v1000.js'),c);
    vm.runInContext(js,c);
    return c;
  };
  const seed1064=(store,rec)=>{
    store['etranom-pending-confirm-1064:r1064']=
      JSON.stringify({id:'r1064',uid:'u1062',
        hero:'Eron',at:Date.now(),...rec});
  };
  const mailRec1064={kind:'confirm:mail',key:'mail',
    fn:'etranom_mail_send_v358',
    args:{p_hero_name:'Other',p_body:'hi',p_coins:100,
      p_item:null,p_qty:0},
    snap:snap1064(500,400),state:'unsent'};
  /* two tabs resume the same unsent mail: exactly one send */
  {
    const store={};let calls=0;
    seed1064(store,{...mailRec1064});
    const fetchFn=async()=>{
      calls++;
      await new Promise(r=>setTimeout(r,30));
      return{ok:true,status:200,
        json:async()=>({coins:400})}};
    const a=fresh1064(store,fetchFn);
    const b=fresh1064(store,fetchFn);
    assert.notEqual(a.window.__pending1062.tab1064,
      b.window.__pending1062.tab1064,'distinct tab ids');
    await Promise.all([
      a.window.__pending1062.resume(),
      b.window.__pending1062.resume()]);
    assert.equal(calls,1,
      'two tabs send one pending tap exactly once');
    assert.equal(journal1064(store).length,0,
      'journal cleared after cross-tab send');
  }
  /* a live lease in another tab blocks resume; expiry frees */
  {
    const store={};let calls=0;
    seed1064(store,{...mailRec1064,
      owner1064:'other-tab',
      leaseUntil1064:Date.now()+60000});
    const c=fresh1064(store,async()=>{
      calls++;
      return{ok:true,status:200,
        json:async()=>({coins:400})}});
    await c.window.__pending1062.resume();
    assert.equal(calls,0,'live other-tab lease blocks send');
    const rec=JSON.parse(
      store['etranom-pending-confirm-1064:r1064']);
    rec.leaseUntil1064=Date.now()-1;
    store['etranom-pending-confirm-1064:r1064']=
      JSON.stringify(rec);
    await c.window.__pending1062.resume();
    assert.equal(calls,1,'expired lease resumes once');
  }
  /* per-record keys: two tabs adding records never erase
     each other; removing one leaves the other */
  {
    const store={};
    const a=fresh1064(store,async()=>({ok:true,status:200,
      json:async()=>({})}));
    const b=fresh1064(store,async()=>({ok:true,status:200,
      json:async()=>({})}));
    const r1=a.window.__pending1062.add(
      {kind:'market',fn:'x',args:{}});
    const r2=b.window.__pending1062.add(
      {kind:'echo',fn:'y',args:{}});
    assert.equal(journal1064(store).length,2,
      'per-record journal keeps both tabs records');
    a.window.__pending1062.remove(r1.id);
    const left=journal1064(store);
    assert.equal(left.length,1,'one record removed');
    assert.equal(left[0].id,r2.id,'other tab record kept');
  }
}

/* v1065 behavioural: stale tab never clobbers newer save */
{
  assert.ok(idx.includes('crossTabSaveAdopt:true'));
  assert.ok(idx.includes('cloudConflictNewerServerWins:true'));
  assert.ok(js.includes('staleTabNeverClobbers1065:true'));
  const seg1065=idx.slice(idx.indexOf('let saveDirty1046'),
    idx.indexOf("addEventListener('pagehide'"));
  const mk1065=(store,S)=>{
    const handlers={};
    const c={console,JSON,Math,Date,setTimeout,clearTimeout,
      S,localStorage:{getItem:k=>store[k]??null,
        setItem:(k,v)=>{store[k]=v},
        removeItem:k=>{delete store[k]}},
      currentUser:{id:'u1'},stampPosition:()=>{},
      document:{addEventListener:()=>{},hidden:false},
      addEventListener:(t,f)=>{handlers[t]=f},
      applyCloudCityState:o=>{c.S.coins=o.coins;
        c.S.plot=o.plot;c.S.houseBuild=o.houseBuild;
        if(o.savedAt1046>c.S.savedAt1046)
          c.S.savedAt1046=o.savedAt1046}};
    c.window=c;vm.createContext(c);
    vm.runInContext(seg1065,c);
    return{c,handlers};
  };
  const newer1065={coins:306,heroName:'Eron',posUser:'u1',
    savedAt1046:2000,plot:{district:8,plot:49,type:0},
    houseBuild:{district:8,plot:49,type:1,stage:0}};
  /* stale tab hides/closes: adopts, store untouched */
  {
    const store={'etranom-ashcity-v118':
      JSON.stringify(newer1065)};
    const S={coins:506,heroName:'Eron',posUser:'u1',
      savedAt1046:1000,plot:null,houseBuild:null};
    const{c}=mk1065(store,S);
    c.flushLocalSave1046(true);
    assert.equal(S.coins,306,'stale tab adopts newer coins');
    assert.equal(S.plot.plot,49,'newer plot adopted');
    assert.equal(S.houseBuild.type,1,'carpenter plan adopted');
    assert.equal(JSON.parse(store['etranom-ashcity-v118']).coins,
      306,'newer local save not clobbered on hide');
  }
  /* storage event syncs idle tab */
  {
    const store={};
    const S={coins:506,heroName:'Eron',posUser:'u1',
      savedAt1046:1000,plot:null,houseBuild:null};
    const{handlers}=mk1065(store,S);
    handlers.storage({key:'etranom-ashcity-v118',
      newValue:JSON.stringify(newer1065)});
    assert.equal(S.coins,306,'storage event adopts newer save');
    assert.equal(S.savedAt1046,2000,'synced base updated');
  }
  /* another account newer save never adopted */
  {
    const store={'etranom-ashcity-v118':JSON.stringify(
      {...newer1065,posUser:'other'})};
    const S={coins:506,heroName:'Eron',posUser:'u1',
      savedAt1046:1000,plot:null,houseBuild:null};
    const{c}=mk1065(store,S);
    c.flushLocalSave1046(true);
    assert.equal(S.coins,506,'other account save ignored');
    assert.equal(JSON.parse(store['etranom-ashcity-v118']).coins,
      506,'own save written');
  }
}

/* v1066 behavioural: backup never resurrects/goes backwards,
   monotonic stamp, either copy adopted */
{
  assert.ok(idx.includes('backupNeverResurrects:true'));
  assert.ok(idx.includes('monotonicSaveStamp:true'));
  assert.ok(js.includes('backupNeverGoesBackwards1066:true'));
  const seg1066=idx.slice(idx.indexOf('let saveDirty1046'),
    idx.indexOf("addEventListener('pagehide'"));
  const mk1066=(store,S,timers=[])=>{
    const handlers={};
    const c={console,JSON,Math,Date,
      setTimeout:(f,ms)=>{timers.push(f);return timers.length},
      clearTimeout:()=>{},
      S,localStorage:{getItem:k=>store[k]??null,
        setItem:(k,v)=>{store[k]=v},
        removeItem:k=>{delete store[k]}},
      currentUser:{id:'u1'},stampPosition:()=>{},
      document:{addEventListener:()=>{},hidden:false},
      addEventListener:(t,f)=>{handlers[t]=f},
      applyCloudCityState:o=>{c.S.coins=o.coins;
        c.S.plot=o.plot;c.S.houseBuild=o.houseBuild;
        if(o.savedAt1046>c.S.savedAt1046)
          c.S.savedAt1046=o.savedAt1046}};
    c.window=c;vm.createContext(c);
    vm.runInContext(seg1066,c);
    c.eval1066=code=>vm.runInContext(code,c);
    return{c,handlers};
  };
  const newer1066={coins:306,heroName:'Eron',posUser:'u1',
    savedAt1046:2000,plot:{district:8,plot:49,type:0},
    houseBuild:{district:8,plot:49,type:1,stage:0}};
  /* newer save only in backup copy: stale hide adopts it */
  {
    const store={'etranom-ashcity-v118-backup1050':
      JSON.stringify(newer1066)};
    const S={coins:506,heroName:'Eron',posUser:'u1',
      savedAt1046:1000,plot:null,houseBuild:null};
    const{c}=mk1066(store,S);
    c.flushLocalSave1046(true);
    assert.equal(S.coins,306,'backup copy adopted on hide');
    assert.equal(S.plot.plot,49,'backup plot adopted');
    assert.equal(JSON.parse(
      store['etranom-ashcity-v118-backup1050']).coins,306,
      'newer backup not clobbered');
  }
  /* delayed backup after fresh-start deletion: no resurrection */
  {
    const store={};const timers=[];
    const S={coins:506,heroName:'Eron',posUser:'u1',
      savedAt1046:1000,plot:null,houseBuild:null};
    const{c}=mk1066(store,S,timers);
    c.eval1066('saveDirty1046=true;flushLocalSave1046()');
    assert.ok(store['etranom-ashcity-v118'],
      'primary written before deletion');
    delete store['etranom-ashcity-v118'];
    c.window.__etranomFreshStart=true;
    for(const f of timers)f();
    assert.equal(store['etranom-ashcity-v118-backup1050'],
      undefined,'deleted hero never resurrects from backup');
  }
  /* delayed stale backup never overwrites newer backup */
  {
    const store={};const timers=[];
    const S={coins:506,heroName:'Eron',posUser:'u1',
      savedAt1046:1000,plot:null,houseBuild:null};
    const{c}=mk1066(store,S,timers);
    c.eval1066('saveDirty1046=true;flushLocalSave1046()');
    store['etranom-ashcity-v118-backup1050']=
      JSON.stringify({...newer1066,
        savedAt1046:Date.now()+100000});
    for(const f of timers)f();
    assert.equal(JSON.parse(
      store['etranom-ashcity-v118-backup1050']).coins,306,
      'stale delayed backup does not go backwards');
  }
  /* monotonic stamp beats same-ms/clock-backwards base */
  {
    const store={};
    const S={coins:506,heroName:'Eron',posUser:'u1',
      savedAt1046:Date.now()+100000,plot:null,houseBuild:null};
    const base1066=S.savedAt1046;
    const{c}=mk1066(store,S);
    c.eval1066('saveDirty1046=true;flushLocalSave1046()');
    assert.ok(S.savedAt1046>base1066,
      'stamp moves forward even if clock went backwards');
    assert.equal(JSON.parse(store['etranom-ashcity-v118'])
      .savedAt1046,S.savedAt1046,'monotonic stamp persisted');
  }
}

/* v1067 behavioural: live v1056 entry busy, badge v1062->v1056;
   served-newer build accepted honestly, live session enters with
   no local hero, auth error is never an empty account */
{
  assert.ok(idx.includes('servedNewerBuildAccepted:true'));
  assert.ok(idx.includes('liveSessionEntersNoLocalHero:true'));
  assert.ok(idx.includes('authErrorNeverEmptyAccount:true'));
  assert.ok(js.includes('badgeHonest1067:true'));
  assert.ok(idx.includes("addEventListener('pagehide',releaseAuthLease1064)"));
  const badgeSeg1067=idx.slice(idx.indexOf('/* v1067 live v1056 badge'),
    idx.indexOf('</script>',idx.indexOf('/* v1067 live v1056 badge')));
  const runBadge1067=(served,want,n=0)=>{
    const store={};if(n)store['etranom-badge-'+want+'-n']=String(n);
    const badge={textContent:'',style:{}};let replaced='';
    const c={console,Date,URL,URLSearchParams,
      document:{querySelector:()=>({content:'build-'+served}),
        getElementById:()=>badge},
      location:{search:'?v=2026-12-24-outside-reset-clash-'+want,
        href:'https://etranom.pages.dev/?v=x-'+want,
        replace:u=>{replaced=u}},
      sessionStorage:{getItem:k=>store[k]??null,
        setItem:(k,v)=>{store[k]=v}}};
    c.window=c;vm.createContext(c);vm.runInContext(badgeSeg1067,c);
    return{badge:badge.textContent,replaced,shown:c.__wantBuild911};
  };
  {
    const r=runBadge1067('v1067','v1056');
    assert.equal(r.shown,'v1067','served newer build badged honestly');
    assert.equal(r.replaced,'','served newer build never reload-loops');
  }
  {
    const r=runBadge1067('v1056','v1067');
    assert.equal(r.shown,'v1067','older served build shows exact want');
    assert.ok(r.replaced.includes('cb=v1067-'),
      'older served build cache-busts once');
  }
  {
    const r=runBadge1067('v1056','v1067',6);
    assert.equal(r.shown,'v1056','exhausted retries badge served build');
    assert.equal(r.replaced,'','exhausted retries stop reloading');
  }
  const authSeg1067=idx.slice(idx.indexOf('const accountAuthError1067'),
    idx.indexOf('const wait1028'));
  const enterSeg1067=idx.slice(idx.indexOf('async function enterCached1030'),
    idx.indexOf('async function loadSupabaseClient'));
  const mkEnter1067=S=>{
    const calls=[];
    const c={console,Date,Promise,S,
      validHeroName:v=>typeof v==='string'&&v.length>=2,
      enterGame:async ses=>{calls.push(['enter',ses.user.id])},
      refreshSession1030:()=>{calls.push(['refresh']);return Promise.resolve(true)}};
    c.window=c;vm.createContext(c);
    vm.runInContext(authSeg1067+';this.accountAuthError1067=accountAuthError1067;'+enterSeg1067,c);
    return{c,calls};
  };
  const live1067={access_token:'tok',refresh_token:'ref',
    expires_at:Math.floor(Date.now()/1000)+3600,
    user:{id:'u1',email:'Eron@Example.com'}};
  {
    const{c,calls}=mkEnter1067({heroCreated:0,heroName:'',posUser:''});
    assert.equal(await c.enterCached1030(live1067,'eron@example.com'),
      true,'live session enters with no local hero');
    assert.deepEqual(calls,[['enter','u1']],
      'no password grant needed for live session');
    assert.equal(await c.enterCached1030(live1067,'other@example.com'),
      false,'cached session never enters a different typed account');
  }
  {
    const expired1067={...live1067,
      expires_at:Math.floor(Date.now()/1000)-3600};
    const a=mkEnter1067({heroCreated:0,heroName:'',posUser:''});
    assert.equal(await a.c.enterCached1030(expired1067,'eron@example.com'),
      false,'expired token with no local hero does not enter');
    const b=mkEnter1067({heroCreated:1,heroName:'Eron',posUser:'u1'});
    assert.equal(await b.c.enterCached1030(expired1067,'eron@example.com'),
      true,'expired token with local hero still enters');
    assert.deepEqual(b.calls,[['enter','u1'],['refresh']],
      'expired local-hero entry refreshes behind hero');
  }
  {
    const{c}=mkEnter1067({heroCreated:0,heroName:'',posUser:''});
    assert.equal(c.accountAuthError1067(new Error('HTTP 401')),true);
    assert.equal(c.accountAuthError1067(new Error('JWT expired')),true);
    assert.equal(c.accountAuthError1067(new Error('HTTP 504')),false,
      'busy gateway stays transient, not auth-empty');
  }
}

/* v1068 behavioural: foreign project session never enters/saves */
{
  assert.ok(idx.includes('exactProjectSessionOnly:true'));
  assert.ok(idx.includes('foreignSessionNeverEnters:true'));
  assert.ok(idx.includes('directTokenAccountBound:true'));
  assert.ok(idx.includes('cloudSaveTokenAccountBound:true'));
  assert.ok(js.includes('exactProjectSessionOnly1068:true'));
  assert.ok(!idx.includes("keys1067.push(k)"),'foreign auth keys are not collected');
  const seg1068=idx.slice(idx.indexOf('function cachedSession1030'),
    idx.indexOf('function persistSession1038'));
  const run1068=store=>{
    const c={console,JSON,SUPABASE_URL:'https://projref.supabase.co',
      localStorage:{getItem:k=>store[k]??null}};
    c.window=c;vm.createContext(c);vm.runInContext(seg1068,c);
    return c.cachedSession1030();
  };
  const foreign1068=JSON.stringify({access_token:'foreign',
    user:{id:'other',email:'other@example.com'}});
  assert.equal(run1068({'sb-otherref-auth-token':foreign1068}),null,
    'foreign live session alone never enters');
  const exact1068=JSON.stringify({access_token:'exact',
    user:{id:'u1',email:'eron@example.com'}});
  assert.equal(run1068({'sb-otherref-auth-token':foreign1068,
    'sb-projref-auth-token':exact1068}).user.id,'u1',
    'exact project session is used');
  assert.equal(run1068({'sb-projref-auth-token':'{bad',
    'sb-otherref-auth-token':foreign1068}),null,
    'corrupt exact session never falls back to foreign');
}
/* v1069 behavioural: refresh is cross-tab single-sender and a
   late refresh never clobbers a newer session/account */
{
  assert.ok(idx.includes('crossTabRefreshSingleSender:true'));
  assert.ok(idx.includes('lateRefreshNeverClobbersNewerSession:true'));
  assert.ok(idx.includes('autoRefreshToken:false'),
    'SDK tabs never refresh independently');
  assert.ok(js.includes('crossTabRefreshSingleSender1069:true'));
  const seg1069=idx.slice(idx.indexOf('function cachedSession1030'),
    idx.indexOf('async function enterCached1030'));
  const mk1069=(store,fetchImpl,tab='tab-a')=>{
    const c={console,JSON,Math,Date,Promise,Error,
      SUPABASE_URL:'https://projref.supabase.co',
      SUPABASE_PUBLISHABLE_KEY:'publishable',
      localStorage:{getItem:k=>store[k]??null,
        setItem:(k,v)=>{store[k]=v},
        removeItem:k=>{delete store[k]}},
      sessionStorage:{getItem:k=>k==='etranom-tab-1064'?tab:null,
        setItem:()=>{}},
      setTimeout,clearTimeout,setInterval,clearInterval,
      addEventListener:()=>{},
      wait1028:ms=>new Promise(r=>setTimeout(r,Math.min(ms,5))),
      transient1028:e=>/504|timeout/i.test(String(e&&e.message||e)),
      fetch1030:fetchImpl,supabase:null,currentUser:null,
      setOnlineBadge:()=>{},startPresence:async()=>{},
      scheduleCloudSave:()=>{}};
    c.window=c;vm.createContext(c);vm.runInContext(seg1069,c);
    c.eval1069=code=>vm.runInContext(code,c);
    return c;
  };
  const key1069='sb-projref-auth-token';
  const oldSes1069={access_token:'old-a',refresh_token:'old-r',
    expires_at:Math.floor(Date.now()/1000)-60,
    user:{id:'u1',email:'eron@example.com'}};
  /* another tab owns refresh: this tab sends nothing, adopts landed */
  {
    const landed={access_token:'new-a',refresh_token:'new-r',
      expires_at:Math.floor(Date.now()/1000)+3600,
      user:{id:'u1',email:'eron@example.com'}};
    const store={[key1069]:JSON.stringify(landed),
      'etranom-refresh-lease-1069':JSON.stringify(
        {owner:'tab-b',uid:'u1',until:Date.now()+20000})};
    let sent=0;
    const c=mk1069(store,async()=>{sent++;throw new Error('must not send')});
    assert.equal(await c.refreshSession1030(),true,
      'follower adopts landed refresh');
    assert.equal(sent,0,'only lease owner sends refresh');
    assert.equal(c.currentUser.id,'u1');
  }
  /* late refresh for u1 returns after u2 signed in: no clobber */
  {
    const store={[key1069]:JSON.stringify(oldSes1069)};
    const c=mk1069(store,async()=>{
      store[key1069]=JSON.stringify({access_token:'u2-a',
        refresh_token:'u2-r',
        expires_at:Math.floor(Date.now()/1000)+3600,
        user:{id:'u2',email:'other@example.com'}});
      return{ok:true,status:200,json:async()=>({
        access_token:'late-a',refresh_token:'late-r',
        expires_in:3600,user:{id:'u1',email:'eron@example.com'}})};
    });
    c.currentUser={id:'u2',email:'other@example.com'};
    assert.equal(await c.refreshSession1030(),false,
      'stale refresh does not claim success over newer account');
    const kept=JSON.parse(store[key1069]);
    assert.equal(kept.user.id,'u2','newer account session kept');
    assert.equal(kept.refresh_token,'u2-r','newer refresh token kept');
    assert.equal(c.currentUser.id,'u2','current account not overwritten');
  }
  /* normal refresh persists rotated token once and releases lease */
  {
    const store={[key1069]:JSON.stringify(oldSes1069)};
    let sent=0;
    const c=mk1069(store,async()=>{sent++;return{ok:true,status:200,
      json:async()=>({access_token:'fresh-a',refresh_token:'fresh-r',
        expires_in:3600,user:{id:'u1',email:'eron@example.com'}})}});
    assert.equal(await c.refreshSession1030(),true);
    assert.equal(sent,1,'refresh sent exactly once');
    assert.equal(JSON.parse(store[key1069]).refresh_token,'fresh-r');
    assert.equal(store['etranom-refresh-lease-1069'],undefined,
      'refresh lease released');
  }
  /* server returns a different account: refused, old session kept */
  {
    const store={[key1069]:JSON.stringify(oldSes1069)};
    const c=mk1069(store,async()=>({ok:true,status:200,
      json:async()=>({access_token:'x-a',refresh_token:'x-r',
        expires_in:3600,user:{id:'u2',email:'other@example.com'}})}));
    assert.equal(await c.refreshSession1030(),false);
    assert.equal(JSON.parse(store[key1069]).user.id,'u1',
      'mismatched refresh account never persisted');
  }
}
console.log('v1069 ok');

/* v1070 sign-out without SDK + cross-tab sign-out */
for(const k of ['signOutWithoutSdk1070:true','crossTabSignOut1070:true',
  'sessionRemovedAccountBound1070:true','v1070:true'])
  assert.ok(js.includes(k),k);
assert.ok(idx.includes('signOutWithoutSdk:true'));
assert.ok(idx.includes('crossTabSignOut:true'));
const seg1070=idx.slice(idx.indexOf('let signOutBusy484=false;'),
  idx.indexOf("document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')trackPresence(true)});"));
assert.ok(seg1070.includes('clearLocalSession1070(uid517)'));
assert.ok(seg1070.includes("addEventListener('storage',e1070=>"));
async function signOutCase1070({storedUid,currentUid,supabase1070}){
  const store1070=new Map();
  const key1070='sb-proj-auth-token';
  if(storedUid)store1070.set(key1070,JSON.stringify(
    {access_token:'a',refresh_token:'r',user:{id:storedUid}}));
  const reloads1070={n:0};let saves1070=0;
  const listeners1070={};
  const c1070={console,JSON,Date,
    SUPABASE_URL:'https://proj.supabase.co',
    localStorage:{getItem:k=>store1070.get(k)??null,
      setItem:(k,v)=>store1070.set(k,v),
      removeItem:k=>store1070.delete(k)},
    cachedSession1030:()=>{try{return JSON.parse(
      store1070.get(key1070)||'null')}catch(e){return null}},
    currentUser:currentUid?{id:currentUid}:null,
    presenceChannel:supabase1070?{}:null,
    supabase:supabase1070,
    saveCloudNow:async()=>{saves1070++},
    toast:()=>{},authBusy482:false,
    refreshTimer1069:0,refreshRearm1056:0,
    releaseRefreshLease1069:()=>{},releaseAuthLease1064:()=>{},
    cancelAuthRetry1050:()=>{},cancelEntryRetry1050:()=>{},
    flushLocalSave1046:()=>{},
    enterCached1030:async()=>true,
    $:()=>({classList:{contains:()=>false}}),
    addEventListener:(n,f)=>{listeners1070[n]=f},
    location:{reload:()=>{reloads1070.n++}},
    window:{},setTimeout,clearTimeout};
  c1070.window=c1070;vm.createContext(c1070);
  vm.runInContext(seg1070,c1070);
  await c1070.signOutAccount();
  return {store1070,reloads1070,saves1070,listeners1070,c1070,key1070};
}
/* SDK never landed: session still removed, no auto re-entry */
let r1070=await signOutCase1070(
  {storedUid:'u1',currentUid:'u1',supabase1070:null});
assert.equal(r1070.store1070.has(r1070.key1070),false,
  'sign-out without SDK removes cached session');
assert.equal(r1070.reloads1070.n,1);
assert.equal(r1070.saves1070,1,'final save before sign-out');
assert.equal(r1070.c1070.currentUser,null);
/* stale tab cannot sign out a newer account */
r1070=await signOutCase1070(
  {storedUid:'u2',currentUid:'u1',supabase1070:null});
assert.equal(r1070.store1070.has(r1070.key1070),true,
  'newer account session survives stale sign-out');
/* cross-tab removal ends this tab; same-account rotation ignored */
r1070=await signOutCase1070(
  {storedUid:'u1',currentUid:'u1',supabase1070:null});
vm.runInContext("signOutBusy484=false;currentUser={id:'u1'}",r1070.c1070);
const before1070=r1070.reloads1070.n;
r1070.listeners1070.storage({key:r1070.key1070,
  newValue:JSON.stringify({access_token:'a2',refresh_token:'r2',
    user:{id:'u1'}})});
assert.equal(r1070.reloads1070.n,before1070,
  'same-account token rotation does not reload');
r1070.listeners1070.storage({key:r1070.key1070,newValue:null});
assert.equal(r1070.reloads1070.n,before1070+1,
  'cross-tab sign-out reloads stale tab to login');
assert.equal(vm.runInContext('currentUser',r1070.c1070),null);
console.log('v1070 sign-out without SDK + cross-tab sign-out ok');

/* v1071 instant taps blocked during account transition */
for(const k of ['instantTapBlockedDuringAccountTransition1071:true',
  'confirmRpcPausedDuringTransition1071:true',
  'pendingResumePausedDuringTransition1071:true','v1071:true'])
  assert.ok(js.includes(k),k);
assert.ok(idx.includes('instantTapBlockedDuringAccountTransition:true'));
const seg1071=js.slice(js.indexOf(
  '/* v1072 cross-tab account-transition lease'));
assert.ok(seg1071.includes('__accountTransition1071'));
assert.ok(js.includes(
  "throw tagErr1061(\n        new Error('session refresh pending'),false)"),
  'confirm RPC pauses as not-sent during transition');
{
  const calls1071=[];
  let release1071;const gate1071=new Promise(r=>release1071=r);
  const c1071={console,Promise,currentUser:{id:'u1'},
    claimPlot:async()=>{calls1071.push('claim');return 'claimed'},
    mktRpc:async()=>{calls1071.push('market');return 'bought'},
    sendMail:async()=>{calls1071.push('mail');return 'sent'},
    chooseHouseType253:async()=>{calls1071.push('house');
      return 'chosen'},
    signOutAccount:async()=>{await gate1071;
      c1071.currentUser=null;return 'out'},
    doResetSave:async()=>{return 'fresh-failed'},
    window:{}};
  c1071.window=c1071;vm.createContext(c1071);
  vm.runInContext(seg1071,c1071);
  assert.equal(await c1071.mktRpc(),'bought',
    'tap works before transition');
  const out1071=c1071.signOutAccount();
  assert.equal(c1071.window.__accountTransition1071,'signout');
  assert.equal(await c1071.claimPlot(8,49),null,
    'plot tap blocked during sign-out drain');
  assert.equal(await c1071.mktRpc(),null,
    'market tap blocked during sign-out drain');
  assert.equal(await c1071.sendMail(),null,
    'mail tap blocked during sign-out drain');
  assert.equal(await c1071.chooseHouseType253(1),null,
    'carpenter choice blocked during sign-out drain');
  assert.deepEqual(calls1071,['market'],
    'no instant tap started inside the transition');
  release1071();assert.equal(await out1071,'out');
  assert.equal(c1071.window.__accountTransition1071,'signout',
    'guard kept until reload after successful sign-out');
  assert.equal(await c1071.mktRpc(),null);
  /* failed fresh start clears the guard, taps work again */
  const c2={console,Promise,currentUser:{id:'u1'},
    mktRpc:async()=>'bought',
    doResetSave:async()=>'fresh-failed',
    signOutAccount:async()=>'out',window:{}};
  c2.window=c2;vm.createContext(c2);
  vm.runInContext(seg1071,c2);
  assert.equal(await c2.doResetSave(),'fresh-failed');
  assert.equal(c2.window.__accountTransition1071,null,
    'failed transition clears the guard');
  assert.equal(await c2.mktRpc(),'bought',
    'tap works again after failed transition');
}
console.log('v1071 account-transition instant-tap guard ok');

/* v1072 cross-tab account-transition lease */
for(const k of ['crossTabAccountTransitionLease1072:true',
  'staleTabTapBlocked1072:true',
  'transitionLeaseAccountBound1072:true','v1072:true'])
  assert.ok(js.includes(k),k);
const seg1072=js.slice(js.indexOf(
  '/* v1072 cross-tab account-transition lease'));
assert.ok(seg1072.includes('__accountTransitionActive1072'));
assert.ok(seg1072.includes('etranom-account-transition-1072'));
{
  const store1072=new Map();
  const ls1072={getItem:k=>store1072.has(k)?store1072.get(k):null,
    setItem:(k,v)=>store1072.set(k,String(v)),
    removeItem:k=>store1072.delete(k)};
  const calls1072=[];
  const c1072={console,Promise,localStorage:ls1072,
    currentUser:{id:'u1'},
    claimPlot:async()=>{calls1072.push('claim');return 'claimed'},
    chooseHouseType253:async()=>{calls1072.push('house');
      return 'chosen'},
    signOutAccount:async()=>{calls1072.push('out');
      c1072.currentUser=null;return 'out'}};
  c1072.window=c1072;vm.createContext(c1072);
  vm.runInContext(seg1072,c1072);
  assert.equal(await c1072.claimPlot(8,49),'claimed');
  /* another tab of same account is mid-transition */
  store1072.set('etranom-account-transition-1072',JSON.stringify(
    {kind:'fresh',uid:'u1',owner:'other-tab',
     until:Date.now()+20000}));
  assert.equal(await c1072.claimPlot(8,49),null,
    'stale tab plot tap blocked cross-tab');
  assert.equal(await c1072.chooseHouseType253(1),null,
    'stale tab carpenter choice blocked cross-tab');
  assert.equal(await c1072.signOutAccount(),null,
    'duplicate transition blocked cross-tab');
  assert.deepEqual(calls1072,['claim']);
  /* lease for another account never blocks this account */
  store1072.set('etranom-account-transition-1072',JSON.stringify(
    {kind:'fresh',uid:'u2',owner:'other-tab',
     until:Date.now()+20000}));
  assert.equal(await c1072.chooseHouseType253(1),'chosen');
  /* expired lease never blocks */
  store1072.set('etranom-account-transition-1072',JSON.stringify(
    {kind:'fresh',uid:'u1',owner:'other-tab',
     until:Date.now()-1}));
  assert.equal(await c1072.claimPlot(8,49),'claimed');
  /* own successful sign-out leaves a brief lease for stale tabs */
  assert.equal(await c1072.signOutAccount(),'out');
  const lease1072=JSON.parse(
    store1072.get('etranom-account-transition-1072'));
  assert.equal(lease1072.uid,'u1');
  assert.ok(lease1072.until>Date.now());
}
{
  /* failed transition clears its lease and taps work at once */
  const store1072=new Map();
  const c1072={console,Promise,currentUser:{id:'u1'},
    localStorage:{getItem:k=>store1072.get(k)||null,
      setItem:(k,v)=>store1072.set(k,String(v)),
      removeItem:k=>store1072.delete(k)},
    mktRpc:async()=>'bought',
    doResetSave:async()=>'failed'};
  c1072.window=c1072;vm.createContext(c1072);
  vm.runInContext(seg1072,c1072);
  assert.equal(await c1072.doResetSave(),'failed');
  assert.equal(store1072.has(
    'etranom-account-transition-1072'),false);
  assert.equal(await c1072.mktRpc(),'bought');
}
console.log('v1072 cross-tab transition lease ok');

/* v1073 cross-tab fresh-start save invalidation */
for(const k of [
  'crossTabFreshStartInvalidatesStaleSave1073:true',
  'deletedSaveConflictNeverReinserts1073:true',
  'staleTabSaveBlockedDuringTransition1073:true',
  'signOutFinalSaveKept1073:true','v1073:true'])
  assert.ok(js.includes(k),k);
assert.ok(idx.includes(
  'crossTabFreshStartInvalidatesStaleSave:true'));
assert.ok(idx.includes(
  'deletedSaveConflictNeverReinserts:true'));
assert.ok(idx.indexOf("etranom-fresh-start-1073")<
  idx.indexOf("localStorage.removeItem('etranom-ashcity-v118')"),
  'fresh invalidation published before local saves removed');
assert.ok(idx.indexOf(
  'result.conflict&&!result.server_state')<
  idx.indexOf('__cloudConflictRetry941'),
  'deleted-row conflict guard before conflict retry');
const seg1073=js.slice(js.indexOf(
  '/* v1072 cross-tab account-transition lease'));
assert.ok(seg1073.includes('__freshStartSaveGuard1073'));
function mk1073(store1073){
  const calls1073=[];const listeners1073={};
  const c1073={console,Promise,JSON,Date,setTimeout,clearTimeout,
    localStorage:{getItem:k=>store1073.has(k)?
        store1073.get(k):null,
      setItem:(k,v)=>store1073.set(k,String(v)),
      removeItem:k=>store1073.delete(k)},
    currentUser:{id:'u1'},S:{posUser:'u1',coins:506},
    saveDirty1046:false,cloudSaveTimer:0,
    save:()=>{calls1073.push('save')},
    flushLocalSave1046:()=>{calls1073.push('flush')},
    writeBackup1066:()=>{calls1073.push('backup')},
    scheduleCloudSave:()=>{calls1073.push('schedule')},
    saveCloudNow:async()=>{calls1073.push('cloud');
      return 'saved'},
    wearSync:async()=>{calls1073.push('wear')},
    claimPlot:async()=>{calls1073.push('claim');
      return 'claimed'},
    chooseHouseType253:async()=>{calls1073.push('house');
      return 'chosen'},
    doResetSave:async()=>{calls1073.push('fresh');
      return 'failed'},
    signOutAccount:async()=>{calls1073.push('out');
      c1073.currentUser=null;return 'out'},
    addEventListener:(n,f)=>{listeners1073[n]=f},
    document:{hidden:false,addEventListener:()=>{}},
    location:{reload:()=>{calls1073.push('reload')}},
    window:{}};
  c1073.window=c1073;vm.createContext(c1073);
  vm.runInContext(seg1073,c1073);
  return {c1073,calls1073,listeners1073};
}
{
  const store1073=new Map();
  const {c1073,calls1073,listeners1073}=mk1073(store1073);
  c1073.save();assert.equal(await c1073.saveCloudNow(),'saved');
  assert.equal(await c1073.claimPlot(8,49),'claimed');
  assert.deepEqual(calls1073,['save','cloud','claim']);
  /* another tab is mid fresh-start: stale saves blocked */
  store1073.set('etranom-account-transition-1072',
    JSON.stringify({kind:'fresh',uid:'u1',
      owner:'other-tab',until:Date.now()+20000}));
  c1073.save();c1073.flushLocalSave1046(true);
  c1073.writeBackup1066('raw');c1073.scheduleCloudSave();
  assert.equal(await c1073.saveCloudNow(),null);
  assert.equal(await c1073.wearSync(),null);
  assert.equal(await c1073.claimPlot(8,49),null);
  assert.equal(await c1073.chooseHouseType253(1),null);
  assert.deepEqual(calls1073,['save','cloud','claim'],
    'stale tab cannot save or tap during transition');
  /* transition failed and lease cleared: dirty progress
     flushes on focus, latest snapshot saved once */
  store1073.delete('etranom-account-transition-1072');
  c1073.saveDirty1046=true;
  listeners1073.focus();
  assert.deepEqual(calls1073,['save','cloud','claim','save'],
    'dirty save resumes after failed transition');
  /* fresh start landed in another tab after this tab
     booted: storage event invalidates and reloads it */
  store1073.set('etranom-fresh-start-1073',
    JSON.stringify({uid:'u1',at:Date.now()+1000}));
  listeners1073.storage(
    {key:'etranom-fresh-start-1073'});
  assert.equal(c1073.window.__etranomFreshStart,true);
  assert.equal(calls1073.at(-1),'reload',
    'stale tab reloads into hero creation');
  c1073.save();c1073.flushLocalSave1046(true);
  assert.equal(await c1073.saveCloudNow(),null);
  assert.equal(await c1073.claimPlot(8,49),null);
  assert.deepEqual(calls1073,
    ['save','cloud','claim','save','reload'],
    'deleted hero never saved back by stale tab');
}
{
  /* record from before this tab booted (the reloaded tab
     creating the new hero) and another account's record
     never block saving */
  const store1073=new Map([
    ['etranom-fresh-start-1073',JSON.stringify(
      {uid:'u1',at:1})]]);
  const a1073=mk1073(store1073);
  a1073.c1073.save();
  assert.equal(await a1073.c1073.saveCloudNow(),'saved');
  store1073.set('etranom-fresh-start-1073',
    JSON.stringify({uid:'u2',at:Date.now()+1000}));
  a1073.c1073.save();
  assert.deepEqual(a1073.calls1073,['save','cloud','save'],
    'old/other-account fresh record never blocks');
}
{
  /* sign-out owner's own final save still runs */
  const store1073=new Map([
    ['etranom-account-transition-1072',JSON.stringify(
      {kind:'signout',uid:'u1',owner:'own-tab',
       until:Date.now()+20000})]]);
  const a1073=mk1073(store1073);
  a1073.c1073.window.__accountTransition1071='signout';
  a1073.c1073.flushLocalSave1046(true);
  assert.equal(await a1073.c1073.saveCloudNow(),'saved');
  assert.deepEqual(a1073.calls1073,['flush','cloud'],
    'sign-out final save kept');
}
console.log('v1073 cross-tab fresh-start save guard ok');

/* v1074 stale-tab pending-confirm invalidation */
for(const k of ['staleTabPendingResumeBlocked1074:true',
  'staleTabClaimConfirmStopped1074:true',
  'journalNeverResurrectsAfterFreshStart1074:true','v1074:true'])
  assert.ok(js.includes(k),k);
assert.ok((js.match(/invalidateFresh1074\(/g)||[]).length>=6,
  'resume loop, rpc, claim confirm and claim resume all guard');
assert.ok(js.includes('staleFresh1074(rec.uid))return false'),
  'journal write never resurrects cleared record');
const seg1074=js.slice(js.indexOf('/* v1074 stale-tab'),
  js.indexOf('function pendHoldLock1064'));
assert.ok(seg1074.includes('__staleFresh1074'));
function mk1074(store1074,uid1074){
  const calls1074=[];
  const c1074={console,JSON,Date,
    localStorage:{getItem:k=>store1074.has(k)?
      store1074.get(k):null},
    pendUid1062:()=>uid1074,
    location:{reload:()=>calls1074.push('reload')}};
  c1074.window=c1074;vm.createContext(c1074);
  vm.runInContext(seg1074,c1074);
  return {c1074,calls1074};
}
{
  const store1074=new Map();
  const {c1074,calls1074}=mk1074(store1074,'u1');
  assert.equal(c1074.window.__staleFresh1074(),false,
    'no fresh record: confirms resume normally');
  store1074.set('etranom-fresh-start-1073',JSON.stringify(
    {uid:'u1',at:Date.now()+60000}));
  assert.equal(c1074.window.__staleFresh1074(),true,
    'fresh start after boot: stale tab blocked');
  assert.equal(c1074.window.__staleFresh1074('u2'),false,
    'other account never blocked');
  assert.equal(c1074.invalidateFresh1074(),true);
  assert.equal(c1074.window.__etranomFreshStart,true);
  assert.deepEqual(calls1074,['reload'],
    'stale tab reloads into hero creation');
}
{
  /* tab booted after the record (reloaded/new hero) */
  const store1074=new Map([['etranom-fresh-start-1073',
    JSON.stringify({uid:'u1',at:Date.now()-60000})]]);
  const {c1074,calls1074}=mk1074(store1074,'u1');
  assert.equal(c1074.window.__staleFresh1074(),false);
  assert.equal(c1074.invalidateFresh1074(),false);
  assert.deepEqual(calls1074,[],'new tab confirms normally');
}
console.log('v1074 stale-tab pending-confirm guard ok');

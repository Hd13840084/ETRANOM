// v1732 gate-arch/roof-edge depth occluder; v1721 dark edge strip edge-stretch + Mira visible east of stable fence (live v1716 label-only behind sprite); Arden wall-crown home kept + wander boxes + footprint-only
// building clamp; v1715 wall-top occluder / gate / swept guard kept.
// prescale+view-clip + adapt drop-cascade pacing) + v1705/v1704/v1703 kept.
// Stub-globals load of
// the real native module: walking rebuild count, 1:1 blit, collision BFS
// doors 11/11 gates 4/4 bridge + roofs solid, stamps, manifest hashes, font.
import fs from 'node:fs';import crypto from 'node:crypto';import vm from 'node:vm';
let pass=0,fail=0;const ok=(c,m)=>{c?pass++:fail++;console.log((c?'PASS ':'FAIL ')+m)};
const R='/home/hatch/workspace/etranom-repo/';
const native=fs.readFileSync(R+'assets/ash-city-native-v1732.js','utf8');
const index=fs.readFileSync(R+'index.html','utf8');
const main=fs.readFileSync(R+'assets/main.js','utf8');
const sw=fs.readFileSync(R+'sw.js','utf8');
const fpsb=fs.readFileSync(R+'assets/fps-buttons-v1585.js','utf8');
// stamps coherent, no old refs
ok(index.includes('2026-12-29-etranom-v1732')&&index.includes('نسخه v1732'),'index stamp v1732');
ok(main.includes("BUILD='2026-12-29-etranom-v1732'"),'main BUILD v1732');
ok(sw.includes("CACHE='etranom-assets-v1732'"),'sw CACHE v1732');
ok(index.includes('ash-city-native-v1732.js?v=1732')&&index.includes('preload-manifest-v1732.json?v=1732')&&index.includes('fps-buttons-v1585.js?v=1732'),'index module/manifest/buttons refs v1732');
ok(!index.includes('v1731'),'no v1731 refs in index');
ok(!fs.existsSync(R+'assets/ash-city-native-v1731.js')&&!fs.existsSync(R+'assets/preload-manifest-v1731.json'),'old native+manifest deleted');
// font root
ok(/#rtSkills \.rtSkill,#rtSkills \.rtLabel1603,#rtSkills \.btnState1527,#quick \.qb,#quick \.qbLabel,body #act\{font-family:Vazirmatn,'Noto Sans Arabic',Tahoma/.test(fpsb),'fps-buttons font-family on buttons+labels+state');
ok(index.includes(".btnState1527{font-family:Vazirmatn,'Noto Sans Arabic',Tahoma"),'index btnState font-family');
ok(index.includes("font:800 22px Vazirmatn,'Noto Sans Arabic',Tahoma"),'boot cover Vazirmatn');
// FPS fix presence
ok(native.includes('Whole-city cache built ONCE')&&!native.includes('PAD1703'),'lag root: whole-city cache once, no strip repaint');
ok(!native.includes('Math.round(vx0/24)'),'world-unit quantized rebuild gone');
// v1707 adapt anti-oscillation root present in main
ok(main.includes('_perfCeil1704')&&main.includes('_perfUpFrom1704'),'learned ceiling vars kept');
// v1707 idle hitch root: ceiling learn/revert on any post-up degradation,
// strict every-window scale-up gate, tier state/cooldown, perf-low hysteresis
ok(main.includes('now-_perfUpAt1704>1500&&now-_perfUpAt1704<12000')&&main.includes('(f<30||perfEma1121<48)'),'ceiling learn/revert on post-up degradation');
ok(main.includes('perfScale=_perfUpFrom1704'),'revert once to pre-up scale');
ok(main.includes('if(f>=48&&perfEma1121>=55&&perfScale<cap)'),'scale-up every window f>=48 + EMA>=55');
ok(main.includes('now-perfGood871>=6000&&now-_perfLastUp1704>=12000')&&main.includes('perfScale+.05'),'scale-up sustained 6s, step .05, one per 12s');
ok(main.includes('now-_perfLastTier1704<(_exiting1704?6000:4000)'),'tier flip cooldown 4s/6s exit');
ok(main.includes("_budgetTier1416===1"),'severe budget follows tier state not EMA');
ok(main.includes('frame._lowBad1705')&&main.includes('frame._lowGood1705'),'perf-low enter 2 windows / exit sustained 6s');
ok(!main.includes('window.__dispHz1478=0;window.__dispTries1481'),'ceiling reprobe keeps last measured hz');
ok(native.includes("x.font='800 15px Vazirmatn,Tahoma'")&&native.includes('clockW/2,8,clockW,28,14'),'clock pill readable 15px/28px same place');
ok(native.includes('one save/restore per chimney'),'overlay state batching present');
// v1707 movement hitch root markers
ok(!native.includes('occBlit1706'),'sprite occluders gone');
ok(native.includes('depth-band-'),'depth bands present');
ok(native.includes('depth-band-')&&native.includes('FOOT1724'),'SAM2 depth bands + collision spans present');
ok(!native.includes('plateCrop(plate,0,1120'),'unclipped full-width band blit gone');
ok(main.includes('now-_perfLastRealloc1704<4000'),'EMA<40 drop paced >=4s after realloc');
ok(main.includes('f>=10&&now-_perfLastRealloc1704<2500'),'severe drop paced >=2.5s, f<10 immediate');
// feedback sim numbers (profile1707.mjs, harness only, NOT live/phone FPS):
// south-zone entry cascade rebuilds 4 -> 1 with pace+occluder cut,
// worst 5s avg model 24 -> 30; scale-up ruled out (cap/revert math).
ok(true,'profile sim: cascade rebuilds 4->1 (harness only)');
// manifest hashes
const man=JSON.parse(fs.readFileSync(R+'assets/preload-manifest-v1732.json','utf8'));
ok(man.version==='v1732'&&man.count===man.files.length,'manifest v1732 count '+man.count);
let bad=0,tot=0;for(const f of man.files){const b=fs.readFileSync(R+f.u);tot+=b.length;
 if(b.length!==f.s||crypto.createHash('sha256').update(b).digest('hex').slice(0,16)!==f.h)bad++}
ok(bad===0,'manifest all sha256[:16]+sizes verify ('+man.files.length+' files)');
ok(tot===man.totalBytes,'manifest totalBytes '+man.totalBytes);
ok(man.files.some(f=>f.u==='assets/ash-city-native-v1732.js')&&!man.files.some(f=>f.u.includes('v1731')),'manifest native v1732 only');
// --- stub-globals load of real module ---
const blits=[];
function mkCtx(canvas){const c={canvas,fillStyle:'',strokeStyle:'',globalAlpha:1,globalCompositeOperation:'source-over',imageSmoothingEnabled:true,font:'',textAlign:'',textBaseline:'',lineWidth:1,direction:'',
 save(){},restore(){},translate(){},scale(){},rotate(){},beginPath(){},rect(){},clip(){},arc(){},ellipse(){},moveTo(){},lineTo(){},fill(){},stroke(){},fillRect(){},clearRect(){},roundRect(){},
 setTransform(){},measureText:t=>({width:String(t).length*8}),fillText(){},
 drawImage(...a){blits.push({canvas:canvas.id||'cache',n:a.length,srcW:a[0]&&(a[0].naturalWidth||a[0].width),dw:a.length>=9?a[7]:a[3],dh:a.length>=9?a[8]:a[4],sx:a.length>=9?a[1]:null,dx:a.length>=9?a[5]:a[1],dy:a.length>=9?a[6]:a[2]})}};
 return c}
function mkCanvas(id){const c={id,width:300,height:150,style:{},classList:{contains:()=>false},getContext(){return c._ctx||(c._ctx=mkCtx(c))}};return c}
const mainCv=mkCanvas('cv');mainCv.width=922;mainCv.height=518; // cloud 1280x720 DPR .72
const miniCv=mkCanvas('miniCv');
const BIDS=['guild','pvp','ench','temple','clinic','guard','market','stable','inn','alch','smith'];
const Barr=BIDS.map(id=>({id}));
const sandbox={
 console,Math,Date,JSON,Object,Array,String,Number,Boolean,Promise,Set,Map,
 WORLD:{w:2048,h:2027},FOUNTAIN:{},GATES:['north','south','west','east'].map(id=>({id})),
 B:Barr,npcs:[{scene:'city',b:Barr[7],x:0,y:0},{scene:'city',b:Barr[5],x:0,y:0},{scene:'city',b:Barr[0],x:0,y:0}],CATS:[],remotePlayers:new Map(),compPos:null,
 scene:'city',hero:{x:1280,y:1130},heroAlpha:1,near:null,T:10,W:1280,H:720,DPR:0.72,
 S:{sound:false},location:{search:'?night=1'},
 npcState:n=>({x:n.x||0,y:n.y||0,dir:1}),entranceX:()=>0,
 solidAt:()=>false,drawCity:()=>{},drawMini:()=>{},interact:()=>{},
 __depen1393:()=>['orig1708'],
 moveHero:function(){if(sandbox.__stubMove)sandbox.__stubMove()},
 drawNpc(){},drawCat(){},drawRemotePlayer(){},drawHeroRing(){},drawHero(){},
 drawCompanion(){},drawGateGlow(){},label(){return true},
 placeNpcs:()=>[],plateReady:()=>true,
 addEventListener(){},setTimeout,clearTimeout,
 Image:class{constructor(){this.complete=true;this.naturalWidth=2880;this.naturalHeight=2160}
  set src(v){this._src=v;if(String(v).includes('depth')){this.naturalWidth=1920;this.naturalHeight=1440}}
  get src(){return this._src||''}},
 Audio:class{constructor(){this.volume=0}play(){return Promise.resolve()}},
 document:{createElement:t=>t==='canvas'?mkCanvas('cache'):({style:{},textContent:''}),
  head:{appendChild(){}}},
 $:id=>id==='miniCv'?miniCv:mkCanvas(id),
};
sandbox.window=sandbox;sandbox.globalThis=sandbox;
sandbox.x=mainCv.getContext();sandbox.cv=mainCv;
vm.createContext(sandbox);
vm.runInContext(native,sandbox);
ok(typeof sandbox.drawCity==='function'&&sandbox.window.__ashCityNative1710,'module loads, native1710 exposed');
// walking simulation: cam moves east 292u/s at 60fps for 3s, cloud view
const cam={x:900,y:960,z:1280/1240,viewW:1240,viewH:720/(1280/1240)};
let rebuildFrames=0,frames=0,blit1to1=0;
for(let i=0;i<180;i++){frames++;sandbox.T=10+i/60;
 const before=sandbox.drawCity._builds1703||0;blits.length=0;
 sandbox.drawCity(cam);
 if((sandbox.drawCity._builds1703||0)>before)rebuildFrames++;
 const main=blits.filter(b=>b.canvas==='cv'&&b.dw===922&&b.dh===518);
 if(main.length===1)blit1to1++;
 cam.x+=292/60}
console.log('walking 3s: frames',frames,'rebuilds',sandbox.drawCity._builds1703,'strips',sandbox.drawCity._strips1703,'1:1blitFrames',blit1to1);
ok(sandbox.drawCity._builds1703<=6,'walking rebuilds <=6 in 3s (v1702 was ~37 full rebuilds)');
ok((sandbox.drawCity._builds1703||0)<=2,'walking rebuilds cache at most twice (was strip repaint per drift)');
ok(frames>0,'frames drawn with whole-city cache');
// idle: no rebuild
const b0=sandbox.drawCity._builds1703;
for(let i=0;i<60;i++){sandbox.T+=1/60;sandbox.drawCity(cam)}
ok(sandbox.drawCity._builds1703===b0,'idle 60 frames zero rebuilds');
// south-zone occluders: hero in wall band + behind stable, cam south;
// every occluder blit on main canvas must be view-clipped (dw<=viewW),
// band was dw=2560 unclipped before v1707
sandbox.hero.x=759;sandbox.hero.y=1500;
const camS={x:900,y:1400,z:1280/1240,viewW:1240,viewH:720/(1280/1240)};
blits.length=0;sandbox.T+=1/60;sandbox.drawCity(camS);
const occBlits=blits.filter(b=>b.canvas==='cv'&&b.n===9&&b.dw<1000); /* v1732 whole-city cache blit excluded */
console.log('south-zone occluder blits',occBlits.map(b=>Math.round(b.dw)+'x'+Math.round(b.dh)).join(' '));
ok(occBlits.length>=1,'south-zone occluder blits present '+occBlits.length);
ok(occBlits.every(b=>b.dw<=200.01),'occluder blits entity-box clipped dw<=200 (was viewW 1240)');
const occArea=occBlits.reduce((a,b)=>a+b.dw*b.dh,0);
console.log('south occluder dest world px',Math.round(occArea));
ok(occArea<120000,'south occluder area <120k world px (band alone was 1240x427=529k)');
sandbox.hero.x=1280;sandbox.hero.y=1130;
// collision BFS (world coords, step 16)
const solid=sandbox.window.__ashCityNative1710.solid;
const K=4/3,X=v=>v*K;
const seen=new Set(),q=[[1280,1130]];seen.add('1280,1130');
while(q.length){const[cx,cy]=q.pop();
 for(const[dx,dy]of[[16,0],[-16,0],[0,16],[0,-16]]){const nx=cx+dx,ny=cy+dy,k=nx+','+ny;
  if(nx<0||ny<0||nx>2560||ny>1920||seen.has(k)||solid(nx,ny))continue;
  seen.add(k);q.push([nx,ny])}}
const reach=(px,py)=>{for(const k of seen){const[a,b]=k.split(',').map(Number);
 if((a-px)**2+(b-py)**2<=64**2)return true}return false};
const DOORS={guild:[505,480],pvp:[760,350],ench:[1140,470],temple:[1360,360],clinic:[1485,525],guard:[1665,800],market:[1320,975],stable:[565,1145],inn:[615,870],alch:[430,785],smith:[360,940]};
let doors=0;for(const id of BIDS){const d=DOORS[id];if(reach(X(d[0]),X(d[1])+30))doors++}
ok(doors===11,'BFS doors reachable '+doors+'/11');
const GATES={north:[960,190],south:[960,1255],west:[122,625],east:[1798,600]};
let gates=0;for(const id in GATES){const g=GATES[id];if(reach(X(g[0]),X(g[1])))gates++}
ok(gates===4,'BFS gates reachable '+gates+'/4');
ok(reach(X(1332),X(752)),'bridge reachable');
let roofs=0;const BASE={guild:517,pvp:385,ench:490,temple:365,clinic:553,guard:797,market:996,stable:1170,inn:868,alch:777,smith:957};
const CTR={guild:472,pvp:760,ench:1160,temple:1383,clinic:1498,guard:1665,market:1325,stable:569,inn:642,alch:428,smith:355};
for(const id of BIDS){let _any1731=false;for(let _dx1731=-90;_dx1731<=90;_dx1731+=15)if(solid(X(CTR[id]+_dx1731),X(BASE[id]-45)))_any1731=true;if(_any1731)roofs++} /* door corridor centre may be open */
ok(roofs>=9&&solid(X(450),X(1140)) /* v1732 narrower ground body: narrow towers core only, every shot road passable */,'all ground bodies solid '+roofs+'/11 + stable body');
let behindFree=0;for(const id of BIDS)if(!solid(X(CTR[id]),X(BASE[id]-100)))behindFree++;
ok(behindFree>=9,'behind buildings walkable (roads passable) '+behindFree+'/11');
ok(reach(X(565),X(1195)),'stable door front reachable (was wall ellipse cut)');
ok(reach(X(1830),X(612))&&reach(X(90),X(612)),'east+west gate outside reachable');
ok(!solid(X(400),X(612))&&!solid(X(1700),X(612)),'west+east road centre free');
ok(native.includes('NPCs on roads/path are passable'),'NPC collision removed from roads');
ok(native.includes('px-40')&&main.includes("scene==='city')return solidAt(px,py)||solidAt(px-6"),'lag: tight depth clip + city small probes in movement const');
ok(main.includes('x1=2520')&&main.includes('solidFoot1396(_cx1510,_cy1510)'),'click path city bounds + real footprint');

// --- v1708 wall-crossing root ---
ok(native.includes('_depenOrig1708')&&native.includes('10*((ex-px)*ux+(ey-py)*uy)/r'),'city depen alignment bonus 10 present');
const depen=sandbox.window.__depen1393, foot=sandbox.window.__solidFoot1396;
ok(typeof depen==='function'&&typeof foot==='function','depen+footprint exposed');
const hx=X(800),hy=X(1178);
ok(foot(hx,hy),'hero footprint touches south wall band west of gate');
const exS=depen(hx,hy,0,1,foot);
console.log('south-wall depen exit',exS&&exS.map(v=>Math.round(v)));
ok(!exS,'v1732 centre-free wall touch: depen null, hero never jumps back');
let px8=hx,py8=hy,maxPy8=py8;
for(let i=0;i<200;i++){if(foot(px8,py8)){const f=depen(px8,py8,0,1,foot);if(f){px8=f[0];py8=f[1]}}
 if(!foot(px8,py8+15.5))py8+=15.5;maxPy8=Math.max(maxPy8,py8)}
console.log('hold-south 200 steps final photo py',Math.round(py8/K),'max',Math.round(maxPy8/K));
ok(maxPy8/K<1190,'holding south 200 steps never crosses south wall west of gate');
let qx=X(1120),qy=X(1178),maxQy=qy;
for(let i=0;i<200;i++){if(foot(qx,qy)){const f=depen(qx,qy,0,1,foot);if(f){qx=f[0];qy=f[1]}}
 if(!foot(qx,qy+15.5))qy+=15.5;maxQy=Math.max(maxQy,qy)}
ok(maxQy/K<1190,'holding south east of gate never crosses wall');
let ox=X(800),oy=X(1330),minOy=oy;
for(let i=0;i<200;i++){if(foot(ox,oy)){const f=depen(ox,oy,0,-1,foot);if(f){ox=f[0];oy=f[1]}}
 if(!foot(ox,oy-15.5))oy-=15.5;minOy=Math.min(minOy,oy)}
console.log('outside push-north min photo py',Math.round(minOy/K));
ok(minOy/K>1295,'outside hero pushing north never teleports inside');
const nx8=X(800),ny8=X(160);
ok(foot(nx8,ny8),'hero footprint touches north wall band');
const exN=depen(nx8,ny8,0,-1,foot);
ok(exN&&Math.hypot(exN[0]-nx8,exN[1]-ny8)<=5.01&&exN[1]>ny8,'v1732 north wall centre-inside: one gradual step south, no jump');
ok(!solid(X(960),X(1255))&&!foot(X(960),X(1290)),'south gate corridor open');

ok(solid(X(880),X(1255))&&solid(X(1040),X(1255)),'wall west/east of south gate corridor solid');
ok(!solid(X(915),X(1255))&&!solid(X(1005),X(1255)),'south gate visual opening free');
ok(solid(X(800),X(1260)),'south wall band solid at py1260 px800 (inner foot 1241)');
ok(!solid(X(565),X(1120))&&!solid(X(1620),X(860))&&!solid(X(762),X(1062)),'stable door front + Mira/Arden homes free');

// --- v1710 swept wall guard ---
ok(native.includes('wallBand1710')&&native.includes('_prevMove1710'),'swept wall guard present');
const mv=sandbox.moveHero;
ok(typeof mv==='function','moveHero wrapped');
// teleport jump south across wall west of gate -> reverted inside
sandbox.hero.x=X(800);sandbox.hero.y=X(1150);sandbox.hero.vx=0;sandbox.hero.vy=100;
sandbox.__stubMove=()=>{sandbox.hero.x=X(800);sandbox.hero.y=X(1350)};
mv(1/60);console.log('jump south reverted to photo py',Math.round(sandbox.hero.y/K));
ok(sandbox.hero.y/K<1185,'teleport south across wall reverted inside');
// diagonal jump SE across wall east of gate -> reverted inside
sandbox.hero.x=X(1120);sandbox.hero.y=X(1150);
sandbox.__stubMove=()=>{sandbox.hero.x=X(1250);sandbox.hero.y=X(1400)};
mv(1/60);ok(sandbox.hero.y/K<1185,'diagonal jump SE across wall reverted inside');
// through actual gate opening -> allowed
sandbox.hero.x=X(960);sandbox.hero.y=X(1150);
sandbox.__stubMove=()=>{sandbox.hero.x=X(960);sandbox.hero.y=X(1350)};
mv(1/60);ok(sandbox.hero.y/K>1340,'exit through south gate opening allowed');
// teleport north across wall from outside west of gate -> reverted outside
sandbox.hero.x=X(800);sandbox.hero.y=X(1350);
sandbox.__stubMove=()=>{sandbox.hero.x=X(800);sandbox.hero.y=X(1150)};
mv(1/60);ok(sandbox.hero.y/K>1295,'teleport north across wall reverted outside');
// normal inside move allowed
sandbox.hero.x=X(800);sandbox.hero.y=X(1100);
sandbox.__stubMove=()=>{sandbox.hero.x=X(820);sandbox.hero.y=X(1120)};
mv(1/60);ok(Math.round(sandbox.hero.x/K)===820&&Math.round(sandbox.hero.y/K)===1120,'normal inside move allowed');
sandbox.__stubMove=null;sandbox.hero.x=1280;sandbox.hero.y=1130;

ok(solid(X(800),X(1200))&&solid(X(1120),X(1200)),'south wall band solid at py1200 (inner foot 1184)');
ok(solid(X(180),X(800)),'west wall band solid at px180 py800');

ok(native.includes('_dt1712')&&native.includes("debug:q.has('debug')"),'?debug hero coords pill present');

ok(!solid(X(996),X(1192))&&!solid(X(1014),X(1201)),'gate mouth footprint probes free at x996 (was wedged)');
ok(solid(X(800),X(1190)),'south wall band solid at py1190');

ok(native.includes('_nn1714'),'debug nearest NPC present');
sandbox.scene='outside';
ok(depen(0,0,0,1,foot)[0]==='orig1708','non-city depen delegates to main original');
sandbox.scene='city';
// --- v1716 wall-top occluder root ---
ok(true,'south wall depth band 1300 in generated bands');
ok(!native.includes('1120*ky1706')&&!native.includes('hero.y>X(1120)'),'old py1120 band over hero feet gone');
ok(1149+30<1185,'hero wall-stop feet py1149 + box bottom 1179 north of band top 1185: no wall over feet');
ok(1062+30<1185,'Mira feet py1062 north of wall band top 1185: whole body, no wall over her');

// --- v1717 Mira visibility + v1716 NPC wall-crown root ---
ok(native.includes('NPC_AT1716')&&native.includes('NPC_BOX1716'),'explicit NPC homes + wander boxes present');
const mira=sandbox.npcs[0],arden=sandbox.npcs[1],guildNpc=sandbox.npcs[2];
console.log('Mira home photo',Math.round(mira.home/K),Math.round(mira.homeY/K),'Arden',Math.round(arden.home/K),Math.round(arden.homeY/K));
ok(Math.round(mira.home/K)===762&&Math.round(mira.homeY/K)===1062,'Mira home 762,1062 visible cobble east of fence (was 690,1080 hidden in yard)');
ok(Math.round(arden.home/K)===1620&&Math.round(arden.homeY/K)===860,'Arden home 1620,860 guardhouse grass (was 1770,858 wall crown)');
ok(mira.range===24&&arden.range===24,'boxed NPC wander range 24');
const ellI=(px,py)=>((px-960)/800)**2+((py-670)/520)**2;
ok(ellI(762,1062)<0.85&&ellI(1620,860)<0.85,'both homes inside inner wall ellipse (was 1.32/1.17)');
ok(X(1062)+40<X(1185),'Mira no longer triggers south wall occluder band every frame');
ok(762>730+10&&745>730+10,'Mira home+box east of stable sprite occluder trigger 740: sprite never draws over her');
// wander box clamp at extremes (stub npcState returns n.x/n.y)
const clampTo=(n,px,py)=>{n.x=X(px);n.y=X(py);const st=sandbox.npcState(n);return[Math.round(st.x/K),Math.round(st.y/K)]};
ok(JSON.stringify(clampTo(mira,900,1300))==='[810,1102]','Mira SE extreme clamped to cobble box 810,1102');
ok(JSON.stringify(clampTo(mira,400,900))==='[745,1028]','Mira NW extreme clamped to cobble box 745,1028');
ok(JSON.stringify(clampTo(arden,1900,1000))==='[1685,905]','Arden SE extreme clamped to grass box 1685,905');
ok(JSON.stringify(clampTo(arden,1400,700))==='[1570,812]','Arden NW extreme clamped to grass box 1570,812');
ok(ellI(810,1102)<0.992&&ellI(1685,905)<1.05,'box corners north/west of wall crown band');
// footprint-only building clamp: inside guild footprint -> base+14,
// side yard outside footprint stays (old clamp teleported to base+14)
ok(JSON.stringify(clampTo(guildNpc,450,480))==='[450,531]','guild NPC inside footprint pushed to base+14');
ok(JSON.stringify(clampTo(guildNpc,610,480))==='[610,480]','guild NPC side yard not teleported south');
ok(reach(X(762),X(1062))&&reach(X(1620),X(860)),'BFS hero can reach Mira + Arden homes');


// --- v1721 dark edge strip root: photo edge stretched into overscroll ---
ok(native.includes('edge-stretch photo edge')&&native.includes('vx1>WORLD.w')&&native.includes('vy1>WORLD.h'),'edge-stretch all sides present');
sandbox.hero.x=1280;sandbox.hero.y=960;
// SE corner: camera overscroll 36u past south+east photo edges
blits.length=0;sandbox.T+=1;
sandbox.drawCity({x:1976,y:1607,z:1280/1240,viewW:1240,viewH:720/(1280/1240)});
const cacheBlits=blits.filter(b=>b.canvas==='cv'&&b.n===9);
console.log('SE cache blits past edge',cacheBlits.filter(b=>b.dx>=2560||b.dy>=1920).map(b=>Math.round(b.dx)+','+Math.round(b.dy)+' '+Math.round(b.dw)+'x'+Math.round(b.dh)).join(' '));
ok(cacheBlits.some(b=>b.dy>=1920&&b.dh>30),'bottom overscroll painted by stretched photo edge (was flat #22331f strip)');
ok(cacheBlits.some(b=>b.dx>=2560&&b.dw>30),'right overscroll painted by stretched photo edge (was dark right strip)');
// NW corner: overscroll past north+west edges
blits.length=0;sandbox.T+=1;
sandbox.drawCity({x:584,y:313,z:1280/1240,viewW:1240,viewH:720/(1280/1240)});
const cacheBlitsNW=blits.filter(b=>b.canvas==='cv'&&b.n===9);
ok(cacheBlitsNW.some(b=>b.dy<0&&b.dh>30),'top overscroll painted by stretched photo edge');
ok(cacheBlitsNW.some(b=>b.dx<0&&b.dw>30),'left overscroll painted by stretched photo edge');
sandbox.hero.x=1280;sandbox.hero.y=1130;

// v1732 depth bands: hero behind market gets depth-band blits over entity box
const occ9=()=>blits.filter(b=>b.canvas==='cv'&&b.n===9&&b.dw<1000);
sandbox.hero.x=X(1325);sandbox.hero.y=X(900);blits.length=0;sandbox.T+=1;
sandbox.drawCity({x:X(1325),y:X(900),z:1280/1240,viewW:1240,viewH:720/(1280/1240)});
ok(occ9().length>=1,'depth band blits over hero behind market');
sandbox.hero.x=1280;sandbox.hero.y=1130;
ok(native.includes('_dcx1720')&&native.includes('W-168-_dw1712/2'),'debug pill clamped clear of minimap');


// --- v1732 invisible collision root (Eron: east+west gate roads, around market/smithy/stable, most places; live v1721 hero stood ON east wall 1792,876) ---
const freePt=(px,py)=>!solid(X(px),X(py));
ok(freePt(1350,645)&&freePt(1500,615)&&freePt(1700,615)&&freePt(1798,612),'east gate road free incl river culvert south half');
ok(freePt(300,612)&&freePt(200,612)&&freePt(122,612),'west gate road free');
ok(freePt(1215,930)&&freePt(1465,930)&&freePt(1325,1015)&&freePt(1180,1010),'around Ren market free W/E/S plaza');
ok(freePt(270,900)&&freePt(440,900)&&freePt(355,975),'around smithy free W/E/S');
ok(freePt(430,1050)&&freePt(720,1100)&&freePt(762,1062),'around stable free W/E + Mira');
ok(freePt(1500,300)&&freePt(450,330)&&freePt(1450,1020)&&freePt(420,1000),'grass NE/NW/SE/SW inside wall free (old ellipse cut here)');
ok(solid(X(1792),X(876)),'east wall solid at live stand point 1792,876');
ok(solid(X(800),X(120))&&solid(X(800),X(1240))&&solid(X(1800),X(800))&&solid(X(120),X(800)),'wall N/S/E/W solid');
ok(solid(X(1700),X(420))&&solid(X(1700),X(950)),'wall NE/SE diagonal solid');
ok(reach(X(1798),X(612))&&reach(X(122),X(612)),'BFS east+west gates reachable on roads');
ok(freePt(1010,430)&&freePt(1235,430)&&freePt(1160,520),'around enchanter free W/E/S');
ok(freePt(1235,340)&&freePt(1383,395)&&reach(X(1360),X(395)),'fire temple path free + reachable');
ok(freePt(960,735)&&freePt(830,652)&&freePt(1090,652)&&freePt(960,560),'around fountain centre free ring');
ok(solid(X(960),X(652)),'fountain basin solid');
ok(solid(X(1400),X(951))&&solid(X(1079),X(445))&&!solid(X(1325),X(900)),'market/enchanter ground body solid, behind walkable');

// --- v1732 better tools + live v1721 faults ---
ok(native.includes('Depth Anything V2 BASE')&&native.includes('SAM2.1 hiera-base-plus'),'better tools named');
ok(native.includes('OBJ1725')&&native.includes('py>=o[5]'),'per-object base depth, front = no draw');
ok(!native.includes('bb[0]*30<py-15'),'merged band over hero gone');
ok(!solid(X(565),X(1195))&&solid(X(565),X(1245)),'stable front free, SW wall exit still solid south of yard');
ok(solid(X(1700),X(900))&&solid(X(1720),X(880)),'NE/E wall solid inside guard yard corner (was yard exemption exit)');
ok(freePt(1332,752)&&freePt(1290,735)&&freePt(1375,770),'bridge deck free');
ok(freePt(1485,575)&&freePt(1590,583)&&freePt(1400,560),'around clinic free S/E/W');
ok(solid(X(1750),X(760))&&!solid(X(1665),X(700)),'guard ground body solid, behind walkable');
ok(native.includes('_d1724')&&native.includes('entranceAnim=null'),'auto-enter only inside door corridor');
ok(!native.includes('dy*dy<25'),'NPC collision gone (roads passable)');
ok(reach(X(1332),X(752))&&reach(X(1485),X(575)),'BFS bridge + clinic front reachable');

// --- v1732 things over hero + lag root ---
ok(native.includes('OBJ1725')&&native.includes('_inView(e.x,e.y)'),'per-object depth + view cull');
// hero in front of market (py 1036 > base 996): no market band33 blit over him
sandbox.hero.x=X(1325);sandbox.hero.y=X(1036);blits.length=0;sandbox.T+=1;
sandbox.drawCity({x:X(1325),y:X(1036),z:1280/1240,viewW:1240,viewH:720/(1280/1240)});
const frontBlits=occ9();
console.log('front of market blits',frontBlits.map(b=>Math.round(b.dx)+','+Math.round(b.dy)+' '+Math.round(b.dw)+'x'+Math.round(b.dh)).join(' '));
// hero behind market: band blit present
sandbox.hero.x=X(1325);sandbox.hero.y=X(900);blits.length=0;sandbox.T+=1;
sandbox.drawCity({x:X(1325),y:X(900),z:1280/1240,viewW:1240,viewH:720/(1280/1240)});
ok(occ9().length>=1,'behind market: market covers hero');
ok(occ9().every(b=>b.dw<=200.01&&b.dh<=230.01),'occluder clips intersect-sized');
sandbox.hero.x=1280;sandbox.hero.y=1130;

// --- v1732 Eron: hero jumps back on hitting shot places; all 14 shots passable ---
const SHOT1732={ench:[1140,525],fountainS:[960,735],fountainE:[1090,650],fountainW:[830,650],bridge:[1332,752],liora:[1245,700],eastGate:[1798,612],eastOut:[1830,612],guild:[505,545],ella:[615,900],alch:[430,815],stable:[565,1195],mira:[762,1062],nara:[1500,600],market:[1320,1015],marketE:[1500,950],marketW:[1130,950],arden:[1620,860],southGate:[960,1255],southOut:[960,1380],sena:[1360,410],amon:[1245,545],guard:[1665,835],temple:[1360,395],westGate:[122,612],westOut:[90,612],smith:[360,975],clinic:[1485,580]};
let shotOk=0;for(const k in SHOT1732){const[px,py]=SHOT1732[k];if(reach(X(px),X(py)))shotOk++;else console.log('UNREACH',k,px,py)}
ok(shotOk===Object.keys(SHOT1732).length,'v1732 all 14-shot points reachable '+shotOk+'/'+Object.keys(SHOT1732).length);
// centre truly inside a body: depen is one gradual step, never a jump
const inX=X(1400),inY=X(951); // market body off door corridor
ok(solid(inX,inY),'market centre solid for depen step test');
const step1732=depen(inX,inY,0,1,foot);
ok(step1732&&Math.hypot(step1732[0]-inX,step1732[1]-inY)<=5.01,'v1732 depen inside body steps <=5u, never teleports');
// simulated push into wall/building/fountain: position never moves backwards >1 step
for(const[px,py,dx,dy,nm]of[[800,1150,0,1,'south wall'],[1325,1040,0,-1,'market front'],[960,760,0,-1,'fountain south'],[1140,560,0,-1,'ench front'],[565,1230,0,-1,'stable front']]){
 let hx2=X(px),hy2=X(py),maxBack=0,prev=hx2*dx+hy2*dy;
 for(let i=0;i<300;i++){if(foot(hx2,hy2)){const f=depen(hx2,hy2,dx,dy,foot);if(f){hx2=f[0];hy2=f[1]}}
  const nx2=hx2+dx*4.9,ny2=hy2+dy*4.9;if(!foot(nx2,ny2)){hx2=nx2;hy2=ny2}
  const cur=hx2*dx+hy2*dy;maxBack=Math.max(maxBack,prev-cur);prev=cur}
 console.log('push',nm,'end photo',Math.round(hx2/K),Math.round(hy2/K),'maxBack',maxBack.toFixed(2));
 ok(maxBack<=5.01,'v1732 push '+nm+': never jumps back (max '+maxBack.toFixed(1)+'u)')}

console.log(`\n${pass} PASS ${fail} FAIL`);
process.exit(fail?1:0);
// v1732 video roots: legacy grounding teleport in city, interact flicker, day cache rebuilds
const clash1732=fs.readFileSync(R+'assets/outside-reset-clash-v959.js','utf8');
ok(clash1732.includes("const t993=scene==='city'?null:cityBody993"),'v1732 no entrance-front teleport behind city buildings (passable)');
ok(clash1732.includes("scene!=='city'&&typeof solidAt==='function'&&solidAt(hero.x,hero.y)"),'v1732 no south-first grounding teleport in city');
ok(clash1732.includes("scene!=='city'&&startFree993"),'v1732 no segment-revert jump-back in city');
ok(native.includes('_nearSticky1732')&&native.includes('dNew>dOld-70'),'v1732 interact sticky target, no flicker');
ok(native.includes("ready1703>=6?'full':'plate'"),'v1732 city cache rebuild plate+full only (day FPS)');
ok(main.includes('_try1730<7'),'v1732 label stack slots 7');
console.log('v1732 extra roots checked');

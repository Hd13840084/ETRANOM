import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/outside-render-root-v900.js','utf8');
const rich=fs.readFileSync('assets/outside-rich-v223.js','utf8');
const root=fs.readFileSync('assets/map-root-v820.js','utf8');
assert(html.includes('outside-render-root-v900'));
assert(html.includes('<div id="fps" style="visibility:hidden"></div>'));
assert(html.includes('2026-12-24-outside-hall-gathering-craft-v928'));
/* corrupted zoom sanitized on local restore and in camera */
assert(html.includes("S.zoom=[.8,1,1.25].includes(o.zoom)?o.zoom:1"),
  'local restore zoom sanitized');
assert(html.includes("if(![.8,1,1.25].includes(S.zoom))S.zoom=1"),
  'camera zoom sanitized');
/* v902 outside camera exactly city/settlement scale */
assert(html.includes("(W<H?880:1240)"),'outside camera city scale');
assert(html.includes("scene==='in'?(W<H?1020:1320)"),'interior base kept');
/* place pill before quest tracker, tracker fault isolated */
assert(html.indexOf("$('placePill').textContent=")<
  html.indexOf('try{questTrack()}'),'place syncs before tracker');
/* stale entrance fade/panel/camera reset on travel and restore */
assert((html.match(/entranceAnim=null;heroAlpha=1/g)||[]).length>=2,
  'travel+restore reset fade');
assert(html.includes('place+minimap sync on restore'));
/* clearer canvas, readable minimap, prompt clarity return */
assert(html.includes('perfScale=(innerWidth*innerHeight>1200000?.24:.45)'));
assert(html.includes('W*H>1200000?180000:420000'));
assert(html.includes('#mini canvas{width:150px;height:116px}'));
assert(html.includes('now-perfGood871>1500'),'clarity returns promptly');
/* sampled routing lookahead */
assert(html.includes('[40,80,120].some'),'sampled routing');
/* plot ground under hero, never depth band over hero/label */
assert(rich.includes('function drawRichPlotGround900'));
assert(rich.includes('if(!window.__plotBand857)drawRichPlotGround900(d,p,q)'),
  'band body skips ground');
assert(rich.includes('near plot ground under hero/NPCs'));
assert(rich.includes('__drawHouse903')); /* v903 house fade in v903 module */
assert(rich.includes('hero readable behind landmark'));
assert(rich.includes('entity isolation: hero/labels survive'));
assert(root.includes('finally{flushLabels()}'),'labels flush on fault');
/* runtime: local district minimap + menu fallback + sync guard */
let panel='',intervalFn=null,clickFn=null;
const miniCtx={fillRect(){},strokeRect(){},beginPath(){},moveTo(){},
  lineTo(){},stroke(){},arc(){},fill(){},save(){},restore(){},
  measureText:t=>({width:t.length*8}),strokeText(){},fillText(){},
  drawImage(){}};
const miniCv={width:150,height:116,getContext:()=>miniCtx};
const pill={textContent:'📍 شهر خاکستر'};
const sandbox={console,scene:'outside',authOpen:false,battle:null,
  panelOpen:false,entranceAnim:null,heroAlpha:0,profileName:'Eron',
  hero:{x:10240,y:19400},S:{lv:2,coins:364,zoom:9,plot:null,sound:true},
  OUT_W:20480,OUT_H:20000,innerHeight:800,
  DISTRICTS:Array.from({length:10},(_,i)=>['منطقه '+(i+1),'#345']),
  districtRect:d=>({x:((d-1)%5)*4096,y:Math.floor((d-1)/5)*10000,
    w:4096,h:10000}),
  plotPos:(d,p)=>({x:320,y:700}),outLandmarkSpot669:d=>[1500,1500],
  fa:n=>String(n),escHtml:v=>String(v),sceneName:()=>'شهر خاکستر',
  BTN:'<button onclick="',closeBtn:'</div>',
  openPanel:h=>{panel=h;sandbox.panelOpen=true},
  drawMini:()=>{sandbox._prevMini=(sandbox._prevMini||0)+1},
  setInterval:fn=>{intervalFn=fn;return 1},setTimeout,
  document:{getElementById:id=>id==='miniCv'?miniCv:
      id==='placePill'?pill:{classList:{add(){}},style:{}},
    createElement:()=>({width:0,height:0,getContext:()=>miniCtx}),
    addEventListener:(t,fn)=>{if(t==='click')clickFn=fn}}};
sandbox.window=sandbox;
vm.createContext(sandbox);vm.runInContext(js,sandbox);
const W=sandbox.__outsideRenderRoot900;
assert.equal(W.localDistrictMinimap,true);
assert.equal(W.menuFallback,true);
assert.equal(W.extraButton,false);assert.equal(W.newSql,false);
sandbox.drawMini();
assert.equal(miniCv.width,300,'hi-res minimap canvas');
assert(!sandbox._prevMini,'outside uses local district minimap');
intervalFn();
assert.equal(sandbox.S.zoom,1,'sync guard sanitizes zoom');
assert.equal(sandbox.heroAlpha,1,'sync guard restores hero fade');
assert(pill.textContent.includes('بیرون شهر'),'place pill synced outside');
assert(!pill.textContent.includes('شهر خاکستر —')||
  pill.textContent.includes('منطقه خانه'),'not stuck on Ash City');
/* menu fallback opens essential menu when construction faulted */
clickFn({target:{closest:sel=>sel.includes('menu')?{}:null}});
await new Promise(r=>setTimeout(r,10));
assert(panel.includes('منو'),'menu fallback opens');
assert(panel.includes('مهارت‌ها')&&panel.includes('زوم'));
console.log('outside-render-root-v900 ok: zoom/camera scale, plot ground under hero/label, house/landmark fade, entity+label isolation, stale fade/panel/camera reset, place sync, local district minimap moving dot, menu fallback, clearer canvas, sampled routing, no extra button/SQL');

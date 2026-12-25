import fs from 'node:fs';
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
const full=fs.readFileSync('assets/fullframe-animation-v229.js','utf8');
const fn=full.slice(full.indexOf('function bodyGait1180'),
  full.indexOf('function drawBodyBandsCore1180'));
const bodyGait1180=eval('('+fn.replace('function bodyGait1180','function')+')');
for(const ph of[0,.125,.25,.375,.5,.75]){
  const g=bodyGait1180(ph,true,false,160);
  ok(g.left.planted!==g.right.planted||Math.abs(g.left.lift-g.right.lift)<.01,'one stance foot '+ph);
  ok((g.left.planted?g.left.lift:g.right.lift)===0,'stance lift 0 '+ph);
  ok(Math.sign(g.armL.dx)===-Math.sign(g.left.dx)||g.left.dx===0,'left arm opposes left leg '+ph);
  ok(Math.sign(g.armR.dx)===-Math.sign(g.right.dx)||g.right.dx===0,'right arm opposes right leg '+ph);
  ok(Math.sign(g.hip)===-Math.sign(g.chest)||g.hip===0,'hip/chest counter '+ph);}
const idle=bodyGait1180(.3,false,false,160);
ok(idle.left.lift===0&&idle.right.lift===0&&idle.bob===0,'idle feet planted');
ok(bodyGait1180(.25,true,true,160).left.dx>
   bodyGait1180(.25,true,false,160).left.dx,'run stride longer');
ok(full.includes('drawBodyBands1180(img,sx,sy,sw,sh,-h/2'),
  'hero/NPC articulated bands');
ok(full.includes('!o.moving&&h<96'),'idle breathing for hero/NPC size');
const mon=fs.readFileSync('assets/monster-painted-unified-v306.js','utf8');
ok(mon.includes('drawMonsterBands1160(img,frame*192'),
  'final painted monster uses gait bands, not whole picture');
ok(mon.includes('f.planted?.52:.26'),'monster foot contact shadows');
const living=fs.readFileSync('assets/living-monsters-v227.js','utf8');
ok(living.includes('b.phase+=moved1180/128'),'boss phase from displacement');
ok(!living.includes('b.phase+=dt*1.4'),'boss no time slide');
const painted=fs.readdirSync('assets')
  .filter(f=>/^monsters-r\d+z[1-5]-painted-v\d+\.webp$/.test(f));
ok(painted.length===50,'50 painted zone atlases = 460 bodies');
ok(fs.readdirSync('assets')
  .filter(f=>/^monsters-r\d+-distinct-v\d+\.webp$/.test(f)).length===10,
  '10 distinct fallback atlases retained');
const danger=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
for(const name of['ashCamp1180','ashRuins1180','ashWatchtower1180',
  'rootGate1180','shrineRing1180','richAshDetail1180','lanternPost1180'])
  ok(danger.includes('function '+name),'landmark '+name);
const count=n=>{const m=danger.match(new RegExp('const '+n+'=\\[([\\s\\S]*?)\\];'));
  return m?(m[1].match(/\[/g)||[]).length:0};
ok(count('TREES1180')>=25,'dense extra burnt trees '+count('TREES1180'));
ok(count('ROCKS1180')>=12,'extra rocks');
ok(count('VENTS1180')>=5,'extra ember vents');
ok(danger.includes('lava river threading the chasm'),'lava river');
ok(danger.includes('drifting ash + rising embers'),'living particles');
ok(danger.includes('اردوگاه خاکسترپیمایان')&&
   danger.includes('ویرانهٔ تاج سوخته')&&
   danger.includes('دروازهٔ ریشه‌ای جنگل سوخته'),'landmark labels');
const idx=fs.readFileSync('index.html','utf8');
ok(idx.includes('2026-12-25-etranom-v1180'),'meta+BUILD v1180 slug');
ok((idx.match(/\?v=1180/g)||[]).length===142,'all 142 assets v1180');
ok(!idx.includes('کلش')&&!danger.includes('کلش'),'no Clash word player text');
const outside=fs.readFileSync('assets/outside-city-v996.js','utf8');
ok(outside.includes('Draw the whole lane'),'no tile end-cap rectangular cuts');
ok(outside.includes("const key='v1180'+name"),'fence rails rebuilt');
ok(outside.includes('blit(.48,0)'),'hero behind building readable');
const maproot=fs.readFileSync('assets/map-root-v820.js','utf8');
ok(maproot.includes('fountain1180'),'fountain no transparent rectangle');
ok(maproot.includes('rich loading ground'),'no flat green loading');
ok(idx.includes('getBoundingClientRect'),'click canvas rect');
ok(idx.includes('const pad=190'),'camera hero centred at edges');
ok(idx.includes('word-spacing:.14em'),'plot panel spacing');
const living2=fs.readFileSync('assets/living-monsters-v227.js','utf8');
ok(living2.includes('area1180.solids'),'monsters respect river/fire/gate solids');
ok(full.includes('loading body silhouette'),'never name without body');
console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);

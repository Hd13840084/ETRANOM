import assert from 'node:assert';
import fs from 'node:fs';
import vm from 'node:vm';
const idx=fs.readFileSync('index.html','utf8');
const dan=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
assert.match(idx,/2026-12-26-etranom-v1259/);
assert.equal((idx.match(/\?v=1259/g)||[]).length,142);
// designed icon library runs standalone
const m=idx.match(/<script>\/\* v1259 professional UI[\s\S]*?<\/script>/);
assert.ok(m,'icon script present');
const ctx={window:{},console};vm.createContext(ctx);
vm.runInContext(m[0].replace(/^<script>|<\/script>$/g,''),ctx);
const w=ctx.window;
assert.ok(w.__iconNames1259.length>=90,'designed icons: '+w.__iconNames1259.length);
for(const n of ['sword','shield','bow','gun','staff','potion','food','mount','roll','bag','map','quest','gear','party','guild','chat','market','mail','hand','close','back','confirm','cancel','dice','reset','rotate','eye','ear','nose','lips','brow','hair','beard','horn','wing','tail','aura','voice'])
  assert.ok(w.__iconNames1259.includes(n),'icon '+n);
assert.ok(w.uiIcon1259('sword','#ffd75e').includes('<svg'));
// each skill own artwork, motif by shape, unique per name
const bullet=w.skillArt1259({shape:'bullet',name:'شلیک دقیق',color:'#ffe082'});
const arrow=w.skillArt1259({shape:'arrow',name:'تیر سوراخ‌کن',color:'#aed581'});
const bullet2=w.skillArt1259({shape:'bullet',name:'رگبار باروت',color:'#ffb74d'});
assert.ok(bullet.includes('data-motif="bullet"')&&arrow.includes('data-motif="arrow"'));
assert.notEqual(bullet,bullet2);
// emoji audit: static HUD/panels carry no emoji; runtime iconizer strips/maps rest
const hud=idx.slice(idx.indexOf('<div id="onlineBadge">'),idx.indexOf('<div id="toast">'));
const EM=/[\u{1F000}-\u{1FAFF}\u2600-\u27BF\uFE0F]/u;
assert.ok(!EM.test(hud.replace(/<script>[\s\S]*?<\/script>/g,'')),'static HUD emoji zero');
assert.match(idx,/iconize1259/);assert.match(idx,/MutationObserver/);
assert.match(idx,/fillText=function/); // canvas markers designed diamond
assert.match(dan,/skillArt1259\(s\)/);
assert.match(dan,/uiIcon1259\('sword','#ffd75e'\)/); // golden attack sword
assert.ok(!/small\('rtAuto1255','⚔/.test(dan));
// Albion placement
assert.match(idx,/#rtSkills\{position:fixed;right:/);
assert.match(idx,/#joy\{bottom:/);
// live v1258 faults
assert.match(dan,/lastTick:performance\.now\(\)\/1000/); // stamina root
assert.match(dan,/Math\.max\(0,Math\.min\(\.12,t-RT\.lastTick\)\)/);
assert.match(dan,/__ok1259/);assert.match(dan,/S\.heroCreated\|\|S\.heroName\|\|S\.lv>1/); // points
assert.match(dan,/raceBg1257[\s\S]{0,400}visW/); // crop math
assert.match(dan,/outfit:true/);assert.match(dan,/__equipCount1259/); // equip consistency
assert.match(dan,/_eqLayer1259/); // FPS equip prerender
assert.match(dan,/structSame1259/); // FPS HUD rebuild guard
assert.match(idx,/S\.pbuilding/);assert.match(idx,/sc==='in'/); // interior reload
assert.match(idx,/directRpc1041\(name,args\|\|\{\},tok1259\)/); // mail token flows
console.log('ui-icons-v1259 PASS icons='+w.__iconNames1259.length);

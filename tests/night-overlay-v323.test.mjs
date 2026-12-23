import fs from 'node:fs';import assert from 'node:assert';import vm from 'node:vm';
for(const f of fs.readdirSync('assets').filter(f=>f.endsWith('.js')))
  new vm.Script(fs.readFileSync('assets/'+f,'utf8'),{filename:f});
const env=fs.readFileSync('assets/env-props-v235.js','utf8');
assert.ok(!env.includes('hero.x-900'),'hard night rectangle still in drawHero');
assert.ok(!/drawHero=function/.test(env),'env-props still wraps drawHero');
const src=fs.readFileSync('assets/night-overlay-v323.js','utf8');
assert.ok(!src.includes('createRadialGradient'),'v389 uniform wash, no patch');
assert.match(src,/fillRect\(0,0,W,H\)/,'overlay must cover the screen');
const idx=fs.readFileSync('index.html','utf8');
assert.match(idx,/night-overlay-v323/);
assert.ok(!idx.includes('?v=322'),'stale script cache version');
/* Execute: night city paints one full-screen wash; interior/auth skip. */
let fills=0,frames=0;
const grad={addColorStop(){}};
const sandbox={console,window:{},authOpen:false,scene:'city',DPR:1,W:800,H:600,
  x:{save(){},restore(){},setTransform(){},createRadialGradient:()=>grad,
     fillRect(){fills++},set fillStyle(v){}},
  frame(){frames++},
  Date:class extends Date{constructor(){super(Date.UTC(2026,11,23,23,0))}}}; /* shifted date reads 23:00 Tehran */
vm.createContext(sandbox);vm.runInContext(src,sandbox);
sandbox.frame(0);assert.equal(frames,1);assert.equal(fills,1,'night wash');
sandbox.scene='in';sandbox.frame(1);assert.equal(fills,1,'interior exempt');
sandbox.scene='city';sandbox.authOpen=true;sandbox.frame(2);
assert.equal(fills,1,'auth exempt');
assert.equal(sandbox.window.__nightOverlay323.hardRectangle,false);
console.log('night-overlay-v323 ok: full-screen wash, no hard rectangle');

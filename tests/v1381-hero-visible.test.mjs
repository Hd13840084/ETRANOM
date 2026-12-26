import assert from 'node:assert';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const idx = readFileSync('index.html', 'utf8');
const danger = readFileSync('assets/danger-separate-v1161.js', 'utf8');
const city = readFileSync('assets/city-interiors-v848.js', 'utf8');
const fin = readFileSync('assets/final-draw-v1375.js', 'utf8');

assert(idx.includes("BUILD='2026-12-26-etranom-v1381'"));
assert(!idx.includes('etranom-v1380\''));

// ---- canvas stub that behaves like a browser: drawImage arity 3/5/9 only
function makeCtx(rec) {
  return {
    save(){}, restore(){}, beginPath(){}, closePath(){}, fill(){}, stroke(){},
    ellipse(cx,cy,rx,ry){ rec.ellipses.push({cx,cy,rx,ry}); },
    translate(){}, rotate(){}, scale(){}, setLineDash(){},
    moveTo(){}, lineTo(){}, arc(){}, fillRect(){}, strokeRect(){},
    fillText(t,px,py){ rec.texts.push({t,px,py}); }, strokeText(){},
    measureText(t){ return { width: String(t).length * 8 }; },
    drawImage(...a) {
      if (![3,5,9].includes(a.length))
        throw new TypeError(`drawImage: ${a.length} arguments is not valid`);
      rec.draws.push(a);
    },
  };
}
let canvasMade = 0;
const heroRec = { draws: [], ellipses: [], texts: [] };
const miniRec = { draws: [], ellipses: [], texts: [] };
const labelCalls = [];
const sandbox = {
  console, performance,
  window: {},
  document: {
    createElement(){ canvasMade++;
      const rec = { draws: [], ellipses: [], texts: [] };
      return { width: 0, height: 0, __rec: rec, getContext: () => makeCtx(rec) }; },
    getElementById(id){ if (id !== 'miniCv') return null;
      return { width: 300, height: 232, getContext: () => makeCtx(miniRec) }; },
  },
  Image: class { constructor(){ this.complete = true; this.naturalWidth = 1872; this.naturalHeight = 1952; } decode(){ return Promise.resolve(); } },
  x: makeCtx(heroRec),
  S: { cls: 'gunner', race: 'human', heroName: 'Eron' },
  hero: { x: 704, y: 1500, dir: 1, moving: false, phase: 0 },
  scene: 'in', T: 1, entranceAnim: null, profileName: 'Eron',
  heroFrame: () => ({}),
  label: (...a) => labelCalls.push(a),
  curB: { id: 'market', npc: 'رن', name: 'بازار' },
  indoorSize: () => ({ w: 1408, cx: 704, keeper: [704, 1478], guest: [591, 1575] }),
};
sandbox.window = sandbox; sandbox.globalThis = sandbox;
vm.createContext(sandbox);

// extract REAL hero draw code from index.html (images + draw + pose + body cache + drawHero)
const start = idx.indexOf('const heroMature1372');
const end = idx.indexOf('const NPC_BASE');
assert(start > 0 && end > start, 'hero draw block found');
vm.runInContext(idx.slice(start, end), sandbox);

// 1. hero actually draws: whole body dest rect finite/onscreen, label once
sandbox.hero.moving = false;
vm.runInContext('drawHero(1)', sandbox);
const body = heroRec.draws.find(a => a.length === 9);
assert(body, 'body drawImage 9-arg executed (v1380 threw TypeError here)');
const [, , , sw, sh, dx, dy, dw, dh] = body;
assert([sw,sh,dx,dy,dw,dh].every(Number.isFinite), 'dest rect finite');
assert(dh === 112 && dy === -112 + 112 * .03, `whole body height dest ${dy}/${dh}`);
assert(Math.abs((dx + dw * .374 / 1.18) - 0) < 30, 'head axis near hero.x');
assert(labelCalls.length === 1 && labelCalls[0][0] === 704, 'label drawn once centred on hero.x');
assert(heroRec.draws.length >= 2, 'rifle overlay drawn after body');

// 2. cache built once, not per frame; moving stride draws both halves
const madeAfterFirst = canvasMade;
sandbox.hero.moving = true; heroRec.draws.length = 0;
for (let i = 0; i < 5; i++) vm.runInContext('drawHero(1)', sandbox);
assert(canvasMade === madeAfterFirst, `erased body cached once (${canvasMade} canvases)`);
assert(heroRec.draws.filter(a => a.length === 9).length >= 10, 'stride upper+lower halves drawn');

// 3. final-draw layer: ring centre == feet, minimap tags separated
vm.runInContext(fin, sandbox);
heroRec.ellipses.length = 0;
vm.runInContext('drawHeroRing()', sandbox);
assert(heroRec.ellipses.every(e => e.cx === 704 && e.cy === 1500), 'ring centre exactly at feet');
vm.runInContext('drawMini()', sandbox);
const tags = miniRec.texts.filter(t => ['رن','مهمان','خروج'].includes(t.t));
assert(tags.length === 3, `minimap tags drawn ${tags.length}`);
const hx = 14 + 704 / 1408 * 272, hy = 38 + 1500 / 1760 * 184;
for (const t of tags)
  assert(Math.hypot(t.px - hx, t.py - hy) >= 40, `tag ${t.t} clear of player marker`);
for (let i = 0; i < tags.length; i++) for (let j = i + 1; j < tags.length; j++)
  assert(Math.hypot(tags[i].px - tags[j].px, tags[i].py - tags[j].py) >= 34,
    `tags ${tags[i].t}/${tags[j].t} separated`);

// 4. no text in skill buttons (both renders), no English key, SYS rim
assert(!danger.includes('rtLabel1266'), 'live HUD render: no label span');
assert(!idx.includes("'<span class=\"rtLabel1266\">'"), 'hydrate render: no label span');
assert(idx.includes('.rtLabel1266{display:none!important}'));
assert(!danger.includes("'<small>'+s.key+'</small>'"));
assert(idx.includes('#quick .qb .atlasIcon,#pot .atlasIcon{box-shadow:inset 0 0 0 6px'),
  'bag atlas rim masks SYSTEM sheet label');

// 5. HUD inset >= icon radius (quick qb 46/2=23, skill 56/2=28; E/R edge +8)
const inset = +idx.match(/#rtSkills\{right:calc\((\d+)px/)[1];
assert(inset + 8 >= 28, `skill right inset ${inset}+8 >= radius 28`);
const qInset = +idx.match(/#quick\{right:calc\((\d+)px \+ env\(safe-area-inset-right,0px\)\)!important\}#quick \.qb\{overflow/)[1];
assert(qInset >= 23, `quick inset ${qInset} >= radius 23`);

// 6. FPS: no full-viewBox fillRect per frame; margins only
assert(!city.includes('x.fillRect(vb.x0,vb.y0,vb.x1-vb.x0,vb.y1-vb.y0)'),
  'full backdrop fillRect removed');
assert(city.includes('if(vb.y1>1760)'), 'bottom margin still painted (strip stays fixed)');

// 7. Ren grounded + Darya open floor in live paths
assert(danger.includes('Math.max(-0.6,fp.bob)'), 'NPC bob clamped, soles planted');
assert(city.includes('guest:[.42,.895]'), 'Darya south-centre open floor');

// cache stability: only changed modules bust
for (const m of ['final-draw-v1375','city-interiors-v848','danger-separate-v1161'])
  assert(idx.includes(`assets/${m}.js?v=1381`), m + ' busts to 1381');
console.log('v1381 hero-visible test passed');

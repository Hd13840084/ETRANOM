import assert from 'node:assert';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const idx = readFileSync('index.html', 'utf8');
const danger = readFileSync('assets/danger-separate-v1161.js', 'utf8');
const city = readFileSync('assets/city-interiors-v848.js', 'utf8');
const fin = readFileSync('assets/final-draw-v1375.js', 'utf8');

assert(idx.includes("BUILD='2026-12-26-etranom-v1382'"));
for (const m of ['final-draw-v1375','city-interiors-v848','danger-separate-v1161'])
  assert(idx.includes(`assets/${m}.js?v=1382`), m + ' busts to 1382');

function makeCtx(rec) {
  return {
    save(){}, restore(){}, beginPath(){}, closePath(){}, fill(){}, stroke(){},
    ellipse(cx,cy,rx,ry){ rec.ellipses.push({cx,cy,rx,ry}); },
    translate(){}, rotate(){}, scale(){}, setLineDash(){},
    moveTo(x,y){ rec.moves.push([x,y]); }, lineTo(x,y){ rec.lines.push([x,y]); },
    arc(){}, fillRect(){}, strokeRect(){},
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
const rec = { draws: [], ellipses: [], texts: [], moves: [], lines: [] };
const labelCalls = [];
const sandbox = {
  console, performance, window: {},
  document: {
    createElement(){ canvasMade++;
      const r = { draws: [], ellipses: [], texts: [], moves: [], lines: [] };
      return { width: 0, height: 0, __rec: r, getContext: () => makeCtx(r) }; },
    getElementById(){ return null; },
  },
  Image: class { constructor(){ this.complete = true; this.naturalWidth = 1872; this.naturalHeight = 1952; } decode(){ return Promise.resolve(); } },
  x: makeCtx(rec),
  S: { cls: 'gunner', race: 'human', heroName: 'Eron' },
  hero: { x: 704, y: 1500, dir: 1, moving: false, phase: 0 },
  scene: 'in', T: 1, entranceAnim: null, profileName: 'Eron',
  heroFrame: () => ({}),
  label: (...a) => labelCalls.push(a),
};
sandbox.window = sandbox; sandbox.globalThis = sandbox;
vm.createContext(sandbox);
const start = idx.indexOf('const heroMature1372');
const end = idx.indexOf('const NPC_BASE');
assert(start > 0 && end > start, 'hero draw block found');
vm.runInContext(idx.slice(start, end), sandbox);

// 1. hero visible, wider body, head axis exactly on hero.x, trigger guard drawn
vm.runInContext('drawHero(1)', sandbox);
const body = rec.draws.find(a => a.length === 9);
assert(body, 'body drawImage executed');
const [, , , , , dx, dy, dw, dh] = body;
assert(dh === 112, 'body height 112');
const bodyPx = dw * 200 / 468;
assert(bodyPx >= 64, `visible body width ${bodyPx.toFixed(1)}px matches NPC bulk`);
assert(Math.abs(dx + dw * .374) < 0.6, `head axis on hero.x (dx+dw*.374=${(dx+dw*.374).toFixed(2)})`);
assert(labelCalls.length === 1 && labelCalls[0][0] === 704, 'label centred on hero.x');
assert(rec.ellipses.some(e => e.rx === 5.5 && e.ry === 4.5), 'trigger guard ellipse drawn');
assert(rec.lines.length >= 1, 'finger line drawn');
// shadow ellipse seated at soles-2
assert(rec.ellipses.some(e => e.cy === 1498), 'contact shadow at soles');

// 2. walk: leg halves swing opposite, upper counter-sways, cache once
const made = canvasMade;
sandbox.hero.moving = true;
const legDx = [];
for (const ph of [0.25, 0.75]) {
  sandbox.hero.phase = ph; rec.draws.length = 0;
  vm.runInContext('drawHero(1)', sandbox);
  const nine = rec.draws.filter(a => a.length === 9);
  assert(nine.length >= 3 && rec.draws.length >= 4, `walk draws upper+2 legs+rifle (${nine.length}/${rec.draws.length})`);
  legDx.push([nine[1][5], nine[2][5]]); // dest x of left/right leg halves
}
assert(legDx[0][0] > legDx[1][0] + 8, `left leg swings fore/aft ${legDx}`);
assert(legDx[0][1] < legDx[1][1] - 8, `right leg opposite ${legDx}`);
assert(canvasMade === made, 'erased body cached once, FPS guard');

// 3. pose amplitudes readable, idle planted
const pose = vm.runInContext('window.__walkPose1380(0.25,true)', sandbox);
assert(Math.abs(pose.legSwing) >= 6 && Math.abs(pose.armSwing) >= 2.4, 'readable swing');
assert(vm.runInContext('window.__walkPose1380(0.75,false)', sandbox).bob === 0, 'idle soles planted');

// 4. ring centre on soles (final layer), no second exit ring, edge-stretch margins
vm.runInContext(fin, sandbox);
rec.ellipses.length = 0;
vm.runInContext('drawHeroRing()', sandbox);
assert(rec.ellipses.every(e => e.cx === 704 && e.cy === 1498 && e.ry === 6),
  'ring centre seated on soles');
assert(!city.includes('ellipse(L.exit[0]'), 'world exit ring deleted, sole hero ring');
assert(city.includes('drawImage(backCanvas862,0,0,2,1760,vb.x0'),
  'side margins stretched plate edge, no dark strips');
assert(!city.includes("x.fillStyle='#3a2a1c'"), 'solid dark margin fill gone');
assert(city.includes('guest:[.46,.90]'), 'Darya centre-south open floor');

// 5. tofu zero: empty lock dot, no Persian-digit badge/cooldown in skill render
assert(danger.includes('\'<span class="lockBadge1261"></span>\''), 'empty lock dot');
assert(!danger.includes('lockBadge1261">\'+fa'), 'no glyph in lock badge');
assert(!danger.includes('class="cd">\'+fa'), 'cooldown digits not tofu-prone');
assert(idx.includes('#rtSkills .lockBadge1261{width:12px'), 'lock dot styled designed');

// 6. NPC soles + walk cycle in live path
assert(danger.includes('c.__soleY=sole'), 'NPC sole measured once per cell');
assert(danger.includes('soleShift1382'), 'NPC body shifted so soles land on ground');
assert(danger.includes("action==='walk'"), 'NPC alternating leg walk');
assert(idx.includes('poly1382([[205,225],[468,272],[468,320]'),
  'diagonal barrel erased below horizontal rifle, hands spared');
console.log('v1382 live-faults test passed');

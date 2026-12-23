import fs from 'node:fs';
import assert from 'node:assert';
import vm from 'node:vm';

const idx=fs.readFileSync('index.html','utf8');
const tower=fs.readFileSync('assets/job-tower-v219.js','utf8');
assert.match(idx,/2026-12-23-[a-z0-9-]+-v3\d\d/);
assert.ok(!idx.includes('?v=307'),'stale v307 cache query remains');
assert.ok(idx.includes("battle.spriteState=eh.miss?(playerHit?'hurt':'idle'):'attack'"));
assert.ok(idx.includes("deadSprite=battleSpriteHtml(mob,'dead')"));
assert.ok(tower.includes("def:typeof livingMonsterDef==='function'?livingMonsterDef(1,5,8):null"));

const start=idx.indexOf('function battleSpriteHtml');
const end=idx.indexOf('\nfunction battlePanel',start);
assert.ok(start>=0&&end>start,'battleSpriteHtml not found');
const sandbox={
  BUILD:'2026-12-23-dead-layers-v310',
  battle:{spriteState:'idle'},
  escHtml:s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;')
};
vm.createContext(sandbox);
vm.runInContext(idx.slice(start,end),sandbox);
const mob={mob:'نگهبان آزمون',mobIcon:'🐺',def:{name:'نگهبان آزمون',region:1,zi:5,slot:4}};
const expected={idle:10/11*100,attack:7/11*100,hurt:9/11*100,dead:100};
for(const [state,x] of Object.entries(expected)){
  const html=sandbox.battleSpriteHtml(mob,state);
  assert.ok(html.includes(`data-battle-sprite-state="${state}"`),state+' state missing');
  assert.ok(html.includes(`background-position:${x}% ${5/9*100}%`),state+' frame/row wrong: '+html);
  assert.ok(html.includes('aspect-ratio:1/1'),state+' aspect ratio missing');
  assert.ok(html.includes('monsters-r1z5-painted-v263.webp'),state+' atlas wrong');
}
assert.equal(sandbox.battleSpriteHtml({mobIcon:'🗼',def:{region:1,zi:4,slot:9}}),'🗼');
assert.equal(sandbox.battleSpriteHtml({mobIcon:'🪞',def:{region:99,zi:5,slot:9}}),'🪞');
assert.equal(sandbox.battleSpriteHtml(null),'🏟️');
console.log('live-faults-v309 ok: idle/attack/hurt/dead frames, square sprite, invalid identity guarded');

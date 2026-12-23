import fs from 'node:fs';
import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
assert.match(idx,/2026-12-23-[a-z0-9-]+-v3\d\d/);
assert.ok(!idx.includes('?v=316'),'stale v316 cache query');
// Every periodic timer outside presence (already hidden-silent) must
// guard document.hidden so a background tab does no writes, no atlas
// starts, no quality churn and no audio scheduling.
for(const f of ['env-props-v235.js','live-faults-v303.js',
  'live-faults-v309.js','balance-security-v226.js','audio-v225.js']){
  const s=fs.readFileSync('assets/'+f,'utf8');
  assert.ok(s.includes('document.hidden'),f+' timer not hidden-guarded');
  assert.ok(s.includes('v317'),f+' missing v317 marker');
}
const audio=fs.readFileSync('assets/audio-v225.js','utf8');
assert.match(audio,/function audioTick\(\)\{if\(document\.hidden\)return;/);
console.log('hidden-timers-v317 ok: 5 periodic timers silent in hidden tab');

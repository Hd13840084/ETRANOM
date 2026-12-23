import fs from 'node:fs';
import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
assert.match(idx,/2026-12-23-report-peek-v315/);
assert.ok(!idx.includes('?v=314'),'stale v314 cache query');
const s=fs.readFileSync('assets/fps-fountain-fix-v264.js','utf8');
const report=s.slice(s.indexOf('window.__buildingsReport'));
assert.ok(!report.includes('plateReady('),
  'diagnostics must not start lazy atlases');
assert.ok(report.includes('settlement atlas started'));
assert.ok(s.includes('diagnosticsStartAtlases:false'));
console.log('report-peek-v315 ok: buildings report starts no atlas');

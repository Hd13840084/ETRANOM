import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
assert.match(html, /name="viewport"[^>]*width=device-width/);
assert.match(html, /viewport-fit=cover/);
assert.ok(html.includes('no-door-shapes-interiors-legs-v143'),'current engine: no door shapes interiors legs');
assert.ok(!html.includes('classic.html'),'no old classic link');
assert.match(html, /env\(safe-area-inset-bottom/);
assert.match(html, /100dvh/);
assert.match(html, /visualViewport/);
assert.ok(statSync(new URL('../index.html', import.meta.url)).size < 90000, 'index light for phone');
for (const k of ['id="joy"','id="act"','id="fps"','منو','کیف','مأموریت','نقشه','تعامل'])
  assert.ok(html.includes(k),'mobile HUD '+k);
console.log('mobile integration ok');

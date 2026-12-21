import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
assert.ok(statSync(new URL('../index.html', import.meta.url)).size < 30000, 'simple index stays light');
assert.match(html, /ash-city-designed\.webp/);
assert.match(html, /live-interior\.webp/);
assert.match(html, /requestAnimationFrame\(loop\)/);
assert.match(html, /classic\.html/);
console.log('simple-engine ok');

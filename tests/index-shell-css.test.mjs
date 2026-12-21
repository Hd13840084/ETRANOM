import fs from 'node:fs';
import assert from 'node:assert/strict';
const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
// No inline <style> blocks remain: shell CSS lives in cacheable files.
assert.equal((html.match(/<style[\s>]/g) || []).length, 0, 'index.html must not carry inline style blocks');
assert.ok(html.length < 115000, 'index.html stays slim after extraction');
const order = ['index-shell-1.css', 'party.css', 'index-shell-2.css', 'shared-combat.css', 'index-shell-3.css', 'index-shell-4.css', 'live-overlays.css'];
let at = -1;
for (const name of order) {
  const i = name === 'live-overlays.css' ? html.lastIndexOf(name) : html.indexOf(name);
  assert.ok(i > at, `cascade order preserved: ${name}`);
  at = i;
}
for (const n of [1, 2, 3, 4]) {
  const css = fs.readFileSync(new URL(`../systems/ui/index-shell-${n}.css`, import.meta.url), 'utf8');
  assert.ok(css.length > 1000, `index-shell-${n}.css has content`);
  assert.equal((css.match(/\{/g) || []).length, (css.match(/\}/g) || []).length, `index-shell-${n}.css braces balanced`);
}
console.log('index shell css ok');

import assert from 'node:assert';
import fs from 'node:fs';
const idx=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const mount=fs.readFileSync(new URL('../assets/mail-mount-story-v222.js',import.meta.url),'utf8');
assert.match(mount,/v416 re-renting extends/);
assert.match(mount,/Math\.min\(Date\.now\(\)\+600000/);
assert.match(idx,/پیمان روحی یکی است/);
assert.match(idx,/پیوند هم‌روح کامل است؛ خوراک هدر نمی‌رود/);
console.log('rental-extend-companion-feed-v417 ok');

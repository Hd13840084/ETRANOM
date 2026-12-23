import assert from 'node:assert';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/market-diag-v234.js','utf8');
assert(idx.includes('market-diag-v234')&&idx.includes('عیب‌یابی بازار و پیمان'));
assert(js.includes('etranom_v203_my_trades')&&js.includes('market_listings'));
console.log('market-diag-v234 ok');

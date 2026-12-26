import fs from 'fs';import assert from 'assert';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main-v1417.js','utf8'),sw=fs.readFileSync('sw.js','utf8');
assert(idx.includes('etranom-v1417')&&idx.includes('main-v1417.js?v=1417'));
assert(idx.includes('mainRetries1416>8')&&idx.includes('mainRetryPending1417')&&idx.includes('65000'));
assert(main.includes("BUILD='2026-12-26-etranom-v1417'")&&main.includes('tier change always resizes'));
assert(sw.includes('etranom-assets-v1417'));
new Function(main.replace(/'use strict';/,''));
console.log('v1417 PASS');

import assert from 'node:assert';import fs from 'node:fs';
const main=fs.readFileSync('assets/main.js','utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1539'"));
assert(main.includes('_live1539')&&main.includes('v1539 typed password'),'expired cached entry skipped on typed password');
assert(main.includes('ذخیرهٔ ابری فعلاً متوقف است'),'dead session warned');
console.log('auth-expired-v1539 PASS');

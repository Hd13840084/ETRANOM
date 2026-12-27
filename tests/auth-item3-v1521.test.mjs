import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1527'"),'build');
assert(main.includes('ایمیل معتبر وارد کن')&&idx.includes('ایمیل معتبر وارد کن'),'email validation both owners');
assert(main.includes('این ایمیل قبلاً حساب دارد و رمز عبور با آن یکی نیست'),'duplicate signup exact');
console.log('auth-item3-v1521 PASS');

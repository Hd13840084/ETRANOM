import fs from 'node:fs';import assert from 'node:assert';
const index=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const main=fs.readFileSync(new URL('../assets/main.js',import.meta.url),'utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1509'"),'build v1483');
assert(index.includes('content="2026-12-27-etranom-v1509"'),'meta v1483');
// auth UI surface complete
for(const id of ['authEmail','authPassword','loginBtn','signupBtn','authNote','authGate','createGate','createHeroBtn','heroNameInput','raceGrid1257','classGrid'])
 assert(index.includes(`id="${id}"`),'auth id '+id);
// exact wrong-password error, sign-out, fresh double confirmation in main
for(const t of ['ایمیل یا رمز عبور نادرست است.','signOutAccount','resetSaveStep2','doResetSave',
 'حذف قهرمان و شروع تازه','تأیید نهایی','حساب ورودت می‌ماند','etranom_create_hero_v176'])
 assert(main.includes(t),'main '+t);
// no password/code in chat surface: password input type
assert(/id="authPassword"[^>]*type="password"|type="password"[^>]*id="authPassword"/.test(index),'password input masked');
console.log('auth-item3-v1483 PASS auth surface, exact error, signout, fresh double-confirm');

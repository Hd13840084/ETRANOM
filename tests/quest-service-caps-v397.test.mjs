import assert from 'node:assert';
import fs from 'node:fs';
const idx=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const mis=fs.readFileSync(new URL('../assets/ash-missions-v216.js',import.meta.url),'utf8');
const mail=fs.readFileSync(new URL('../assets/mail-mount-story-v222.js',import.meta.url),'utf8');
const craft=fs.readFileSync(new URL('../assets/difficulty-craft-v218.js',import.meta.url),'utf8');
const tower=fs.readFileSync(new URL('../assets/job-tower-v219.js',import.meta.url),'utf8');
// v396 accept never overwrites an active/ready quest; turn-in only when ready, done before reward
assert.match(idx,/cur&&cur\.state!=='done'\)return toast\('این مأموریت از قبل فعال است\.'\)/);
assert.match(idx,/!b\|\|!q\|\|q\.state!=='ready'\)return toast\('این مأموریت آماده تحویل نیست\.'\);q\.state='done'/);
// v397 caps match restore caps
assert.match(idx,/function gainXp\(n\)\{n=isFinite\(n\)\?Math\.max\(0,Math\.min\(1000000/);
assert.match(idx,/price=\[35,45,50\]\.includes\(price\)\?price:35/);
assert.match(idx,/function pay\(n\)\{n=isFinite\(n\)\?Math\.max\(0,Math\.min\(999999999/);
assert.doesNotMatch(idx,/S\.(atkBonus|defBonus)\+=/);
assert.doesNotMatch(idx,/S\.pot\+\+/);
assert.match(mis,/S\.coins=Math\.min\(999999999,\(S\.coins\|\|0\)\+coins\)/);
assert.match(mail,/S\.coins=Math\.min\(999999999,\(S\.coins\|\|0\)\+coins\)/);
assert.doesNotMatch(craft,/S\.(atkBonus|defBonus)=\(S\.(atkBonus|defBonus)\|\|0\)\+/);
assert.doesNotMatch(tower,/S\.(atkBonus|defBonus)=\(S\.(atkBonus|defBonus)\|\|0\)\+/);
assert.match(idx,/BUILD='2026-12-23-[^']+-v\d+'/);
console.log('quest-service-caps-v397 ok');

import fs from 'node:fs';import assert from 'node:assert';
const danger=fs.readFileSync(new URL('../assets/danger-separate-v1161.js',import.meta.url),'utf8');
const main=fs.readFileSync(new URL('../assets/main.js',import.meta.url),'utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1497'"),'build v1484');
// 30 races each with 2 racial skills, 10 classes, 28 custom fields
const races=danger.slice(danger.indexOf('const RACES1257=['),danger.indexOf('const raceById1257'));
const raceIds=[...races.matchAll(/\['(\w+)','([^']+)','[^']*',\d+,\d+,\{[^}]*\},'([^']+)','([^']+)'\]/g)];
assert.equal(raceIds.length,30,'30 races parsed '+raceIds.length);
assert.equal(new Set(raceIds.map(r=>r[1])).size,30,'race ids unique');
for(const r of raceIds)assert(r[3]&&r[4]&&r[3]!==r[4],'two racial skills '+r[1]);
for(const brute of ['orc','troll','goblin','oni','minotaur','lizard','bear','wolf'])
 assert(raceIds.some(r=>r[1]===brute),'brute race '+brute);
assert(raceIds.some(r=>r[1]==='dragonkin'),'dragonkin mostly-human race');
const custom=danger.slice(danger.indexOf('const CUSTOM1257='),danger.indexOf('function defaultCustom1257'));
const fields=[...custom.matchAll(/\['(\w+)','([^']+)',\[([^\]]+)\]\]/g)];
assert.equal(fields.length,28,'28 custom fields '+fields.length);
for(const k of ['gender','height','skin','face','eyes','eyeColor','beard','hair','hairColor','horns','wings','tail'])
 assert(fields.some(f=>f[1]===k),'custom field '+k);
// race detail sync fix
assert(danger.includes('_rd1484'),'race detail syncs on pick');
assert(danger.includes("window.pickRace1257=function(id)"),'pickRace');
assert(danger.includes('شخصی‌سازی فقط هنگام ساخت قهرمان است'),'customization creation-only');
console.log('races-item4-v1484 PASS 30 races x2 racial skills, 28 custom fields, detail sync');

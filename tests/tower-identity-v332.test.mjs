import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8'),js=fs.readFileSync('assets/job-tower-v219.js','utf8');
assert(/BUILD='[^']+-v\d+'/.test(idx));
assert(js.includes('function towerGuardian'));assert(js.includes('livingMonsterDef(r,5,floor%2?9:8)'));
assert(js.includes('mob:def?def.name'));assert(js.includes('نگهبان طبقه'));assert(js.includes('REGIONS[gd.region-1].name'));
console.log('tower identity v332 ok')

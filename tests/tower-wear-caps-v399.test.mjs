import assert from 'node:assert';
import fs from 'node:fs';
const idx=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const tower=fs.readFileSync(new URL('../assets/job-tower-v219.js',import.meta.url),'utf8');
const wear=fs.readFileSync(new URL('../assets/ash-wear-v211.js',import.meta.url),'utf8');
// v398 tower guards: fight/win/pick/change cannot skip floors, lock, level or suggestions
assert.match(tower,/t\.choices\)return toast\('اول آیتم طبقه را انتخاب کن\.'\)/);
assert.match(tower,/t\.floor>=10\)return toast\('برج تمام شده/);
assert.match(tower,/S\.lv<t\.lockUntil/);
assert.match(tower,/if\(t\.choices\|\|t\.floor>=10\)return;t\.floor=Math\.min\(10,t\.floor\+1\)/);
assert.match(tower,/t\.choices\|\|t\.floor<10\)return toast\('اول هر ۱۰ طبقه/);
assert.match(tower,/cls&&!towerSuggest\(\)\.includes\(cls\)/);
// v399 caps and repair key guard
assert.match(wear,/k!=='weapon'&&k!=='armor'\)return/);
assert.doesNotMatch(wear,/w\.temper\+=/);
assert.match(idx,/c\.xp=Math\.min\(5999/);
assert.match(tower,/S\.souls=Math\.min\(1000000/);
assert.match(tower,/S\.skillStones=Math\.min\(10000/);
assert.match(idx,/BUILD='2026-12-23-[^']+-v\d+'/);
console.log('tower-wear-caps-v399 ok');

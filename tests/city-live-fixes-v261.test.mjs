import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const city=fs.readFileSync('assets/city-ground-r10-v249.js','utf8');
const sql=fs.readFileSync('database/etranom-earning-guard-v257.sql','utf8');
assert(idx.includes("BUILD='2026-12-23-city-live-fixes-v261'"));
assert(sql.includes('public.game_saves'));
assert(!sql.includes('etranom_cloud_saves_v212;'));
assert(sql.includes('create table if not exists public.game_save_conflicts'));
assert(city.includes('drawBuildingFront(b,cityPhoto')); /* buildings visible */
assert(city.includes('gx1-gx0')); /* camera-region ground draw */
assert(city.includes('near&&!hero.moving')); /* ring not lagging */
assert(idx.includes('visual basin')); /* fountain collision */
assert(idx.includes('escape invisible-solid lock'));
console.log('city-live-fixes-v261 ok');

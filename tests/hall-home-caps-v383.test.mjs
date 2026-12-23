import assert from 'node:assert/strict';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
assert(/BUILD='2026-12-23-[^']+-v38[34]'/.test(idx));
for(const x of ['v383 companion/guild-hall/ash-home/wear caps','flame:cap(h.flame,10)','soldiers:Math.min(cap(h.soldiers,1000000),5+cap(h.echo,10)*5)','bond:cap(c.bond,300)','temper:cap(w.temper,500)','v383 hall buffs capped 0..10'])assert(idx.includes(x),x);
assert(fs.readFileSync('assets/guild-halls-v209.js','utf8').includes('restoreExtraState({guildHall:r.hall})'));
assert(fs.readFileSync('assets/ash-home-v210.js','utf8').includes('restoreExtraState({ashHome:r.home})'));
assert(!fs.readFileSync('assets/guild-halls-v209.js','utf8').includes('S.guildHall=r.hall'));
assert(!fs.readFileSync('assets/ash-home-v210.js','utf8').includes('S.ashHome=r.home'));
console.log('hall-home-caps-v383 ok');

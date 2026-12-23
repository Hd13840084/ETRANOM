import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8'),night=fs.readFileSync('assets/night-overlay-v323.js','utf8'),ground=fs.readFileSync('assets/city-ground-r10-v249.js','utf8'),map=fs.readFileSync('assets/live-faults-v309.js','utf8'),audio=fs.readFileSync('assets/audio-v225.js','utf8'),mail=fs.readFileSync('assets/mail-mount-story-v222.js','utf8');
assert.match(idx,/etranom-build\" content=\"2026-12-24-[a-z-]+-v\d+/);assert.ok(!idx.includes('?v=655'),'stale cache');
assert.match(night,/v714 night stays readable/);assert.ok(!night.includes('.46'));
assert.match(ground,/v648 warm bright cobble/);assert.match(ground,/v648 bright living grass/);
assert.match(idx,/v649 compact plate/);assert.match(idx,/v650 interior keeper/);assert.match(idx,/v651 large\/cloud/);
assert.match(map,/v650 hero never disappears/);assert.match(audio,/v653 music-on never silent-zero/);
assert.match(mail,/v654 mail panel always opens/);
console.log('guest-errands-v7\d\d ok');

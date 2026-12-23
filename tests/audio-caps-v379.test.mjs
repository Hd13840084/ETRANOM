import assert from 'node:assert/strict';import fs from 'node:fs';
const a=fs.readFileSync('assets/audio-v225.js','utf8');
for(const x of ['v379 audio caps','music:S.audio.music!==false','clamp(S.audio.volume,0,1)'])assert(a.includes(x),x);
console.log('audio-caps-v379 ok');

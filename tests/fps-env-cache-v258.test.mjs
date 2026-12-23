import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/fps-env-cache-v258.js','utf8');
assert(idx.includes('fps-env-cache-v258')&&idx.includes('v258'),'v258 wired');
assert(js.includes('Math.floor(cx/160)'),'cell cache key');
assert(js.includes('orig(cx,cy,rad)'),'original selection preserved');
console.log('fps-env-cache-v258 ok');

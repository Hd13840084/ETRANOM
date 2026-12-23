import assert from 'node:assert/strict';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),m=fs.readFileSync('assets/mail-mount-story-v222.js','utf8');
assert(/BUILD='2026-12-23-[^']+-v37\d'/.test(idx));
for(const x of ['__mountStoryCaps376','equippedOwnedOnly:true','storyChapters:10',
'Object.keys(MOUNTS)','!owned[S.mounts.equipped]','i<STORY.length',
'S.story.choices[i]===0||S.story.choices[i]===1'])assert(m.includes(x),x);
assert(!m.includes('S.mounts.owned=S.mounts.owned||{}'),'no raw owned');
console.log('mount-story-caps-v376 ok');

import assert from 'node:assert/strict';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
assert(/BUILD='2026-12-23-[^']+-v384'/.test(idx));
const m=fs.readFileSync('assets/ash-missions-v216.js','utf8');
for(const x of ['v384 mission caps','Math.min(need,Math.floor(S.missions.prog[q[0]]))','Math.min(3650,Math.floor(S.missions.streak)||0)'])assert(m.includes(x),x);
const mail=fs.readFileSync('assets/mail-mount-story-v222.js','utf8');
for(const x of ['claimMailIdx','window.__mailIds','Math.min(999999999,Math.floor(data.coins))'])assert(mail.includes(x),x);
assert(!mail.includes("claimMail(\\''+"),'no raw mail id in onclick');
console.log('mission-mail-caps-v384 ok');

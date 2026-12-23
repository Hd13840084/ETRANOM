import assert from 'node:assert';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
assert(idx.includes('companion-named-feed-v349'));assert(idx.includes('function cheapestFeed'));assert(idx.includes("kind:'named'"));assert(idx.includes('bond:3'));
console.log('companion-named-feed-v349 ok');

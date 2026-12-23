import assert from 'node:assert';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),env=fs.readFileSync('assets/env-props-v235.js','utf8');
const meta=idx.match(/etranom-build" content="([^"]+)"/)[1],build=idx.match(/const BUILD='([^']+)'/)[1];
assert.equal(meta,build);assert.match(build,/world-identity-minimap-v639/);assert.ok(!idx.includes('?v=623'),'stale cache');
assert.match(env,/v609 city gate flanks/);assert.match(env,/v610 entrance-side lantern/);assert.match(env,/v611 boss-door right flank/);
console.log('world-identity-minimap-v639 ok');

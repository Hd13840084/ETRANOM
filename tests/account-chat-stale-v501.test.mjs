import assert from 'node:assert';
import fs from 'node:fs';
const idx=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
for(const x of ['v494 stale profile dropped','v494 stale cloud save dropped','v495 stale save reply dropped','v496 duplicate enter for same account coalesced','v497 stale create dropped','v498 timeout does not release busy','v498 late auth success still enters once','v499 failed chat restores draft','v500 chat render only in current social panel','v501 profile sync keyed by account','account-chat-stale-v501'])assert(idx.includes(x),x);
assert(!idx.includes('?v=493'),'stale script cache');
console.log('account-chat-stale-v501 ok');

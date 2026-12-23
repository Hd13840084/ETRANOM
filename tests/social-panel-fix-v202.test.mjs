import assert from 'node:assert';import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
assert.ok(html.includes("const BUILD='2026-12-23-market-auction-trade-v203'"),'build v202');
assert.ok(html.includes('function showOnline(){try{'),'social panel guarded');
assert.ok(html.includes('پنل اجتماع باز نشد'),'honest error toast, no silent fail');
assert.ok(html.includes('Array.isArray(list)?list:[]'),'friends sanitize array guard');
assert.ok(html.includes('انجمن من')&&html.includes('گروه من')&&html.includes('دوستان من'),'guild/party/friends sections kept');
console.log('social-panel-fix-v202 ok: guarded showOnline, honest error, array guards');

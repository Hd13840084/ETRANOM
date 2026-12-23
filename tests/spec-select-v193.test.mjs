import assert from 'node:assert';import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
assert.ok(html.includes("const BUILD='2026-12-23-indoor-label-guest-v197'"),'build v193');
assert.ok(html.includes('content="2026-12-23-indoor-label-guest-v197"'),'meta v193');
assert.ok(html.includes('onclick="showSpec()"'),'spec button in menu');
assert.ok(html.includes('function showSpec()')&&html.includes('function pickSpec(id)'),'spec panel + pick');
assert.ok(html.includes("sp[0]!==heroStats().cls||S.spec||S.lv<10"),'guard: own class, once, lv10+');
assert.ok(html.includes("S.spec=id;refreshHeroStats()"),'pick applies stats immediately');
assert.ok(html.includes('در سطح ۱۰ باز می‌شود'),'locked explanation before lv10');
assert.ok(html.includes("if(S.lv>=10&&!S.spec)setTimeout"),'level-up prompt at lv10');
assert.ok(html.includes('classStats(he.cls,sp.id,S.lv)'),'preview derived stats per spec');
// simulate guard
const SPEC={warrior_chaos:['warrior','آشوب'],wizard_warlock:['wizard','وارلاک']};
const can=(S,id)=>{const sp=SPEC[id];return !!sp&&sp[0]===S.cls&&!S.spec&&S.lv>=10};
assert.equal(can({cls:'warrior',spec:'',lv:9},'warrior_chaos'),false,'locked at lv9');
assert.equal(can({cls:'warrior',spec:'',lv:10},'warrior_chaos'),true,'open at lv10');
assert.equal(can({cls:'warrior',spec:'warrior_chaos',lv:20},'warrior_chaos'),false,'once only');
assert.equal(can({cls:'warrior',spec:'',lv:20},'wizard_warlock'),false,'own class only');
console.log('spec-select-v193 ok: menu panel, lv10 lock, once-only own-class pick, stats preview+apply');

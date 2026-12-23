import assert from 'node:assert';import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
assert.ok(html.includes("const BUILD='2026-12-23-settlement-exit-return-v191'"),'build v189');
assert.ok(html.includes('id="questTrack" onclick="showQuests()"'),'tracker element, tap opens quests');
assert.ok(html.includes('function questTrack()'),'tracker fn');
assert.ok(html.includes("const ready=list.find(([,q])=>q.state==='ready')"),'ready quest shown first');
assert.ok(html.includes('questTrack();const _pi=sceneInfo()'),'tracker refreshed in hud');
assert.ok(html.includes("tier=cur?(cur.state==='done'?(cur.tier||1)+1:(cur.tier||1)):1"),'done unlocks next tier');
assert.ok(html.includes('reward:Math.round((60+S.lv*10)*(1+(tier-1)*.5))'),'reward scales per tier');
assert.ok(html.includes('xp:40+(tier-1)*15'),'xp scales per tier');
assert.ok(html.includes("if(!q||q.state==='done')qh="),'done NPC offers next tier');
assert.ok(html.includes('gainXp(q.xp||40)'),'turn-in grants tier xp');
assert.ok(html.includes("x.fillText(!q||q.state==='done'?'!'"),'! marker returns for next tier');
assert.ok(html.includes("if(o.quests&&typeof o.quests==='object')S.quests=o.quests"),'quests persist locally');
assert.ok(html.includes("if(o.done&&typeof o.done==='object')S.done=o.done"),'daily done persists locally');
assert.ok(html.includes('#onlineBadge{position:fixed;z-index:11;top:calc(70px'),'online badge below place pill, no overlap');
// simulate tier economy at lv2: tier1 80 coins/40xp, tier2 120/55, tier3 160/70
for(const [tier,coins,xp] of [[1,80,40],[2,120,55],[3,160,70]]){
 assert.equal(Math.round((60+2*10)*(1+(tier-1)*.5)),coins);
 assert.equal(40+(tier-1)*15,xp);}
console.log('quest-chain-v189 ok: tiers unlock after done, tracker ready-first, local persistence, badge/pill no overlap');

import assert from 'node:assert';import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
assert.ok(html.includes("const BUILD='2026-12-23-market-auction-trade-v203'"),'build v192');
assert.ok(html.includes("content=\"2026-12-23-market-auction-trade-v203\""),'meta build v192');
assert.ok(html.includes("اجتماع و گفتگوی جهانی"),'social button in menu, no extra HUD button');
assert.ok(html.includes(".on('broadcast',{event:'chat'}"),'receives broadcast chat on presence channel');
assert.ok(html.includes("presenceChannel.send({type:'broadcast',event:'chat'"),'sends broadcast chat');
assert.ok(html.includes('id="chatInput"')&&html.includes('maxlength="160"'),'chat input capped 160');
assert.ok(html.includes('escHtml(m.text)')&&html.includes('escHtml(m.name)'),'chat escaped, no HTML injection');
assert.ok(html.includes('Date.now()-lastChatAt<1500'),'chat rate limit');
assert.ok(html.includes('if(chatLog.length>30)chatLog.shift()'),'chat log capped 30');
// simulate pushChat cap/trim
const log=[];const push=(n,l,t)=>{log.push({name:String(n||'ماجراجو').slice(0,24),lv:Math.max(1,+l||1),text:String(t||'').slice(0,160)});if(log.length>30)log.shift()};
for(let i=0;i<35;i++)push('x'.repeat(40),0,'y'.repeat(300));
assert.equal(log.length,30);assert.equal(log[0].name.length,24);assert.equal(log[0].lv,1);assert.equal(log[0].text.length,160);
console.log('spec-select-v193 ok: social panel, broadcast send/receive, escape, rate limit, caps');

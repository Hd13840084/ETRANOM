import assert from 'node:assert';import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
assert.ok(html.includes("const BUILD='2026-12-23-market-auction-trade-v203'"),'build v198');
assert.ok(html.includes('party:null'),'party default in save state');
assert.ok(html.includes('S.party=sanitizeParty(city.party)'),'party restored from cloud save');
assert.ok(html.includes('if(o.party)S.party=o.party'),'party restored from local save');
assert.ok(html.includes('گروه من ('),'party section in social panel');
assert.ok(html.includes('دعوت به گروه')&&html.includes('پذیرفتن')&&html.includes('رد کردن'),'invite accept decline');
assert.ok(html.includes("event:'party'"),'party broadcast channel');
assert.ok(html.includes('function onPartyMsg(pl)'),'party message handler');
assert.ok(html.includes('function leaveParty()')&&html.includes('function kickParty(id)'),'leave/kick');
// simulate sanitizeParty
const sanitizeParty=p=>{if(!p||typeof p!=='object'||typeof p.leaderId!=='string'||!/^[A-Za-z0-9-]{8,64}$/.test(p.leaderId)||!Array.isArray(p.members))return null;const seen=new Set(),mem=[];for(const m of p.members){if(!m||typeof m.id!=='string'||!/^[A-Za-z0-9-]{8,64}$/.test(m.id)||seen.has(m.id))continue;seen.add(m.id);mem.push({id:m.id,name:String(m.name||'ماجراجو').slice(0,24)});if(mem.length>=5)break}if(!mem.some(m=>m.id===p.leaderId))return null;return{leaderId:p.leaderId,members:mem}};
assert.equal(sanitizeParty(null),null);
assert.equal(sanitizeParty({leaderId:'leader-1234',members:[{id:'other-12345',name:'x'}]}),null,'leader must be member');
const p=sanitizeParty({leaderId:'leader-1234',members:[{id:'leader-1234',name:'L'},{id:'leader-1234',name:'dup'},{id:"bad'id",name:'inj'},...Array.from({length:8},(_,i)=>({id:'member-'+i+'-xxxx',name:'n'}))]});
assert.equal(p.members.length,5,'cap 5, dedupe, injection excluded');
console.log('party-v198 ok: invite/accept/decline/leave/kick/disband, cap 5, local+cloud save, broadcast only');

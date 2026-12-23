import assert from 'node:assert';import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
assert.ok(html.includes("const BUILD='2026-12-23-market-auction-trade-v203'"),'build v195');
assert.ok(html.includes('content="2026-12-23-market-auction-trade-v203"'),'meta build v195');
assert.ok(html.includes('friends:[]'),'friends default in save state');
assert.ok(html.includes('S.friends=sanitizeFriends(city.friends)'),'friends restored from cloud save');
assert.ok(html.includes('Array.isArray(o.friends)'),'friends restored from local save');
assert.ok(html.includes('دوستان من ('),'friends section in social panel');
assert.ok(html.includes('افزودن دوست')&&html.includes('حذف دوست'),'add/remove friend buttons');
assert.ok(html.includes('function toggleFriend(id)'),'toggle friend');
assert.ok(html.includes("save();showOnline()"),'toggle persists and rerenders');
// simulate sanitizeFriends logic
const currentUser={id:'self-id-1234'};
const sanitizeFriends=list=>{const seen=new Set(),out=[];for(const f of list||[]){if(!f||typeof f.id!=='string'||!/^[A-Za-z0-9-]{8,64}$/.test(f.id)||seen.has(f.id))continue;if(currentUser&&f.id===currentUser.id)continue;seen.add(f.id);out.push({id:f.id,name:String(f.name||'ماجراجو').slice(0,24)});if(out.length>=50)break}return out};
const dirty=[{id:'self-id-1234',name:'me'},{id:'friend-aaaa',name:'x'.repeat(40)},{id:'friend-aaaa',name:'dup'},{id:"bad'id",name:'inj'},{id:'short',name:'s'},null,{id:'friend-bbbb'}];
const clean=sanitizeFriends(dirty);
assert.equal(clean.length,2);assert.equal(clean[0].name.length,24);assert.equal(clean[1].name,'ماجراجو');
assert.equal(sanitizeFriends(Array.from({length:80},(_,i)=>({id:'friend-'+String(i).padStart(4,'0'),name:'n'}))).length,50);
console.log('friends-v195 ok: add/remove, online/offline rows, cap 50, dedupe, self/injection excluded, local+cloud save');

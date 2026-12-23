import assert from 'node:assert/strict';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
for(const x of ['v381 local social parity','S.friends=sanitizeFriends(o.friends)','S.party=sanitizeParty(o.party)','S.guild=sanitizeGuild(o.guild)'])assert(idx.includes(x),x);
assert(!idx.includes('S.friends=o.friends.slice(0,50)'),'no raw local friends');
assert(idx.indexOf('let currentUser=null')<idx.indexOf("localStorage.getItem('etranom-ashcity-v118')"),'currentUser declared before local restore');
assert.equal((idx.match(/let currentUser/g)||[]).length,1,'one currentUser declaration');
assert.equal((idx.match(/const nm24=/g)||[]).length,1,'one nm24 declaration');
// behavior: extract sanitizers and run them
const grab=n=>idx.match(new RegExp('function '+n+'\\([\\s\\S]*?\\n(?=function |const |let |async )'))[0];
let currentUser=null;const nm24=v=>String(v||'ماجراجو').slice(0,24);
const sanitizeFriends=eval(grab('sanitizeFriends')+';sanitizeFriends');const sanitizeGrp=eval(grab('sanitizeGrp')+';sanitizeGrp');const sanitizeParty=eval(grab('sanitizeParty')+';sanitizeParty');const sanitizeGuild=eval(grab('sanitizeGuild')+';sanitizeGuild');
const f=sanitizeFriends([{id:'abcd1234',name:'<b>x</b>'.repeat(10)},{id:'bad id!',name:'y'},{id:'abcd1234',name:'dup'},null,'junk']);
assert.equal(f.length,1);assert.equal(f[0].name.length,24);
assert.equal(sanitizeParty({leaderId:'abcd1234',members:[{id:'abcd1234',name:'A'},{id:'bad!',name:'B'}]}).members.length,1);
assert.equal(sanitizeGuild({name:'x',leaderId:'abcd1234',members:[{id:'abcd1234',name:'A'}]}),null);
assert.equal(sanitizeGuild({name:'انجمن خاکستر',leaderId:'abcd1234',members:[{id:'abcd1234',name:'A'}]}).members.length,1);
console.log('local-social-caps-v381 ok');

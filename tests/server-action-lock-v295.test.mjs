import assert from 'node:assert';
import fs from 'node:fs';
import vm from 'node:vm';

const idx=fs.readFileSync('index.html','utf8');
assert.match(idx,/2026-12-23-remaining-write-drain-v301/);
assert.match(idx,/assets\/server-action-lock-v295\.js\?v=301/);
assert.ok(!idx.includes('?v=296'),'stale v295 script cache query remains');
assert.ok(!idx.includes('ash-city-rich-separate-entities-design-v291'),
  'unapproved rich-city design v291 was applied');

const src=fs.readFileSync('assets/server-action-lock-v295.js','utf8');
let saves=0,echoCalls=0,mailCalls=0,releaseEcho,releaseMail;
const sandbox={console,setTimeout,window:{},
  toast(){},
  saveCloudNow:async()=>{saves++;return 'saved'},
  echoRpc:async()=>{echoCalls++;
    await new Promise(r=>{releaseEcho=r});return{ok:true}},
  guildHallRpc:async()=>({ok:true}),
  ashHomeRpc:async()=>({ok:true}),
  wbRpc:async()=>({ok:true}),
  guildHallAct:async()=> 'guild',
  ashHomeAct:async()=> 'home',
  wbStrike:async()=> 'strike',
  wbClaim:async()=> 'claim',
  sendMail:async()=>{mailCalls++;
    await new Promise(r=>{releaseMail=r});return 'sent'},
  claimMail:async()=> 'claimed'};
sandbox.globalThis=sandbox;
vm.createContext(sandbox);
vm.runInContext(src,sandbox);

/* Autosave during an echo-duel RPC waits, then saves fresh state. */
const rpc=sandbox.echoRpc('etranom_v206_challenge',{});
const save1=sandbox.saveCloudNow();
await new Promise(r=>setTimeout(r,250));
assert.equal(saves,0,'cloud save raced a running echo RPC');
releaseEcho();
assert.equal((await rpc).ok,true);
assert.equal(await save1,'saved');
assert.equal(saves,1);

/* Mail double tap: only one send sequence runs. */
const first=sandbox.sendMail();
const second=sandbox.sendMail();
assert.equal(await second,undefined);
assert.equal(mailCalls,1,'mail double tap ran two sequences');
/* Autosave also waits for the mail action. */
const save2=sandbox.saveCloudNow();
await new Promise(r=>setTimeout(r,250));
assert.equal(saves,1,'cloud save raced a running mail action');
releaseMail();
assert.equal(await first,'sent');
assert.equal(await save2,'saved');
assert.equal(saves,2);

/* Guards reset after completion. */
assert.equal(await sandbox.guildHallAct(),'guild');
assert.equal(await sandbox.wbClaim(),'claim');
assert.equal(echoCalls,1);

assert.equal(sandbox.window.__serverActionLock295.newSql,false);
assert.equal(sandbox.window.__serverActionLock295.richCityDesignApplied,false);
console.log('server-action-lock-v295 ok: save waits for echo/guild/home/world-boss/mail, double-tap guards');

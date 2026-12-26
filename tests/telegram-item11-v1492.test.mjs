import assert from 'node:assert';
import {onRequest} from '../functions/telegram.js';
const get=await onRequest({request:new Request('https://x/telegram'),env:{}});
const gj=await get.json();
assert.equal(gj.configured,false,'honest not configured without secrets');
assert.deepEqual(gj.commands,['/start','/help','/play']);
const post=await onRequest({request:new Request('https://x/telegram',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({message:{chat:{id:1},text:'/play'}})}),env:{}});
assert.ok([200,401,503].includes(post.status),'webhook no-token safe status '+post.status);
console.log('telegram-item11-v1492 PASS configured honest, commands, no-token safe');

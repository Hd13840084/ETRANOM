import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const idx=readFileSync('index.html','utf8');
const fn=readFileSync('functions/telegram.js','utf8');
const doc=readFileSync('docs/telegram-bot-v1252.md','utf8');
assert.match(idx,/etranom-build" content="2026-12-25-etranom-v1252"/);
assert.match(idx,/const BUILD='2026-12-25-etranom-v1252'/);
assert.equal((idx.match(/\?v=1252/g)||[]).length,142);
assert.match(idx,/__telegram1252=\{miniApp:true,sameGameAccount:true/);
assert.match(idx,/telegram-web-app\.js/);
assert.match(fn,/TELEGRAM_BOT_TOKEN/);
assert.match(fn,/x-telegram-bot-api-secret-token/);
assert.match(fn,/web_app: \{ url \}/);
assert.doesNotMatch(fn,/bot\d{6,}:[A-Za-z0-9_-]{20,}/,'no token in repo');
assert.match(doc,/BotFather/);
assert.match(doc,/setWebhook/);
assert.match(doc,/هرگز در چت نفرست/);
const {onRequest,__telegram1252}=await import('../functions/telegram.js');
assert.equal(__telegram1252.commandOf('/play@EtranomGameBot'),'play');
assert.equal(__telegram1252.commandOf('/start'),'start');
assert.equal(__telegram1252.commandOf('سلام'),'');
const health=await onRequest({request:new Request('https://x/telegram'),env:{}});
assert.equal((await health.json()).configured,false);
const noToken=await onRequest({request:new Request('https://x/telegram',{method:'POST',body:'{}'}),env:{}});
assert.equal(noToken.status,503);
let sent=null;
globalThis.fetch=async(url,opts)=>{sent={url,body:JSON.parse(opts.body)};return{ok:true}};
const ok=await onRequest({request:new Request('https://x/telegram',{method:'POST',
  headers:{'x-telegram-bot-api-secret-token':'s3cret'},
  body:JSON.stringify({message:{chat:{id:42},text:'/play'}})}),
  env:{TELEGRAM_BOT_TOKEN:'TESTTOKEN',TELEGRAM_WEBHOOK_SECRET:'s3cret'}});
assert.equal(ok.status,200);
assert.equal(sent.body.chat_id,42);
assert.match(sent.body.reply_markup.inline_keyboard[0][0].web_app.url,/tg=1/);
const bad=await onRequest({request:new Request('https://x/telegram',{method:'POST',
  headers:{'x-telegram-bot-api-secret-token':'wrong'},
  body:JSON.stringify({message:{chat:{id:42},text:'/play'}})}),
  env:{TELEGRAM_BOT_TOKEN:'TESTTOKEN',TELEGRAM_WEBHOOK_SECRET:'s3cret'}});
assert.equal(bad.status,401);
console.log('telegram-bot-v1252 ok');

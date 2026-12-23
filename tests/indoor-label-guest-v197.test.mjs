import assert from 'node:assert';import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
assert.ok(html.includes("const BUILD='2026-12-23-indoor-label-guest-v197'"),'build v197');
assert.ok(html.includes('content="2026-12-23-indoor-label-guest-v197"'),'meta build v197');
assert.ok(html.includes('function label(px,py,text,acc,size,noStack)'),'label noStack arg');
assert.ok(html.includes('if(noStack&&(py<viewBox.y0+(viewBox.top||0)+fs*1.42'),'fixed labels skip instead of stacking under HUD');
assert.ok(html.includes("label(z.cx,150,b.icon+' '+b.npc+' — '+b.name,b.acc,32,true)"),'indoor title noStack');
assert.ok(html.includes('255,b.icon+\' \'+s,b.acc,28,true)'),'indoor sections noStack');
assert.ok(html.includes("label(z.cx,1612,'⬇️ خروج',b.acc,30,true)"),'exit label noStack');
assert.ok(html.includes('const guestBase=NPC_BASE[((B.indexOf(b)>=0?B.indexOf(b):b.id.length)+5)%NPC_BASE.length]'),'guest offset from keeper');
// simulate: guest base never equals keeper base for any city building; label skip logic
const NPC_BASE=[0,4,8,12,16,20,24,28,32,36,39];
for(let i=0;i<11;i++)assert.notStrictEqual(NPC_BASE[(i+5)%11],NPC_BASE[i],'guest not keeper clone '+i);
const skip=(py,y0,top,fs,y1,bot)=>py<y0+top+fs*1.42||py>y1-bot;
assert.ok(skip(150,0,200,32,900,100),'title under HUD skipped');
assert.ok(!skip(150,-400,200,32,500,100),'title in clear view drawn');
assert.ok(skip(1612,800,200,30,1700,150),'exit under bottom button skipped');
console.log('indoor-label-guest-v197 ok: fixed indoor labels skip HUD stack, guest never keeper clone');

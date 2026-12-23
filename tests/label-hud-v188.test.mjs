import assert from 'node:assert';import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
assert.ok(html.includes("const BUILD='2026-12-23-settlement-exit-return-v191'"),'build v188');
assert.ok(html.includes('top:118/cam.z,bot:104/cam.z'),'HUD insets in world units');
assert.ok(html.includes('viewBox.y0+(viewBox.top||0)+fs*1.42'),'label box below top HUD');
assert.ok(html.includes('viewBox.y1-(viewBox.bot||0)'),'label above act button');
assert.ok(html.includes('if(_inY(150))label(z.cx,150'),'interior title in view only');
assert.ok(html.includes('if(_inY(255))b.sec.forEach'),'section labels in view only');
assert.ok(html.includes("if(_inY(1612))label(z.cx,1612,'⬇️ خروج'"),'exit label in view only');
assert.ok(!html.includes('ellipse(hero.x,hero.y+6,34,12'),'old detached ring gone');
assert.ok((html.match(/ellipse\(hero\.x,hero\.y\+2,32,10/g)||[]).length===4,'ring on feet city/settlement/region/interior');
// simulate clamp: phone portrait z=390/880, viewH=844/z
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
for(const [W,H,base] of [[390,844,880],[1920,1080,1240],[390,844,1020]]){
 const z=W/base,viewH=H/z,y0=0,y1=viewH,top=118/z,bot=104/z;
 for(const fs of [19,25,30,32]){
  const pyTop=clamp(-500,y0+top+fs*1.42,y1-bot); // label far above view
  assert.ok((pyTop-fs*1.36-y0)*z>=117,'box top below 118px HUD stack, screen '+(pyTop-fs*1.36)*z);
  const pyBot=clamp(99999,y0+top+fs*1.42,y1-bot); // exit label far below
  assert.ok((y1-pyBot)*z>=103,'label bottom above 104px act zone');
 }}
console.log('label-hud-v188 ok: labels clear of HUD top/bottom on phone+desktop, interior fixed labels in-view only, ring on feet');

import fs from 'node:fs';
const s=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const js=fs.readFileSync(new URL('../assets/danger-separate-v1161.js',import.meta.url),'utf8');
const doc=fs.readFileSync(new URL('../docs/rt-combat-frame-specs-v1255.md',import.meta.url),'utf8');
const a=(c,m)=>{if(!c){console.error('FAIL',m);process.exit(1)}};
a(s.includes('content="2026-12-25-etranom-v1255"'),'meta v1255');
a(s.includes("const BUILD='2026-12-25-etranom-v1255'"),'BUILD v1255');
a((s.match(/\?v=1255/g)||[]).length===142,'142 assets v1255');
a(!s.includes('?v=1254'),'no stale asset version');
for(const k of ['startBattle=function(mob)','battlePanel=function()','battleAct=function(){}',
 'rtCast1255','rtRoll1255','rtPotion1255','rtFood1255','rtMount1255','rtAuto1255',
 'aggroScan1255','foeTick1255','killFoe1255','heroDeath1255','drawOverlay1255',
 'battleVictoryHooks(mob,ee)','rollLoot(mob,ee,he)','companionGainXp(18)',
 'animationFramesHeldForApproval:true','idle1255()','RT.tele','RT.proj','RT.nums',
 'rtTarget','rtParty','rtFeed','rtCast','rtHp','rtMp','rtSt','rtSkills',
 'border-radius:50%','PvP آزاد','💀 '])a(js.includes(k),k);
a(!js.includes('openPanel(\'<h2>🏆 گزارش پایان نبرد'),'no card victory panel in RT engine');
a(doc.includes('در انتظار تأیید ارون')&&doc.includes('اعمال نشده'),'frame specs held');
console.log('rt-combat-v1255 ok');

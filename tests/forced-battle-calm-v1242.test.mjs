import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
const living=fs.readFileSync('assets/living-monsters-v227.js','utf8');
const faults=fs.readFileSync('assets/live-faults-v290.js','utf8');
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
ok(idx.includes('content="2026-12-25-etranom-v1242"'),'meta v1242');
ok(idx.includes("BUILD='2026-12-25-etranom-v1242'"),'BUILD v1242');
ok((idx.match(/\?v=1242/g)||[]).length===142,'142 assets ?v=1242');
ok(!idx.includes('?v=1241'),'no stale assets');
/* loading: living module activates mid lazy-load */
ok(living.includes('window.__modules1241total>0&&\n     !window.__modules1241done'),'no aggro while modules loading');
ok(living.includes("forcedCalm1242(10000,'loading-done')"),'10s grace after loading done');
ok(living.includes("forcedCalm1242(12000,'entry')"),'12s entry grace');
/* panels/map/auth/hidden/entrance */
ok(living.includes("classList.contains('panel-open')"),'panel DOM calm');
ok(living.includes('document.hidden'),'hidden tab calm');
ok(living.includes('entranceAnim'),'entrance anim calm');
ok(living.includes('panelCalm1201(90000)')&&living.includes('panelCalm1201(20000)'),'panel open/close calm kept');
ok(living.includes("forcedCalm1242(ms,'panel')"),'panel calm clears boss alert');
/* aggro radius/warning/contact/leash */
ok(living.includes('sight=sleeping?95:145'),'sight 145/95');
ok(living.includes('dt*(d<100?.22:.14)'),'warning 4.5-7.1s');
ok(living.includes("label(e.x,e.y-size-18,'❗'"),'visible warning mark');
ok(living.includes('if(d<40)'),'contact 40 only');
ok(living.includes('dist(e.x,e.y,hero.x,hero.y)>64'),'fled hero not teleported into battle');
ok(living.includes('d>260'),'leash 260');
ok(living.includes('e.speed*.82'),'chase slower, flee works');
ok(living.includes('e.alert-dt*1.1'),'alert fades fast');
/* safe zones */
ok(living.includes('safeNear1242'),'interact/gate/NPC safe bubble');
ok(faults.includes('[360,1420],[1690,1420],[360,620],[1690,620]'),'camp/ruins/shrine/watch safe');
ok(faults.includes('[1024,940]'),'centre fire safe');
ok(faults.includes('BOSS_ROOM_POS.boss'),'boss gate safe');
ok(faults.includes('S.lv<z.lv-2'),'under-level no ambush kept');
/* flee/victory/boss */
ok(faults.includes('livingCooldownUntil=Date.now()+90000'),'flee calm 90s');
ok(idx.includes('livingCooldownUntil=Date.now()+90000'),'index flee calm 90s');
ok(living.includes("forcedCalm1242(45000,'victory')"),'victory calm 45s');
ok(living.includes('b.alert+dt*.55'),'boss warning time');
ok(living.includes('if(d<84)'),'boss contact 84');
/* preserved loading/FPS/collision */
ok(idx.includes("_startFrame1240('watchdog-0.9s'),900"),'frame starts <=0.9s preserved');
ok((idx.match(/data-module1241=/g)||[]).length===142,'142 lazy modules preserved');
ok(idx.includes('perfScale=.85'),'sharp start preserved');
ok(living.includes('_livAcc1241>=1/60'),'updateLiving coalesced preserved');
console.log(fail?fail+' FAILURES':'ALL PASS');process.exit(fail?1:0);

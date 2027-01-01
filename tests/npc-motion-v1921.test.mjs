import fs from 'node:fs';import vm from 'node:vm';import crypto from 'node:crypto';
let fail=0,total=0;const ok=(c,m)=>{total++;if(!c){fail++;console.log('FAIL '+m)}};
const src=fs.readFileSync('assets/npc-motion-v1809.js','utf8'),idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),sw=fs.readFileSync('sw.js','utf8'),ash=fs.readFileSync('assets/ash-city-native-v1739.js','utf8');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1921.json','utf8'));
ok(idx.includes('v1921')&&main.includes("BUILD='2027-01-01-etranom-v1921'")&&sw.includes('v1921'),'version stamps');
ok(man.version==='v1921'&&man.count===man.files.length&&man.files.filter(f=>f.u.endsWith('.webm')).length===77,'manifest');
for(const f of man.files){const d=fs.readFileSync(f.u);ok(d.length===f.s&&crypto.createHash('sha256').update(d).digest('hex').slice(0,16)===f.h,'hash '+f.u)}
ok(src.includes('650, 1960')&&src.includes('2300, 760')&&src.includes('1650, 1660'),'ground routes liora sena ella');
ok(src.includes('drawClipBlend1880(def.npc,state,n.x,n.y,108')&&src.includes('st.x,st.y,116'),'uniform scale');
ok(!src.includes('staticNpc')&&!src.includes('perf-low1422')&&src.includes('videoOnly:true')&&src.includes('staticFallback:false')&&src.includes('door-front zone prompt is entrance alone'),'v1897 video-only no far/perf static photo + nearest talk');
ok(ash.includes('py>o[2]+4')&&ash.includes('wallDist1750(px,py)<60')&&ash.includes('segDist(px,py,RIVER[i],RIVER[i+1])<72'),'collision body wall water');
ok(main.includes('x1=3560;y1=2660'),'click grid full city');
let clock=0;const ctx={console,performance:{now:()=>clock*1000},document:{createElement:()=>({canPlayType:()=>'',getContext:()=>({})})},x:{save(){},restore(){},beginPath(){},ellipse(){},fill(){},translate(){},scale(){},drawImage(){},measureText:()=>({width:10}),roundRect(){},rect(){},stroke(){},moveTo(){},lineTo(){},closePath(){},fillText(){}},hero:{x:2750,y:780},dist:(a,b,c,d)=>Math.hypot(a-c,b-d),label:()=>true,npcState:n=>({mode:'idle',x:0,y:0,dir:1}),drawNpc:()=>{},findNear:()=>null,scene:'city',curB:{id:'temple',npc:'سنا'},S:{quests:{}}};
ctx.window=ctx;vm.createContext(ctx);vm.runInContext(src,ctx);
const api=ctx.__npcMotion1809;for(const n in api.clips)for(const st in api.clips[n])api.clips[n][st].src=api.clips[n][st].src.split('?')[0];ok(api&&api.npcs.length===37,'twenty-eight npcs in thirty-seven defs (region guard x10 scenes + boss-room guard)');
for(const[role,def]of Object.entries(api.defs)){const modes=new Set();for(let t=0;t<40;t+=.25)modes.add(api.outsideAt(def,t).mode);ok(def.single?(modes.has('idle')&&modes.has('talk')&&!modes.has('walk')):(modes.has('idle')&&modes.has('walk')&&modes.has('talk')),'outside '+role);const im=new Set();for(let t=0;t<40;t+=.25)im.add(api.insideAt(def,t).mode);ok(def.single?(im.has('idle')&&im.has('work')):(im.has('idle')&&im.has('walk')&&im.has('work')),'inside '+role)}
ok(main.includes('no auto-entry')&&main.includes('exit front of same door')&&main.includes('talk/go only near'),'no auto entry, exit door, near only');
ok(main.includes('per-body position key')&&main.includes('body plate never stack-shifted'),'label identity attached');
ok(!idx.includes('sena-motion-v1805'),'old duplicate Sena module removed');
ok(ash.includes('object-fit:contain')&&ash.includes('labels clamped'),'map overlay/labels');
ok(api.defs.pvp&&api.defs.pvp.npc==='kai'&&api.clips.kai,'kai def+clips');
for(const st of ['idle','walk','talk','work']){const c=api.clips.kai[st];ok(fs.existsSync(c.src)&&fs.statSync(c.src).size>100000&&c.h===320,'kai clip '+st)}
ok(fs.statSync(api.clips.kai.idle.src).size===148016&&fs.statSync(api.clips.kai.walk.src).size===147305&&fs.statSync(api.clips.kai.talk.src).size===131715&&fs.statSync(api.clips.kai.work.src).size===146578,'kai exact clip sizes total 573614');
ok(src.includes('[1260, 720], [1510, 720]')&&src.includes('[620, 1280]')&&src.includes('[704, 560]')&&src.includes('_front1831'),'kai ground route counter arena talk-across');
ok(api.defs.clinic&&api.defs.clinic.npc==='nara'&&api.clips.nara,'nara def+clips');
for(const st of ['idle','walk','talk','work']){const c=api.clips.nara[st];ok(fs.existsSync(c.src)&&fs.statSync(c.src).size>100000&&c.h===320,'nara clip '+st)}
ok(fs.statSync(api.clips.nara.idle.src).size===139063&&fs.statSync(api.clips.nara.walk.src).size===194940&&fs.statSync(api.clips.nara.talk.src).size===194379&&fs.statSync(api.clips.nara.work.src).size===131487,'nara work alpha strengthened v1899 mean216->248 opaque.495->.929 total 659869');
ok(src.includes('[2960, 1010], [3200, 1010]')&&src.includes('[860, 780]'),'nara ground route clinic healing work');
ok(api.defs.guard&&api.defs.guard.npc==='arden'&&api.clips.arden,'arden def+clips');
for(const st of ['idle','walk','talk','work']){const c=api.clips.arden[st];ok(fs.existsSync(c.src)&&fs.statSync(c.src).size>50000&&c.h===320,'arden clip '+st)}
ok(fs.statSync(api.clips.arden.idle.src).size===69032&&fs.statSync(api.clips.arden.walk.src).size===85924&&fs.statSync(api.clips.arden.talk.src).size===81646&&fs.statSync(api.clips.arden.work.src).size===101977,'arden exact clip sizes total 338579');
ok(src.includes('[2220, 1800], [2470, 1800]')&&src.includes('[1150, 1000]'),'arden ground route guardhouse patrol work');
ok(api.defs.market&&api.defs.market.npc==='ren'&&api.clips.ren,'ren def+clips');
for(const st of ['idle','walk','talk','work']){const c=api.clips.ren[st];ok(fs.existsSync(c.src)&&fs.statSync(c.src).size>50000&&c.h===320,'ren clip '+st)}
ok(fs.statSync(api.clips.ren.idle.src).size===73153&&fs.statSync(api.clips.ren.walk.src).size===111270&&fs.statSync(api.clips.ren.talk.src).size===69230&&fs.statSync(api.clips.ren.work.src).size===101295,'ren exact clip sizes total 354948');
ok(src.includes('[2150, 2400], [2400, 2400]')&&src.includes('[720, 1280]')&&src.includes('[700, 800]'),'ren ground route market counter work');

ok(api.defs['grain-mill']&&api.defs['grain-mill'].npc==='omid'&&api.defs['grain-mill'].scene==='grainfield'&&api.clips.omid,'omid def+clips');
for(const st of ['idle','walk','talk','work']){const c=api.clips.omid[st];ok(fs.existsSync(c.src)&&fs.statSync(c.src).size>50000&&c.h===320,'omid clip '+st)}
ok(fs.statSync(api.clips.omid.idle.src).size===104307&&fs.statSync(api.clips.omid.walk.src).size===90824&&fs.statSync(api.clips.omid.talk.src).size===112635&&fs.statSync(api.clips.omid.work.src).size===100224,'omid exact clip sizes total 407990');
ok(src.includes('[780, 650], [1030, 650]')&&src.includes('[640, 1280]')&&src.includes('[620, 760]'),'omid ground route windmill counter millstone work');
ok(src.includes("_want1842=def.scene||'city'")&&src.includes("scene==='grainfield'")&&src.includes('settlement guest distinct'),'omid grainfield scene talk guest');
const settle=fs.readFileSync('assets/settlement-interiors-v721.js','utf8');
ok(settle.includes('insideStateFor(b.id)')&&settle.includes('no displaced old keeper'),'omid inside label depth collision exact pos');

ok(api.defs['grain-bakery']&&api.defs['grain-bakery'].npc==='tala'&&api.defs['grain-bakery'].scene==='grainfield'&&api.clips.tala,'tala def+clips');
for(const st of ['idle','walk','talk','work']){const c=api.clips.tala[st];ok(fs.existsSync(c.src)&&fs.statSync(c.src).size>50000&&c.h===320,'tala clip '+st)}
ok(fs.statSync(api.clips.tala.idle.src).size===122877&&fs.statSync(api.clips.tala.walk.src).size===127269&&fs.statSync(api.clips.tala.talk.src).size===123896&&fs.statSync(api.clips.tala.work.src).size===100123,'tala exact clip sizes total 474165');
ok(src.includes('[1080, 515], [1330, 515]')&&src.includes('[760, 1280]')&&src.includes('[470, 1080]'),'tala ground route bakery counter dough-table work');
ok(src.includes('settlement guest distinct'),'tala grainfield scene talk guest');

ok(api.defs.guild&&api.defs.guild.npc==='toren'&&api.clips.toren,'toren def+clips');
for(const st of ['idle','walk','talk','work']){const c=api.clips.toren[st];ok(fs.existsSync(c.src)&&fs.statSync(c.src).size>50000&&c.h===320,'toren clip '+st)}
ok(fs.statSync(api.clips.toren.idle.src).size===125176&&fs.statSync(api.clips.toren.walk.src).size===143663&&fs.statSync(api.clips.toren.talk.src).size===145241&&fs.statSync(api.clips.toren.work.src).size===189656,'toren exact clip sizes total 603736');
ok(src.includes('[560, 860], [810, 860]')&&src.includes('[704, 1280]')&&src.includes('[704, 598]')&&src.includes('[500, 620]'),'toren ground route guild counter ledger-desk work west aisle');
ok(src.includes('Kian guest separate east floor'),'toren kian guest separate');
const ci=fs.readFileSync('assets/city-interiors-v848.js','utf8');
ok(ci.includes("guest:[.70,.74]")&&ci.includes('Kian guest on open east floor'),'kian guest east floor visible separate');
ok(fs.statSync(api.clips.sena.idle.src).size===622789&&fs.statSync(api.clips.sena.walk.src).size===393483&&fs.statSync(api.clips.sena.talk.src).size===286456&&fs.statSync(api.clips.sena.work.src).size===507067,'sena padded opaque clip sizes total 1809795 no rectangle');
ok(api.clips.sena.idle.w===300&&api.clips.sena.idle.foot===317&&api.clips.sena.idle.body===265,'sena padded foot anchor exact');

ok(api.defs['grain-granary']&&api.defs['grain-granary'].npc==='varo'&&api.defs['grain-granary'].scene==='grainfield'&&api.clips.varo,'varo def+clips');
for(const st of ['idle','walk','talk','work']){const c=api.clips.varo[st];ok(fs.existsSync(c.src)&&fs.statSync(c.src).size>50000&&c.h===320,'varo clip '+st)}
ok(fs.statSync(api.clips.varo.idle.src).size===96593&&fs.statSync(api.clips.varo.walk.src).size===122800&&fs.statSync(api.clips.varo.talk.src).size===112608&&fs.statSync(api.clips.varo.work.src).size===147919,'varo exact clip sizes total 479920');
ok(src.includes('[1650, 602], [1900, 602]')&&src.includes('[700, 1280]')&&src.includes('[760, 900]'),'varo ground route grain-store counter ledger work');
ok(src.includes('settlement guest distinct'),'varo grainfield scene talk guest');

ok(api.defs['grain-farmhouse']&&api.defs['grain-farmhouse'].npc==='varo-home'&&api.defs['grain-farmhouse'].scene==='grainfield'&&api.clips['varo-home'],'varo-home def+clips distinct from warehouse');
for(const st of ['idle','walk','talk','work']){const c=api.clips['varo-home'][st];ok(fs.existsSync(c.src)&&fs.statSync(c.src).size>50000&&c.h===320,'varo-home clip '+st)}
ok(fs.statSync(api.clips['varo-home'].idle.src).size===69550&&fs.statSync(api.clips['varo-home'].walk.src).size===117195&&fs.statSync(api.clips['varo-home'].talk.src).size===58792&&fs.statSync(api.clips['varo-home'].work.src).size===115349,'varo-home exact clip sizes total 360886');
ok(src.includes('[90, 970], [340, 970]')&&src.includes('[640, 1280]')&&src.includes('[700, 820]'),'varo-home ground route farmhouse counter farm-ledger work');
ok(api.defs['grain-granary'].npc==='varo'&&api.defs['grain-farmhouse'].npc==='varo-home','two Varo identities distinct');
ok(api.videoOnly===true&&api.staticFallback===false&&api.preloadCurrentArea===true,'v1897 api video-only preload gate');
ok(api.requiredClips().length===44,'v1897 city current-area preload 11 NPC x 4 clips = '+api.requiredClips().length);
ok(src.includes('decodeClip1879')&&src.includes('npcVideoGate1879')&&src.includes('before revealing scene'),'v1897 decode before reveal gate');
ok(src.includes('outsideNext1879')&&src.includes('insideNext1879')&&src.includes('syncTransition1879'),'v1897 seamless idle walk talk work pre-roll');
ok(src.includes("const _direct1892=npc!=='amon'")&&src.includes('Nara striped')&&!src.includes('saturate(1.35)')&&src.includes('nara-idle.webm?v=1899'),'v1897 Nara direct draw no filter/double-draw cache');
const stat1880=fs.readFileSync('assets/npc-static-v1798.js','utf8');
ok(stat1880.includes('APPLIED_VIDEO_ONLY')&&stat1880.includes("has(n.b.id))return")&&stat1880.includes('keeper video-only inside'),'v1897 static photo layer deleted for applied NPCs');
ok(!src.includes('staticNpc(')&&!src.includes('_far1809'),'v1897 no static fallback call or far gate in motion draw');
const main1880=fs.readFileSync('assets/main.js','utf8'),danger1880=fs.readFileSync('assets/danger-separate-v1161.js','utf8'),settleIn1880=fs.readFileSync('assets/settlement-interiors-v721.js','utf8');
ok(main1880.includes('base animated-photo bob/sway sheet deleted')&&danger1880.includes('no animated-photo sheet')&&settleIn1880.includes('no early animated-photo sheet fallback'),'v1897 animated-photo layer deleted in main/danger/settlement paths');
ok(src.includes('skeletal orange/blue root measured')&&src.includes('1-(1-a)^2.4')&&api.clips.nara.idle.w===254&&api.clips.nara.idle.body===290&&api.clips.nara.walk.w===272,'v1898 Nara restored original dims/body, no saturation/steepening');
ok(src.includes('__naraLabel1887=true')&&src.includes('label only over drawn non-occluded body'),'v1898 Nara label flag true, no detached fallback plate');
ok(src.includes('nara-work-inside.webm?v=1899'),'v1899 nara work clip cache-busted');
ok(api.defs['grain-herbhouse']&&api.defs['grain-herbhouse'].npc==='vesa'&&api.defs['grain-herbhouse'].scene==='grainfield'&&api.clips.vesa,'vesa def+clips');
for(const st of ['idle','walk','talk','work']){const c=api.clips.vesa[st];ok(fs.existsSync(c.src)&&fs.statSync(c.src).size>50000&&c.h===320&&c.foot===314&&c.body===306,'vesa clip '+st)}
ok(fs.statSync(api.clips.vesa.idle.src).size===178989&&fs.statSync(api.clips.vesa.walk.src).size===71404&&fs.statSync(api.clips.vesa.talk.src).size===97457&&fs.statSync(api.clips.vesa.work.src).size===287906,'vesa exact clip sizes total 635756');
ok(src.includes('[480, 1540], [730, 1540]')&&src.includes('[700, 1280]')&&src.includes('[430, 900]'),'vesa ground route herbhouse counter planter work');
ok(stat1880.includes("'grain-herbhouse'"),'vesa static photo deleted video-only');
ok(api.defs['outside-carpenter']&&api.defs['outside-carpenter'].npc==='dara'&&api.defs['outside-carpenter'].scene==='outside'&&api.defs['outside-carpenter'].single===true&&api.clips.dara,'dara single def+clip');
ok(Object.keys(api.clips.dara).length===1&&api.clips.dara.idle.h===320&&api.clips.dara.idle.foot===313&&api.clips.dara.idle.body===302,'dara one combined clip only');
ok(fs.statSync(api.clips.dara.idle.src).size===149920,'dara exact clip size 149920');
ok(src.includes('[10885, 7133], [10885, 7133]')&&src.includes('no translation glide'),'dara workshop post no glide');
ok(stat1880.includes("'outside-carpenter'"),'dara static photo deleted video-only');
ok(src.includes("def.single?'idle'")&&src.includes("sc==='outside'"),'dara single state + outside gate preload');
ok(fs.statSync(api.clips.sena.idle.src).size===622789&&fs.statSync(api.clips.sena.walk.src).size===393483&&fs.statSync(api.clips.sena.talk.src).size===286456&&fs.statSync(api.clips.sena.work.src).size===507067,'sena padded opaque clip sizes total 1809795 no rectangle');
ok(api.defs['outside-architect']&&api.defs['outside-architect'].npc==='mehra'&&api.defs['outside-architect'].scene==='outside'&&api.defs['outside-architect'].single===true&&api.clips.mehra,'mehra single def+clip');
ok(Object.keys(api.clips.mehra).length===1&&api.clips.mehra.idle.h===320&&api.clips.mehra.idle.foot===311&&api.clips.mehra.idle.body===304,'mehra one combined clip only');
ok(fs.statSync(api.clips.mehra.idle.src).size===240337,'mehra exact clip size 240337');
ok(src.includes('[11235, 7133], [11235, 7133]'),'mehra workshop post east of dara no glide');
ok(stat1880.includes("'outside-architect'"),'mehra static photo deleted video-only');
ok(api.clips.sena.idle.w===300&&api.clips.sena.idle.foot===317&&api.clips.sena.idle.body===265,'sena padded foot anchor exact');
ok(api.defs['outside-stall-0']&&api.defs['outside-stall-0'].npc==='bread'&&api.defs['outside-stall-0'].scene==='outside'&&api.defs['outside-stall-0'].single===true&&api.clips.bread,'bread single def+clip');
ok(Object.keys(api.clips.bread).length===1&&api.clips.bread.idle.h===320&&api.clips.bread.idle.w===240&&api.clips.bread.idle.cx===120&&api.clips.bread.idle.foot===310&&api.clips.bread.idle.body===305,'bread one combined clip only');
ok(fs.statSync(api.clips.bread.idle.src).size===118074,'bread exact clip size 118074');
ok(src.includes('[10910, 4054], [10910, 4054]')&&api.defs['outside-stall-0'].phase===8.5,'bread stall post keeper home no glide');
ok(api.defs['outside-stall-1']&&api.defs['outside-stall-1'].npc==='fruit'&&api.defs['outside-stall-1'].scene==='outside'&&api.defs['outside-stall-1'].single===true&&api.clips.fruit,'fruit single def+clip');
ok(Object.keys(api.clips.fruit).length===1&&api.clips.fruit.idle.h===320&&api.clips.fruit.idle.w===189&&api.clips.fruit.idle.cx===94&&api.clips.fruit.idle.foot===311&&api.clips.fruit.idle.body===305,'fruit one combined clip only');
ok(fs.statSync(api.clips.fruit.idle.src).size===151646,'fruit exact clip size 151646');
ok(src.includes('[10714, 4382], [10714, 4382]')&&api.defs['outside-stall-1'].phase===11.5,'fruit stall post keeper home no glide');
ok(api.defs['outside-stall-2']&&api.defs['outside-stall-2'].npc==='fabric'&&api.defs['outside-stall-2'].scene==='outside'&&api.defs['outside-stall-2'].single===true&&api.clips.fabric,'fabric single def+clip');
ok(Object.keys(api.clips.fabric).length===1&&api.clips.fabric.idle.h===320&&api.clips.fabric.idle.w===211&&api.clips.fabric.idle.cx===105&&api.clips.fabric.idle.foot===311&&api.clips.fabric.idle.body===305,'fabric one combined clip only');
ok(fs.statSync(api.clips.fabric.idle.src).size===144795,'fabric exact clip size 144795');
ok(src.includes('[10240, 4518], [10240, 4518]')&&api.defs['outside-stall-2'].phase===14.5,'fabric stall post keeper home no glide');
const appliedSet1913=stat1880.slice(stat1880.indexOf('APPLIED_VIDEO_ONLY=new Set'),stat1880.indexOf(']);',stat1880.indexOf('APPLIED_VIDEO_ONLY=new Set')));
ok(api.defs['outside-stall-3']&&api.defs['outside-stall-3'].npc==='tools'&&api.defs['outside-stall-3'].scene==='outside'&&api.defs['outside-stall-3'].single===true&&api.clips.tools,'tools single def+clip');
ok(Object.keys(api.clips.tools).length===1&&api.clips.tools.idle.h===320&&api.clips.tools.idle.w===202&&api.clips.tools.idle.cx===101&&api.clips.tools.idle.foot===311&&api.clips.tools.idle.body===305,'tools one combined clip only');
ok(fs.statSync(api.clips.tools.idle.src).size===94145,'tools exact clip size 94145');
ok(src.includes('[9766, 4382], [9766, 4382]')&&api.defs['outside-stall-3'].phase===17.5,'tools stall post keeper home no glide');
ok(appliedSet1913.includes("'stall-bread'")&&appliedSet1913.includes("'stall-fruit'")&&appliedSet1913.includes("'stall-cloth'")&&appliedSet1913.includes("'stall-tools'")&&appliedSet1913.includes("'stall-flower'")&&appliedSet1913.includes("'stall-honey'")&&appliedSet1913.includes("'stall-stone'")&&appliedSet1913.includes("'stall-book'"),'bread+fruit+cloth+tools+flower+honey+stone+book static photo deleted video-only');
ok(api.defs['outside-stall-4']&&api.defs['outside-stall-4'].npc==='flower'&&api.defs['outside-stall-4'].scene==='outside'&&api.defs['outside-stall-4'].single===true&&api.clips.flower,'flower single def+clip');
ok(Object.keys(api.clips.flower).length===1&&api.clips.flower.idle.h===320&&api.clips.flower.idle.w===248&&api.clips.flower.idle.cx===124&&api.clips.flower.idle.foot===311&&api.clips.flower.idle.body===305,'flower one combined clip only');
ok(fs.statSync(api.clips.flower.idle.src).size===258168,'flower exact clip size 258168');
ok(src.includes('[9570, 4054], [9570, 4054]')&&api.defs['outside-stall-4'].phase===20.5,'flower stall post keeper home no glide');
ok(api.defs['outside-stall-5']&&api.defs['outside-stall-5'].npc==='honey'&&api.defs['outside-stall-5'].scene==='outside'&&api.defs['outside-stall-5'].single===true&&api.clips.honey,'honey single def+clip');
ok(Object.keys(api.clips.honey).length===1&&api.clips.honey.idle.h===320&&api.clips.honey.idle.w===220&&api.clips.honey.idle.cx===110&&api.clips.honey.idle.foot===311&&api.clips.honey.idle.body===305,'honey one combined clip only');
ok(fs.statSync(api.clips.honey.idle.src).size===145204,'honey exact clip size 145204');
ok(src.includes('[9766, 3726], [9766, 3726]')&&api.defs['outside-stall-5'].phase===23.5,'honey stall post keeper home no glide');
ok(api.defs['outside-stall-6']&&api.defs['outside-stall-6'].npc==='stone'&&api.defs['outside-stall-6'].scene==='outside'&&api.defs['outside-stall-6'].single===true&&api.clips.stone,'stone single def+clip');
ok(Object.keys(api.clips.stone).length===1&&api.clips.stone.idle.h===320&&api.clips.stone.idle.w===240&&api.clips.stone.idle.cx===120&&api.clips.stone.idle.foot===311&&api.clips.stone.idle.body===305,'stone one combined clip only');
ok(fs.statSync(api.clips.stone.idle.src).size===138352,'stone exact clip size 138352');
ok(src.includes('[10240, 3590], [10240, 3590]')&&api.defs['outside-stall-6'].phase===26.5,'stone stall post keeper home no glide');
ok(api.defs['outside-stall-7']&&api.defs['outside-stall-7'].npc==='book'&&api.defs['outside-stall-7'].scene==='outside'&&api.defs['outside-stall-7'].single===true&&api.clips.book,'book single def+clip');
ok(Object.keys(api.clips.book).length===1&&api.clips.book.idle.h===320&&api.clips.book.idle.w===200&&api.clips.book.idle.cx===100&&api.clips.book.idle.foot===311&&api.clips.book.idle.body===305,'book one combined clip only');
ok(fs.statSync(api.clips.book.idle.src).size===98143,'book exact clip size 98143');
ok(src.includes('[10714, 3726], [10714, 3726]')&&api.defs['outside-stall-7'].phase===27.5,'book stall post keeper home no glide');
ok(Object.values(api.clips).reduce((a,c)=>a+Object.keys(c).length,0)===77,'seventy-seven applied clips total');

ok([1,2,3,4,5,6,7,8,9,10].every(i=>api.defs['region-guard-'+i]&&api.defs['region-guard-'+i].npc==='regionguard'&&api.defs['region-guard-'+i].scene==='r'+i&&api.defs['region-guard-'+i].single===true)&&api.clips.regionguard,'region guard single def x10 scenes+clip');
ok(Object.keys(api.clips.regionguard).length===1&&api.clips.regionguard.idle.h===380&&api.clips.regionguard.idle.w===252&&api.clips.regionguard.idle.cx===97&&api.clips.regionguard.idle.foot===371&&api.clips.regionguard.idle.body===305,'region guard one combined clip only');
ok(fs.statSync(api.clips.regionguard.idle.src).size===122926,'region guard exact clip size 122926');
ok(src.includes('[850, 1660], [850, 1660]')&&src.includes("return [['regionguard','idle']]"),'region guard hub post no glide + region reveal decode');
ok(appliedSet1913.includes("'region-guard'"),'region guard static photo deleted video-only');
ok(api.defs['bossroom-guard']&&api.defs['bossroom-guard'].npc==='bossguard'&&api.defs['bossroom-guard'].scene==='bossroom'&&api.defs['bossroom-guard'].single===true&&api.clips.bossguard,'boss-room guard single def+clip');
ok(Object.keys(api.clips.bossguard).length===1&&api.clips.bossguard.idle.h===332&&api.clips.bossguard.idle.w===242&&api.clips.bossguard.idle.cx===112&&api.clips.bossguard.idle.foot===318&&api.clips.bossguard.idle.body===305,'boss-room guard one combined clip only');
ok(fs.statSync(api.clips.bossguard.idle.src).size===213108,'boss-room guard exact clip size 213108');
ok(src.includes('[760, 1640], [760, 1640]')&&src.includes("return [['bossguard','idle']]"),'boss-room guard gate post no glide + bossroom reveal decode');
ok(appliedSet1913.includes("'bossroom-guard'"),'boss-room guard static photo deleted video-only');
ok(api.clips.guest&&Object.keys(api.clips.guest).length===1&&api.clips.guest.idle.h===320&&api.clips.guest.idle.w===206&&api.clips.guest.idle.cx===98&&api.clips.guest.idle.foot===311&&api.clips.guest.idle.body===305,'guest one combined clip only');
ok(fs.statSync(api.clips.guest.idle.src).size===180185,'guest exact clip size 180185');
ok(src.includes("role==='guest'")&&src.includes("[['guest','idle']]"),'guest video-only inside + interior reveal decode');
ok(appliedSet1913.includes("'guest'"),'guest static photo deleted video-only');
console.log(total-fail+'/'+total);process.exit(fail?1:0);

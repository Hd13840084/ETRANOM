import assert from 'node:assert';import fs from 'node:fs';
const m=fs.readFileSync('assets/main.js','utf8'),i=fs.readFileSync('index.html','utf8');
assert(m.includes('function gateDom1425()')&&m.includes('MutationObserver')&&m.includes('__miniPaint1425'));
assert(i.includes('etranom-v1425')&&i.includes('#cv{position:fixed;inset:0;width:100%;height:100%;touch-action:none;display:block;background:transparent}'));
// execute real gate with stubs
const src=m.slice(m.indexOf('const _domGate1425'),m.indexOf('window.__gateDom1425'));
function mk(id,cls='',disp=''){return{id,isConnected:true,style:{display:disp},classList:{contains:c=>cls.split(' ').includes(c)},remove(){this.isConnected=false}}}
const roots={authGate:mk('authGate','hidden'),createGate:mk('createGate'),panelWrap:mk('panelWrap','','none'),status:mk('status'),pot:mk('pot'),onlineBadge:mk('onlineBadge','','none'),questTrack:mk('questTrack','','none')};
globalThis.window={__entered1272:true};
globalThis.document={body:{appendChild(e){e.isConnected=true}},getElementById:id=>roots[id]||null};
globalThis.authOpen=false;globalThis.panelOpen=false;
eval(src+';globalThis.__g=gateDom1425');
assert.equal(globalThis.__g(),7);assert(Object.values(roots).every(e=>!e.isConnected),'hidden roots detached');
// showing create/panel/auth reattaches
roots.createGate.classList={contains:c=>c==='show'};globalThis.panelOpen=true;roots.panelWrap.style.display='flex';roots.authGate.classList={contains:()=>false};
globalThis.__g();assert(roots.createGate.isConnected&&roots.panelWrap.isConnected&&roots.authGate.isConnected,'shown roots reattached');
assert(!roots.status.isConnected&&!roots.pot.isConnected,'display-none HUD stays detached');
console.log('v1425 PASS');

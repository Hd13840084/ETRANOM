import assert from 'node:assert';import fs from 'node:fs';
const d=fs.readFileSync('assets/danger-separate-v1161.js','utf8'),i=fs.readFileSync('index.html','utf8'),m=fs.readFileSync('assets/main.js','utf8');
// every append path is gated: central gate, zone-only drawOverlay, node-only drawNodes, detached creation
assert(d.includes('function gateCanvases1424()'));
assert(!d.includes('if(!window.__overlayHidden1419)document.body.appendChild(oc)'),'creation must not append');
assert(d.includes("kind!=='zone'){if(oc.isConnected)oc.remove()"),'drawOverlay safe guard');
assert((d.match(/gateCanvases1424\(\)/g)||[]).length>=3,'gate at tick start+end');
// execute the real gate with stubs: safe market detaches both, zone combat attaches battle only
const gateSrc=d.slice(d.indexOf('function gateCanvases1424()'),d.indexOf('function tick1255()'));
function mkCanvas(){return{isConnected:true,style:{},remove(){this.isConnected=false}}}
let scene='interior-ren',info=null;
const battle=mkCanvas(),world=mkCanvas();
globalThis.window={__worldCanvas1423:world};
globalThis.document={body:{appendChild(c){c.isConnected=true}},getElementById:()=>world,querySelectorAll:()=>[battle,world].filter(c=>c.isConnected)};
globalThis.RT={oc:battle,foes:[{}],proj:[],tele:[],fx:[{}],nums:[],cast:null,target:{}};
globalThis.sceneInfo=()=>info;
eval(gateSrc+';globalThis.__gate=gateCanvases1424');
scene='interior-ren';info=null;assert.equal(globalThis.__gate(),false);assert(!battle.isConnected&&!world.isConnected,'safe detached');
scene='z1_1';info={kind:'zone'};assert.equal(globalThis.__gate(),true);assert(battle.isConnected&&world.isConnected,'zone combat attached');
scene='outside';info=null;RT.foes=[];RT.fx=[];RT.target=null;assert.equal(globalThis.__gate(),false);assert(!battle.isConnected&&world.isConnected,'outside nodes only');
assert(i.includes('etranom-v1424')&&i.includes('danger-separate-v1161.js?v=1424')&&m.includes('etranom-v1424'));
console.log('v1424 PASS');

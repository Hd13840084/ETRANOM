import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const env=fs.readFileSync('assets/env-props-v235.js','utf8');
const out=fs.readFileSync('assets/outside-rich-v223.js','utf8');
assert(idx.includes('env-props-sparse-v235')&&idx.includes('env-props-v235.js?v=235'));
assert(!idx.includes('env-entities-v230'));
assert(!fs.existsSync('assets/env-entities-v230.js'));
assert(fs.existsSync('assets/env-props-detailed-v235.webp'));
for(const t of ['oak','pine','burnt','stone','pebbles','log','stump','bush','flower','grass','fence','lantern','bench','barrel'])
  assert(env.includes(t+':'),t);
assert(env.includes('envCap')&&env.includes('drawEnvSpriteAt'));
assert(env.includes('npcState=function')&&env.includes('updateCat=function')&&env.includes('findNear=function'),
  'v230 movement/interaction fixes preserved');
assert(!out.includes('outPropAt')&&!out.includes('drawProp(')&&!out.includes('drawTree('),
  'outside simple random props deleted');
/* placement density simulation with stubs */
let scene='city';const hero={x:1024,y:1160};
const dist=(a,b,c,d)=>Math.hypot(a-c,b-d);
const hash=(a,b)=>{let h=(a*374761393+b*668265263)^0x5bf03635;h=(h^(h>>13))*1274126177;return((h^(h>>16))>>>0)/4294967295};
const SETTLEMENTS={grainfield:{center:[1024,985],gate:[1024,300],buildings:[{fp:[360,820,180],y:668},{fp:[1280,1740,250],y:576}]},
 rootwood:{center:[1024,930],gate:[1905,1040],buildings:[]},ironhollow:{center:[1024,930],gate:[190,1040],buildings:[]}};
const OUT_W=20480,OUT_H=20000;
const loadPlate=()=>({});const BUILD='test';class Image{}
const sceneInfo=()=>scene.startsWith('z')?{kind:'zone',r:1,zi:1}:null;
const outInWater=()=>false,outDistrictAt=()=>1;
const plotAt=(px,py)=>({district:1,plot:1,x:320,y:700,d:dist(px,py,320,700)});
let drawHero=()=>{},solidAt=()=>false,npcState=()=>({mode:'idle'}),updateCat=()=>{},findNear=()=>null;
const x={};const T=0;const fa=n=>n;const DISTRICTS=[['x']];
const perfScale=1,rs=()=>{};globalThis.window={};
eval(env.replace(/setInterval[\s\S]*$/,'')+
  ';globalThis.__env={envPropsAround,envCityProps,envCap,_envCache}');
const {envPropsAround,envCityProps,envCap,_envCache}=globalThis.__env;
for(const [sc,cap] of [['city',12],['grainfield',14],['z1_1',18],['outside',10]]){
  scene=sc;delete _envCache[sc];
  for(const [hx,hy] of [[1024,1160],[500,600],[1600,1500],[10240,10000]]){
    hero.x=hx;hero.y=hy;const props=envPropsAround(hx,hy,820);
    assert(props.length<=cap,sc+' density '+props.length+' > '+cap);
    if(sc==='city')for(const p of props)
      assert(dist(p.x,p.y,1024,970)>240,'city prop too close to fountain');
  }
}
scene='city';const city=envCityProps();
const large=city.filter(p=>['oak','pine','burnt','fence','bench'].includes(p.type));
for(let i=0;i<large.length;i++)for(let j=i+1;j<large.length;j++)
  assert(dist(large[i].x,large[i].y,large[j].x,large[j].y)>=180,'large props crowded');
console.log('env-props-v235 OK city props',city.length,'cap',envCap());

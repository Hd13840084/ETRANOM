import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html'),js=read('assets/outside-city-v996.js');
assert.match(idx,/2026-12-24-outside-reset-clash-v1004/);
assert.match(idx,/outside-city-v996\.js\?v=1004/);
for(const k of ['districtGardenClear1004:true',
  'districtGardenPatterns1004:10','entrancePropsOffRoad1004:true',
  'groundChunkCulled1004:true','staticPropEntities1004:true',
  'newHouseTypes1000:20','newHouseStages1000:5',
  'cityBuildingsOutside1000:false','fewReadyBuildings1000:true',
  'playerBuildsRest1000:true','plotsPerDistrict996:10',
  'stageDesignAtStageStart996:true','extraButton:false',
  'newSql:false','richCityV291Applied:false'])
  assert.ok(js.includes(k),k);
const canonical=d=>{const out=[];
  for(let q=0;q<5;q++){const c1=(d*3+q*7)%10;
    out.push(q*20+c1+1,q*20+10+(c1+5)%10+1)}return out};
const ctx={console,Math,Date,Set,Map,WeakMap,Array,Object,JSON,
  OUT_W:20480,OUT_H:8108,scene:'outside',
  hero:{x:1000,y:900,vx:0,vy:0,face:'n'},
  S:{plot:null,houseBuild:null},outsidePlots:[],fa:n=>String(n),
  dist:(x0,y0,x1,y1)=>Math.hypot(x1-x0,y1-y0),
  label:()=>{},toast:()=>{},openPanel:()=>{},
  canonicalPlots959:canonical,activePlots959:canonical,
  quarterPlots959:(d,q)=>canonical(d).slice((q-1)*2,q*2),
  DISTRICTS:Array.from({length:10},(_,i)=>['منطقه '+(i+1)]),
  HOUSE_TYPES:Array.from({length:20},(_,i)=>'خانه '+(i+1)),
  envAtlas:{width:1024,height:1024,src:'env'},
  plateReady:()=>true,
  loadPlate:(img,src)=>{img.src=src;return img},
  Image:class{constructor(){this.width=512;this.height=512}},
  document:{createElement:()=>({width:0,height:0,
    getContext:()=>new Proxy({},{get:(t,p)=>
      p==='measureText'?()=>({width:10}):
      typeof p==='string'?()=>{}:undefined,set:()=>true})}),
    getElementById:()=>null},
  x:new Proxy({},{get:(t,p)=>typeof p==='string'?()=>{}:undefined,
    set:()=>true}),
  drawEnvSpriteAt:()=>{},window:{}};
ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(read('assets/outside-new-houses-v1000.js'),ctx);
vm.runInContext(js,ctx);
const api=ctx.window.__outsideCity996;
assert.ok(api);
const CENTERS=[480,1240,2000,2760,3520];
const inRect=(x,y,x0,y0,x1,y1)=>x>x0&&x<x1&&y>y0&&y<y1;
/* every district garden: 20 props in former ready-house
   clearings, never inside a player plot/fence, avenue, quarter
   street, hall footprint, canal or district-8 civic body */
const patterns=new Set();
for(let d=1;d<=10;d++){
  const r=api.rect(d);
  for(let q=1;q<=5;q++){
    const cy=r.y+CENTERS[q-1];
    const props=api.props(d,q);
    const garden=props.slice(12,32);
    assert.equal(garden.length,20,'garden count '+d+'/'+q);
    const hall=api.hall(d,q);
    for(const pr of garden){
      for(const pp of canonical(d)){
        const pos=api.plotPos(d,pp);
        assert.ok(!inRect(pr.x,pr.y,pos.x-400,pos.y-360,
          pos.x+400,pos.y+250),
          'garden inside plot '+d+'/'+q+' '+pr.type);
      }
      assert.ok(Math.abs(pr.x-(r.x+2048))>110,
        'garden on avenue '+d+'/'+q);
      assert.ok(Math.abs(pr.y-(cy+330))>85,
        'garden on quarter street '+d+'/'+q);
      assert.ok(!inRect(pr.x,pr.y,hall.x-hall.w*.44,
        hall.baseY-118,hall.x+hall.w*.44,hall.baseY+8),
        'garden in hall '+d+'/'+q);
      if([1,2,6,7,9].includes(d))
        assert.ok(Math.abs(pr.y-(r.y+2325))>90,
          'garden in canal '+d+'/'+q);
    }
    /* entrance + hall props never stand in avenue/street */
    for(const pr of props.slice(0,12)){
      assert.ok(Math.abs(pr.x-(r.x+2048))>100,
        'entrance/hall prop on avenue '+d+'/'+q+' '+pr.type);
      assert.ok(Math.abs(pr.y-(cy+330))>80,
        'entrance/hall prop on street '+d+'/'+q+' '+pr.type);
      assert.ok(pr.y>=0&&pr.y<8108,'prop inside world');
    }
    if(q===1){
      const norm=garden.map(pr=>{
        const gx=r.x+(pr.x<r.x+2048?1370:2726);
        return Math.round(pr.x-gx)+','+Math.round(pr.y-cy);
      }).sort().join('|');
      patterns.add(norm);
    }
  }
}
assert.equal(patterns.size,10,'10 distinct district garden patterns');
/* district 8 civic bodies clear of garden props */
{
  const tower={x:20480/2-830,y:8108-1080,w:379};
  const shop={x:20480/2+820,y:8108-1080,w:390};
  const gate={x:20480/2,y:8108-400,w:410};
  for(const q of[4,5])
    for(const pr of api.props(8,q).slice(12,32))
      for(const b of[tower,shop,gate])
        assert.ok(!inRect(pr.x,pr.y,b.x-b.w*.44,b.y-118,
          b.x+b.w*.44,b.y+8),'garden in civic body q'+q);
}
/* ground chunk culling: a rect with no road/plaza/path/plot
   pays zero stone pattern fills */
{
  const fills=[];
  const g={fillStyle:null,globalAlpha:1,
    save(){},restore(){},beginPath(){},rect(){},clip(){},
    ellipse(){},moveTo(){},lineTo(){},closePath(){},stroke(){},
    createPattern:tile=>({src:tile.src}),
    fillRect(x,y,w,h){fills.push({style:this.fillStyle,x,y,w,h})},
    drawImage(){}};
  api.renderGround(g,1100,100,1500,400);
  const stone=fills.filter(f=>f.style&&
    typeof f.style==='object'&&f.style.src&&
    f.style.src.includes('stone'));
  assert.equal(stone.length,0,
    'culled chunk pays no stone fills: '+JSON.stringify(stone));
  assert.ok(fills.length>0,'ground still renders');
}
/* static prop entities are reused across frames */
{
  const cam={x:1000,y:900,viewW:1600,viewH:1200};
  const garden=api.props(1,1).slice(12,32);
  const target=garden.find(pr=>Math.abs(pr.x-1000)<900&&
    Math.abs(pr.y-900)<700);
  assert.ok(target,'garden prop in view');
  const e1=api.entities(cam).find(e=>e.x===target.x&&
    e.y===target.y);
  const e2=api.entities(cam).find(e=>e.x===target.x&&
    e.y===target.y);
  assert.ok(e1&&e2,'prop entity present');
  assert.equal(e1,e2,'static prop entity cached across frames');
}
/* approved pieces still draw, every type and stage */
ctx.hero.x=100;ctx.hero.y=100;
for(let t=1;t<=20;t++)for(let s=0;s<5;s++)
  assert.equal(api.drawHouse(t,3000,3000,s,.5),true,
    'stage '+t+'/'+s);
console.log('outside-city-v1004 ok');

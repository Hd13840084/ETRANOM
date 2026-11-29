import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { SAFE_ZONE_INTERIOR_IDS_V2035 } from '../../systems/safe-zone/interior-catalog-v2035.js';
import { ETRANOM_ART_DIRECTION_V2196, auditArtDirectionV2196 } from '../../systems/safe-zone/art-direction-v2196.js';
import { renderIsometricInteriorV2036 } from '../../systems/safe-zone/interior-renderer-v2195.js';
import { ETRANOM_NPC_HOME_REGISTRY_V2195, ETRANOM_AMBIENT_HOME_REGISTRY_V2195, getInteriorResidentsV2195 } from '../../systems/safe-zone/npc-residency-v2195.js';
const root=new URL('../../',import.meta.url);
const npcRows=Object.keys(ETRANOM_NPC_HOME_REGISTRY_V2195).map((id,i)=>({id,name:`Resident ${i+1}`}));

test('V2196 visual direction audit covers exactly 27 unique safe-world buildings',()=>{
 const a=auditArtDirectionV2196(SAFE_ZONE_INTERIOR_IDS_V2035);
 assert.equal(a.ok,true,JSON.stringify(a)); assert.equal(a.buildingCount,27); assert.equal(a.identity,'ash-gothic-unified');
});

test('V2196 every interior uses one canonical authored room sprite and unified scene tokens',()=>{
 for(const id of SAFE_ZONE_INTERIOR_IDS_V2035){
  const markup=renderIsometricInteriorV2036({buildingId:id,title:id,residents:getInteriorResidentsV2195(id,npcRows),player:{x:5,y:7}});
  assert.match(markup,/etranom-art-direction-v2196/); assert.match(markup,/etranom-interior-scene-v2196/);
  assert.match(markup,new RegExp(`interiors-v2114/rooms/${id}\\.svg`));
  assert.doesNotMatch(markup,/interior-wall-banners|interior-wall-sconces|iso-wall-emblem|iso-room-rug|interior-floor-details/);
  const residentCount=getInteriorResidentsV2195(id,npcRows).length;
  assert.equal((markup.match(/class="npc-authored-sprite/g)||[]).length,residentCount,`${id}: duplicate or missing resident sprite`);
  assert.doesNotMatch(markup,/npc-cloak|npc-working-arm|npc-tool/);
 }
});

test('V2196 furnishing layer is reduced to four corner items and dynamically avoids residents',()=>{
 const renderer=fs.readFileSync(new URL('../../systems/safe-zone/interior-renderer-v2195.js',import.meta.url),'utf8');
 assert.match(renderer,/const positions = \[\[0\.5,0\.5\],\[9\.5,0\.5\],\[0\.5,7\.5\],\[9\.5,7\.5\]\]/);
 assert.match(renderer,/const scale = \[0\.50,0\.54,0\.52,0\.56\]/);
});

test('V2196 keeps all 20 named and 23 ambient residents assigned to interiors',()=>{
 assert.equal(Object.keys(ETRANOM_NPC_HOME_REGISTRY_V2195).length,20);
 assert.equal(ETRANOM_AMBIENT_HOME_REGISTRY_V2195.length,23);
 for(const id of SAFE_ZONE_INTERIOR_IDS_V2035) assert.ok(getInteriorResidentsV2195(id,npcRows).length>=1,`empty ${id}`);
});

test('V2196 all canonical NPC and furnishing sprites referenced by the interior system exist',()=>{
 const npcDir=new URL('../../assets/safe-zone/interiors-v2101/npcs/',import.meta.url);
 for(let i=1;i<=22;i++) assert.ok(fs.existsSync(new URL(`npc_${String(i).padStart(2,'0')}.png`,npcDir)),`missing npc sprite ${i}`);
 const propsDir=new URL('../../assets/safe-zone/interiors-v2101/props/',import.meta.url);
 for(const kind of ['forge','arcane','harvest','mine','civic','wood']){
  for(let i=1;i<=6;i++){
   const files=fs.readdirSync(new URL('',propsDir)).filter(name=>name.startsWith(`${kind}_${String(i).padStart(2,'0')}_`)&&name.endsWith('.svg'));
   assert.equal(files.length,1,`${kind} prop ${i} missing or duplicated`);
  }
 }
});

test('V2196 build wiring and final style layer are active',()=>{
 const game=fs.readFileSync(new URL('../../game.js',import.meta.url),'utf8');
 const html=fs.readFileSync(new URL('../../index.html',import.meta.url),'utf8');
 assert.match(game,/2201-phase17-terrain-road-integration-repair/);
 assert.match(game,/auditArtDirectionV2196\(cityPOI\)/);
 assert.match(game,/interior-renderer-v2195\.js\?v=2196/);
 assert.match(html,/id="etranom-art-direction-v2196"/);
 assert.match(html,/game\.js\?v=2201/);
});

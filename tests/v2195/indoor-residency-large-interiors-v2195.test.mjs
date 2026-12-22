import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { SAFE_ZONE_INTERIOR_IDS_V2035 } from '../../systems/safe-zone/interior-catalog-v2035.js';
import { ETRANOM_NPC_HOME_REGISTRY_V2195, ETRANOM_AMBIENT_HOME_REGISTRY_V2195, bindNpcHomesV2195, getInteriorResidentsV2195, getInteriorResidentSpotV2195, getInteriorResidentSpotsForBuildingV2195, auditNpcResidencyV2195 } from '../../systems/safe-zone/npc-residency-v2195.js';
import { renderIsometricInteriorV2036 } from '../../systems/safe-zone/interior-renderer-v2195.js';
import { moveInteriorPlayerOnVolumeV2167 } from '../../systems/safe-zone/interior-volume-v2167.js';
import { drawOutdoorVillageLifeV2115, OUTDOOR_VILLAGE_LIFE_V2115, OUTDOOR_VILLAGE_LIFE_PLACEMENTS_V2170 } from '../../systems/safe-zone/outdoor-village-life-v2115.js';

const npcs=Object.keys(ETRANOM_NPC_HOME_REGISTRY_V2195).map((id,i)=>({id,name:`Resident ${i+1}`,role:'resident'}));

test('V2195 assigns every safe NPC to exactly one existing home building',()=>{
  const a=bindNpcHomesV2195(npcs.map(n=>({...n})));
  assert.equal(a.ok,true,JSON.stringify(a.errors));
  assert.equal(a.assigned,20);
  assert.equal(a.uniqueHomes,27);
  assert.equal(a.ambientResidents,23);
  assert.equal(a.totalIndoorResidents,43);
  for(const n of npcs) assert.ok(SAFE_ZONE_INTERIOR_IDS_V2035.includes(ETRANOM_NPC_HOME_REGISTRY_V2195[n.id]));
});

test('V2195 ambient village workers no longer draw outdoors',()=>{
  assert.equal(drawOutdoorVillageLifeV2115({beginPath(){}},0,0,0).drawn,0);
  assert.equal(OUTDOOR_VILLAGE_LIFE_V2115.outdoorResidents,0);
  assert.equal(OUTDOOR_VILLAGE_LIFE_PLACEMENTS_V2170.length,23);
  assert.ok(OUTDOOR_VILLAGE_LIFE_PLACEMENTS_V2170.every(n=>n.inside===true&&n.homeBuildingId&&!('x' in n)&&!('y' in n)));
});

test('V2195 all 23 ambient workers have one interior home and are never outdoor residents',()=>{
  assert.equal(ETRANOM_AMBIENT_HOME_REGISTRY_V2195.length,23);
  for(const n of ETRANOM_AMBIENT_HOME_REGISTRY_V2195){assert.ok(SAFE_ZONE_INTERIOR_IDS_V2035.includes(n.homeBuildingId));assert.equal(n.canTalk,false);}
});

test('V2195 each resident appears only in the canonical home interior',()=>{
  for(const [npcId,home] of Object.entries(ETRANOM_NPC_HOME_REGISTRY_V2195)){
    assert.equal(getInteriorResidentsV2195(home,npcs).filter(n=>n.id===npcId).length,1);
    assert.equal(SAFE_ZONE_INTERIOR_IDS_V2035.filter(id=>getInteriorResidentsV2195(id,npcs).some(n=>n.id===npcId)).length,1);
  }
});

test('V2195 interior workstations remain within room bounds and separated',()=>{
  for(const building of SAFE_ZONE_INTERIOR_IDS_V2035){
    const residents=getInteriorResidentsV2195(building,npcs),used=[];
    residents.forEach((n,i)=>{const p=getInteriorResidentSpotV2195(building,i,used);assert.ok(p.x>=0&&p.x<=10&&p.y>=0&&p.y<=8);for(const q of used)assert.ok(Math.hypot(p.x-q.x,p.y-q.y)>=1.0,`${building} resident workstation overlap`);assert.ok(Math.hypot(p.x-5,p.y-7)>.52,`${building} resident overlaps interior entry spawn`);used.push(p);});
  }
});

test('V2195 player cannot walk through an indoor resident workstation',()=>{
  const spot=getInteriorResidentSpotsForBuildingV2195('smith')[0];
  const result=moveInteriorPlayerOnVolumeV2167({x:spot.x-.5,y:spot.y},.5,0,'smith',0);
  assert.equal(result.moved,false);
  assert.equal(result.reason,'resident');
});

test('V2195 audit detects missing, duplicate and wrong-home residents',()=>{
  const good=npcs.map(n=>({...n}));bindNpcHomesV2195(good);assert.equal(auditNpcResidencyV2195(good).ok,true);
  assert.equal(auditNpcResidencyV2195(good.slice(1)).ok,false);
  const wrong=good.map(n=>({...n}));wrong[0].homeBuildingId='smith';assert.equal(auditNpcResidencyV2195(wrong).ok,false);
});

test('V2195 room renderer uses large scene, unique resident workstations and no overlapping fake service counter',()=>{
  const resident=getInteriorResidentsV2195('guardhouse',npcs);
  const markup=renderIsometricInteriorV2036({buildingId:'guardhouse',title:'پاسگاه',residents:resident,player:{x:5,y:7}});
  assert.match(markup,/viewBox="0 0 720 420"/);
  assert.match(markup,/interior-scene-scale-v2195/);
  assert.match(markup,/data-interior-npc-marker=/);
  assert.doesNotMatch(markup,/interior-service-counter/);
  assert.doesNotMatch(markup,/iso-furniture/);
  assert.doesNotMatch(markup,/interior-volume-v2167/);
  assert.doesNotMatch(markup,/class="iso-door"/);
  assert.match(markup,/width="50" height="72"/);
  assert.equal((markup.match(/class="npc-authored-sprite/g)||[]).length,resident.length);
  assert.doesNotMatch(markup,/npc-cloak|npc-working-arm|npc-tool/);
  assert.doesNotMatch(markup,/interior-wall-banners|interior-wall-sconces|iso-wall-emblem|iso-room-rug/);
  assert.match(markup,/ambient-worker-3/);
});

test('V2195 all 27 safe-zone buildings contain residents and the complete indoor roster totals 43',()=>{
  let total=0;for(const id of SAFE_ZONE_INTERIOR_IDS_V2035){const count=getInteriorResidentsV2195(id,npcs).length;assert.ok(count>=1,`empty resident building ${id}`);total+=count;}assert.equal(total,43);
});

test('V2195 all 27 building interiors have dedicated authored room art',()=>{
  const root=new URL('../../assets/safe-zone/interiors-v2114/rooms/',import.meta.url);
  for(const id of SAFE_ZONE_INTERIOR_IDS_V2035) assert.ok(fs.existsSync(new URL(`${id}.svg`,root)),`missing room art ${id}`);
});

test('V2195 game hides safe NPCs from outdoor render and binds residents to interiors',()=>{
  const game=fs.readFileSync(new URL('../../game.js',import.meta.url),'utf8');
  assert.match(game,/bindNpcHomesV2195\(safeNPCs\)/);
  assert.match(game,/getInteriorResidentsV2195\(building\.id, safeNPCs\)/);
  assert.match(game,/splitWorldActorsAtDepthV2192\(outdoorSafeNPCsV2195/);
  assert.match(game,/const n = nearest\(outdoorSafeNPCsV2195, 'npc'\)/);
  assert.match(game,/2201-phase17-terrain-road-integration-repair/);
  assert.match(game,/filter\(n=>n\.canTalk!==false\)/);
  const ids=[...game.matchAll(/id: \"([a-z_]+)\"/g)].map(m=>m[1]);
  for(const id of Object.keys(ETRANOM_NPC_HOME_REGISTRY_V2195)) assert.ok(ids.includes(id),`NPC ${id} missing from game data`);
});

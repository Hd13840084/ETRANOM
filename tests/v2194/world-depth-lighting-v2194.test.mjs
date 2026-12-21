import test from 'node:test';
import assert from 'node:assert/strict';
import {drawSafeWorldDepthShadowsV2194,resolveWorldSunVectorV2194,auditSafeWorldDepthLightingV2194,ETRANOM_SAFE_WORLD_DEPTH_LIGHTING_V2194} from '../../systems/world/world-depth-lighting-v2194.js';
import {ETRANOM_TREES_VEGETATION_V2148} from '../../systems/safe-zone/trees-vegetation-v2148.js';

const buildings=[{id:'smith',x:1880,y:1080,w:180,h:132},{id:'guild',x:1690,y:1390,w:190,h:140},{id:'grain-mill',x:430,y:610,w:175,h:132}];
const trees=ETRANOM_TREES_VEGETATION_V2148.placements;
function mockContext(){const calls={ellipse:0,paths:0,gradients:0};const grad={addColorStop(){}};return {calls,save(){},restore(){},beginPath(){calls.paths++},moveTo(){},lineTo(){},closePath(){},fill(){},stroke(){},ellipse(){calls.ellipse++},createRadialGradient(){calls.gradients++;return grad},set globalCompositeOperation(v){},set fillStyle(v){},set strokeStyle(v){},set lineWidth(v){}};}

test('V2194 sun vector has dawn/noon/night states',()=>{assert.equal(resolveWorldSunVectorV2194(6).elevation,0);assert.equal(resolveWorldSunVectorV2194(12).elevation,1);assert.equal(resolveWorldSunVectorV2194(0).night,true);});
test('V2194 audit validates real building and tree registry geometry',()=>{const a=auditSafeWorldDepthLightingV2194(buildings,trees);assert.equal(a.ok,true);assert.equal(a.validBuildings,3);assert.ok(a.validTrees>=20);});
test('V2194 draws soft and directional shadows only for visible authored geometry',()=>{const ctx=mockContext();const r=drawSafeWorldDepthShadowsV2194(ctx,200,0,18,0,1000,buildings,trees);assert.equal(r.ok,true);assert.equal(r.buildings,3);assert.ok(r.trees>5);assert.equal(r.contactShadows,r.buildings+r.trees);assert.equal(r.directionalShadows,r.contactShadows);assert.ok(ctx.calls.ellipse>=r.contactShadows);assert.ok(ctx.calls.gradients>=r.contactShadows);});
test('V2194 rejects malformed geometry and safely handles invalid canvas context',()=>{const ctx=mockContext();const r=drawSafeWorldDepthShadowsV2194(ctx,0,0,12,0,0,[{x:NaN,y:0,w:0,h:0}],[{kind:'tree',x:0,y:0,width:-1}]);assert.equal(r.buildings,0);assert.equal(r.trees,0);assert.equal(drawSafeWorldDepthShadowsV2194({},0,0).ok,false);});
test('V2194 is wired into the world underlay and cache-busted build',async()=>{const fs=await import('node:fs');const game=fs.readFileSync(new URL('../../game.js',import.meta.url),'utf8');const html=fs.readFileSync(new URL('../../index.html',import.meta.url),'utf8');assert.match(game,/drawSafeWorldDepthShadowsV2194\(ctx, camX, camY/);assert.match(game,/2201-phase17-terrain-road-integration-repair/);assert.match(html,/2201-phase17-terrain-road-integration-repair/);assert.equal(ETRANOM_SAFE_WORLD_DEPTH_LIGHTING_V2194.visualOnly,true);});

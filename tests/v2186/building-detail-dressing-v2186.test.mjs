import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
const root=path.resolve(new URL('../..',import.meta.url).pathname);
const mod=await import(pathToFileURL(path.join(root,'systems/safe-zone/building-detail-dressing-v2186.js')).href);
function pathToFileURL(p){return new URL(`file://${p}`);}
test('phase 4 decorates 27 distinct safe-zone buildings with multiple authored details',()=>{const audit=mod.auditBuildingDetailDressingV2186();assert.equal(audit.ok,true);assert.equal(audit.buildingCount,27);assert.ok(audit.detailSpritePlacements>=50);assert.equal(mod.ETRANOM_BUILDING_DETAIL_DRESSING_V2186.policy,'reuse-authored-project-assets; visual-only; preserve-POI-collision-online-gameplay');});
test('every detail uses an existing asset and valid bounded sprite size',()=>{for(const p of mod.ETRANOM_BUILDING_DETAIL_DRESSING_V2186.placements){const base=path.join(root,'assets/safe-zone',p.kind==='yard'?'yard-sprites-v2117':'props-v2137',p.asset+'.png');assert.ok(fs.existsSync(base),`missing ${base}`);assert.ok(p.width>=24&&p.width<=70);assert.ok(Number.isFinite(p.x)&&Number.isFinite(p.y));}});
test('game and index wire the visual-only detail layer into back and foreground passes',()=>{const game=fs.readFileSync(path.join(root,'game.js'),'utf8');const html=fs.readFileSync(path.join(root,'index.html'),'utf8');assert.match(game,/drawBuildingDetailDressingV2186\(ctx, camX, camY\)/);assert.match(game,/drawForegroundBuildingDetailDressingV2186\(ctx, playerGroundAnchorV2192\.x, playerGroundAnchorV2192\.y\)/);assert.match(game,/auditBuildingDetailDressingV2186\(\)/);assert.match(html,/2201-phase17-terrain-road-integration-repair/);});

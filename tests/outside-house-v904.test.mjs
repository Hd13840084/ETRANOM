import assert from 'node:assert/strict';
import fs from 'node:fs';
const idx=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const mod=fs.readFileSync(new URL('../assets/outside-house-v904.js',import.meta.url),'utf8');
const rich=fs.readFileSync(new URL('../assets/outside-rich-v223.js',import.meta.url),'utf8');
assert.match(idx,/2026-12-24-outside-reset-clash-v989/);
assert.match(idx,/<div id="fps" style="visibility:hidden"><\/div>/);
assert.match(idx,/outside-house-v904\.js\?v=982/);
/* actual city/settlement pieces, isometric atlas photo deleted */
assert.match(mod,/naturalBuilding977:true/);
assert.match(mod,/houseTypes20:true/);
assert.match(mod,/isometricAtlasPhotoDeleted:true/);
assert.doesNotMatch(mod,/houseAtlas/);
assert.doesNotMatch(mod,/HOUSE_BOX903/);
for(const plate of ['outGatePlate859','outLandmarkPlates865.grain',
  'outLandmarkPlates865.iron','outRealPlates866.root'])
  assert.ok(mod.includes(plate),plate);
/* 20 measured types, entrance aligned to plot path */
const rows=mod.match(/\['(city|grain|root|iron)',\[/g)||[];
assert.equal(rows.length,20);
assert.match(mod,/measuredEntranceOnPath:true/);
assert.match(mod,/cxOff:Math\.max\(-24,Math\.min\(24,\(\.5-spec\[2\]\)\*w\)\)/); /* v952 body inside plot */
assert.match(mod,/window\.__drawHouse903=window\.__drawHouse904/);
/* depth, footprint collision, entrance open, fade .42 */
assert.match(mod,/depthEntity:true/);
assert.match(mod,/footprintCollision:true/);
assert.match(mod,/entranceOpen:true/);
assert.match(mod,/heroBehindFade68:false/);
assert.doesNotMatch(mod,/behind\?\.68:1/); /* v980 opaque */
assert.match(mod,/__drawActualHouse980/);
assert.match(rich,/collision follows coordinated drawn house/);
/* 5 real stages of the same piece, scaffold gone at facade */
assert.match(mod,/constructionStages5:true/);
assert.match(mod,/drawConstruction253=function/);
for(const st of ['1 foundation','2 skeleton','3 walls/windows',
  '4 roof/door','5 facade/yard'])
  assert.ok(mod.includes(st),st);
assert.match(mod,/scaffoldGoneFacade:true/);
assert.match(mod,/extraButton:false/);
assert.match(mod,/newSql:false/);
assert.match(mod,/richCityV291Applied:false/);
new Function(mod);
const inline=[...idx.matchAll(/<script>([\s\S]*?)<\/script>/g)]
  .map(m=>m[1]).join('\n');
new Function(inline);
console.log('outside-house-v904 ok: 20 actual city/settlement pieces, measured entrance, depth+collision+fade, 5 stages, no atlas photo/button/SQL');

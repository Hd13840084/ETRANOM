import assert from 'node:assert';
import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
const reg=fs.readFileSync('assets/region-masterpiece-v809.js','utf8');
const buildV=Number((idx.match(/BUILD='[^']+-v(\d+)'/)||[])[1]);assert(buildV>=839,'BUILD v839+');
const metaV=Number((idx.match(/content="[^"]+-v(\d+)"/)||[])[1]);assert(metaV>=839,'meta v839+');
const regV=Number((idx.match(/assets\/region-masterpiece-v809\.js\?v=(\d+)/)||[])[1]);assert(regV>=839,'region script v839+');
// pieces are sorted depth entities at real base, not hero-keyed overlay
assert(reg.includes('function depthEnts(img,kind,cam)'));
assert(reg.includes('piece:true'));
assert(reg.includes('depthPiecesSortedEntities:true'));
assert(!reg.includes('function drawDepth'),'old hero-only overlay gone');
assert(!reg.includes('hero.y>=p[4]+30'),'not keyed only on hero');
// piece pixels identical to cached ground: 1:1 blit, no raw rescale
assert(reg.includes('x.drawImage(cachedGround(img),dx,dy,dw,dh,dx,dy,dw,dh)'));
assert(!reg.includes("imageSmoothingQuality='low'"),'no per-frame rescale');
// hero readability fade inside footprint kept; doorway opening kept
assert(reg.includes('x.globalAlpha=inside?.48:1'));
assert(reg.includes("x.clip('evenodd')"));
// camera culling for pieces; piece bypasses entity y-cull
assert(reg.includes('if(e.piece||'));
console.log('plate-pieces-v839 ok');

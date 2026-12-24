import assert from 'node:assert';
import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
const m=fs.readFileSync('assets/map-root-v820.js','utf8');
assert(/BUILD='2026-12-24-[^']*-v(84\d|8[5-9]\d|9\d\d)'/.test(idx)); /* v841+ build stamps */
assert(/assets\/map-root-v820\.js\?v=945(4\d|[5-9]\d)/.test(idx));
// first paint: city pair eager, settlements idle-warm, full-picture fallback
assert(m.includes('img(CITY.empty);img(CITY.plate);'));
assert(!m.includes('requestIdleCallback'),'v849 settlements preload now');
assert(m.includes('plateReady(empty)?empty'));
assert(m.includes('bothReady=plateReady(empty)&&plateReady(plate)'));
assert(m.includes('if(bothReady)drawPiece'));
// no hard octagon seam from unsupported ctx.filter
assert(!m.includes("mg.filter='blur"));
// whole building body solid, entrance corridor open, basin ellipse real
assert(m.includes('py<top||py>base+2'));
assert(m.includes('Math.abs(px-ex)<30&&py>base-58'));
assert(m.includes('((px-1024)/166)**2+((py-988)/116)**2<1'));
assert(!m.includes('py<base-54'),'front-band-only collision gone');
// ring on piece base; hero plate fixed; displacement capped; fps sane
assert(m.includes('box?box[3]*sy+14'));
assert(m.includes('while(!isHero&&guard++<2'));
assert(m.includes('s.worst=Math.min(s.low||s.worst,s.avg)'));
assert(m.includes('x.globalAlpha=.55'),'v849 readable fade');
console.log('map-firstpaint-v840 ok');

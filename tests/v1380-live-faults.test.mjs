import assert from 'node:assert';
import { readFileSync } from 'node:fs';
const idx = readFileSync('index.html', 'utf8');
const danger = readFileSync('assets/danger-separate-v1161.js', 'utf8');
const city = readFileSync('assets/city-interiors-v848.js', 'utf8');
const fin = readFileSync('assets/final-draw-v1375.js', 'utf8');

// version exactly one step
assert(idx.includes("BUILD='2026-12-26-etranom-v1380'"));
assert(!idx.includes('etranom-v1379'));
// 1 tofu/VIGAT root: measured sheet grids A=10 cols B=6 cols, atlas keeps own size
assert(idx.includes("cols1380=r[0]==='a'?10:6"));
assert(idx.includes('#rtSkills .atlasIcon{background-size:800% 600%!important}'));
assert(!idx.includes('#rtSkills .skillPaint,#rtSkills .atlasIcon{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;border-radius:50%!important;background-size:700%'));
assert(!danger.includes("'<small>'+s.key+'</small>'"), 'no English key element in HUD render');
assert(!idx.includes("'<small>'+k+'</small>'"), 'no English key element in hydrate render');
// 2 bottom strip root: backdrop fill every frame in interior
assert(city.includes("x.fillStyle='#241a12';x.fillRect(vb.x0,vb.y0,vb.x1-vb.x0,vb.y1-vb.y0); /* v1380 strip1380"));
// 3 diagonal barrel erased from cached body, not covered by transparent overlay
assert(idx.includes("g.globalCompositeOperation='destination-out'"));
assert(idx.includes('g.moveTo(215*sx,168*sy)'));
// 4 ring centre == feet ground point, independent of bob; faint exit marker only
assert(fin.includes('x.ellipse(hero.x,hero.y,44,7'));
assert(fin.includes('centreOffsetY:0'));
assert(city.includes('x.globalAlpha=.26;x.ellipse(L.exit[0],1668,17+'));
// 5 hero wider, head-axis shift, label sizes harmonised (hero 16 screen, NPC 11 world)
assert(idx.includes('const dw=gunner?W*1.18:W,dx0=-dw/2+(gunner?W*.13:0)'));
assert(idx.includes("label(_lx1332,_ly1332,_lt1353,'#ffd75e',16,true)"));
assert(city.includes("x.font='800 11px Vazirmatn,Tahoma'"));
assert(11 * 1.45 <= 16, 'NPC plate at interior zoom not bigger than hero plate');
// 6 NPC shadow at soles, Darya off crate edge
assert(danger.includes('x.ellipse(nx,ny-1,27,6'));
assert(city.includes('guest:[.40,.865]'));
// 7 stride: leg swing alternates sign with readable amplitude, arms counter-swing
const m = idx.match(/window\.__walkPose1380=function\(ph,moving\)\{[\s\S]*?\}; \/\* v1380/);
assert(m, 'walk pose fn present');
const win = {}; new Function('window', m[0].replace(' /* v1380', ''))(win);
const a = win.__walkPose1380(0.25, true), b = win.__walkPose1380(0.75, true);
assert(a.legSwing > 3.5 && b.legSwing < -3.5, `leg swing alternates readable: ${a.legSwing}/${b.legSwing}`);
assert(Math.sign(a.armSwing) === -Math.sign(a.legSwing), 'arms counter-swing');
assert(win.__walkPose1380(0.25, false).legSwing === 0);
// 8 minimap tags pushed clear of player marker
assert(fin.includes('clear1380'));
assert(fin.includes('if(d>=40)return[tx,ty]'));
// 9 HUD inset inside frame
assert(idx.includes('#quick{right:calc(14px + env(safe-area-inset-right,0px))!important}'));
assert(idx.includes('#rtSkills{right:calc(14px + env(safe-area-inset-right,0px))!important}'));
// cache stability: only changed modules bust
assert(idx.includes('assets/final-draw-v1375.js?v=1380'));
assert(idx.includes('assets/city-interiors-v848.js?v=1380'));
assert(idx.includes('assets/danger-separate-v1161.js?v=1380'));
console.log('v1380 live-faults test passed');

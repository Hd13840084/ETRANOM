import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
const out=fs.readFileSync('assets/outside-city-v996.js','utf8');
const liv=fs.readFileSync('assets/living-monsters-v227.js','utf8');
const full=fs.readFileSync('assets/fullframe-animation-v229.js','utf8');
const reg=fs.readFileSync('assets/region-masterpiece-v809.js','utf8');
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
// version sync meta + BUILD + all 142 assets
ok(idx.includes('content="2026-12-25-etranom-v1232"'),'meta v1232');
ok(idx.includes("BUILD='2026-12-25-etranom-v1232'"),'BUILD v1232');
ok((idx.match(/\?v=1232/g)||[]).length===142,'142 assets ?v=1232 got '+(idx.match(/\?v=1232/g)||[]).length);
ok(!idx.includes('?v=1231'),'no stale ?v=1231');
// all 10 identity anchors inside world + own district, minimap tag + keeper service
const DW=4096,DH=4054;
const anchors=[[1000,2126,'دریاچه'],[5096,2126,'آبشار'],[9192,2126,'معدن'],[13288,2126,'خرابه و غار'],[17384,2126,'مزرعه'],[1000,6180,'ساحل و فانوس'],[5096,6180,'آسیاب آبی'],[9192,6180,'دیده‌بانی'],[13288,6180,'باغ نورانی'],[17384,6180,'تاج خاکستر']];
anchors.forEach(([x,y,tag],i)=>{
  const rx=(i%5)*DW,ry=Math.floor(i/5)*DH;
  ok(x>=rx&&x<rx+DW&&y>=ry&&y<ry+DH,'region '+(i+1)+' anchor in district');
  ok(out.includes('['+x+','+y+",'"+tag+"'"),'region '+(i+1)+' minimap identity tag '+tag);
});
ok(out.includes('place(id1232[0],id1232[1],id1232[2],id1232[3])'),'minimap places identity tags');
ok(out.includes('q===3?')&&out.includes('IDENTITY1232[d-1][4]'),'quarter-3 keeper identity service all districts');
for(const t of ['outsideLake1137','outsideFalls1138','outsideMine1151','outsideRuins1152','outsideFarm1153','outsideShore1154','outsideMill1155','outsideWatch1156','outsideGlow1157','outsideAsh1158'])
  ok(out.includes("type:'"+t+"'"),'interact '+t);
for(const fn of ['panelLake1137','panelFalls1138','panelMine1151','panelRuins1152','panelFarm1153','panelShore1154','panelMill1155','panelWatch1156','panelGlow1157','panelAsh1158'])
  ok(out.includes('function '+fn+'()'),'panel '+fn);
// bridges/plots structure guards
ok(out.includes('BRIDGES1011')&&out.includes('plotsPerDistrict996:10'),'10 plots/district structure');
ok(!out.includes('کلش'),'no forbidden word outside');
// live v1231 faults
ok(idx.includes("' t'+")&&idx.includes("' u'+")&&idx.includes('Math.round(_ft1231.totalMs)'),'badge t/u compact visible');
ok(idx.includes('#fps{direction:ltr;max-width:calc(100vw - 170px)'),'badge wider ltr');
ok(liv.includes('dist(hero.x,hero.y,px,py)>=430)return'),'boss gate ellipse gated to approach range');
ok(full.includes('const bs1229=1;'),'band cache always full-res, no bucket flip');
ok(full.includes('deferred1232')&&full.includes('>2'),'band build budget 2 per 16ms');
ok(reg.includes('return 1} /* v1232'),'ground cache always full-res');
ok(reg.includes("imageSmoothingQuality='high'; /* v1232 centre"),'centre ground sharp resample');
console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);

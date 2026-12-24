import fs from 'node:fs';import assert from 'node:assert';
const s=fs.readFileSync('assets/outside-rich-v223.js','utf8'),idx=fs.readFileSync('index.html','utf8');
assert(idx.includes('region-gear-v868')&&idx.includes('<div id="fps" style="visibility:hidden"></div>'));
assert(s.includes('drawRealPiece866')&&s.includes('drawBridgeWaterfall866'));
for(const b of ['[120,300,500,520]','[920,290,1320,520]','[1160,410,1290,500]','[790,420,1080,660]','[70,120,260,360]','[520,40,660,220]','[1170,880,1440,1190]','205,1115,230,150'])assert(s.includes(b),b);
assert(s.includes('bridge/waterfall own depth')&&s.includes('drawn boat hull'));
assert(!s.includes('v585 dock')&&!s.includes('v585 harbour')&&!s.includes('waterfall tapered')&&!s.includes('river bridge tapered'));
assert(s.includes('extraButton:false')&&s.includes('newSql:false'));
console.log('outside-dock-blossom-crystal-bridge-v866 ok');

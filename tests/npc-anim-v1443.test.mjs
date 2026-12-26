import fs from 'node:fs';import assert from 'node:assert';
const d=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
const index=fs.readFileSync('index.html','utf8');
// extract real map + design function and execute
const start=d.indexOf('const NPC_MAP1370=');const end=d.indexOf('const _npcCellCache1370');
eval(d.slice(start,end)+';globalThis.NPC_MAP1370=NPC_MAP1370;globalThis.npcDesign1370=npcDesign1370;');
const NPC_MAP1370=globalThis.NPC_MAP1370,npcDesign1370=globalThis.npcDesign1370;
const designs=Object.entries(NPC_MAP1370).map(([k,v])=>[k,v.join('|')]);
const byDesign={};for(const[k,v]of designs)(byDesign[v]=byDesign[v]||[]).push(k);
const dups=Object.entries(byDesign).filter(([,ks])=>ks.length>1);
assert.equal(dups.length,0,'duplicate NPC bodies '+JSON.stringify(dups));
assert.equal(NPC_MAP1370['sky-inn'][1],10);
assert.notEqual(NPC_MAP1370['grain-farmhouse'].join(),NPC_MAP1370['grain-granary'].join());
// unknown NPCs: stable distinct hash, never all ash guest cell 4
const unk=new Set();for(let i=0;i<39;i++)unk.add(npcDesign1370('unknown-'+i,'ناشناخته '+i).join('|'));
assert(unk.size>=20,'unknown distinct '+unk.size);
assert.equal(npcDesign1370('x1','الف').join(),npcDesign1370('x1','الف').join());
// 120 frames pose + walk + arm counter-swing, no old fallback
assert(d.includes('*120) /* v1443 pose cache 120'));
assert(d.includes('_fr1443')&&d.includes('arm strips counter-swing'));
assert(d.includes('__npc1443')&&d.includes('oldFallback:false'));
assert(index.includes('etranom-v1443')&&index.includes('danger-separate-v1161.js?v=1443'));
console.log('npc-anim-v1443 PASS map',designs.length,'dups0 unknownDistinct',unk.size);

import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
assert(idx.includes('2026-12-26-etranom-v1260'),'meta/BUILD v1260');
assert((idx.match(/\?v=1260/g)||[]).length>=142,'assets bumped');
for(const f of ['etranom-ui-atlas-v1260.webp','dark-metal-v1260.webp','stone-v1260.webp','leather-v1260.webp']){
 const st=fs.statSync(new URL('../assets/ui/'+f,import.meta.url));assert(st.size>3000&&st.size<400000,f+' optimized '+st.size)}
assert(idx.includes('exactSheetPieces:true')&&idx.includes('paintedSkillArt:true'),'atlas runtime');
assert(idx.includes("sword:'auto'"),'golden sword attack crop');
assert(idx.includes('albionDiamondCluster:true')&&idx.includes('#rtSkills .rtSkill:nth-child(9)'),'Albion cluster');
assert(idx.includes('.cs-rail button .atlasIcon')&&idx.includes('#panel,#authCard,#createCard'),'menu/custom material');
assert(!idx.includes('?v=1259'),'no stale asset version');
console.log('ui-atlas-v1260 PASS atlas exact pieces, painted skills, Albion cluster, material panels');

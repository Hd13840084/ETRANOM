import fs from 'node:fs';
const s=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const js=fs.readFileSync(new URL('../assets/monsters-all-v215.js',import.meta.url),'utf8');
const a=(c,m)=>{if(!c){console.error('FAIL',m);process.exit(1)}};
const data=JSON.parse(js.match(/const MONSTERS_ALL=(\{.*?\});\nconst monsterAtlases/s)[1]);
let total=0;for(let r=1;r<=10;r++){a(data[r].length===5,'zones r'+r);
data[r].forEach((z,zi)=>{a(z.length===(zi===4?6:5),'count r'+r+'z'+zi);total+=z.length});
a(fs.existsSync(new URL('../assets/monsters-r'+r+'-fullframe-v229.webp',import.meta.url)),'atlas r'+r)}
a(total===260,'260 monsters '+total);
a(s.includes('monsters-all-v215'),'build');
console.log('monsters-all-v215 ok 260');

import assert from 'node:assert';import fs from 'node:fs';
const d=fs.readFileSync('assets/danger-separate-v1161.js','utf8'),i=fs.readFileSync('index.html','utf8'),m=fs.readFileSync('assets/main.js','utf8');
assert(d.includes('RT.oc.remove()')&&d.includes('wc.remove()')&&d.includes('__worldCanvas1423'));
assert(d.includes('if(!oc.isConnected)document.body.appendChild(oc)'));
assert(i.includes('etranom-v1423')&&i.includes('danger-separate-v1161.js?v=1423')&&m.includes('etranom-v1423'));
console.log('v1423 PASS');

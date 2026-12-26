import fs from 'fs';import assert from 'assert';
const m=fs.readFileSync('assets/main.js','utf8'),a=fs.readFileSync('assets/anim-skill-item-v1429.js','utf8'),idx=fs.readFileSync('index.html','utf8');
assert(fs.existsSync('assets/hero-gunner-brute-v1470.webp'),'v1470 asset');
for(const s of [m,a]){assert(s.includes('hero-gunner-brute-v1470.webp?v=1470'),'v1470 both paths');assert(s.includes('__heroBrute1470'),'shared image');assert(s.includes('_bruteRetry1470'),'deploy-race retry');assert(!s.includes('hero-gunner-brute-v1469.webp'),'old sprite gone')}
assert(idx.includes('etranom-v1470')&&idx.includes('hero-gunner-brute-v1470.webp?v=1470'),'version+preload');
assert(m.includes("W<H?12:14"),'compact hero label font');
console.log('hero-full-plate-v1470 PASS');

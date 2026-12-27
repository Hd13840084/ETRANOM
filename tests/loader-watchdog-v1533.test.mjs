import assert from 'node:assert';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1537'"),'build');
assert(idx.includes('fetchText1533')&&idx.includes('module-timeout-1533')&&idx.includes('retry1533='),'module fetch timeout+retry');
assert(!idx.includes("await fetch(src,{cache:'force-cache'})"),'no unbounded module fetch');
assert(idx.includes('_loaderActive1533?100000:36000'),'watchdog extends while unified load progresses');
assert(idx.includes('bootLoaderProgressAt1533')&&idx.includes('__entryWaitingUnified1533'),'progress-tracked release guard');
assert(main.includes('window.__entryWaitingUnified1533=true')&&main.includes('window.__entryWaitingUnified1533=false'),'entry waiting flag set/cleared');
console.log('loader-watchdog-v1533 PASS');

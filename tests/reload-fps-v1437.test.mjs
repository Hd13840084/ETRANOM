import fs from 'node:fs';import assert from 'node:assert';import vm from 'node:vm';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),
lf=fs.readFileSync('assets/live-faults-v318.js','utf8'),mod=fs.readFileSync('assets/sky-fps-combat-v1437.js','utf8');
assert(idx.includes('etranom-v1437'));assert(idx.includes('sky-fps-combat-v1437.js?v=1437'));
assert(!idx.includes('location.replace'),'badge must never cb reload');
assert(idx.includes('<20?6:8'));assert(main.includes("BUILD='2026-12-26-etranom-v1437'"));
assert(main.includes('<20?40'));assert(lf.includes('window.__entered1272||'));
// execute badge script with older served build: must NOT reload
const badge=[...idx.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).find(s=>s.includes('__badgeWant1220'));assert(badge);
let replaced=0;const el={style:{},textContent:''};
const ctx={console,URL,URLSearchParams,sessionStorage:{getItem:()=>null,setItem:()=>{}},
 document:{querySelector:()=>({content:'2026-12-26-etranom-v1436'}),getElementById:()=>el},
 location:{search:'?v=2026-12-26-etranom-v1437',href:'https://x/?v=2026-12-26-etranom-v1437',replace:()=>replaced++}};
ctx.window=ctx;vm.createContext(ctx);vm.runInContext(badge,ctx);
assert.equal(replaced,0);assert(el.textContent.includes('v1437')&&el.textContent.includes('⟳'),el.textContent);
// sky pill still works
let rectCalls=0;const pill={style:{},id:'',textContent:'',parentNode:null};
const mini={getBoundingClientRect:()=>{rectCalls++;return{width:150,bottom:200,left:900}}};
const ctx2={console,innerWidth:1200,innerHeight:800,setInterval:()=>0,scene:'in',
 document:{createElement:()=>pill,body:{appendChild:e=>{e.parentNode=ctx2.document.body}},getElementById:id=>id==='mini'?mini:null}};
ctx2.window={__entered1272:true};vm.createContext(ctx2);vm.runInContext(mod,ctx2);
assert(ctx2.window.__skyFpsCombat1437);ctx2.window.__skyFpsCombat1437.tick();
console.log('v1437 PASS badge no-reload, pill ok');

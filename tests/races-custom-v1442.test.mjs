import fs from 'node:fs';import assert from 'node:assert';
const anim=fs.readFileSync('assets/anim-skill-item-v1429.js','utf8');
const races=fs.readFileSync('assets/races-balanced-v1412.js','utf8');
const danger=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
const index=fs.readFileSync('index.html','utf8');
// execute real module with stubs
globalThis.window=globalThis;globalThis.Image=class{constructor(){this.complete=false}};
globalThis.document={createElement:()=>({getContext:()=>({drawImage(){},getImageData:()=>({data:new Uint8ClampedArray(4)}),putImageData(){}})})};
globalThis.drawHero=()=>true;globalThis.S={race1257:'orc',cls:'warrior',custom1257:{}};
eval(anim);
const api=globalThis.__anim1429;assert(api&&api.design1442);
assert.equal(api.fields1442.length,28);
const base={};const d0=api.design1442(base,'warrior','orc');
// every field, every non-default option changes signature; visual channels change too
const OPTS={gender:2,body:5,height:4,build:4,skin:8,face:6,eyes:5,eyeColor:8,hetero:4,brows:5,nose:5,lips:4,ears:5,horns:6,hair:7,hairColor:8,highlights:6,beard:5,mustache:4,scars:6,tattoos:6,markings:5,wings:6,tail:6,aura:7,outfit:8,accessories:7,voice:6};
let combos=0;const sigs=new Set([d0.sig]);
for(const[k,n]of Object.entries(OPTS))for(let i=1;i<n;i++){const d=api.design1442({[k]:i},'warrior','orc');assert.notEqual(d.sig,d0.sig,k+i);sigs.add(d.sig);combos++}
assert.equal(sigs.size,combos+1);
// class changes shape for all 10
const shapes=new Set();for(const c of['warrior','paladin','monk','assassin','ranger','gunner','wizard','priest','shaman','summoner']){const d=api.design1442(base,c,'dragonkin');shapes.add(d.wScale.toFixed(3)+'x'+d.hScale.toFixed(3))}
assert(shapes.size>=8,'class shapes '+shapes.size);
// 30 races + brute identity list + largest-component cleanup + preview grade
for(const r of['human','highelf','darkelf','dwarf','orc','goblin','troll','vampire','dragonkin','archdemon','angel','fairy','dryad','naga','kitsune','oni','minotaur','lizard','eagle','cat','rabbit','bear','wolf','fox','deer','mushroom','ice','shadow','star','lava'])assert(anim.includes("'"+r+"'"),r);
assert(races.includes("brute:['orc','goblin','troll','oni','minotaur','lizard','bear','wolf']"));
assert(anim.includes('largest')&&anim.includes('connected body'));
assert(races.includes('design1442(cu')&&races.includes('filter:'));
assert(danger.includes("csMode1257!=='create'")&&danger.includes('creation-only'));
assert(index.includes('etranom-v1442')&&index.includes('danger-separate-v1161.js?v=1442'));
console.log('races-custom-v1442 PASS fields28 combos',combos,'classShapes',shapes.size);

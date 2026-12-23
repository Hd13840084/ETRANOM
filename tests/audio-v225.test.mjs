import fs from 'node:fs';
const s=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const js=fs.readFileSync(new URL('../assets/audio-v225.js',import.meta.url),'utf8');
const a=(c,m)=>{if(!c){console.error('FAIL',m);process.exit(1)}};
a(s.includes('audio-v225')&&s.includes('showAudio()'),'build+menu');
for(const k of ['صدای زنده خاکستر','شهر خاکستر','بیرون شهر','منطقه خطر','نبرد','بلندی صدا'])
  a(js.includes(k),k);
a(js.includes('AudioContext'),'webaudio');
console.log('audio-v225 ok');

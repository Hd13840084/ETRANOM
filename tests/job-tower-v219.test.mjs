import fs from 'node:fs';
const s=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const js=fs.readFileSync(new URL('../assets/job-tower-v219.js',import.meta.url),'utf8');
const a=(c,m)=>{if(!c){console.error('FAIL',m);process.exit(1)}};
a(s.includes('job-tower-v219')&&s.includes('battleVictoryHooks'),'build+hook');
for(const k of ['برج تغییر شغل','باس آینه‌ای','سلاح روح‌دار','نفرین‌شده','میراث پنهان','سنگ مهارت','ترکیب دو مهارت'])a(js.includes(k),k);
a(js.includes('lockUntil=Math.min(100,S.lv+20)'),'20 level lock');
a(js.includes('souls%500'),'500 souls');
console.log('job-tower-v219 ok');

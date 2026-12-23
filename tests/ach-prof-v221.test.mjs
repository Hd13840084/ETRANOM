import fs from 'node:fs';
const s=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const js=fs.readFileSync(new URL('../assets/ach-prof-v221.js',import.meta.url),'utf8');
const a=(c,m)=>{if(!c){console.error('FAIL',m);process.exit(1)}};
a(s.includes('ach-prof-v221')&&s.includes('showAchProf()'),'build+menu');
for(const k of ['تاج دستاورد','حرفه‌های خاکستر','گیاه‌شناس','معدن‌کار','شکارچی','ماهیگیر','آهنگر','کاتب پژواک'])
  a(js.includes(k),k);
a(js.includes('c.wins=Math.min(ACH_CAPS374.counter')&&js.includes('c.bosses=Math.min(ACH_CAPS374.counter'),'real counters');
a(js.includes('S.profVigor<20'),'vigor cost');
console.log('ach-prof-v221 ok');

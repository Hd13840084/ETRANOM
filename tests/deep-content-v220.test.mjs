import fs from 'node:fs';
const s=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const js=fs.readFileSync(new URL('../assets/deep-content-v220.js',import.meta.url),'utf8');
const sql=fs.readFileSync(new URL('../database/etranom-deep-content-v220.sql',import.meta.url),'utf8');
const a=(c,m)=>{if(!c){console.error('FAIL',m);process.exit(1)}};
a(s.includes('deep-content-v220')&&s.includes('showDeep()'),'build+menu');
for(const k of ['ژرفای خاکستر','سیاه‌چال','برج باستانی','راز پنهان','کلید برج'])
  a(js.includes(k),k);
a((js.match(/🕳️|🌫️|❄️|🏜️|🔮|🌋|💀|🌊|☁️|👑/g)||[]).length>=10,'10 dungeons');
a(js.includes('Math.random()<.12'),'12% tower key');
a(js.includes('cleared>=20'),'20 floors'); /* v392 victory-only advance */
a(sql.includes('etranom_deep_progress_v220')&&sql.includes('auth.uid()'),'sql rls');
console.log('deep-content-v220 ok');

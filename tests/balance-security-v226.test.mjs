import fs from 'node:fs';
const s=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const js=fs.readFileSync(new URL('../assets/balance-security-v226.js',import.meta.url),'utf8');
const sql=fs.readFileSync(new URL('../database/etranom-balance-security-v226.sql',import.meta.url),'utf8');
const a=(c,m)=>{if(!c){console.error('FAIL',m);process.exit(1)}};
a(s.includes('balance-security-v226')&&s.includes('showBalance()'),'build+menu');
for(const k of ['تراز خاکستر','شبیه‌سازی','سقف ضدتقلب','منطقه'])
  a(js.includes(k),k);
a(js.includes('SAVE_CAPS')&&js.includes('balanceRow'),'caps+simulation');
a(sql.includes('etranom_v226_validate_save'),'server validation');
console.log('balance-security-v226 ok');

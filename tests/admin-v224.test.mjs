import fs from 'node:fs';
const s=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const js=fs.readFileSync(new URL('../assets/admin-v224.js',import.meta.url),'utf8');
const sql=fs.readFileSync(new URL('../database/etranom-admin-v224.sql',import.meta.url),'utf8');
const a=(c,m)=>{if(!c){console.error('FAIL',m);process.exit(1)}};
a(s.includes('admin-v224')&&s.includes('showAdmin()'),'build+menu');
for(const k of ['پنل مدیریت خاکستر','تأیید عمل خطرناک','گزارش حسابرسی','مجوز مدیریت ندارد'])
  a(js.includes(k),k);
a(sql.includes('etranom_v224_require_admin'),'server role check');
a(sql.includes('etranom_admin_audit_v224'),'audit table');
a(sql.includes('cannot ban yourself'),'self ban guard');
console.log('admin-v224 ok');

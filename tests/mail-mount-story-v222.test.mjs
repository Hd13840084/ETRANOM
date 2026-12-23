import fs from 'node:fs';
const s=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const js=fs.readFileSync(new URL('../assets/mail-mount-story-v222.js',import.meta.url),'utf8');
const sql=fs.readFileSync(new URL('../database/etranom-mail-mount-story-v222.sql',import.meta.url),'utf8');
const a=(c,m)=>{if(!c){console.error('FAIL',m);process.exit(1)}};
a(s.includes('mail-mount-story-v222')&&s.includes('showMailMountStory()'),'build+menu');
a(s.includes('mountSpeedFactor'),'mount speed wired');
for(const k of ['پیک خاکستر','مرکب‌های روحی','روایت تاج','اسب خاکستر','اژدهای تاج خاکستر','فصل ۱۰'])
  a(js.includes(k),k);
a(sql.includes('etranom_v222_mail_claim')&&sql.includes('already claimed'),'claim once');
a(sql.includes('etranom_v203_adjust'),'atomic coins');
console.log('mail-mount-story-v222 ok');

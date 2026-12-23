import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/region-identity-v304.js','utf8');
assert.match(idx,/etranom-build" content="2026-12-23-battle-sprite-row-v307"/);
assert.match(idx,/const BUILD='2026-12-23-battle-sprite-row-v307'/);
assert.match(idx,/assets\/region-identity-v304\.js\?v=307/);
for(const name of ['جنگل سوخته','باتلاق پژواک','کوهستان آهن سرد','ساحل طوفان نمک',
 'بیابان شیشه‌ای','جنگل قارچ نورانی','شهر ویران ساعت‌ها','آتشفشان قلب زمین',
 'تالار یخ ابدی','شکاف آسمان و تاج خاکستر'])assert.ok(idx.includes(name),'missing region '+name);
for(const zone of ['دشت جنوبی و ویرانه‌های ریشه‌پوش','قلب باتلاق و معبد صدای گمشده',
 'قله آهنین برفی','چشم طوفان','قلب آینه سوخته','قلب تاریکی نورانی',
 'قلب ساعت شهر','قلب مذاب زمین','قلب یخ ابدی','قلب شکاف آسمان'])
 assert.ok(idx.includes(zone),'missing area '+zone);
for(const old of ['باتلاق مه‌آلود','کوهستان یخ‌زده','دره بیابانی','غارهای کریستال بنفش',
 'سرزمین آتشفشانی','جنگل مرده و گورستان','ساحل طوفانی','جزیره‌های آسمانی','پایتخت ابسیدین'])
 assert.ok(!idx.includes(old),'old region name remains '+old);
assert.ok(js.includes('richCityDesignApplied:false'));
assert.ok(js.includes('extraButton:false'));
console.log('region-identity-v304 ok: approved region/area names unified');

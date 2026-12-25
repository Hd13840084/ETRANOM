import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const read = p => fs.readFileSync(p, 'utf8');
const idx = read('index.html');
const js = read('assets/outside-city-v996.js');

assert.match(idx, /2026-12-24-outside-reset-clash-v1085/);
assert.match(idx, /outside-city-v996\.js\?v=1085/);
for (const k of [
  'marketEchoProgressToastNeverOverwritesInstant1085:true',
  'noInProgressToastVariants1085:true',
  'instantSuccessToastStays1085:true',
  'coinsOnce1085:true', 'bridges50:true',
  'approvedNew20x5:true', 'plotsPerDistrict:10',
  'extraButton:false', 'newSql:false',
  'richCityV291Applied:false', 'v1085:true'])
  assert.ok(js.includes(k), k);
assert.ok(idx.includes(
  'marketEchoProgressToastNeverOverwritesInstant:true'));
assert.ok(idx.includes('noInProgressToastVariants:true'));
assert.ok(!idx.includes('رن در حال انجام معامله است'));
assert.ok(!idx.includes('پژواک‌ها در حال آماده‌شدن‌اند'));
assert.equal(
  js.split('/در حال انجام|در حال آماده‌شدن|اتصال سرور کند/')
    .length - 1, 2, 'both toast guards cover the variants');

/* Behavioural: the guard regex that ships in both wrappers. */
{
  const re = /در حال انجام|در حال آماده‌شدن|اتصال سرور کند/;
  for (const msg of [
    '⏳ رن در حال انجام معامله است…',
    '🌀 پژواک‌ها در حال آماده‌شدن‌اند…',
    '⏳ خرید قطعه در حال انجام است؛ کمی صبر کن.',
    'اتصال سرور کند است؛ سکه‌ات کم نشده، دوباره بزن.'])
    assert.ok(re.test(msg), msg);
  for (const msg of [
    '🏺 خرید انجام شد.',
    '⏳ هنوز در حال ساخت است — ۵ دقیقه مانده.'])
    assert.ok(!re.test(msg), msg);
}

/* Behavioural: base market/echo RPCs no longer emit a
   progress toast that overwrites the instant success toast
   in the same toast element. */
{
  const grab = name => {
    const start = idx.indexOf('async function ' + name);
    assert.ok(start > 0, name);
    const end = idx.indexOf('\n', start);
    return idx.slice(start, end);
  };
  const shown = [];
  const c = { console, Promise, shown,
    mktBusy: false, echoBusy: false,
    supabase: { rpc: async () => ({ data: [{}], error: null }) },
    currentUser: { id: 'u1' },
    accountId502: () => 'u1',
    accountCurrent502: () => true,
    mktApply: () => {}, echoApply: () => {},
    mktErr: e => String(e), echoErr: e => String(e),
    panelKind486: '', mktTab: '', showMarket: () => {},
    toast: t => { shown.push(t); } };
  vm.createContext(c);
  vm.runInContext(grab('mktRpc') + '\n' + grab('echoRpc'), c);
  shown.push('🏺 خرید انجام شد.'); /* instant tap toast */
  await vm.runInContext(
    "mktRpc('etranom_v203_buy',{},'🏺 خرید انجام شد.')", c);
  assert.deepEqual(shown,
    ['🏺 خرید انجام شد.', '🏺 خرید انجام شد.'],
    'market progress toast never overwrites instant success');
  shown.length = 0;
  shown.push('🌀 نبرد پژواک ثبت شد.');
  await vm.runInContext(
    "echoRpc('etranom_v206_challenge',{},'🌀 نبرد پژواک ثبت شد.')", c);
  assert.deepEqual(shown,
    ['🌀 نبرد پژواک ثبت شد.', '🌀 نبرد پژواک ثبت شد.'],
    'echo progress toast never overwrites instant success');
}

console.log('v1085 market/echo progress toast ok');

import fs from 'node:fs';
import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const sql=fs.readFileSync('database/etranom-earning-guard-v257.sql','utf8');
assert(idx.includes('earning-guard-v257'),'v257 build wired');
assert(idx.includes('result.adjusted'),'client applies server-adjusted state');
assert(idx.includes('applyCloudCityState(legacySave.ashCityV150)'),'adjusted balance shown');
// guard clamps gains, never blocks spending
assert(sql.includes('etranom_v257_clamp_gain'),'clamp helper');
assert(sql.includes("array['ashCityV150','coins']"),'coins clamped');
assert(sql.includes("array['ashCityV150','mats',k]"),'house materials clamped');
assert(sql.includes("array['ashCityV150','loot',k]"),'loot clamped');
assert(sql.includes("'shard'"),'soul shard clamped');
assert(sql.includes('v_coin_allow := 8000'),'generous base coin allowance');
assert(sql.includes('v_item_allow := 30'),'base item allowance');
// conflict behaviour of the save RPC is preserved
assert(sql.includes('game_save_conflicts'),'conflict quarantine kept');
assert(sql.includes("'conflict',true"),'conflict result kept');
assert(sql.includes('revoke all on function public.etranom_v257_clamp_gain'),'helper not client-callable');
assert(sql.includes('grant execute on function public.etranom_save_game_state_v1643'),'save rpc granted');
// allowance math: a 12s online save can gain at most base + 50 coins
const allow=elapsed=>8000+Math.min(200000,Math.floor(elapsed/60*250));
assert.strictEqual(allow(12),8050);
assert(allow(3600)>allow(12),'offline time earns more allowance');
console.log('earning-guard-v257 ok');

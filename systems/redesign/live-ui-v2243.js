// ETRANOM V2243 — Live UI + progression/inventory/economy layer.
// World/movement stays isometric/top-down in the existing renderer.
// ONLY battle opens the Avalim-like text card frame overlay.
// One unified stats/skill system for every creature (V2228/V2242).
// Pure logic is Node-testable; DOM mounting is guarded and idempotent,
// and never touches auth/Supabase/online presence.
import {
  createPlayerV2242, createBattleV2242, battleActionV2242,
  skillsForSpecV2242, renderBattleCardTextV2242, LEVEL_CAP_V2242,
} from './playable-core-v2242.js';
import { tehranDayIndexV2331, boardForV2331, claimDailyV2331, loadClaimsV2331, saveClaimsV2331 } from './daily-board-v2331.js';
import { scheduleForV2332, formatCountdownFaV2332 } from './world-events-v2332.js';
import { achievementsForV2333, currentTitleV2333 } from './achievements-v2333.js';

export const LIVE_UI_VERSION_V2243 = '2243.0.0';
export const BACKPACK_CAPACITY_V2243 = 50;
export const SAVE_KEY_V2243 = 'etranom.save.v2243';

// ---- Items / shop / crafting (proposal names, source-shaped rules) ----
export const ITEM_CATALOG_V2243 = Object.freeze({
  'معجون جون': Object.freeze({ slot: 'consumable', price: 40, healPct: 40 }),
  'معجون مانا': Object.freeze({ slot: 'consumable', price: 35, manaPct: 40 }),
  'شمشیر خاکستر': Object.freeze({ slot: 'weapon', price: 300, mods: Object.freeze({ attack: 8 }) }),
  'زره خاکستر': Object.freeze({ slot: 'armor', price: 280, mods: Object.freeze({ defense: 6, maxHp: 30 }) }),
  'حلقه شانس': Object.freeze({ slot: 'ring', price: 450, mods: Object.freeze({ luck: 5, crit: 2 }) }),
  'پوست گرگ': Object.freeze({ slot: 'material', price: 12 }),
  'آهن خام': Object.freeze({ slot: 'material', price: 18 }),
  'گیاه سوخته': Object.freeze({ slot: 'material', price: 10 }),
});
export const RECIPES_V2243 = Object.freeze([
  Object.freeze({ id: 'craft_hp_potion', result: 'معجون جون', ingredients: Object.freeze({ 'گیاه سوخته': 2 }) }),
  Object.freeze({ id: 'craft_ash_sword', result: 'شمشیر خاکستر', ingredients: Object.freeze({ 'آهن خام': 3, 'پوست گرگ': 1 }) }),
  Object.freeze({ id: 'craft_ash_armor', result: 'زره خاکستر', ingredients: Object.freeze({ 'آهن خام': 2, 'پوست گرگ': 3 }) }),
]);
export const QUESTS_V2243 = Object.freeze([
  Object.freeze({ id: 'kill_r1_z1', nameFa: 'پاک‌سازی جنگل سوخته', need: 2, rewardGold: 80, rewardItem: 'معجون جون' }),
  Object.freeze({ id: 'kill_r1_z6', nameFa: 'شکست باس منطقه ۱', need: 1, rewardGold: 500, rewardItem: 'حلقه شانس' }),
]);

export function backpackUsedV2243(player) {
  return Object.values(player.inventory || {}).reduce((s, n) => s + n, 0);
}
export function addItemV2243(player, item, count = 1) {
  if (!item || count < 1) return Object.freeze({ ok: false, error: 'bad_item' });
  if (backpackUsedV2243(player) + count > BACKPACK_CAPACITY_V2243)
    return Object.freeze({ ok: false, error: 'backpack_full', capacity: BACKPACK_CAPACITY_V2243 });
  player.inventory[item] = (player.inventory[item] || 0) + count;
  return Object.freeze({ ok: true, item, count: player.inventory[item] });
}
export function removeItemV2243(player, item, count = 1) {
  if ((player.inventory[item] || 0) < count) return Object.freeze({ ok: false, error: 'not_enough_item' });
  player.inventory[item] -= count;
  if (player.inventory[item] <= 0) delete player.inventory[item];
  return Object.freeze({ ok: true, item });
}
export function buyItemV2243(player, item, count = 1) {
  const def = ITEM_CATALOG_V2243[item];
  if (!def) return Object.freeze({ ok: false, error: 'unknown_item' });
  const cost = def.price * count;
  if (player.gold < cost) return Object.freeze({ ok: false, error: 'not_enough_gold', cost });
  const added = addItemV2243(player, item, count);
  if (!added.ok) return added;
  player.gold -= cost;
  return Object.freeze({ ok: true, item, count, cost, gold: player.gold });
}
export function sellItemV2243(player, item, count = 1) {
  const def = ITEM_CATALOG_V2243[item];
  if (!def) return Object.freeze({ ok: false, error: 'unknown_item' });
  const removed = removeItemV2243(player, item, count);
  if (!removed.ok) return removed;
  const gain = Math.floor(def.price / 2) * count; // shop buys back at 50%
  player.gold += gain;
  return Object.freeze({ ok: true, item, count, gain, gold: player.gold });
}
// Player-market listing: 5% fee, item leaves backpack until sold/cancelled.
export function marketListV2243(player, item, price) {
  if (!Number.isFinite(price) || price < 1) return Object.freeze({ ok: false, error: 'bad_price' });
  const fee = Math.ceil(price * 0.05);
  if (player.gold < fee) return Object.freeze({ ok: false, error: 'not_enough_gold_for_fee', fee });
  const removed = removeItemV2243(player, item, 1);
  if (!removed.ok) return removed;
  player.gold -= fee;
  player.marketListings = player.marketListings || [];
  const listing = { id: `listing_${player.marketListings.length + 1}_${item}`, item, price, fee, seller: player.name };
  player.marketListings.push(listing);
  return Object.freeze({ ok: true, listing: Object.freeze({ ...listing }) });
}
export function craftItemV2243(player, recipeId) {
  const recipe = RECIPES_V2243.find((r) => r.id === recipeId);
  if (!recipe) return Object.freeze({ ok: false, error: 'unknown_recipe' });
  for (const [ing, n] of Object.entries(recipe.ingredients))
    if ((player.inventory[ing] || 0) < n) return Object.freeze({ ok: false, error: 'missing_ingredient', ingredient: ing });
  // Check capacity for the result before consuming anything.
  const freed = Object.values(recipe.ingredients).reduce((s, n) => s + n, 0);
  if (backpackUsedV2243(player) - freed + 1 > BACKPACK_CAPACITY_V2243)
    return Object.freeze({ ok: false, error: 'backpack_full' });
  for (const [ing, n] of Object.entries(recipe.ingredients)) removeItemV2243(player, ing, n);
  addItemV2243(player, recipe.result, 1);
  return Object.freeze({ ok: true, result: recipe.result });
}
// Equipping applies the item's mods onto the SAME unified stat keys.
export function equipItemV2243(player, item) {
  const def = ITEM_CATALOG_V2243[item];
  if (!def || !def.mods) return Object.freeze({ ok: false, error: 'not_equippable' });
  if ((player.inventory[item] || 0) < 1) return Object.freeze({ ok: false, error: 'not_owned' });
  player.equipment = player.equipment || {};
  if (player.equipment[def.slot]) unequipItemV2243(player, def.slot);
  removeItemV2243(player, item, 1);
  player.equipment[def.slot] = item;
  for (const [k, v] of Object.entries(def.mods)) player[k] += v;
  player.hp = Math.min(player.hp, player.maxHp);
  return Object.freeze({ ok: true, slot: def.slot, item });
}
export function unequipItemV2243(player, slot) {
  const item = player.equipment && player.equipment[slot];
  if (!item) return Object.freeze({ ok: false, error: 'empty_slot' });
  const def = ITEM_CATALOG_V2243[item];
  for (const [k, v] of Object.entries(def.mods || {})) player[k] -= v;
  delete player.equipment[slot];
  player.hp = Math.min(player.hp, player.maxHp);
  return addItemV2243(player, item, 1).ok
    ? Object.freeze({ ok: true, slot, item })
    : Object.freeze({ ok: false, error: 'backpack_full' });
}
export function claimQuestV2243(player, questId) {
  const quest = QUESTS_V2243.find((q) => q.id === questId);
  if (!quest) return Object.freeze({ ok: false, error: 'unknown_quest' });
  player.claimedQuests = player.claimedQuests || {};
  if (player.claimedQuests[questId]) return Object.freeze({ ok: false, error: 'already_claimed' });
  if ((player.questProgress[questId] || 0) < quest.need)
    return Object.freeze({ ok: false, error: 'quest_incomplete', progress: player.questProgress[questId] || 0, need: quest.need });
  player.claimedQuests[questId] = true;
  player.gold += quest.rewardGold;
  if (quest.rewardItem) addItemV2243(player, quest.rewardItem, 1);
  return Object.freeze({ ok: true, questId, rewardGold: quest.rewardGold, rewardItem: quest.rewardItem });
}
// Locked progression: region r covers levels (r-1)*10+1 .. r*10, cap 100.
export function regionUnlockedV2243(player, region) {
  return region >= 1 && region <= 10 && player.level >= (region - 1) * 10 + 1;
}
export function enterTowerV2243(player, region) {
  if (!regionUnlockedV2243(player, region)) return Object.freeze({ ok: false, error: 'region_locked' });
  if ((player.towerKeys[region] || 0) < 1) return Object.freeze({ ok: false, error: 'no_tower_key' });
  player.towerKeys[region] -= 1;
  return Object.freeze({ ok: true, region, floors: 20, keysLeft: player.towerKeys[region] });
}

// ---- Save / load (storage injected; localStorage in browser) ----
export function serializePlayerV2243(player) {
  const { rng, ...rest } = player;
  return JSON.stringify({ version: LIVE_UI_VERSION_V2243, savedAt: Date.now(), player: rest });
}
export function deserializePlayerV2243(json) {
  try {
    const data = JSON.parse(json);
    if (!data || !data.player || !data.player.name) return null;
    const p = data.player;
    p.level = Math.min(LEVEL_CAP_V2242, Math.max(1, p.level || 1));
    p.inventory = p.inventory || {}; p.questProgress = p.questProgress || {};
    p.towerKeys = p.towerKeys || {}; p.equipment = p.equipment || {};
    return p;
  } catch { return null; }
}
export function savePlayerV2243(player, storage) {
  if (!storage) return Object.freeze({ ok: false, error: 'no_storage' });
  storage.setItem(SAVE_KEY_V2243, serializePlayerV2243(player));
  return Object.freeze({ ok: true, key: SAVE_KEY_V2243 });
}
export function loadPlayerV2243(storage) {
  if (!storage) return null;
  return deserializePlayerV2243(storage.getItem(SAVE_KEY_V2243));
}

// ---- Live DOM overlay (browser only; no-op in Node) ----
export function mountLiveUiV2243({ storage = null } = {}) {
  if (typeof document === 'undefined') return Object.freeze({ ok: false, error: 'no_dom' });
  if (document.getElementById('etranom-live-ui-v2243')) return Object.freeze({ ok: true, alreadyMounted: true });
  const store = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
  let player = loadPlayerV2243(store) || createPlayerV2242({ name: 'Eron', level: 1, gold: 200 });
  if (!player.inventory['معجون جون']) player.inventory['معجون جون'] = 2;

  const root = document.createElement('div');
  root.id = 'etranom-live-ui-v2243';
  root.dir = 'rtl';
  root.style.cssText = 'position:fixed;inset:auto 12px 12px auto;z-index:99999;font-family:inherit';
  const launcher = document.createElement('button');
  launcher.textContent = '⚔ نبرد ETRANOM';
  launcher.style.cssText = 'background:#1a0f0a;color:#f5c86b;border:2px solid #b8860b;border-radius:12px;padding:10px 16px;font-size:16px;cursor:pointer';
  const panel = document.createElement('div');
  panel.style.cssText = 'display:none;width:min(92vw,430px);max-height:86vh;overflow:auto;background:rgba(16,8,6,.97);color:#f3e2c7;border:3px solid #b8860b;border-radius:16px;padding:14px;box-shadow:0 10px 40px #000';
  const body = document.createElement('pre');
  body.style.cssText = 'white-space:pre-wrap;font-size:15px;line-height:1.9;margin:0 0 10px';
  const row = document.createElement('div');
  row.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px';
  panel.append(body, row);
  root.append(panel, launcher);
  document.body.appendChild(root);

  let battle = null;
  const btn = (label, fn) => {
    const b = document.createElement('button');
    b.textContent = label;
    b.style.cssText = 'background:#3a1c0d;color:#ffd98a;border:1px solid #b8860b;border-radius:10px;padding:8px 12px;cursor:pointer;font-size:15px';
    b.addEventListener('click', fn);
    return b;
  };
  function render() {
    row.replaceChildren();
    if (!battle) {
      const title = currentTitleV2333(player);
      body.textContent = `${player.name}${title ? ` «${title}»` : ''} — سطح ${player.level} — طلا ${player.gold}\nجون ${player.hp}/${player.maxHp}  مانا ${player.mana}/${player.maxMana}\nکوله: ${backpackUsedV2243(player)}/${BACKPACK_CAPACITY_V2243}`;
      row.append(
        btn('شروع نبرد منطقه ۱', () => {
          battle = createBattleV2242(player, [
            { id: 'r1_z1_wolf', region: 1, zone: 1, kind: 'normal', nameFa: 'گرگ وحشی', level: 2, hp: 90, skills: ['گاز'], drops: [{ material: 'پوست گرگ', chancePct: 60 }] },
            { id: 'r1_z1_undead', region: 1, zone: 1, kind: 'normal', nameFa: 'مرد مرده', level: 2, hp: 80, skills: ['ضربه'], drops: [{ material: 'گیاه سوخته', chancePct: 50 }] },
          ], { seed: Date.now() % 100000 });
          render();
        }),
        btn('خرید معجون جون (۴۰ طلا)', () => { buyItemV2243(player, 'معجون جون'); savePlayerV2243(player, store); render(); }),
        btn('⭐ فعالیت‌های امروز', () => {
          const day = tehranDayIndexV2331();
          let claimed = loadClaimsV2331(store, day);
          const drawBoard = () => {
            const board = boardForV2331(player, day, claimed);
            body.textContent = '⭐ فعالیت‌های امروز (پاداش ×۱٫۵)\n' + board.map((e) =>
              `${e.claimed ? '✅' : e.locked ? '🔒' : '•'} ${e.fa}${e.locked ? ` — از سطح ${e.minLevel}` : ` — ${e.xp} تجربه، ${e.gold} طلا`}${e.soloWarning ? ' ⚠ گروهی' : ''}`).join('\n');
            row.replaceChildren(...board.filter((e) => !e.locked && !e.claimed).map((e) =>
              btn(`انجام شد: ${e.fa}`, () => {
                const r = claimDailyV2331(player, e.id, day, claimed);
                if (r.ok) { claimed = [...r.claimedIds]; saveClaimsV2331(store, day, claimed); savePlayerV2243(player, store); }
                drawBoard();
              })), btn('برگشت', render));
          };
          drawBoard();
        }),
        btn('🌍 رویدادهای جهان', () => {
          body.textContent = '🌍 رویدادهای جهان\n' + scheduleForV2332(player).map((e) =>
            `${e.live ? '🔴 زنده' : '⏳'} ${e.fa}${e.locked ? ` — از سطح ${e.minLevel}` : ''}${e.live ? '' : ` — تا شروع بعدی: ${formatCountdownFaV2332(e.minutesUntil)}`}`).join('\n');
          row.replaceChildren(btn('برگشت', render));
        }),
        btn('🏆 دستاوردها', () => {
          body.textContent = '🏆 دستاوردها و لقب‌ها\n' + achievementsForV2333(player).map((a) =>
            `${a.unlocked ? '✅' : '•'} ${a.fa} — ${a.value}/${a.target} ${a.unitFa} (${a.pct}٪)${a.unlocked ? ` — لقب: ${a.titleFa}` : ''}`).join('\n');
          row.replaceChildren(btn('برگشت', render));
        }),
        btn('بستن', () => { panel.style.display = 'none'; }),
      );
      return;
    }
    body.textContent = renderBattleCardTextV2242(battle);
    if (battle.state !== 'active') {
      savePlayerV2243(player, store);
      row.append(btn('برگشت به جهان', () => { battle = null; render(); }));
      return;
    }
    for (const action of battle.buttons) {
      if (action === 'مهارت‌ها') {
        row.append(btn(action, () => {
          row.replaceChildren(...skillsForSpecV2242(player.specId)
            .filter((s) => player.level >= s.unlockLevel)
            .map((s) => btn(`${s.nameFa} (مانا ${s.manaCost})`, () => { battleActionV2242(battle, 'مهارت‌ها', { skillSlot: s.slot }); render(); })));
          row.append(btn('برگشت', render));
        }));
      } else {
        row.append(btn(action, () => { battleActionV2242(battle, action); render(); }));
      }
    }
    row.append(btn('فرار', () => { battleActionV2242(battle, 'فرار'); render(); }));
  }
  launcher.addEventListener('click', () => {
    panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
    render();
  });
  return Object.freeze({ ok: true, mounted: true, getPlayer: () => player });
}

export function auditLiveUiV2243() {
  const player = createPlayerV2242({ name: 'Eron', level: 5, gold: 1000 });
  const bought = buyItemV2243(player, 'معجون جون', 2);
  const poor = buyItemV2243(player, 'حلقه شانس', 99);
  addItemV2243(player, 'گیاه سوخته', 2);
  addItemV2243(player, 'آهن خام', 3);
  addItemV2243(player, 'پوست گرگ', 1);
  const craftedPotion = craftItemV2243(player, 'craft_hp_potion');
  const craftedSword = craftItemV2243(player, 'craft_ash_sword');
  const atkBefore = player.attack;
  const equipped = equipItemV2243(player, 'شمشیر خاکستر');
  const atkUp = player.attack === atkBefore + 8;
  const unequipped = unequipItemV2243(player, 'weapon');
  const sold = sellItemV2243(player, 'شمشیر خاکستر', 1);
  const listed = marketListV2243(player, 'معجون جون', 100);
  player.questProgress.kill_r1_z1 = 2;
  const quest = claimQuestV2243(player, 'kill_r1_z1');
  const questAgain = claimQuestV2243(player, 'kill_r1_z1');
  const region2Locked = regionUnlockedV2243(player, 2) === false; // level 5 < 11
  player.towerKeys[1] = 1;
  const tower = enterTowerV2243(player, 1);
  const towerNoKey = enterTowerV2243(player, 1);
  // backpack capacity
  const filler = createPlayerV2242({ level: 1 });
  const fill = addItemV2243(filler, 'پوست گرگ', BACKPACK_CAPACITY_V2243);
  const overfill = addItemV2243(filler, 'پوست گرگ', 1);
  // save/load round-trip with injected storage
  const mem = new Map();
  const storage = { getItem: (k) => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, v) };
  savePlayerV2243(player, storage);
  const loaded = loadPlayerV2243(storage);
  const saveOk = !!loaded && loaded.name === 'Eron' && loaded.gold === player.gold && loaded.level === 5;
  const domGuard = mountLiveUiV2243().ok === (typeof document !== 'undefined');
  const ok = bought.ok && !poor.ok && craftedPotion.ok && craftedSword.ok && equipped.ok && atkUp
    && unequipped.ok && sold.ok && sold.gain === 150 && listed.ok && listed.listing.fee === 5
    && quest.ok && !questAgain.ok && region2Locked && tower.ok && !towerNoKey.ok
    && fill.ok && !overfill.ok && saveOk && domGuard;
  return Object.freeze({ ok, version: LIVE_UI_VERSION_V2243, gold: player.gold, backpack: backpackUsedV2243(player), saveOk });
}

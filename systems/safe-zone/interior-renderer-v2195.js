import { getInteriorArchitectureV2144 } from './interior-architecture-v2144.js?v=2144';
import { getSafeZoneInteriorDesignV2046 } from './interior-designs-v2046.js?build=2081';
import { getInteriorResidentSpotV2195 } from './npc-residency-v2195.js?v=2195';
/* ETRANOM V2036 — walkable isometric safe-zone interiors. */
export const INTERIOR_GRID_V2036 = Object.freeze({ cols: 11, rows: 9, start: Object.freeze({ x: 5, y: 7 }) });
const BASE_BLOCKS = [[2, 2], [8, 2], [2, 4], [8, 4], [3, 6]];
// NPC work loops are visual-only: no stock, service, reward, quest or item logic is added.
const NPC_WORK_V2093 = Object.freeze({
  online_player_market:['بررسی دفتر معاملات','ledger'], pvp_hall:['مرتب‌کردن دفتر داوری','ledger'], inn:['پاک‌کردن پیشخوان','wipe'], smith:['کوبیدن آهن روی سندان','hammer'], guild:['بررسی نقشه‌ها','map'], alchemy:['هم‌زدن محلول آزمایش','stir'], enchanter_shop:['حکاکی نشانه‌های جادویی','scribe'], clinic:['مرتب‌کردن ابزار درمان','care'], guardhouse:['دیده‌بانی و بررسی نقشه','guard'], fire_temple:['مراقبت از آتشدان','tend'], stable:['رسیدگی به اصطبل','care'], granary:['بررسی کیسه‌های غله','ledger'], grain_mill:['چرخاندن سنگ آسیاب','turn'], grain_bakery:['آماده‌کردن خمیر','knead'], grain_farmstead:['ثبت وضعیت کشتزار','scribe'], grain_herbgarden:['رسیدگی به گیاهان','care'], grain_livestock:['رسیدگی به آخور','care'], rootwood_sawmill:['اندازه‌گیری الوار','saw'], rootwood_carpenter:['رنده‌کردن چوب','saw'], rootwood_herbalist:['آسیاب‌کردن گیاهان','stir'], rootwood_hunters:['بررسی نقشه شکار','map'], rootwood_apiary:['بازرسی کندوها','care'], iron_mine:['بررسی ریل معدن','hammer'], iron_smelter:['کنترل کوره ذوب','tend'], iron_stonecutter:['تراشیدن سنگ','hammer'], iron_hall:['ثبت نوبت‌کاری معدن','ledger'], iron_cartwright:['تعمیر چرخ گاری','hammer']
});
// V2103: denser, role-specific authored SVG furnishing silhouettes; visual-only.
function interiorDressingV2108(buildingId, xy, escape, residents = []) {
    let seed = 2166136261; for (const ch of String(buildingId || 'room')) seed = Math.imul(seed ^ ch.charCodeAt(0), 16777619) >>> 0;
    const kind = /smith|smelter|stonecutter|cartwright/.test(buildingId) ? 'forge'
      : /alchemy|enchanter|herbalist|herbgarden|clinic/.test(buildingId) ? 'arcane'
      : /grain|farm|bakery|mill|apiary|stable|livestock/.test(buildingId) ? 'harvest'
      : /mine|hall/.test(buildingId) ? 'mine'
      : /guild|market|pvp|guard|inn/.test(buildingId) ? 'civic' : 'wood';
    const names = {
      forge:['anvil','tool-rack','coal-brazier','metal-crate','hanging-chain','tongs'],
      arcane:['potion-shelf','crystal-lamp','herb-planter','rune-desk','scroll-rack','crystal-stand'],
      harvest:['produce-basket','oil-lamp','herb-pot','grain-sack','farm-tools','storage-barrel'],
      mine:['miner-helmets','mine-lantern','ore-sample','rail-tools','mineral-crate','rope-pulley'],
      civic:['document-shelf','wall-lamp','guild-banner','registry-desk','lockbox','wall-map'],
      wood:['bookcase','wall-sconce','stone-planter','hunting-map','wood-chest','woven-basket']
    };
    const labels = names[kind];
    // Keep furnishing on the room perimeter: the central walking lane and four worker stations stay clear.
    const positions = [[0.5,0.5],[9.5,0.5],[0.5,7.5],[9.5,7.5]]; // V2196: corner-only dressing; protect resident workstations and central lane.
    const occupied = (residents || []).map((_,i)=>getInteriorResidentSpotV2195(buildingId,i,(residents || []).slice(0,i).map((__,j)=>getInteriorResidentSpotV2195(buildingId,j))));
    return positions.map(([gx,gy],i)=>({gx,gy,i})).filter(({gx,gy})=>occupied.every(p=>Math.hypot(gx-p.x,gy-p.y)>=1.75)).sort((a,b)=>(a.gx+a.gy)-(b.gx+b.gy) || a.gx-b.gx).map(({gx,gy,i})=>{
      const [x,y]=xy(gx,gy), index=(i+(seed>>>3))%labels.length, name=labels[index];
      const src=`./assets/safe-zone/interiors-v2101/props/${kind}_${String(index+1).padStart(2,'0')}_${name}.svg`;
      const scale = [0.50,0.54,0.52,0.56][(seed+i)%4]; // restrained unified prop scale
      const w=86*scale,h=86*scale;
      return { depth: gx+gy, markup:`<g class="v2108-interior-prop interior-prop-${kind}" data-interior-sprite="${kind}/${name}" data-room-detail="${i}" data-room-detail-v="2108" data-grid-x="${gx}" data-grid-y="${gy}"><image href="${src}" x="${x-w/2}" y="${y-h+9}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet"/><title>${escape(name.replaceAll('-',' '))}</title></g>`};
    }).sort((a,b)=>a.depth-b.depth).map(item=>item.markup).join('');
}
function npcSpriteIndexV2101(buildingId,i){let h=0;for(const ch of String(buildingId||''))h=(h*31+ch.charCodeAt(0))>>>0;return (h+i*7)%22+1;}
export function interiorObstaclesV2036(buildingId = '') {
    const design = getSafeZoneInteriorDesignV2046(buildingId);
    return ((design === null || design === void 0 ? void 0 : design.spots) || BASE_BLOCKS.map(([x, y]) => ({ x, y }))).map(p => ({ x: p.x, y: p.y }));
}
export function moveInteriorPlayerV2036(player, direction, buildingId = '') {
    var _a, _b;
    const p = { x: Number((_a = player === null || player === void 0 ? void 0 : player.x) !== null && _a !== void 0 ? _a : 5), y: Number((_b = player === null || player === void 0 ? void 0 : player.y) !== null && _b !== void 0 ? _b : 7) };
    const delta = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[direction];
    if (!delta)
        return { player: p, moved: false, reason: 'invalid_direction' };
    const next = { x: p.x + delta[0], y: p.y + delta[1] };
    if (next.x < 0 || next.x >= INTERIOR_GRID_V2036.cols || next.y < 0 || next.y >= INTERIOR_GRID_V2036.rows)
        return { player: p, moved: false, reason: 'wall' };
    if (interiorObstaclesV2036(buildingId).some(o => o.x === next.x && o.y === next.y))
        return { player: p, moved: false, reason: 'obstacle' };
    return { player: next, moved: true, reason: null };
}
export function interiorNpcNearV2036(player, index = 0, buildingId = '') { const used=Array.from({length:index},(_,j)=>getInteriorResidentSpotV2195(buildingId,j,Array.from({length:j},(_,k)=>getInteriorResidentSpotV2195(buildingId,k)))); const spot=getInteriorResidentSpotV2195(buildingId,index,used); return Math.abs(player.x-spot.x)+Math.abs(player.y-spot.y)<=2; }
export function renderIsometricInteriorV2036({ buildingId, title, room, ambience, light = 'warm', props = [], residents = [], player = { x: 5, y: 7 }, floorIndex = 0, floorCount = 1, escape = s => String(s !== null && s !== void 0 ? s : '') }) {
    var _a, _b;
    const px = Number((_a = player.x) !== null && _a !== void 0 ? _a : 5), py = Number((_b = player.y) !== null && _b !== void 0 ? _b : 7), xy = (x, y) => [360 + (x - y) * 27, 82 + (x + y) * 14];
    const floor = [[0, 0], [10, 0], [10, 8], [0, 8]].map(([x, y]) => xy(x, y).join(',')).join(' ');
    const architecture = getInteriorArchitectureV2144(buildingId);
    const partitionMarkup = (architecture?.partitions || []).map((w, i) => { const a=xy(w.x1,w.y1), b=xy(w.x2,w.y2), dx=b[0]-a[0], dy=b[1]-a[1], t1=.0, t2=.43, t3=.57, t4=1; const seg=(u,v)=>{const x1=a[0]+dx*u,y1=a[1]+dy*u,x2=a[0]+dx*v,y2=a[1]+dy*v;return `<path d="M${x1} ${y1}L${x2} ${y2}"/>`;}; return `<g class="iso-interior-partition" data-partition="${i}"><g class="partition-shadow">${seg(t1,t2)}${seg(t3,t4)}</g><g class="partition-face">${seg(t1,t2)}${seg(t3,t4)}</g><g class="partition-cap">${seg(t1,t2)}${seg(t3,t4)}</g><path class="partition-door-threshold" d="M${a[0]+dx*t2} ${a[1]+dy*t2}L${a[0]+dx*t3} ${a[1]+dy*t3}"/></g>`; }).join('');
    const floorNo = Math.max(0, Math.min(Math.max(0, Number(floorCount) - 1), Number(floorIndex) || 0));
        const stairs = architecture?.stairs?.present && Number(floorCount) > 1 ? architecture.stairs.position : null;
    const stairXY = stairs ? xy(stairs.x, stairs.y) : null;
    const stairMarkup = stairXY ? `<g class="iso-interior-stairs floor-${floorNo}" data-interior-stairs="${floorNo}"><ellipse cx="${stairXY[0]}" cy="${stairXY[1]+8}" rx="24" ry="11" fill="#0b0a0d" opacity=".55"/><path d="M${stairXY[0]-18} ${stairXY[1]+5}l36 -18m-36 23l36 -18m-36 23l36 -18" stroke="#c8a36b" stroke-width="4" stroke-linecap="round"/><path d="M${stairXY[0]-21} ${stairXY[1]-13}h42v31h-42z" fill="none" stroke="#efd39e" stroke-width="1.5" stroke-dasharray="3 3"/><text x="${stairXY[0]}" y="${stairXY[1]-20}" text-anchor="middle" fill="#ffe0a2" font-size="10">${floorNo===0?'↑ پله طبقه بالا':'↓ راه‌پله پایین'}</text></g>` : '';
    const work = NPC_WORK_V2093[buildingId] || ['انجام کارهای روزمره','ledger'];
    const npcs = residents.map((n, i) => {
        const residentSpot = getInteriorResidentSpotV2195(buildingId,i,residents.slice(0,i).map((_,j)=>getInteriorResidentSpotV2195(buildingId,j)));
        const [x, y] = xy(residentSpot.x,residentSpot.y);
        const near = interiorNpcNearV2036(player, i, buildingId);
        const activity = work[0], action = work[1];
        const sprite = `./assets/safe-zone/interiors-v2101/npcs/npc_${String(npcSpriteIndexV2101(buildingId,i)).padStart(2, '0')}.png`;
        return `<g class="iso-npc npc-work-${action} ${near ? 'is-near' : ''}" data-interior-npc-marker="${escape(n.id)}" data-interior-npc-talk="${escape(n.id)}" data-resident-home="${escape(buildingId)}">
            <ellipse class="npc-shadow" cx="${x}" cy="${y+17}" rx="13" ry="4.5"/>
            <image class="npc-authored-sprite npc-sprite-work-${action}" href="${sprite}" x="${x-25}" y="${y-37}" width="50" height="72" preserveAspectRatio="xMidYMax meet"/>
            <text class="npc-name" x="${x}" y="${y-40}">${escape(n.name)}</text>
            <title>${escape(`${n.name} — ${activity}`)}</title>
        </g>`;
    }).join('');
    const [x, y] = xy(px, py);
    const playerMarker = `<g class="iso-interior-player" data-interior-player="true" transform="translate(${x} ${y})"><ellipse cx="0" cy="17" rx="12" ry="4.5" fill="#08090d" opacity=".72"/><path d="M-9 1Q-13 10-11 16L-5 19 0 16 5 19 11 16Q13 8 9 1L5 -6H-5Z" fill="#5b465e" stroke="#d0b27b" stroke-width="1.4"/><circle cx="0" cy="-10" r="7" fill="#c58f6b" stroke="#382a2a" stroke-width="1.2"/><path d="M-8 -11Q0 -23 8 -11L6 -7H-6Z" fill="#29252d"/><path d="M-5 18l-3 5m13-5 3 5" stroke="#c8b08a" stroke-width="2.5" stroke-linecap="round"/></g>`;
    const html = `<div class="iso-interior-wrap iso-interior-detail-v2070 etranom-art-direction-v2196 theme-${escape(light)} floor-level-${floorNo}" data-art-direction="ash-gothic-unified" data-interior-floor="${floorNo}"><div class="iso-interior-heading"><b>${escape(title || 'فضای داخلی')}</b><small>${escape(room || 'اتاق')} • طبقه ${floorNo+1} از ${Math.max(1,Number(floorCount)||1)} • ارتفاع ${(floorNo*3.25).toFixed(2)} متر</small></div><style>.iso-interior-partition path{fill:none;stroke-linecap:round;stroke-linejoin:round}.partition-shadow path{stroke:#090a0d;stroke-width:12;opacity:.5}.partition-face path{stroke:#30272a;stroke-width:8}.partition-cap path{stroke:#b99a70;stroke-width:2;opacity:.8}.partition-door-threshold{fill:none;stroke:#d6b77a;stroke-width:3;stroke-dasharray:3 3;opacity:.9}</style><svg class="iso-interior iso-interior-large-v2195 etranom-interior-scene-v2196" viewBox="0 0 720 420" preserveAspectRatio="none" role="img" aria-label="پلان معماری داخلی ${escape(title)}"><g class="interior-scene-scale-v2195" transform="translate(-36 12) scale(1.1)"><defs><pattern id="isoTiles" width="54" height="28" patternUnits="userSpaceOnUse"><path d="M27 0L54 14L27 28L0 14Z" fill="none" stroke="#8d7658" stroke-width=".8" opacity=".5"/><path d="M0 14h54M27 0v28" stroke="#c1a77c" stroke-width=".35" opacity=".28"/></pattern><pattern id="isoStone" width="36" height="24" patternUnits="userSpaceOnUse"><path d="M0 1h36M0 12h18m8 0h10M8 1v11m20 0v12" stroke="#c0a27b" stroke-width="1" opacity=".25" fill="none"/></pattern></defs><polygon class="iso-wall-back" points="90,58 360,8 630,58 360,108"/><polygon points="90,58 360,8 630,58 360,108" fill="url(#isoStone)" opacity=".8"/><path d="M105 60L360 13L615 60M110 92L360 137L610 92" stroke="#b99b70" stroke-width="2" opacity=".35" fill="none"/><polygon class="iso-wall-left" points="90,58 360,108 360,155 90,105"/><polygon points="90,58 360,108 360,155 90,105" fill="url(#isoStone)" opacity=".55"/><polygon class="iso-wall-right" points="360,108 630,58 630,105 360,155"/><polygon points="360,108 630,58 630,105 360,155" fill="url(#isoStone)" opacity=".55"/><path d="M90 105L360 155L630 105" stroke="#d0b184" stroke-width="3" opacity=".35" fill="none"/><polygon class="iso-floor" points="${floor}"/><polygon points="${floor}" fill="url(#isoTiles)"/><image class="iso-interior-authored-room" href="./assets/safe-zone/interiors-v2114/rooms/${escape(buildingId)}.svg" x="104" y="72" width="512" height="226" preserveAspectRatio="xMidYMid meet" opacity=".86"/><g class="iso-interior-partitions">${partitionMarkup}</g>${stairMarkup}<g class="v2108-room-sprite-layer interior-sprite-dressing">${interiorDressingV2108(buildingId,xy,escape,residents)}</g><g class="iso-interior-residents" data-resident-count="${residents.length}">${npcs}</g>${playerMarker}</g></svg></div>`;
    return html;
}

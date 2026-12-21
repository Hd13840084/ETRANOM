// ETRANOM V2336-V2339 — Living world renderer + clean HUD + cloud-sync contract.
// V2336: the new map is ALIVE — camera parallax follows the player's real
//   world coordinates (.world-coords), buildings drift at a nearer depth,
//   NPC walkers cross the plaza, ash embers float, and the full-body avatar
//   bobs, flips with direction and casts a shadow. Old static overlays
//   (fixed avatar image + fixed canvas) are removed so nothing doubles.
// V2337: clean buttons/HUD — compact hint, uniform action buttons, music
//   toggle out of the joystick's way, legend hidden on small screens.
// V2338: daily-claim / event-participation cloud-sync merge contract
//   (SQL in database/etranom_daily_event_sync_v2338.sql).
// V2339: performance guards — DPR cap, pause when tab hidden or viewport
//   gone, no layout thrash (size checked per frame, canvas resized only
//   on change). World stays isometric; battle stays the text card frame.

export const LIVING_WORLD_VERSION = '2336.0.0';

export const AREA_BACKDROPS_V2336 = Object.freeze({
  ash_city: './assets/redesign/live/live-ash-city.webp',
  grainfield: './assets/redesign/settlements/grainfield-overview.webp',
  rootwood: './assets/redesign/settlements/rootwood-overview.webp',
  ironhollow: './assets/redesign/settlements/ironhollow-overview.webp',
  burnt_forest: './assets/redesign/region-one/six-zones-map.webp',
  dungeon: './assets/redesign/region-one/dungeon-entrance.webp',
  tower: './assets/redesign/region-one/ancient-tower-entrance.webp',
});

const AREA_KEYS = [
  [/کشتزار|grainfield/i, 'grainfield'],
  [/ریشه|rootwood/i, 'rootwood'],
  [/سنگ‌آهن|سنگ آهن|ironhollow/i, 'ironhollow'],
  [/برج|tower/i, 'tower'],
  [/سیاه‌چال|سیاهچال|dungeon/i, 'dungeon'],
  [/جنگل|خطر|منطقه|burnt|forest/i, 'burnt_forest'],
];
export function areaForLocationV2336(text) {
  const t = String(text || '');
  for (const [re, key] of AREA_KEYS) if (re.test(t)) return key;
  return 'ash_city';
}

export function parseCoordsV2336(text) {
  const m = String(text || '').match(/X\s*(-?\d+(?:\.\d+)?)\D+Y\s*(-?\d+(?:\.\d+)?)/i);
  return m ? { x: Number(m[1]), y: Number(m[2]) } : null;
}

// Bounded camera: backdrop never reveals an edge (scale 1.18 headroom).
export function cameraOffsetV2336(coords, w, h) {
  if (!coords) return { x: 0, y: 0 };
  const clamp = (v, max) => Math.max(-max, Math.min(max, v));
  return {
    x: clamp(-((coords.x - 1500) / 3000) * w * 0.16, w * 0.08),
    y: clamp(-((coords.y - 1050) / 2100) * h * 0.16, h * 0.08),
  };
}

export function directionFromDeltaV2336(dx, dy, prev = 1) {
  if (Math.abs(dx) < 0.5) return prev;
  return dx > 0 ? 1 : -1;
}

// Deterministic plaza walkers: same t -> same place, no state to desync.
export const WALKERS_V2336 = Object.freeze([
  { img: './assets/characters/v2063-fullbody/ranger_1.webp', lane: 0.62, speed: 0.021, phase: 0.0, scale: 0.62 },
  { img: './assets/characters/v2063-fullbody/priest_1.webp', lane: 0.7, speed: -0.016, phase: 0.45, scale: 0.58 },
  { img: './assets/characters/v2063-fullbody/monk_1.webp', lane: 0.55, speed: 0.013, phase: 0.8, scale: 0.55 },
]);
export function walkerAtV2336(walker, tSeconds, w, h) {
  const cycle = ((tSeconds * walker.speed + walker.phase) % 1.3 + 1.3) % 1.3;
  const x = (cycle - 0.15) * w;
  const bob = Math.abs(Math.sin(tSeconds * 5 + walker.phase * 9)) * 3;
  return { x, y: h * walker.lane - bob, flip: walker.speed < 0 ? -1 : 1, h: h * 0.16 * walker.scale + 40 };
}

// Ash embers: deterministic pseudo-random field drifting upward.
export function embersV2336(tSeconds, w, h, count = 26) {
  const out = [];
  for (let i = 0; i < count; i++) {
    const seed = Math.sin(i * 127.1) * 43758.5453;
    const fx = seed - Math.floor(seed);
    const fy = (Math.sin(i * 311.7) * 12543.21) % 1;
    const rise = ((Math.abs(fy) + tSeconds * (0.012 + fx * 0.02)) % 1);
    out.push({
      x: fx * w + Math.sin(tSeconds * 0.7 + i) * 8,
      y: h - rise * h,
      r: 1 + fx * 2.2,
      a: 0.25 + 0.55 * Math.sin(rise * Math.PI),
    });
  }
  return out;
}

// V2338 merge contract: claims union (never lose a claim), participation
// keeps the max score per event. Idempotent and order-independent.
export function mergeDailyClaimsV2338(local, remote) {
  const out = {};
  for (const src of [local, remote]) {
    if (!src || typeof src !== 'object') continue;
    for (const [day, ids] of Object.entries(src)) {
      if (!Array.isArray(ids)) continue;
      out[day] = [...new Set([...(out[day] || []), ...ids.filter((i) => typeof i === 'string')])].sort();
    }
  }
  return out;
}
export function mergeParticipationV2338(local, remote) {
  const out = {};
  for (const src of [local, remote]) {
    if (!src || typeof src !== 'object') continue;
    for (const [event, score] of Object.entries(src)) {
      const n = Number(score);
      if (Number.isFinite(n) && n >= 0) out[event] = Math.max(out[event] || 0, n);
    }
  }
  return out;
}

export function auditLivingWorldV2336() {
  const checks = [];
  const ok = (name, cond) => checks.push({ name, ok: !!cond });
  ok('coords parse', parseCoordsV2336('X 1500 • Y 1050').x === 1500);
  ok('coords reject junk', parseCoordsV2336('hello') === null);
  ok('area mapping', areaForLocationV2336('کشتزار') === 'grainfield'
    && areaForLocationV2336('شهر خاکستر') === 'ash_city'
    && areaForLocationV2336('جنگل سوخته') === 'burnt_forest');
  const cam = cameraOffsetV2336({ x: 99999, y: -99999 }, 720, 650);
  ok('camera bounded', Math.abs(cam.x) <= 720 * 0.08 && Math.abs(cam.y) <= 650 * 0.08);
  ok('direction flip + hysteresis', directionFromDeltaV2336(-5, 0, 1) === -1
    && directionFromDeltaV2336(0.1, 0, -1) === -1);
  const w1 = walkerAtV2336(WALKERS_V2336[0], 10, 720, 650);
  ok('walker deterministic + on lane', w1.x === walkerAtV2336(WALKERS_V2336[0], 10, 720, 650).x
    && Math.abs(w1.y - 650 * 0.62) <= 4);
  const em = embersV2336(3, 720, 650);
  ok('embers in frame', em.length === 26 && em.every((e) => e.y >= -1 && e.y <= 651 && e.a >= 0.2));
  const merged = mergeDailyClaimsV2338({ d1: ['hunt'] }, { d1: ['chest', 'hunt'], d2: ['arena'] });
  ok('claims union, no loss', merged.d1.join() === 'chest,hunt' && merged.d2[0] === 'arena');
  ok('claims merge idempotent', JSON.stringify(mergeDailyClaimsV2338(merged, merged)) === JSON.stringify(merged));
  ok('participation keeps max', mergeParticipationV2338({ boss: 40 }, { boss: 25, war: 9 }).boss === 40);
  ok('every area has backdrop', Object.values(AREA_BACKDROPS_V2336).every((p) => p.endsWith('.webp')));
  return Object.freeze({ ok: checks.every((c) => c.ok), version: LIVING_WORLD_VERSION, checks: Object.freeze(checks) });
}

// ---- DOM mount (browser only; pure logic above is Node-tested) ----
export function mountLivingWorldV2336() {
  if (typeof document === 'undefined' || document.getElementById('etr-living-world')) return false;
  // Remove the old static overlays so the avatar never doubles (V2336).
  document.querySelectorAll('img').forEach((i) => {
    if (i.style.position === 'fixed' && /v2063-fullbody/.test(i.src)) i.remove();
  });
  document.querySelectorAll('canvas').forEach((c) => {
    if (c.style.position === 'fixed' && c.style.zIndex === '55') c.remove();
  });
  // V2337: music toggle out of the joystick's way, small and top-left.
  document.querySelectorAll('button').forEach((b) => {
    if (/موسیقی/.test(b.textContent) && b.style.position === 'fixed') {
      b.style.cssText += ';left:10px;top:10px;bottom:auto;opacity:.85';
    }
  });
  const style = document.createElement('style');
  style.id = 'etr-living-world-style';
  style.textContent = [
    '.world-hint{font-size:11px!important;padding:5px 9px!important;max-width:78%;opacity:.92}',
    '.world-coords{font-size:10px!important;opacity:.75}',
    '.explore-actions button{min-width:64px;min-height:56px;border-radius:14px}',
    '@media(max-width:560px){.world-player-legend{display:none!important}.world-hint{display:none!important}}',
  ].join('');
  document.head.appendChild(style);

  const canvas = document.createElement('canvas');
  canvas.id = 'etr-living-world';
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:3';
  const ctx = canvas.getContext('2d');
  const images = {};
  const img = (src) => {
    if (!images[src]) { const i = new Image(); i.src = src; images[src] = i; }
    return images[src];
  };
  Object.values(AREA_BACKDROPS_V2336).forEach(img);
  WALKERS_V2336.forEach((w) => img(w.img));
  const smith = img('./assets/redesign/ash-city/exterior/blacksmith-exterior-yard-bram.webp');
  const inn = img('./assets/redesign/ash-city/exterior/inn-exterior-yard-ella.webp');
  let spec = 'gunner_2';
  try {
    const saved = localStorage.getItem('etranom-avatar-spec');
    if (saved && /^[a-z]+_[1-4]$/.test(saved)) spec = saved;
  } catch (e) { /* default avatar */ }
  const avatar = img(`./assets/characters/v2063-fullbody/${spec}.webp`);

  let lastCoords = null; let facing = 1; let lastMoveAt = 0; let attachedTo = null;
  const drawSprite = (image, cx, baseY, height, flip, glow) => {
    if (!image.complete || !image.naturalWidth) return;
    const width = height * (image.naturalWidth / image.naturalHeight);
    ctx.save();
    ctx.translate(cx, baseY);
    ctx.scale(flip, 1);
    if (glow) { ctx.shadowColor = '#8b5cf6'; ctx.shadowBlur = 18; }
    ctx.drawImage(image, -width / 2, -height, width, height);
    ctx.restore();
  };

  function frame(now) {
    requestAnimationFrame(frame);
    if (document.hidden) return; // V2339: never burn battery in background
    const view = document.querySelector('.explore-viewport');
    if (!view) { attachedTo = null; return; }
    if (attachedTo !== view) { view.appendChild(canvas); attachedTo = view; }
    const r = view.getBoundingClientRect();
    if (r.width < 50 || r.height < 50) return;
    const dpr = Math.min(1.5, window.devicePixelRatio || 1);
    const W = Math.round(r.width * dpr); const H = Math.round(r.height * dpr);
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    const t = now / 1000;
    const coordsEl = view.querySelector('.world-coords');
    const coords = coordsEl ? parseCoordsV2336(coordsEl.textContent) : null;
    if (coords && lastCoords) {
      const dx = coords.x - lastCoords.x; const dy = coords.y - lastCoords.y;
      if (Math.abs(dx) + Math.abs(dy) > 0.5) { facing = directionFromDeltaV2336(dx, dy, facing); lastMoveAt = t; }
    }
    if (coords) lastCoords = coords;
    const locEl = document.querySelector('.explore-top b');
    const area = areaForLocationV2336(locEl ? locEl.textContent : '');
    const cam = cameraOffsetV2336(coords, W, H);
    ctx.clearRect(0, 0, W, H);
    const ground = img(AREA_BACKDROPS_V2336[area]);
    if (ground.complete && ground.naturalWidth) {
      const gw = W * 1.18; const gh = H * 1.18;
      ctx.drawImage(ground, (W - gw) / 2 + cam.x, (H - gh) / 2 + cam.y, gw, gh);
    }
    if (area === 'ash_city') { // nearer-depth buildings parallax harder
      const bw = W * 0.36; const bh = H * 0.32;
      if (inn.complete && inn.naturalWidth) ctx.drawImage(inn, W * 0.02 + cam.x * 1.7, H * 0.04 + cam.y * 1.7, bw, bh);
      if (smith.complete && smith.naturalWidth) ctx.drawImage(smith, W * 0.62 + cam.x * 1.7, H * 0.04 + cam.y * 1.7, bw, bh);
    }
    for (const walker of WALKERS_V2336) {
      const p = walkerAtV2336(walker, t, W, H);
      drawSprite(img(walker.img), p.x + cam.x * 1.3, p.y, p.h * dpr, p.flip, false);
    }
    // Player: full-body, bobbing while moving, breathing while idle.
    const moving = t - lastMoveAt < 0.25;
    const bob = moving ? Math.abs(Math.sin(t * 9)) * 7 * dpr : Math.sin(t * 2) * 1.6 * dpr;
    const avatarH = Math.min(H * 0.34, 190 * dpr);
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,.42)';
    ctx.beginPath();
    ctx.ellipse(W / 2, H * 0.62, avatarH * 0.26, avatarH * 0.07, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    drawSprite(avatar, W / 2, H * 0.62 - bob, avatarH, facing, true);
    ctx.save();
    for (const e of embersV2336(t, W, H)) {
      ctx.fillStyle = `rgba(255,166,88,${e.a.toFixed(3)})`;
      ctx.beginPath(); ctx.arc(e.x, e.y, e.r * dpr, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
    const grad = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.42, W / 2, H / 2, Math.max(W, H) * 0.78);
    grad.addColorStop(0, 'rgba(0,0,0,0)');
    grad.addColorStop(1, 'rgba(8,5,16,.5)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
  }
  requestAnimationFrame(frame);
  return true;
}

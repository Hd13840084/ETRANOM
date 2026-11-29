// ETRANOM V2199 — Phase 16: adaptive mobile rendering and lifecycle policy.
// The policy changes render workload only; it never changes world coordinates,
// simulation rules, collisions, presence payloads, or authored asset geometry.
const finite = (value, fallback) => Number.isFinite(Number(value)) ? Number(value) : fallback;

export function detectMobileRuntimeProfileV2199(environment = {}) {
  const ua = String(environment.userAgent || '');
  const mobile = environment.mobile === true || /Android|iPhone|iPad|iPod|Mobile/i.test(ua);
  const memory = Math.max(0, finite(environment.deviceMemory, 0));
  const cores = Math.max(0, finite(environment.hardwareConcurrency, 0));
  const saveData = environment.saveData === true;
  const reducedMotion = environment.reducedMotion === true;
  const unknownMobile = mobile && memory === 0 && cores === 0;
  const constrained = saveData || unknownMobile || (memory > 0 && memory <= 4) || (cores > 0 && cores <= 4);
  const veryConstrained = saveData || (memory > 0 && memory <= 2) || (cores > 0 && cores <= 2);
  return Object.freeze({
    version: 2199, mobile, memory, cores, saveData, reducedMotion, constrained, veryConstrained,
    targetFps: veryConstrained ? 30 : constrained ? 45 : 60,
    frameIntervalMs: 1000 / (veryConstrained ? 30 : constrained ? 45 : 60),
    quality: veryConstrained ? 'low' : constrained ? 'medium' : 'high'
  });
}

export function createMobileRuntimePolicyV2199(environment = {}) {
  const profile = detectMobileRuntimeProfileV2199(environment);
  let renderedFrames = 0;
  function shouldRender(timestamp, lastRenderedAt = 0) {
    const now = finite(timestamp, 0), last = finite(lastRenderedAt, 0);
    if (!last) return true;
    return now - last >= profile.frameIntervalMs - 0.75;
  }
  function applyQuality(governorProfile = {}) {
    const rank = { high: 2, medium: 1, low: 0 };
    const governorQuality = governorProfile.quality || 'high';
    const quality = rank[governorQuality] <= rank[profile.quality] ? governorQuality : profile.quality;
    const base = quality === 'low'
      ? { detailPass: false, castShadows: false, particleScale: 0.42, vegetationMotion: false }
      : quality === 'medium'
        ? { detailPass: true, castShadows: false, particleScale: 0.72, vegetationMotion: true }
        : { detailPass: true, castShadows: true, particleScale: 1, vegetationMotion: true };
    if (profile.reducedMotion) { base.vegetationMotion = false; base.particleScale = Math.min(base.particleScale, 0.72); }
    return Object.freeze({ ...governorProfile, ...base, quality, targetFps: profile.targetFps, mobileProfile: profile });
  }
  function markRendered() { renderedFrames++; }
  function snapshot() { return Object.freeze({ ...profile, renderedFrames }); }
  return Object.freeze({ profile, shouldRender, applyQuality, markRendered, snapshot });
}

export function auditMobileRuntimePolicyV2199() {
  const issues = [];
  const low = detectMobileRuntimeProfileV2199({ mobile: true, deviceMemory: 2, hardwareConcurrency: 2, saveData: true });
  const medium = detectMobileRuntimeProfileV2199({ mobile: true, deviceMemory: 4, hardwareConcurrency: 4 });
  const high = detectMobileRuntimeProfileV2199({ mobile: false, deviceMemory: 16, hardwareConcurrency: 12 });
  if (low.targetFps !== 30 || low.quality !== 'low') issues.push('low_end_profile');
  if (medium.targetFps !== 45 || medium.quality !== 'medium') issues.push('mid_range_profile');
  if (high.targetFps !== 60 || high.quality !== 'high') issues.push('high_end_profile');
  return Object.freeze({ ok: issues.length === 0, version: 2199, issues: Object.freeze(issues) });
}

if (typeof window !== 'undefined') {
  const nav = window.navigator || {};
  const connection = nav.connection || nav.mozConnection || nav.webkitConnection || {};
  const reducedMotion = !!window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
  window.ETRANOM_MOBILE_RUNTIME_PROFILE_V2199 = detectMobileRuntimeProfileV2199({
    userAgent: nav.userAgent, mobile: /Android|iPhone|iPad|iPod|Mobile/i.test(nav.userAgent || ''),
    deviceMemory: nav.deviceMemory, hardwareConcurrency: nav.hardwareConcurrency,
    saveData: connection.saveData, reducedMotion
  });
  window.ETRANOM_MOBILE_RUNTIME_AUDIT_V2199 = auditMobileRuntimePolicyV2199();
}

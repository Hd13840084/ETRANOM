// ETRANOM V2197 — reference-inspired smooth camera motion for the safe world.
// Keeps the authored world, collision and actor coordinates untouched.
const finite = (v, fallback = 0) => Number.isFinite(Number(v)) ? Number(v) : fallback;
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

export const CAMERA_MOTION_V2197 = Object.freeze({
  version: 2197,
  mode: 'smooth-follow-with-soft-dead-zone-and-motion-lead',
  deadZone: Object.freeze({ x: 18, y: 14 }),
  lookAhead: Object.freeze({ seconds: 0.11, maxWorldUnits: 34 }),
  maxDeltaSeconds: 0.08,
  resetDistance: 420,
  intent: 'keep the hero near the central-lower focal area while the world glides smoothly underneath'
});

export function createCameraMotionV2197(cameraRig, options = {}) {
  if (!cameraRig || typeof cameraRig.update !== 'function' || typeof cameraRig.snapshot !== 'function')
    throw new TypeError('cameraRig must expose update() and snapshot()');
  const deadX = Math.max(0, finite(options.deadZoneX, CAMERA_MOTION_V2197.deadZone.x));
  const deadY = Math.max(0, finite(options.deadZoneY, CAMERA_MOTION_V2197.deadZone.y));
  const leadSeconds = Math.max(0, finite(options.lookAheadSeconds, CAMERA_MOTION_V2197.lookAhead.seconds));
  const maxLead = Math.max(0, finite(options.maxLookAhead, CAMERA_MOTION_V2197.lookAhead.maxWorldUnits));
  let previous = null;
  let lastTarget = null;

  function update(player, deltaSeconds = 0) {
    const px = finite(player?.x, 0), py = finite(player?.y, 0);
    const dt = clamp(finite(deltaSeconds), 0, CAMERA_MOTION_V2197.maxDeltaSeconds);
    const current = cameraRig.snapshot();
    if (!previous || Math.hypot(px - previous.x, py - previous.y) > CAMERA_MOTION_V2197.resetDistance) {
      previous = { x: px, y: py };
      lastTarget = { x: px, y: py };
      return cameraRig.update({ x: px, y: py }, dt);
    }
    const vx = dt > 0 ? (px - previous.x) / dt : 0;
    const vy = dt > 0 ? (py - previous.y) / dt : 0;
    previous = { x: px, y: py };
    const dx = px - current.x, dy = py - current.y;
    const excessX = Math.sign(dx) * Math.max(0, Math.abs(dx) - deadX);
    const excessY = Math.sign(dy) * Math.max(0, Math.abs(dy) - deadY);
    const leadX = Math.abs(dx) > deadX ? clamp(vx * leadSeconds, -maxLead, maxLead) : 0;
    const leadY = Math.abs(dy) > deadY ? clamp(vy * leadSeconds, -maxLead, maxLead) : 0;
    lastTarget = { x: current.x + excessX + leadX, y: current.y + excessY + leadY };
    return cameraRig.update(lastTarget, dt);
  }
  function snapshot() { return { ...cameraRig.snapshot(), target: lastTarget ? { ...lastTarget } : null }; }
  function reset(player) {
    previous = null;
    lastTarget = null;
    return update(player, 0);
  }
  return Object.freeze({ update, snapshot, reset });
}

export function auditCameraMotionV2197() {
  const issues = [];
  if (CAMERA_MOTION_V2197.deadZone.x < 0 || CAMERA_MOTION_V2197.deadZone.y < 0) issues.push('invalid_dead_zone');
  if (CAMERA_MOTION_V2197.lookAhead.maxWorldUnits <= 0) issues.push('invalid_look_ahead');
  if (CAMERA_MOTION_V2197.maxDeltaSeconds <= 0 || CAMERA_MOTION_V2197.maxDeltaSeconds > 0.1) issues.push('invalid_delta_cap');
  return Object.freeze({ ok: issues.length === 0, version: 2197, mode: CAMERA_MOTION_V2197.mode, issues: Object.freeze(issues) });
}
if (typeof window !== 'undefined') {
  window.ETRANOM_CAMERA_MOTION_V2197 = CAMERA_MOTION_V2197;
  window.ETRANOM_CAMERA_MOTION_AUDIT_V2197 = auditCameraMotionV2197();
}

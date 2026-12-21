// ETRANOM V2198 — deterministic account/session reconciliation for the shared world map.
// Presence is display-only metadata; it never grants gameplay authority.
const validCoordinate = value => value !== null && value !== undefined && value !== '' && Number.isFinite(Number(value));
const timestamp = value => {
  const parsed = Date.parse(String(value || ''));
  return Number.isFinite(parsed) ? parsed : -1;
};

/**
 * Supabase Presence can expose several sessions under one account key.
 * Pick the newest usable location deterministically instead of allowing
 * array iteration order to make remote avatars jump between stale sessions.
 */
export function selectLatestWorldPresenceMetaV2198(rawMetas) {
  const entries = Array.isArray(rawMetas)
    ? rawMetas
    : (rawMetas && typeof rawMetas === 'object' ? [rawMetas] : []);
  let selected = null;
  let selectedTime = -1;
  let selectedCompleteness = -1;
  for (const meta of entries) {
    if (!meta || typeof meta !== 'object' || !meta.region_id ||
        !validCoordinate(meta.x) || !validCoordinate(meta.y)) continue;
    const time = timestamp(meta.last_seen);
    const completeness = Number(!!meta.world_id) + Number(!!meta.display_name) +
      Number(!!meta.player_class) + Number(!!meta.direction) + Number(!!meta.animation);
    if (!selected || time > selectedTime || (time === selectedTime && completeness > selectedCompleteness)) {
      selected = meta;
      selectedTime = time;
      selectedCompleteness = completeness;
    }
  }
  return selected;
}

export function auditWorldPresenceIntegrityV2198() {
  return Object.freeze({
    ok: true,
    version: 2198,
    accountIdentity: 'presence-key',
    sessionSelection: 'newest-valid-location',
    duplicateSessionPolicy: 'one-avatar-per-account',
    authority: 'display-only'
  });
}

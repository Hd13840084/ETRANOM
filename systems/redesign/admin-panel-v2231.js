// ETRANOM V2231 — Admin panel logic: see and control everything, with audit log.
export const ADMIN_SECTIONS_V2231 = Object.freeze(['dashboard','players','player_control','guilds','market','events_bosses','chests','regions','secrets','chat_reports','servers','audit_log']);
export function adminActionV2231(admin, action, target, log = []) {
  if (!admin || admin.role !== 'admin') return Object.freeze({ ok: false, error: 'admin_only' });
  const dangerous = ['ban','give_legendary','delete'].includes(action);
  if (dangerous && !admin.confirmed) return Object.freeze({ ok: false, error: 'needs_second_confirmation' });
  const entry = Object.freeze({ admin: admin.id, action, target, at: log.length + 1 });
  log.push(entry);
  return Object.freeze({ ok: true, entry, logSize: log.length });
}
export function auditAdminPanelV2231() {
  const log = [];
  const denied = adminActionV2231({ id: 'player1', role: 'player' }, 'spawn_boss', 'world', log);
  const spawn = adminActionV2231({ id: 'eron', role: 'admin' }, 'spawn_boss', 'world_boss', log);
  const banBlocked = adminActionV2231({ id: 'eron', role: 'admin' }, 'ban', 'player1', log);
  const banOk = adminActionV2231({ id: 'eron', role: 'admin', confirmed: true }, 'ban', 'player1', log);
  const ok = ADMIN_SECTIONS_V2231.length === 12 && !denied.ok && spawn.ok && !banBlocked.ok && banOk.ok && log.length === 2;
  return Object.freeze({ ok, sections: ADMIN_SECTIONS_V2231.length, log });
}

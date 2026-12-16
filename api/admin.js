const L = require('./_lib');
// Create or update one user. Password is only set when given (or when the user is new).
async function upsert(x, defaultPassword) {
  const id = L.clean(x.id, 60); if (!L.norm(id)) return { id, error: 'Username missing' };
  const k = L.keyOf(id), old = await L.read(k);
  const pw = L.clean(x.password, 60) || (old ? '' : L.clean(defaultPassword, 60));
  if (!old && !pw) return { id, error: 'Password missing' };
  const u = old || { watched: {}, quizzes: {}, completed: false, createdAt: Date.now(), lastActive: null };
  Object.assign(u, { id: L.norm(id), name: L.clean(x.name) || u.name || '', role: x.role ? L.roleOf(x.role) : (u.role || 'Teacher'), school: L.clean(x.school) || u.school || '', coordinator: L.clean(x.coordinator) || u.coordinator || '' });
  if (pw) { u.salt = L.crypto.randomBytes(8).toString('hex'); u.pinHash = L.hashPin(pw, u.salt); }
  await L.write(k, u);
  return { id: u.id, name: u.name, role: u.role, created: !old };
}
module.exports = async (req, res) => {
  if (req.method !== 'POST') return L.send(res, 405, { error: 'method' });
  try {
    const b = L.body(req);
    if (!process.env.ADMIN_PASSWORD || !L.same(b.password || '', process.env.ADMIN_PASSWORD)) return L.send(res, 401, { error: 'password' });
    if (b.action === 'list') return L.send(res, 200, { users: (await L.all()).map(u => ({ ...L.pub(u), role: u.role || 'Teacher', status: L.statusOf(u), quizG: L.quizOf(u, 'general'), quizP: L.quizOf(u, 'pictures'), quiz: L.quizAll(u) })), total: L.LESSON_IDS.length });
    if (b.action === 'add') { const r = await upsert(b.user || {}, b.defaultPassword); return L.send(res, r.error ? 400 : 200, r); }
    if (b.action === 'import') {
      const rows = (b.users || []).slice(0, 40), out = [];
      for (let i = 0; i < rows.length; i += 10) out.push(...await Promise.all(rows.slice(i, i + 10).map(x => upsert(x, b.defaultPassword).catch(() => ({ id: x.id, error: 'Save failed' })))));
      return L.send(res, 200, { results: out });
    }
    if (b.action === 'resetpw') { if (!L.clean(b.newPassword)) return L.send(res, 400, { error: 'Password missing' }); return L.send(res, 200, await upsert({ id: b.id, password: b.newPassword })); }
    if (b.action === 'delete') { await L.remove(L.keyOf(b.id)); return L.send(res, 200, { ok: true }); }
    L.send(res, 400, { error: 'action' });
  } catch (e) { console.error(e); L.send(res, 500, { error: 'server' }); }
};

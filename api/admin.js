const L = require('./_lib');
const makePin = () => String(Math.floor(1000 + Math.random() * 9000));
async function upsert(x) {
  const id = L.clean(x.id, 40); if (!L.norm(id)) return { error: 'ID missing' };
  const k = L.keyOf(id), old = await L.read(k);
  const pin = L.clean(x.pin, 20) || (old ? '' : makePin());
  const u = old || { watched: {}, quizScore: null, completed: false, createdAt: Date.now(), lastActive: null };
  Object.assign(u, { id, name: L.clean(x.name) || u.name || '', school: L.clean(x.school) || u.school || '', coordinator: L.clean(x.coordinator) || u.coordinator || '' });
  if (pin) { u.salt = L.crypto.randomBytes(8).toString('hex'); u.pinHash = L.hashPin(pin, u.salt); }
  await L.write(k, u);
  return { id, name: u.name, school: u.school, coordinator: u.coordinator, pin: pin || '(unchanged)', created: !old };
}
module.exports = async (req, res) => {
  if (req.method !== 'POST') return L.send(res, 405, { error: 'method' });
  try {
    const b = L.body(req);
    if (!process.env.ADMIN_PASSWORD || !L.same(b.password || '', process.env.ADMIN_PASSWORD)) return L.send(res, 401, { error: 'password' });
    if (b.action === 'list') return L.send(res, 200, { users: (await L.all()).map(u => ({ ...L.pub(u), status: L.statusOf(u) })), total: L.LESSON_IDS.length });
    if (b.action === 'add') { const r = await upsert(b.user || {}); return L.send(res, r.error ? 400 : 200, r); }
    if (b.action === 'import') {
      const out = []; for (const x of (b.users || []).slice(0, 500)) out.push(await upsert(x)); return L.send(res, 200, { results: out });
    }
    if (b.action === 'resetpin') { const r = await upsert({ id: b.id, pin: L.clean(b.pin, 20) || makePin() }); return L.send(res, 200, r); }
    if (b.action === 'delete') { await L.remove(L.keyOf(b.id)); return L.send(res, 200, { ok: true }); }
    L.send(res, 400, { error: 'action' });
  } catch (e) { console.error(e); L.send(res, 500, { error: 'server' }); }
};

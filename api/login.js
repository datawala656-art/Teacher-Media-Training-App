const L = require('./_lib');
module.exports = async (req, res) => {
  if (req.method !== 'POST') return L.send(res, 405, { error: 'method' });
  try {
    const b = L.body(req), id = b.id, pin = b.password ?? b.pin;
    const u = id && pin ? await L.read(L.keyOf(id)) : null;
    if (!u || !L.same(L.hashPin(pin, u.salt), u.pinHash)) return L.send(res, 401, { error: 'invalid' });
    u.lastActive = Date.now(); await L.write(L.keyOf(id), u);
    L.send(res, 200, { token: L.sign({ k: L.keyOf(id), exp: Date.now() + 120 * 864e5 }), profile: L.pub(u) });
  } catch (e) { console.error(e); L.send(res, 500, { error: 'server' }); }
};

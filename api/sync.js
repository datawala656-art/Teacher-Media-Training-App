const L = require('./_lib');
module.exports = async (req, res) => {
  try {
    const t = L.verify((req.headers.authorization || '').replace(/^Bearer\s+/i, ''));
    if (!t) return L.send(res, 401, { error: 'auth' });
    const u = await L.read(t.k);
    if (!u) return L.send(res, 401, { error: 'gone' });
    if (req.method === 'POST') {
      const b = L.body(req);
      for (const id of Object.keys(b.watched || {})) if (b.watched[id] && L.LESSON_IDS.includes(id)) u.watched = { ...u.watched, [id]: true };
      for (const k of L.QK) { const v = b.quizzes?.[k]; if (Number.isInteger(v) && v >= 0 && v <= L.QUIZ_LEN) u.quizzes = { ...u.quizzes, [k]: Math.max(u.quizzes?.[k] ?? 0, v) }; }
      if (!u.completed && b.completed && L.LESSON_IDS.every(i => u.watched?.[i]) && L.QK.every(k => L.quizOf(u, k) === 'Passed')) { u.completed = true; u.completedAt = Date.now(); }
      u.lastActive = Date.now(); await L.write(t.k, u);
    }
    L.send(res, 200, L.pub(u));
  } catch (e) { console.error(e); L.send(res, 500, { error: 'server' }); }
};

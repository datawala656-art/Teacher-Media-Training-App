// Shared helpers for the API (Vercel Functions). Data is stored in a Vercel Blob store,
// one JSON file per teacher: users/<hmac>.json
const crypto = require('crypto');
const { put, list, del } = require('@vercel/blob');

const LESSON_IDS = ['ang','banner','rows','items','camera','assess','check','pic1','pic2','pic3','pic4','pic5','pic6','pic7'];
const PASS_MARK = 5, QUIZ_LEN = 7;
const secret = () => process.env.TOKEN_SECRET || 'dev-only-secret';
const norm = id => String(id || '').replace(/\s+/g, '').toLowerCase();
const keyOf = id => crypto.createHmac('sha256', secret()).update('u:' + norm(id)).digest('hex').slice(0, 40);
const path = k => `users/${k}.json`;
const hashPin = (pin, salt) => crypto.scryptSync(String(pin), salt, 32).toString('hex');
const same = (a, b) => { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length === y.length && crypto.timingSafeEqual(x, y); };

function sign(payload) {
  const p = Buffer.from(JSON.stringify(payload)).toString('base64url');
  return p + '.' + crypto.createHmac('sha256', secret()).update(p).digest('base64url');
}
function verify(tok) {
  const [p, s] = String(tok || '').split('.');
  if (!p || !s) return null;
  const good = crypto.createHmac('sha256', secret()).update(p).digest('base64url');
  if (!same(s, good)) return null;
  try { const d = JSON.parse(Buffer.from(p, 'base64url').toString()); return d.exp > Date.now() ? d : null; } catch (e) { return null; }
}
async function findBlob(k) {
  const r = await list({ prefix: path(k), limit: 5 });
  return r.blobs.find(b => b.pathname === path(k)) || null;
}
async function fetchJson(url) {
  const r = await fetch(url + (url.includes('?') ? '&' : '?') + 't=' + Date.now(), { cache: 'no-store' });
  return r.ok ? r.json() : null;
}
async function read(k) { const b = await findBlob(k); return b ? fetchJson(b.url) : null; }
async function write(k, obj) {
  await put(path(k), JSON.stringify(obj), { access: 'public', addRandomSuffix: false, allowOverwrite: true, contentType: 'application/json', cacheControlMaxAge: 60 });
}
async function remove(k) { const b = await findBlob(k); if (b) await del(b.url); }
async function all() {
  let cursor, blobs = [];
  do { const r = await list({ prefix: 'users/', cursor, limit: 1000 }); blobs.push(...r.blobs); cursor = r.hasMore ? r.cursor : null; } while (cursor);
  const out = [];
  for (let i = 0; i < blobs.length; i += 20) out.push(...await Promise.all(blobs.slice(i, i + 20).map(b => fetchJson(b.url))));
  return out.filter(Boolean);
}
const pub = u => { const { pinHash, salt, ...rest } = u; return rest; };
const body = req => { try { return typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {}); } catch (e) { return {}; } };
const send = (res, code, obj) => { res.setHeader('Cache-Control', 'no-store'); res.status(code).json(obj); };
const clean = (s, n = 100) => String(s ?? '').trim().slice(0, n);
const roleOf = r => { r = String(r || '').toLowerCase(); return r.includes('region') ? 'Regional Coordinator' : r.includes('coord') ? 'Coordinator' : 'Teacher'; };
const QK = ['general', 'pictures'];
const quizOf = (u, k) => { const s = u.quizzes?.[k]; return s == null ? 'Not taken' : s >= PASS_MARK ? 'Passed' : 'Failed'; };
const quizAll = u => QK.every(k => quizOf(u, k) === 'Passed') ? 'Passed' : QK.every(k => quizOf(u, k) === 'Not taken') ? 'Not taken' : 'Partial';
const statusOf = u => u.completed ? 'Completed' : Object.keys(u.watched || {}).length ? 'In progress' : 'Not started';

module.exports = { LESSON_IDS, PASS_MARK, QUIZ_LEN, norm, keyOf, hashPin, same, sign, verify, roleOf, quizOf, quizAll, QK, read, write, remove, all, pub, body, send, clean, statusOf, crypto };

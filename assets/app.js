import {LESSONS, SECTIONS, ALL_IDS, QUIZZES, GEN_IDS, PIC_IDS, PASS_MARK} from "./content.js";

const $app = document.getElementById('app');
const S = (ur, en) => ({ur, en});
const UI = {
  title: S('تکمیل: تصویر کی تربیت','TAKMIL Picture Training'),
  login: S('لاگ ان','Login'), tid: S('یوزر نیم','Username'), pin: S('پاس ورڈ','Password'), show: S('پاس ورڈ دکھائیں','Show password'),
  loginHelp: S('یوزر نیم اور پاس ورڈ اپنے کوآرڈینیٹر سے لیں۔','Get your username and password from your coordinator.'),
  bad: S('یوزر نیم یا پاس ورڈ غلط ہے۔','Wrong username or password.'), net: S('لاگ ان کے لیے انٹرنیٹ چاہیے۔','Internet is needed to log in.'),
  hello: S('السلام علیکم','Hello'), done: S('سبق مکمل','lessons completed'), quiz: S('آخری کوئز','Final quiz'),
  qStart: S('کوئز شروع کریں','Start quiz'), qLock: S('کوئز کھولنے کے لیے پہلے سب سبق مکمل کریں۔','Finish all lessons to unlock the quiz.'),
  complete: S('تربیت مکمل ہو چکی ہے','Training completed'), back: S('واپس','Back'), key: S('اہم نکات','Key points'),
  wrong: S('غلط','Wrong'), right: S('صحیح','Right'),
  wait: S('ویڈیو دیکھنے کے بعد مکمل کریں','Complete after watching the video'), mark: S('اگلا سبق','Next lesson'), isDone: S('مکمل ہو چکا، اگلا سبق','Completed, next lesson'),
  question: S('سوال','Question'), congrats: S('مبارک ہو','Congratulations'), doneMsg: S('آپ کی تصویر کی تربیت مکمل ہو گئی ہے۔','You have completed the picture training.'),
  score: S('نمبر','Score'), pass: S('کامیابی کے لیے کم از کم 5 نمبر چاہئیں۔','You need at least 5 to pass.'), retry: S('دوبارہ کوشش کریں','Try again'),
  list: S('سبق کی فہرست','Lesson list'), logout: S('لاگ آؤٹ','Logout'),
  offT: S('آف لائن کے لیے ڈاؤن لوڈ','Download for offline use'), offD: S('سب ویڈیوز اور تصاویر فون میں محفوظ کریں (تقریباً 25 MB)۔ اس کے بعد انٹرنیٹ کے بغیر بھی چلے گی۔','Save all videos and photos on this phone (about 25 MB). Then the app works without internet.'),
  offB: S('ڈاؤن لوڈ کریں','Download'), offP: S('ڈاؤن لوڈ ہو رہا ہے','Downloading'), offR: S('آف لائن تیار ہے','Ready offline'), offE: S('کچھ فائلیں ڈاؤن لوڈ نہیں ہوئیں، دوبارہ کوشش کریں','Some files failed, try again'),
  synced: S('سرور پر محفوظ','Saved to server'), pending: S('فون میں محفوظ، انٹرنیٹ آنے پر بھیجا جائے گا','Saved on phone, will upload when online'),
  qNot: S('ابھی کوئز نہیں دیا','Quiz not taken yet'), qPassed: S('کوئز پاس','Quiz passed'), qFailed: S('پاس نہیں ہوئے، دوبارہ کوشش کریں','Not passed, try again'),
  qLock2: S('پہلے اس حصے کے سب سبق مکمل کریں۔','First finish all lessons in the section above.'), qPass: S('کوئز پاس ہو گیا','You passed the quiz'),
  qNext: S('اب دوسرا کوئز اور باقی سبق مکمل کریں۔','Now finish the remaining lessons and the other quiz.'),
  auto: S('انٹرنیٹ ہونے پر خود بخود ڈاؤن لوڈ کریں','Download automatically when online'), offStop: S('ڈاؤن لوڈ روکنے کے لیے اوپر کا نشان ہٹا دیں۔','Untick the box above to stop the download.'),
  voice: S('ویڈیو کی آواز اردو میں ہے۔','Video narration is in Urdu.')
};
let mode = localStorage.getItem('tk_lang') || 'both';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const B = (o, cls = '') => mode === 'ur' ? `<span class="u ${cls}" dir="rtl">${esc(o.ur)}</span>` : mode === 'en' ? `<span class="e1 ${cls}" dir="ltr">${esc(o.en)}</span>`
  : `<span class="u ${cls}" dir="rtl">${esc(o.ur)}</span><span class="e ${cls}" dir="ltr">${esc(o.en)}</span>`;
const P = o => mode === 'ur' ? o.ur : mode === 'en' ? o.en : o.ur + ' / ' + o.en;
const IC = {
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  cross:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  go:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
  back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>'
};
const rtl = () => mode !== 'en';
const dirIcon = n => rtl() ? (n === 'go' ? IC.back : IC.go) : (n === 'go' ? IC.go : IC.back);

// ---------- state ----------
let auth = JSON.parse(localStorage.getItem('tk_auth') || 'null'), me = auth?.profile || null, dirty = localStorage.getItem('tk_dirty') === '1';
const saveLocal = () => { localStorage.setItem('tk_auth', JSON.stringify({token: auth.token, profile: me})); localStorage.setItem('tk_dirty', dirty ? '1' : '0'); };
const done = id => !!me?.watched?.[id];
const count = () => ALL_IDS.filter(done).length;
const api = (p, body, token) => fetch(p, {method: 'POST', headers: {'Content-Type': 'application/json', ...(token ? {Authorization: 'Bearer ' + token} : {})}, body: JSON.stringify(body)});
async function sync() {
  if (!auth || !dirty || !navigator.onLine) return;
  try {
    const r = await api('/api/sync', {watched: me.watched, quizzes: me.quizzes || {}, completed: me.completed}, auth.token);
    if (r.status === 401) return logout();
    if (!r.ok) return;
    const p = await r.json(); me = {...me, ...p, watched: {...p.watched, ...me.watched}}; dirty = false; saveLocal(); badge();
  } catch (e) { /* offline: stays queued */ }
}
const change = f => { f(); dirty = true; saveLocal(); badge(); sync(); };
function badge() { const el = document.getElementById('sy'); if (el) el.innerHTML = B(dirty ? UI.pending : UI.synced); }
window.addEventListener('online', sync);
function logout() { localStorage.removeItem('tk_auth'); localStorage.removeItem('tk_dirty'); auth = null; me = null; dirty = false; login(); }

// ---------- chrome ----------
function chrome() {
  document.documentElement.dir = rtl() ? 'rtl' : 'ltr';
  document.title = P(UI.title);
  document.getElementById('ttl').innerHTML = B(UI.title);
  document.querySelectorAll('[data-m]').forEach(b => b.classList.toggle('on', b.dataset.m === mode));
}
document.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { mode = b.dataset.m; localStorage.setItem('tk_lang', mode); chrome(); route(); });
let current = ['home'];
const route = () => { const [r, a] = current; ({home, lesson: () => lesson(a), quiz: () => quiz(a), finish: () => finish(), login}[r] || home)(); };
const go = (...c) => { current = c; route(); };

// ---------- screens ----------
function login(msg) {
  current = ['login']; chrome();
  $app.innerHTML = `<div class="card"><h2 class="lt">${B(UI.login)}</h2><div class="small">${B(UI.loginHelp)}</div>
  <label>${B(UI.tid)}</label><input id="i" dir="ltr" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false">
  <label>${B(UI.pin)}</label><input id="p" dir="ltr" type="password" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false">
  <label style="display:flex;gap:8px;align-items:center;font-weight:400"><input id="sh" type="checkbox" style="width:auto;margin:0"> ${B(UI.show)}</label>
  ${msg ? `<div class="err">${B(msg)}</div>` : ''}<button id="go">${B(UI.login)}</button></div>`;
  document.getElementById('sh').onchange = e => { document.getElementById('p').type = e.target.checked ? 'text' : 'password'; };
  document.getElementById('go').onclick = async () => {
    const id = document.getElementById('i').value.trim(), pin = document.getElementById('p').value; if (!id || !pin) return;
    if (!navigator.onLine) return login(UI.net);
    try {
      const r = await api('/api/login', {id, password: pin});
      if (r.status === 401) return login(UI.bad);
      if (!r.ok) return login(UI.net);
      const d = await r.json(); auth = {token: d.token}; me = d.profile; dirty = false; saveLocal(); go('home');
    } catch (e) { login(UI.net); }
  };
}

const qScore = k => me.quizzes?.[k] ?? null, qPassed = k => qScore(k) != null && qScore(k) >= PASS_MARK;
function quizBlock(k, ids) {
  const ok = ids.every(done), sc = qScore(k), len = QUIZZES[k].qs.length;
  return `<div class="card qb"><button class="alt" data-q="${k}" ${ok ? '' : 'disabled'} style="margin-top:0">${B(QUIZZES[k].title)}</button>
    <div class="small center">${ok ? (sc == null ? B(UI.qNot) : `${B(qPassed(k) ? UI.qPassed : UI.qFailed)} <b dir="ltr">${sc} / ${len}</b>`) : B(UI.qLock2)}</div></div>`;
}
function home() {
  chrome();
  const n = count(), pct = Math.round(n / ALL_IDS.length * 100);
  $app.innerHTML = `<div class="card hero"><div>${B(UI.hello)} <b dir="ltr">${esc(me.name || me.id)}</b></div><div class="small" dir="ltr">${esc(me.role || '')}</div>
    <div class="small"><b dir="ltr">${n} / ${ALL_IDS.length}</b> ${B(UI.done)}</div><div class="bar"><i style="width:${pct}%"></i></div>
    ${me.completed ? `<div style="margin-top:8px"><b>${B(UI.complete)}</b></div>` : ''}<div class="small sy" id="sy"></div></div>
  <div class="card" id="off"></div>
  ${SECTIONS.map((s, si) => `<div class="sec"><h2>${B(s.title)}</h2><div class="small">${B(s.sub)}</div></div>
    ${s.ids.map(id => `<div class="row" data-id="${id}"><div class="num ${done(id) ? 'on' : ''}">${done(id) ? IC.check : ALL_IDS.indexOf(id) + 1}</div><div class="t">${B(LESSONS[id].title)}</div>${dirIcon('go')}</div>`).join('')}
    ${si === 1 ? quizBlock('general', GEN_IDS) : si === 2 ? quizBlock('pictures', PIC_IDS) : ''}`).join('')}
  <button class="ghost" id="lo">${B(UI.logout)}</button>`;
  document.querySelectorAll('[data-id]').forEach(e => e.onclick = () => go('lesson', e.dataset.id));
  document.querySelectorAll('[data-q]').forEach(b => b.onclick = () => !b.disabled && go('quiz', b.dataset.q));
  document.getElementById('lo').onclick = () => { if (!dirty || confirm(P(S('کچھ ڈیٹا ابھی سرور پر نہیں گیا۔ پھر بھی لاگ آؤٹ کریں؟','Some data has not reached the server yet. Logout anyway?')))) logout(); };
  badge(); offlineCard(); window.scrollTo(0, 0);
}

// ---------- offline download (automatic, with an on/off option) ----------
const MEDIA = [...new Set(Object.values(LESSONS).flatMap(l => [l.video, l.good, l.bad]))];
const dl = {running: false, n: 0, bad: 0};
const autoOn = () => localStorage.getItem('tk_auto') !== '0';
async function mediaReady() { const c = await caches.open('takmil-media-v1'), have = (await c.keys()).map(r => new URL(r.url).pathname); return MEDIA.every(u => have.includes(u)); }
async function runDownload() {
  if (dl.running || !('caches' in window)) return; dl.running = true; dl.n = 0; dl.bad = 0; paintOffline();
  const c = await caches.open('takmil-media-v1');
  for (const u of MEDIA) {
    if (!navigator.onLine) { dl.bad++; break; }
    try { if (!(await c.match(u))) await c.add(u); } catch (e) { dl.bad++; }
    dl.n++; paintOffline();
  }
  dl.running = false; paintOffline();
}
async function paintOffline() {
  const el = document.getElementById('off'); if (!el) return;
  if (!('caches' in window)) { el.style.display = 'none'; return; }
  const ready = !dl.running && await mediaReady();
  const prog = dl.running ? Math.round(dl.n / MEDIA.length * 100) : ready ? 100 : null;
  el.innerHTML = `<b>${B(UI.offT)}</b><div class="small">${B(UI.offD)}</div>
    ${prog != null ? `<div class="bar"><i style="width:${prog}%"></i></div>` : ''}
    <div class="small" style="margin-top:6px"><b>${dl.running ? B(UI.offP) + ` <span dir="ltr">${dl.n}/${MEDIA.length}</span>` : ready ? B(UI.offR) : dl.bad ? B(UI.offE) : ''}</b></div>
    ${!ready && !dl.running ? `<button class="alt" id="dl">${B(UI.offB)}</button>` : ''}
    <label class="chk"><input id="au" type="checkbox" ${autoOn() ? 'checked' : ''}> ${B(UI.auto)}</label>`;
  const b = document.getElementById('dl'); if (b) b.onclick = runDownload;
  document.getElementById('au').onchange = e => { localStorage.setItem('tk_auto', e.target.checked ? '1' : '0'); if (e.target.checked) offlineCard(); };
}
async function offlineCard() {
  await paintOffline();
  if (autoOn() && navigator.onLine && !dl.running && !(await mediaReady()) && !navigator.connection?.saveData) setTimeout(runDownload, 1500);
}
window.addEventListener('online', () => { if (document.getElementById('off')) offlineCard(); });

function lesson(id) {
  chrome(); const l = LESSONS[id], idx = ALL_IDS.indexOf(id), next = ALL_IDS[idx + 1];
  $app.innerHTML = `<button class="back" id="b">${dirIcon('back')} ${B(UI.back)}</button>
  <h2 class="lt"><span dir="ltr">${idx + 1}.</span> ${B(l.title)}</h2>
  <div class="vid"><video id="v" controls playsinline preload="metadata" poster="${esc(l.good)}" src="${esc(l.video)}"></video></div>
  <div class="small">${B(UI.voice)}</div>
  <div class="card"><b>${B(UI.key)}</b><ul class="pts">${l.points.map(p => `<li><div>${B(p)}</div></li>`).join('')}</ul></div>
  <div class="cmp">
    <figure class="b"><img loading="lazy" src="${esc(l.bad)}" alt=""><figcaption><span class="tag b">${IC.cross} ${B(UI.wrong)}</span>${B(l.badNote)}</figcaption></figure>
    <figure class="g"><img loading="lazy" src="${esc(l.good)}" alt=""><figcaption><span class="tag g">${IC.check} ${B(UI.right)}</span>${B(l.goodNote)}</figcaption></figure>
  </div>
  <button id="ok" ${done(id) ? '' : 'disabled'}>${B(done(id) ? UI.isDone : UI.wait)}</button>`;
  document.getElementById('b').onclick = () => go('home');
  const v = document.getElementById('v'), ok = document.getElementById('ok');
  const mark = () => { if (done(id)) return; change(() => { me.watched = {...me.watched, [id]: true}; }); ok.disabled = false; ok.innerHTML = B(UI.isDone); };
  // No skipping ahead until the lesson has been watched once: rewind and pause are allowed.
  const free = done(id); let maxT = 0;
  v.setAttribute('controlsList', 'nodownload noplaybackrate'); v.disablePictureInPicture = true;
  v.addEventListener('timeupdate', () => { if (free) return; if (v.currentTime > maxT + 1.5) v.currentTime = maxT; else maxT = Math.max(maxT, v.currentTime); });
  v.addEventListener('seeking', () => { if (!free && v.currentTime > maxT + 1.5) v.currentTime = maxT; });
  v.addEventListener('ratechange', () => { if (!free && v.playbackRate !== 1) v.playbackRate = 1; });
  v.addEventListener('timeupdate', () => { if (v.duration && v.currentTime / v.duration > 0.9) mark(); });
  v.addEventListener('ended', mark);
  ok.onclick = () => { if (done(id)) next ? go('lesson', next) : go('home'); };
  window.scrollTo(0, 0);
}

function quiz(k) {
  chrome(); const Q = QUIZZES[k], ans = []; let i = 0;
  const show = () => {
    const q = Q.qs[i];
    $app.innerHTML = `<div class="card"><div class="small">${B(Q.title)}</div><div class="small">${B(UI.question)} <b dir="ltr">${i + 1} / ${Q.qs.length}</b></div><div class="bar"><i style="width:${(i + 1) / Q.qs.length * 100}%"></i></div><h2 class="lt" style="margin-top:12px">${B(q.q)}</h2></div>
    ${q.o.map((o, j) => `<button class="opt" data-j="${j}">${B(o)}</button>`).join('')}`;
    document.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      ans[i] = +b.dataset.j; i++; if (i < Q.qs.length) return show();
      const score = ans.filter((x, n) => x === Q.qs[n].a).length, pass = score >= PASS_MARK;
      change(() => { me.quizzes = {...me.quizzes, [k]: Math.max(me.quizzes?.[k] ?? 0, score)}; if (ALL_IDS.every(done) && Object.keys(QUIZZES).every(qk => qPassed(qk))) me.completed = true; });
      if (!pass) { $app.innerHTML = `<div class="card center"><h2 class="lt">${B(UI.score)}: <span dir="ltr">${score} / ${Q.qs.length}</span></h2><div>${B(UI.pass)}</div></div><button id="r">${B(UI.retry)}</button><button class="ghost" id="h">${B(UI.list)}</button>`;
        document.getElementById('r').onclick = () => quiz(k); document.getElementById('h').onclick = () => go('home'); return; }
      finish(score, k);
    });
  };
  show(); window.scrollTo(0, 0);
}

function finish(score, k) {
  chrome();
  $app.innerHTML = `<div class="card center"><div class="badge">${IC.check}</div><h2 class="lt">${B(me.completed ? UI.congrats : UI.qPass)}, <span dir="ltr">${esc(me.name || me.id)}</span></h2>
    <div>${B(me.completed ? UI.doneMsg : UI.qNext)}</div>${score != null ? `<div class="small">${B(UI.score)}: <span dir="ltr">${score} / ${QUIZZES[k].qs.length}</span></div>` : ''}</div><button class="alt" id="h">${B(UI.list)}</button>`;
  document.getElementById('h').onclick = () => go('home');
}

// ---------- start ----------
if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
chrome();
if (auth && me) { go('home'); sync(); } else login();

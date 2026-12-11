import {LESSONS, SECTIONS, ALL_IDS, QUIZ, PASS_MARK} from "./content.js";

const $app = document.getElementById('app');
const S = (ur, en) => ({ur, en});
const UI = {
  title: S('تکمیل: تصویر کی تربیت','TAKMIL Picture Training'),
  login: S('لاگ ان','Login'), tid: S('ٹیچر آئی ڈی (فون نمبر)','Teacher ID (phone number)'), pin: S('پن','PIN'),
  loginHelp: S('آئی ڈی اور پن اپنے کوآرڈینیٹر سے لیں۔','Get your ID and PIN from your coordinator.'),
  bad: S('آئی ڈی یا پن غلط ہے۔','Wrong ID or PIN.'), net: S('لاگ ان کے لیے انٹرنیٹ چاہیے۔','Internet is needed to log in.'),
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
    const r = await api('/api/sync', {watched: me.watched, quizScore: me.quizScore, completed: me.completed}, auth.token);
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
const route = () => { const [r, a] = current; ({home, lesson: () => lesson(a), quiz, finish, login}[r] || home)(); };
const go = (...c) => { current = c; route(); };

// ---------- screens ----------
function login(msg) {
  current = ['login']; chrome();
  $app.innerHTML = `<div class="card"><h2 class="lt">${B(UI.login)}</h2><div class="small">${B(UI.loginHelp)}</div>
  <label>${B(UI.tid)}</label><input id="i" dir="ltr" inputmode="tel" autocomplete="username">
  <label>${B(UI.pin)}</label><input id="p" dir="ltr" type="password" inputmode="numeric" autocomplete="current-password">
  ${msg ? `<div class="err">${B(msg)}</div>` : ''}<button id="go">${B(UI.login)}</button></div>`;
  document.getElementById('go').onclick = async () => {
    const id = i.value.trim(), pin = p.value.trim(); if (!id || !pin) return;
    if (!navigator.onLine) return login(UI.net);
    try {
      const r = await api('/api/login', {id, pin});
      if (r.status === 401) return login(UI.bad);
      if (!r.ok) return login(UI.net);
      const d = await r.json(); auth = {token: d.token}; me = d.profile; dirty = false; saveLocal(); go('home');
    } catch (e) { login(UI.net); }
  };
}

function home() {
  chrome();
  const n = count(), all = n === ALL_IDS.length, pct = Math.round(n / ALL_IDS.length * 100);
  $app.innerHTML = `<div class="card hero"><div>${B(UI.hello)} <b dir="ltr">${esc(me.name || me.id)}</b></div>
    <div class="small"><b dir="ltr">${n} / ${ALL_IDS.length}</b> ${B(UI.done)}</div><div class="bar"><i style="width:${pct}%"></i></div>
    <div class="small sy" id="sy"></div></div>
  <div class="card" id="off"></div>
  ${SECTIONS.map(s => `<div class="sec"><h2>${B(s.title)}</h2><div class="small">${B(s.sub)}</div></div>
    ${s.ids.map(id => `<div class="row" data-id="${id}"><div class="num ${done(id) ? 'on' : ''}">${done(id) ? IC.check : ALL_IDS.indexOf(id) + 1}</div><div class="t">${B(LESSONS[id].title)}</div>${dirIcon('go')}</div>`).join('')}`).join('')}
  <div class="sec"><h2>${B(UI.quiz)}</h2></div>
  <button class="alt" id="q" ${all ? '' : 'disabled'}>${B(me.completed ? UI.complete : UI.qStart)}</button>
  ${all ? '' : `<div class="small center">${B(UI.qLock)}</div>`}
  <button class="ghost" id="lo">${B(UI.logout)}</button>`;
  document.querySelectorAll('[data-id]').forEach(e => e.onclick = () => go('lesson', e.dataset.id));
  document.getElementById('q').onclick = () => all && go(me.completed ? 'finish' : 'quiz');
  document.getElementById('lo').onclick = () => { if (!dirty || confirm(P(S('کچھ ڈیٹا ابھی سرور پر نہیں گیا۔ پھر بھی لاگ آؤٹ کریں؟','Some data has not reached the server yet. Logout anyway?')))) logout(); };
  badge(); offlineCard(); window.scrollTo(0, 0);
}

const MEDIA = [...new Set(Object.values(LESSONS).flatMap(l => [l.video, l.good, l.bad]))];
async function offlineCard() {
  const el = document.getElementById('off'); if (!el || !('caches' in window)) return el && (el.style.display = 'none');
  const c = await caches.open('takmil-media-v1'), have = (await c.keys()).map(r => new URL(r.url).pathname);
  const ready = MEDIA.every(u => have.includes(u));
  const draw = (txt, btn, prog) => { el.innerHTML = `<b>${B(UI.offT)}</b><div class="small">${B(UI.offD)}</div>${prog != null ? `<div class="bar"><i style="width:${prog}%"></i></div>` : ''}${txt ? `<div class="small" style="margin-top:6px">${txt}</div>` : ''}${btn ? `<button class="alt" id="dl">${B(UI.offB)}</button>` : ''}`; const b = document.getElementById('dl'); if (b) b.onclick = run; };
  async function run() {
    let n = 0, bad = 0; draw(B(UI.offP) + ' 0/' + MEDIA.length, false, 0);
    for (const u of MEDIA) { try { if (!(await c.match(u))) await c.add(u); } catch (e) { bad++; } n++; draw(B(UI.offP) + ` ${n}/${MEDIA.length}`, false, Math.round(n / MEDIA.length * 100)); }
    bad ? draw(B(UI.offE), true) : draw(B(UI.offR), false, 100);
  }
  ready ? draw(B(UI.offR), false, 100) : draw('', true);
}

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
  v.addEventListener('timeupdate', () => { if (v.duration && v.currentTime / v.duration > 0.9) mark(); });
  v.addEventListener('ended', mark);
  ok.onclick = () => { if (done(id)) next ? go('lesson', next) : go('home'); };
  window.scrollTo(0, 0);
}

function quiz() {
  chrome(); const ans = []; let k = 0;
  const show = () => {
    const q = QUIZ[k];
    $app.innerHTML = `<div class="card"><div class="small">${B(UI.question)} <b dir="ltr">${k + 1} / ${QUIZ.length}</b></div><div class="bar"><i style="width:${(k + 1) / QUIZ.length * 100}%"></i></div><h2 class="lt" style="margin-top:12px">${B(q.q)}</h2></div>
    ${q.o.map((o, j) => `<button class="opt" data-j="${j}">${B(o)}</button>`).join('')}`;
    document.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      ans[k] = +b.dataset.j; k++; if (k < QUIZ.length) return show();
      const score = ans.filter((a, i) => a === QUIZ[i].a).length, pass = score >= PASS_MARK;
      change(() => { me.quizScore = Math.max(me.quizScore ?? 0, score); if (pass) me.completed = true; });
      if (pass) return go('finish');
      $app.innerHTML = `<div class="card center"><h2 class="lt">${B(UI.score)}: <span dir="ltr">${score} / ${QUIZ.length}</span></h2><div>${B(UI.pass)}</div></div><button id="r">${B(UI.retry)}</button><button class="ghost" id="h">${B(UI.list)}</button>`;
      document.getElementById('r').onclick = quiz; document.getElementById('h').onclick = () => go('home');
    });
  };
  show(); window.scrollTo(0, 0);
}

function finish() {
  chrome();
  $app.innerHTML = `<div class="card center"><div class="badge">${IC.check}</div><h2 class="lt">${B(UI.congrats)}, <span dir="ltr">${esc(me.name || me.id)}</span></h2><div>${B(UI.doneMsg)}</div><div class="small">${B(UI.score)}: <span dir="ltr">${me.quizScore} / ${QUIZ.length}</span></div></div><button class="alt" id="h">${B(UI.list)}</button>`;
  document.getElementById('h').onclick = () => go('home');
}

// ---------- start ----------
if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
chrome();
if (auth && me) { go('home'); sync(); } else login();

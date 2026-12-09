import {signInAnonymously, onAuthStateChanged} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import {doc, getDoc, setDoc, updateDoc, serverTimestamp} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import {auth, db} from "./firebase.js";
import {LESSONS, SECTIONS, ALL_IDS, QUIZ, PASS_MARK} from "./content.js";

const $app = document.getElementById('app');
let uid = null, me = null;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const IC = {
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  cross:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  next:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>'
};
const done = id => !!me?.watched?.[id];
const count = () => ALL_IDS.filter(done).length;
const touch = f => updateDoc(doc(db, 'users', uid), {...f, lastActive: serverTimestamp()});
const fail = e => { console.error(e); $app.insertAdjacentHTML('afterbegin', '<div class="err">محفوظ نہیں ہو سکا۔ انٹرنیٹ چیک کریں اور دوبارہ کوشش کریں۔</div>'); };

if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
onAuthStateChanged(auth, async u => {
  if (!u) { try { await signInAnonymously(auth); } catch (e) { $app.innerHTML = '<div class="err">انٹرنیٹ یا Firebase سیٹ اپ چیک کریں۔</div>'; } return; }
  uid = u.uid;
  try { const s = await getDoc(doc(db, 'users', uid)); if (s.exists()) { me = s.data(); home(); } else register(); }
  catch (e) { fail(e); }
});

function register() {
  $app.innerHTML = `<div class="card"><h2 class="lt">خوش آمدید</h2><div class="small">تربیت شروع کرنے سے پہلے اپنی معلومات لکھیں۔</div>
  <label>آپ کا نام</label><input id="n" autocomplete="name">
  <label>فون نمبر</label><input id="p" type="tel" dir="ltr" placeholder="03xx-xxxxxxx" autocomplete="tel">
  <label>اسکول آئیڈینٹیفائر (ٹریک شیٹ کے مطابق)</label><input id="s" dir="ltr">
  <label>کوآرڈینیٹر کا نام</label><input id="c">
  <button id="go">شروع کریں</button></div>`;
  document.getElementById('go').onclick = async () => {
    const v = id => document.getElementById(id).value.trim();
    if (!v('n') || !v('p') || !v('s')) return alert('نام، فون اور اسکول لازمی ہیں');
    const rec = {name:v('n'), phone:v('p'), school:v('s'), coordinator:v('c'), watched:{}, quizScore:null, completed:false, createdAt:serverTimestamp(), lastActive:serverTimestamp()};
    try { await setDoc(doc(db, 'users', uid), rec); me = rec; home(); } catch (e) { fail(e); }
  };
}

function home() {
  const n = count(), all = n === ALL_IDS.length, pct = Math.round(n / ALL_IDS.length * 100);
  $app.innerHTML = `<div class="card hero"><div>السلام علیکم، <b>${esc(me.name)}</b></div>
    <div class="small">${n} / ${ALL_IDS.length} سبق مکمل</div><div class="bar"><i style="width:${pct}%"></i></div></div>
  ${SECTIONS.map(s => `<div class="sec"><h2>${esc(s.title)}</h2><div class="small">${esc(s.sub)}</div></div>
    ${s.ids.map(id => `<div class="row" data-id="${id}"><div class="num ${done(id)?'on':''}">${done(id)?IC.check:ALL_IDS.indexOf(id)+1}</div><div class="t">${esc(LESSONS[id].title)}</div>${IC.next}</div>`).join('')}`).join('')}
  <div class="sec"><h2>آخری کوئز</h2></div>
  <button class="alt" id="q" ${all?'':'disabled'}>${me.completed ? 'تربیت مکمل ہو چکی ہے' : 'کوئز شروع کریں'}</button>
  ${all ? '' : '<div class="small center">کوئز کھولنے کے لیے پہلے سب سبق مکمل کریں۔</div>'}`;
  document.querySelectorAll('[data-id]').forEach(e => e.onclick = () => lesson(e.dataset.id));
  document.getElementById('q').onclick = () => all && (me.completed ? finish() : quiz());
  window.scrollTo(0, 0);
}

function lesson(id) {
  const l = LESSONS[id], idx = ALL_IDS.indexOf(id);
  $app.innerHTML = `<button class="back" id="b">${IC.back} واپس</button>
  <h2 class="lt">${idx + 1}. ${esc(l.title)}</h2>
  <div class="vid"><video id="v" controls playsinline preload="metadata" poster="${esc(l.good)}" src="${esc(l.video)}"></video></div>
  <div class="card"><b>اہم نکات</b><ul class="pts">${l.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div>
  <div class="cmp">
    <figure class="b"><img loading="lazy" src="${esc(l.bad)}" alt=""><figcaption><span class="tag b">${IC.cross} غلط</span><br>${esc(l.badNote)}</figcaption></figure>
    <figure class="g"><img loading="lazy" src="${esc(l.good)}" alt=""><figcaption><span class="tag g">${IC.check} صحیح</span><br>${esc(l.goodNote)}</figcaption></figure>
  </div>
  <button id="ok" ${done(id)?'':'disabled'}>${done(id) ? 'مکمل ہو چکا' : 'ویڈیو دیکھنے کے بعد مکمل کریں'}</button>`;
  document.getElementById('b').onclick = home;
  const v = document.getElementById('v'), ok = document.getElementById('ok');
  const mark = async () => {
    if (done(id)) return;
    try { await touch({['watched.' + id]: true}); me.watched = {...me.watched, [id]: true}; ok.disabled = false; ok.textContent = 'مکمل کریں'; } catch (e) { fail(e); }
  };
  v.addEventListener('timeupdate', () => { if (v.duration && v.currentTime / v.duration > 0.9) mark(); });
  v.addEventListener('ended', mark);
  ok.onclick = () => { if (done(id)) { const n = ALL_IDS[idx + 1]; n ? lesson(n) : home(); } };
  window.scrollTo(0, 0);
}

function quiz() {
  const ans = []; let k = 0;
  const show = () => {
    const q = QUIZ[k];
    $app.innerHTML = `<div class="card"><div class="small">سوال ${k + 1} / ${QUIZ.length}</div><div class="bar"><i style="width:${(k + 1) / QUIZ.length * 100}%"></i></div><h2 class="lt" style="margin-top:12px">${esc(q.q)}</h2></div>
    ${q.o.map((o, j) => `<button class="opt" data-j="${j}">${esc(o)}</button>`).join('')}`;
    document.querySelectorAll('.opt').forEach(b => b.onclick = async () => {
      ans[k] = +b.dataset.j; k++;
      if (k < QUIZ.length) return show();
      const score = ans.filter((a, i) => a === QUIZ[i].a).length, ok = score >= PASS_MARK;
      try {
        await touch({quizScore: score, ...(ok ? {completed: true, completedAt: serverTimestamp()} : {})});
        me.quizScore = score; if (ok) me.completed = true;
      } catch (e) { return fail(e); }
      if (ok) finish();
      else { $app.innerHTML = `<div class="card center"><h2 class="lt">آپ کے ${score} / ${QUIZ.length} نمبر آئے</h2><div>کامیابی کے لیے کم از کم ${PASS_MARK} نمبر چاہئیں۔ سبق دوبارہ دیکھیں اور پھر کوشش کریں۔</div></div><button id="r">دوبارہ کوشش کریں</button><button class="ghost" id="h">سبق کی فہرست</button>`;
        document.getElementById('r').onclick = quiz; document.getElementById('h').onclick = home; }
    });
  };
  show(); window.scrollTo(0, 0);
}

function finish() {
  $app.innerHTML = `<div class="card center"><div class="badge">${IC.check}</div><h2 class="lt">مبارک ہو، ${esc(me.name)}</h2><div>آپ کی تصویر کی تربیت مکمل ہو گئی ہے۔</div><div class="small">کوئز کے نمبر: ${me.quizScore} / ${QUIZ.length}</div></div><button class="alt" id="h">سبق کی فہرست</button>`;
  document.getElementById('h').onclick = home;
}

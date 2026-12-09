import {signInWithEmailAndPassword, signOut, onAuthStateChanged} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import {collection, getDocs} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import {auth, db} from "./firebase.js";
import {ALL_IDS} from "./content.js";

const $app = document.getElementById('app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let rows = [];
onAuthStateChanged(auth, u => (u && !u.isAnonymous) ? load() : login());

function login() {
  $app.innerHTML = `<div class="card" style="max-width:420px;margin:30px auto"><h2 class="lt">Coordinator login</h2>
  <label>Email</label><input id="e" type="email" autocomplete="username"><label>Password</label><input id="pw" type="password" autocomplete="current-password">
  <div id="m"></div><button id="go">Login</button></div>`;
  document.getElementById('go').onclick = async () => {
    try { await signInWithEmailAndPassword(auth, e.value, pw.value); } catch (x) { document.getElementById('m').innerHTML = '<div class="err">Login failed. Email ya password check karein.</div>'; }
  };
}
const cnt = r => Object.values(r.watched || {}).filter(Boolean).length;
const status = r => r.completed ? 'Completed' : cnt(r) ? 'In progress' : 'Not started';
const day = t => t?.toDate ? t.toDate().toISOString().slice(0, 10) : '';
async function load() {
  $app.innerHTML = 'Loading...';
  try { rows = (await getDocs(collection(db, 'users'))).docs.map(d => d.data()); }
  catch (x) { $app.innerHTML = '<div class="err">Access denied. Yeh account admin nahi hai (Firestore mein admins/&lt;UID&gt; document banayein).</div><button onclick="location.reload()" class="ghost">Retry</button>'; return; }
  rows.sort((a, b) => (a.school || '').localeCompare(b.school || ''));
  const coords = [...new Set(rows.map(r => r.coordinator).filter(Boolean))].sort();
  const c = s => rows.filter(r => status(r) === s).length;
  $app.innerHTML = `<div class="stats">
    <div class="stat"><b>${rows.length}</b>Teachers</div><div class="stat"><b>${c('Completed')}</b>Completed</div>
    <div class="stat"><b>${c('In progress')}</b>In progress</div><div class="stat"><b>${c('Not started')}</b>Not started</div></div>
  <div class="tools" style="margin:16px 0"><input id="q" placeholder="Search name, phone or school">
    <select id="st"><option value="">All status</option><option>Completed</option><option>In progress</option><option>Not started</option></select>
    <select id="co"><option value="">All coordinators</option>${coords.map(x => `<option>${esc(x)}</option>`).join('')}</select>
    <button class="alt" id="csv">Download CSV</button></div>
  <div class="tw"><table><thead><tr><th>Name</th><th>Phone</th><th>School</th><th>Coordinator</th><th>Lessons</th><th>Quiz</th><th>Status</th><th>Last active</th></tr></thead><tbody id="tb"></tbody></table></div>
  <button class="ghost" id="out" style="width:auto;margin-top:16px">Logout</button>`;
  const view = () => rows.filter(r => (!st.value || status(r) === st.value) && (!co.value || r.coordinator === co.value) &&
    (!q.value || [r.name, r.phone, r.school].join(' ').toLowerCase().includes(q.value.toLowerCase())));
  const draw = () => { tb.innerHTML = view().map(r => { const s = status(r), k = s === 'Completed' ? 'c' : s === 'In progress' ? 'p' : 'n';
    return `<tr><td>${esc(r.name)}</td><td>${esc(r.phone)}</td><td>${esc(r.school)}</td><td>${esc(r.coordinator)}</td><td>${cnt(r)}/${ALL_IDS.length}</td><td>${r.quizScore ?? '-'}</td><td><span class="pill ${k}">${s}</span></td><td>${day(r.lastActive)}</td></tr>`; }).join('') || '<tr><td colspan="8">No teachers found</td></tr>'; };
  [q, st, co].forEach(x => x.oninput = draw); draw();
  document.getElementById('out').onclick = () => signOut(auth);
  document.getElementById('csv').onclick = () => {
    const f = s => '"' + String(s ?? '').replace(/"/g, '""') + '"';
    const csv = ['Name,Phone,School,Coordinator,Lessons,Quiz,Status,LastActive', ...view().map(r => [r.name, r.phone, r.school, r.coordinator, cnt(r) + '/' + ALL_IDS.length, r.quizScore ?? '', status(r), day(r.lastActive)].map(f).join(','))].join('\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + csv], {type: 'text/csv'})); a.download = 'training_progress.csv'; a.click();
  };
}

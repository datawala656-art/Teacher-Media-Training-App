import {LESSONS, ALL_IDS} from "./content.js";
const $ = id => document.getElementById(id), $app = $('app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ROLES = ['Teacher', 'Coordinator', 'Regional Coordinator'];
let pw = sessionStorage.getItem('tk_admin') || '', users = [], expanded = null, flash = '';
const call = async body => { const r = await fetch('/api/admin', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({password: pw, ...body})}); if (r.status === 401) throw new Error('password'); if (!r.ok) throw new Error('server'); return r.json(); };
const day = t => t ? new Date(t).toISOString().slice(0, 10) : '-';
const cnt = u => ALL_IDS.filter(i => u.watched?.[i]).length;
const csvCell = s => '"' + String(s ?? '').replace(/"/g, '""') + '"';
const download = (name, rows) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + rows.map(r => r.map(csvCell).join(',')).join('\n')], {type: 'text/csv'})); a.download = name; a.click(); };
const pct = (n, t) => t ? Math.round(n / t * 100) : 0;

function login(err) {
  $app.innerHTML = `<div class="card" style="max-width:420px;margin:30px auto"><h2 class="lt">Admin login</h2><label for="pw">Admin password</label>
  <input id="pw" type="password" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="Type or paste the password" style="font-size:20px">
  <label style="display:flex;gap:8px;align-items:center;font-weight:400"><input id="sh" type="checkbox" style="width:auto;margin:0"> Show password</label>
  ${err ? `<div class="err">${err === true ? 'Wrong password.' : esc(err)}</div>` : ''}<button id="go">Login</button></div>`;
  const f = $('pw');
  $('sh').onchange = e => { f.type = e.target.checked ? 'text' : 'password'; f.focus(); };
  const go = async () => { pw = f.value.trim(); if (!pw) return login('Please type the password first.');
    try { await call({action: 'list'}); sessionStorage.setItem('tk_admin', pw); load(); } catch (e) { login(e.message === 'password' ? true : 'Server error. Try again in a minute.'); } };
  $('go').onclick = go; f.addEventListener('keydown', e => { if (e.key === 'Enter') go(); }); f.focus();
}

async function load(keep) {
  if (!keep) $app.innerHTML = 'Loading...';
  try { users = (await call({action: 'list'})).users; } catch (e) { return login(e.message === 'password' ? true : 'Server error.'); }
  users.sort((a, b) => ROLES.indexOf(a.role) - ROLES.indexOf(b.role) || (a.name || '').localeCompare(b.name || ''));
  render();
}

function render() {
  const total = users.length, c = k => users.filter(u => u.status === k).length, qc = (f, k) => users.filter(u => u[f] === k).length;
  const done = c('Completed'), prog = c('In progress'), none = c('Not started'), gP = qc('quizG', 'Passed'), gF = qc('quizG', 'Failed'), gN = qc('quizG', 'Not taken'), pP = qc('quizP', 'Passed'), pF = qc('quizP', 'Failed'), pN = qc('quizP', 'Not taken');
  const seg = (parts) => { let a = 0; return 'conic-gradient(' + parts.map(([col, n]) => { const s = a; a += pct(n, total) * 3.6; return `${col} ${s}deg ${a}deg`; }).join(',') + (a < 360 ? `,#E3E7F3 ${a}deg 360deg` : '') + ')'; };
  const role = r => { const us = users.filter(u => u.role === r), t = us.length, d = us.filter(u => u.status === 'Completed').length, p = us.filter(u => u.status === 'In progress').length;
    return `<div class="rb"><div class="rl"><b>${r}</b><span>${t} users</span></div><div class="stack"><i style="width:${pct(d, t)}%;background:#2E8B57" title="Completed ${d}"></i><i style="width:${pct(p, t)}%;background:#F28C28" title="In progress ${p}"></i><i style="width:${pct(t - d - p, t)}%;background:#c7cde0" title="Not started ${t - d - p}"></i></div><div class="rs">Completed ${d} | In progress ${p} | Not started ${t - d - p}</div></div>`; };
  const lessonBar = id => { const n = users.filter(u => u.watched?.[id]).length; return `<div class="lb"><span class="ln">${esc(LESSONS[id].title.en)}</span><div class="lbar"><i style="width:${pct(n, total)}%"></i></div><span class="lc">${n}/${total}</span></div>`; };
  $app.innerHTML = `
  <div class="stats s6"><div class="stat"><b>${total}</b>Total users</div><div class="stat g"><b>${done}</b>Training completed</div><div class="stat o"><b>${prog}</b>In progress</div><div class="stat n"><b>${none}</b>Not started</div><div class="stat g"><b>${gP}</b>Quiz 1 passed (basic)</div><div class="stat g"><b>${pP}</b>Quiz 2 passed (pictures)</div></div>
  <div class="grid2">
    <div class="card"><b>Training status</b><div class="donutw"><div class="donut" style="background:${seg([['#2E8B57', done], ['#F28C28', prog]])}"><span>${pct(done, total)}%<small>completed</small></span></div>
      <div class="leg"><div><i style="background:#2E8B57"></i>Completed ${done}</div><div><i style="background:#F28C28"></i>In progress ${prog}</div><div><i style="background:#E3E7F3"></i>Not started ${none}</div></div></div></div>
    <div class="card"><b>Quiz status</b>${[['Quiz 1: Camera and basic training', gP, gF, gN], ['Quiz 2: The 7 picture types', pP, pF, pN]].map(([l, P, F, N]) => `<div class="rb"><div class="rl"><b>${l}</b><span>${P + F} of ${total} took it</span></div><div class="stack"><i style="width:${pct(P, total)}%;background:#2E8B57"></i><i style="width:${pct(F, total)}%;background:#C0392B"></i><i style="width:${pct(N, total)}%;background:#c7cde0"></i></div><div class="rs">Passed ${P} | Taken, not passed ${F} | Not taken ${N}</div></div>`).join('')}</div>
  </div>
  <div class="grid2"><div class="card"><b>Progress by role</b>${ROLES.map(role).join('')}</div>
    <div class="card"><b>Who watched each lesson</b><div class="lbs">${ALL_IDS.map(lessonBar).join('')}</div></div></div>

  <div class="card"><b>Bulk upload users</b>
    <div class="small" style="margin:6px 0">CSV with 3 columns: <b>name, role, username</b>. Role can be Teacher, Coordinator or Regional Coordinator. Excel: Save As CSV, then upload or paste below.</div>
    <textarea id="csv" rows="5" placeholder="Name,Role,Username&#10;Arsalan Khan,Regional Coordinator,arsalan.khan&#10;Ali Raza,Teacher,ua23456"></textarea>
    <div class="form2"><input id="file" type="file" accept=".csv,.txt,text/csv"><input id="dp" type="text" autocomplete="off" placeholder="Password for all uploaded users"><button class="alt" id="imp" style="margin:0">Upload</button></div>
    <div class="small">Existing usernames are updated (progress is kept). The password is only changed if you fill the password box.</div>
    <div id="bar" class="bar" style="display:none;background:#E3E7F3"><i style="width:0;background:#2E8B57"></i></div><div id="msg"></div></div>
  <details class="card"><summary><b>Add or reset one user</b></summary><div class="form"><input id="an" placeholder="Name"><select id="ar">${ROLES.map(r => `<option>${r}</option>`).join('')}</select><input id="au" placeholder="Username"><input id="ap" placeholder="Password"><button id="add" style="margin:0">Save user</button></div></details>

  <div class="card"><b>All users</b><div class="tools" style="margin:10px 0"><input id="q" placeholder="Search name or username"><select id="fr"><option value="">All roles</option>${ROLES.map(r => `<option>${r}</option>`).join('')}</select>
    <select id="st"><option value="">All training status</option><option>Completed</option><option>In progress</option><option>Not started</option></select><select id="fq"><option value="">All quiz status</option><option value="Passed">Both quizzes passed</option><option value="Partial">Only one passed / taken</option><option value="Not taken">No quiz taken</option></select><button class="alt" id="exp">Download CSV</button></div>
    <div class="small" id="cnt"></div><div class="tw"><table><thead><tr><th>Name</th><th>Role</th><th>Username</th><th>Lessons watched</th><th>Quiz 1 (basic)</th><th>Quiz 2 (pictures)</th><th>Status</th><th>Last active</th></tr></thead><tbody id="tb"></tbody></table></div></div>
  <button class="ghost" id="out" style="width:auto;margin:0 0 30px">Logout</button>`;
  const view = () => users.filter(u => (!$('fr').value || u.role === $('fr').value) && (!$('st').value || u.status === $('st').value) && (!$('fq').value || u.quiz === $('fq').value) && (!$('q').value || [u.name, u.id].join(' ').toLowerCase().includes($('q').value.toLowerCase())));
  const draw = () => { const vs = view(); $('cnt').textContent = `${vs.length} of ${users.length} users`;
    $('tb').innerHTML = vs.map(u => { const k = u.status === 'Completed' ? 'c' : u.status === 'In progress' ? 'p' : 'n', qk = v => v === 'Passed' ? 'c' : v === 'Failed' ? 'f' : 'n', qt = (v, sc) => `<span class="pill ${qk(v)}">${v}${sc != null ? ' ' + sc + '/7' : ''}</span>`;
      const strip = ALL_IDS.map(i => `<b class="cell ${u.watched?.[i] ? 'on' : ''}" title="${esc(LESSONS[i].title.en)}: ${u.watched?.[i] ? 'watched' : 'not watched'}"></b>`).join('');
      const det = expanded === u.id ? `<tr class="det"><td colspan="8"><div class="dg">${ALL_IDS.map(i => `<div class="dl ${u.watched?.[i] ? 'w' : ''}"><span>${u.watched?.[i] ? 'Watched' : 'Not watched'}</span>${esc(LESSONS[i].title.en)}</div>`).join('')}</div>
        <div class="small" style="margin-top:8px">Quiz 1: ${u.quizzes?.general == null ? 'not taken' : u.quizzes.general + ' / 7 (' + u.quizG.toLowerCase() + ')'} | Quiz 2: ${u.quizzes?.pictures == null ? 'not taken' : u.quizzes.pictures + ' / 7 (' + u.quizP.toLowerCase() + ')'} | Completed on: ${day(u.completedAt)} | Created: ${day(u.createdAt)}</div>
        <div style="margin-top:8px"><a href="#" data-r="${esc(u.id)}">Reset password</a> | <a href="#" data-d="${esc(u.id)}">Delete user</a></div></td></tr>` : '';
      return `<tr class="ur" data-x="${esc(u.id)}"><td><b>${esc(u.name)}</b></td><td>${esc(u.role)}</td><td>${esc(u.id)}</td><td><div class="strip">${strip}</div><small>${cnt(u)} / ${ALL_IDS.length}</small></td><td>${qt(u.quizG, u.quizzes?.general)}</td><td>${qt(u.quizP, u.quizzes?.pictures)}</td><td><span class="pill ${k}">${u.status}</span></td><td>${day(u.lastActive)}</td></tr>${det}`; }).join('') || '<tr><td colspan="8">No users found</td></tr>';
    $('tb').querySelectorAll('[data-x]').forEach(r => r.onclick = e => { if (e.target.closest('a')) return; expanded = expanded === r.dataset.x ? null : r.dataset.x; draw(); });
    $('tb').querySelectorAll('[data-r]').forEach(a => a.onclick = async e => { e.preventDefault(); const p = prompt('New password for ' + a.dataset.r + ':'); if (p) { try { await call({action: 'resetpw', id: a.dataset.r, newPassword: p}); alert('Password changed.'); } catch (x) { alert('Failed.'); } } });
    $('tb').querySelectorAll('[data-d]').forEach(a => a.onclick = async e => { e.preventDefault(); if (confirm('Delete ' + a.dataset.d + '? Progress will be lost.')) { await call({action: 'delete', id: a.dataset.d}); expanded = null; load(true); } }); };
  ['q', 'fr', 'st', 'fq'].forEach(i => $(i).addEventListener('input', draw)); draw();
  $('exp').onclick = () => download('training_progress.csv', [['Name', 'Role', 'Username', 'Lessons watched', ...ALL_IDS.map(i => LESSONS[i].title.en), 'Quiz 1 (basic)', 'Quiz 1 score', 'Quiz 2 (pictures)', 'Quiz 2 score', 'Training status', 'Last active'], ...view().map(u => [u.name, u.role, u.id, cnt(u) + '/' + ALL_IDS.length, ...ALL_IDS.map(i => u.watched?.[i] ? 'Yes' : 'No'), u.quizG, u.quizzes?.general ?? '', u.quizP, u.quizzes?.pictures ?? '', u.status, day(u.lastActive)])]);
  $('out').onclick = () => { sessionStorage.removeItem('tk_admin'); pw = ''; login(); };
  $('msg').innerHTML = flash;
  $('file').addEventListener('change', async e => { if (e.target.files[0]) $('csv').value = await e.target.files[0].text(); });
  $('add').onclick = async () => { try { const r = await call({action: 'add', defaultPassword: $('ap').value, user: {id: $('au').value, name: $('an').value, role: $('ar').value, password: $('ap').value}}); flash = `<div class="ok">Saved ${esc(r.id)}</div>`; load(true); } catch (x) { alert('Failed. Username and password are required.'); } };
  // CSV: name, role, username (comma, semicolon or tab separated; quotes allowed)
  const parse = text => text.replace(/^\ufeff/, '').split(/\r?\n/).map(l => l.trim()).filter(Boolean).map(l => { const out = []; let cur = '', q = false; const d = l.includes('\t') ? '\t' : l.includes(',') ? ',' : ';';
    for (const ch of l) { if (ch === '"') q = !q; else if (ch === d && !q) { out.push(cur.trim()); cur = ''; } else cur += ch; } out.push(cur.trim()); return out; })
    .filter(r => !/^name$/i.test(r[0]) && !/^username$/i.test(r[2] || '')).map(r => ({name: r[0], role: r[1], id: r[2]}));
  $('imp').onclick = async () => {
    const rows = parse($('csv').value), dp = $('dp').value.trim(); if (!rows.length) return alert('Paste or choose a CSV first.');
    const err = []; let ok = 0, made = 0; $('bar').style.display = 'block'; $('imp').disabled = true;
    for (let i = 0; i < rows.length; i += 30) {
      try { const r = await call({action: 'import', defaultPassword: dp, users: rows.slice(i, i + 30)}); r.results.forEach(x => x.error ? err.push(`${x.id || '(blank)'}: ${x.error}`) : (ok++, x.created && made++)); } catch (x) { rows.slice(i, i + 30).forEach(r => err.push(`${r.id}: failed`)); }
      $('bar').firstElementChild.style.width = Math.min(100, Math.round((i + 30) / rows.length * 100)) + '%';
    }
    $('imp').disabled = false;
    flash = `<div class="ok">${ok} users saved (${made} new, ${ok - made} updated).</div>${err.length ? `<div class="err">${err.length} problems:<br>${err.slice(0, 20).map(esc).join('<br>')}</div>` : ''}`; load(true);
  };
}
pw ? load() : login();

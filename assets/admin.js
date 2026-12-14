const $app = document.getElementById('app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let pw = sessionStorage.getItem('tk_admin') || '', users = [], total = 14;
const call = async body => { const r = await fetch('/api/admin', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({password: pw, ...body})}); if (r.status === 401) throw new Error('password'); return r.json(); };
const day = t => t ? new Date(t).toISOString().slice(0, 10) : '';
const cnt = u => Object.values(u.watched || {}).filter(Boolean).length;
const csvCell = s => '"' + String(s ?? '').replace(/"/g, '""') + '"';
const download = (name, rows) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + rows.map(r => r.map(csvCell).join(',')).join('\n')], {type: 'text/csv'})); a.download = name; a.click(); };

function login(err) {
  $app.innerHTML = `<div class="card" style="max-width:420px;margin:30px auto"><h2 class="lt">Coordinator login</h2><label for="pw">Admin password</label>
  <input id="pw" type="password" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="Type or paste the password" style="font-size:20px;letter-spacing:1px">
  <label style="display:flex;gap:8px;align-items:center;font-weight:400"><input id="sh" type="checkbox" style="width:auto;margin:0"> Show password</label>
  ${err ? `<div class="err">${err === true ? 'Wrong password. Check the text above (tick "Show password").' : err}</div>` : ''}<button id="go">Login</button></div>`;
  const f = document.getElementById('pw');
  document.getElementById('sh').onchange = e => { f.type = e.target.checked ? 'text' : 'password'; f.focus(); };
  // accept Arabic-Indic / Urdu digits and strip spaces
  const clean = v => v.replace(/[\u0660-\u0669]/g, d => d.charCodeAt(0) - 0x660).replace(/[\u06F0-\u06F9]/g, d => d.charCodeAt(0) - 0x6F0).trim();
  const go = async () => { pw = clean(f.value); if (!pw) return login('Please type the password first.');
    try { const r = await fetch('/api/admin', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({password: pw, action: 'list'})});
      if (r.status === 401) return login(true); if (!r.ok) return login('Server error (' + r.status + '). Try again in a minute.');
      sessionStorage.setItem('tk_admin', pw); load(); } catch (e) { login('No internet connection.'); } };
  document.getElementById('go').onclick = go; f.addEventListener('keydown', e => { if (e.key === 'Enter') go(); }); f.focus();
}
async function load() {
  $app.innerHTML = 'Loading...';
  try { const d = await call({action: 'list'}); users = d.users; total = d.total; } catch (e) { return login(true); }
  users.sort((a, b) => (a.school || '').localeCompare(b.school || '') || (a.name || '').localeCompare(b.name || ''));
  const coords = [...new Set(users.map(u => u.coordinator).filter(Boolean))].sort(), c = s => users.filter(u => u.status === s).length;
  $app.innerHTML = `<div class="stats"><div class="stat"><b>${users.length}</b>Teachers</div><div class="stat"><b>${c('Completed')}</b>Completed</div><div class="stat"><b>${c('In progress')}</b>In progress</div><div class="stat"><b>${c('Not started')}</b>Not started</div></div>
  <div class="card" style="margin-top:16px"><b>Add teacher</b>
    <div class="form"><input id="aid" placeholder="Teacher ID (phone number)"><input id="an" placeholder="Teacher name (English)"><input id="as" placeholder="School identifier"><input id="ac" placeholder="Coordinator name (English)"><input id="ap" placeholder="PIN (leave empty to auto-generate)"><button id="add" style="margin:0">Add</button></div>
    <details style="margin-top:10px"><summary><b>Import many teachers (CSV)</b></summary><div class="small" style="margin:6px 0">Columns: id, name, school, coordinator, pin (pin optional). One teacher per line, no spaces after commas.</div>
      <textarea id="csv" rows="5" placeholder="03001234567,Ali Khan,School_1_W26P,Ghulam Mujtaba,1234"></textarea>
      <input id="file" type="file" accept=".csv,text/csv"><button class="alt" id="imp" style="width:auto">Import</button></details>
    <div id="msg"></div></div>
  <div class="tools" style="margin:16px 0"><input id="q" placeholder="Search name, ID or school"><select id="st"><option value="">All status</option><option>Completed</option><option>In progress</option><option>Not started</option></select>
    <select id="co"><option value="">All coordinators</option>${coords.map(x => `<option>${esc(x)}</option>`).join('')}</select><button class="alt" id="exp">Download CSV</button></div>
  <div class="tw"><table><thead><tr><th>Teacher ID</th><th>Name</th><th>School</th><th>Coordinator</th><th>Lessons</th><th>Quiz</th><th>Status</th><th>Last active</th><th></th></tr></thead><tbody id="tb"></tbody></table></div>
  <button class="ghost" id="out" style="width:auto;margin-top:16px">Logout</button>`;
  const view = () => users.filter(u => (!st.value || u.status === st.value) && (!co.value || u.coordinator === co.value) && (!q.value || [u.name, u.id, u.school].join(' ').toLowerCase().includes(q.value.toLowerCase())));
  const draw = () => { tb.innerHTML = view().map((u, i) => { const k = u.status === 'Completed' ? 'c' : u.status === 'In progress' ? 'p' : 'n';
    return `<tr><td>${esc(u.id)}</td><td>${esc(u.name)}</td><td>${esc(u.school)}</td><td>${esc(u.coordinator)}</td><td>${cnt(u)}/${total}</td><td>${u.quizScore ?? '-'}</td><td><span class="pill ${k}">${u.status}</span></td><td>${day(u.lastActive)}</td>
      <td style="white-space:nowrap"><a href="#" data-r="${esc(u.id)}">Reset PIN</a> | <a href="#" data-d="${esc(u.id)}">Delete</a></td></tr>`; }).join('') || '<tr><td colspan="9">No teachers found</td></tr>';
    tb.querySelectorAll('[data-r]').forEach(a => a.onclick = async e => { e.preventDefault(); const r = await call({action: 'resetpin', id: a.dataset.r}); show([r], 'New PIN'); });
    tb.querySelectorAll('[data-d]').forEach(a => a.onclick = async e => { e.preventDefault(); if (confirm('Delete ' + a.dataset.d + '? Progress will be lost.')) { await call({action: 'delete', id: a.dataset.d}); load(); } }); };
  [q, st, co].forEach(x => x.oninput = draw); draw();
  const show = (rows, title) => { msg.innerHTML = `<div class="card" style="margin-top:12px"><b>${title}: give these to the teachers</b><table style="min-width:0;margin-top:8px"><tr><th>ID</th><th>Name</th><th>PIN</th></tr>${rows.map(r => r.error ? `<tr><td colspan="3">${esc(r.error)}</td></tr>` : `<tr><td>${esc(r.id)}</td><td>${esc(r.name)}</td><td><b>${esc(r.pin)}</b></td></tr>`).join('')}</table><button class="alt" id="dlc" style="width:auto">Download credentials CSV</button></div>`;
    document.getElementById('dlc').onclick = () => download('teacher_credentials.csv', [['ID', 'Name', 'School', 'Coordinator', 'PIN'], ...rows.filter(r => !r.error).map(r => [r.id, r.name, r.school, r.coordinator, r.pin])]); };
  document.getElementById('add').onclick = async () => { const r = await call({action: 'add', user: {id: aid.value, name: an.value, school: as.value, coordinator: ac.value, pin: ap.value}}); if (r.error) return alert(r.error); show([r], 'Added'); load.after = () => show([r], 'Added'); };
  const parse = text => text.split(/\r?\n/).map(l => l.trim()).filter(Boolean).map(l => l.split(',').map(x => x.trim().replace(/^"|"$/g, ''))).filter(r => !/^id$/i.test(r[0])).map(r => ({id: r[0], name: r[1], school: r[2], coordinator: r[3], pin: r[4]}));
  document.getElementById('file').onchange = async e => { if (e.target.files[0]) csv.value = await e.target.files[0].text(); };
  document.getElementById('imp').onclick = async () => { const rows = parse(csv.value); if (!rows.length) return; const r = await call({action: 'import', users: rows}); show(r.results, 'Imported ' + r.results.length); };
  document.getElementById('exp').onclick = () => download('training_progress.csv', [['Teacher ID', 'Name', 'School', 'Coordinator', 'Lessons', 'Quiz', 'Status', 'Last active'], ...view().map(u => [u.id, u.name, u.school, u.coordinator, cnt(u) + '/' + total, u.quizScore ?? '', u.status, day(u.lastActive)])]);
  document.getElementById('out').onclick = () => { sessionStorage.removeItem('tk_admin'); pw = ''; login(); };
}
pw ? load() : login();

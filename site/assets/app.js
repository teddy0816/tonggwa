/* 1Q25 화면 코드. 콘텐츠는 content/*.js, 설정은 config.js에 있습니다. 콘텐츠 작업만 할 때는 이 파일을 고칠 필요가 없습니다. */
{
const CFG = Object.assign({ brand: '1Q25', supabaseUrl: '', supabaseAnonKey: '', loginProviders: [], ai: false }, window.Q25_CONFIG || {});
const BRAND = CFG.brand;
document.querySelectorAll('[data-brand]').forEach(e => e.textContent = BRAND);
document.title = BRAND + ' 통합과학';

const Q = window.Q25.data;
const KW = Q.keywords || [];
const C = Q.concepts || [], STD = Q.standards || [], ES = Q.essays || [], PA = Q.past || [], EX = Q.exams || [], GEN = Q.generators || [], SUBJ = Q.subjects || [];
const F = { 물: '물리', 화: '화학', 생: '생명', 지: '지구', 공: '공통', 실: '실험' };
const UNITS = (SUBJ.find(s => s.name === '통합과학') || {}).units || [];
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pick = a => a[Math.floor(Math.random() * a.length)];
const byId = id => C.find(c => c.id === id);
const stdName = c => (STD.find(s => s.code === c) || {}).title || '';
const subjOf = n => SUBJ.find(s => s.name === n) || {};
const unitsOf = n => subjOf(n).units || [];
const unitOf = c => unitsOf(c.subject).find(([code]) => c.code.startsWith(code));
const UNIT_REVIEW = new Map((Q.unitReview || []).map(review => [review.code, review]));

/* ================= 저장: 이 기기 + (로그인 시) Supabase ================= */
const EMPTY = () => ({ recent: [], bm: [], seen: [], wrong: [], searches: [], cz: { ok: 0, no: 0, best: 0 } });
let st = EMPTY();
try { st = Object.assign(st, JSON.parse(localStorage.getItem('1q25-me') || '{}')); } catch (e) { }
let sb = null, user = null, syncTimer = null, syncState = '';
function save() {
  try { localStorage.setItem('1q25-me', JSON.stringify(st)); } catch (e) { }
  if (sb && user) { clearTimeout(syncTimer); syncState = '저장 중…'; drawSaveNote(); syncTimer = setTimeout(pushCloud, 1500); }
}
async function pushCloud() {
  const { error } = await sb.from('progress').upsert({ user_id: user.id, data: st, updated_at: new Date().toISOString() });
  syncState = error ? '동기화 실패: 잠시 후 다시 시도합니다' : '모든 기기에 저장됨';
  if (error) syncTimer = setTimeout(pushCloud, 10000);
  drawSaveNote();
}
const uniq = a => a.filter((x, i) => a.indexOf(x) === i);
function merge(a, b) {
  return { searches: uniq([...(a.searches || []), ...(b.searches || [])]).slice(0, 8), recent: uniq([...a.recent, ...b.recent]).slice(0, 12), bm: uniq([...a.bm, ...b.bm]), seen: uniq([...a.seen, ...b.seen]), wrong: uniq([...a.wrong, ...b.wrong]),
    cz: { ok: Math.max(a.cz.ok, b.cz.ok), no: Math.max(a.cz.no, b.cz.no), best: Math.max(a.cz.best, b.cz.best) } };
}
async function pullCloud() {
  const { data, error } = await sb.from('progress').select('data').eq('user_id', user.id).maybeSingle();
  if (error) { syncState = '기록을 불러오지 못했습니다'; drawSaveNote(); return; }
  if (data && data.data) st = merge(Object.assign(EMPTY(), data.data), st);
  save(); redraw();
}
function drawSaveNote() {
  const t = user ? `${esc(user.email || '로그인됨')} · ${syncState || '모든 기기에 저장됨'}` : '이 기기에만 저장됩니다. 로그인하면 모든 기기에서 이어집니다.';
  $('#saveNote').innerHTML = t + ' <a href="#me">내 학습</a>';
  $('#meNote').innerHTML = user ? `${esc(user.email || '')} 계정으로 로그인했습니다. <span class="sync">${esc(syncState)}</span>` : (sb ? '지금은 이 브라우저에만 저장됩니다. 로그인하면 휴대폰과 컴퓨터에서 같은 기록을 이어 볼 수 있습니다.' : '이 브라우저에만 저장됩니다.');
  $('#logout').hidden = !user;
}

/* ================= 로그인 (Supabase Auth) ================= */
const PROV = { kakao: '카카오로 시작하기', google: '구글로 시작하기' };
let lgMode = 'in';
async function initAuth() {
  if (!CFG.supabaseUrl || !CFG.supabaseAnonKey) { drawSaveNote(); drawUser(); return; }
  try {
    const { createClient } = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm');
    sb = createClient(CFG.supabaseUrl, CFG.supabaseAnonKey, { auth: { flowType: 'pkce', detectSessionInUrl: true, persistSession: true } });
    const { data } = await sb.auth.getSession();
    setUser(data.session ? data.session.user : null);
    sb.auth.onAuthStateChange((ev, s) => { setUser(s ? s.user : null); if (ev === 'PASSWORD_RECOVERY') openLogin('reset'); });
    if (location.search.includes('code=')) history.replaceState(null, '', location.pathname + location.hash);
  } catch (e) { sb = null; console.warn('Supabase를 불러오지 못했습니다', e); }
  drawSaveNote(); drawUser(); drawAiState();
}
function setUser(u) {
  const changed = (u && u.id) !== (user && user.id);
  user = u; drawUser(); drawAiState(); drawSaveNote();
  if (u && changed) pullCloud();
}
function drawUser() {
  const b = $('#loginBtn');
  if (user) { b.textContent = (user.email || '내 계정').split('@')[0]; b.classList.add('ghost'); }
  else { b.textContent = '로그인'; b.classList.remove('ghost'); }
}
const dlg = $('#login');
function lgMsg(t) { $('#lgMsg').hidden = !t; $('#lgMsg').textContent = t || ''; }
function setLgMode(m) {
  lgMode = m;
  $('#tIn').setAttribute('aria-selected', m === 'in'); $('#tUp').setAttribute('aria-selected', m === 'up');
  $('#lgT').textContent = m === 'up' ? '회원가입' : m === 'reset' ? '새 비밀번호' : '로그인';
  $('#lgGo').textContent = m === 'up' ? '가입하기' : m === 'reset' ? '비밀번호 바꾸기' : '로그인';
  $('#lgP').autocomplete = m === 'in' ? 'current-password' : 'new-password';
  $('#lgE').closest('label').hidden = m === 'reset'; $('#lgE').required = m !== 'reset';
  $('#lgForgot').hidden = m !== 'in'; lgMsg('');
}
function openLogin(m) {
  if (user && m !== 'reset') { location.hash = 'me'; return; }
  $('#socials').innerHTML = (CFG.loginProviders || []).filter(p => PROV[p]).map(p => `<button type="button" class="btn ghost" data-p="${p}">${PROV[p]}</button>`).join('');
  setLgMode(m || 'in');
  if (!sb) lgMsg('아직 회원 기능이 설정되지 않았습니다. 관리자가 config.js에 Supabase 정보를 넣으면 열립니다.');
  dlg.showModal ? dlg.showModal() : dlg.setAttribute('open', '');
}
$('#loginBtn').onclick = () => openLogin();
$('#lgX').onclick = () => dlg.close();
$('#tIn').onclick = () => setLgMode('in'); $('#tUp').onclick = () => setLgMode('up');
const redirect = () => location.origin + location.pathname;
$('#socials').addEventListener('click', async e => {
  const b = e.target.closest('button[data-p]'); if (!b) return;
  if (!sb) return lgMsg('아직 회원 기능이 설정되지 않았습니다.');
  const { error } = await sb.auth.signInWithOAuth({ provider: b.dataset.p, options: { redirectTo: redirect() } });
  if (error) lgMsg('소셜 로그인을 시작하지 못했습니다: ' + error.message);
});
$('#lgForgot').onclick = async () => {
  if (!sb) return lgMsg('아직 회원 기능이 설정되지 않았습니다.');
  const em = $('#lgE').value.trim(); if (!em) return lgMsg('이메일을 먼저 입력하세요.');
  const { error } = await sb.auth.resetPasswordForEmail(em, { redirectTo: redirect() });
  lgMsg(error ? '메일을 보내지 못했습니다: ' + error.message : '비밀번호 재설정 메일을 보냈습니다. 메일함을 확인하세요.');
};
$('#lgForm').addEventListener('submit', async e => {
  e.preventDefault();
  if (!sb) return lgMsg('아직 회원 기능이 설정되지 않았습니다.');
  const email = $('#lgE').value.trim(), password = $('#lgP').value;
  $('#lgGo').disabled = true; lgMsg('처리 중…');
  let r;
  if (lgMode === 'up') r = await sb.auth.signUp({ email, password, options: { emailRedirectTo: redirect() } });
  else if (lgMode === 'reset') r = await sb.auth.updateUser({ password });
  else r = await sb.auth.signInWithPassword({ email, password });
  $('#lgGo').disabled = false;
  if (r.error) return lgMsg(korErr(r.error.message));
  if (lgMode === 'up' && !r.data.session) return lgMsg('가입 확인 메일을 보냈습니다. 메일의 링크를 누르면 로그인됩니다.');
  lgMsg(''); $('#lgP').value = ''; dlg.close();
});
function korErr(m) {
  if (/Invalid login/i.test(m)) return '이메일 또는 비밀번호가 맞지 않습니다.';
  if (/already registered/i.test(m)) return '이미 가입된 이메일입니다. 로그인 탭을 이용하세요.';
  if (/Email not confirmed/i.test(m)) return '메일 인증이 아직 안 됐습니다. 가입 확인 메일의 링크를 눌러 주세요.';
  if (/at least/i.test(m)) return '비밀번호는 8자 이상이어야 합니다.';
  return '문제가 생겼습니다: ' + m;
}
$('#logout').onclick = async () => { if (sb) await sb.auth.signOut(); st = EMPTY(); save(); redraw(); location.hash = 'home'; };
$('#reset').onclick = () => { st = EMPTY(); save(); redraw(); };

/* ================= AI (Supabase Edge Function "ai") ================= */
const aiReady = () => !!(sb && CFG.ai);
function drawAiState() {
  const on = aiReady();
  $('#eai').hidden = !on; $('#gtA').hidden = !on;
  $('#gnote').textContent = on ? (user ? 'AI 생성은 하루 사용 횟수가 정해져 있습니다.' : 'AI 생성은 로그인 후 쓸 수 있습니다.') : '';
}
async function callAI(body) {
  if (!aiReady()) throw new Error('AI 기능이 아직 설정되지 않았습니다.');
  if (!user) { openLogin(); throw new Error('AI 기능은 로그인 후 쓸 수 있습니다.'); }
  const { data, error } = await sb.functions.invoke('ai', { body });
  if (error) {
    let msg = 'AI 응답을 받지 못했습니다. 잠시 후 다시 시도하세요.';
    try { const j = await error.context.json(); if (j && j.error) msg = j.error; } catch (e) { }
    throw new Error(msg);
  }
  return data;
}

/* ================= 개념 자동 링크 ================= */
const WORD = new Map(); C.forEach(c => [c.term, ...(c.aliases || [])].forEach(w => { if (!WORD.has(w)) WORD.set(w, c); }));
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const termRe = new RegExp([...WORD.keys()].sort((a, b) => b.length - a.length).map(t => (t === '산화' ? '(?<!이)' : '') + reEsc(esc(t))).join('|'), 'g');
const CONCEPT_FOCUS = new Map((Q.conceptFocus || []).map(({ id, phrases }) => [
  id, new RegExp(phrases.map(esc).sort((a, b) => b.length - a.length).map(reEsc).join('|'), 'g')
]));

function emphasizedText(html, matches, start, end) {
  let result = '', cursor = start;
  for (const match of matches) {
    const from = Math.max(start, match.index);
    const to = Math.min(end, match.index + match[0].length);
    if (from >= to) continue;
    result += html.slice(cursor, from) + `<strong class="study-emphasis">${html.slice(from, to)}</strong>`;
    cursor = to;
  }
  return result + html.slice(cursor, end);
}

function linkify(text, self, used, focus) {
  const html = esc(text);
  const highlights = focus ? [...html.matchAll(focus)] : [];
  let result = '', cursor = 0;
  for (const match of html.matchAll(termRe)) {
    const c = WORD.get(match[0].replace(/&amp;/g, '&'));
    if (!c || c.id === self || used.has(c.id)) continue;
    used.add(c.id);
    const end = match.index + match[0].length;
    result += emphasizedText(html, highlights, cursor, match.index);
    result += `<a class="lk" href="#c-${c.id}" title="${esc(c.term)}">${emphasizedText(html, highlights, match.index, end)}</a>`;
    cursor = end;
  }
  return result + emphasizedText(html, highlights, cursor, html.length);
}
const mentions = id => C.filter(c => { if (c.id === id) return false; const used = new Set(); [c.def, ...c.points].forEach(x => linkify(x, c.id, used)); return used.has(id); });

/* ================= 첫 화면 ================= */
let subj = (SUBJ.find(s => s.ready) || { name: '통합과학' }).name;
function drawSubj() {
  $('#subj').innerHTML = uniq(SUBJ.map(s => s.group || '')).map(g => `<div class="sg"><span>${esc(g)}</span><div>${SUBJ.filter(s => (s.group || '') === g).map(s =>
    `<button type="button" class="b-${s.field || '공'}" data-s="${esc(s.name)}" aria-pressed="${s.name === subj}"${s.ready ? '' : ' disabled'}>${esc(s.name)}${s.ready ? '' : ' <small>준비 중</small>'}</button>`).join('')}</div></div>`).join('');
}
$('#subj').addEventListener('click', e => { const b = e.target.closest('button[data-s]'); if (b && !b.disabled) { subj = b.dataset.s; drawSubj(); drawMap(); } });
const chip = c => `<a href="#c-${c.id}" class="b-${c.field} f-${c.field}${st.seen.includes(c.id) ? ' seen' : ''}"><i></i><span style="color:var(--ink)">${esc(c.term)}</span></a>`;
function reviewBody(review) {
  return `<ul class="recall-list">${review.remember.map(([term, explanation]) => `<li><strong>${esc(term)}</strong> ${esc(explanation)}</li>`).join('')}</ul>
    <p class="recall-tip"><strong>암기 팁</strong> ${esc(review.tip)}</p>`;
}

function experimentLinks(code) {
  const ids = EXPERIMENT_UNITS[code];
  return ids ? `<div class="experiment-links">${ids.map(id =>
    `<a href="#c-${id}">${esc(STUDY_EXPERIMENTS.get(id).title)}</a>`).join('')}</div>` : '';
}

function drawMap() {
  const s = SUBJ.find(x => x.name === subj) || {};
  const list = C.filter(c => c.subject === subj);
  let groups;
  if (s.units) groups = s.units.map(([code, name]) => [name, list.filter(c => c.code.startsWith(code)), code]);
  else { const names = uniq(list.map(c => c.unit || subj)); groups = names.map(n => [n, list.filter(c => (c.unit || subj) === n)]); }
  $('#map').innerHTML = groups.map(([n, cs, code]) => { const seen = cs.filter(c => st.seen.includes(c.id)).length; const [a, b] = n.includes(' · ') ? n.split(' · ') : ['', n];
    const review = UNIT_REVIEW.get(code);
    return `<div class="unit"><h3><span>${a ? `<span class="mute" style="font-size:14px">${esc(a)} · </span>` : ''}${esc(b)}</span>${cs.length ? `<small>${seen}/${cs.length} 읽음</small>` : ''}</h3>
      <div class="cc">${cs.map(chip).join('') || '<span class="mute" style="font-size:14px">개념 준비 중</span>'}</div>
      ${experimentLinks(code)}
      ${review ? `<details class="unit-review"><summary>단원 암기 정리</summary>${reviewBody(review)}</details>` : ''}
    </div>`; }).join('')
    || '<div class="soon">이 과목의 개념을 준비하고 있습니다.</div>';
}

function drawRecentUpdates() {
  const seoulTime = new Intl.DateTimeFormat('ko-KR', { timeZone: 'Asia/Seoul', dateStyle: 'medium', timeStyle: 'short' });
  const publishedTime = published => `<time datetime="${esc(published)}">${esc(seoulTime.format(new Date(published)))}</time>`;
  const newestFirst = (a, b) => Date.parse(b.published) - Date.parse(a.published);
  const unitGroups = (Q.unitUpdates || []).slice().sort(newestFirst).slice(0, 3).map(({ published, units }) => {
    const rows = units.map(({ code, concepts }) => {
      const title = stdName(code);
      const links = concepts.map(byId).filter(c => c && c.code === code).map(c =>
        `<a href="#c-${esc(c.id)}">${esc(c.term)}</a>`).join('');
      return title && links ? `<li><strong>${esc(title)}</strong><div class="recent-concepts">${links}</div></li>` : '';
    }).join('');
    return rows ? `<div class="recent-unit-group">${publishedTime(published)}<ul class="recent-unit-list">${rows}</ul></div>` : '';
  }).filter(Boolean);
  const [latest, ...earlier] = unitGroups;
  const archive = earlier.length ? `<details><summary>앞서 편집된 단원 보기</summary>${earlier.join('')}</details>` : '';
  $('#recentUnitUpdates').innerHTML = (latest || '') + archive;

  const figure = (Q.figureUpdates || []).slice().sort(newestFirst).find(({ code }) => stdName(code));
  const figureRow = $('#recentFigureUpdate');
  if (figure) {
    figureRow.innerHTML = `<strong>그림 업데이트</strong>${publishedTime(figure.published)}<a href="#f-${esc(figure.code)}">${esc(figure.label)}</a>`;
    figureRow.hidden = false;
  }
  $('#recentUpdates').hidden = !latest && !figure;
}

const li = c => `<li><a href="#c-${c.id}"><span>${esc(c.term)}</span><small class="f-${c.field}" style="font-weight:700">${F[c.field]}</small></a></li>`;
function drawSide() {
  const pool = C.filter(c => c.subject === '통합과학'); const t = pool[Math.floor(Date.now() / 864e5) % pool.length];
  if (t) $('#today').innerHTML = `<span class="mute" style="font-size:13px;font-weight:700">오늘의 개념</span><h3 style="font-size:24px;margin:6px 0">${esc(t.term)}</h3><p style="font-size:15px;margin:0 0 10px">${esc(t.def)}</p><a href="#c-${t.id}" style="font-weight:700">읽으러 가기 →</a>`;
  const rec = st.recent.map(byId).filter(Boolean).slice(0, 6);
  $('#recent').innerHTML = rec.length ? rec.map(li).join('') : '<li class="mute" style="font-size:14px">아직 없어요. 지도에서 개념을 하나 눌러 보세요.</li>';
  $('#recent2').innerHTML = $('#recent').innerHTML;
  const bm = st.bm.map(byId).filter(Boolean);
  $('#bm').innerHTML = bm.length ? bm.map(li).join('') : '<li class="mute" style="font-size:14px">개념 화면의 ☆ 버튼으로 북마크할 수 있어요.</li>';
  const m = `<div><b>${st.cz.ok}</b><span>맞힘</span></div><div><b>${st.cz.no}</b><span>틀림</span></div><div><b>${st.cz.best}</b><span>최고 연속</span></div>`;
  $('#mini').innerHTML = m; $('#mini2').innerHTML = m;
  $('#wrongLink').textContent = st.wrong.length ? `틀린 문장 ${st.wrong.length}개 다시 풀기 →` : '';
  $('#prog').innerHTML = UNITS.map(([u, n]) => { const cs = C.filter(c => c.code.startsWith(u)); const p = cs.length ? Math.round(cs.filter(c => st.seen.includes(c.id)).length / cs.length * 100) : 0;
    return `<div style="font-size:14px;margin-bottom:8px">${esc(n)} <span class="mute">${p}%</span><div style="height:8px;background:var(--soft);border-radius:9px;overflow:hidden;margin-top:4px"><i style="display:block;height:100%;width:${p}%;background:var(--ac)"></i></div></div>`; }).join('');
  drawSaveNote();
}
$('#wrongLink').onclick = () => { cF = '오답'; cCur = null; };

/* 인기 키워드 · 최근 검색어 */
function drawKw() {
  const pop = KW.map(byId).filter(Boolean);
  const rec = (st.searches || []).slice(0, 6);
  $('#kw').innerHTML = (pop.length ? `<div class="kwrow"><b>인기 키워드</b>${pop.map((c, i) => `<a href="#c-${c.id}"><em>${i + 1}</em>${esc(c.term)}</a>`).join('')}</div>` : '')
    + (rec.length ? `<div class="kwrow"><b>최근 검색어</b>${rec.map(q => `<button type="button" data-q="${esc(q)}">${esc(q)}</button>`).join('')}<button type="button" class="clr" id="kwClr">지우기</button></div>` : '');
}
function remember(q) { q = (q || '').trim(); if (!q) return; st.searches = [q, ...(st.searches || []).filter(x => x !== q)].slice(0, 8); save(); }
$('#kw').addEventListener('click', e => {
  if (e.target.closest('#kwClr')) { st.searches = []; save(); drawKw(); return; }
  const b = e.target.closest('button[data-q]'); if (b) { $('#hq').value = b.dataset.q; drawSugg(); $('#hq').focus(); }
});

/* 자동완성 */
const findC = q => { q = q.trim(); if (!q) return []; const a = C.filter(c => [c.term, ...(c.aliases || [])].some(w => w.includes(q)) || c.code.includes(q) || stdName(c.code).includes(q)); const b = C.filter(c => !a.includes(c) && c.def.includes(q)); return [...a, ...b].slice(0, 8); };
let sIdx = -1;
function drawSugg() {
  const r = findC($('#hq').value); sIdx = -1; $('#sugg').hidden = !r.length;
  $('#sugg').innerHTML = r.map(c => `<a href="#c-${c.id}" role="option"><span><b>${esc(c.term)}</b> <span class="mute" style="font-size:14px">${esc(c.def.slice(0, 34))}…</span></span><small class="f-${c.field}">${F[c.field]} · ${esc(c.code)}</small></a>`).join('');
}
$('#hq').addEventListener('input', drawSugg);
$('#hq').addEventListener('keydown', e => { const a = [...$('#sugg').querySelectorAll('a')]; if (!a.length) return;
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); sIdx = (sIdx + (e.key === 'ArrowDown' ? 1 : -1) + a.length) % a.length; a.forEach((x, i) => x.classList.toggle('on', i === sIdx)); }
  if (e.key === 'Escape') $('#sugg').hidden = true; });
$('#sugg').addEventListener('click', e => { const a = e.target.closest('a[href^="#c-"]'); if (a) { const c = byId(a.getAttribute('href').slice(3)); if (c) remember(c.term); } });
$('#hs').addEventListener('submit', e => { e.preventDefault(); const r = findC($('#hq').value); $('#sugg').hidden = true; remember(r.length ? (sIdx >= 0 ? r[sIdx] : r[0]).term : $('#hq').value);
  if (r.length) location.hash = 'c-' + (sIdx >= 0 ? r[sIdx] : r[0]).id; else { dQ = $('#hq').value; $('#dq').value = dQ; location.hash = 'dict'; } });
document.addEventListener('click', e => { if (!e.target.closest('.sbox')) $('#sugg').hidden = true; });

/* ================= 개념 사전 ================= */
let dF = '전체', dQ = '', cur = null;
const fbar = (el, v, on, keys) => { el.innerHTML = (keys || ['전체', '물', '화', '생', '지', '공', '실']).map(k => `<button type="button" data-f="${k}" aria-pressed="${k === v}">${F[k] || k}</button>`).join(''); el.onclick = e => { const b = e.target.closest('button'); if (b) on(b.dataset.f); }; };
function drawList() {
  fbar($('#dfil'), dF, f => { dF = f; drawList(); });
  const q = dQ.trim();
  const list = C.filter(c => (dF === '전체' || c.field === dF) && (!q || [c.term, ...(c.aliases || [])].some(w => w.includes(q)) || c.def.includes(q) || c.code.includes(q)));
  $('#dlist').innerHTML = list.map(c => `<a href="#c-${c.id}"${c.id === cur ? ' aria-current="page"' : ''}><span><b>${esc(c.term)}</b></span><small class="f-${c.field}">${F[c.field]} · ${esc(c.code)}</small></a>`).join('') || '<p class="mute" style="padding:16px">찾는 용어가 없습니다.</p>';
}
/* 개념 삽화(content/figures.js). 그림 속 {{부품}} 자리를 채우고, 같은 부품이 여러 번 나와도 SVG id가 겹치지 않게 번호를 붙인다 */
let figNo = 0;
const figPart = k => { const p = (Q.figureParts || []).find(x => x.id === k); const u = 'g' + ++figNo + '-'; return p ? p.svg.replace(/url\(#/g, 'url(#' + u).replace(/ href="#/g, ' href="#' + u).replace(/ id="/g, ' id="' + u) : ''; };
const figOf = id => (Q.figures || []).find(f => f.id === id);
const figHtml = f => f ? `<figure class="fig" aria-live="off">${f.scale ? '<div class="sc" id="scale"></div>' : ''}<div class="paper">${f.svg.replace(/\{\{([a-z]+)\}\}/g, (_, k) => figPart(k))}</div>${f.note ? `<figcaption>${esc(f.note)}</figcaption>` : ''}</figure>` : '';
const STANDARD_FIGURES = new Map((Q.standardFigures || []).map(f => [f.code,f]));
const figureSelect = $('#figureSelect');
figureSelect.innerHTML = UNITS.map(([prefix,title]) => '<optgroup label="' + esc(title) + '">' +
  STD.filter(st => st.code.startsWith(prefix)).map(st => '<option value="' + esc(st.code) + '">' +
    esc(st.code + ' · ' + st.title) + '</option>').join('') + '</optgroup>').join('');
figureSelect.onchange = () => { location.hash = 'f-' + figureSelect.value; };
let currentFigure = STD[0]?.code;

function drawFigureGallery(code) {
  const standard = STD.find(st => st.code === code) || STD[0];
  if (!standard) return;
  currentFigure = standard.code;
  figureSelect.value = currentFigure;
  const host = $('#figureGallery');
  const spec = STANDARD_FIGURES.get(currentFigure);
  if (spec) mountStandardFigure(host,spec);
  else if (currentFigure === '1-01-01') {
    const original = figOf('time-space-scale');
    host.innerHTML = original ? figHtml({...original,scale:false}) : '';
  } else host.textContent = '그림을 준비하고 있습니다.';
  $('#figureConcepts').innerHTML = C.filter(c => c.subject === '통합과학' && c.code === currentFigure)
    .map(c => '<a href="#c-' + c.id + '">' + esc(c.term) + '</a>').join('');
}

function drawEntry(id) {
  const c = byId(id);
  if (!c) { $('#dview').innerHTML = '<p class="mute">왼쪽 목록이나 첫 화면 지도에서 개념을 고르세요.</p>'; drawList(); return; }
  cur = id;
  if (!st.seen.includes(id)) st.seen.push(id);
  st.recent = [id, ...st.recent.filter(x => x !== id)].slice(0, 12); save();
  const used = new Set(), ment = mentions(id), rel = (c.related || []).map(byId).filter(Boolean), isBm = st.bm.includes(id);
  const unit = unitOf(c), unitName = unit?.[1] || c.unit;
  const stdSpec = c.subject === '통합과학' && !figOf(id) ? STANDARD_FIGURES.get(c.code) : null;
  const figureFor = (STD.find(s => s.code === c.code) || {}).figureFor;
  // 그림은 이해를 돕는 개념에만: figureFor가 있으면 거기 든 개념만 그림을 크게, 나머지는 링크만
  const standardFigure = stdSpec && (!figureFor || figureFor.includes(id)) ? stdSpec : null;
  const figureLink = stdSpec && !standardFigure ? `<p class="figure-link"><a href="#f-${esc(c.code)}">이 단원 핵심 그림 보기 →</a> <span class="mute">${esc(stdSpec.title)}</span></p>` : '';
  const review = UNIT_REVIEW.get(unit?.[0]), focus = CONCEPT_FOCUS.get(id);
  const experiment = STUDY_EXPERIMENTS.get(id);
  document.title = `${c.term} · ${BRAND}`;
  $('#dview').innerHTML = `<h2>${esc(c.term)}</h2>
  <div class="row entry-meta"><div class="row"><span class="chip f-${c.field}">${F[c.field]}</span><span class="chip">${esc(c.subject)} · ${esc(c.code)} ${esc(stdName(c.code))}</span></div><button type="button" class="star" id="bmBtn" aria-pressed="${isBm}">${isBm ? '★ 북마크됨' : '☆ 북마크'}</button></div>
  <p class="def">${linkify(c.def, id, used, focus)}</p>
  <h3>핵심</h3><ul>${c.points.map(p => `<li>${linkify(p, id, used, focus)}</li>`).join('')}</ul>
  ${standardFigure ? '<section class="concept-standard-figure"></section>' : ''}
  ${figureLink}
  ${figHtml(figOf(id))}
  ${experiment ? '<section class="experiment-panel" id="conceptExperiment"></section>' : ''}
  ${c.deep ? `<div class="deep"><b>심화 연결</b> · 기존 ${esc(c.deep)}<br><span class="mute">출제 범위를 넘을 수 있어요. 이해를 넓히는 참고용입니다.</span></div>` : ''}
  ${rel.length ? `<h3 style="margin-top:22px">이어서 읽기</h3><div class="back">${rel.map(r => `<a href="#c-${r.id}"><span class="f-${r.field}" style="margin-right:6px">●</span>${esc(r.term)}</a>`).join('')}</div>` : ''}
  ${ment.length ? `<h3 style="margin-top:22px">이 개념이 나오는 곳</h3><div class="back">${ment.map(r => `<a href="#c-${r.id}">${esc(r.term)}</a>`).join('')}</div>` : ''}
  <div class="row" style="margin-top:22px">${c.blank ? '<button class="btn ghost" type="button" id="toCz">이 개념 빈칸 풀기</button>' : ''}${aiReady() ? '<button class="btn ghost" type="button" id="toGen"><span class="ai">AI</span> 이 개념으로 문제 만들기</button>' : ''}</div>
  ${review ? `<section class="unit-review" aria-labelledby="unitReviewTitle"><h3 id="unitReviewTitle">단원 암기 정리</h3>${reviewBody(review)}</section>` : ''}
  <p class="crumbs"><a href="#home">홈</a> › ${esc(c.subject)}${unitName ? ' › ' + esc(unitName) : ''} › ${esc(c.term)}</p>`;
  const conceptFigure = $('#dview .concept-standard-figure');
  if (conceptFigure) mountStandardFigure(conceptFigure,standardFigure);
  if ($('#scale')) mountScale($('#scale'), new Proxy({}, { get: (_, k) => figPart(k) }));
  if (experiment) mountExperiment($('#conceptExperiment'), experiment);
  const bookmark = $('#bmBtn');
  bookmark.onclick = () => {
    const marked = !st.bm.includes(id);
    st.bm = marked ? [id, ...st.bm] : st.bm.filter(x => x !== id);
    save();
    bookmark.setAttribute('aria-pressed', String(marked));
    bookmark.textContent = marked ? '★ 북마크됨' : '☆ 북마크';
  };
  if ($('#toCz')) $('#toCz').onclick = () => { czOne = id; location.hash = 'cloze'; };
  if ($('#toGen')) $('#toGen').onclick = () => { setGenMode('ai'); $('#gcon').value = id; location.hash = 'gen'; makeQ(); };
  drawList();
}
$('#dq').addEventListener('input', e => { dQ = e.target.value; drawList(); });

/* ================= 빈칸 ================= */
let cF = '전체', cCur = null, cAns = '', cs = { ok: 0, no: 0, st: 0 }, cDone = false, czOne = null;
function clozePool() {
  let base = (track === '수능' ? C.filter(c => c.subject === '통합과학') : C.filter(c => c.subject === nSubj && (!nUnit || c.code.startsWith(nUnit)))).filter(c => c.blank);
  if (cF === '오답') return base.filter(c => st.wrong.includes(c.id));
  if (cF !== '전체') return base.filter(c => c.field === cF);
  return base;
}
function nextCloze() {
  fbar($('#cfil'), cF, f => { cF = f; cCur = null; nextCloze(); }, track === '수능' ? ['전체', '물', '화', '생', '지', '공', '오답'] : ['전체', '오답']);
  let d;
  if (czOne) { d = byId(czOne); czOne = null; $('#cnum').textContent = '고른 개념'; }
  else {
    const pool = clozePool();
    if (!pool.length) { $('#cz').innerHTML = `<span class="mute">${cF === '오답' ? '틀린 문장이 없어요. 잘하고 있어요!' : '여기에는 아직 빈칸 문장이 없어요. 콘텐츠를 준비하고 있습니다.'}</span>`; $('#ctag').textContent = ''; $('#cnum').textContent = ''; cCur = null; cDone = true; return; }
    d = pick(pool); if (pool.length > 1) while (d === cCur) d = pick(pool);
    $('#cnum').textContent = cF === '오답' ? `오답 ${pool.length}개 중` : `${pool.length}개 문장 중 무작위`;
  }
  cCur = d; cDone = false;
  const m = d.blank.match(/\[(.+?)\]/); cAns = m[1].split('|').map(x => x.trim()); const parts = d.blank.split(m[0]);
  $('#cz').innerHTML = `${esc(parts[0])}<label for="cin" class="sr">빈칸 답</label><input id="cin" autocomplete="off" size="${Math.max(4, cAns[0].length + 1)}">${esc(parts[1])}`;
  $('#ctag').textContent = `${F[d.field]} · ${d.code} ${d.term} →`; $('#ctag').className = 'chip f-' + d.field; $('#ctag').href = '#c-' + d.id;
  $('#cres').textContent = '';
  const inp = $('#cin'); inp.focus({ preventScroll: true });
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); cDone ? nextCloze() : checkCloze(); } });
}
/* 유사 답 인정: 띄어쓰기·기호 무시, 정답을 포함하거나 자모 단위로 80% 이상 같으면 맞음 (숫자가 든 답은 정확히) */
const norm = s => s.normalize('NFC').toLowerCase().replace(/[\s·:,.()\-'"`~]/g, '');
function jamo(s) { const o = []; for (const ch of s) { const c = ch.charCodeAt(0); if (c >= 0xAC00 && c <= 0xD7A3) { const i = c - 0xAC00; o.push('c' + Math.floor(i / 588), 'v' + Math.floor(i % 588 / 28)); if (i % 28) o.push('j' + (i % 28)); } else o.push(ch); } return o; }
function lev(a, b) { let p = Array.from({ length: b.length + 1 }, (_, j) => j); for (let i = 1; i <= a.length; i++) { const q = [i]; for (let j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = q; } return p[b.length]; }
function judge(input, answers) {
  const n = norm(input); if (!n) return 'empty'; let best = 'no';
  for (const a0 of answers) {
    const a = norm(a0); if (n === a) return 'exact';
    if (/\d/.test(a) || a.length < 2) continue;
    if (n.length >= 2 && (n.includes(a) || (a.includes(n) && n.length / a.length >= 0.6))) best = 'near';
    const ja = jamo(a), jn = jamo(n); if (1 - lev(ja, jn) / Math.max(ja.length, jn.length) >= 0.8) best = 'near';
  }
  return best;
}
function tally(ok) {
  if (ok) { cs.ok++; cs.st++; st.cz.ok++; st.cz.best = Math.max(st.cz.best, cs.st); st.wrong = st.wrong.filter(x => x !== cCur.id); }
  else { cs.no++; cs.st = 0; st.cz.no++; if (!st.wrong.includes(cCur.id)) st.wrong.push(cCur.id); }
  save(); $('#sOk').textContent = cs.ok; $('#sNo').textContent = cs.no; $('#sSt').textContent = cs.st;
}
function checkCloze() {
  if (cDone || !cCur) return; const inp = $('#cin'), v = inp.value; if (!v.trim()) { $('#cres').textContent = '답을 입력하세요.'; return; }
  cDone = true; const r = judge(v, cAns), ok = r !== 'no'; inp.className = ok ? 'ok' : 'no';
  $('#cres').className = r === 'near' ? 'near' : '';
  $('#cres').textContent = r === 'exact' ? '정답입니다. Enter를 누르면 다음 문장으로 넘어갑니다.' : r === 'near' ? `거의 맞았어요, 정답으로 인정할게요. 정확한 표현은 "${cAns[0]}"입니다.` : `정답은 "${cAns[0]}" 입니다. 오답에 모아 둘게요.`; tally(ok);
}
$('#cchk').onclick = checkCloze; $('#cnext').onclick = nextCloze;
$('#cshow').onclick = () => { if (!cDone && cCur) { $('#cin').value = cAns[0]; cDone = true; tally(false); $('#cres').textContent = `정답: ${cAns.join(' 또는 ')}`; } };

/* ================= 서술형 ================= */
const essayPool = () => ES.map((e, i) => [e, i]).filter(([e]) => (e.subject || '통합과학') === (track === '수능' ? '통합과학' : nSubj));
function drawEssayList() {
  const pool = essayPool();
  $('#eq').innerHTML = pool.map(([e, i]) => `<option value="${i}">${esc(e.subject || '통합과학')} · ${F[e.field]} · ${esc(e.code)} ${esc(stdName(e.code) || unitName(e))}</option>`).join('') || '<option value="">이 과목 서술형은 준비 중입니다</option>';
  drawEssay();
}
const unitName = c => { const u = unitsOf(c.subject || '통합과학').find(u => c.code.startsWith(u[0])); return u ? u[1] : ''; };
const blankFb = '<h3>첨삭 결과</h3><p class="mute">답안을 쓰고 채점 버튼을 누르면 여기에 결과가 나옵니다.</p>';
function drawEssay() { const e = ES[$('#eq').value === '' ? -1 : +$('#eq').value]; ['#ego', '#eai', '#emodel'].forEach(x => $(x).disabled = !e); if (!e) { $('#etag').textContent = ''; $('#eprompt').textContent = '이 과목의 서술형 문항을 준비하고 있습니다. 다른 과목을 골라 보세요.'; $('#efb').innerHTML = blankFb; return; } $('#etag').textContent = `${F[e.field]} · ${e.code}`; $('#etag').className = 'chip f-' + e.field; $('#eprompt').textContent = e.question; $('#ea').value = ''; $('#ecount').textContent = ''; $('#efb').innerHTML = blankFb; }
$('#eq').onchange = drawEssay;
$('#ea').addEventListener('input', () => { $('#ecount').textContent = `${$('#ea').value.length}/1200자`; });
const tooShort = a => a.trim().length < 10;
$('#ego').onclick = () => {
  const e = ES[+$('#eq').value], a = $('#ea').value;
  if (tooShort(a)) { $('#efb').innerHTML = '<h3>첨삭 결과</h3><p>답안이 너무 짧아요. 두세 문장으로 써 보세요.</p>'; return; }
  const hits = e.rubric.map(r => r[1].some(k => a.includes(k))), n = hits.filter(Boolean).length, sc = Math.round(n / e.rubric.length * 10);
  $('#efb').innerHTML = `<h3>기준표 채점</h3><div class="gauge"><b>${sc}</b><span class="mute">/ 10점 (채점 요소 ${n}/${e.rubric.length})</span></div><ul class="crit">${e.rubric.map((r, i) => `<li class="${hits[i] ? 'hit' : ''}"><span>${hits[i] ? '✓' : '✗'}</span><span><b>${esc(r[0])}</b><br>${hits[i] ? '답안에 들어 있어요.' : esc(r[2])}</span></li>`).join('')}</ul><p class="mute" style="font-size:13px;margin:12px 0 0">핵심어가 들어갔는지만 봅니다. 문장 논리까지 보려면 AI 첨삭을 쓰세요.</p>`;
};
$('#eai').onclick = async () => {
  const e = ES[+$('#eq').value], a = $('#ea').value;
  if (tooShort(a)) { $('#efb').innerHTML = '<h3>AI 첨삭</h3><p>답안이 너무 짧아요. 두세 문장으로 써 보세요.</p>'; return; }
  $('#efb').innerHTML = '<h3>AI 첨삭</h3><p><span class="spin"></span>답안을 읽고 있어요…</p>'; $('#eai').disabled = true;
  try {
    const r = await callAI({ task: 'essay', question: e.question, rubric: e.rubric.map(x => ({ name: x[0], keywords: x[1] })), model: e.model, answer: a });
    $('#efb').innerHTML = `<h3><span class="ai">AI</span> 첨삭</h3><div class="gauge"><b>${esc(r.score)}</b><span class="mute">/ 10점</span></div>
      <ul class="crit">${(r.criteria || []).map(c => `<li class="${c.met ? 'hit' : ''}"><span>${c.met ? '✓' : '✗'}</span><span><b>${esc(c.name)}</b><br>${esc(c.comment)}</span></li>`).join('')}</ul>
      ${r.overall ? `<p style="margin:14px 0 0">${esc(r.overall)}</p>` : ''}${r.improved ? `<div class="deep" style="margin-top:14px"><b>이렇게 고쳐 써 보세요</b><br>${esc(r.improved)}</div>` : ''}
      <p class="mute" style="font-size:13px;margin:12px 0 0">AI 첨삭은 틀릴 수 있습니다. 채점 기준과 모범 답안도 함께 확인하세요.${r.remaining != null ? ` 오늘 남은 AI 사용: ${esc(r.remaining)}회` : ''}</p>`;
  } catch (err) { $('#efb').innerHTML = `<h3>AI 첨삭</h3><p class="warn">${esc(err.message)}</p>`; }
  $('#eai').disabled = false;
};
$('#emodel').onclick = () => { const e = ES[+$('#eq').value]; $('#efb').insertAdjacentHTML('beforeend', `<div class="deep" style="margin-top:14px"><b>모범 답안</b><br>${esc(e.model)}</div>`); };

/* ================= 기출 ================= */
function drawExamList() {
  const list = EX.filter(x => (x.track || '수능') === track && (track === '수능' || x.subject === nSubj));
  $('#exam').innerHTML = list.map(x => `<option value="${esc(x.id)}">${esc(x.name)}</option>`).join('') || '<option value="">이 과목 기출 유형은 준비 중입니다</option>';
  pSel = 1; drawPast();
}
const STATUS = { ready: '해설 공개', working: '해설 작업 중', planned: '예정' };
let pSel = 1;
function drawPast() {
  const ex = EX.find(x => x.id === $('#exam').value); if (!ex) { $('#exst').textContent = ''; $('#g25').innerHTML = ''; $('#sol').innerHTML = '<p class="mute">이 과목의 기출 유형 분석을 준비하고 있습니다.</p>'; return; }
  $('#exst').textContent = STATUS[ex.status] || '';
  const items = PA.filter(p => p.exam === ex.id), has = n => items.find(p => p.no === n);
  if (!ex.count) { $('#g25').innerHTML = ''; $('#sol').innerHTML = '<p class="mute">아직 해설을 준비하지 않은 시험입니다.</p>'; return; }
  if (pSel > ex.count) pSel = 1;
  $('#g25').innerHTML = Array.from({ length: ex.count }, (_, i) => i + 1).map(n => `<button type="button" data-n="${n}" class="${has(n) ? 'has' : ''}" aria-current="${n === pSel}" aria-label="${n}번">${n}</button>`).join('');
  const p = has(pSel);
  const lab = (ex.track || '수능') === '내신' ? `유형 ${p ? p.no : pSel}` : `${p ? p.no : pSel}번`;
  $('#sol').innerHTML = p ? `<div class="row" style="justify-content:space-between"><h3 style="margin:0">${esc(ex.name)} · ${lab}</h3>${p.sample ? '<span class="chip">견본 해설</span>' : ''}</div><dl style="margin-top:16px"><dt>유형</dt><dd>${esc(p.type)}</dd><dt>성취기준</dt><dd>${esc(p.codes)}</dd><dt>핵심 개념</dt><dd>${linkify(p.key, '', new Set())}</dd><dt>구조 요약</dt><dd>${linkify(p.summary, '', new Set())}</dd><dt>함정 보기</dt><dd>${esc(p.trap)}</dd><dt>체감 난이도</dt><dd>${esc(p.level)}</dd></dl>`
    : `<h3>${lab}</h3><p class="mute">아직 해설이 없습니다.</p>`;
}
$('#exam').onchange = () => { pSel = 1; drawPast(); };
$('#g25').addEventListener('click', e => { const b = e.target.closest('button[data-n]'); if (b) { pSel = +b.dataset.n; drawPast(); } });

/* ================= 문제 생성기 ================= */
$('#gtype').innerHTML = GEN.map((g, i) => `<option value="${i}">${esc(g.name)}</option>`).join('');
$('#gcon').innerHTML = C.map(c => `<option value="${c.id}">${F[c.field]} · ${esc(c.term)}</option>`).join('');
let gMode = 'tpl', gCur = null;
function setGenMode(m) { gMode = m; $('#gtT').setAttribute('aria-selected', m === 'tpl'); $('#gtA').setAttribute('aria-selected', m === 'ai'); $('#gTpl').style.display = m === 'tpl' ? '' : 'none'; $('#gAi').style.display = m === 'ai' ? 'grid' : 'none'; }
$('#gtT').onclick = () => setGenMode('tpl'); $('#gtA').onclick = () => setGenMode('ai');
function showQ(label, p, conceptId) {
  gCur = p; const c = byId(conceptId);
  $('#gq').className = 'gq';
  $('#gq').innerHTML = `<span class="chip">${label}</span><p style="font-size:18px;font-weight:500;margin:12px 0 0">${esc(p.q)}</p>${p.data ? `<div class="data">${esc(p.data)}</div>` : ''}<div class="opts">${p.options.map((o, j) => `<button type="button" data-o="${j}">${'①②③④⑤'[j]} ${esc(o)}</button>`).join('')}</div><div class="exp" aria-live="polite"><b>해설</b> ${esc(p.explain)}${c ? ` <a class="lk" href="#c-${c.id}">${esc(c.term)} 개념 보기</a>` : ''}</div>`;
}
async function makeQ() {
  const lv = +$('#glv').value, lvName = $('#glv').selectedOptions[0].text;
  if (gMode === 'tpl') { const g = GEN[+$('#gtype').value]; if (g) showQ(`${esc(g.name)} · ${lvName}`, g.make(lv), g.concept); return; }
  const c = byId($('#gcon').value), kind = $('#gkind').value;
  $('#gq').className = 'gq'; $('#gq').innerHTML = '<p><span class="spin"></span>문제를 만들고 있어요…</p>';
  try {
    const r = await callAI({ task: 'generate', concept: { term: c.term, def: c.def, points: c.points, code: c.code, deep: c.deep || '' }, kind, level: lvName });
    if (!r || !Array.isArray(r.options) || typeof r.answer !== 'number') throw new Error('AI가 만든 문제 형식이 올바르지 않습니다. 다시 시도하세요.');
    showQ(`<span class="ai">AI</span> ${esc(c.term)} · ${esc(kind)} · ${lvName}`, { q: r.question, data: r.data, options: r.options, answer: r.answer, explain: r.explain }, c.id);
    if (r.remaining != null) $('#gnote').textContent = `오늘 남은 AI 사용: ${r.remaining}회`;
  } catch (err) { $('#gq').innerHTML = `<p class="warn">${esc(err.message)}</p>`; }
}
$('#gform').addEventListener('submit', e => { e.preventDefault(); makeQ(); });
$('#gq').addEventListener('click', e => { const b = e.target.closest('button[data-o]'); if (!b || !gCur) return; $('#gq').querySelectorAll('button[data-o]').forEach((x, j) => { x.classList.remove('ok', 'no'); if (j === gCur.answer) x.classList.add('ok'); }); if (+b.dataset.o !== gCur.answer) b.classList.add('no'); $('#gq').classList.add('done'); });

/* ================= 출제 범위 ================= */
$('#scopeg').innerHTML = ['물', '화', '생', '지', '공'].map(f => `<div class="sb ${f}"><h3 class="f-${f}">${{ 물: '물리', 화: '화학', 생: '생명과학', 지: '지구과학', 공: '공통 (측정·정보·미래 사회)' }[f]}</h3><ul>${STD.filter(s => s.field === f).map(s => { const cs = C.filter(c => c.code === s.code); return `<li><code>${esc(s.code)}</code><span>${esc(s.title)} <a class="scope-figure-link" href="#f-${s.code}">그림</a><span class="from">← ${esc(s.from)}</span>${cs.length ? `<span class="back" style="margin-top:4px">${cs.map(c => `<a href="#c-${c.id}" style="min-height:32px;font-size:13px">${esc(c.term)}</a>`).join('')}</span>` : ''}</span></li>`; }).join('')}</ul></div>`).join('');

$('#allsubj').innerHTML = uniq(SUBJ.map(s => s.group || '')).map(g => SUBJ.filter(s => (s.group || '') === g).map(s => {
  const cs = C.filter(c => c.subject === s.name);
  return `<div class="sb ${s.field === '공' ? '공' : s.field}" style="border-top-color:var(--${{ 물: 'phy', 화: 'che', 생: 'bio', 지: 'ear', 실: 'lab' }[s.field] || 'com'})"><span class="chip">${esc(g)}</span><h3 style="margin-top:8px">${esc(s.name)}</h3><ul>${(s.units || []).map(([p, n]) => { const k = cs.filter(c => c.code.startsWith(p)).length; return `<li><code>${esc(p)}</code><span><a href="#home" data-open="${esc(s.name)}" style="color:var(--ink)">${esc(n)}</a><span class="from">개념 ${k}개</span></span></li>`; }).join('')}</ul></div>`;
}).join('')).join('');
$('#allsubj').addEventListener('click', e => { const a = e.target.closest('a[data-open]'); if (a) { subj = a.dataset.open; drawSubj(); } });

/* ================= 강조색 스펙트럼, 라이트/다크 ================= */
function setHue(h) { document.documentElement.style.setProperty('--h', h); $('#hue').value = h; try { localStorage.setItem('1q25-hue', h); } catch (e) { } }
$('#hue').addEventListener('input', e => setHue(e.target.value));
document.querySelector('.pre').addEventListener('click', e => { const b = e.target.closest('button[data-h]'); if (b) setHue(b.dataset.h); });
try { const h = localStorage.getItem('1q25-hue'); if (h) setHue(h); } catch (e) { }
const THEMES = ['system', 'light', 'dark'], THEME_NAME = { system: '기기 설정 따라가기', light: '라이트', dark: '다크' };
const ICON = {
  system: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 0 0 16z" fill="currentColor"/></svg>',
  light: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/></svg>',
  dark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>'
};
let theme = 'system'; try { theme = localStorage.getItem('1q25-theme') || 'system'; } catch (e) { }
function applyTheme() {
  const r = document.documentElement; if (theme === 'system') delete r.dataset.theme; else r.dataset.theme = theme;
  const b = $('#themeBtn'); b.innerHTML = ICON[theme]; b.title = `화면: ${THEME_NAME[theme]} (누르면 바뀜)`; b.setAttribute('aria-label', b.title);
}
$('#themeBtn').onclick = () => { theme = THEMES[(THEMES.indexOf(theme) + 1) % 3]; try { localStorage.setItem('1q25-theme', theme); } catch (e) { } applyTheme(); };
applyTheme();

/* ================= 수능 / 내신 ================= */
let track = '수능'; try { track = localStorage.getItem('1q25-track') || '수능'; } catch (e) { }
let nSubj = '통합과학', nUnit = '';
const TNOTE = { 수능: '수능은 통합과학1·2 한 과목입니다. 영역(물·화·생·지)별로 골라 연습하세요.', 내신: '학교 시험 대비입니다. 지금 듣는 과목을 골라 연습하세요.' };
const subjSel = id => `<label class="sr" for="${id}">과목</label><select class="sel" id="${id}" data-role="subj">${SUBJ.filter(s => s.ready).map(s => `<option${s.name === nSubj ? ' selected' : ''}>${esc(s.name)}</option>`).join('')}</select>`;
function drawTrack() {
  document.querySelectorAll('.track button').forEach(b => b.setAttribute('aria-pressed', b.dataset.track === track));
  document.querySelectorAll('[data-tnote]').forEach(p => p.textContent = TNOTE[track]);
  const on = track === '내신';
  $('#cpick').innerHTML = on ? subjSel('cps') + `<label class="sr" for="cpu">단원</label><select class="sel" id="cpu" data-role="unit"><option value="">전체 단원</option>${unitsOf(nSubj).map(u => `<option value="${esc(u[0])}"${u[0] === nUnit ? ' selected' : ''}>${esc(u[1])}</option>`).join('')}</select>` : '';
  $('#epick').innerHTML = on ? subjSel('eps') : '';
  $('#ppick').innerHTML = on ? subjSel('pps') : '';
}
function refreshTrack() { cF = '전체'; cCur = null; drawTrack(); if (viewNow() === 'cloze') nextCloze(); drawEssayList(); drawExamList(); }
document.querySelectorAll('.track').forEach(t => t.addEventListener('click', e => { const b = e.target.closest('button[data-track]'); if (!b) return; track = b.dataset.track; try { localStorage.setItem('1q25-track', track); } catch (e) { } refreshTrack(); }));
document.addEventListener('change', e => {
  const t = e.target;
  if (t.dataset.role === 'subj') { nSubj = t.value; nUnit = ''; refreshTrack(); }
  if (t.dataset.role === 'unit') { nUnit = t.value; cCur = null; nextCloze(); }
});
const viewNow = () => (views.find(x => !x.hidden) || {}).dataset?.view;

/* ================= 라우팅 ================= */
const views = [...document.querySelectorAll('.view')];
const dictView = views.find(view => view.dataset.view === 'dict');
const compactLayout = matchMedia('(max-width: 800px)');
const navToggle = $('#navToggle'), mainNav = $('#mainNav');
const menuOpen = () => navToggle.getAttribute('aria-expanded') === 'true';
const closeMenu = () => navToggle.setAttribute('aria-expanded', 'false');
navToggle.onclick = () => navToggle.setAttribute('aria-expanded', String(!menuOpen()));
navToggle.parentElement.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || !menuOpen()) return;
  closeMenu();
  navToggle.focus();
});
mainNav.addEventListener('click', event => {
  if (event.target.closest('a')?.hash !== location.hash || !menuOpen()) return;
  closeMenu();
  navToggle.focus();
});
compactLayout.addEventListener?.('change', closeMenu);

function route(event) {
  const h = (location.hash || '#home').slice(1);
  const id = h.startsWith('c-') ? h.slice(2) : null;
  const figureCode = h.startsWith('f-') ? h.slice(2) : '';
  const v = id !== null ? 'dict' : figureCode ? 'figures' : views.some(view => view.dataset.view === h) ? h : 'home';
  const reading = id !== null && Boolean(byId(id));

  document.title = BRAND + ' 통합과학';
  closeMenu();
  dictView.classList.toggle('is-reading', reading);
  views.forEach(view => view.hidden = view.dataset.view !== v);

  if (id !== null) drawEntry(id);
  else if (v === 'dict') { drawList(); if (!cur) drawEntry(null); }
  if (v === 'home' || v === 'me') { drawMap(); drawSide(); drawKw(); }
  if (v === 'cloze' && (!cCur || czOne || cF === '오답')) nextCloze();
  if (v === 'gen' && !gCur) makeQ();
  if (v === 'figures') drawFigureGallery(figureCode || currentFigure);
  mainNav.querySelectorAll('a').forEach(a => {
    if (a.hash === '#' + v) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  if (event?.type === 'hashchange' && compactLayout.matches) {
    const heading = views.find(view => !view.hidden).querySelector(reading ? '.dview h2' : 'h1');
    if (heading) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
  }
  window.scrollTo(0, 0);
}
function redraw() { drawMap(); drawSide(); drawKw(); if (cur && location.hash.startsWith('#c-')) drawEntry(cur); }
window.addEventListener('hashchange', route);
drawRecentUpdates(); drawSubj(); drawList(); drawTrack(); drawEssayList(); drawExamList(); setGenMode('tpl'); drawAiState(); route(); initAuth();
}

// 확대·축소형 규모 비교. mountScale(요소, 부품 SVG 묶음). 설명: figures/README.md
function mountScale(root, PARTS) {
  // id, 이름, 크기(m), 표기, 다른 단위, 무엇의 길이, 그림 폭·높이(실제 크기에 해당하는 변=100), 재는 방향, 세는 말
  const D = [
    ['atom', '원자', 1e-10, '10^-10', '0.1 nm', '지름', 100, 100, 'h', '개'],
    ['water', '물 분자', 3e-10, '3×10^-10', '0.3 nm', '크기', 100, 78, 'h', '개'],
    ['dna', 'DNA', 2e-9, '2×10^-9', '2 nm', '굵기', 100, 290, 'h', '개'],
    ['virus', '바이러스', 1e-7, '10^-7', '100 nm', '지름', 100, 100, 'h', '개'],
    ['rbc', '적혈구', 7.5e-6, '7.5×10^-6', '7.5 μm', '지름', 100, 57, 'h', '개'],
    ['hair', '머리카락', 8e-5, '8×10^-5', '0.08 mm', '굵기', 100, 250, 'h', '개'],
    ['ant', '개미', 5e-3, '5×10^-3', '5 mm', '몸길이', 142, 100, 'h', '마리'],
    ['person', '사람', 1.7, '1.7', '170 cm', '키', 56, 101, 'v', '명'],
    ['tree', '나무', 10, '10', '', '높이', 88, 100, 'v', '그루'],
    ['everest', '에베레스트산', 8849, '8849', '약 8.8 km', '높이', 262, 100, 'v', '개'],
    ['earth', '지구', 1.27e7, '1.27×10^7', '약 1만 2700 km', '지름', 100, 100, 'h', '개'],
    ['sun', '태양', 1.39e9, '1.39×10^9', '약 139만 km', '지름', 170, 157, 'h', '개'],
    ['au', '태양과 지구 사이', 1.5e11, '1.5×10^11', '약 1억 5000만 km', '거리', 104, 12, 'h', ''],
    ['solar', '해왕성 궤도', 9e12, '9×10^12', '약 90억 km', '지름', 100, 38, 'h', ''],
    ['nstar', '태양과 가장 가까운 별 사이', 4e16, '4×10^16', '약 4.2광년', '거리', 106, 20, 'h', ''],
    ['galaxy', '우리은하', 1e21, '10^21', '약 10만 광년', '지름', 100, 52, 'h', '개'],
  ].map(a => ({ id: a[0], name: a[1], m: a[2], num: a[3], alt: a[4], what: a[5], w: a[6], h: a[7], dir: a[8], cnt: a[9], e: Math.log10(a[2]) }));
  const N = D.length, E0 = -10.6, E1 = 21.6, SVG = 'http://www.w3.org/2000/svg';
  let x = 0; for (const o of D) { const u = o.m / 100, gap = .24 * Math.max(o.w, .5 * o.h) * u; o.x = x + gap + o.w * u / 2; x = o.x + o.w * u / 2; }
  const sup = s => String(s).replace(/10\^(-?\d+)/g, (_, n) => `10<sup>${n.replace('-', '−')}</sup>`);
  const tsp = s => String(s).replace(/10\^(-?\d+)(.*)/, (_, n, r) => `10<tspan dy="-.36em" font-size="70%">${n.replace('-', '−')}</tspan><tspan dy=".25em">${r}</tspan>`);
  const bat = s => { const c = s.charCodeAt(s.length - 1) - 0xAC00; return c >= 0 && c < 11172 ? c % 28 > 0 : /[AN]$/.test(s) ? false : false; };
  const jo = (s, a, b) => s + (bat(s) ? a : b);
  const kor = v => { const r = Number(v.toPrecision(2)); if (r < 10) return String(r < 3 ? r : Math.round(r)); if (r < 1e4) return r.toLocaleString('en-US'); for (const [u, k] of [[1e4, '만'], [1e8, '억'], [1e12, '조'], [1e16, '경']]) if (r < u * 1e4) { const a = Math.floor(r / u + 1e-9), lo = Math.round((r - a * u) / (u / 1e4)); return a.toLocaleString('en-US') + k + ' ' + (lo ? lo + { 만: '', 억: '만 ', 조: '억 ', 경: '조 ' }[k] : ''); } const n = Math.floor(Math.log10(r) + 1e-9), a = Number((r / 10 ** n).toPrecision(2)); return (a === 1 ? '' : a + '×') + `10^${n}`; };
  const sci = v => { const n = Math.floor(Math.log10(v) + 1e-9), a = Number((v / 10 ** n).toPrecision(2)); return n < 1 ? String(Number(v.toPrecision(2))) : (a === 1 ? '' : a + '×') + `10^${n}`; };

  const still = matchMedia('(prefers-reduced-motion: reduce)');
  root.innerHTML = `<div class="sc-stage" tabindex="0" role="group" aria-label="규모 비교 화면. 좌우 화살표 키로 이동"><svg></svg></div>
  <div class="sc-ctl"><button class="sc-prev" type="button">더 작게</button><button class="sc-play" type="button">재생</button><button class="sc-next" type="button">더 크게</button></div>
  <div class="sc-axis"><input id="sc-range" type="range" min="${E0}" max="${E1}" step="0.01" aria-label="길이의 규모"><div class="sc-ticks"></div></div>
  <div class="sc-chips" role="group" aria-label="대상 고르기">${D.map((o, i) => `<button type="button" data-i="${i}">${o.id === 'au' ? '태양~지구 거리' : o.id === 'nstar' ? '가장 가까운 별' : o.name}</button>`).join('')}</div>
  <div class="sc-cmp"><label>비교 기준 <select id="sc-base">${D.map((o, i) => `<option value="${i}">${o.name}${o.cnt ? '' : ' ' + o.what}</option>`).join('')}</select></label><p class="sc-big" aria-live="polite"></p><p class="sc-calc"></p></div>`;
  const $ = s => root.querySelector(s), stage = $('.sc-stage'), svg = $('svg'), range = $('#sc-range'), base = $('#sc-base');
  $('.sc-ticks').innerHTML = [-10, -5, 0, 5, 10, 15, 20].map(e => `<span style="left:${(e - E0) / (E1 - E0) * 100}%">${sup('10^' + e)}${e === 20 ? ' m' : ''}</span>`).join('') + D.map(o => `<i style="left:${(o.e - E0) / (E1 - E0) * 100}%"></i>`).join('');
  const el = (t, a, p = svg) => { const n = document.createElementNS(SVG, t); for (const k in a) n.setAttribute(k, a[k]); p.append(n); return n; };
  svg.innerHTML = '<defs><linearGradient id="scbg" x2="0" y2="1"><stop offset="0"/><stop offset="1"/></linearGradient></defs>';
  const [g0, g1] = svg.querySelectorAll('stop'), bg = el('rect', { fill: 'url(#scbg)' }), dustG = el('g', {}), ground = el('rect', { fill: '#cfdcb4' }), baseL = el('line', { 'stroke-width': 1 });
  let sd = 9; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647;
  const dust = Array.from({ length: 60 }, () => ({ a: rnd() * Math.PI * 2, p: rnd() * 7, r: .6 + rnd() * 1.3, n: el('circle', {}, dustG) }));
  for (const o of D) { o.g = el('g', {}); o.g.innerHTML = PARTS[o.id]; o.lab = el('text', { 'text-anchor': 'middle', class: 'sc-lab' }); o.lab.innerHTML = `<tspan class="n">${o.name}${o.cnt ? '' : ' ' + o.what}</tspan>`; }
  const dimG = el('g', {}), pin = el('g', { class: 'sc-pin' }), hud = el('g', { class: 'sc-hud' });
  let W = 0, H = 0, by = 0, by0 = 0, t = 7, anim = 0, playing = false, timer = 0;
  const BG = [[-10, '#f4f0fd', '#ddd2f4'], [-7, '#f6ecf6', '#ead2e4'], [-5, '#fdf1ee', '#f6d9d1'], [-2.6, '#f3f7ea', '#dfeacb'], [.3, '#e6f4fc', '#c3e2f3'], [3.9, '#d3e8f8', '#93c3e8'], [5.6, '#5f8fc4', '#2f558f'], [7, '#0d1733', '#1a2a57'], [9, '#0a1128', '#131d40'], [21, '#090e22', '#141a3c']];
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), mix = (a, b, u) => { a = hex(a); b = hex(b); return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * u))})`; };
  const lerp = (a, b, u) => a + (b - a) * u, cl = (v, a, b) => Math.min(b, Math.max(a, v));
  function size() {
    W = stage.clientWidth; H = Math.round(cl(W * .6, 330, 480)); by = by0 = H - 62; svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.style.height = H + 'px';
    for (const a of [bg]) { a.setAttribute('width', W); a.setAttribute('height', H); } ground.setAttribute('y', by); ground.setAttribute('width', W); ground.setAttribute('height', 62);
    baseL.setAttribute('x2', W); baseL.setAttribute('y1', by); baseL.setAttribute('y2', by);
    for (const o of D) { o.u = Math.min((by - 88) / o.h, W * (o.w > 200 ? .72 : .5) / o.w); o.k = o.u * 100 / o.m; o.lk = Math.log10(o.k); o.T = W * (o.w > 200 ? .56 : .57); o.c = o.x * o.k - o.T; o.lift = o.e > 10 ? Math.max(0, (by - 88 - o.h * o.u) * .42) : 0; }
    draw();
  }
  const eOf = t => { const i = cl(Math.floor(t), 0, N - 2); return lerp(D[i].e, D[i + 1].e, t - i); };
  const tOf = e => { if (e <= D[0].e) return 0; if (e >= D[N - 1].e) return N - 1; let i = 0; while (D[i + 1].e < e) i++; return i + (e - D[i].e) / (D[i + 1].e - D[i].e); };
  // 평가원식 치수 화살촉: 가늘고 길며 뒤가 오목하다
  const head = (x, y, a, c) => `<path transform="translate(${x} ${y}) rotate(${a})" d="M0 0Q-5 1.200 -9.200 2.900L-7.200 0L-9.200 -2.900Q-5 -1.200 0 0z" fill="${c}"/>`;
  function draw() {
    const i = cl(Math.floor(t), 0, N - 2), u = t - i, A = D[i], B = D[i + 1], lk = lerp(A.lk, B.lk, u), k = 10 ** lk, c = lerp(A.c, B.c, u), e = eOf(t), f = Math.round(t), F = D[f]; by = by0 - lerp(A.lift, B.lift, u);
    let q = 0; while (q < BG.length - 2 && BG[q + 1][0] < e) q++; const v = cl((e - BG[q][0]) / (BG[q + 1][0] - BG[q][0]), 0, 1);
    g0.setAttribute('stop-color', mix(BG[q][1], BG[q + 1][1], v)); g1.setAttribute('stop-color', mix(BG[q][2], BG[q + 1][2], v));
    const night = e > 5.2, ink = night ? '#fff' : '#1f2421'; svg.style.setProperty('--ink', ink); svg.style.setProperty('--halo', night ? '#101a3a' : '#fff');
    ground.setAttribute('opacity', cl(Math.min((e + 3.4) / .8, (5 - e) / .8), 0, 1)); baseL.setAttribute('stroke', ink); baseL.setAttribute('opacity', night ? cl((9 - e) / 2, 0, 1) * .3 : .8);
    for (const d of dust) { const m = (((d.p + lk * 1.3) % 7) + 7) % 7, r = 34 * 2 ** (m * .72); d.n.setAttribute('cx', W * .5 + Math.cos(d.a) * r); d.n.setAttribute('cy', by0 - 110 + Math.sin(d.a) * r * .7); d.n.setAttribute('r', d.r); d.n.setAttribute('opacity', Math.sin(Math.PI * m / 7) * (night ? .75 : .35)); d.n.setAttribute('fill', night ? '#fff' : '#7d8a94'); }
    const labs = []; let pinned = null;
    D.forEach((o, j) => {
      const s = k * o.m / 100, X = o.x * k - c, w = o.w * s, big = Math.max(o.w, o.h) * s, on = big > .35 && X + w / 2 > -W * .1 && X - w / 2 < W * 1.05 && s < 60; o.X = X; o.big = big;
      o.g.style.display = on ? '' : 'none'; if (on) o.g.setAttribute('transform', `translate(${X.toFixed(2)} ${by}) scale(${s.toPrecision(5)})`);
      if (big < 24 && j < t) pinned = o; o.lab.style.display = 'none'; if (on && big >= 24) labs.push(o);
    });
    const used = []; labs.sort((a, b) => (b === F) - (a === F) || Math.abs(a.X - F.T) - Math.abs(b.X - F.T));
    for (const o of labs) { const wd = o.lab._w || (o.lab.style.display = '', o.lab._w = o.lab.getComputedTextLength()), X = o === F ? cl(o.X, wd / 2 + 6, W - wd / 2 - 6) : o.X; if (X - wd / 2 < 2 || X + wd / 2 > W - 2 || used.some(p => Math.abs(p[0] - X) < (p[1] + wd) / 2 + 10)) { o.lab.style.display = 'none'; continue; } used.push([X, wd, o.m]); o.lab.style.display = ''; o.lab.setAttribute('x', X); o.lab.setAttribute('y', by + 26); o.lab.style.fontWeight = o === F ? 700 : 400; }
    // 점처럼 작아진 앞 대상
    pin.innerHTML = ''; if (pinned && !used.some(p => p[2] < pinned.m * 1e9 && p[2] > pinned.m && p[2] < F.m)) {
      const px = cl(pinned.X, 10, W - 10), nm = pinned.name + (pinned.cnt ? '' : ' ' + pinned.what), dot = pinned.big < 1, top = by - Math.max(pinned.h * k * pinned.m / 100, 2) - 5;
      pin.innerHTML = `<path d="M${px} ${top}l-4 -8h8z" fill="${ink}"/><text>${nm}</text>` + (dot ? '<text>점보다 작음</text>' : '');
      const T2 = [...pin.querySelectorAll('text')], wd = Math.max(...T2.map(n => n.getComputedTextLength())), X = cl(px + 6 - wd, 8, W); T2.forEach((n, j) => { n.setAttribute('x', X); n.setAttribute('y', top - 14 - (T2.length - 1 - j) * 18); });
    }
    // 치수선
    const near = cl(1 - Math.abs(t - f) * 5, 0, 1); dimG.setAttribute('opacity', near); dimG.innerHTML = ''; if (near) {
      const s = k * F.m / 100, L = 50 * s, X = F.X, tx = tsp(F.num + ' m'), ln = (a, b, c, d, w = 1) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${ink}" stroke-width="${w}"/>`;
      if (F.dir === 'h') { const y = by - F.h * s - 16; dimG.innerHTML = ln(X - L, y - 6, X - L, y + 9, .8) + ln(X + L, y - 6, X + L, y + 9, .8) + ln(X - L + 7, y, X + L - 7, y) + head(X - L, y, 180, ink) + head(X + L, y, 0, ink) + `<text class="sc-dim" x="${X}" y="${y - 12}" text-anchor="middle">${tx}</text>`; }
      else { const x = F.w > 200 ? X + 50 * s + 74 * s * .6 : X + F.w / 2 * s + 22, y = by - 100 * s; dimG.innerHTML = `<line x1="${X + (F.w > 200 ? 2 : F.w * .22 * s)}" y1="${y}" x2="${x + 6}" y2="${y}" stroke="${ink}" stroke-width=".9" stroke-dasharray="5 3.200"/>` + ln(x, y + 7, x, by - 7) + head(x, y, -90, ink) + head(x, by, 90, ink) + (x + 90 > W ? `<text class="sc-dim" x="${W - 10}" y="${y - 12}" text-anchor="end">${tx}</text>` : `<text class="sc-dim" x="${x + 9}" y="${(y + by) / 2 + (F.w > 200 ? -26 : 5)}">${tx}</text>`); }
    }
    // 축척 막대: 언제나 10의 거듭제곱 길이
    const n = Math.floor(Math.log10(W * .34 / k)), bw = 10 ** n * k, zone = e < -8.2 ? '미시 세계' : e > -3.2 ? '거시 세계' : '';
    hud.innerHTML = `<path d="M${W - 16 - bw} 22v7h${bw}v-7" fill="none" stroke="${ink}" stroke-width="1.200"/><text x="${W - 16}" y="48" text-anchor="end">${tsp('10^' + n + ' m')}</text>` + (zone ? `<text x="16" y="32" class="z">${zone}</text>` : '');
    if (document.activeElement !== range || !range._drag) range.value = e; range.setAttribute('aria-valuetext', `${F.name}, 약 ${F.num.replace(/10\^(-?\d+)/, '10의 $1제곱')} 미터`);
    if (draw.f !== f) { const first = draw.f == null; draw.f = f; root.querySelectorAll('.sc-chips button').forEach((b, j) => { b.setAttribute('aria-pressed', j === f); if (j === f) { const p = b.parentElement; p.scrollTo({ left: b.offsetLeft - p.clientWidth / 2 + b.offsetWidth / 2, behavior: first || still.matches ? 'auto' : 'smooth' }); } }); $('.sc-prev').disabled = f === 0; $('.sc-next').disabled = f === N - 1; cmp(); }
  }
  function cmp() {
    const F = D[draw.f], G = D[+base.value], nm = o => o.name + (o.cnt ? '' : ' ' + o.what);
    if (F === G) { $('.sc-big').innerHTML = `${nm(F)}${F.cnt ? '의 ' + F.what : ''}: 약 ${sup(F.num)} m`; $('.sc-calc').innerHTML = F.alt ? `단위를 바꾸면 ${F.alt.replace('약 ', '약 ')}` : ''; return; }
    const [S, B] = F.m > G.m ? [G, F] : [F, G], r = B.m / S.m, full = o => o.cnt ? `${o.name}의 ${o.what}` : `${o.name}${o.id === 'solar' ? '의' : '의'} ${o.what}`, K = sup(kor(r)).trim();
    $('.sc-big').innerHTML = S.cnt ? `${S.name} 약 ${K}${/[만억조경]$/.test(K) ? ' ' : ''}${S.cnt}${S.cnt.match(/[명]$/) ? '을' : S.cnt === '개' || S.cnt === '마리' || S.cnt === '그루' ? '를' : '을'} 한 줄로 이으면 ${jo(full(B), '과', '와')} 비슷하다.` : `${jo(full(B), '은', '는')} ${full(S)}의 약 ${K}${/[만억조경]$/.test(K) ? ' ' : ''}배이다.`;
    $('.sc-calc').innerHTML = `${sup(B.num)} m ÷ ${sup(S.num)} m ≒ ${sup(sci(r))}`;
  }
  function go(to, done) { cancelAnimationFrame(anim); to = cl(to, 0, N - 1); const from = t; if (still.matches || from === to) { t = to; draw(); done && done(); return; } const dec = Math.abs(eOf(to) - eOf(from)), T = cl(900 + dec * 260, 900, 4200), s = performance.now(); const ef = eOf(from), et = eOf(to);
    const st = n => { const a = cl((n - s) / T, 0, 1), z = a < .5 ? 4 * a ** 3 : 1 - (-2 * a + 2) ** 3 / 2; t = Math.abs(to - from) <= 1 ? lerp(from, to, z) : tOf(lerp(ef, et, z)); if (a === 1) t = to; draw(); a < 1 ? anim = requestAnimationFrame(st) : done && done(); }; anim = requestAnimationFrame(st); }
  function stop() { playing = false; clearTimeout(timer); cancelAnimationFrame(anim); $('.sc-play').textContent = '재생'; }
  function step() { if (!playing) return; if (!root.isConnected) return stop(); const n = Math.round(t); if (n >= N - 1) return stop(); timer = setTimeout(() => go(n + 1, step), 1300); }
  const jump = i => { stop(); go(i); };
  $('.sc-prev').onclick = () => jump(Math.ceil(t - .001) - 1); $('.sc-next').onclick = () => jump(Math.floor(t + .001) + 1);
  $('.sc-play').onclick = () => { if (playing) return stop(); playing = true; $('.sc-play').textContent = '멈춤'; if (t >= N - 1.01) go(0, step); else { const n = Math.round(t); Math.abs(t - n) > .01 ? go(n, step) : go(Math.min(n + 1, N - 1), step); } };
  $('.sc-chips').onclick = ev => { const b = ev.target.closest('button'); b && jump(+b.dataset.i); };
  let snapRangeOnChange = false;
  range.onpointerdown = ev => { if (ev.button === 0) snapRangeOnChange = true; };
  range.onkeydown = () => { snapRangeOnChange = false; };
  range.onpointercancel = () => { snapRangeOnChange = false; range._drag = false; };
  range.oninput = () => { stop(); range._drag = true; t = tOf(+range.value); draw(); };
  range.onchange = () => {
    range._drag = false;
    // pointerup 순서에 관계없이 change에서 포인터 조작을 확정한다.
    if (!snapRangeOnChange) return;
    snapRangeOnChange = false;
    const n = Math.round(t);
    if (Math.abs(eOf(t) - D[n].e) < .35) go(n);
  };
  base.value = 4; base.onchange = cmp;
  stage.onkeydown = ev => { if (ev.key === 'ArrowRight') { ev.preventDefault(); jump(Math.floor(t + .001) + 1); } if (ev.key === 'ArrowLeft') { ev.preventDefault(); jump(Math.ceil(t - .001) - 1); } };
  let d0 = null; stage.onpointerdown = ev => { stop(); d0 = { x: ev.clientX, e: eOf(t) }; stage.setPointerCapture(ev.pointerId); };
  stage.onpointermove = ev => { if (d0) { t = tOf(d0.e - (ev.clientX - d0.x) / W * 6); draw(); } }; stage.onpointerup = stage.onpointercancel = () => { if (d0) { d0 = null; const n = Math.round(t); if (Math.abs(eOf(t) - D[n].e) < .5) go(n); } };
  const ro = new ResizeObserver(() => { if (stage.clientWidth !== W) size(); }); ro.observe(stage); size(); document.fonts?.ready.then(() => { for (const o of D) o.lab._w = 0; draw(); });
  return { go: i => { t = i; draw(); }, D };
}

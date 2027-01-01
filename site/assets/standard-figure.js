/* 핵심 그림을 그리는 펜. 평가원 과학탐구 문제지의 선, 화살표, 글자 방식을 따른다(figures/standard-figures.md).
   화살촉은 기출 PDF에서 확인한 일러스트레이터 "화살표 3"의 모양 그대로다. */
const FIGURE_INK = '#1f2421';
const FIGURE_COLORS = {
  ink: FIGURE_INK, red: '#b23b3b', navy: '#2f6690', white: '#ffffff',
  gray: '#d9dcdb', dark: '#9aa19f', blue: '#cfe0ee', sea: '#a9c8e0', ochre: '#f3dcc0', sand: '#dcc3a1', soil: '#b99a78',
  green: '#c5dbb4', leaf: '#8fb57d', rose: '#eda295', pink: '#f6d9d3', lilac: '#d9d0e6', yellow: '#f4dd9a'
};
// 길이 12.139, 뒤쪽 홈이 끝에서 0.819 위치
const ARROW3 = 'M0 0C-2.047 -.45 -4.094 -.9 -6.141 -1.351L-12.016 -3.68L-12.139 -3.6L-9.947 0L-12.139 3.6L-12.016 3.68L-6.141 1.351C-4.094 .9 -2.047 .45 0 0Z';

function figurePen(context) {
  function paint(o, path) {
    context.save();
    context.beginPath();
    path();
    if (o.closed) context.closePath();
    if (o.alpha) context.globalAlpha = o.alpha;
    if (o.fill) {
      context.fillStyle = o.fill;
      context.fill(o.rule || 'nonzero');
    }
    if (o.stroke !== false) {
      context.strokeStyle = o.stroke || FIGURE_INK;
      context.lineWidth = o.width || 1.5;
      context.setLineDash(o.dash || []);
      context.stroke();
    }
    context.restore();
  }
  function head(x, y, angle, o) {
    const scale = (o.head || 13) / 12.139;
    context.save();
    context.translate(x, y);
    context.rotate(angle);
    context.scale(scale, scale);
    context.fillStyle = o.stroke || FIGURE_INK;
    context.fill(new Path2D(ARROW3));
    context.restore();
  }
  // 기출의 회색 단계를 색으로 바꾼다. 200이 바탕색, 255는 흰색, 0은 잉크색
  const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
  const tone = (gray, tint) => {
    if (!tint) return `rgb(${gray},${gray},${gray})`;
    const base = rgb(tint), to = gray > 200 ? [255, 255, 255] : [31, 36, 33], k = gray > 200 ? (gray - 200) / 55 : (200 - gray) / 200;
    return `rgb(${base.map((v, i) => Math.round(v + (to[i] - v) * k)).join()})`;
  };
  const back = o => (o.head || 13) * .8;

  const p = {
    ...FIGURE_COLORS,
    t(x, y, text, o = {}) {
      const size = o.size || 19, lines = String(text).split('\n'), gap = size * 1.25;
      context.save();
      context.font = '400 ' + size + 'px "Noto Sans", "Noto Sans KR", system-ui, sans-serif';
      context.textAlign = o.align || 'center';
      context.textBaseline = 'middle';
      lines.forEach((line, i) => {
        const top = y + (i - (lines.length - 1) / 2) * gap;
        if (o.halo) {
          context.lineWidth = 5;
          context.strokeStyle = o.halo === true ? '#fff' : o.halo;
          context.strokeText(line, x, top);
        }
        context.fillStyle = o.color || FIGURE_INK;
        context.fillText(line, x, top);
      });
      context.restore();
    },
    l(x1, y1, x2, y2, o = {}) { paint(o, () => { context.moveTo(x1, y1); context.lineTo(x2, y2); }); },
    // 이름표를 잇는 가는 지시선. 화살촉이 없다
    lead(...points) { p.poly(points, { width: 1 }); },
    a(x1, y1, x2, y2, o = {}) {
      const angle = Math.atan2(y2 - y1, x2 - x1), dx = Math.cos(angle) * back(o), dy = Math.sin(angle) * back(o);
      p.l(o.both ? x1 + dx : x1, o.both ? y1 + dy : y1, x2 - dx, y2 - dy, o);
      head(x2, y2, angle, o);
      if (o.both) head(x1, y1, angle + Math.PI, o);
    },
    // 굽은 화살표. 두 조절점은 베지에 곡선의 것
    ca(x1, y1, cx1, cy1, cx2, cy2, x2, y2, o = {}) {
      const angle = Math.atan2(y2 - cy2, x2 - cx2), ex = x2 - Math.cos(angle) * back(o), ey = y2 - Math.sin(angle) * back(o);
      paint(o, () => { context.moveTo(x1, y1); context.bezierCurveTo(cx1, cy1, cx2, cy2, ex, ey); });
      head(x2, y2, angle, o);
    },
    // 바람이나 흐름을 나타내는 굵은 화살표
    block(x1, y1, x2, y2, o = {}) {
      const length = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / length, uy = (y2 - y1) / length;
      const w = (o.size || 12) / 2, h = (o.size || 12) * 1.15, n = length - h;
      const at = (along, side) => [x1 + ux * along - uy * side, y1 + uy * along + ux * side];
      p.poly([at(0, -w), at(n, -w), at(n, -w * 2), at(length, 0), at(n, w * 2), at(n, w), at(0, w)], { width: 1.2, fill: FIGURE_COLORS.dark, ...o, closed: true });
    },
    r(x, y, w, h, o = {}) { paint(o, () => o.round ? context.roundRect(x, y, w, h, o.round) : context.rect(x, y, w, h)); },
    c(x, y, r, o = {}) { paint(o, () => context.arc(x, y, r, 0, 2 * Math.PI)); },
    arc(x, y, r, from, to, o = {}) { paint(o, () => context.arc(x, y, r, from, to)); },
    oval(x, y, rx, ry, o = {}) { paint(o, () => context.ellipse(x, y, rx, ry, o.turn || 0, 0, 2 * Math.PI)); },
    poly(points, o = {}) { paint(o, () => points.forEach(([x, y], i) => i ? context.lineTo(x, y) : context.moveTo(x, y))); },
    // 점들을 매끄럽게 지나는 곡선
    curve(points, o = {}) {
      const n = points.length, at = i => o.closed ? points[(i + n) % n] : points[Math.max(0, Math.min(n - 1, i))];
      paint(o, () => {
        context.moveTo(...points[0]);
        for (let i = 0; i < (o.closed ? n : n - 1); i++) {
          const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
          context.bezierCurveTo(b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6, c[0], c[1]);
        }
      });
    },
    // SVG 경로 문자열
    d(path, o = {}) {
      const shape = new Path2D(path);
      context.save();
      if (o.fill) { context.fillStyle = o.fill; context.fill(shape); }
      if (o.stroke !== false) {
        context.strokeStyle = o.stroke || FIGURE_INK;
        context.lineWidth = o.width || 1.5;
        context.setLineDash(o.dash || []);
        context.stroke(shape);
      }
      context.restore();
    },
    // 안쪽에서 옮기고 돌려 그리기
    at(x, y, draw, { scale = 1, turn = 0, alpha = 1 } = {}) {
      context.save();
      context.translate(x, y);
      context.rotate(turn);
      context.scale(scale, scale);
      context.globalAlpha *= alpha;
      draw();
      context.restore();
    },
    // 그림 아래에 붙는 (가), (나)
    name(x, y, text) { p.t(x, y, text, { size: 19 }); },
    tone,
    lin(x1, y1, x2, y2, ...colors) { const g = context.createLinearGradient(x1, y1, x2, y2); colors.forEach((c, i) => Array.isArray(c) ? g.addColorStop(c[0], c[1]) : g.addColorStop(i / (colors.length - 1), c)); return g; },
    rad(x, y, r, ...colors) { const g = context.createRadialGradient(x, y, 0, x, y, r); colors.forEach((c, i) => Array.isArray(c) ? g.addColorStop(c[0], c[1]) : g.addColorStop(i / (colors.length - 1), c)); return g; },
    width(text, size) { context.save(); context.font = '400 ' + size + 'px "Noto Sans", "Noto Sans KR", system-ui, sans-serif'; const w = context.measureText(text).width; context.restore(); return w; },
    /* 기출에서 따온 부품(parts.js). (x, y)는 아래쪽 가운데, w는 폭.
       tint는 바탕색 하나 또는 (조각 번호, 회색 값) => 색. only와 skip은 조각 번호 */
    part(name, x, y, w, { tint, flip, line = 1.4, halo, only, skip = [], alpha = 1, stroke, dark = FIGURE_INK, fills = {} } = {}) {
      const part = FIGURE_PARTS[name], k = w / part.w;
      context.save();
      context.translate(x - (flip ? -1 : 1) * w / 2, y - part.h * k);
      context.scale(flip ? -k : k, k);
      context.globalAlpha *= alpha;
      context.lineJoin = 'round'; context.lineCap = 'round';
      if (halo) { const shape = new Path2D(part.it[0][0]); context.strokeStyle = '#fff'; context.lineWidth = halo * 2 / k; context.stroke(shape); }
      part.it.forEach(([d, fill, gray, width], i) => {
        if (skip.includes(i) || (only && !only.includes(i))) return;
        const color = typeof tint === 'function' ? tint(i, fill) : tint;
        const ink = g => g > 60 ? tone(g, color) : dark;
        if (typeof d === 'object') { context.fillStyle = FIGURE_INK; context.beginPath(); for (let n = 0; n < d.dots.length; n += 2) { context.moveTo(d.dots[n] + d.r, d.dots[n + 1]); context.arc(d.dots[n], d.dots[n + 1], d.r, 0, 2 * Math.PI); } context.fill(); return; }
        const shape = new Path2D(d);
        if (fill !== null) {
          if (fills[i]) context.fillStyle = fills[i];
          else if (typeof fill === 'number') context.fillStyle = ink(fill);
          else { const q = fill.p, g = fill.k === 'l' ? context.createLinearGradient(...q) : context.createRadialGradient(q[0], q[1], 0, q[0], q[1], q[2]); for (const [at, v] of fill.s) g.addColorStop(at, tone(v, color)); context.fillStyle = g; }
          context.fill(shape, 'evenodd');
        }
        if (gray != null) { context.strokeStyle = stroke || FIGURE_INK; context.lineWidth = Math.max(.7, line * width) / k; context.stroke(shape); }
      });
      context.restore();
      return part.h * k;
    },
    // 2012 수능 생물Ⅱ 문항의 태양. r은 원반의 반지름
    sun(x, y, r, text) {
      const k = r / 143;
      context.save(); context.translate(x - 265 * k, y - 357 * k); context.scale(k, k);
      context.fillStyle = p.rad(265, 357, 290, [0, '#fff6c9'], [.55, '#fff3b8'], [.78, '#f6bd5e'], [1, '#e98a3c']);
      context.fill(new Path2D(FIGURE_PARTS.sun.it[0][0]));
      context.restore();
      p.c(x, y, r * 1.06, { fill: '#fff', stroke: false });
      p.c(x, y, r, { fill: p.rad(x - r * .25, y - r * .3, r * 1.3, '#fdeb9c', '#f6c552'), width: 1.2 });
      if (text) p.t(x, y + 1, text, { size: text === true ? 17 : 16 });
    },
    // 빛이 왼쪽 위에서 비치는 공
    ball(x, y, r, color, o = {}) { p.c(x, y, r, { width: 1.3, ...o, fill: p.rad(x - r * .35, y - r * .38, r * 1.45, [0, tone(248, color)], [.35, tone(215, color)], [.8, tone(185, color)], [1, tone(150, color)]) }); },
    // 뭉게구름. 아래쪽이 평평하고 어둡다
    cloud(x, y, w, { dark = '#9fb4c4', rain = 0 } = {}) {
      const s = w / 100;
      for (let i = 0; i < rain; i++) { const a = x - w * .28 + i * w * .56 / (rain - 1); p.l(a, y + 5 * s, a - 5 * s, y + 20 * s, { width: 1.2, stroke: p.navy }); }
      p.at(x, y, () => p.d('M-36 3C-50 3 -54 -14 -41 -19C-42 -33 -25 -39 -17 -31C-13 -47 11 -49 16 -35C26 -43 41 -34 37 -22C52 -21 53 2 37 3Z', { width: 1.3 / s, fill: p.lin(0, -45, 0, 4, '#ffffff', [.45, '#f3f7fa'], [1, dark]) }), { scale: s });
      p.at(x, y, () => { p.d('M-30 -17C-26 -24 -18 -24 -14 -19', { width: 1 / s }); p.d('M4 -24C10 -31 20 -29 22 -22', { width: 1 / s }); p.d('M-6 -9C0 -14 9 -13 12 -8', { width: 1 / s }); }, { scale: s });
    },
    /* 세로축 제목. 기출처럼 한 글자씩 쌓고(줄 간격 1.08배), 단위는 괄호째 가로로 그 아래 가운데에 둔다.
       right는 눈금 숫자의 왼쪽 끝, top은 글자의 위쪽 끝. middle을 주면 그 높이에 가운데를 맞춘다 */
    vertical(right, { text, unit = '', top, middle, size = 17 }) {
      const step = size * 1.08, chars = [...text], space = .45, rows = chars.reduce((n, c) => n + (c === ' ' ? space : 1), 0);
      const unitWidth = unit ? p.width(unit, size) : 0, column = Math.max(size, unitWidth), x = right - size * .45 - column / 2;
      const all = rows * step + (unit ? step * 1.18 : 0);
      let y = (middle != null ? middle - all / 2 : top) + step / 2;
      for (const c of chars) { if (c === ' ') { y += step * space; continue; } p.t(x, y, c, { size }); y += step; }
      if (unit) p.t(x, y + step * .18, unit, { size });
      return x - column / 2;
    },
    /* 그래프의 축. 세로축 제목은 눈금 숫자 왼쪽에, 가로축 제목은 눈금 숫자와 같은 줄의 축 끝에 둔다.
       xTicks와 yTicks는 [축에서의 거리, 글자]. frame이면 축 대신 네모 틀을 그리고 제목을 틀 가운데에 맞춘다 */
    axes(x, y, w, h, { xName = '', xAt, yName = '', yUnit = '', zero = true, xTicks = [], yTicks = [], frame, size = 17, tick = 0 } = {}) {
      if (frame) p.r(x, y - h, w, h, { width: 1.3 });
      else { p.a(x, y, x, y - h, { width: 1.3, head: 11 }); p.a(x, y, x + w, y, { width: 1.3, head: 11 }); }
      let widest = 0;
      for (const [at, text] of yTicks) { if (tick) p.l(x, y - at, x + tick, y - at, { width: 1 }); p.t(x - 7, y - at, text, { size, align: 'right' }); widest = Math.max(widest, p.width(text, size) + 7); }
      for (const [at, text] of xTicks) { if (tick) p.l(x + at, y, x + at, y - tick, { width: 1 }); p.t(x + at, y + 16, text, { size }); }
      if (zero) p.t(x - 7, y + 14, '0', { size, align: 'right' });
      if (yName) p.vertical(x - widest, { text: yName, unit: yUnit, size, ...(frame ? { middle: y - h / 2 } : { top: y - h }) });
      if (xName) frame ? p.t(x + w / 2, y + 16 + (xTicks.length ? size * 1.25 : 0), xName, { size }) : p.t(x + (xAt ?? w), y + 16, xName, { size });
    },
    // 모서리를 둥글린 꺾은 화살표
    route(points, o = {}) {
      const r = o.round ?? 14, n = points.length, [a, b] = [points[n - 2], points[n - 1]], angle = Math.atan2(b[1] - a[1], b[0] - a[0]);
      paint(o, () => { context.moveTo(...points[0]); for (let i = 1; i < n - 1; i++) context.arcTo(...points[i], ...points[i + 1], r); context.lineTo(b[0] - Math.cos(angle) * back(o), b[1] - Math.sin(angle) * back(o)); });
      head(b[0], b[1], angle, o);
    },
    // 대륙 지각을 나타내는 점. 경로 안에만 고르게 흩어 찍는다
    stipple(path, x0, y0, x1, y1, gap = 6, r = .85) {
      const shape = new Path2D(path);
      context.save(); context.clip(shape); context.fillStyle = FIGURE_INK; context.beginPath();
      let seed = 7; const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
      for (let y = y0; y < y1; y += gap) for (let x = x0; x < x1; x += gap) { const a = x + random() * gap * .9, b = y + random() * gap * .9; context.moveTo(a + r, b); context.arc(a, b, r, 0, 2 * Math.PI); }
      context.fill(); context.restore();
    },
    // 같은 길이라는 표시. 선분의 가운데에 짧은 빗금 두 줄을 긋는다
    equal(x1, y1, x2, y2, o = {}) {
      const angle = Math.atan2(y2 - y1, x2 - x1);
      if (o.line !== false) p.l(x1, y1, x2, y2, { width: 1.2 });
      p.at((x1 + x2) / 2, (y1 + y2) / 2, () => { for (const k of [-2.5, 2.5]) p.l(k - 2.5, 7, k + 2.5, -7, { width: 1.3 }); }, { turn: angle });
    },
    circleText(x, y, r, text, fill, size) {
      p.c(x, y, r, { fill, width: 1.3 });
      p.t(x, y + 1, text, { size: size || r * 1.1 });
    },
    // 평가원 문항의 자동차(experiment-art.js의 CAR_PATHS). (x, y)는 바퀴가 닿는 바닥의 가운데
    car(x, y, w) {
      const colors = { tire: '#4c5254', light: '#dfe5e7', body: '#86abc6', glass: '#f4f9fb', dark: '#3a4042', shade: '#c9d2d6' }, scale = w / 34.3;
      p.at(x, y, () => { for (const [fill, line, path] of CAR_PATHS) p.d(path, { fill: colors[fill], stroke: line ? FIGURE_INK : false, width: 1 / scale }); }, { scale });
    },
    // 눈금판과 바늘이 있는 계기. 바늘 각도는 -50~50
    meter(x, y, angle, unit, { w = 88, h = 70, zero = 0 } = {}) {
      p.r(x - w / 2, y - h / 2, w, h, { fill: '#fff', round: 6 });
      const cy = y + h * .33, r = h * .6, point = (d, a) => [x + d * Math.sin(a * Math.PI / 180), cy - d * Math.cos(a * Math.PI / 180)];
      p.arc(x, cy, r, -Math.PI / 2 - .87, -Math.PI / 2 + .87, { width: 1.2 });
      for (let a = -50; a <= 50; a += 10) p.l(...point(r, a), ...point(r - (a % 50 ? 4 : 7), a), { width: 1 });
      p.l(x, cy, ...point(r - 3, angle), { stroke: FIGURE_COLORS.red, width: 2 });
      p.c(x, cy, 3, { fill: FIGURE_COLORS.red, stroke: false });
      if (unit) p.t(x + w * .32, cy - 1, unit, { size: 15 });
    },
    /* 2021학년도 6월 모의평가 지구과학Ⅰ 문항의 비커. (x, y)는 밑면 가운데, h는 아가리까지의 높이, surface는 수면의 높이.
       inside는 액체 뒤쪽이 아니라 액체 속에 담긴 것을 그린다 */
    beaker(x, y, w, h, surface, color, inside) {
      const u = w / 676, l = x - w / 2, r = x + w / 2, g = 17 * u, top = y - h, yb = y - 128 * u, yw = y - surface;
      const X = v => x + (v - 420) * u, Y = v => top + (v - 152) * u;
      const body = p.lin(l, 0, r, 0, [0, tone(178, color)], [.28, tone(214, color)], [.5, tone(200, color)], [.85, tone(176, color)], [1, tone(205, color)]);
      paint({ fill: body, stroke: false }, () => { context.moveTo(l + g, yw); context.lineTo(l + g, yb); context.ellipse(x, yb, w / 2 - g, 112 * u, 0, Math.PI, 0, true); context.lineTo(r - g, yw); context.ellipse(x, yw, w / 2 - g, 76 * u, 0, 0, Math.PI); });
      paint({ stroke: '#fff', width: 1.6 }, () => context.ellipse(x, yb, w / 2 - g - 3, 104 * u, 0, 0, 2 * Math.PI));
      p.oval(x, yw, w / 2 - g, 76 * u, { fill: p.lin(0, yw - 76 * u, 0, yw + 76 * u, tone(212, color), tone(232, color)), stroke: false });
      paint({ stroke: '#fff', width: 1.6 }, () => context.ellipse(x, yw, w / 2 - g, 76 * u, 0, 0, Math.PI));
      if (inside) inside();
      paint({ width: 1.9 }, () => {
        context.moveTo(X(60), Y(196)); context.quadraticCurveTo(X(82), Y(214), l, Y(250)); context.lineTo(l, yb);
        context.ellipse(x, yb, w / 2, 128 * u, 0, Math.PI, 0, true);
        context.lineTo(r, Y(250)); context.quadraticCurveTo(X(758), Y(214), X(780), Y(196));
      });
      paint({ width: 1.9 }, () => {
        context.moveTo(X(175), Y(238)); context.bezierCurveTo(X(95), Y(222), X(40), Y(190), X(40), Y(152));
        context.ellipse(x, top, 380 * u, 113 * u, 0, Math.PI, 2 * Math.PI);
        context.bezierCurveTo(X(800), Y(215), X(640), Y(268), X(420), Y(268)); context.lineTo(X(345), Y(264));
        context.bezierCurveTo(X(300), Y(276), X(250), Y(298), X(210), Y(292)); context.bezierCurveTo(X(195), Y(270), X(190), Y(244), X(175), Y(238));
      });
      paint({ width: 1 }, () => { context.moveTo(X(232), Y(300)); context.lineTo(X(268), Y(350)); context.quadraticCurveTo(X(300), Y(352), X(326), Y(328)); });
    }
  };
  return p;
}

// 그림 하나를 화면에 넣는다. 상태가 여럿이면 단추로 바꾼다
function mountStandardFigure(host, spec) {
  host.innerHTML = '<figure class="standard-figure"><h3></h3><div class="std-figure-toolbar"></div><div class="std-figure-paper"><canvas role="img"></canvas></div><figcaption aria-live="polite"></figcaption></figure>';
  host.querySelector('h3').textContent = spec.title;
  const toolbar = host.querySelector('.std-figure-toolbar');
  const paper = host.querySelector('.std-figure-paper');
  const canvas = host.querySelector('canvas');
  const context = canvas.getContext('2d');
  const caption = host.querySelector('figcaption');
  const ratio = Math.min(Math.max(devicePixelRatio || 1, 1.5), 2);
  const height = spec.height || 280;
  canvas.width = 640 * ratio;
  canvas.height = height * ratio;

  const states = spec.states || [spec];
  const buttons = [];
  let current = 0;
  function display(i) {
    current = i;
    const state = states[i];
    const description = state.caption || spec.caption;
    caption.textContent = description;
    canvas.setAttribute('aria-label', spec.title + (state.label ? ' · ' + state.label : '') + '. ' + description);
    buttons.forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)));
    if (!context) return;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.lineJoin = 'round';
    context.fillStyle = '#fff';
    context.fillRect(0, 0, 640, height);
    state.draw(figurePen(context));
  }
  if (spec.states) states.forEach((state, i) => {
    const b = document.createElement('button');
    b.className = 'btn ghost';
    b.type = 'button';
    b.textContent = state.label;
    b.onclick = () => display(i);
    toolbar.append(b);
    buttons.push(b);
  });
  const zoom = document.createElement('button');
  zoom.type = 'button';
  zoom.className = 'btn ghost std-figure-zoom';
  zoom.textContent = '그림 확대';
  zoom.setAttribute('aria-pressed','false');
  zoom.onclick = () => {
    const enlarged = paper.classList.toggle('zoomed');
    zoom.textContent = enlarged ? '원래 크기' : '그림 확대';
    zoom.setAttribute('aria-pressed',String(enlarged));
    if (!enlarged) paper.scrollLeft = 0;
  };
  toolbar.append(zoom);
  display(0);
  // 사이트 글꼴이 늦게 오면 캔버스는 저절로 바뀌지 않으므로 다시 그린다
  const redraw = () => canvas.isConnected ? display(current) : document.fonts.removeEventListener('loadingdone', redraw);
  document.fonts?.addEventListener('loadingdone', redraw);
}

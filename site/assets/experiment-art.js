/* 가상 실험의 그림 도구. 평가원 과학탐구 문제지의 선, 화살표, 음영 방식을 따른다(figures/README.md).
   자동차는 평가원 문항의 그림을 따라 그렸고, 도르래와 수레는 문항의 생김새를 본떠 새로 그렸다. 출처는 figures/README.md에 있다. */
const CAR_PATHS = [
  ['dark', 0, 'M-14.80 -1.23L12.11 -1.23L12.11 -5.03L-14.80 -5.03Z'],
  ['tire', 1, 'M-9.61 -1.95C-9.61 -2.99 -10.45 -3.84 -11.50 -3.84C-12.54 -3.84 -13.38 -2.99 -13.38 -1.95C-13.38 -0.91 -12.54 -0.06 -11.50 -0.06C-10.45 -0.06 -9.61 -0.91 -9.61 -1.95Z'],
  ['tire', 1, 'M10.65 -1.95C10.65 -2.99 9.81 -3.84 8.77 -3.84C7.72 -3.84 6.88 -2.99 6.88 -1.95C6.88 -0.91 7.72 -0.06 8.77 -0.06C9.81 -0.06 10.65 -0.91 10.65 -1.95Z'],
  ['tire', 1, 'M10.47 -1.84C10.47 -2.89 9.62 -3.73 8.58 -3.73C7.54 -3.73 6.70 -2.89 6.70 -1.84C6.70 -0.80 7.54 0.05 8.58 0.05C9.62 0.05 10.47 -0.80 10.47 -1.84Z'],
  ['tire', 1, 'M-9.79 -1.84C-9.79 -2.89 -10.63 -3.73 -11.68 -3.73C-12.72 -3.73 -13.57 -2.89 -13.57 -1.84C-13.57 -0.80 -12.72 0.05 -11.68 0.05C-10.63 0.05 -9.79 -0.80 -9.79 -1.84Z'],
  ['light', 1, 'M9.71 -1.84C9.71 -2.47 9.21 -2.98 8.58 -2.98C7.96 -2.98 7.45 -2.47 7.45 -1.84C7.45 -1.22 7.96 -0.71 8.58 -0.71C9.21 -0.71 9.71 -1.22 9.71 -1.84Z'],
  ['light', 1, 'M-10.55 -1.84C-10.55 -2.47 -11.05 -2.98 -11.68 -2.98C-12.30 -2.98 -12.81 -2.47 -12.81 -1.84C-12.81 -1.22 -12.30 -0.71 -11.68 -0.71C-11.05 -0.71 -10.55 -1.22 -10.55 -1.84Z'],
  ['light', 1, 'M16.71 -8.74C16.71 -8.74 17.09 -8.64 17.12 -8.26C17.16 -7.87 15.04 -3.99 13.21 -1.74L12.44 -1.26L12.22 -1.62'],
  ['light', 1, 'M-17.19 -2.09L-16.57 -3.53L-16.57 -2.00Z'],
  ['light', 1, 'M10.87 -2.45C10.77 -1.78 10.52 -1.26 10.52 -1.26L12.44 -1.26C12.44 -1.26 12.54 -1.68 12.83 -2.06Z'],
  ['light', 1, 'M6.41 -2.45C6.41 -2.45 6.41 -1.58 6.64 -1.26L-9.77 -1.26C-9.77 -1.26 -9.51 -1.78 -9.42 -2.45Z'],
  ['glass', 1, 'M-16.22 -4.42C-16.27 -4.65 -16.70 -4.73 -16.95 -4.76L-16.94 -3.47L-16.03 -3.47C-16.03 -3.47 -16.16 -4.10 -16.22 -4.42Z'],
  ['body', 1, 'M16.83 -8.62C16.79 -9.06 16.68 -9.70 16.44 -9.92C16.12 -10.21 15.66 -10.21 15.34 -10.21C15.01 -10.21 9.09 -11.26 9.09 -11.26C9.09 -11.26 5.40 -13.72 3.57 -14.17C2.76 -14.38 -6.11 -14.26 -6.11 -14.26C-7.77 -13.68 -11.09 -11.31 -11.66 -10.57L-14.16 -10.57L-16.96 -5.83L-16.95 -4.76C-16.70 -4.73 -16.27 -4.65 -16.22 -4.42C-16.16 -4.10 -16.03 -3.47 -16.03 -3.47L-16.94 -3.47L-16.93 -1.87L-13.71 -1.87C-13.70 -3.02 -12.76 -3.95 -11.61 -3.95C-10.45 -3.95 -9.52 -3.02 -9.50 -1.87L6.51 -1.87C6.52 -3.02 7.46 -3.95 8.61 -3.95C9.77 -3.95 10.70 -3.02 10.71 -1.87L12.93 -2.16C14.32 -3.39 16.85 -8.37 16.85 -8.37C16.85 -8.37 16.84 -8.46 16.83 -8.62Z'],
  ['glass', 1, 'M13.38 -5.14C13.38 -5.59 13.23 -5.96 13.05 -5.96C12.87 -5.96 12.73 -5.59 12.73 -5.14C12.73 -4.69 12.87 -4.32 13.05 -4.32C13.23 -4.32 13.38 -4.69 13.38 -5.14Z'],
  ['glass', 1, 'M3.49 -13.84C3.49 -13.84 2.35 -11.54 0.88 -9.48C5.19 -7.36 4.23 -7.92 6.38 -6.54C6.38 -6.54 8.35 -8.90 8.96 -11.06C8.96 -11.06 5.40 -13.42 3.49 -13.84Z'],
  ['glass', 1, 'M-7.97 -8.82C-7.97 -8.82 -8.78 -8.29 -10.01 -5.84L-3.70 -5.84L-3.98 -9.02C-5.14 -9.00 -6.31 -8.94 -7.97 -8.82Z'],
  ['glass', 1, 'M5.71 -6.21C5.31 -6.85 1.02 -8.82 0.32 -8.92C-0.04 -8.98 -3.31 -9.05 -3.31 -9.03C-3.31 -9.02 -2.98 -5.84 -2.98 -5.84L5.79 -5.84C5.84 -6.00 5.71 -6.21 5.71 -6.21Z'],
  ['body', 1, 'M9.66 -10.74C13.01 -10.81 15.95 -10.45 15.95 -10.45C15.95 -10.45 16.32 -9.92 16.12 -8.94'],
  ['', 1, 'M13.05 -5.96C13.05 -5.96 9.25 -6.53 6.68 -6.37M0.43 -9.34C0.43 -9.34 -5.12 -9.69 -8.59 -9.34L-11.30 -5.83L-16.93 -5.83'],
  ['glass', 1, 'M-11.49 -6.09L-8.98 -9.33C-11.03 -8.32 -12.89 -6.59 -13.36 -6.13Z'],
  ['glass', 1, 'M-9.02 -9.58C-11.30 -8.68 -13.30 -6.71 -13.83 -6.15L-13.98 -6.15C-13.98 -6.15 -12.30 -9.48 -11.66 -10.21C-11.66 -10.21 -9.85 -12.18 -6.33 -13.94C-6.33 -13.94 -7.85 -12.11 -9.02 -9.58Z'],
  ['light', 1, 'M-17.18 -1.25L-13.73 -1.25L-13.73 -2.11L-17.18 -2.11Z'],
  ['', 1, 'M9.84 -9.86C9.84 -9.86 13.49 -8.98 15.55 -8.80M6.67 -5.88C6.67 -5.88 10.48 -4.33 13.05 -4.32M15.75 -9.96C15.75 -9.96 15.50 -9.26 15.55 -8.45C15.59 -7.94 14.21 -5.69 13.95 -5.46C13.70 -5.24 13.63 -5.88 13.18 -5.95'],
  ['dark', 0, 'M14.33 -4.41C14.46 -4.41 14.14 -5.30 14.14 -5.30L15.71 -8.00C15.71 -8.00 16.04 -7.10 15.91 -7.10L14.33 -4.41'],
  ['glass', 1, 'M16.41 -9.64C16.41 -10.09 16.27 -10.45 16.09 -10.45C15.91 -10.45 15.76 -10.09 15.76 -9.64C15.76 -9.19 15.91 -8.82 16.09 -8.82C16.27 -8.82 16.41 -9.19 16.41 -9.64Z'],
  ['dark', 0, 'M-2.63 -4.90L-1.53 -4.90L-1.53 -5.14L-2.63 -5.14Z'],
  ['dark', 0, 'M-9.94 -4.90L-8.84 -4.90L-8.84 -5.14L-9.94 -5.14Z'],
  ['', 1, 'M13.79 -5.14C13.79 -5.14 13.70 -3.96 12.93 -3.99C12.93 -3.99 12.44 -3.83 12.73 -2.49'],
  ['dark', 0, 'M12.48 -3.14L12.48 -3.42L10.33 -3.42C10.38 -3.35 10.43 -3.25 10.48 -3.14L12.48 -3.14'],
  ['dark', 0, 'M12.48 -2.69L12.48 -2.98L10.56 -2.98C10.59 -2.89 10.62 -2.79 10.66 -2.69L12.48 -2.69'],
  ['dark', 0, 'M-16.87 -3.42L-16.87 -3.14L-13.41 -3.14C-13.36 -3.24 -13.30 -3.33 -13.23 -3.42L-16.87 -3.42'],
  ['dark', 0, 'M6.82 -3.14C6.88 -3.25 6.93 -3.35 6.98 -3.42L-9.88 -3.42C-9.81 -3.33 -9.75 -3.24 -9.70 -3.14L6.82 -3.14'],
  ['dark', 0, 'M6.63 -2.69C6.66 -2.79 6.70 -2.89 6.73 -2.98L-9.62 -2.98C-9.59 -2.88 -9.55 -2.78 -9.53 -2.69L6.63 -2.69'],
  ['dark', 0, 'M-16.87 -2.98L-16.87 -2.69L-13.60 -2.69C-13.57 -2.78 -13.54 -2.87 -13.49 -2.98L-16.87 -2.98'],
  ['shade', 0, 'M-10.13 -3.75L7.25 -3.75L7.84 -4.18L-10.90 -4.18L-10.13 -3.75'],
  ['', 1, 'M-3.76 -9.44C-3.76 -9.44 -3.09 -4.24 -2.96 -1.94M-8.27 -9.24C-8.27 -9.24 -9.70 -7.52 -10.63 -5.77C-10.63 -5.77 -10.85 -4.65 -10.60 -4.26C-10.34 -3.88 -9.25 -3.70 -9.13 -1.91M0.46 -9.26C0.46 -9.26 5.66 -7.16 6.16 -6.19C6.16 -6.19 6.27 -2.83 5.92 -1.94M-13.74 -2.12C-13.74 -2.12 -13.50 -4.24 -11.62 -4.24C-9.41 -4.24 -9.41 -1.99 -9.41 -1.99M6.43 -1.91C6.43 -1.91 6.72 -4.32 8.60 -4.32C10.80 -4.32 10.77 -1.87 10.77 -1.87'],
  ['dark', 0, 'M7.90 -2.52C7.84 -2.46 7.80 -2.40 7.75 -2.32C7.71 -2.25 7.68 -2.17 7.66 -2.09L8.58 -1.84L7.90 -2.52'],
  ['dark', 0, 'M8.58 -2.80C8.50 -2.80 8.41 -2.79 8.34 -2.77L8.58 -1.84L8.84 -2.77C8.75 -2.79 8.67 -2.80 8.58 -2.80'],
  ['dark', 0, 'M8.58 -1.84L9.27 -1.16C9.32 -1.22 9.38 -1.29 9.41 -1.36C9.46 -1.44 9.49 -1.51 9.51 -1.59L8.58 -1.84'],
  ['dark', 0, 'M7.66 -1.59C7.68 -1.51 7.71 -1.44 7.75 -1.36C7.80 -1.29 7.84 -1.22 7.90 -1.16L8.58 -1.84L8.58 -1.84L7.66 -1.59'],
  ['dark', 0, 'M8.58 -1.84L8.34 -0.91C8.41 -0.90 8.50 -0.88 8.58 -0.88C8.67 -0.88 8.75 -0.90 8.83 -0.92L8.58 -1.84'],
  ['dark', 0, 'M9.41 -2.32C9.38 -2.39 9.32 -2.46 9.27 -2.52L8.58 -1.84L9.51 -2.09C9.49 -2.17 9.46 -2.25 9.41 -2.32'],
  ['dark', 0, 'M-12.36 -2.52C-12.41 -2.46 -12.46 -2.40 -12.50 -2.32C-12.55 -2.25 -12.58 -2.17 -12.60 -2.09L-11.67 -1.84L-12.36 -2.52'],
  ['dark', 0, 'M-11.67 -2.80C-11.76 -2.80 -11.84 -2.79 -11.92 -2.77L-11.67 -1.84L-11.43 -2.77C-11.50 -2.79 -11.59 -2.80 -11.67 -2.80'],
  ['dark', 0, 'M-11.67 -1.84L-10.99 -1.16C-10.93 -1.22 -10.89 -1.29 -10.84 -1.36C-10.80 -1.44 -10.77 -1.51 -10.75 -1.59L-11.67 -1.84'],
  ['dark', 0, 'M-12.60 -1.59C-12.58 -1.51 -12.55 -1.44 -12.50 -1.36C-12.46 -1.29 -12.41 -1.22 -12.36 -1.16L-11.67 -1.84L-11.67 -1.84L-12.60 -1.59'],
  ['dark', 0, 'M-11.67 -1.84L-11.92 -0.91C-11.84 -0.90 -11.76 -0.88 -11.67 -0.88C-11.59 -0.88 -11.50 -0.90 -11.43 -0.92L-11.67 -1.84'],
  ['dark', 0, 'M-10.84 -2.32C-10.89 -2.39 -10.93 -2.46 -10.99 -2.52L-11.67 -1.84L-10.75 -2.09C-10.77 -2.17 -10.80 -2.25 -10.84 -2.32']
];

const EXPERIMENT_ART = (() => {
  const INK = '#1f2421', RED = '#b23b3b', GROUND = '#e6e8e6';
  const BLUE = '#cfe0ee', OCHRE = '#f3dcc0', KINETIC = '#6d9cc4', POTENTIAL = '#e3b670';
  const FONT = '"Noto Sans", "Noto Sans KR", system-ui, sans-serif';
  const CAR = { tire: '#4c5254', light: '#dfe5e7', body: '#86abc6', glass: '#f4f9fb', dark: '#3a4042', shade: '#c9d2d6' };

  function text(ctx, value, x, y, { size = 21, align = 'left', color = INK, bold = false, halo = false } = {}) {
    ctx.font = `${bold ? 700 : 400} ${size}px ${FONT}`;
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    if (halo) {
      ctx.lineJoin = 'round';
      ctx.lineWidth = 6;
      ctx.strokeStyle = '#fff';
      ctx.strokeText(value, x, y);
    }
    ctx.fillStyle = color;
    ctx.fillText(value, x, y);
    return ctx.measureText(value).width;
  }

  // points가 [[x, y], …]인 꺾은선. fill을 주면 닫힌 면이 된다
  function poly(ctx, points, { width = 1.7, color = INK, dash = [], fill = '', close = Boolean(fill) } = {}) {
    ctx.beginPath();
    points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    if (close) ctx.closePath();
    finish(ctx, { width, color, dash, fill });
  }

  function finish(ctx, { width = 1.7, color = INK, dash = [], fill = '' } = {}) {
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (!width) return;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'butt';
    ctx.setLineDash(dash);
    ctx.lineWidth = width;
    ctx.strokeStyle = color;
    ctx.stroke();
    ctx.setLineDash([]);
  }

  function circle(ctx, x, y, r, style) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 2 * Math.PI);
    finish(ctx, style);
  }

  // 화살촉은 일러스트레이터 "화살표 3"의 모양이다. 길이 12.139, 뒤쪽 홈은 끝에서 0.819 위치
  const ARROWHEAD = new Path2D('M0 0C-2.047 -.45 -4.094 -.9 -6.141 -1.351L-12.016 -3.68L-12.139 -3.6L-9.947 0L-12.139 3.6L-12.016 3.68L-6.141 1.351C-4.094 .9 -2.047 .45 0 0Z');
  function arrow(ctx, x1, y1, x2, y2, { color = INK, width = 1.7, both = false, head = 13 } = {}) {
    const angle = Math.atan2(y2 - y1, x2 - x1), back = head * .8;
    const dx = Math.cos(angle) * back, dy = Math.sin(angle) * back;
    poly(ctx, [both ? [x1 + dx, y1 + dy] : [x1, y1], [x2 - dx, y2 - dy]], { color, width });
    for (const [x, y, a] of both ? [[x2, y2, angle], [x1, y1, angle + Math.PI]] : [[x2, y2, angle]]) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(a);
      ctx.scale(head / 12.139, head / 12.139);
      ctx.fillStyle = color;
      ctx.fill(ARROWHEAD);
      ctx.restore();
    }
  }

  function ground(ctx, x1, x2, y) {
    ctx.fillStyle = GROUND;
    ctx.fillRect(x1, y, x2 - x1, 7);
    poly(ctx, [[x1, y], [x2, y]], { width: 2 });
  }

  // (x, y)는 밑면 가운데. angle은 빗면의 각(라디안)
  function block(ctx, x, y, w, h, { angle = 0, label = '', fill = '#fff', ghost = false } = {}) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-angle);
    poly(ctx, [[-w / 2, 0], [w / 2, 0], [w / 2, -h], [-w / 2, -h]],
      ghost ? { width: 1.1, dash: [4, 3], close: true, color: '#7d8482' } : { fill });
    if (label) text(ctx, label, 0, -h / 2 + 1, { size: 19, align: 'center' });
    ctx.restore();
  }

  function wheel(ctx, x, y, r, ghost) {
    if (ghost) return circle(ctx, x, y, r, { width: 1.1, dash: [4, 3], color: '#7d8482' });
    circle(ctx, x, y, r, { fill: '#8f9896', width: 1.5 });
    circle(ctx, x, y, r * .68, { fill: '#fff', width: 1.3 });
    circle(ctx, x, y, r * .2, { fill: INK, width: 0 });
  }

  // 양 끝에 세운 판이 있는 역학 수레. (x, y)는 바퀴가 닿는 바닥의 가운데
  function cart(ctx, x, y, w, { label = '', ghost = false } = {}) {
    const r = w * .125, base = y - r, top = y - w * .5;
    const style = ghost ? { width: 1.1, dash: [4, 3], close: true, color: '#7d8482' } : { fill: BLUE, width: 1.6 };
    poly(ctx, [[x - w / 2, base], [x + w / 2, base], [x + w / 2, top], [x - w / 2, top]], style);
    for (const side of [-1, 1]) {
      const inner = x + side * w / 2, outer = inner + side * w * .07;
      poly(ctx, [[inner, base], [outer, base], [outer, top - w * .1], [inner, top - w * .1]], ghost ? style : { fill: '#fff', width: 1.6 });
      wheel(ctx, x + side * w * .27, y - r, r, ghost);
    }
    if (label) text(ctx, label, x, (base - r + top) / 2 + 1, { size: Math.max(15, w * .2), align: 'center' });
  }

  const carPaths = CAR_PATHS.map(([fill, stroke, d]) => ({ fill, stroke, path: new Path2D(d) }));
  // (x, y)는 바퀴가 닿는 바닥의 가운데
  function car(ctx, x, y, w, faded = false) {
    const scale = w / 34.3;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    if (faded) ctx.globalAlpha = .28;
    ctx.lineJoin = 'round';
    ctx.lineWidth = 1 / scale;
    ctx.strokeStyle = INK;
    for (const { fill, stroke, path } of carPaths) {
      if (fill) {
        ctx.fillStyle = CAR[fill];
        ctx.fill(path);
      }
      if (stroke) ctx.stroke(path);
    }
    ctx.restore();
  }

  // 모서리에 단 도르래. corner는 빗면의 꼭대기, center는 바퀴의 중심
  function pulley(ctx, corner, center, r, angle) {
    circle(ctx, center.x, center.y, r, { fill: '#b4b9b7', width: 1.5 });
    circle(ctx, center.x, center.y, r * .8, { fill: '#fff', width: 1.3 });
    const k = r * .5, cos = Math.cos(angle), sin = Math.sin(angle);
    ctx.beginPath();
    ctx.moveTo(corner.x - 15 * cos, corner.y + 15 * sin);
    ctx.lineTo(center.x - k * sin, center.y - k * cos);
    ctx.arc(center.x, center.y, k, -angle - Math.PI / 2, Math.PI * .42);
    ctx.lineTo(corner.x, corner.y + 17);
    ctx.lineTo(corner.x, corner.y);
    ctx.closePath();
    finish(ctx, { fill: '#fff', width: 1.4 });
    circle(ctx, center.x, center.y, r * .2, { fill: '#fff', width: 1.3 });
  }

  // 한 바퀴가 10초인 초시계
  function stopwatch(ctx, x, y, r, seconds) {
    poly(ctx, [[x - 3.5, y - r - 6], [x + 3.5, y - r - 6], [x + 3.5, y - r], [x - 3.5, y - r]], { fill: '#b4b9b7', width: 1.3 });
    circle(ctx, x, y, r, { fill: '#b4b9b7', width: 1.5 });
    circle(ctx, x, y, r * .82, { fill: '#fff', width: 1.2 });
    for (let i = 0; i < 10; i++) {
      const a = i * Math.PI / 5, s = Math.sin(a), c = Math.cos(a);
      poly(ctx, [[x + s * r * .64, y - c * r * .64], [x + s * r * .76, y - c * r * .76]], { width: 1.1 });
    }
    const a = seconds * Math.PI / 5;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.arc(x, y, r * .55, -Math.PI / 2, a - Math.PI / 2);
    ctx.closePath();
    if (seconds > 0) finish(ctx, { fill: '#f0c9c4', width: 0 });
    poly(ctx, [[x, y], [x + Math.sin(a) * r * .66, y - Math.cos(a) * r * .66]], { width: 2, color: RED });
    circle(ctx, x, y, 2, { fill: RED, width: 0 });
  }

  // level은 0~1. (x, y)는 밑면 가운데
  function beaker(ctx, x, y, w, h, level) {
    const l = x - w / 2, r = x + w / 2, top = y - h, surface = y - 10 - (h - 34) * level, e = w * .035;
    ctx.beginPath();
    ctx.moveTo(l, surface);
    ctx.lineTo(l, y - 12);
    ctx.quadraticCurveTo(l, y, l + 12, y);
    ctx.lineTo(r - 12, y);
    ctx.quadraticCurveTo(r, y, r, y - 12);
    ctx.lineTo(r, surface);
    ctx.closePath();
    finish(ctx, { fill: '#e4f0f5', width: 0 });
    ctx.beginPath();
    ctx.ellipse(x, surface, w / 2, e, 0, 0, 2 * Math.PI);
    finish(ctx, { fill: '#f3f9fb', width: 1.1 });
    ctx.beginPath();
    ctx.moveTo(l - 6, top - 3);
    ctx.quadraticCurveTo(l, top + 1, l, top + 10);
    ctx.lineTo(l, y - 12);
    ctx.quadraticCurveTo(l, y, l + 12, y);
    ctx.lineTo(r - 12, y);
    ctx.quadraticCurveTo(r, y, r, y - 12);
    ctx.lineTo(r, top + 10);
    ctx.quadraticCurveTo(r, top + 1, r + 4, top - 3);
    finish(ctx, { width: 1.8 });
    ctx.beginPath();
    ctx.ellipse(x - 1, top - 3, w / 2 + 5, e, 0, 0, 2 * Math.PI);
    finish(ctx, { width: 1.4 });
  }

  const ion = (ctx, x, y, r, symbol, fill) => {
    circle(ctx, x, y, r, { fill, width: 1.4 });
    text(ctx, symbol, x, y + 1, { size: r * 1.15, align: 'center' });
  };
  const OXYGEN = '#eda295', HYDROGEN = '#fff';
  function hydrogenIon(ctx, x, y) {
    ion(ctx, x, y, 11.5, 'H', HYDROGEN);
    text(ctx, '+', x + 15, y - 11, { size: 18, align: 'center', bold: true });
  }
  function hydroxideIon(ctx, x, y) {
    ion(ctx, x + 20, y + 11, 11.5, 'H', HYDROGEN);
    ion(ctx, x, y, 16, 'O', OXYGEN);
    text(ctx, '−', x + 21, y - 12, { size: 18, align: 'center', bold: true });
  }
  function water(ctx, x, y) {
    ion(ctx, x - 20, y + 11, 11.5, 'H', HYDROGEN);
    ion(ctx, x + 20, y + 11, 11.5, 'H', HYDROGEN);
    ion(ctx, x, y, 16, 'O', OXYGEN);
  }

  return { INK, RED, BLUE, OCHRE, KINETIC, POTENTIAL, text, poly, circle, arrow, ground, block, cart, car, pulley, stopwatch, beaker, hydrogenIon, hydroxideIon, water };
})();

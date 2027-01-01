/* 개념 사전의 가상 실험. 장면의 좌표는 size가 정하는 화면 크기(넓은 화면 640, 좁은 화면 360~400)를 기준으로 한다. 그림 도구는 experiment-art.js에 있다. */
const ART = EXPERIMENT_ART;

function drawIncline(ctx, state, start, { narrow }) {
  const { angle, mass, time, cut, aPosition, bDisplacement, aVelocity, bVelocity, aK, aU, bK, bU } = state;
  const radians = angle * Math.PI / 180;
  const cos = Math.cos(radians), sin = Math.sin(radians);
  const scale = 20, floor = 304, high = floor - 12 * scale, r = 12, cord = 13;
  const foot = { x: 62, y: high + 10 * scale * sin };
  const top = { x: foot.x + 10 * scale * cos, y: high };
  // 실이 빗면과 나란하도록 도르래의 윗면을 실의 높이에 맞춘다
  const wheel = { x: top.x + 13 * cos - (cord - r) * sin, y: top.y - 13 * sin - (cord - r) * cos };
  const on = (position, height = 0) => [foot.x + position * scale * cos - height * sin, foot.y - position * scale * sin - height * cos];
  const hang = wheel.x + r;
  const bY = displacement => high + (1 + displacement) * scale;
  const joined = time < cut;

  // 받침, 바닥, 높이
  ART.ground(ctx, 44, 344, floor);
  ART.poly(ctx, [[foot.x, foot.y], [top.x, top.y], [top.x, floor], [foot.x, floor]], { fill: '#f3f4f2', width: 1.8 });
  ART.poly(ctx, [[foot.x, foot.y], [foot.x + 84, foot.y]], { width: 1.1, dash: [5, 3.5] });
  ctx.beginPath();
  ctx.arc(foot.x, foot.y, 34, -radians, 0);
  ctx.lineWidth = 1.2;
  ctx.strokeStyle = ART.INK;
  ctx.stroke();
  ART.text(ctx, `${angle}°`, foot.x + 42, foot.y + 17, { size: 19 });
  ART.poly(ctx, [[18, high], [top.x - 4, high]], { width: 1, dash: [5, 3.5] });
  ART.arrow(ctx, 28, floor, 28, high, { both: true, width: 1.3, head: 11 });
  ART.text(ctx, '12 m', 30, (floor + high) / 2 + 34, { size: 19, align: 'center', halo: true });

  // 처음 위치는 점선으로 남긴다
  if (Math.abs(aPosition - start.aPosition) > .2) ART.block(ctx, ...on(start.aPosition), 32, 26, { angle: radians, ghost: true });
  if (Math.abs(bDisplacement - start.bDisplacement) > .2) ART.block(ctx, hang, bY(start.bDisplacement) + 11, 30, 22, { ghost: true });

  // 실과 도르래
  const tangent = [wheel.x - r * sin, wheel.y - r * cos];
  ART.pulley(ctx, top, wheel, r, radians);
  ctx.beginPath();
  if (joined) {
    ctx.moveTo(...on(aPosition + .8, cord));
    ctx.lineTo(...tangent);
    ctx.arc(wheel.x, wheel.y, r, -radians - Math.PI / 2, 0);
    ctx.lineTo(hang, bY(bDisplacement) - 11);
  } else {
    const [ax, ay] = on(aPosition + .8, cord), [cx, cy] = on(aPosition + 1.15, 9), [ex, ey] = on(aPosition + 1.6, 1);
    ctx.moveTo(ax, ay);
    ctx.quadraticCurveTo(cx + 3, cy - 3, ex, ey);
    const y = bY(bDisplacement) - 11;
    ctx.moveTo(hang, y);
    ctx.bezierCurveTo(hang - 5, y - 9, hang + 6, y - 15, hang - 1, y - 25);
  }
  ctx.lineWidth = 1.7;
  ctx.strokeStyle = ART.INK;
  ctx.stroke();

  ART.block(ctx, ...on(aPosition), 32, 26, { angle: radians, label: 'A', fill: ART.BLUE });
  ART.block(ctx, hang, bY(bDisplacement) + 11, 30, 22, { label: 'B', fill: ART.OCHRE });

  // 운동 방향과 속력
  const reach = v => Math.sign(v) * (14 + Math.abs(v) * 3);
  if (Math.abs(aVelocity) > .2) {
    const half = reach(aVelocity) / 2 / scale;
    ART.arrow(ctx, ...on(aPosition - half, 37), ...on(aPosition + half, 37), { color: ART.RED });
  }
  if (Math.abs(bVelocity) > .2) {
    const half = reach(bVelocity) / 2, y = bY(bDisplacement);
    ART.arrow(ctx, hang + 27, y - half, hang + 27, y + half, { color: ART.RED });
  }

  ART.text(ctx, joined ? '실 연결' : '실 끊어짐', 18, 24, { bold: true, color: joined ? ART.INK : ART.RED });
  ART.text(ctx, '바닥(높이 0)', 44, floor + 23, { size: 18 });
  ART.text(ctx, `t = ${time.toFixed(2)} s`, 344, floor + 23, { size: 20, align: 'right' });

  // 에너지 표와 막대
  ctx.save();
  ctx.translate(narrow ? 12 : 376, narrow ? 352 : 14);
  const width = narrow ? 336 : 250, first = 60, column = (width - first) / 3, row = 32;
  const sum = [aK + bK, aU + bU];
  const rows = [['(J)', '운동', '위치', '합'], ['A', aK, aU], ['B', bK, bU], ['A+B', ...sum]];
  ctx.fillStyle = '#eef0ee';
  ctx.fillRect(0, 0, width, row);
  rows.forEach((cells, i) => {
    const y = i * row;
    ART.poly(ctx, [[0, y], [width, y]], { width: i < 2 ? 1.6 : 1 });
    const values = i ? [cells[0], cells[1].toFixed(1), cells[2].toFixed(1), (cells[1] + cells[2]).toFixed(1)] : cells;
    values.forEach((value, j) => ART.text(ctx, value, j ? first + column * (j - .5) : first / 2, y + row / 2 + 1, { size: 19, align: 'center' }));
  });
  ART.poly(ctx, [[0, rows.length * row], [width, rows.length * row]], { width: 1.6 });
  for (let j = 0; j < 3; j++) ART.poly(ctx, [[first + column * j, 0], [first + column * j, rows.length * row]], { width: 1 });

  const x0 = 26, unit = (width - x0 - 14) / 650, base = 268;
  [['A', aK, aU, 200], ['B', bK, bU, 234]].forEach(([label, kinetic, potential, y]) => {
    ART.text(ctx, label, 10, y + 10, { size: 19, align: 'center' });
    ART.poly(ctx, [[x0, y], [x0 + kinetic * unit, y], [x0 + kinetic * unit, y + 19], [x0, y + 19]], { fill: ART.KINETIC, width: 1.2 });
    ART.poly(ctx, [[x0 + kinetic * unit, y], [x0 + (kinetic + potential) * unit, y], [x0 + (kinetic + potential) * unit, y + 19], [x0 + kinetic * unit, y + 19]], { fill: ART.POTENTIAL, width: 1.2 });
  });
  ART.poly(ctx, [[x0, 190], [x0, base], [width, base]], { width: 1.5 });
  for (const value of [0, 200, 400, 600]) {
    ART.poly(ctx, [[x0 + value * unit, base], [x0 + value * unit, base - 5]], { width: 1.2 });
    ART.text(ctx, String(value), x0 + value * unit, base + 14, { size: 17, align: 'center' });
  }
  [['운동 에너지', ART.KINETIC, 0], ['위치 에너지', ART.POTENTIAL, 126]].forEach(([label, fill, x]) => {
    ART.poly(ctx, [[x, 159], [x + 13, 159], [x + 13, 172], [x, 172]], { fill, width: 1.1 });
    ART.text(ctx, label, x + 19, 166, { size: 18 });
  });
  ART.text(ctx, '에너지(J)', width, base + 36, { size: 18, align: 'right' });
  ctx.restore();
}

const INCLINE_OBSERVATION = 0.9;

// A의 양의 방향은 빗면 위쪽, B의 양의 방향은 아래쪽이다.
function inclineState({ angle, mass, cut }, time) {
  const gravity = 10;
  const rise = Math.sin(angle * Math.PI / 180);
  const sharedTime = Math.min(time, cut);
  const separateTime = Math.max(0, time - cut);
  const acceleration = gravity * (mass - 2 * rise) / (2 + mass);
  const sharedDistance = .5 * acceleration * sharedTime ** 2;
  const sharedVelocity = acceleration * sharedTime;
  const aPosition = 4 + sharedDistance + sharedVelocity * separateTime - .5 * gravity * rise * separateTime ** 2;
  const bDisplacement = sharedDistance + sharedVelocity * separateTime + .5 * gravity * separateTime ** 2;
  const aVelocity = sharedVelocity - gravity * rise * separateTime;
  const bVelocity = sharedVelocity + gravity * separateTime;
  return {
    angle, mass, time, cut, aPosition, bDisplacement, sharedVelocity, aVelocity, bVelocity,
    aK: aVelocity ** 2,
    aU: 2 * gravity * (12 - (10 - aPosition) * rise),
    bK: .5 * mass * bVelocity ** 2,
    bU: mass * gravity * (11 - bDisplacement)
  };
}

const INCLINE_EXPERIMENT = {
  title: '경사면에서 실이 끊어지는 순간',
  instruction: '경사각, 매달린 물체 B의 질량, 실을 끊는 시각을 정하고 재생해 보자. 실이 끊기기 전과 뒤에 A와 B의 에너지 막대가 어떻게 변하는지 비교한다.',
  model: '화살표는 물체의 운동 방향과 속력을, 점선은 처음 위치를 나타낸다. A는 2 kg이고 두 물체는 정지 상태에서 출발한다. 마찰과 공기 저항, 실과 도르래의 질량을 무시하고 중력 가속도는 10 m/s²로 둔다. 두 물체의 위치 에너지는 같은 바닥 높이를 기준으로 한다.',
  size: narrow => (narrow ? [360, 680] : [640, 340]),
  checkpoint: {
    label: '끊는 순간 보기',
    progress: ({ cut }) => cut / (cut + INCLINE_OBSERVATION)
  },
  inputs: [
    { key: 'angle', label: '경사각', unit: '°', min: 20, max: 40, step: 5, value: 30 },
    { key: 'mass', label: '물체 B의 질량', unit: 'kg', min: 1.5, max: 3.5, step: 0.5, value: 2 },
    { key: 'cut', label: '실을 끊는 시각', unit: 's', min: 0.4, max: 0.9, step: 0.1, value: 0.6 }
  ],
  results(values) {
    const initial = inclineState(values, 0);
    const atCut = inclineState(values, values.cut);
    const final = inclineState(values, values.cut + INCLINE_OBSERVATION);
    const energy = (state, body) => state[body + 'K'] + state[body + 'U'];
    const mark = n => Number(n.toFixed(2));
    const transition = (from, to) => `${mark(from)}\u00a0J → ${mark(to)}\u00a0J`;
    return [
      ['끊는 순간 두 물체의 속력', `${mark(atCut.sharedVelocity)} m/s`],
      ['연결된 동안 A의 역학적 에너지', transition(energy(initial, 'a'), energy(atCut, 'a'))],
      ['연결된 동안 B의 역학적 에너지', transition(energy(initial, 'b'), energy(atCut, 'b'))],
      ['끊긴 뒤 A의 역학적 에너지', transition(energy(atCut, 'a'), energy(final, 'a'))],
      ['끊긴 뒤 B의 역학적 에너지', transition(energy(atCut, 'b'), energy(final, 'b'))],
      ['두 물체의 역학적 에너지 합', `${mark(energy(initial, 'a') + energy(initial, 'b'))} J로 일정`]
    ];
  },
  draw(ctx, values, progress, screen) {
    const time = (values.cut + INCLINE_OBSERVATION) * progress;
    const sampleTime = Math.abs(time - values.cut) < 1e-9 ? values.cut : time;
    drawIncline(ctx, inclineState(values, sampleTime), inclineState(values, 0), screen);
  }
};

const STUDY_EXPERIMENTS = new Map([
  ['mechanical-energy', INCLINE_EXPERIMENT],
  ['impulse', {
    title: '카트가 멈출 때의 충격량',
    size: narrow => [narrow ? 400 : 640, 240],
    instruction: '질량과 접근 속력을 고정하고 정지 시간만 늘려 보세요. 충격량과 평균 힘의 크기가 각각 어떻게 달라지는지 비교하세요.',
    model: '오른쪽을 +로 정합니다. 카트에는 정지할 때까지 일정한 왼쪽 제동력이 작용합니다. 붉은 화살표는 제동력의 방향을, 검은 화살표는 카트의 운동 방향과 속력을, 점선은 처음 위치를 나타냅니다. 화면의 시간은 모형 속 시간입니다.',
    inputs: [
      { key: 'mass', label: '카트 질량', unit: 'kg', min: 0.5, max: 4, step: 0.5, value: 2 },
      { key: 'speed', label: '접근 속력', unit: 'm/s', min: 2, max: 10, step: 1, value: 6 },
      { key: 'time', label: '정지 시간', unit: 's', min: 0.2, max: 1.6, step: 0.2, value: 0.8 }
    ],
    results({ mass, speed, time }) {
      const initialMomentum = mass * speed;
      const format = number => Number(number.toFixed(2)).toString();
      return [
        ['초기 운동량', `+${format(initialMomentum)} kg·m/s`],
        ['멈춘 뒤 운동량', '0 kg·m/s'],
        ['충격량 I = Δp', `−${format(initialMomentum)} N·s`],
        ['평균 힘의 크기', `${format(initialMomentum / time)} N`],
        ['멈출 때까지 이동 거리', `${format(speed * time / 2)} m`]
      ];
    },
    draw(ctx, { mass, speed, time }, progress, { width, narrow }) {
      const initialMomentum = mass * speed;
      const remaining = 1 - progress;
      const body = narrow ? 78 : 84, floor = 188, startX = 24 + body * .57;
      const perMeter = (width - startX - body * .57 - 20) / 8;
      const stopX = startX + speed * time / 2 * perMeter;
      const x = startX + (stopX - startX) * (1 - remaining ** 2);
      const barWidth = (width - 48) / 40;

      ART.text(ctx, '운동량', 24, 28, { bold: true });
      ART.text(ctx, `${Number((initialMomentum * remaining).toFixed(1))} kg·m/s`, width - 24, 28, { align: 'right' });
      const bar = (length, style) => ART.poly(ctx, [[24, 46], [24 + length, 46], [24 + length, 62], [24, 62]], style);
      bar(initialMomentum * barWidth, { width: 1.1, dash: [4, 3], close: true, color: '#7d8482' });
      if (remaining) bar(initialMomentum * remaining * barWidth, { fill: ART.KINETIC, width: 1.3 });

      ART.ground(ctx, 12, width - 12, floor);
      if (progress > 0) ART.cart(ctx, startX, floor, body, { ghost: true });
      ART.poly(ctx, [[stopX, floor - 2], [stopX, floor + 14]], { width: 1.6 });
      ART.cart(ctx, x, floor, body, { label: `${mass} kg` });
      const roof = floor - body * .6;
      if (progress < 1) {
        ART.arrow(ctx, x + 30, roof - 14, x - 30, roof - 14, { color: ART.RED, width: 2.2, head: 15 });
        ART.text(ctx, '제동력', x, roof - 33, { align: 'center', color: ART.RED });
        const front = x + body * .57 + 6;
        ART.arrow(ctx, front, floor - body * .3, front + 14 + 5 * speed * remaining, floor - body * .3);
      } else {
        ART.text(ctx, '정지', x, roof - 20, { align: 'center' });
      }
      ART.text(ctx, '오른쪽이 (+)', 12, 222, { size: 19 });
      ART.text(ctx, `t = ${(time * progress).toFixed(2)} s`, width - 12, 222, { size: 20, align: 'right' });
    }
  }],
  ['base-quantity', {
    title: '거리와 시간으로 속력 구하기',
    size: narrow => [narrow ? 400 : 640, 240],
    instruction: '이동 거리와 걸린 시간을 정하고 재생한다. 거리 눈금에서 자동차의 위치를, 모형 시계에서 경과 시간을 읽어 보자.',
    model: '자동차가 한 방향으로 일정한 속력으로 이동한다고 가정한다. 길이(m)와 시간(s)은 기본량이고, 평균 속력(m/s)은 이동 거리를 걸린 시간으로 나눈 유도량이다. 화면 재생은 약 2.6초에 맞추며, 모형 시계는 설정한 시간이 얼마나 지났는지 보여 준다.',
    inputs: [
      { key: 'distance', label: '이동 거리', unit: 'm', min: 1, max: 20, step: 1, value: 12 },
      { key: 'time', label: '걸린 시간', unit: 's', min: 1, max: 10, step: 1, value: 4 },
    ],
    results(values) {
      const speed = values.distance / values.time;
      const rounded = Number(speed.toFixed(2));
      return [
        ['이동 거리', `${values.distance} m`],
        ['걸린 시간', `${values.time} s`],
        ['평균 속력', `${speed === rounded ? '' : '약 '}${rounded} m/s`],
      ];
    },
    draw(ctx, values, progress, { width, narrow }) {
      const left = narrow ? 42 : 60, right = width - left, road = 134, ruler = 176;
      const distance = values.distance * progress, time = values.time * progress;
      const at = meter => left + (right - left) * meter / 20;
      const x = at(distance), body = narrow ? 64 : 88;

      ART.text(ctx, `이동 거리 ${distance.toFixed(1)} m`, 16, 32, { size: narrow ? 19 : 21 });
      const label = ART.text(ctx, `모형 시계 ${time.toFixed(1)} s`, width - 16, 32, { size: narrow ? 19 : 21, align: 'right' });
      ART.stopwatch(ctx, width - 16 - label - (narrow ? 22 : 32), 35, narrow ? 17 : 23, time);

      ART.ground(ctx, 0, width, road);
      if (progress > 0) ART.car(ctx, left, road, body, true);
      if (progress > 0 && progress < 1) {
        const back = x - body / 2 - 5;
        [[0, 9, 14], [5, 15, 12], [-3, 21, 16], [2, 27, 11]].forEach(([shift, up, length]) =>
          ART.poly(ctx, [[back - shift, road - up], [back - shift - length, road - up]], { width: 1.1 }));
      }
      ART.car(ctx, x, road, body);

      // 거리의 최댓값을 고정해 설정을 바꿔도 같은 길이는 같은 간격으로 그린다.
      for (const edge of [left, x]) ART.poly(ctx, [[edge, road + 8], [edge, ruler]], { width: 1.1, dash: [5, 3.5], color: ART.RED });
      if (x - left > 30) ART.arrow(ctx, left, road + 24, x, road + 24, { both: true, color: ART.RED, width: 1.5 });
      ART.poly(ctx, [[left, ruler], [right, ruler]], { width: 1.7 });
      for (let meter = 0; meter <= 20; meter++) {
        ART.poly(ctx, [[at(meter), ruler], [at(meter), ruler + (meter % 5 ? 6 : 11)]], { width: meter % 5 ? 1.1 : 1.6 });
        if (meter % 5 === 0) ART.text(ctx, String(meter), at(meter), ruler + 25, { size: 20, align: 'center' });
      }
      ART.text(ctx, '거리(m)', right + (narrow ? 16 : 20), ruler + 47, { size: 19, align: 'right' });
    },
  }],
  ['neutralization', {
    title: "중화 반응 입자 모형",
    size: narrow => (narrow ? [400, 500] : [640, 310]),
    instruction: "처음 수소 이온과 수산화 이온의 수를 바꿔 보세요. 물이 몇 개 생기고 어떤 이온이 남는지 예상한 뒤 재생하세요.",
    model: "수소 이온 한 개와 수산화 이온 한 개가 결합해 물 분자 한 개를 만든다. H⁺ + OH⁻ → H₂O. 짝을 찾지 못한 이온은 남는다. 그림에는 반응에 직접 참여하지 않는 구경꾼 이온과 처음부터 있던 물 분자를 생략했다. 입자 개수로 반응 비율을 보여 주는 모형이다.",
    inputs: [
      {key: "hydrogen", label: "처음 수소 이온(H⁺)", unit: "개", min: 0, max: 6, step: 1, value: 5},
      {key: "hydroxide", label: "처음 수산화 이온(OH⁻)", unit: "개", min: 0, max: 6, step: 1, value: 3}
    ],
    results({hydrogen, hydroxide}) {
      const pairs = Math.min(hydrogen, hydroxide);
      return [
        ["생성되는 H₂O", pairs + "개"],
        ["남는 H⁺", (hydrogen - pairs) + "개"],
        ["남는 OH⁻", (hydroxide - pairs) + "개"]
      ];
    },
    draw(ctx, {hydrogen, hydroxide}, progress, {narrow}) {
      const pairs = Math.min(hydrogen, hydroxide), total = hydrogen + hydroxide;
      const clamp = t => Math.max(0, Math.min(1, t));
      const ease = t => t * t * (3 - 2 * t);
      // 비커의 밑면 가운데와 크기
      const acid = narrow ? {x: 98, y: 172} : {x: 98, y: 236};
      const base = narrow ? {x: 302, y: 172} : {x: 542, y: 236};
      const mix = narrow ? {x: 200, y: 434} : {x: 320, y: 236};
      const side = {w: 156, h: 138}, middle = {w: 250, h: 150};
      const leave = i => .03 * i, land = i => .42 + .03 * i;
      const meet = i => .64 + .05 * i, joined = i => i < pairs && progress >= meet(i) + .1;
      const travel = i => clamp((progress - leave(i)) / (land(i) - leave(i)));
      const count = n => Array.from({length: n}, (_, i) => i);
      const arrived = n => count(n).filter(i => travel(i) === 1).length;
      const gone = n => count(n).reduce((sum, i) => sum + travel(i), 0);
      const level = n => n ? 1 - gone(n) / n : .9;

      ART.beaker(ctx, acid.x, acid.y, side.w, side.h, .9 * level(hydrogen));
      ART.beaker(ctx, base.x, base.y, side.w, side.h, .9 * level(hydroxide));
      ART.beaker(ctx, mix.x, mix.y, middle.w, middle.h, total ? .92 * (gone(hydrogen) + gone(hydroxide)) / total : 0);

      const slot = i => ({x: mix.x + (i % 3 - 1) * 80, y: mix.y - 84 + Math.floor(i / 3) * 50});
      const home = (jar, i) => ({x: jar.x + (i % 3 - 1) * 48, y: jar.y - 76 + Math.floor(i / 3) * 46});
      const fly = (from, to, t, rim) => {
        const u = ease(t), v = 1 - u, lift = narrow ? 10 : 36;
        const c1 = {x: from.x, y: rim - side.h - lift}, c2 = {x: to.x, y: mix.y - middle.h - lift - 20};
        return ['x', 'y'].map(k => v ** 3 * from[k] + 3 * v * v * u * c1[k] + 3 * v * u * u * c2[k] + u ** 3 * to[k]);
      };
      for (const i of count(Math.max(hydrogen, hydroxide))) {
        const place = slot(i);
        if (joined(i)) {
          ART.water(ctx, place.x, place.y);
          continue;
        }
        const near = i < pairs ? ease(clamp((progress - meet(i)) / .1)) : 0;
        if (i < hydrogen) {
          const gap = i < pairs ? 28 - 8 * near : 0;
          const [x, y] = fly(home(acid, i), {x: place.x - gap, y: place.y + 11 * near}, travel(i), acid.y);
          ART.hydrogenIon(ctx, x, y);
        }
        if (i < hydroxide) {
          const [x, y] = fly({...home(base, i), x: home(base, i).x - 9}, {x: place.x + (i < pairs ? 6 * (1 - near) : 0), y: place.y}, travel(i), base.y);
          ART.hydroxideIon(ctx, x, y);
        }
      }

      const made = count(pairs).filter(joined).length;
      const caption = (jar, name, detail) => {
        ART.text(ctx, name, jar.x, jar.y + 23, {size: 20, align: 'center', bold: true});
        ART.text(ctx, detail, jar.x, jar.y + 49, {size: 19, align: 'center'});
      };
      caption(acid, '산 수용액', `H⁺ ${hydrogen - arrived(hydrogen)}개`);
      caption(base, '염기 수용액', `OH⁻ ${hydroxide - arrived(hydroxide)}개`);
      caption(mix, '혼합 용액', `H₂O ${made}개 생성`);
    }
  }],
]);

const EXPERIMENT_UNITS = {
  '1-01': ['base-quantity'],
  '1-03': ['impulse'],
  '2-01': ['neutralization'],
  '12물리01': ['base-quantity', 'impulse', 'mechanical-energy'],
  '12화학04': ['neutralization'],
};

function mountExperiment(root, experiment) {
  root.innerHTML = `
    <h3 id="experimentTitle"></h3>
    <p class="experiment-instruction"></p>
    <div class="experiment-controls"></div>
    <canvas aria-hidden="true"></canvas>
    <div class="experiment-actions">
      <button type="button" class="btn experiment-play">재생</button>
      <button type="button" class="btn ghost experiment-reset">초기화</button>
      <span class="experiment-status" role="status"></span>
    </div>
    <dl class="experiment-results" aria-label="모형에서 계산한 결과"></dl>
    <p class="experiment-model"></p>
  `;
  root.setAttribute('aria-labelledby', 'experimentTitle');
  root.querySelector('h3').textContent = experiment.title;
  root.querySelector('.experiment-instruction').textContent = experiment.instruction;
  root.querySelector('.experiment-model').textContent = experiment.model;

  const controls = root.querySelector('.experiment-controls');
  const canvas = root.querySelector('canvas');
  const context = canvas.getContext('2d');
  const play = root.querySelector('.experiment-play');
  const reset = root.querySelector('.experiment-reset');
  const status = root.querySelector('.experiment-status');
  const results = root.querySelector('.experiment-results');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const duration = 2600;
  let values = {};
  let progress = 0, frame = 0, started = 0;

  const sliders = experiment.inputs.map(setting => {
    const label = document.createElement('label');
    const caption = document.createElement('span');
    const value = document.createElement('span');
    const input = document.createElement('input');
    caption.textContent = setting.label;
    value.className = 'experiment-value';
    value.setAttribute('aria-hidden', 'true');
    input.type = 'range';
    input.min = setting.min;
    input.max = setting.max;
    input.step = setting.step;
    input.value = setting.value;
    label.append(caption, value, input);
    controls.append(label);
    input.addEventListener('input', update);
    return { setting, input, value };
  });

  // 화면 폭에 맞춰 장면을 고르고, 선명하게 보이도록 화소를 늘린다
  let screen = {}, density = 1;
  function fit() {
    const narrow = (canvas.clientWidth || root.clientWidth) < 480;
    const [width, height] = experiment.size(narrow);
    const next = Math.min(3, Math.max(2, window.devicePixelRatio || 1));
    if (screen.width === width && screen.height === height && density === next) return;
    screen = { width, height, narrow };
    density = next;
    canvas.width = width * density;
    canvas.height = height * density;
    draw();
  }

  function draw() {
    if (!context || !screen.width) return;
    context.setTransform(density, 0, 0, density, 0, 0);
    context.fillStyle = '#fff';
    context.fillRect(0, 0, screen.width, screen.height);
    context.save();
    experiment.draw(context, values, progress, screen);
    context.restore();
  }

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    play.textContent = reducedMotion.matches ? '결과 장면 보기'
      : progress === 1 ? '다시 재생'
        : progress > 0 ? '이어서 재생' : '재생';
  }

  function update() {
    progress = 0;
    stop();
    status.textContent = '';
    values = Object.fromEntries(sliders.map(({ setting, input, value }) => {
      value.textContent = `${input.value} ${setting.unit}`;
      input.setAttribute('aria-valuetext', value.textContent);
      return [setting.key, Number(input.value)];
    }));

    results.textContent = '';
    results.append(...experiment.results(values).map(([label, text]) => {
      const pair = document.createElement('div');
      const heading = document.createElement('dt');
      const amount = document.createElement('dd');
      heading.textContent = label;
      amount.textContent = text;
      pair.append(heading, amount);
      return pair;
    }));
    draw();
  }

  function animate(now) {
    if (!root.isConnected || root.closest('[hidden]')) {
      stop();
      status.textContent = '일시정지';
      return;
    }
    progress = Math.min(1, (now - started) / duration);
    draw();
    if (progress === 1) {
      stop();
      status.textContent = '재생 완료';
    } else {
      frame = requestAnimationFrame(animate);
    }
  }

  play.disabled = !context;
  play.addEventListener('click', () => {
    if (frame) {
      stop();
      status.textContent = '일시정지';
      return;
    }
    if (reducedMotion.matches) {
      progress = 1;
      draw();
      status.textContent = '결과 장면 표시';
      return;
    }
    if (progress === 1) progress = 0;
    started = performance.now() - progress * duration;
    play.textContent = '일시정지';
    status.textContent = '재생 중';
    frame = requestAnimationFrame(animate);
  });

  if (experiment.checkpoint) {
    const jump = document.createElement('button');
    jump.type = 'button';
    jump.className = 'btn ghost experiment-checkpoint';
    jump.textContent = experiment.checkpoint.label;
    jump.disabled = !context;
    reset.before(jump);
    jump.addEventListener('click', () => {
      progress = experiment.checkpoint.progress(values);
      stop();
      draw();
      status.textContent = experiment.checkpoint.label;
    });
  }

  reset.addEventListener('click', () => {
    for (const { setting, input } of sliders) input.value = setting.value;
    update();
    status.textContent = '초기값으로 돌아감';
  });
  update();
  fit();
  new ResizeObserver(fit).observe(canvas);
  // 사이트 글꼴이 늦게 오면 글자를 다시 그린다
  document.fonts.ready.then(draw);
}

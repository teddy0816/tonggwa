/* 개념 사전의 가상 실험. 장면 좌표는 640 × 240 캔버스를 기준으로 한다. */
function drawIncline(ctx, { angle, mass, time, cut, aPosition, bDisplacement, aK, aU, bK, bU }) {
  const radians = angle * Math.PI / 180;
  const cos = Math.cos(radians);
  const sin = Math.sin(radians);
  const scale = 17;
  const floor = 262;
  const high = floor - 12 * scale;
  const foot = { x: 39, y: high + 10 * scale * sin };
  const top = { x: foot.x + 10 * scale * cos, y: high };
  const pulley = { x: 286, y: high, r: 9 };
  const guide = { x: top.x + 6 * cos - 13 * sin, y: top.y - 6 * sin - 13 * cos };
  const a = { x: foot.x + aPosition * scale * cos, y: foot.y - aPosition * scale * sin };
  const b = { x: pulley.x + pulley.r, y: high + (1 + bDisplacement) * scale };
  const tangentAngle = Math.atan2(guide.y - pulley.y, guide.x - pulley.x)
    + Math.acos(pulley.r / Math.hypot(guide.x - pulley.x, guide.y - pulley.y));
  const tangent = { x: pulley.x + pulley.r * Math.cos(tangentAngle), y: pulley.y + pulley.r * Math.sin(tangentAngle) };
  const breakPoint = { x: (guide.x + tangent.x) / 2, y: (guide.y + tangent.y) / 2 };
  const joined = time < cut;
  const ink = '#172b41';
  const muted = '#475b72';
  const blue = '#215392';
  const ochre = '#884916';
  const red = '#a42b2b';
  const font = '"Noto Sans KR", system-ui, sans-serif';

  ctx.save();
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#d9e4ef';
  ctx.fillRect(foot.x, foot.y, 12, floor - foot.y);
  ctx.fillRect(top.x - 12, foot.y, 12, floor - foot.y);
  ctx.beginPath();
  ctx.moveTo(foot.x, foot.y);
  ctx.lineTo(top.x, top.y);
  ctx.lineTo(top.x, foot.y);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = muted;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = muted;
  ctx.fillRect(22, floor - 1, 323, 3);
  ctx.fillRect(pulley.x - 2, pulley.y - 25, 4, 17);
  ctx.fillRect(pulley.x - 16, pulley.y - 26, 32, 3);

  ctx.beginPath();
  ctx.moveTo(16, high);
  ctx.lineTo(16, floor);
  ctx.moveTo(11, high);
  ctx.lineTo(21, high);
  ctx.moveTo(11, floor);
  ctx.lineTo(21, floor);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(foot.x, foot.y, 28, -radians, 0);
  ctx.stroke();

  ctx.fillStyle = '#a7bbd0';
  for (const { x, y, r } of [pulley, { ...guide, r: 5 }]) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
  }

  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.strokeStyle = joined ? ink : muted;
  ctx.beginPath();
  if (joined) {
    ctx.moveTo(a.x + 16 * cos - 13 * sin, a.y - 16 * sin - 13 * cos);
    ctx.lineTo(guide.x, guide.y);
    ctx.lineTo(tangent.x, tangent.y);
  } else {
    ctx.moveTo(guide.x - 8 * cos, guide.y + 8 * sin);
    ctx.lineTo(guide.x, guide.y);
    ctx.lineTo(breakPoint.x - 13, breakPoint.y);
    ctx.moveTo(breakPoint.x + 13, breakPoint.y);
    ctx.lineTo(tangent.x, tangent.y);
  }
  ctx.arc(pulley.x, pulley.y, pulley.r, tangentAngle, 0);
  ctx.lineTo(b.x, joined ? b.y - 9 : pulley.y + 8);
  ctx.stroke();
  if (!joined) {
    ctx.strokeStyle = red;
    ctx.beginPath();
    ctx.moveTo(breakPoint.x - 5, breakPoint.y - 7);
    ctx.lineTo(breakPoint.x + 5, breakPoint.y + 7);
    ctx.moveTo(breakPoint.x + 5, breakPoint.y - 7);
    ctx.lineTo(breakPoint.x - 5, breakPoint.y + 7);
    ctx.stroke();
  }

  ctx.save();
  ctx.translate(a.x, a.y);
  ctx.rotate(-radians);
  ctx.fillStyle = blue;
  ctx.fillRect(-16, -26, 32, 26);
  ctx.restore();
  ctx.fillStyle = ochre;
  ctx.fillRect(b.x - 14, b.y - 9, 28, 18);

  ctx.textAlign = 'center';
  ctx.font = `700 23px ${font}`;
  ctx.fillStyle = '#fff';
  ctx.fillText('A', a.x - 13 * sin, a.y - 13 * cos + 8);
  ctx.fillStyle = ochre;
  ctx.fillText('B', b.x + 26, b.y + 8);
  ctx.textAlign = 'left';
  ctx.font = `700 24px ${font}`;
  ctx.fillStyle = joined ? ink : red;
  ctx.fillText(joined ? '줄 연결' : '줄 끊김', 25, 31);
  ctx.fillStyle = muted;
  ctx.fillText(`${angle}°`, foot.x + 38, foot.y + 29);
  ctx.fillText('12 m', 25, 240);
  ctx.fillText('바닥 h = 0', 25, 301);
  ctx.textAlign = 'right';
  ctx.fillText(`t = ${time.toFixed(2)} s`, 345, 301);

  ctx.fillStyle = '#eaf0f6';
  ctx.fillRect(363, 19, 263, 297);
  ctx.fillStyle = ink;
  ctx.textAlign = 'left';
  ctx.font = `700 25px ${font}`;
  ctx.fillText('에너지 (J)', 378, 48);
  for (const [label, kinetic, potential, y] of [
    ['A · 2 kg', aK, aU, 84],
    [`B · ${mass} kg`, bK, bU, 196]
  ]) {
    ctx.textAlign = 'left';
    ctx.font = `700 24px ${font}`;
    ctx.fillStyle = ink;
    ctx.fillText(label, 378, y);
    ctx.font = `600 23px ${font}`;
    ctx.fillStyle = blue;
    ctx.fillText('운동 에너지', 378, y + 28);
    ctx.fillStyle = ochre;
    ctx.fillText('위치 에너지', 378, y + 55);
    ctx.textAlign = 'right';
    ctx.fillStyle = blue;
    ctx.fillText(kinetic.toFixed(1), 611, y + 28);
    ctx.fillStyle = ochre;
    ctx.fillText(potential.toFixed(1), 611, y + 55);

    const kWidth = 233 * kinetic / 650;
    const uWidth = 233 * potential / 650;
    ctx.fillStyle = '#cfdae5';
    ctx.fillRect(378, y + 66, 233, 9);
    ctx.fillStyle = blue;
    ctx.fillRect(378, y + 66, kWidth, 9);
    ctx.fillStyle = ochre;
    ctx.fillRect(378 + kWidth, y + 66, uWidth, 9);
  }
  ctx.textAlign = 'left';
  ctx.font = `600 22px ${font}`;
  ctx.fillStyle = muted;
  ctx.fillText('막대 전체 650 J', 378, 300);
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
  model: 'A는 2 kg이고 두 물체는 정지 상태에서 출발한다. 마찰과 공기 저항, 실과 도르래의 질량을 무시하고 중력 가속도는 10 m/s²로 둔다. 두 물체의 위치 에너지는 같은 바닥 높이를 기준으로 한다.',
  height: 340,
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
    const transition = (from, to) => `${mark(from)} J → ${mark(to)} J`;
    return [
      ['끊는 순간 두 물체의 속력', `${mark(atCut.sharedVelocity)} m/s`],
      ['연결된 동안 A의 역학적 에너지', transition(energy(initial, 'a'), energy(atCut, 'a'))],
      ['연결된 동안 B의 역학적 에너지', transition(energy(initial, 'b'), energy(atCut, 'b'))],
      ['끊긴 뒤 A의 역학적 에너지', transition(energy(atCut, 'a'), energy(final, 'a'))],
      ['끊긴 뒤 B의 역학적 에너지', transition(energy(atCut, 'b'), energy(final, 'b'))],
      ['두 물체의 역학적 에너지 합', `${mark(energy(initial, 'a') + energy(initial, 'b'))} J로 일정`]
    ];
  },
  draw(ctx, values, progress) {
    const time = (values.cut + INCLINE_OBSERVATION) * progress;
    const sampleTime = Math.abs(time - values.cut) < 1e-9 ? values.cut : time;
    drawIncline(ctx, inclineState(values, sampleTime));
  }
};

const STUDY_EXPERIMENTS = new Map([
  ['mechanical-energy', INCLINE_EXPERIMENT],
  ['impulse', {
    title: '카트가 멈출 때의 충격량',
    instruction: '질량과 접근 속력을 고정하고 정지 시간만 늘려 보세요. 충격량과 평균 힘의 크기가 각각 어떻게 달라지는지 비교하세요.',
    model: '오른쪽을 +로 정합니다. 카트에는 정지할 때까지 일정한 왼쪽 제동력이 작용합니다. 제동력 화살표는 방향을, 화면의 시간 표시는 모형 속 시간을 나타냅니다.',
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
    draw(ctx, { mass, speed, time }, progress) {
      const initialMomentum = mass * speed;
      const remainingSpeed = 1 - progress;
      const momentum = initialMomentum * remainingSpeed;
      const stopDistance = speed * time / 2;
      const startX = 84;
      const stopX = startX + stopDistance * 54;
      const x = startX + (stopX - startX) * (1 - remainingSpeed ** 2);

      ctx.save();
      ctx.font = '700 26px "Noto Sans KR", system-ui, sans-serif';
      ctx.fillStyle = '#172b41';
      ctx.fillText('현재 운동량', 24, 42);
      ctx.textAlign = 'right';
      ctx.fillText(`${Number(momentum.toFixed(1))} kg·m/s`, 616, 42);
      ctx.fillStyle = '#dce5ef';
      ctx.fillRect(24, 56, 592 * initialMomentum / 40, 15);
      ctx.fillStyle = '#215392';
      ctx.fillRect(24, 56, 592 * momentum / 40, 15);

      ctx.fillStyle = '#64748b';
      ctx.fillRect(24, 197, 592, 3);
      ctx.fillRect(startX - 1, 194, 2, 11);
      ctx.fillStyle = '#34475d';
      ctx.fillRect(stopX - 1, 194, 3, 11);

      ctx.fillStyle = '#215392';
      ctx.fillRect(x - 42, 143, 84, 39);
      ctx.fillStyle = '#172b41';
      for (const offset of [-27, 27]) {
        ctx.beginPath();
        ctx.arc(x + offset, 189, 8, 0, 2 * Math.PI);
        ctx.fill();
      }
      ctx.textAlign = 'center';
      ctx.fillStyle = '#fff';
      ctx.fillText('카트', x, 172);

      if (progress < 1) {
        ctx.fillStyle = '#a42b2b';
        ctx.fillText('제동력', x, 107);
        ctx.strokeStyle = '#a42b2b';
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(x + 32, 125);
        ctx.lineTo(x - 32, 125);
        ctx.moveTo(x - 21, 116);
        ctx.lineTo(x - 32, 125);
        ctx.lineTo(x - 21, 134);
        ctx.stroke();
      } else {
        ctx.fillStyle = '#215392';
        ctx.fillText('정지', x, 119);
      }

      ctx.fillStyle = '#34475d';
      ctx.font = '600 24px "Noto Sans KR", system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('오른쪽이 +', 24, 231);
      ctx.textAlign = 'right';
      ctx.fillText(`${(time * progress).toFixed(2)} / ${time.toFixed(2)} s`, 616, 231);
      ctx.restore();
    }
  }],
  ['base-quantity', {
    title: '거리와 시간으로 속력 구하기',
    instruction: '이동 거리와 걸린 시간을 정하고 재생한다. 거리 눈금에서 수레의 위치를, 모형 시계에서 경과 시간을 읽어 보자.',
    model: '수레가 한 방향으로 일정한 속력으로 이동한다고 가정한다. 길이(m)와 시간(s)은 기본량이고, 평균 속력(m/s)은 이동 거리를 걸린 시간으로 나눈 유도량이다. 화면 재생은 약 2.6초에 맞추며, 모형 시계는 설정한 시간이 얼마나 지났는지 보여 준다.',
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
    draw(ctx, values, progress) {
      const left = 56, right = 584, road = 124, ruler = 156;
      const distance = values.distance * progress;
      const time = values.time * progress;
      const x = left + (right - left) * distance / 20;
      ctx.save();
      ctx.fillStyle = '#f5f8fb';
      ctx.fillRect(0, 0, 640, 240);
      ctx.fillStyle = '#193047';
      ctx.font = '700 25px sans-serif';
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';
      ctx.fillText(`이동 거리 ${distance.toFixed(1)} m`, 34, 32);
      ctx.textAlign = 'right';
      ctx.fillText(`모형 시계 ${time.toFixed(1)} s`, 606, 32);

      // 수레 바퀴가 닿는 길과 지금까지 움직인 구간을 표시한다.
      ctx.strokeStyle = '#9aafba';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(left, road);
      ctx.lineTo(right, road);
      ctx.stroke();
      ctx.strokeStyle = '#177381';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(left, road);
      ctx.lineTo(x, road);
      ctx.stroke();
      ctx.fillStyle = '#177381';
      ctx.beginPath();
      ctx.moveTo(x - 29, 94);
      ctx.lineTo(x - 17, 80);
      ctx.lineTo(x + 11, 80);
      ctx.lineTo(x + 29, 94);
      ctx.lineTo(x + 29, 108);
      ctx.lineTo(x - 29, 108);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#193047';
      for (const offset of [-18, 18]) {
        ctx.beginPath();
        ctx.arc(x + offset, 114, 8, 0, 2 * Math.PI);
        ctx.fill();
      }
      ctx.strokeStyle = '#177381';
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(x, road + 4);
      ctx.lineTo(x, ruler);
      ctx.stroke();
      ctx.setLineDash([]);

      // 거리의 최댓값을 고정해 설정을 바꿔도 같은 길이는 같은 간격으로 그린다.
      ctx.strokeStyle = '#526b82';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(left, ruler);
      ctx.lineTo(right, ruler);
      for (let meter = 0; meter <= 20; meter++) {
        const tickX = left + (right - left) * meter / 20;
        ctx.moveTo(tickX, ruler);
        ctx.lineTo(tickX, ruler + (meter % 5 === 0 ? 12 : 6));
      }
      ctx.stroke();
      ctx.fillStyle = '#193047';
      ctx.textAlign = 'center';
      ctx.font = '24px sans-serif';
      for (let meter = 0; meter <= 20; meter += 5) {
        const tickX = left + (right - left) * meter / 20;
        ctx.fillText(String(meter), tickX, 186);
      }
      ctx.font = '700 24px sans-serif';
      ctx.fillText('거리 눈금 (m)', 320, 219);
      ctx.restore();
    },
  }],
  ['neutralization', {
    title: "중화 반응 입자 모형",
    instruction: "처음 수소 이온과 수산화 이온의 수를 바꿔 보세요. 물이 몇 개 생기고 어떤 이온이 남는지 예상한 뒤 재생하세요.",
    model: "수소 이온 한 개와 수산화 이온 한 개가 결합해 물 분자 한 개를 만든다. H⁺ + OH⁻ → H₂O. 짝을 찾지 못한 이온은 남는다. 그림에는 반응에 직접 참여하지 않는 구경꾼 이온을 생략했다. 입자 개수로 반응 비율을 보여 주는 모형이다.",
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
    draw(ctx, {hydrogen, hydroxide}, progress) {
      const pairs = Math.min(hydrogen, hydroxide);
      const hydrogenStyle = {text: "H⁺", fill: "#fbe9f1", ink: "#8f2d50", radius: 23};
      const hydroxideStyle = {text: "OH⁻", fill: "#e5f0fb", ink: "#21547b", radius: 26};
      const waterStyle = {text: "H₂O", fill: "#e2f4ed", ink: "#205d48", radius: 29};

      const label = (text, x, y, ink, size = 25) => {
        ctx.font = "700 " + size + 'px "Noto Sans KR", "Malgun Gothic", sans-serif';
        ctx.fillStyle = ink;
        ctx.fillText(text, x, y);
      };
      const particle = (x, y, style) => {
        ctx.beginPath();
        ctx.ellipse(x, y, style.radius, 23, 0, 0, 2 * Math.PI);
        ctx.fillStyle = style.fill;
        ctx.fill();
        ctx.strokeStyle = style.ink;
        ctx.lineWidth = 2;
        ctx.stroke();
        label(style.text, x, y, style.ink, 24);
      };
      const ease = t => t * t * (3 - 2 * t);
      const lerp = (from, to, amount) => from + (to - from) * amount;

      ctx.save();
      ctx.fillStyle = "#f5f8fb";
      ctx.fillRect(0, 0, 640, 240);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      label("수소 이온", 99, 27, hydrogenStyle.ink);
      label("물 분자", 320, 27, waterStyle.ink);
      label("수산화 이온", 541, 27, hydroxideStyle.ink);
      label("H⁺", 99, 57, hydrogenStyle.ink, 27);
      label("H₂O", 320, 57, waterStyle.ink, 27);
      label("OH⁻", 541, 57, hydroxideStyle.ink, 27);

      for (let i = 0; i < Math.max(hydrogen, hydroxide); i++) {
        const column = Math.floor(i / 2);
        const y = 114 + (i % 2) * 68;
        const hydrogenX = 41 + column * 57;
        const hydroxideX = 483 + column * 57;
        const productX = 250 + column * 70;
        const depart = .06 + .03 * i;
        const arrive = .55 + .075 * i;

        if (i < pairs && progress >= arrive) {
          particle(productX, y, waterStyle);
        } else {
          const amount = i < pairs ? ease(Math.max(0, Math.min(1, (progress - depart) / (arrive - depart)))) : 0;
          if (i < hydrogen) particle(lerp(hydrogenX, productX - 26, amount), y, hydrogenStyle);
          if (i < hydroxide) particle(lerp(hydroxideX, productX + 26, amount), y, hydroxideStyle);
        }
      }
      ctx.restore();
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
    <canvas width="640" height="240" aria-hidden="true"></canvas>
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
  if (experiment.height) canvas.height = experiment.height;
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

  function draw() {
    if (!context) return;
    context.save();
    context.fillStyle = '#f5f8fb';
    context.fillRect(0, 0, canvas.width, canvas.height);
    experiment.draw(context, values, progress);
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
}

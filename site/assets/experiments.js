/* 개념 사전의 가상 실험. 장면 좌표는 640 × 240 캔버스를 기준으로 한다. */
const STUDY_EXPERIMENTS = new Map([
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
  '12물리01': ['base-quantity', 'impulse'],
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
  const context = root.querySelector('canvas').getContext('2d');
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
    context.fillRect(0, 0, 640, 240);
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

  reset.addEventListener('click', () => {
    for (const { setting, input } of sliders) input.value = setting.value;
    update();
    status.textContent = '초기값으로 돌아감';
  });
  update();
}

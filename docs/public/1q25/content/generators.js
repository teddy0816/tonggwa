// 문제 생성기 템플릿. make(level)은 {q, data, options, answer, explain}을 돌려줍니다.
// rnd(a,b): a~b 정수, pick(배열): 무작위 하나. 숫자가 매번 바뀌는 문제를 만들 때 씁니다.
(function () {
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]);

  Q25.add("generators", [
    {
      id: "impulse", name: "물리 · 충격량 (1-03-04)", concept: "impulse",
      make(lv) {
        const m = rnd(1, 5) * (lv > 1 ? 2 : 1), v = rnd(2, 10), t1 = pick([0.02, 0.05, 0.1]), k = pick([5, 10, 20]);
        const t2 = +(t1 * k).toFixed(2), I = m * v, F1 = Math.round(I / t1);
        return {
          q: `질량 ${m} kg인 수레가 ${v} m/s로 달리다 벽에 부딪혀 멈췄다. (가)는 딱딱한 벽에 ${t1}초, (나)는 완충 벽에 ${t2}초 동안 부딪혔다. 옳은 것은?`,
          data: "운동량 변화량 = 질량 × 속력 변화 · 평균 힘 = 충격량 ÷ 충돌 시간",
          options: [`두 수레가 받은 충격량은 ${I} N·s로 같고, (가)가 받은 평균 힘은 (나)의 ${k}배이다.`, `(나)가 받은 충격량이 (가)의 1/${k}이다.`, `(가)가 받은 평균 힘은 ${I} N이다.`],
          answer: 0,
          explain: `두 수레 모두 ${m} kg × ${v} m/s = ${I} kg·m/s의 운동량을 잃었으므로 충격량은 ${I} N·s로 같습니다. (가)의 평균 힘은 ${I} ÷ ${t1} = ${F1} N이고, 충돌 시간이 ${k}배 짧으니 힘은 ${k}배 큽니다.`
        };
      }
    },
    {
      id: "efficiency", name: "물리 · 에너지 효율 (2-02-06)", concept: "efficiency",
      make(lv) {
        const inp = rnd(4, 20) * 100, pct = pick([20, 25, 30, 40, 45]), use = inp * pct / 100, heat = inp - use;
        const opts = lv > 1 ? [`효율 ${pct}%, 열 ${heat} J`, `효율 ${100 - pct}%, 열 ${use} J`, `효율 ${pct}%, 열 ${inp} J`] : [`${pct}%`, `${100 - pct}%`, `${pct * 2}%`];
        return {
          q: `어떤 발전 장치에 ${inp} J의 에너지를 공급했더니 ${use} J이 전기 에너지로 바뀌었다. ${lv > 1 ? "나머지가 모두 열로 흩어졌다면, 효율과 열로 흩어진 에너지는?" : "이 장치의 에너지 효율은?"}`,
          data: "효율(%) = 유용한 에너지 ÷ 공급한 에너지 × 100",
          options: opts, answer: 0,
          explain: `${use} ÷ ${inp} × 100 = ${pct}%입니다.${lv > 1 ? ` 에너지는 보존되므로 열로 흩어진 에너지는 ${inp} − ${use} = ${heat} J입니다.` : ""}`
        };
      }
    },
    {
      id: "neutral", name: "화학 · 중화 이온 수 (2-01-04)", concept: "neutralization",
      make(lv) {
        const h = rnd(2, 6) * 2, add = rnd(1, h + 4), left = Math.max(h - add, 0), oh = Math.max(add - h, 0);
        const ions = [["H⁺", left], ["Cl⁻", h], ["Na⁺", add], ["OH⁻", oh]];
        const [nm, val] = pick(lv > 1 ? ions : ions.slice(0, 3));
        const wrong = [...new Set([h, add, Math.abs(h - add), 0, h + add].filter(x => x !== val))].slice(0, 2);
        const opts = shuffle([val, ...wrong]);
        return {
          q: `H⁺ ${h}개와 Cl⁻ ${h}개가 들어 있는 묽은 염산에, Na⁺와 OH⁻를 각각 ${add}개씩 포함한 수산화 나트륨 수용액을 넣었다. 반응이 끝난 뒤 용액 속 ${nm}의 수는?`,
          data: "H⁺ + OH⁻ → H₂O · Na⁺와 Cl⁻는 구경꾼 이온",
          options: opts.map(x => `${x}개`), answer: opts.indexOf(val),
          explain: `H⁺와 OH⁻는 1:1로 반응해 물이 됩니다. 반응 후 H⁺ ${left}개, OH⁻ ${oh}개가 남고, 구경꾼 이온인 Cl⁻는 ${h}개, Na⁺는 ${add}개 그대로입니다. 따라서 ${nm}는 ${val}개입니다.`
        };
      }
    },
    {
      id: "projectile", name: "물리 · 수평으로 던진 운동 (1-03-03)", concept: "free-fall",
      make(lv) {
        const t = rnd(1, 4), v = rnd(2, 8) * (lv > 1 ? 2 : 1), x = v * t, y = 5 * t * t;
        return {
          q: `높은 곳에서 물체를 수평 방향으로 ${v} m/s로 던졌더니 ${t}초 뒤 땅에 닿았다. 중력 가속도를 10 m/s²로 하고 공기 저항을 무시할 때 옳은 것은?`,
          data: "수평: 등속 운동 · 연직: 자유 낙하 (h = ½gt²)",
          options: [`수평 이동 거리 ${x} m, 떨어진 높이 ${y} m`, `수평 이동 거리 ${x * 2} m, 떨어진 높이 ${y} m`, `수평 이동 거리 ${x} m, 떨어진 높이 ${y * 2} m`],
          answer: 0,
          explain: `수평 방향은 등속이므로 ${v} × ${t} = ${x} m, 연직 방향은 자유 낙하이므로 ½ × 10 × ${t}² = ${y} m입니다.`
        };
      }
    }
  ]);
})();

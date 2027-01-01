// 통합과학 성취기준별 핵심 그림. 그리는 법과 출처는 figures/standard-figures.md에 있다.
// 그림 도구는 assets/standard-figure.js, 기출에서 따온 부품은 assets/figure-parts.js에 있다.
const UNIT_GAP = "\u2009"; // 수와 단위 사이의 좁은 간격
Q25.add("standardFigures", [
  {
    code: "1-01-02",
    title: "기본량으로 유도량을 나타내기",
    caption: "자로 잰 길이와 초시계로 잰 시간은 기본량이다. 이동 거리 6 m를 걸린 시간 3 s로 나눈 2 m/s는 평균 속력이며, 단위 m/s는 두 기본 단위를 조합한 것이다.",
    height: 270,
    draw(p) {
      const x0 = 130, u = 62, y = 128;
      p.car(x0, y, 92); p.car(x0 + 6 * u, y, 92);
      p.r(40, y, 560, 6, { fill: "#e6e8e6", stroke: false });
      p.l(40, y, 600, y);
      p.a(262, 104, 362, 104);
      p.r(x0 - 16, y + 18, 6 * u + 32, 26, { fill: p.ochre });
      for (let i = 0; i <= 60; i++) p.l(x0 + i * u / 10, y + 18, x0 + i * u / 10, y + 18 + (i % 10 ? i % 5 ? 4 : 7 : 10), { width: 1 });
      for (let i = 0; i <= 6; i++) p.t(x0 + i * u, y + 36, String(i), { size: 13 });
      p.t(x0 + 6 * u + 24, y + 32, "(m)", { size: 16, align: "left" });
      const watch = (x, s) => {
        p.r(x - 3, 8, 6, 6, { fill: p.dark, width: 1.1 });
        p.c(x, 38, 24, { fill: p.dark }); p.c(x, 38, 19.5, { fill: "#fff", width: 1.1 });
        for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5; p.l(x + 15 * Math.sin(a), 38 - 15 * Math.cos(a), x + 18 * Math.sin(a), 38 - 18 * Math.cos(a), { width: 1 }); }
        const a = s * Math.PI / 5;
        p.l(x, 38, x + 15 * Math.sin(a), 38 - 15 * Math.cos(a), { stroke: p.red, width: 2 });
        p.c(x, 38, 2, { fill: p.red, stroke: false });
        p.t(x + 32, 38, s + " s", { size: 18, align: "left" });
      };
      watch(x0, 0); watch(x0 + 6 * u, 3);
      const cells = [[150, "길이", "6 m", p.blue], [300, "시간", "3 s", p.blue], [480, "평균 속력", "2 m/s", p.pink]];
      cells.forEach(([x, name, value, fill]) => { p.r(x - 52, 196, 104, 32, { fill, width: 1.2 }); p.t(x, 213, value); p.t(x, 246, name, { size: 18 }); });
      p.t(225, 213, "÷", { size: 24 }); p.t(390, 213, "=", { size: 24 });
    }
  },
  {
    code: "1-01-03",
    title: "눈금의 기준과 반복 측정값",
    caption: "점 하나는 측정 한 번을 나타낸다. (가)는 기준값 둘레에 흩어져 있고, (나)는 서로 모여 있지만 기준값에서 벗어나 있다. 값이 서로 비슷해도 눈금의 시작점이 잘못되면 기준값에서 벗어날 수 있다.",
    height: 230,
    draw(p) {
      p.l(302, 42, 302, 196, { stroke: p.red, dash: [6, 4] });
      p.t(302, 26, "기준값", { size: 18, color: p.red });
      for (const [y, name, points] of [[98, "(가)", [254, 284, 303, 330, 347]], [180, "(나)", [394, 399, 404, 409, 414]]]) {
        p.t(56, y, name);
        p.a(94, y, 568, y);
        points.forEach((x, i) => p.c(x, y - 12 - (i % 2) * 11, 5, { fill: p.navy, width: 1 }));
      }
      p.t(568, 200, "측정값", { size: 17 });
    }
  },
  {
    code: "1-01-04",
    title: "아날로그 신호의 표본화와 양자화",
    caption: "(가) 연속적으로 변하는 전압을 1초마다 읽는다. (나) 읽은 값을 가장 가까운 1 V 단위의 값으로 바꾼다.",
    height: 270,
    draw(p) {
      const v = [1.55, 2.55, 2.5, 2.4, 2.55, 1.95, .75, .7], q = [2, 3, 3, 2, 3, 2, 1, 1];
      const graph = (x, name, quantized) => {
        const y = 196, ux = 25, uy = 36;
        for (let i = 1; i <= 4; i++) p.l(x, y - i * uy, x + 7.5 * ux, y - i * uy, { width: 1, stroke: "#9aa19f", dash: [3, 3] });
        if (!quantized) {
          v.forEach((n, i) => i && p.l(x + i * ux, y, x + i * ux, y - n * uy, { width: 1, dash: [3, 3] }));
          p.curve([[x, y - v[0] * uy], [x + .5 * ux, y - 2.25 * uy], ...v.slice(1).map((n, i) => [x + (i + 1) * ux, y - n * uy])], { width: 2.3, stroke: p.navy });
        }
        p.axes(x, y, 8.5 * ux, 176, {
          yName: "전압", yUnit: "(V)", xName: "시간(s)", xAt: 224,
          yTicks: [1, 2, 3, 4].map(i => [i * uy, String(i)]), xTicks: [1, 2, 3, 4, 5, 6, 7].map(i => [i * ux, String(i)])
        });
        (quantized ? q : v).forEach((n, i) => p.c(x + i * ux, y - n * uy, 4.6, { fill: quantized ? p.red : p.ink, stroke: false }));
        p.name(x + 98, 252, name);
      };
      graph(66, "(가) 표본화", false);
      graph(378, "(나) 양자화", true);
    }
  },
  {
    code: "1-02-01",
    title: "스펙트럼 선을 맞춰 기체 찾기",
    caption: "기체 A의 밝은 선을 기준이 되는 수소와 헬륨의 선과 비교하면 A에 두 원소가 모두 들어 있음을 알 수 있다. 수소와 헬륨은 초기 우주에서 가장 많이 생겨난 원소다. 가시광선 영역의 대표적인 선만 나타냈다.",
    height: 260,
    draw(p) {
      const X = n => 130 + (n - 390) * 1.42, H = [410, 434, 486, 656], He = [447, 501, 588, 668, 707];
      const colors = { 410: "#9d86ff", 434: "#7f8bff", 447: "#6f9bff", 486: "#54d3ee", 501: "#5fe3a1", 588: "#ffd84a", 656: "#ff6b5b", 668: "#ff5d55", 707: "#e8524e" };
      const rows = [[20, "수소", H], [90, "헬륨", He], [160, "기체 A", [...H, ...He]]];
      for (const n of H) { p.l(X(n), 56, X(n), 90, { width: 1, dash: [3, 3] }); p.l(X(n), 126, X(n), 160, { width: 1, dash: [3, 3] }); }
      for (const n of He) p.l(X(n), 126, X(n), 160, { width: 1, dash: [3, 3] });
      for (const [y, name, lines] of rows) {
        p.r(130, y, 470, 36, { fill: "#2b302e" });
        for (const n of lines) p.l(X(n), y + 1, X(n), y + 35, { stroke: colors[n], width: 3 });
        p.t(112, y + 19, name, { size: 18, align: "right" });
      }
      p.l(130, 212, 600, 212, { width: 1.3 });
      for (let n = 400; n <= 720; n += 20) { p.l(X(n), 212, X(n), 212 - (n % 100 ? 4 : 8), { width: 1 }); if (n % 100 === 0) p.t(X(n), 226, String(n), { size: 17 }); }
      p.t(600, 246, "파장(nm)", { size: 17, align: "right" });
    }
  },
  {
    code: "1-02-02",
    title: "별의 처음 질량에 따라 달라지는 진화",
    caption: "별은 핵융합으로 더 무거운 원소를 만든다. 태양 정도 질량의 별은 백색 왜성을, 처음 질량이 매우 큰 별은 중성자별이나 블랙홀을 남긴다. 별의 크기 비율은 실제와 다르다.",
    height: 320,
    draw(p) {
      const label = (x, y, text) => p.t(x, y, text, { size: 17 });
      p.t(52, 66, "태양 정도\n질량의 별", { size: 17 });
      p.t(52, 212, "질량이\n매우 큰 별", { size: 17 });
      p.l(20, 146, 620, 146, { width: 1, stroke: "#9aa19f", dash: [3, 3] });
      p.ball(146, 64, 15, "#f5d25f"); label(146, 126, "주계열성");
      p.a(172, 64, 222, 64);
      p.part("giant", 276, 106, 84, { tint: "#f09a72", line: 1.3 }); label(276, 126, "적색 거성");
      p.a(330, 64, 380, 64);
      p.part("nebula", 440, 112, 100, { tint: "#8fbcdc" });
      p.c(440, 64, 4.5, { fill: "#fff", width: 1 }); label(440, 130, "백색 왜성");
      p.lead([470, 48], [500, 40]); p.t(504, 39, "행성상 성운", { size: 17, align: "left" });

      p.ball(146, 212, 25, "#8dbbe8"); label(146, 296, "주계열성");
      p.a(182, 212, 218, 212);
      p.part("giant", 276, 264, 104, { tint: "#e06f52", line: 1.3 }); label(276, 296, "적색 초거성");
      p.a(338, 212, 374, 212);
      p.part("supernova", 440, 274, 128, { tint: i => i < 1 ? "#f7e3a4" : "#eda24e" }); label(440, 296, "초신성 폭발");
      p.a(506, 202, 540, 184); p.a(506, 222, 540, 240);
      p.ball(556, 177, 6, "#9cc4ea"); p.t(570, 177, "중성자별", { size: 17, align: "left" });
      p.c(556, 248, 9, { fill: p.ink }); p.t(573, 248, "블랙홀", { size: 17, align: "left" });
    }
  },
  {
    code: "1-02-03",
    title: "전자 껍질로 주기율표 읽기",
    caption: "빨간 점은 가장 바깥 껍질의 전자다. Na과 K은 가장 바깥 전자가 하나라 같은 족이고, Na과 Mg은 전자가 채워진 껍질이 세 개라 같은 주기다.",
    height: 250,
    draw(p) {
      const atom = (x, name, charge, shells) => {
        const y = 106, radius = [32, 52, 72, 92];
        shells.forEach((_, i) => p.c(x, y, radius[i], { width: 1.1 }));
        p.ball(x, y, 16, "#eec9a0"); p.t(x, y + 1, charge + "+", { size: 15 });
        shells.forEach((n, i) => {
          for (let k = 0; k < n; k++) { const a = Math.PI * (2 * k / n - .5); p.c(x + radius[i] * Math.cos(a), y + radius[i] * Math.sin(a), 4.6, { fill: i === shells.length - 1 ? p.red : p.ink, stroke: false }); }
        });
        p.t(x, 226, name, { size: 20 });
      };
      atom(106, "나트륨(Na)", 11, [2, 8, 1]);
      atom(300, "마그네슘(Mg)", 12, [2, 8, 2]);
      atom(518, "칼륨(K)", 19, [2, 8, 8, 1]);
    }
  },
  {
    code: "1-02-04",
    title: "이온 결합과 공유 결합 비교",
    caption: "(가) NaCl에서는 양이온과 음이온 사이의 인력이 규칙적인 배열을 묶는다. (나) H₂에서는 두 수소 원자가 전자쌍 하나를 함께 쓴다.",
    height: 260,
    draw(p) {
      const d = 46;
      for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) {
        const x = 66 + i * d, y = 40 + j * d, na = (i + j) % 2 === 0;
        p.circleText(x, y, na ? 17 : 28, na ? "Na⁺" : "Cl⁻", na ? p.yellow : "#cfe3c3", na ? 14 : 18);
      }
      const y = 108;
      p.c(450, y, 62, { fill: "#edf4f8", stroke: false }); p.c(536, y, 62, { fill: "#edf4f8", stroke: false });
      p.c(450, y, 62, { width: 1.3 }); p.c(536, y, 62, { width: 1.3 });
      p.circleText(450, y, 15, "H", p.white, 17); p.circleText(536, y, 15, "H", p.white, 17);
      p.c(493, y - 8, 4.6, { fill: p.red, stroke: false }); p.c(493, y + 8, 4.6, { fill: p.red, stroke: false });
      p.lead([493, y + 15], [493, 192]);
      p.t(493, 204, "공유 전자쌍", { size: 17 });
      p.name(158, 240, "(가) 염화 나트륨(NaCl)");
      p.name(493, 240, "(나) 수소(H₂)");
    }
  },
  {
    code: "1-02-05",
    title: "규산염 광물과 생명체 구성 물질의 단위",
    caption: "규산염 광물은 SiO₄ 사면체, 단백질은 아미노산, 핵산은 뉴클레오타이드가 기본 단위다. 아미노산은 R 자리에 무엇이 붙는지에 따라 종류가 달라진다. DNA를 이루는 뉴클레오타이드 하나에는 인산, 당, 염기가 하나씩 들어 있다.",
    height: 270,
    draw(p) {
      const top = [110, 34], left = [50, 142], right = [172, 134], front = [124, 178], si = [113, 112];
      for (const [a, b] of [[top, left], [top, right], [top, front], [left, front], [front, right]]) p.l(...a, ...b, { width: 1, stroke: "#6f7674" });
      p.l(...left, ...right, { width: 1, stroke: "#6f7674", dash: [5, 4] });
      for (const o of [top, left, right, front]) p.l(...si, ...o, { width: 4, stroke: "#8b9290" });
      p.circleText(...left, 17, "O", p.rose);
      p.circleText(...right, 17, "O", p.rose);
      p.circleText(...si, 17, "Si", p.ochre, 17);
      p.circleText(...top, 17, "O", p.rose);
      p.circleText(...front, 17, "O", p.rose);

      const y = 108, atom = (x, yy, s) => p.t(x, yy, s, { size: 21 });
      p.r(302, 150, 36, 32, { fill: p.green, width: 1.2, round: 5 });
      atom(320, 167, "R"); atom(320, y, "C"); atom(320, 50, "H"); atom(268, y, "N"); atom(236, 64, "H"); atom(236, 152, "H");
      atom(372, y, "C"); atom(402, 62, "O"); atom(402, 154, "O"); atom(438, 154, "H");
      p.l(320, 95, 320, 64); p.l(320, 121, 320, 150); p.l(278, y, 310, y); p.l(330, y, 362, y);
      p.l(261, 96, 244, 77); p.l(261, 120, 244, 139); p.l(376, 95, 391, 73); p.l(382, 97, 396, 76); p.l(379, 120, 394, 142); p.l(412, 154, 429, 154);

      p.l(508, 90, 534, 112); p.l(570, 112, 592, 92);
      p.circleText(492, 76, 24, "인산", p.yellow, 17);
      p.poly([0, 1, 2, 3, 4].map(i => [552 + 31 * Math.sin(i * 1.2566), 131 - 31 * Math.cos(i * 1.2566)]), { closed: true, fill: p.blue });
      p.t(552, 133, "당", { size: 17 });
      p.r(580, 58, 52, 34, { fill: p.lilac, round: 4 });
      p.t(606, 76, "염기", { size: 17 });
      [[110, "SiO₄ 사면체", "(가) 규산염 광물"], [330, "아미노산", "(나) 단백질"], [552, "뉴클레오타이드", "(다) 핵산"]].forEach(([x, a, b]) => { p.t(x, 218, a, { size: 18 }); p.name(x, 250, b); });
    }
  },
  {
    code: "1-02-06",
    title: "같은 검사 회로에서 재료 바꾸기",
    caption: "",
    height: 270,
    states: [
      { label: "구리", fill: "#e9b48f", needle: 46, caption: "구리에는 자유롭게 움직이는 전자가 많아 전류가 잘 흐른다." },
      { label: "순수 규소", fill: "#d9dcdb", needle: -38, caption: "순수 규소의 전자는 거의 모두 공유 결합에 묶여 있어 실온에서 전류가 아주 약하게 흐른다." },
      { label: "유리", fill: "#dcebf2", needle: -50, caption: "유리에는 움직일 수 있는 전자가 거의 없어 전류가 흐르지 않는다고 볼 수 있다. 원자 배열은 단순하게 나타냈다." },
      { label: "도핑한 규소", fill: "#bcc6cf", needle: 4, caption: "규소에 인(P)을 조금 넣으면 결합하고 남은 전자가 전류를 운반해 순수 규소보다 전류가 잘 흐른다." }
    ].map(({ label, fill, needle, caption }) => ({
      label,
      caption: caption + " 시료의 크기와 전압은 같고, 전류계 바늘은 전류 크기의 순서만 나타낸다.",
      draw(p) {
        p.poly([[120, 58], [40, 58], [40, 196], [158, 196]]);
        p.poly([[168, 196], [290, 196], [290, 58], [230, 58]]);
        p.l(158, 178, 158, 214, { width: 1.5 });
        p.l(168, 186, 168, 206, { width: 4 });
        p.t(163, 228, "전지", { size: 17 });
        p.r(110, 38, 130, 40, { fill });
        p.t(175, 59, label, { size: 18 });
        p.meter(290, 127, needle, "A");
        p.t(344, 128, "전류계", { size: 17, align: "left" });

        const x0 = 430, y0 = 24, n = 180, gap = 60, at = i => i * gap + gap / 2;
        p.r(x0, y0, n, n, { width: 1.3 });
        const electron = (x, y, color = p.ink) => p.c(x0 + x, y0 + y, 3.4, { fill: color, stroke: false });
        const legend = (x, name, color) => { p.c(x, 219, 3.4, { fill: color, stroke: false }); p.t(x + 9, 219, name, { size: 16, align: "left", color }); };
        if (label === "구리") {
          for (const i of [0, 1, 2]) for (const j of [0, 1, 2]) { p.c(x0 + at(i), y0 + at(j), 17, { fill, width: 1.2 }); p.t(x0 + at(i), y0 + at(j) + 1, "+", { size: 20 }); }
          for (const [x, y] of [[58, 14], [118, 30], [164, 58], [10, 58], [62, 60], [122, 64], [34, 62], [92, 56], [60, 96], [120, 112], [170, 118], [12, 122], [88, 122], [60, 150], [122, 160], [32, 128]]) electron(x, y, p.navy);
          legend(x0 + 62, "전자", p.navy);
        } else {
          const glass = label === "유리";
          for (const i of [0, 1, 2]) {
            for (const s of [-4, 4]) { p.l(x0 + at(i) + s, y0, x0 + at(i) + s, y0 + n, { width: 1 }); p.l(x0, y0 + at(i) + s, x0 + n, y0 + at(i) + s, { width: 1 }); }
          }
          for (const i of [0, 1, 2]) for (const j of [0, 1]) {
            if (glass) { p.circleText(x0 + at(i), y0 + at(j) + gap / 2, 10, "O", p.rose, 13); p.circleText(x0 + at(j) + gap / 2, y0 + at(i), 10, "O", p.rose, 13); continue; }
            for (const s of [-4, 4]) { electron(at(i) + s, at(j) + gap / 2); electron(at(j) + gap / 2, at(i) + s); }
          }
          for (const i of [0, 1, 2]) for (const j of [0, 1, 2]) {
            const extra = label === "도핑한 규소" && i === 1 && j === 1;
            p.circleText(x0 + at(i), y0 + at(j), 17, extra ? "P" : "Si", extra ? p.yellow : p.white, 17);
          }
          if (!glass) legend(label === "순수 규소" ? x0 + 62 : x0 + 6, "전자", p.ink);
          if (label === "도핑한 규소") {
            electron(113, 70, p.red);
            legend(x0 + 74, "남는 전자", p.red);
          }
        }
        p.name(165, 254, "(가) 검사 회로");
        p.name(x0 + 90, 254, "(나) 시료 속 모습");
      }
    }))
  },
  {
    code: "1-03-01",
    title: "탄소가 지구시스템을 오가는 경로",
    caption: "화살표는 탄소가 이동하는 대표 경로다. 예를 들어 광합성은 기권에서 생물권으로 탄소를 옮기고, 호흡은 그 반대 방향으로 옮긴다. 화산 분출과 화석 연료의 연소는 지권의 탄소를 기권으로 보낸다.",
    height: 344,
    draw(p) {
      const sea = 216, surface = "M12 200C50 190 96 190 140 196C168 200 190 204 206 204L346 204C380 204 404 206 424 220C452 242 474 268 520 280C560 288 600 290 628 292";
      p.r(12, 12, 616, 320, { fill: p.lin(0, 12, 0, 210, "#cfe2f0", "#ffffff"), stroke: false });
      p.d(`M408 ${sea}C414 ${sea - 5} 424 ${sea - 5} 430 ${sea}C440 ${sea + 4} 448 ${sea - 5} 460 ${sea}C470 ${sea + 4} 478 ${sea - 5} 490 ${sea}C500 ${sea + 4} 508 ${sea - 5} 520 ${sea}C530 ${sea + 4} 538 ${sea - 5} 550 ${sea}C560 ${sea + 4} 568 ${sea - 5} 580 ${sea}C590 ${sea + 4} 598 ${sea - 5} 610 ${sea}C616 ${sea + 3} 622 ${sea} 628 ${sea - 2}L628 300L408 300Z`, { fill: p.lin(0, sea, 0, 300, "#8dbad8", "#dcebf4"), width: 1.3, stroke: "#4f7f9f" });
      // 땅과 겉의 흙
      p.d(surface + "L628 332L12 332Z", { fill: p.lin(0, 200, 0, 332, "#e6d2b0", "#cdb389"), stroke: false });
      p.d(surface + "L628 302C580 300 540 298 512 290C466 278 440 252 416 234C400 222 380 218 346 218L206 218C160 216 110 206 12 214Z", { fill: "#b59566", width: 1.1 });
      p.d(surface, { width: 1.5 });
      // 화산과 마그마
      p.d("M262 290C264 260 267 230 268 158L282 158C283 230 286 260 288 290C282 298 268 298 262 290Z", { fill: "#d9694a", width: 1 });
      p.part("smoke", 277, 160, 62, { tint: "#c5ccd0", line: 1.2 });
      p.d("M206 205C236 196 252 176 263 152C270 156 281 156 288 152C299 176 314 196 346 205Z", { fill: p.lin(206, 0, 346, 0, "#d9c3a0", [.45, "#f0e2c8"], [1, "#b8986c"]), width: 1.4 });
      p.d("M269 156C268 172 268 188 267 204L284 204C283 188 282 172 281 156Z", { fill: "#d9694a", stroke: false });
      for (const d of ["M258 168C254 180 246 190 238 197", "M262 176C258 186 254 194 250 199", "M293 168C297 180 305 190 313 197", "M289 178C292 186 296 194 302 200"]) p.d(d, { width: 1 });
      for (const [x, w] of [[62, 42], [98, 50], [138, 40]]) p.part("broad", x, 198, w, { tint: (i, g) => g < 120 && typeof g === "number" ? "#b98f5c" : "#a5cf86", line: .8 });
      // 공장과 화석 연료
      p.d("M352 206L352 178L367 167L367 178L382 167L382 178L397 167L397 206Z", { fill: "#dfe3e4", width: 1.3 });
      p.d("M400 206L402 148L411 148L413 206Z", { fill: p.lin(400, 0, 413, 0, "#f2f3f3", "#a9b0b2"), width: 1.3 });
      for (const x of [357, 372, 387]) p.r(x, 186, 6, 8, { fill: "#fff", width: 1 });
      p.d("M352 250C364 240 392 240 404 248C396 260 364 262 352 250Z", { fill: "#55514d", width: 1.1 });
      p.lead([378, 208], [378, 242]);
      p.r(12, 12, 616, 320, { width: 1.3 });

      const flow = { stroke: "#a23434", width: 2.6, head: 17 }, text = (x, y, s, align = "center") => p.t(x, y, s, { size: 17, align, halo: true });
      const box = (x, y, s, w = 78) => { p.r(x - w / 2, y - 15, w, 30, { fill: "#fff", width: 1.3 }); p.t(x, y + 1, s, { size: 19 }); };
      p.route([[74, 106], [74, 34], [270, 34]], flow); text(150, 50, "호흡");
      p.a(270, 52, 142, 114, flow); text(212, 98, "광합성");
      p.a(290, 104, 290, 60, flow); text(298, 84, "화산 분출", "left");
      p.a(406, 142, 406, 60, flow); text(398, 112, "연소", "right");
      p.a(424, 56, 510, 232, flow); text(478, 138, "용해", "left");
      p.route([[566, 232], [566, 38], [426, 38]], flow); text(574, 130, "방출", "left");
      p.route([[40, 136], [40, 306], [172, 306]], flow); text(102, 290, "매몰");
      p.route([[540, 264], [540, 312], [256, 312]], flow); text(440, 298, "퇴적");
      box(348, 42, "기권", 150); box(98, 121, "생물권", 84); box(540, 247, "수권"); box(214, 306, "지권");
      p.t(378, 271, "화석 연료", { size: 16 });
    }
  },
  {
    code: "1-03-02",
    title: "판 경계에서 판이 움직이는 방향",
    caption: "",
    height: 280,
    states: [
      {
        label: "발산형", caption: "두 판이 서로 멀어지는 경계다. 해령에서 맨틀 물질이 올라와 새로운 해양 지각이 만들어진다.",
        draw(p) {
          const bx = 40, w = 560, by = 212, k = w / 2004, top = by - 489 * k;
          const colors = i => i === 0 || i === 4 || i === 5 || i === 9 ? "#a9cfe6" : i === 10 ? "#8296a3" : [23, 25, 29].includes(i) ? "#c9cfc4" : [26, 28].includes(i) ? "#eeb394" : i === 3 || i === 7 ? "#ead7b4" : i === 14 ? "#c9ab7c" : "#e0c79c";
          p.at(bx, top, () => {}, {});
          p.part("plate", bx + w / 2, by, w, { tint: colors, line: 1.2 });
          const at = (x, y) => [bx + x * k, top + y * k], pt = (x, y) => at(x, y).map(Math.round).join(" ");
          p.stipple(`M${pt(6, 120)}L${pt(91, 128)}L${pt(200, 150)}L${pt(296, 184)}L${pt(323, 300)}C${pt(200, 320)} ${pt(120, 325)} ${pt(6, 300)}Z`, 40, 100, 140, 180, 6);
          p.stipple(`M${pt(1628, 250)}L${pt(1700, 205)}L${pt(1829, 150)}L${pt(1906, 130)}L${pt(1906, 305)}C${pt(1800, 320)} ${pt(1700, 300)} ${pt(1604, 272)}Z`, 480, 100, 590, 180, 6);
          p.block(236, 168, 176, 174, { size: 9, fill: p.ink }); p.block(398, 168, 458, 174, { size: 9, fill: p.ink });
          const red = { stroke: p.red, width: 2.2, head: 15 };
          p.ca(308, 208, 306, 184, 296, 178, 262, 192, red); p.ca(326, 208, 328, 184, 338, 178, 372, 192, red);
          p.lead([321, 110], [321, 56]); p.t(321, 42, "해령", { size: 18 });
          p.lead([244, 150], [214, 56]); p.t(210, 42, "해양 지각", { size: 17 });
          p.lead([466, 92], [450, 56]); p.t(450, 42, "바다", { size: 17 });
          p.t(94, 199, "연약권", { size: 17 }); p.t(158, 167, "판", { size: 17 }); p.t(474, 167, "판", { size: 17 });
          p.name(320, 252, "발산형 경계");
        }
      },
      {
        label: "수렴형", caption: "밀도가 큰 해양판이 대륙판 아래로 들어가는(섭입) 경계다. 해구가 생기고, 대륙판 쪽에서 지진과 화산 활동이 일어난다.",
        draw(p) {
          // 앞면 y는 바닥 228, 옆면은 오른쪽으로 26, 위로 34 물러난다
          const land = "M262 130C284 116 300 104 312 92L574 98L574 148C500 152 430 152 346 150C316 146 290 140 262 130Z", slab = "M262 130C290 140 316 146 346 150C430 152 500 152 574 148L574 174C500 178 430 176 378 174C336 162 300 146 262 130Z";
          p.r(40, 96, 534, 132, { fill: "#eeb394", stroke: false });
          p.d("M574 174L600 140L600 194L574 228Z", { fill: "#d99a7c", width: 1.1 }); p.d("M574 148L600 114L600 140L574 174Z", { fill: "#aeb5a9", width: 1.1 });
          p.d("M574 98L600 64L600 114L574 148Z", { fill: "#c8a877", width: 1.1 });
          // 바다 겉면과 물
          p.d("M40 92L66 58L352 58C338 70 326 84 312 92Z", { fill: p.lin(40, 0, 340, 0, "#8fbfdc", [.6, "#d9ebf5"], [1, "#a9cfe6"]), width: 1.1 });
          p.d("M40 92L312 92C300 104 284 116 262 130C244 120 220 113 190 112L40 110Z", { fill: "#cfe4f1", width: 1.1 });
          // 대륙 겉면과 산맥
          p.d("M312 92C326 84 338 70 352 58L600 64L574 98Z", { fill: p.lin(312, 0, 600, 0, "#cfc59a", [.5, "#e9e0bf"], [1, "#d7c89c"]), width: 1.1 });
          p.d(slab, { fill: "#c9cfc4" }); p.d(land, { fill: "#ead7b4" }); p.stipple(land, 262, 90, 574, 152, 6);
          // 해양판: 짙은 해양 지각과 그 아래 암석권
          p.d("M40 122L186 124C234 126 268 142 304 162C346 184 384 206 410 228L330 228C304 208 282 192 258 180C228 166 200 162 170 162L40 160Z", { fill: "#c9cfc4" });
          p.d("M40 110L190 112C238 114 272 132 308 152C350 174 396 202 426 228L410 228C384 206 346 184 304 162C268 142 234 126 186 124L40 122Z", { fill: "#8296a3" });
          // 마그마와 화산
          p.d("M414 168C404 180 400 190 408 198C414 204 424 204 428 197C434 188 428 178 420 168Z", { fill: "#d9694a", width: 1.1 });
          p.d("M413 170C415 140 417 110 418 62L424 62C425 110 424 140 421 170Z", { fill: "#d9694a", width: 1 });
          const cone = (x, y, s) => p.at(x, y, () => { p.d("M-44 0C-24 -8 -14 -22 -8 -38C-3 -35 4 -35 8 -38C14 -22 24 -8 46 0C20 6 -20 6 -44 0Z", { fill: p.lin(-44, 0, 46, 0, "#d9c9a2", [.45, "#f3ead0"], [1, "#a98e62"]), width: 1.3 / s }); for (const d of ["M-11 -24C-14 -14 -20 -7 -26 -3", "M-5 -20C-7 -12 -10 -6 -14 -2", "M10 -24C14 -14 20 -7 26 -3", "M4 -18C6 -11 9 -6 13 -1"]) p.d(d, { width: .9 / s }); }, { scale: s });
          cone(500, 86, .62);
          p.part("smoke", 421, 58, 46, { tint: "#c5ccd0", line: 1.1 });
          cone(421, 92, 1);
          p.d("M414 90C416 78 417 66 417 57L425 57C425 66 426 78 428 90Z", { fill: "#d9694a", stroke: false });
          for (const [x, y] of [[290, 148], [322, 165], [354, 182], [386, 202]]) { p.l(x - 4, y - 4, x + 4, y + 4, { stroke: p.red, width: 2 }); p.l(x - 4, y + 4, x + 4, y - 4, { stroke: p.red, width: 2 }); }
          p.l(40, 92, 40, 228, { width: 1.3 }); p.l(40, 228, 574, 228, { width: 1.3 }); p.l(574, 98, 574, 228, { width: 1.3 });
          p.block(104, 142, 168, 142, { size: 9, fill: p.ink }); p.block(556, 126, 496, 126, { size: 9, fill: p.ink });
          p.t(72, 142, "해양판", { size: 17 }); p.t(466, 127, "대륙판", { size: 17, halo: "#ead7b4" });
          p.lead([262, 128], [246, 46]); p.t(246, 34, "해구", { size: 17 });
          p.lead([436, 62], [474, 42]); p.t(478, 36, "화산", { size: 17, align: "left" });
          p.t(90, 200, "연약권", { size: 17 }); p.t(520, 202, "✕", { size: 15, color: p.red }); p.t(531, 202, "진원", { size: 17, align: "left" });
          p.name(320, 258, "수렴형 경계(섭입)");
        }
      },
      {
        label: "보존형", caption: "두 판이 경계에 나란한 방향으로 서로 어긋나는 경계다. 판이 새로 만들어지거나 사라지지 않으며 지진이 자주 일어난다.",
        draw(p) {
          // 단층선은 앞뒤 가운데. 앞 판 B는 왼쪽, 뒤 판 A는 오른쪽으로 밀려 있다
          const front = "M70 124L520 124L520 168L70 168Z", slab = "M70 168L520 168L520 214L70 214Z", s = 20;
          p.d(`M${150 + s} 48L${580 + s} 48L${550 + s} 86L${120 + s} 86Z`, { fill: p.lin(150, 0, 600, 0, "#cfc59a", [.5, "#ece4c6"], [1, "#d7c89c"]) });
          p.d(`M${550 + s} 86L${580 + s} 48L${580 + s} 92L${550 + s} 130Z`, { fill: "#d9c08f" }); p.d(`M${550 + s} 130L${580 + s} 92L${580 + s} 138L${550 + s} 176Z`, { fill: "#b9c0b4" });
          p.d(`M550 86L${550 + s} 86L${550 + s} 176L550 176Z`, { fill: "#a99468" });
          p.d("M70 124L100 86L550 86L520 124Z", { fill: p.lin(70, 0, 550, 0, "#d7c89c", [.5, "#f0e8cc"], [1, "#cfc59a"]) });
          p.d("M520 124L550 86L550 130L520 168Z", { fill: "#d9c08f" }); p.d("M520 168L550 130L550 176L520 214Z", { fill: "#b9c0b4" });
          p.d(front, { fill: "#ead7b4" }); p.stipple(front, 70, 124, 520, 168, 6); p.d(slab, { fill: "#c9cfc4" });
          // 어긋난 강줄기
          p.d(`M${352 + s} 48C${340 + s} 60 ${344 + s} 72 ${330 + s} 86L${342 + s} 86C${356 + s} 72 ${352 + s} 60 ${364 + s} 48Z`, { fill: "#a9cfe6", width: 1 });
          p.d("M296 86C286 98 290 110 276 124L290 124C304 110 300 98 308 86Z", { fill: "#a9cfe6", width: 1 });
          p.d("M276 124L290 124L290 130L276 130Z", { fill: "#a9cfe6", width: 1 });
          p.l(100, 86, 570, 86, { width: 2.6, stroke: p.red });
          p.block(420, 66, 500, 66, { size: 10, fill: p.ink }); p.block(236, 106, 156, 106, { size: 10, fill: p.ink });
          p.t(250, 68, "판 A", { size: 18 }); p.t(440, 106, "판 B", { size: 18 });
          p.lead([112, 85], [88, 58]); p.t(76, 44, "변환 단층", { size: 17 });
          p.lead([364, 62], [396, 34]); p.t(400, 26, "끊어져 어긋난 강", { size: 17, align: "left" });
          p.name(300, 246, "보존형 경계");
        }
      }
    ]
  },
  {
    code: "1-03-03",
    title: "그대로 놓은 공과 수평으로 던진 공",
    caption: "공의 위치를 같은 시간 간격으로 나타냈다. 두 공이 같은 높이에서 동시에 출발하고 공기 저항을 무시하면, 같은 시각에 두 공의 높이가 같다. 수평으로 던진 공의 수평 이동 간격은 일정하다.",
    height: 300,
    draw(p) {
      const y0 = 34, k = 12, ys = [0, 1, 4, 9, 16].map(n => y0 + n * k), x1 = 120, x2 = 300, u = 64, base = ys[4] + 9;
      ys.forEach((y, i) => p.l(x1, y, x2 + i * u, y, { width: 1, dash: [4, 4], stroke: "#6f7674" }));
      for (let i = 1; i < 5; i++) p.l(x2 + i * u, ys[i], x2 + i * u, base, { width: 1, dash: [4, 4], stroke: "#6f7674" });
      p.l(x1, y0, x1, ys[4], { width: 1.3 });
      p.curve(Array.from({ length: 17 }, (_, i) => [x2 + i * u / 4, y0 + k * (i / 4) ** 2]), { width: 1.5 });
      p.r(40, base, 560, 9, { fill: p.lin(0, base, 0, base + 9, "#c9cfcd", "#ffffff"), stroke: false }); p.l(40, base, 600, base);
      ys.forEach((y, i) => { p.ball(x1, y, 9, i ? "#c3d8e6" : "#7fb0d2"); p.ball(x2 + i * u, y, 9, i ? "#f0cabd" : "#e08a78"); });
      p.a(x2 + 10, y0, x2 + 62, y0, { stroke: p.red, width: 2, head: 14 });
      p.t(x2 + 70, y0 - 12, "처음 속도", { size: 17, align: "left" });
      p.a(56, 84, 56, 150); p.t(56, 166, "중력", { size: 17 });
      const d = base + 22;
      for (let i = 0; i < 5; i++) p.l(x2 + i * u, d - 7, x2 + i * u, d + 7, { width: 1.2 });
      for (let i = 0; i < 4; i++) p.equal(x2 + i * u, d, x2 + (i + 1) * u, d);
      p.t(600, base + 21, "지면", { size: 17, align: "right" });
      p.name(x1, 284, "(가) 그대로 놓음");
      p.name(x2 + 128, 284, "(나) 수평으로 던짐");
    }
  },
  {
    code: "1-03-04",
    title: "같은 충격량과 서로 다른 제동 시간",
    caption: "오른쪽을 +로 두었다. 두 힘–시간 그래프에서 색칠한 부분의 부호 있는 넓이는 각각 −2.4 N·s다. 같은 물체를 멈출 때 제동 시간을 두 배로 하면 평균 힘의 크기는 절반이 된다.",
    height: 270,
    draw(p) {
      const graph = (x, seconds, force, name) => {
        const y = 50, w = seconds * 440, h = -force * 12;
        p.r(x, y, w, h, { fill: p.blue, stroke: false });
        p.a(x, 222, x, 18, { width: 1.3, head: 11 });
        p.a(x, y, x + 218, y, { width: 1.3, head: 11 });
        p.poly([[x, y + h], [x + w, y + h], [x + w, y], [x + 198, y]], { width: 2.3, stroke: p.navy });
        p.t(x - 7, y, "0", { size: 17, align: "right" });
        p.t(x - 7, y + h, "−" + -force, { size: 17, align: "right" });
        p.vertical(x - 7 - p.width("−12", 17), { text: "힘", unit: "(N)", top: 18 });
        p.t(x + 212, y + 18, "시간(s)", { size: 17 });
        p.t(x + w, y - 14, String(seconds), { size: 17 });
        p.t(x + w / 2, y + h / 2, "−2.4" + UNIT_GAP + "N·s", { size: 17 });
        p.name(x + 100, 252, name);
      };
      graph(82, .2, -12, "(가) 짧게 제동");
      graph(396, .4, -6, "(나) 길게 제동");
    }
  },
  {
    code: "1-03-05",
    title: "세포막을 지나는 산소와 효소가 낮추는 에너지",
    caption: "(가) 산소는 농도가 높은 쪽에서 낮은 쪽으로 세포막을 지나 순확산한다. (나) 효소는 반응의 활성화 에너지를 낮춘다. 두 반응 경로의 처음과 끝 에너지는 같다.",
    draw(p) {
      const x0 = 20, x1 = 270, y0 = 22, y1 = 226;
      const mid = x => 126 - 5 * Math.sin((x - x0) / 46);
      for (let x = x0 + 5.5; x < x1; x += 9.2) {
        for (const s of [-1, 1]) {
          const y = mid(x) + s * 20;
          for (const k of [-2, 2]) p.curve([[x + k, y - s * 4], [x + k + 1.1, y - s * 9], [x + k - 1.1, y - s * 13], [x + k, y - s * 18]], { width: .9, stroke: "#7d6a4b" });
          p.c(x, y, 4.3, { fill: p.sand, width: 1 });
        }
      }
      p.r(x0, y0, x1 - x0, y1 - y0, { width: 1.3 });
      const oxygen = (x, y, turn) => p.at(x, y, () => { p.c(-4.6, 0, 5.4, { fill: p.rose, width: 1.1 }); p.c(4.6, 0, 5.4, { fill: p.rose, width: 1.1 }); }, { turn });
      [[110, 44, .4], [146, 62, -.6], [182, 40, .2], [212, 66, 1], [246, 46, -.3], [88, 76, 1.2], [122, 84, 0], [184, 82, -.9], [236, 86, .5], [60, 62, -.2]].forEach(o => oxygen(...o));
      [[120, 184, .5], [196, 176, -.4], [226, 208, .1]].forEach(o => oxygen(...o));
      p.r(150, 90, 14, 70, { fill: "#fff", stroke: false, alpha: .0001 });
      p.a(157, 88, 157, 178, { stroke: p.red, width: 2, head: 15 });
      p.t(30, 40, "세포 밖", { size: 17, align: "left" });
      p.t(30, 208, "세포 안", { size: 17, align: "left" });
      p.lead([251, 50], [286, 62]);
      p.t(290, 64, "산소", { size: 17, align: "left" });
      p.lead([262, 128], [286, 132]);
      p.t(290, 133, "세포막", { size: 17, align: "left" });

      const x = 386, y = 226;
      p.a(x, y, x, 24, { width: 1.3, head: 11 });
      p.a(x, y, 630, y, { width: 1.3, head: 11 });
      p.vertical(x, { text: "에너지", top: 24 });
      p.t(630, 244, "반응의 진행", { size: 17, align: "right" });
      p.d("M386 144L424 144C456 144 456 52 486 52C522 52 518 196 552 196L620 196", { width: 2.3 });
      p.d("M424 144C452 144 460 98 486 98C514 98 522 196 552 196", { width: 2.3, stroke: p.red, dash: [7, 4] });
      p.t(412, 128, "반응물", { size: 17 });
      p.t(592, 180, "생성물", { size: 17 });
      p.lead([517, 90], [530, 80]);
      p.t(534, 72, "효소가 없을 때", { size: 17, align: "left" });
      p.lead([513, 130], [494, 146]);
      p.t(478, 164, "효소가\n있을 때", { size: 17, color: p.red });
      p.name(145, 262, "(가)");
      p.name(500, 262, "(나)");
    }
  },
  {
    code: "1-03-06",
    title: "DNA에서 아미노산 사슬까지",
    caption: "전사에서 DNA의 정보가 mRNA로 옮겨진다. 번역에서는 리보솜이 mRNA의 코돈을 읽어 아미노산을 연결한다. 그림의 AUG는 메티오닌, GCU는 알라닌을 지정하는 코돈이다.",
    height: 260,
    draw(p) {
      const cx = 52, r = 19, top = 24, turn = 48, n = 7, h = 9;
      const strand = (phase, from) => {
        const edge = side => Array.from({ length: 13 }, (_, i) => { const y = from + i * turn / 24; return [cx + r * Math.cos(2 * Math.PI * (y - top) / turn + phase), y + side * h / 2]; });
        p.poly([...edge(-1), ...edge(1).reverse()], { closed: true, width: 1, fill: phase ? p.lin(cx - r, 0, cx + r, 0, "#7ea9cb", "#cfe0ee", "#7ea9cb") : p.lin(cx - r, 0, cx + r, 0, "#d99a84", "#f4d9cf", "#d99a84") });
      };
      for (let y = top + 3; y < top + n * turn / 2 - 2; y += 6) { const w = r * Math.cos(2 * Math.PI * (y - top) / turn); if (Math.abs(w) > 6) p.l(cx - w, y, cx + w, y, { width: 1.1, stroke: "#7d8482" }); }
      for (const back of [true, false]) for (let i = 0; i < n; i++) { const even = i % 2 === 0; strand(back === even ? 0 : Math.PI, top + i * turn / 2); }
      p.t(cx, 232, "DNA", { size: 18 });
      p.a(82, 110, 140, 110); p.t(110, 90, "전사", { size: 18 });

      // 기출처럼 뼈대 위에 염기를 세운 mRNA
      const x0 = 152, y0 = 126, g = 25;
      [..."AUGGCU"].forEach((s, i) => { const x = x0 + 8 + i * g; p.d(`M${x} ${y0}L${x} ${y0 - 24}C${x} ${y0 - 33} ${x + 21} ${y0 - 33} ${x + 21} ${y0 - 24}L${x + 21} ${y0}Z`, { fill: p.lin(x, 0, x + 21, 0, "#f3cfc3", "#fdf1ec", "#eebcab"), width: 1.2 }); p.t(x + 10.5, y0 - 13, s, { size: 17 }); });
      p.r(x0, y0, 6 * g + 12, 7, { fill: p.lin(0, y0, 0, y0 + 7, "#f0b9a8", "#c98873"), width: 1.2 });
      for (const i of [0, 3]) { const x = x0 + 8 + i * g; p.poly([[x, 141], [x, 148], [x + 71, 148], [x + 71, 141]], { width: 1 }); p.t(x + 35.5, 163, "코돈", { size: 16 }); }
      p.t(x0 + 81, 232, "mRNA", { size: 18 });
      p.a(326, 110, 384, 110); p.t(354, 90, "번역", { size: 18 });

      // 2010학년도 9월 모의평가 생물Ⅱ 문항의 리보솜
      const rx = 510, w = 240, k = w / 1370, by = 198;
      p.part("ribosome", rx, by, w, { line: 1, tint: i => i < 2 ? "#c9d9ae" : i < 41 ? "#f2c3b4" : "#dfe7f0" });
      const ry = by - 557 * k, at = (x, y) => [rx - w / 2 + x * k, ry + y * k];
      const [ax, ay] = at(820, 100), [px, py] = at(692, 100);
      p.l(ax, ay, ax + 8, 74, { width: 1.4 }); p.l(ax + 8, 74, ax - 30, 62, { width: 1.4 });
      p.c(ax - 32, 61, 11, { fill: p.rad(ax - 36, 57, 17, "#fff6d6", "#f0c95c"), width: 1.3 });
      p.at(ax + 9, 72, () => p.r(-10, -10, 20, 20, { fill: p.lin(-10, -10, 10, 10, "#eaf4ee", "#8fc0a2"), width: 1.3 }), { turn: .35 });
      p.lead([ax - 38, 51], [ax - 50, 36]); p.t(ax - 54, 26, "메티오닌", { size: 17 });
      p.lead([ax + 16, 62], [ax + 32, 36]); p.t(ax + 40, 26, "알라닌", { size: 17 });
      p.lead([rx + 58, 140], [rx + 76, 126]); p.t(rx + 80, 120, "리보솜", { size: 17, align: "left" });
      p.lead([px - 12, py + 30], [px - 72, py + 10]); p.t(px - 76, py + 4, "tRNA", { size: 17, align: "right" });
      p.t(rx, 232, "아미노산 사슬의 앞부분", { size: 18 });
    }
  },
  {
    code: "2-01-01",
    title: "같은 화석으로 두 지역의 지층 대비",
    caption: "지역 X와 Y에서 뒤집히지 않은 지층을 비교한다. 같은 종류의 표준 화석(암모나이트)이 나온 층은 비슷한 시기에 쌓였다고 판단할 수 있다. 점선은 그 층의 위아래 경계를 잇는다.",
    height: 290,
    draw(p) {
      const beds = {
        sand(x, y, w, h) { p.r(x, y, w, h, { fill: "#f6e7c3" }); for (let j = 0; j * 9 + 7 < h; j++) for (let i = 0; i * 11 + 6 < w - 2; i++) p.c(x + 6 + i * 11 + (j % 2) * 5, y + 7 + j * 9, 1.2, { fill: p.ink, stroke: false }); },
        shale(x, y, w, h) { p.r(x, y, w, h, { fill: "#d5dfe6" }); for (let j = 0; j * 9 + 8 < h; j++) for (let i = 0; i < 5; i++) { const a = x + 5 + i * 24 + (j % 2) * 10; if (a < x + w - 8) p.l(a, y + 8 + j * 9, Math.min(a + 13, x + w - 3), y + 8 + j * 9, { width: 1 }); } },
        lime(x, y, w, h) { p.r(x, y, w, h, { fill: "#e6ead9" }); const n = Math.round(h / 14), d = h / n; for (let j = 0; j < n; j++) { if (j) p.l(x, y + j * d, x + w, y + j * d, { width: 1 }); for (let i = 0; i < 4; i++) { const a = x + 15 + i * 30 + (j % 2) * 15; if (a < x + w - 3) p.l(a, y + j * d, a, y + j * d + d, { width: 1 }); } } },
        gravel(x, y, w, h) { p.r(x, y, w, h, { fill: "#eadccb" }); for (let j = 0; j * 15 + 14 < h; j++) for (let i = 0; i * 19 + 22 < w; i++) p.oval(x + 11 + i * 19 + (j % 2) * 7, y + 9 + j * 15, 5 + (i + j) % 3, 4, { fill: "#fff", width: 1, turn: (i * 7 + j * 3) % 5 * .3 - .6 }); }
      };
      const shell = (x, y) => p.part("ammonite", x, y + 23, 60, { tint: "#e3bf8c", line: 1.1, halo: 3.5 });
      const column = (x, name, rows) => {
        let y = 26; const at = {};
        for (const [kind, h] of rows) { beds[kind](x, y, 112, h); at[kind] = [y, y + h]; y += h; }
        p.name(x + 56, 268, name);
        return at;
      };
      const a = column(130, "지역 X", [["sand", 56], ["lime", 58], ["shale", 48], ["gravel", 58]]);
      const b = column(398, "지역 Y", [["sand", 92], ["lime", 58], ["shale", 70]]);
      shell(186, (a.lime[0] + a.lime[1]) / 2);
      shell(454, (b.lime[0] + b.lime[1]) / 2);
      for (const i of [0, 1]) p.l(242, a.lime[i], 398, b.lime[i], { dash: [6, 4], stroke: p.red });
      p.t(320, 74, "같은 표준 화석이\n나온 층", { size: 17 });
      p.a(92, 34, 92, 238); p.t(92, 20, "새로움", { size: 17 }); p.t(92, 256, "오래됨", { size: 17 });
      [["sand", "사암"], ["lime", "석회암"], ["shale", "셰일"], ["gravel", "역암"]].forEach(([k, name], i) => { beds[k](536, 60 + i * 40, 30, 24); p.t(574, 73 + i * 40, name, { size: 16, align: "left" }); });
    }
  },
  {
    code: "2-01-02",
    title: "가상의 모래밭에서 달라지는 형질의 비율",
    caption: "같은 종의 달팽이에 밝은 껍데기와 짙은 껍데기라는 유전되는 변이가 있다. 밝은 모래에서 밝은 껍데기 개체가 평균적으로 더 많은 자손을 남기면, 여러 세대에 걸쳐 그 형질의 비율이 높아진다. 그림의 개체 수는 예시다.",
    height: 270,
    draw(p) {
      const snail = (x, y, dark) => {
        const w = 50, k = w / 363, sx = x - w / 2 + 250 * k, sy = y - 107 * k;
        p.part("snail", x, y, w, { line: 1.4, tint: "#dcc9a0", fills: { 2: dark ? p.rad(215, 50, 190, "#c79468", "#8a5735", "#5e3820") : p.rad(215, 50, 190, "#fffaea", "#f5e2ae", "#dcbf7c") } });
        const t = n => { const a = .55 - n * .3, r = 1 - n / 46; return [sx + 101 * k * r * Math.cos(a), sy + 88 * k * r * Math.sin(a)]; };
        p.curve(Array.from({ length: 42 }, (_, n) => t(n)), { width: 1.1, stroke: dark ? "#2c1a0e" : p.ink });
      };
      const field = (x, name, darks) => {
        p.r(x, 24, 250, 150, { fill: p.lin(0, 24, 0, 174, "#fdf8e8", "#f0dfb4"), width: 1.3 });
        for (let i = 0; i < 46; i++) p.c(x + 8 + (i * 67) % 236, 32 + (i * 41) % 136, .9, { fill: "#8f8666", stroke: false });
        for (let i = 0; i < 8; i++) snail(x + 38 + (i % 4) * 58, 86 + (i > 3) * 68, darks.includes(i));
        p.t(x + 125, 194, "밝은 껍데기 " + (8 - darks.length) + ", 짙은 껍데기 " + darks.length, { size: 17 });
        p.name(x + 125, 234, name);
      };
      field(20, "(가) 처음 세대", [1, 3, 4, 6]);
      field(370, "(나) 여러 세대 뒤", [2, 5]);
      p.a(284, 104, 356, 104);
      p.t(319, 84, "번식", { size: 17 });
    }
  },
  {
    code: "2-01-03",
    title: "아연 조각을 넣기 전과 반응한 뒤",
    caption: "(가) 푸른색 황산 구리(Ⅱ) 수용액에 아연 조각을 넣는다. (나) 표면에서 아연이 전자를 내놓고(산화), 동시에 Cu²⁺이 그 전자를 받는다(환원). (다) 아연 표면에 구리가 석출된다. 반응에 참여하지 않는 이온은 생략하고 입자의 수는 단순화했다.",
    height: 270,
    draw(p) {
      const strip = (x, after) => {
        p.r(x - 9, 30, 18, 142, { fill: p.lin(x - 9, 0, x + 9, 0, "#eef0f0", "#9fa8aa"), width: 1.3 }); p.poly([[x - 9, 30], [x - 5, 26], [x + 13, 26], [x + 9, 30]], { closed: true, fill: "#f4f6f6", width: 1.1 }); p.poly([[x + 9, 30], [x + 13, 26], [x + 13, 168], [x + 9, 172]], { closed: true, fill: "#858e90", width: 1.1 });
        if (!after) return p.r(x - 9, 96, 22, 74, { fill: "#8cc3df", alpha: .28, stroke: false });
        const lumps = [[-9, 100], [-13, 108], [-11, 116], [-16, 124], [-12, 132], [-17, 141], [-13, 150], [-16, 160], [-11, 168], [-12, 177], [-2, 180], [6, 183], [14, 178], [19, 172], [15, 162], [20, 153], [16, 144], [21, 135], [16, 126], [19, 116], [15, 108], [13, 100]];
        p.curve([[x - 9, 94], ...lumps.map(([a, b]) => [x + a, b]), [x + 13, 92], [x + 2, 97]], { closed: true, fill: p.lin(x - 17, 0, x + 21, 0, "#e9b795", [.4, "#cf8257"], [1, "#9a5230"]), width: 1.3 });
        for (const [a, c] of [[-6, 112], [4, 120], [10, 134], [-4, 138], [6, 152], [-6, 160], [10, 168]]) p.arc(x + a, c, 4, .3, 2.6, { width: .9 });
      };
      const ion = (x, y, text, color) => { p.ball(x, y, 17, color); p.t(x, y + 1, text, { size: 14 }); };
      p.beaker(90, 212, 140, 156, 110, "#8cc3df", () => strip(90, false));
      for (const [x, y] of [[48, 130], [132, 146], [54, 176]]) ion(x, y, "Cu²⁺", "#8fc1e3");
      p.lead([100, 38], [124, 22]);
      p.t(128, 18, "아연", { size: 17, align: "left" });
      p.beaker(550, 212, 140, 156, 110, "#d3e6ee", () => strip(550, true));
      for (const [x, y] of [[508, 130], [594, 146], [512, 176]]) ion(x, y, "Zn²⁺", "#d3d9da");
      p.lead([566, 112], [584, 24]);
      p.t(588, 18, "구리", { size: 17, align: "left" });

      p.r(216, 40, 208, 164, { fill: "#eef6fa", stroke: false });
      p.r(216, 40, 74, 164, { fill: p.lin(216, 0, 290, 0, "#e9ecec", "#b7bfc1"), stroke: false });
      p.l(290, 40, 290, 204, { width: 1.3 });
      p.r(216, 40, 208, 164, { width: 1.3 });
      p.t(240, 56, "아연", { size: 16 });
      p.ball(266, 88, 19, "#b9c1c3"); p.t(266, 89, "Zn", { size: 16 });
      p.a(290, 88, 360, 88, { width: 1.5 });
      p.ball(384, 88, 20, "#d3d9da"); p.t(384, 89, "Zn²⁺", { size: 15 });
      p.t(326, 70, "산화", { size: 17 });
      p.ball(384, 164, 20, "#8fc1e3"); p.t(384, 165, "Cu²⁺", { size: 15 });
      p.a(362, 164, 330, 164, { width: 1.5 });
      p.ball(309, 164, 19, "#d08a62"); p.t(309, 165, "Cu", { size: 16 });
      p.t(350, 190, "환원", { size: 17 });
      p.ca(262, 108, 250, 136, 256, 160, 288, 164, { stroke: p.red });
      p.t(238, 140, "2e⁻", { size: 17, color: p.red });
      p.a(174, 124, 206, 124);
      p.a(434, 124, 466, 124);
      p.name(90, 248, "(가) 반응 전");
      p.name(320, 248, "(나) 아연 표면");
      p.name(550, 248, "(다) 반응 후");
    }
  },
  {
    code: "2-01-04",
    title: "산과 염기가 반응할 때 생기는 물과 남는 이온",
    caption: "수소 이온은 네 개로 고정했다. H⁺과 OH⁻이 하나씩 반응해 물 분자 하나가 새로 생기며, 짝이 없는 이온은 남는다. 원래 있던 물과 반응에 참여하지 않는 이온은 생략했다.",
    height: 270,
    states: [2, 4, 6].map(count => ({
      label: "OH⁻ " + count + "개 넣기",
      draw(p) {
        const ball = (x, y, r, text, color) => { p.ball(x, y, r, color); p.t(x, y + 1, text, { size: 14 }); };
        const proton = (x, y) => ball(x, y, 13, "H⁺", "#f3dfa6"), hydroxide = (x, y) => ball(x, y, 16, "OH⁻", "#e9aa9d"), water = (x, y) => ball(x, y, 17, "H₂O", "#cfe3f0");
        const base = 196, glass = (x, w) => p.beaker(x, base, w, 154, 112, "#d3e6ee");
        glass(88, 136); glass(286, 152); glass(530, 186);
        p.t(187, 124, "+", { size: 26 });
        p.a(382, 124, 420, 124);
        [[56, 110], [112, 104], [70, 156], [118, 158]].forEach(o => proton(...o));
        [[242, 112], [330, 156], [286, 128], [322, 104], [246, 160], [290, 172]].slice(0, count).forEach(o => hydroxide(...o));
        const made = Math.min(4, count), places = [[466, 122], [596, 116], [484, 164], [582, 164], [532, 124], [533, 172]];
        places.slice(0, made).forEach(o => water(...o));
        for (let i = made; i < 4; i++) proton(...places[i]);
        for (let i = 4; i < count; i++) hydroxide(...places[i]);
        p.t(88, 220, "H⁺ 4개", { size: 17 });
        p.t(286, 220, "OH⁻ " + count + "개", { size: 17 });
        p.t(530, 220, "H₂O " + made + "개" + (count < 4 ? ", H⁺ " + (4 - count) + "개" : count > 4 ? ", OH⁻ " + (count - 4) + "개" : ""), { size: 17 });
        p.name(88, 250, "(가) 산성 용액");
        p.name(286, 250, "(나) 염기성 용액");
        p.name(530, 250, "(다) 혼합 용액");
      }
    }))
  },
  {
    code: "2-01-05",
    title: "발열 반응과 흡열 반응의 에너지 수준",
    caption: "두 반응을 같은 에너지 눈금으로 비교했다. 생성물의 에너지가 반응물보다 낮으면 주위로 에너지를 방출하고, 높으면 주위에서 에너지를 흡수한다.",
    height: 270,
    draw(p) {
      const graph = (x, exo, name) => {
        const y = 200, hi = 106, lo = 166, from = exo ? hi : lo, to = exo ? lo : hi, color = exo ? p.red : p.navy;
        p.a(x, y, x, 22, { width: 1.3, head: 11 }); p.a(x, y, x + 248, y, { width: 1.3, head: 11 });
        p.vertical(x, { text: "에너지", top: 22 });
        p.t(x + 248, y + 17, "반응의 진행", { size: 17, align: "right" });
        p.d(`M${x + 1} ${from}L${x + 48} ${from}C${x + 78} ${from} ${x + 78} 44 ${x + 104} 44C${x + 132} 44 ${x + 130} ${to} ${x + 160} ${to}L${x + 232} ${to}`, { width: 2.3 });
        p.l(x + (exo ? 48 : 1), exo ? hi : lo, x + 232, exo ? hi : lo, { width: 1, dash: [4, 3] });
        p.t(x + 36, from - 15, "반응물", { size: 17 });
        p.t(x + 200, to + (exo ? 17 : -15), "생성물", { size: 17 });
        p.a(x + 184, from, x + 184, to, { stroke: color, width: 2, head: 14 });
        p.t(x + 192, 137, exo ? "방출" : "흡수", { size: 18, align: "left", color });
        p.name(x + 110, 250, name);
      };
      graph(48, true, "(가) 발열 반응");
      graph(376, false, "(나) 흡열 반응");
    }
  },
  {
    code: "2-02-01",
    title: "연못에서 생물과 환경이 만나는 세 가지 예",
    caption: "연못 생태계에서 빛은 수초의 광합성(가), 물에 녹은 산소는 붕어의 호흡(나), 수온은 세균과 균류 같은 분해자의 활동(다)에 영향을 준다. 생물의 크기 비율은 실제와 다르다.",
    height: 320,
    draw(p) {
      p.r(16, 12, 608, 80, { fill: p.lin(0, 12, 0, 92, "#eef5fa", "#ffffff"), stroke: false });
      p.d("M16 92C30 88 44 96 58 92C72 88 86 96 100 92C114 88 128 96 142 92C156 88 170 96 184 92C198 88 212 96 226 92C240 88 254 96 268 92C282 88 296 96 310 92C324 88 338 96 352 92C366 88 380 96 394 92C408 88 422 96 436 92C450 88 464 96 478 92C492 88 506 96 520 92C534 88 548 96 562 92C576 88 590 96 604 92C612 90 618 92 624 93L624 290L16 290Z", { fill: p.lin(0, 92, 0, 270, "#a5cbe2", "#e3f0f7"), stroke: "#5f8dab", width: 1.2 });
      const bed = "M16 250C90 240 150 262 240 256C330 250 380 268 460 262C530 256 580 246 624 250";
      p.d(bed + "L624 308L16 308Z", { fill: p.lin(0, 246, 0, 308, "#c9a877", "#e9d9b8"), stroke: false }); p.d(bed);
      p.sun(58, 48, 15);
      // 검정말: 마디마다 가는 잎이 돌려난다
      const weed = (x, y, h, lean) => {
        const at = t => [x + lean * t * t + 3 * Math.sin(t * 5), y - h * t], n = Math.round(h / 11);
        p.curve(Array.from({ length: 13 }, (_, i) => at(i / 12)), { width: 2.4, stroke: "#4b7340" });
        for (let i = 1; i <= n; i++) {
          const [a, b] = at(i / n), s = 1.12 - .5 * i / n;
          for (const [dx, dy, back] of [[-9, -11, 1], [9, -11, 1], [-19, -5], [19, -5], [-15, 3], [15, 3]]) {
            const ex = a + dx * s, ey = b + dy * s, nx = -dy * .17, ny = dx * .17;
            p.d(`M${a} ${b}Q${a + dx * s * .5 + nx} ${b + dy * s * .5 - Math.abs(ny) - 2} ${ex} ${ey}Q${a + dx * s * .5 - nx} ${b + dy * s * .5 + Math.abs(ny) + 1} ${a} ${b}Z`, { fill: back ? "#6f9a5a" : p.lin(a, b, ex, ey, "#7dab64", "#c3dfae"), width: .9 });
          }
        }
      };
      weed(70, 250, 108, -8); weed(112, 252, 128, 6); weed(152, 256, 94, 12);
      p.part("rock", 190, 262, 40, { tint: "#b9b2a4", line: 1.3 }); p.part("stone", 32, 256, 24, { tint: "#b9b2a4", line: 1.3 });
      for (const dx of [0, 32, 64]) p.a(92 + dx, 50, 108 + dx * .8, 116, { stroke: "#c98a2b", width: 2, head: 15 });
      p.t(178, 62, "빛", { size: 18, align: "left" });

      // 붕어
      p.at(326, 176, () => {
        const body = p.lin(0, -38, 0, 34, [0, "#8f7c48"], [.35, "#cdb67a"], [.7, "#efe2b8"], [1, "#fbf5e0"]), fin = p.lin(0, -56, 0, 40, "#a8925a", "#dccb97");
        p.d("M60 -5C72 -11 84 -25 100 -31C95 -18 90 -9 90 1C91 11 96 22 101 34C85 28 73 14 60 8Z", { fill: fin });
        for (const [x, y] of [[94, -26], [91, -16], [87, -6], [87, 7], [91, 18], [95, 28]]) p.l(66, y * .16 + 1, x, y, { width: .8 });
        p.d("M-24 -34C-20 -46 -10 -55 0 -54C16 -52 34 -38 44 -15Z", { fill: fin });
        for (const [a, b, c, d] of [[-14, -35, -11, -51], [-4, -35, 1, -53], [7, -33, 13, -49], [18, -29, 25, -42], [29, -23, 34, -32]]) p.l(a, b, c, d, { width: .9 });
        p.d("M18 26C22 38 30 44 40 42C40 34 42 26 45 15Z", { fill: fin, width: 1.3 }); p.l(28, 26, 34, 39, { width: .8 }); p.l(35, 22, 39, 36, { width: .8 });
        p.d("M-16 31C-14 42 -8 48 2 47C4 41 6 36 8 29Z", { fill: fin, width: 1.3 }); p.l(-8, 34, -3, 44, { width: .8 });
        const shape = "M-80 3C-72 -7 -58 -25 -32 -34C-6 -42 26 -30 48 -12C54 -7 60 -6 64 -5L64 8C56 8 50 11 44 16C24 30 0 36 -24 32C-48 29 -68 16 -79 8C-82 6 -82 5 -80 3Z";
        p.d(shape, { fill: body, width: 1.6 });
        // 비늘은 머리 뒤부터 꼬리자루까지, 가장자리로 갈수록 줄인다
        for (let j = -3; j <= 3; j++) for (let i = 0; i < 10; i++) {
          const x = -26 + i * 9 + (Math.abs(j) % 2) * 4.5, y = j * 7.4 - 1, top = -33 * Math.cos((x + 14) / 52), low = 29 * Math.cos((x + 14) / 54);
          if (x < 54 && y > top + 7 && y < low - 6) p.arc(x, y, 4.8, -1.25, 1.25, { width: .85, stroke: "#5f5230" });
        }
        p.curve([[-26, -1], [0, -4], [30, -3], [62, 1]], { width: .9, stroke: "#5f5230" });
        p.curve([[-36, -30], [-29, -14], [-29, 6], [-38, 26]], { width: 1.5 });
        p.curve([[-45, -22], [-40, -8], [-41, 8], [-47, 18]], { width: .9 });
        p.d("M-28 10C-18 7 -6 12 -2 22C-12 25 -24 21 -28 10Z", { fill: fin, width: 1.2 }); p.l(-24, 12, -8, 20, { width: .8 }); p.l(-22, 15, -12, 22, { width: .8 });
        p.c(-58, -7, 5.6, { fill: p.rad(-58, -7, 5.6, "#fff", "#e9d48a"), width: 1.2 }); p.c(-58, -7, 2.9, { fill: p.ink, stroke: false }); p.c(-59, -8.2, 1, { fill: "#fff", stroke: false });
        p.curve([[-80, 4], [-74, 7], [-70, 7]], { width: 1.3 }); p.curve([[-71, -7], [-69, -8], [-67, -7]], { width: 1.1 });
      });
      const oxygen = (x, y, turn) => p.at(x, y, () => { p.ball(-4.4, 0, 5.4, "#e08a78", { width: 1 }); p.ball(4.4, 0, 5.4, "#e08a78", { width: 1 }); }, { turn });
      [[214, 122, .4], [240, 142, -.5], [206, 156, 1], [258, 112, .2]].forEach(o => oxygen(...o));
      p.ca(216, 168, 220, 180, 228, 184, 242, 182, { stroke: p.red, width: 2, head: 15 });
      p.lead([264, 106], [286, 72]); p.t(290, 62, "물에 녹은 산소", { size: 17, align: "left" });

      // 썩어 가는 잎과 확대한 분해자
      p.d("M424 262C440 244 476 236 506 248C492 268 452 276 424 262Z", { fill: p.lin(424, 240, 506, 270, "#c89b62", "#8a6238"), width: 1.3 });
      p.curve([[414, 268], [452, 258], [506, 248]], { width: 1.2 });
      for (const [x, y, a, b] of [[442, 261, 438, 252], [456, 257, 454, 245], [472, 255, 473, 242], [488, 252, 489, 243], [450, 260, 460, 269], [468, 256, 479, 264]]) p.l(x, y, a, b, { width: .9 });
      const cx = 486, cy = 174, cr = 46;
      p.c(462, 250, 7, { width: 1.1 }); p.l(456, 247, cx - 41, cy + 21, { width: 1, dash: [4, 3] }); p.l(469, 251, cx + 20, cy + 41, { width: 1, dash: [4, 3] });
      p.c(cx, cy, cr, { fill: p.rad(cx, cy, cr, "#ffffff", "#f4ead6"), width: 1.3 });
      for (const [x, y, t] of [[-28, -8, .5], [-16, -24, -.3], [-31, 10, -.5], [-12, 2, .2], [-20, 24, .7]]) p.at(cx + x, cy + y, () => { p.r(-7, -3.2, 14, 6.4, { round: 3.2, fill: p.lin(0, -3, 0, 3, "#e3f1e3", "#82b08c"), width: 1 }); }, { turn: t });
      for (const [x, h, l] of [[8, 36, -2], [22, 44, 4], [34, 26, 3]]) {
        const b = cy + 30 - (x - 8) * .25, tx = cx + x + l, ty = b - h;
        p.d(`M${cx + x - 1.6} ${b}C${cx + x - 1.6} ${b - h * .5} ${tx - 1.6} ${ty + 12} ${tx - 1.4} ${ty + 4}L${tx + 1.4} ${ty + 4}C${tx + 1.6} ${ty + 12} ${cx + x + 1.6} ${b - h * .5} ${cx + x + 1.6} ${b}Z`, { fill: "#f4f1e6", width: 1 });
        p.ball(tx, ty, 5.6, "#8d9a70", { width: 1 });
      }
      p.curve([[cx - 4, cy + 34], [cx + 8, cy + 31], [cx + 22, cy + 27], [cx + 36, cy + 24]], { width: 2.4 }); p.curve([[cx - 4, cy + 34], [cx + 8, cy + 31], [cx + 22, cy + 27], [cx + 36, cy + 24]], { width: 1, stroke: "#f4f1e6" });
      p.t(440, 114, "세균", { size: 16 }); p.lead([444, 124], [464, 146]); p.t(514, 114, "균류", { size: 16 }); p.lead([514, 124], [512, 138]);
      // 온도계
      p.at(586, 14, () => {
        p.d("M-5.5 76C-5.5 68 5.5 68 5.5 76L5.5 150C12 154 12 168 0 169C-12 168 -12 154 -5.5 150Z", { fill: p.lin(-6, 0, 6, 0, "#dfe8ec", "#ffffff", "#cfdbe1"), width: 1.4 });
        p.d("M-2 112L2 112L2 152C7 155 7 165 0 165C-7 165 -7 155 -2 152Z", { fill: p.lin(-4, 0, 4, 0, "#e88b7e", "#b23b3b"), stroke: false });
        for (let i = 0; i < 9; i++) p.l(5.5, 80 + i * 8, i % 4 ? -1 : -4, 80 + i * 8, { width: .9 });
      });
      p.t(586, 62, "수온", { size: 18 });
      p.a(570, 170, 538, 174, { stroke: p.red, width: 2, head: 15 });
      p.r(16, 12, 608, 296, { width: 1.3 });
      p.t(112, 286, "(가) 수초"); p.t(326, 286, "(나) 붕어"); p.t(486, 290, "(다) 분해자");
    }
  },
  {
    code: "2-02-02",
    title: "먹이 하나가 줄어들면 먹이그물은 어떻게 달라질까?",
    caption: "",
    height: 300,
    states: [
      { label: "먹이 두 가지", reduced: false, caption: "화살표는 먹이에서 그것을 먹는 생물로 향한다. 잠자리 유충은 물벼룩과 모기 유충을 모두 먹는다. 생물의 크기 비율은 실제와 다르다." },
      { label: "물벼룩 감소", reduced: true, caption: "물벼룩이 줄어도 잠자리 유충이 모기 유충을 먹는 경로가 남는다. 여러 먹이 경로는 한 종류의 감소가 주는 영향을 줄일 수 있다." }
    ].map(({ label, reduced, caption }) => ({
      label, caption,
      draw(p) {
        const nymph = () => {
          for (const s of [-1, 1]) {
            for (const [a, c, e] of [[[-20, 9], [-29, 24], [-45, 32]], [[-10, 10], [-11, 27], [-22, 40]], [[2, 10], [13, 27], [7, 43]]]) {
              p.l(a[0], a[1] * s, c[0], c[1] * s, { width: 5 }); p.l(a[0], a[1] * s, c[0], c[1] * s, { width: 2.8, stroke: "#c9bd84" });
              p.l(c[0], c[1] * s, e[0], e[1] * s, { width: 3.2 }); p.l(c[0], c[1] * s, e[0], e[1] * s, { width: 1.3, stroke: "#c9bd84" }); p.l(e[0], e[1] * s, e[0] - 5, e[1] * s + 2 * s, { width: 1.1 });
            }
          }
          p.curve([[-8, 0], [0, -11], [24, -14], [48, -11], [64, -6], [70, 0], [64, 6], [48, 11], [24, 14], [0, 11]], { closed: true, width: 1.6, fill: p.lin(0, -14, 0, 14, "#b9ab6c", [.35, "#efe8c4"], [1, "#94864a"]) });
          for (const [x, h] of [[14, 13], [24, 14], [34, 13], [44, 11.5], [54, 9], [63, 6]]) p.curve([[x, -h], [x + 3, 0], [x, h]], { width: 1 });
          p.poly([[68, -3], [82, -7], [70, 0], [82, 0], [70, 1], [82, 7], [68, 3]], { closed: true, fill: p.lin(68, 0, 82, 0, "#a99d68", "#e6ddb0"), width: 1.1 });
          p.curve([[-30, 0], [-26, -10], [-10, -12], [2, -9], [4, 0], [2, 9], [-10, 12], [-26, 10]], { closed: true, width: 1.6, fill: p.lin(0, -12, 0, 12, "#a39558", [.35, "#dfd6a6"], [1, "#857741"]) });
          for (const s of [-1, 1]) p.curve([[-8, s * 4], [6, s * 3], [26, s * 7], [28, s * 11], [8, s * 12], [-6, s * 9]], { closed: true, fill: p.lin(-8, 0, 28, 0, "#f7f2d6", "#c9bd84"), width: 1.1 });
          p.curve([[-50, 0], [-46, -9], [-34, -11], [-27, -6], [-26, 0], [-27, 6], [-34, 11], [-46, 9]], { closed: true, width: 1.6, fill: p.lin(0, -11, 0, 11, "#b9ab6c", [.4, "#efe8c4"], [1, "#94864a"]) });
          for (const s of [-1, 1]) { p.oval(-40, s * 9, 6, 5, { fill: p.rad(-42, s * 9 - 2, 7, "#b6c48d", "#3d4a26") }); p.curve([[-49, s * 3], [-56, s * 7], [-62, s * 8]], { width: 1.1 }); }
        };
        const flea = () => {
          p.curve([[4, -22], [-10, -36], [-26, -40]], { width: 1.8 });
          p.curve([[4, -22], [-4, -40], [-14, -50]], { width: 1.8 });
          for (const [x, y, a, b] of [[-16, -38, -22, -48], [-22, -39.5, -34, -46], [-26, -40, -38, -38], [-10, -47, -10, -58], [-14, -50, -20, -60], [-14, -50, -26, -54]]) p.l(x, y, a, b, { width: 1 });
          p.curve([[-8, -28], [2, -33], [12, -28], [24, -14], [29, 4], [24, 22], [12, 32], [22, 50], [4, 34], [-8, 28], [-15, 14], [-14, 0], [-10, -8], [-16, -14], [-14, -22]], { closed: true, width: 1.7, fill: p.rad(-2, -8, 44, "#ffffff", [.5, "#e6efd6"], [1, "#a9c08c"]) });
          p.curve([[-10, -14], [0, -16], [10, -6], [12, 8], [6, 22], [-4, 27]], { width: 6 }); p.curve([[-10, -14], [0, -16], [10, -6], [12, 8], [6, 22], [-4, 27]], { width: 4.2, stroke: "#93b06c" });
          p.curve([[-6, -8], [-10, 4], [-6, 12]], { width: 1 });
          p.curve([[-2, -6], [-6, 8], [-2, 16]], { width: 1 });
          for (const [x, y] of [[20, 0], [21, 10], [17, 19]]) p.ball(x, y, 4.4, "#e6c97c", { width: 1 });
          p.c(-5, -22, 4, { fill: p.ink, stroke: false });
        };
        const wriggler = () => {
          p.curve([[-34, -17], [-26, -12], [-16, -6], [0, 0], [16, 1], [32, -5], [44, -17]], { width: 13 });
          p.curve([[-34, -17], [-26, -12], [-16, -6], [0, 0], [16, 1], [32, -5], [44, -17]], { width: 10, stroke: "#c3ad76" }); p.curve([[-34, -19], [-26, -14], [-16, -8], [0, -2], [16, -1], [32, -7], [43, -18]], { width: 4, stroke: "#efe4c2" });
          for (const [x, y, a] of [[-4, -1, 1.4], [8, 1.5, 1.55], [20, 0, 1.9], [31, -4.5, 2.2], [39, -11.5, 2.5]]) { const c = Math.cos(a) * 6.5, s = Math.sin(a) * 6.5; p.l(x - c, y - s, x + c, y + s, { width: 1 }); p.l(x + c, y + s, x + c * 2, y + s * 2, { width: 1 }); }
          p.poly([[40, -19], [42, -38], [48, -38], [50, -19]], { closed: true, fill: p.lin(40, 0, 50, 0, "#d9c794", "#8f7948"), width: 1.3 });
          p.poly([[49, -14], [62, -15], [63, -11], [51, -8]], { closed: true, fill: "#d9c9a0", width: 1.1 });
          p.oval(-24, -10, 13.5, 11.5, { fill: p.rad(-28, -16, 20, "#f4ebcb", "#a68f57"), turn: .5, width: 1.6 });
          p.ball(-41, -22, 10, "#b59c66", { width: 1.6 });
          p.c(-44, -23, 2.3, { fill: p.ink, stroke: false });
          for (const [x, y, a, b] of [[-27, 1, -31, 11], [-20, 2, -21, 13], [-18, -20, -14, -30], [-27, -22, -25, -32], [-48, -28, -56, -33], [-50, -20, -59, -18]]) p.l(x, y, a, b, { width: 1 });
        };
        const algae = () => {
          const filament = (x, y, turn, n) => p.at(x, y, () => {
            for (let i = 0; i < n; i++) {
              p.r(i * 20, -8, 20, 16, { fill: p.lin(0, -8, 0, 8, "#cfe3b9", [.4, "#f6fbef"], [1, "#a9c98b"]), width: 1.2, round: 2 });
              p.curve([[i * 20 + 2, 4], [i * 20 + 7, -4], [i * 20 + 12, 4], [i * 20 + 18, -4]], { width: 2.6, stroke: "#6f9c56" });
            }
          }, { turn });
          filament(-52, 2, -.16, 4);
          filament(-34, 20, .05, 4);
          for (const [x, y, a] of [[44, -10, .5], [60, 8, -.4], [-60, 20, .8]]) { p.oval(x, y, 10, 6.2, { fill: p.rad(x - 3, y - 2, 12, "#e3f2d3", "#7fae63"), width: 1.2, turn: a }); p.c(x, y, 2, { fill: "#4f7a3c", stroke: false }); }
        };
        const weak = reduced ? { stroke: "#8b9290", dash: [5, 4] } : {};
        p.a(250, 222, 176, 184, { ...weak, width: 1.7 });
        p.a(390, 222, 464, 184, { width: 1.7 });
        p.a(176, 110, 250, 68, { ...weak, width: 1.7 });
        p.a(464, 110, 390, 68, { width: 1.7 });
        p.at(310, 48, nymph, { scale: 1.02 });
        p.t(412, 34, "잠자리 유충", { align: "left", size: 18 });
        if (reduced) p.at(118, 150, flea, { scale: .62 });
        else for (const [x, y, s] of [[88, 132, .62], [140, 148, .78], [92, 182, .56]]) p.at(x, y, flea, { scale: s });
        p.t(112, 226, "물벼룩", { size: 18 });
        for (const [x, y, s] of [[520, 146, .8], [556, 184, .66]]) p.at(x, y, wriggler, { scale: s });
        p.t(530, 226, "모기 유충", { size: 18 });
        p.at(320, 234, algae);
        p.t(320, 282, "물속 조류", { size: 18 });
      }
    }))
  },
  {
    code: "2-02-03",
    title: "태평양 수온약층, 온실 효과, 사막화",
    caption: "",
    height: 300,
    states: [
      ...[
        { label: "평상시", west: 92, east: 108, deep: 184, shallow: 136, wind: 92, rise: 52, cloud: [150, 84, 4], caption: "무역풍이 따뜻한 상층수를 서쪽으로 밀어 서쪽의 따뜻한 해수층이 더 두껍다. 따뜻한 서태평양에서는 공기가 상승해 구름이 잘 생기고, 동쪽에서는 찬 해수가 올라온다(용승)." },
        { label: "엘니뇨", west: 97, east: 102, deep: 170, shallow: 160, wind: 50, rise: 26, cloud: [330, 84, 4], caption: "무역풍과 동쪽의 용승이 약해지고, 동쪽 수온약층이 평상시보다 깊어진다. 구름이 잘 생기는 곳은 중앙 태평양 쪽으로 옮겨 간다." },
        { label: "라니냐", west: 88, east: 112, deep: 198, shallow: 126, wind: 132, rise: 72, cloud: [148, 98, 5], caption: "무역풍과 동쪽의 용승이 강해지고, 동쪽 수온약층이 평상시보다 얕아진다. 서태평양의 구름은 평상시보다 더 발달한다." }
      ].map(({ label, west, east, deep, shallow, wind, rise, cloud, caption }) => ({
        label, caption,
        draw(p) {
          const l = 88, r = 552, bottom = 254, wave = [];
          for (let i = 0; i <= 29; i++) { const t = i / 29; wave.push([l - 6 + (r - l + 12) * t, west + (east - west) * t + (i % 2 ? 1.6 : -1.6)]); }
          const mid = [[l - 6, deep], [l + 120, deep + (shallow - deep) * .2], [l + 250, deep + (shallow - deep) * .55], [l + 360, deep + (shallow - deep) * .85], [r + 6, shallow]];
          p.curve([...mid, [r + 6, bottom], [l - 6, bottom]], { stroke: false });
          p.r(l - 6, 120, r - l + 12, bottom - 120, { fill: p.lin(0, 130, 0, bottom, "#a9cde4", "#5f97c0"), stroke: false });
          p.poly([...wave, ...Array.from({ length: 41 }, (_, i) => { const t = 1 - i / 40, s = t * t * (3 - 2 * t) * .5 + t * .5; return [l - 6 + (r - l + 12) * t, deep + (shallow - deep) * s]; })], { closed: true, fill: p.lin(l, 0, r, 0, [0, "#ee9f78"], [.55, "#f6cba8"], [1, "#fbe9d4"]), stroke: false });
          p.curve(wave, { width: 1.5 });
          const thermo = (d, s) => Array.from({ length: 41 }, (_, i) => { const t = i / 40, e = t * t * (3 - 2 * t) * .5 + t * .5; return [l - 6 + (r - l + 12) * t, d + (s - d) * e]; });
          p.poly(thermo(deep, shallow), { width: 2, dash: [7, 4] });
          if (label !== "평상시") {
            p.poly(thermo(184, 136), { width: 1.1, stroke: "#4f5856", dash: [3, 3] });
            p.lead([300, 163], [318, 216]); p.t(322, 228, "평상시 수온약층", { size: 16 });
          }
          const land = (flip) => p.at(flip ? 640 : 0, 0, () => {
            p.d(`M24 70L50 62L78 64C84 74 84 84 90 96C86 130 98 170 92 200C88 224 96 240 94 ${bottom}L24 ${bottom}Z`, { fill: p.lin(24, 0, 96, 0, "#e6d3ab", "#b08f5e") });
            p.d("M50 62L56 80L50 98", { width: .9 }); p.d("M78 64L72 88L80 112L74 140", { width: .9 }); p.d("M36 110L46 128L40 150", { width: .9 });
          }, {});
          land(false);
          p.d(`M616 70L590 62L562 64C556 74 556 84 550 96C554 130 542 170 548 200C552 224 544 240 546 ${bottom}L616 ${bottom}Z`, { fill: p.lin(546, 0, 616, 0, "#b08f5e", "#e6d3ab") });
          p.d("M590 62L584 80L590 98", { width: .9 }); p.d("M562 64L568 88L560 112L566 140", { width: .9 }); p.d("M604 110L594 128L600 150", { width: .9 });
          p.cloud(cloud[0], 50, cloud[1], { rain: cloud[2] });
          p.t(54, 40, "서"); p.t(586, 40, "동");
          p.block(440 + wind / 2, 42, 440 - wind / 2, 42, { size: 10 });
          p.t(440, 20, "무역풍", { size: 17 });
          p.t(112, 128, "따뜻한 해수", { size: 17, align: "left" });
          p.t(112, 232, "찬 해수", { size: 17, align: "left" });
          const k = .42, y = deep + (shallow - deep) * (k * k * (3 - 2 * k) * .5 + k * .5), tx = l - 6 + (r - l + 12) * k;
          p.lead([tx, y - 1], [tx - 8, y - 22]); p.t(tx - 10, y - 32, "수온약층", { size: 17 });
          for (const x of [506, 530]) p.a(x, 246, x, 246 - rise, { stroke: "#1f4a73", width: 2.4, head: 16 });
          p.t(472, 236, "용승", { size: 17 });
          p.l(24, bottom, 616, bottom);
          p.name(320, 280, label === "평상시" ? "평상시의 적도 태평양" : label + " 시기의 적도 태평양");
        }
      })),
      {
        label: "온실 효과",
        caption: "지표가 내보낸 적외선 일부는 대기를 통과하고 일부는 온실 기체가 흡수한다. 대기가 적외선을 위아래로 방출해 에너지 일부가 지표로 향한다. 화살표의 굵기는 에너지의 양을 나타내지 않는다.",
        draw(p) {
          p.r(20, 16, 520, 72, { fill: p.lin(0, 16, 0, 88, "#c4cedb", "#e4ebf2"), stroke: false });
          p.r(20, 88, 520, 142, { fill: p.lin(0, 88, 0, 230, "#d3e6f2", "#ffffff"), stroke: false });
          p.d("M20 230C90 224 150 234 230 229C310 225 400 234 540 228L540 272L20 272Z", { fill: p.lin(0, 228, 0, 272, "#c9ab7a", "#eadbb9"), stroke: false });
          p.d("M20 230C90 224 150 234 230 229C310 225 400 234 540 228");
          for (const [x, w] of [[40, 18], [60, 13], [520, 15]]) p.part("grass", x, 230, w, { dark: "#5d8a48" });
          p.part("rock", 340, 233, 28, { tint: "#b9b2a4", line: 1.2 });
          p.sun(58, 52, 15);
          p.a(82, 76, 132, 222, { stroke: "#c98a2b", width: 2.6, head: 17 });
          p.t(118, 126, "태양 복사", { size: 17, align: "left" });
          const ir = { stroke: p.red, width: 2.4, head: 16 };
          p.a(224, 226, 224, 52, ir); p.t(224, 38, "일부 통과", { size: 17 });
          p.a(320, 226, 320, 178, ir); p.t(328, 206, "흡수", { size: 17, align: "left" });
          p.r(268, 136, 236, 40, { fill: p.lin(0, 136, 0, 176, "#ffffff", "#e9cfc4"), width: 1.3 }); p.t(386, 157, "온실 기체", { size: 18 });
          p.a(416, 134, 416, 52, ir); p.t(424, 110, "방출", { size: 17, align: "left" });
          p.a(458, 178, 458, 224, ir); p.t(466, 200, "방출", { size: 17, align: "left" });
          p.t(272, 252, "지표가 내보내는 적외선", { size: 17 });
          p.l(20, 88, 620, 88, { width: 1.1 }); p.l(540, 228, 620, 228, { width: 1.1 }); p.l(540, 16, 540, 272, { width: 1.1 });
          p.r(20, 16, 600, 256, { width: 1.3 });
          p.t(580, 52, "우주", { size: 18 }); p.t(580, 158, "대기", { size: 18 }); p.t(580, 250, "지표", { size: 18 });
        }
      },
      {
        label: "사막화",
        caption: "건조 지역에서 가뭄이나 과도한 방목으로 식생이 줄면 빗물과 바람에 흙이 더 쉽게 유실된다. 표토가 줄면 식생이 회복되기 어려워진다.",
        draw(p) {
          const slope = (x0, bare) => {
            const y = x => 124 + 50 / (1 + Math.exp(-(x - 140) / 34)), xs = Array.from({ length: 29 }, (_, i) => i * 10);
            const cut = x => bare ? 9 + 6 * Math.max(0, Math.sin(x / 15)) : 0;
            const upper = xs.map(x => [x0 + x, y(x) + cut(x)]), lower = xs.map(x => [x0 + x, y(x) + 24]);
            p.poly([...lower, [x0 + 280, 234], [x0, 234]], { closed: true, fill: p.lin(0, 140, 0, 234, "#ecdab7", "#cfb284"), width: 1.3 });
            p.poly([...upper, ...lower.slice().reverse()], { closed: true, fill: p.lin(0, 120, 0, 200, "#a67f50", "#8a6439"), width: 1.3 });
            [[30, 62, 20], [74, 86, 15], [120, 62, 18], [168, 48, 14], [220, 42, 18], [254, 52, 13], [44, 98, 13], [150, 66, 12]].forEach(([x, d, w], i) => p.part(i % 2 ? "stone" : "rock", x0 + x, y(x) + d, w, { tint: "#bdb5a6", line: 1 }));
            return x => y(x) + cut(x);
          };
          const roots = (x, y, s) => p.at(x, y, () => { for (const [a, b] of [[-5, 13], [0, 19], [5, 13]]) p.curve([[0, 0], [a * .5, b * .5], [a * 1.6, b]], { width: 1, stroke: "#f0e0bd" }); }, { scale: s });
          let f = slope(20, false);
          [[14, 22, 0], [36, 30, 1], [60, 20, 2], [82, 26, 0], [106, 32, 1], [130, 20, 2], [152, 28, 0], [176, 30, 1], [200, 20, 2], [222, 26, 0], [246, 30, 1], [266, 18, 2]].forEach(([x, w, kind]) => {
            roots(20 + x, f(x), .8);
            if (kind === 2) p.part("sprout", 20 + x, f(x) + 1, w, { tint: "#a9cf8c", dark: "#55763f", line: 1.1 }); else p.part("grass", 20 + x, f(x) + 2, w, { dark: kind ? "#5d8a48" : "#47713a" });
          });
          f = slope(340, true);
          [[36, 20], [222, 16]].forEach(([x, w]) => { roots(340 + x, f(x), .7); p.part("grass", 340 + x, f(x) + 2, w, { dark: "#8c8a4c" }); });
          p.cloud(430, 50, 66, { rain: 0 });
          for (const x of [410, 424, 438, 452]) p.l(x, 58, x - 8, 92, { width: 1.3, stroke: p.navy, dash: [9, 5] });
          p.ca(452, 108, 486, 112, 506, 142, 548, 156, { stroke: p.navy, width: 2.4, head: 16 });
          p.t(512, 96, "빗물과 바람에", { size: 17, align: "left" }); p.t(512, 118, "깎이는 흙", { size: 17, align: "left" });
          p.lead([286, f(0) - 340 + 340 + 62], [318, 84]); p.lead([350, f(10) + 5], [322, 84]); p.t(320, 72, "표토", { size: 17 });
          p.name(160, 264, "(가) 식생이 있는 사면");
          p.name(480, 264, "(나) 식생이 줄어든 사면");
        }
      }
    ]
  },
  {
    code: "2-02-04",
    title: "태양 중심부의 수소 핵융합",
    caption: "태양 중심부의 핵에서는 여러 단계를 거쳐 수소 원자핵 4개로부터 헬륨 원자핵 1개가 만들어진다. 이때 다른 입자도 나오며, 줄어든 질량에 해당하는 에너지가 방출된다.",
    height: 260,
    draw(p) {
      p.c(116, 112, 88, { fill: p.rad(116, 112, 88, [0, "#f6b25c"], [.7, "#f9d67f"], [1, "#fbeebc"]) }); p.c(116, 112, 62, { fill: p.rad(116, 112, 62, [0, "#ee9254"], [.4, "#f4ae62"], [1, "#fadb92"]), width: 1.1 }); p.c(116, 112, 24, { fill: p.rad(112, 106, 28, "#f8c9a4", "#e0704a"), width: 1.2 });
      p.t(116, 113, "핵", { size: 17 });
      p.l(136, 98, 262, 30, { width: 1, dash: [4, 3] }); p.l(136, 126, 262, 196, { width: 1, dash: [4, 3] });
      p.r(262, 30, 358, 166, { width: 1.3 });
      const proton = (x, y) => { p.ball(x, y, 15, "#e89a8a"); p.t(x, y + 1, "+", { size: 20 }); }, neutron = (x, y) => p.ball(x, y, 15, "#c9cecd");
      proton(296, 82); proton(346, 74); proton(304, 128); proton(350, 124);
      p.t(324, 170, "수소 원자핵 4개", { size: 17 });
      p.a(382, 102, 442, 102);
      neutron(480, 88); proton(504, 92); proton(478, 112); neutron(502, 116);
      p.t(492, 170, "헬륨 원자핵 1개", { size: 17 });
      p.t(541, 102, "+", { size: 24 });
      p.t(584, 103, "에너지", { size: 18 });
      p.ball(304, 47, 7.5, "#e89a8a", { width: 1.1 }); p.t(304, 48, "+", { size: 11 }); p.t(316, 48, "양성자", { size: 15, align: "left" });
      p.ball(392, 47, 7.5, "#c9cecd", { width: 1.1 }); p.t(404, 48, "중성자", { size: 15, align: "left" });
      p.name(116, 236, "(가) 태양의 단면"); p.name(441, 236, "(나) 핵에서 일어나는 핵융합");
    }
  },
  {
    code: "2-02-05",
    title: "자석의 움직임과 유도 전류",
    caption: "",
    height: 260,
    states: [
      { label: "다가감", move: 1, caption: "자석이 다가가면 코일을 지나는 자기 선속이 늘어난다. 이 변화를 방해하도록 코일의 왼쪽 끝이 N극이 되는 방향으로 유도 전류가 흐른다." },
      { label: "멈춤", move: 0, caption: "자석이 멈추면 코일을 지나는 자기 선속이 변하지 않아 유도 전류가 흐르지 않는다." },
      { label: "멀어짐", move: -1, caption: "자석이 멀어지면 코일을 지나는 자기 선속이 줄어든다. 이 변화를 방해하도록 코일의 왼쪽 끝이 S극이 되는 방향으로, 다가갈 때와 반대로 유도 전류가 흐른다." }
    ].map(({ label, move, caption }) => ({
      label, caption,
      draw(p) {
        const mag = (x, w, fill, name) => { p.r(x, 92, w, 44, { fill }); p.poly([[x, 92], [x + 14, 78], [x + w + 14, 78], [x + w, 92]], { closed: true, fill }); p.t(x + w / 2, 115, name, { size: 21 }); };
        mag(44, 76, p.sea, "S"); mag(120, 76, p.rose, "N");
        p.poly([[196, 92], [210, 78], [210, 122], [196, 136]], { closed: true, fill: "#dd8d80" });
        if (move) p.a(move > 0 ? 92 : 168, 56, move > 0 ? 168 : 92, 56, { width: 2, head: 15, stroke: p.red });
        else p.t(130, 56, "정지", { size: 18 });
        // 코일: 뒤쪽 감은 선, 원통, 앞쪽 감은 선 순서
        const x0 = 284, n = 8, gap = 17, top = 72, bottom = 148;
        for (let i = 0; i < n; i++) p.curve([[x0 + i * gap + 6, top + 2], [x0 + i * gap + 13, top - 5], [x0 + (i + 1) * gap + 2, top + 2]], { width: 1.2, stroke: "#a8653c" });
        p.d(`M${x0} ${top}L${x0 + n * gap + 6} ${top}C${x0 + n * gap + 20} ${top} ${x0 + n * gap + 20} ${bottom} ${x0 + n * gap + 6} ${bottom}L${x0} ${bottom}Z`, { fill: "#f4f5f4", width: 1.2 });
        p.oval(x0, 110, 11, 38, { fill: "#fff", width: 1.2 });
        for (let i = 0; i < n; i++) p.d(`M${x0 + i * gap + 8} ${top}C${x0 + i * gap + 22} ${top + 8} ${x0 + i * gap + 22} ${bottom - 8} ${x0 + i * gap + 8} ${bottom}`, { width: 3, stroke: "#c07a4c" });
        p.poly([[x0 + 8, bottom], [x0 + 8, 196], [556, 196], [556, 160]]);
        p.poly([[x0 + 7 * gap + 8, bottom], [x0 + 7 * gap + 8, 176], [516, 176], [516, 160]]);
        p.r(480, 40, 112, 122, { fill: "#eceeed", round: 6 });
        p.meter(536, 82, move * -34, "", { w: 96, h: 70 });
        p.t(536, 140, "검류계", { size: 17 });
        if (move) {
          for (const i of [2, 5]) { const x = x0 + i * gap + 18.5; p.a(x, move > 0 ? 132 : 88, x, move > 0 ? 88 : 132, { stroke: p.red, width: 2, head: 15 }); }
          p.t(x0 - 28, 110, move > 0 ? "N" : "S", { size: 19, color: p.red }); p.t(x0 + n * gap + 34, 110, move > 0 ? "S" : "N", { size: 19, color: p.red });
          p.t(x0 + 70, 42, "유도 전류", { size: 17, color: p.red });
        } else p.t(x0 + 70, 42, "코일", { size: 17 });
        p.name(320, 234, { "다가감": "자석이 다가갈 때", "멈춤": "자석이 멈추었을 때", "멀어짐": "자석이 멀어질 때" }[label]);
      }
    }))
  },
  {
    code: "2-02-06",
    title: "태양 전지의 에너지 효율",
    caption: "",
    height: 280,
    states: [20, 30].map(electric => ({
      label: "효율 " + electric + "%",
      caption: `들어온 빛에너지 100 J 가운데 ${electric} J이 전기 에너지로 바뀌므로 효율은 ${electric}%다. 나머지 ${100 - electric} J은 열로 바뀌거나 반사되며, 에너지의 총량은 보존된다. (나)의 화살표 굵기는 에너지의 양에 비례한다.`,
      draw(p) {
        p.sun(52, 48, 19);
        for (const [x, y] of [[88, 62], [72, 82], [98, 42]]) p.a(x, y, x + 52, y + 50, { stroke: "#c98a2b", width: 1.9, head: 14 });
        const c = (u, v) => [92 + u * 128 - v * 42 + 20, 96 + u * 22 + v * 84];
        p.poly([[148, 160], [140, 218], [148, 218], [158, 160]], { closed: true, fill: p.lin(140, 0, 158, 0, "#e3e6e6", "#858d8c"), width: 1.2 });
        p.l(118, 218, 176, 218, { width: 2 });
        p.poly([c(0, 0), c(1, 0), c(1, 1), c(0, 1)], { closed: true, fill: p.lin(...c(0, 0), ...c(1, 1), "#4f7fab", "#a9cbe4", "#5f8db6") });
        for (let i = 1; i < 5; i++) p.l(...c(i / 5, 0), ...c(i / 5, 1), { width: 1, stroke: "#fff" });
        for (let i = 1; i < 4; i++) p.l(...c(0, i / 4), ...c(1, i / 4), { width: 1, stroke: "#fff" });
        p.poly([c(0, 0), c(1, 0), c(1, 1), c(0, 1)], { closed: true });
        const b = c(1, 1), a = c(0, 1); p.poly([a, b, [b[0], b[1] + 6], [a[0], a[1] + 6]], { closed: true, fill: "#c3c9ca", width: 1.1 });
        p.t(214, 84, "태양 전지", { size: 17, align: "left" });

        const k = .72, top = 74, e = electric * k, w = 100 * k, x = 318;
        // 들어온 에너지가 두 갈래로 나뉘는 화살표
        p.d(`M${x} ${top}L${x + 74} ${top}L${x + 74} ${top + w}L${x} ${top + w}Z`, { fill: "#f9e3a0", stroke: false });
        p.d(`M${x + 74} ${top}C${x + 130} ${top} ${x + 130} ${top - 24} ${x + 186} ${top - 24}L${x + 186} ${top - 34}L${x + 206} ${top - 24 + e / 2}L${x + 186} ${top - 14 + e}L${x + 186} ${top - 24 + e}C${x + 130} ${top - 24 + e} ${x + 130} ${top + e} ${x + 74} ${top + e}Z`, { fill: p.sea, width: 1.2 });
        const r = w - e, y1 = top + e, d = 34;
        p.d(`M${x + 74} ${y1}C${x + 130} ${y1} ${x + 130} ${y1 + d} ${x + 180} ${y1 + d}L${x + 180} ${y1 + d - 12}L${x + 212} ${y1 + d + r / 2}L${x + 180} ${y1 + d + r + 12}L${x + 180} ${y1 + d + r}C${x + 130} ${y1 + d + r} ${x + 130} ${y1 + r} ${x + 74} ${y1 + r}Z`, { fill: "#edb49c", width: 1.2 });
        p.d(`M${x + 74} ${top}L${x} ${top}L${x} ${top + w}L${x + 74} ${top + w}`, { width: 1.2 });
        p.t(x + 38, top + w / 2, "빛\n100 J", { size: 17 });
        p.t(x + 214, top - 24 + e / 2, "전기 에너지\n" + electric + " J", { size: 17, align: "left" });
        p.t(x + 220, y1 + d + r / 2, "열, 반사 등\n" + (100 - electric) + " J", { size: 17, align: "left" });
        p.name(146, 254, "(가) 태양 전지에 비추는 빛"); p.name(462, 254, "(나) 에너지의 전환");
      }
    }))
  },
  {
    code: "2-03-01",
    title: "감염병 검사 두 가지가 찾는 표적",
    caption: "(가) 유전 물질 검사는 바이러스의 유전 물질을 찾아 많은 수로 늘려서 확인한다. (나) 항원 검사는 바이러스의 단백질에 결합하는 항체를 이용한다. 검사 결과는 검사가 찾는 물질과 검사한 시점을 함께 고려해 해석한다.",
    height: 290,
    draw(p) {
      const cx = 320, cy = 96, wave = (x, y, n, w, width = 2.8) => { const q = Array.from({ length: n * 4 + 1 }, (_, i) => [x + i * w / (n * 4), y + [0, -4.5, 0, 4.5][i % 4]]); p.curve(q, { width: width + 1.6 }); p.curve(q, { stroke: "#7fb0d2", width }); };
      // 껍질, 돌기, 속의 유전 물질로 나누어 그린다
      for (let i = 0; i < 14; i++) p.at(cx + 46 * Math.sin(i * Math.PI / 7), cy - 46 * Math.cos(i * Math.PI / 7), () => { p.r(-1.8, -11, 3.6, 12, { fill: "#d5d9e6", width: 1 }); p.d("M-7.5 -11C-9 -19 9 -19 7.5 -11C4 -8.5 -4 -8.5 -7.5 -11Z", { fill: p.lin(-8, 0, 8, 0, "#f6d2ca", "#d98474"), width: 1.2 }); }, { turn: i * Math.PI / 7 });
      p.c(cx, cy, 47, { fill: p.rad(cx - 15, cy - 17, 66, "#f3f5fb", "#a9b3cf"), width: 1.6 }); p.c(cx, cy, 39, { fill: p.rad(cx - 8, cy - 10, 46, "#ffffff", "#eef1f8"), width: 1.1 });
      wave(cx - 30, cy - 11, 4, 60); wave(cx - 26, cy + 11, 3, 50);
      p.t(cx, 188, "바이러스", { size: 18 });
      p.t(212, 22, "유전 물질", { size: 17, align: "right" }); p.lead([216, 26], [302, 82]);
      p.t(430, 22, "단백질(항원)", { size: 17, align: "left" }); p.lead([426, 26], [378, 64]);

      p.a(246, 110, 196, 110, { width: 1.7 }); p.a(394, 110, 444, 110, { width: 1.7 });
      wave(66, 62, 5, 72);
      p.a(102, 76, 102, 108, { width: 1.5 }); p.t(112, 92, "늘리기", { size: 17, align: "left" });
      for (let j = 0; j < 4; j++) for (let i = 0; i < 2; i++) wave(22 + i * 84, 126 + j * 19, 5, 72);
      p.t(102, 212, "늘어난 유전 물질", { size: 17 });

      // 검사지 위에 고정된 항체와 거기에 붙은 항원
      p.d("M462 156L468 150L626 150L620 156Z", { fill: "#ffffff", width: 1.1 }); p.d("M620 156L626 150L626 166L620 172Z", { fill: "#bcb69f", width: 1.1 }); p.r(462, 156, 158, 16, { fill: p.lin(0, 156, 0, 172, "#f8f5ea", "#ded8c3"), width: 1.4 });
      for (let i = 0; i < 4; i++) {
        const x = 486 + i * 37;
        p.d(`M${x - 2.5} 156L${x - 2.5} 134L${x - 13} 118L${x - 8} 115L${x} 128L${x + 8} 115L${x + 13} 118L${x + 2.5} 134L${x + 2.5} 156Z`, { fill: p.lin(x - 13, 0, x + 13, 0, "#dcecd0", "#8fb878"), width: 1.3 });
        if (i !== 2) p.d(`M${x - 7} 113C${x - 9} 102 ${x + 9} 102 ${x + 7} 113L${x} 124Z`, { fill: p.lin(x - 8, 0, x + 8, 0, "#f6d2ca", "#d98474"), width: 1.2 });
      }
      p.d("M569 80C567 69 586 69 584 80L576.5 91Z", { fill: p.lin(568, 0, 585, 0, "#f6d2ca", "#d98474"), width: 1.2 }); p.a(573, 94, 563, 110, { width: 1.3, head: 10 });
      p.lead([598, 142], [610, 88]); p.t(612, 76, "항체", { size: 17 });
      p.t(541, 190, "검사지", { size: 17 });
      p.name(110, 262, "(가) 유전 물질 검사"); p.name(535, 262, "(나) 항원 검사");
    }
  },
  {
    code: "2-03-02",
    title: "센서가 보지 못한 조건에서 예측하기",
    caption: "온도 센서와 전력계로 모은 예시 자료다. 인공지능이 학습한 범위는 18~26 °C이므로, 이 범위 밖인 34 °C의 예측은 추가 측정으로 확인해야 한다.",
    height: 290,
    draw(p) {
      // (가) 벽, 에어컨, 책상 위의 기록 장치
      p.r(16, 16, 302, 224, { fill: p.lin(0, 16, 0, 240, "#eef3f6", "#ffffff"), stroke: false });
      p.d("M16 196L318 196L318 240L16 240Z", { fill: "#e9dfcb", stroke: false }); p.l(16, 196, 318, 196, { width: 1.1 });
      p.d("M30 34L150 34L154 40L154 64C154 70 150 72 146 72L34 72C30 72 26 70 26 64L26 40Z", { fill: p.lin(0, 34, 0, 72, "#ffffff", "#cfd6d8"), width: 1.5 });
      p.d("M34 62L146 62L142 70L38 70Z", { fill: "#7e888a", width: 1 }); for (const x of [56, 74, 92, 110, 128]) p.l(x, 62, x, 70, { width: .9 });
      p.r(124, 42, 20, 9, { fill: "#bfe0d2", width: .9 }); p.t(68, 49, "에어컨", { size: 16 });
      for (const [x, d] of [[50, -5], [80, 0], [110, 5]]) p.ca(x, 78, x - 5 + d, 88, x + 7 + d, 96, x + d, 112, { stroke: p.navy, width: 1.7, head: 13 });
      // 전력계와 전선
      p.d("M154 54C176 54 176 50 196 50", { width: 2.4, stroke: "#4b5250" });
      p.r(196, 26, 62, 50, { round: 5, fill: p.lin(196, 0, 258, 0, "#f6f7f7", "#c6cdce"), width: 1.5 }); p.r(204, 33, 46, 20, { fill: "#d5e6d3", width: 1.1 }); p.t(227, 44, "820 W", { size: 13 });
      for (const x of [215, 227, 239]) p.c(x, 65, 3.2, { fill: "#8f9a9c", width: 1 });
      p.t(227, 90, "전력계", { size: 17 });
      p.d("M258 50C276 50 274 50 286 50", { width: 2.4, stroke: "#4b5250" }); p.r(286, 36, 22, 28, { round: 3, fill: "#fff", width: 1.2 }); p.c(297, 50, 6.5, { fill: "#d9dedf", width: 1 });
      // 책상
      p.d("M38 186L296 186L310 212L24 212Z", { fill: p.lin(0, 186, 0, 212, "#dcc49a", "#c9ab79"), width: 1.4 }); p.r(24, 212, 286, 8, { fill: "#a98a5c", width: 1.3 });
      p.r(34, 220, 9, 20, { fill: "#b99a6c", width: 1.2 }); p.r(292, 220, 9, 20, { fill: "#b99a6c", width: 1.2 });
      p.part("laptop", 248, 206, 112, { line: 1.3, tint: i => "#dfe5e7" });
      p.r(136, 172, 40, 30, { fill: "#fff", stroke: false }); p.part("logger", 160, 206, 62, { tint: "#c3ccce", line: 1.2 }); p.t(152, 185, "22.0", { size: 13 });
      // 온도 센서: 벽에 건 탐침
      p.d("M163 155C163 140 124 150 96 150C66 150 44 146 44 142", { width: 2.2, stroke: "#4b5250" });
      p.r(39, 118, 10, 24, { round: 3, fill: p.lin(39, 0, 49, 0, "#e9ecec", "#8b9496"), width: 1.3 }); p.d("M41.5 142L46.5 142L46 168C46 171 42 171 42 168Z", { fill: "#d5dadb", width: 1.1 });
      p.t(54, 169, "온도 센서", { size: 17, align: "left" });
      p.d("M191 196C196 200 198 200 204 198", { width: 2, stroke: "#4b5250" });
      p.t(158, 229, "기록 장치", { size: 16, halo: true }); p.t(248, 229, "컴퓨터", { size: 16, halo: true });
      p.r(16, 16, 302, 224, { width: 1.3 });
      p.name(167, 268, "(가) 측정과 기록");

      // (나) 측정값은 원래 그림의 여덟 점 그대로
      const x0 = 400, y0 = 214, X = t => (t - 16) * 8.3, Y = v => v * 2.9;
      p.r(x0 + X(18), y0 - 176, X(26) - X(18), 176, { fill: p.lin(0, 38, 0, 214, "#edf5ea", "#cfe3c8"), stroke: false });
      p.t(x0 + X(22), 52, "학습 범위", { size: 17 });
      p.axes(x0, y0, 212, 194, { zero: false, xName: "온도(°C)", xAt: 199, yName: "냉방 전력", yUnit: "(상댓값)", xTicks: [18, 26, 34].map(t => [X(t), String(t)]), tick: 5 });
      p.l(x0 + X(18), y0 - Y(10), x0 + X(26), y0 - Y(32), { width: 2 });
      p.l(x0 + X(26), y0 - Y(32), x0 + X(34), y0 - Y(52), { width: 2, dash: [6, 4], stroke: p.red });
      p.l(x0 + X(34), y0 - Y(52), x0 + X(34), y0, { width: 1, dash: [3, 3] });
      for (const [t, v] of [[18, 11], [19, 15], [20, 13], [22, 20], [23, 26], [24, 24], [25, 33], [26, 31]]) p.c(x0 + X(t), y0 - Y(v), 4.4, { fill: p.navy, width: 1 });
      p.c(x0 + X(34), y0 - Y(52), 5.5, { fill: "#fff", stroke: p.red, width: 1.8 });
      p.t(x0 + X(34) - 2, y0 - Y(52) - 17, "예측", { size: 17 });
      p.name(484, 268, "(나) 학습과 예측");
    }
  },
  {
    code: "2-03-03",
    title: "빛을 측정해 조명을 켜는 자동 조절",
    caption: "빛 센서가 밝기를 재어 측정값을 제어기에 전달한다. 제어기는 기준보다 어두우면 조명을 켜며, 바뀐 밝기는 다음 측정값에 반영된다.",
    height: 300,
    draw(p) {
      p.r(20, 16, 600, 268, { fill: p.lin(0, 16, 0, 236, "#dfe4e9", "#f7f8f8"), stroke: false });
      p.d("M20 252L620 252L620 284L20 284Z", { fill: "#d9ccb2", stroke: false }); p.l(20, 252, 620, 252, { width: 1.1 });
      // 해가 진 창밖
      p.r(44, 34, 104, 92, { fill: "#f4f1ea", width: 1.5 }); p.r(52, 42, 88, 76, { fill: p.lin(0, 42, 0, 118, "#2f4666", "#8fa6c0"), width: 1.1 });
      p.d("M118 54C108 56 104 68 112 76C102 76 96 66 100 58C104 52 112 50 118 54Z", { fill: "#f9eeb9", width: .9 });
      for (const [x, y] of [[66, 56], [80, 74], [72, 92], [126, 98]]) p.c(x, y, 1.2, { fill: "#fff", stroke: false });
      p.l(96, 42, 96, 118, { width: 3.4, stroke: "#f4f1ea" }); p.l(94.3, 42, 94.3, 118, { width: 1 }); p.l(97.7, 42, 97.7, 118, { width: 1 });
      p.r(38, 126, 116, 8, { fill: "#e6e0d2", width: 1.3 });
      // 책상
      p.d("M70 214L580 214L604 240L46 240Z", { fill: p.lin(0, 214, 0, 240, "#dcc49a", "#c9ab79"), width: 1.5 }); p.r(46, 240, 558, 9, { fill: "#a98a5c", width: 1.4 });
      p.r(62, 249, 12, 34, { fill: p.lin(62, 0, 74, 0, "#c9ab79", "#8f7145"), width: 1.3 }); p.r(576, 249, 12, 34, { fill: p.lin(576, 0, 588, 0, "#c9ab79", "#8f7145"), width: 1.3 });
      // 조명: 2023학년도 9월 모의평가 지구과학Ⅰ 문항의 탁상 등
      p.d("M378 86L460 86L498 226C476 236 360 236 338 226Z", { fill: p.lin(0, 84, 0, 234, "rgba(255,226,120,.95)", "rgba(255,240,180,.55)"), stroke: false });
      p.c(420, 84, 9, { fill: "#fff6c4", width: 1.1 });
      p.part("desklamp", 474, 232, 180, { tint: "#a9c3ce", line: 1.3 });
      p.t(538, 84, "조명", { size: 18, align: "left" });
      // 빛 센서
      p.d("M392 222L444 222L450 230L386 230Z", { fill: "#dfe4e5", width: 1.2 }); p.r(386, 230, 64, 8, { fill: "#8f999b", width: 1.3 });
      p.d("M404 224C404 207 432 207 432 224C426 228 410 228 404 224Z", { fill: p.rad(413, 214, 18, "#ffffff", "#8fbcd8", "#4f83a8"), width: 1.3 });
      p.t(418, 264, "빛 센서", { size: 18 });
      for (const x of [394, 418, 442]) p.a(x, 108, 418 + (x - 418) * .45, 198, { stroke: "#c98a2b", width: 1.9, head: 14 });
      // 제어기
      p.r(124, 165, 80, 60, { fill: "#fff", stroke: false }); p.part("logger", 172, 232, 124, { tint: "#c3ccce", line: 1.4 }); p.t(160, 196, "기준과\n비교", { size: 15 });
      p.t(172, 264, "제어기", { size: 18 });
      p.d("M386 234C352 244 290 236 234 222", { width: 2.4, stroke: "#4b5250" });
      p.a(366, 210, 250, 206, { stroke: p.red, width: 2, head: 15 }); p.t(293, 190, "밝기 측정값", { size: 17 });
      p.ca(190, 122, 210, 70, 290, 52, 372, 62, { stroke: p.red, width: 2, head: 15 }); p.t(262, 44, "켜기 신호", { size: 17 });
      p.r(20, 16, 600, 268, { width: 1.3 });
    }
  },
  {
    code: "2-03-04",
    title: "교실 인원 센서를 도입할 때 살펴볼 두 기준",
    caption: "(가) 같은 센서를 밝기만 바꿔 20회씩 시험해 측정이 맞은 횟수를 비교한다. (나) 인원 합계만 보관할지, 얼마나 오래 보관할지는 개인정보 보호와 사용 목적을 함께 고려해 결정한다. 그림의 자료는 모두 가상이다.",
    height: 290,
    draw(p) {
      // 천장에 단 인원 센서와 감지 범위
      p.r(20, 20, 100, 9, { fill: "#d9dcdb", width: 1.3 });
      p.d("M62 62L24 196L116 196L78 62Z", { fill: p.lin(0, 62, 0, 196, "rgba(143,188,216,.75)", "rgba(143,188,216,.12)"), stroke: false });
      p.l(62, 62, 24, 196, { width: 1, dash: [4, 3] }); p.l(78, 62, 116, 196, { width: 1, dash: [4, 3] });
      p.d("M44 29L96 29L96 44C96 50 90 54 84 54L56 54C50 54 44 50 44 44Z", { fill: p.lin(44, 0, 96, 0, "#ffffff", "#b9c2c4"), width: 1.5 });
      p.c(70, 54, 12, { fill: p.rad(66, 50, 15, "#e9f5fb", "#5f93b6", "#23506f"), width: 1.4 }); p.c(66, 50, 2.6, { fill: "#fff", stroke: false });
      p.c(88, 38, 2.4, { fill: "#d9584a", width: .9 });
      const person = (x, y, s) => p.at(x, y, () => { p.d("M-12 0L-12 -20C-12 -30 12 -30 12 -20L12 0Z", { fill: p.lin(-12, 0, 12, 0, "#e9eef0", "#a9b5ba"), width: 1.3 / s }); p.ball(0, -37, 9.5, "#e6cdb2", { width: 1.3 / s }); }, { scale: s });
      person(44, 196, .95); person(96, 196, .95); person(70, 202, 1.05);
      p.t(70, 222, "인원 센서", { size: 17 });

      const x = 196, y = 204, u = 7.6;
      for (const n of [10, 20]) p.l(x, y - n * u, 336, y - n * u, { width: 1, stroke: "#9aa19f", dash: [3, 3] });
      [[234, 20, "밝은\n교실", "#f2cf6b"], [298, 18, "어두운\n교실", "#8b9492"]].forEach(([cx, n, name, color]) => {
        p.r(cx - 18, y - n * u, 36, n * u, { fill: p.lin(cx - 18, 0, cx + 18, 0, p.tone(225, color), p.tone(185, color)) });
        p.t(cx, y - n * u - 12, String(n), { size: 17, halo: true }); p.t(cx, y + 28, name, { size: 16 });
      });
      p.axes(x, y, 146, 184, { yName: "맞은 횟수", yUnit: "(회)", yTicks: [10, 20].map(n => [n * u, String(n)]) });
      p.name(180, 272, "(가) 측정의 정확성");

      // 기록과 자물쇠
      const l = 376, w = [66, 88], rows = [["시각", "인원 합계"], ["09:00", "24명"], ["10:00", "26명"], ["11:00", "25명"]], h = 32, top = 60;
      p.r(l + 5, top + 5, 154, 4 * h, { fill: "#c9cfcd", stroke: false });
      p.t(l + 77, 42, "교실 인원 기록", { size: 17 });
      p.r(l, top, 154, 4 * h, { fill: "#fff", stroke: false }); p.r(l, top, 154, h, { fill: "#dfe8ec", stroke: false });
      rows.forEach((row, i) => { if (i) p.l(l, top + i * h, l + 154, top + i * h, { width: i === 1 ? 1.5 : 1 }); p.t(l + w[0] / 2, top + i * h + h / 2 + 1, row[0], { size: 17 }); p.t(l + w[0] + w[1] / 2, top + i * h + h / 2 + 1, row[1], { size: 17 }); });
      p.l(l + w[0], top, l + w[0], top + 4 * h, { width: 1 }); p.r(l, top, 154, 4 * h);
      p.d(`M540 ${top + h + 2}C546 ${top + h + 2} 546 ${top + h + 2} 546 ${top + h + 10}L546 ${top + h + 40}C546 ${top + h + 48} 546 ${top + h + 48} 552 ${top + h + 48}C546 ${top + h + 48} 546 ${top + h + 48} 546 ${top + h + 56}L546 ${top + h + 86}C546 ${top + h + 94} 546 ${top + h + 94} 540 ${top + h + 94}`, { width: 1.1 });
      p.t(578, top + h + 48, "보관\n기간", { size: 17 });
      p.d("M446 198C446 206 446 204 456 204L478 204C486 204 486 204 486 210C486 204 486 204 494 204L518 204C528 204 528 206 528 198", { width: 1.1 });
      p.t(470, 224, "보관할 내용", { size: 17 });
      p.at(590, 206, () => {
        p.d("M-15 -8L-15 -26C-15 -50 15 -50 15 -26L15 -8L8 -8L8 -25C8 -39 -8 -39 -8 -25L-8 -8Z", { fill: p.lin(-15, 0, 15, 0, "#f4f6f6", "#8d979a", "#d5dadb"), width: 1.4 });
        p.r(-23, -10, 46, 36, { round: 5, fill: p.lin(-23, 0, 23, 0, [0, "#e0b24e"], [.35, "#f9e3a0"], [1, "#b98528"]), width: 1.6 });
        p.c(0, 5, 5, { fill: p.ink, stroke: false }); p.d("M-2.6 6L2.6 6L4 17L-4 17Z", { fill: p.ink, stroke: false });
      });
      p.name(486, 272, "(나) 개인정보 보호");
    }
  }
]);

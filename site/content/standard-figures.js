// 통합과학 성취기준별 핵심 그림. 도식 원본은 각 draw 함수다.
function ensoSketch(p,west,east,strength,rain) {
  const red='#9e342d', blue='#27639a', grey='#8994a1';
  p.t(68,28,'서태평양',{bold:true});
  p.t(573,28,'동태평양',{align:'right',bold:true});
  p.l(65,101,575,101);
  p.t(62,85,'해수면',{size:14});
  p.poly([[65,101],[575,101],[575,east],[65,west]],{fill:'#f7e5d8',stroke:null});
  p.poly([[65,west],[575,east],[575,233],[65,233]],{fill:'#eaf2f9',stroke:null});
  p.l(65,101,575,101);
  p.l(65,west,575,east,{stroke:'#222b36',dash:[6,5]});
  p.t(86,Math.min(west-22,137),'따뜻한 상층',{size:17,color:red});
  p.t(87,221,'찬 심층',{size:16,color:blue});
  p.l(496,159,578,159,{stroke:grey,dash:[4,5]});
  p.t(575,249,'동쪽 평년 깊이는 가는 점선',{size:14,align:'right'});
  for (let k=0;k<strength;k++) p.a(525-k*105,76,451-k*105,76,{stroke:'#303a44',width:1+strength*.7});
  const rise=strength===1?175:strength===2?118:107;
  for (let k=0;k<strength;k++) p.a(547-k*35,221,547-k*35,rise,{stroke:blue,width:1.1+strength*.6});
  p.t(571,137,'용승',{size:15,align:'right',color:blue});
  p.t(rain,52,'강수대',{size:16,bold:true,align:'center',color:'#364d63'});
}

const ownFigures = [
  {
    code:'1-01-02', title:'기본량으로 유도량을 나타내기',
    caption:'길이와 시간은 기본량이다. 이동 거리 6 m를 걸린 시간 3 s로 나눈 2 m/s는 평균 속력이며, 단위 m/s는 두 기본 단위를 조합한 것이다.',
    draw(p) {
      const b='#28649b', red='#9e342d';
      p.r(49,45,214,53,{fill:'#f1f5fa'}); p.t(156,71,'길이 6 m',{bold:true,align:'center',color:b});
      p.r(49,128,214,53,{fill:'#f1f5fa'}); p.t(156,154,'시간 3 s',{bold:true,align:'center',color:b});
      p.a(267,71,385,112); p.a(267,155,385,113);
      p.r(388,84,194,61,{fill:'#fff0ec'}); p.t(484,115,'평균 속력 2 m/s',{bold:true,align:'center',color:red});
      p.t(156,216,'기본량',{align:'center',bold:true}); p.t(485,216,'유도량',{align:'center',bold:true});
      p.t(319,252,'평균 속력 = 이동 거리 ÷ 걸린 시간',{align:'center',size:18});
    }
  },
  {
    code:'1-01-03', title:'눈금의 기준과 반복 측정값',
    caption:'같은 위치를 반복 측정해 값이 모이는 정도를 보고, 표시한 기준값과의 차이도 따로 본다. 값이 서로 비슷해도 눈금의 시작점이 잘못되면 기준값에서 벗어날 수 있다.',
    draw(p) {
      const red='#a23d35', blue='#27639a';
      for (const [y,label,points] of [[104,'(가)',[254,284,303,330,347]],[184,'(나)',[394,399,404,409,414]]]) {
        p.t(42,y,label,{bold:true}); p.a(94,y,568,y);
        points.forEach((x,i) => p.c(x,y-12-(i%2)*11,5,{fill:blue,stroke:null}));
      }
      p.l(302,53,302,215,{stroke:red,dash:[5,4]}); p.t(302,38,'기준값',{align:'center',color:red,bold:true});
      p.t(522,230,'측정한 값',{size:16}); p.t(41,254,'점 하나 = 측정 한 번',{size:16,color:blue});
    }
  },
  {
    code:'2-02-03', title:'태평양 수온약층, 온실 효과, 사막화',
    caption:'왼쪽이 서태평양, 오른쪽이 동태평양이다. 동쪽 상층수의 깊이와 용승을 평상시와 비교한다.',
    states:[
      {label:'평상시',caption:'무역풍은 동쪽에서 서쪽으로 분다. 따뜻한 상층수는 서쪽에 두껍게 모이고 동쪽에서는 찬물이 용승한다.',draw(p){ ensoSketch(p,201,159,2,147); }},
      {label:'엘니뇨',caption:'무역풍과 동태평양의 용승이 약해진다. 동쪽 수온약층이 평년보다 깊어지고 표층 수온은 평년보다 높다.',draw(p){ ensoSketch(p,176,179,1,364); }},
      {label:'라니냐',caption:'무역풍과 동태평양의 용승이 강해진다. 동쪽 수온약층이 평년보다 얕아지고 표층 수온은 평년보다 낮다.',draw(p){ ensoSketch(p,218,134,3,108); }},
      {label:'온실 효과',caption:'지표가 내보낸 적외선 일부를 온실 기체가 흡수한다. 대기가 위아래로 적외선을 방출하므로 일부 에너지가 지표로 향한다.',draw(p){
        p.r(52,198,536,39,{fill:'#e8edf1'}); p.t(320,218,'지표',{align:'center',bold:true});
        p.r(252,89,274,51,{fill:'#f8eee8'}); p.t(390,114,'온실 기체가 적외선 흡수',{align:'center',size:18});
        p.a(136,40,136,189,{stroke:'#aa6426',width:3}); p.t(70,50,'태양 복사',{size:15,color:'#80471d'});
        p.a(283,195,283,144,{stroke:'#9e342d',width:3}); p.t(265,169,'적외선',{size:15,align:'right',color:'#9e342d'});
        p.a(398,85,398,33,{stroke:'#9e342d',width:3}); p.a(467,143,467,194,{stroke:'#9e342d',width:3});
        p.t(421,52,'방출',{size:15,color:'#9e342d'}); p.t(485,175,'지표 쪽 방출',{size:15,color:'#9e342d'});
      }},
      {label:'사막화',caption:'건조 지역에서 가뭄이나 과도한 방목은 식생을 줄일 수 있다. 식생이 줄면 흙이 더 쉽게 유실되어 식물이 다시 자라기 어려워진다.',draw(p){
        const rows=[[52,54,'가뭄·과도한 방목'],[359,54,'식생 감소'],[359,178,'토양 유실 증가'],[52,178,'식생 회복 어려움']];
        for(const [x,y,label] of rows){p.r(x,y,220,46,{fill:'#f3f5f7'});p.t(x+110,y+23,label,{align:'center',bold:true});}
        p.a(277,77,354,77);p.a(470,105,470,172);p.a(355,200,278,200);p.a(160,171,160,117,{stroke:'#9e342d',dash:[5,4]});
      }}
    ]
  },
  {
    code:'2-03-02', title:'센서 자료를 바탕으로 예측하는 과정',
    caption:'센서가 수집한 자료를 모아 인공지능이 규칙을 학습한다. 센서가 특정한 조건의 자료만 수집하면 그 밖의 조건에서 예측이 부정확해질 수 있다.',
    draw(p) {
      const items=['센서 측정','자료 수집','규칙 학습','새 자료 예측'];
      items.forEach((label,i)=>{
        const x=32+i*151;
        p.r(x,98,128,54,{fill:i===3?'#fff0ed':'#ecf3f9'});
        p.t(x+64,125,label,{align:'center',bold:true,size:18});
        if(i<3) p.a(x+131,125,x+149,125);
      });
      p.l(249,155,249,198,{stroke:'#9e342d',dash:[5,4]});
      p.t(250,218,'특정 조건만 기록하면 자료가 치우침',{align:'center',color:'#9e342d',size:16});
      p.t(32,52,'모형 입력', {bold:true}); p.t(611,52,'모형 출력',{bold:true,align:'right'});
    }
  },
  {
    code:'2-03-03', title:'센서·통신·장치가 이어지는 자동 조절',
    caption:'밝기 센서의 측정값이 통신망을 통해 제어기로 전달된다. 제어기가 기준과 비교한 결과를 조명 장치의 동작에 반영한다.',
    draw(p) {
      const nodes=[[38,99,'빛 센서'],[260,99,'제어기'],[486,99,'조명']];
      for(const [x,y,label] of nodes){p.r(x,y,116,56,{fill:'#eef4f8'});p.t(x+58,y+28,label,{align:'center',bold:true});}
      p.a(158,125,255,125);p.a(381,125,481,125);
      p.t(208,102,'측정값',{align:'center',size:15,color:'#27639a'});
      p.t(430,102,'동작 명령',{align:'center',size:15,color:'#27639a'});
      p.t(318,194,'예: 기준보다 어두우면 조명 켬',{align:'center',bold:true});
      p.poly([[545,160],[545,229],[96,229],[96,160]],{stroke:'#818a95',dash:[4,4]});
      p.t(324,251,'변한 조명이 다음 측정에 반영됨',{align:'center',size:15});
    }
  },
  {
    code:'2-03-04', title:'과학 기술에 대한 근거와 가치 판단',
    caption:'검사 결과처럼 측정과 비교로 검증할 수 있는 주장과, 비용·개인정보·공정성을 고려해 사회가 결정할 문제를 구분한다. 두 종류의 근거를 함께 살펴야 한다.',
    draw(p) {
      p.r(174,35,292,49,{fill:'#f2f4f6'});p.t(320,60,'새 센서 기술 도입 검토',{bold:true,align:'center'});
      p.a(273,86,167,122);p.a(368,86,471,122);
      const nodes=[[30,'과학적 검증','정확도는 얼마나 높은가?','#eaf2fb'],[335,'사회적 가치 판단','데이터 공유 범위는 어디까지인가?','#fff1eb']];
      for(const [x,title,example,fill] of nodes){
        p.r(x,127,275,90,{fill});p.t(x+137.5,151,title,{align:'center',bold:true});
        p.t(x+137.5,187,example,{align:'center',size:16});
      }
      p.t(319,251,'검증한 사실과 판단 기준을 함께 제시한다',{align:'center',size:17});
    }
  }
];

Q25.add("standardFigures", [
...ownFigures,
...([
  {
    code: '1-01-04',
    title: '아날로그 신호의 표본화와 양자화',
    caption: '전압을 1초마다 읽은 뒤 가장 가까운 1 V 단위로 바꾼다. 왼쪽 점은 실제로 읽은 전압이고 오른쪽 점은 양자화한 값이다.',
    draw(p) {
      const signal = time => 1.9 + 0.95 * Math.sin(time * 0.83 - 0.6) + 0.48 * Math.sin(time * 1.6 + 0.4);
      const voltageY = volts => 219 - volts * 32;
      for (const [left, label] of [[54, '(가) 표본화'], [361, '(나) 양자화']]) {
        p.t(left + 110, 27, label, { align: 'center', size: 23, bold: true });
        p.t(left - 16, 59, '전압(V)', { size: 17 });
        p.a(left, 219, left, 75, { width: 2 });
        p.a(left, 219, left + 235, 219, { width: 2 });
        p.t(left + 230, 261, '시간(s)', { align: 'right', size: 17 });
        for (let voltage = 1; voltage <= 4; voltage++) {
          const y = voltageY(voltage);
          p.l(left - 4, y, left + 216, y, { stroke: '#a9b4c2', dash: [3, 5] });
          p.t(left - 9, y + 5, String(voltage), { align: 'right', size: 15 });
        }
        for (let time = 0; time <= 7; time++) {
          const x = left + time * 30;
          p.l(x, 219, x, 225, { width: 1 });
          p.t(x, 242, String(time), { align: 'center', size: 15 });
        }
      }
      p.poly(Array.from({ length: 71 }, (_, i) => [54 + i * 3, voltageY(signal(i / 10))]), { stroke: '#22568b', width: 2.5 });
      for (let time = 0; time <= 7; time++) {
        const raw = signal(time);
        const ax = 54 + time * 30;
        const bx = 361 + time * 30;
        p.l(ax, 219, ax, voltageY(raw), { stroke: '#8797aa', dash: [3, 5] });
        p.c(ax, voltageY(raw), 4.5, { fill: '#23394e' });
        p.c(bx, voltageY(Math.round(raw)), 5, { fill: '#aa332d' });
      }
    }
  },
  {
    code: '1-02-06',
    title: '같은 검사 회로에서 재료 바꾸기',
    caption: '실온에서 같은 크기의 시료에 같은 전압을 가한다. 막대는 전류 크기의 순서를 보여 준다. 순수 규소에 인을 소량 넣으면 전류를 운반할 전자가 늘어난다.',
    states: [
      ['구리', '(가) 구리 · 도체', '전류가 잘 흐름', 1],
      ['순수 규소', '(나) 순수 규소 · 반도체', '구리보다 전류가 작음', 0.18],
      ['유리', '(다) 유리 · 절연체', '전류가 거의 0', 0],
      ['도핑한 규소', '(라) 인을 넣은 규소', '순수 규소보다 전류가 큼', 0.55]
    ].map(([label, material, reading, bar]) => ({
      label,
      draw(p) {
        p.t(320, 36, material, { align: 'center', size: 24, bold: true });
        p.poly([[238, 105], [122, 105], [122, 158]], { stroke: '#23394e', width: 3 });
        p.poly([[122, 182], [122, 213], [508, 213], [508, 142]], { stroke: '#23394e', width: 3 });
        p.poly([[402, 105], [508, 105], [508, 122]], { stroke: '#23394e', width: 3 });
        p.l(102, 158, 142, 158, { width: 3 });
        p.l(110, 182, 134, 182, { width: 3 });
        p.t(83, 164, '+', { size: 23, bold: true });
        p.t(83, 189, '−', { size: 23, bold: true });
        p.r(238, 84, 164, 42, { stroke: '#23394e', fill: '#dbe5ee', width: 2 });
        p.t(320, 112, '시료', { align: 'center', size: 22 });
        p.c(508, 132, 25, { stroke: '#23394e', fill: '#fff', width: 2 });
        p.t(508, 141, 'A', { align: 'center', size: 20, bold: true });
        p.t(115, 248, '같은 전압', { align: 'center', size: 18 });
        p.t(358, 157, '전류계', { align: 'center', size: 18 });
        p.r(393, 153, 110, 13, { stroke: '#7e8d9d', fill: '#eef2f6', width: 1 });
        if (bar > 0) p.r(393, 153, 110 * bar, 13, { fill: '#22568b' });
        p.t(448, 192, reading, { align: 'center', size: 19, color: '#22568b', bold: true });
        p.t(365, 251, '시료의 길이와 단면적은 같음', { align: 'center', size: 19 });
      }
    }))
  },
  {
    code: '1-03-03',
    title: '그대로 놓은 공과 수평으로 던진 공',
    caption: '두 공이 같은 높이에서 동시에 출발하고 공기 저항을 무시하면, 같은 시각에 두 공의 높이가 같다. 수평으로 던진 공의 수평 이동 간격은 일정하다.',
    draw(p) {
      const left = 122;
      const right = 300;
      const height = i => 64 + 10.3 * i * i;
      p.t(101, 31, '(가) 그대로 놓음', { align: 'center', size: 21, bold: true });
      p.t(400, 31, '(나) 수평으로 던짐', { align: 'center', size: 21, bold: true });
      p.l(55, 245, 588, 245, { width: 2 });
      p.t(590, 251, '바닥', { size: 17 });
      p.l(left, height(0), left, height(4), { stroke: '#8292a4', width: 2 });
      p.poly(Array.from({ length: 41 }, (_, i) => [right + 58 * i / 10, height(i / 10)]), { stroke: '#22568b', width: 2.5 });
      for (let i = 0; i <= 4; i++) {
        const y = height(i);
        const x = right + i * 58;
        if (i !== 1) p.l(left + 6, y, x - 6, y, { stroke: '#9da8b5', dash: [5, 6] });
        p.c(left, y, 4.5, { stroke: '#23394e', fill: '#fff', width: 2 });
        p.c(x, y, 4.5, { stroke: '#22568b', fill: '#fff', width: 2 });
      }
      p.a(right + 9, 49, right + 58, 49, { stroke: '#22568b', width: 2 });
      p.a(57, 92, 57, 163, { stroke: '#23394e', width: 2 });
      p.t(57, 186, '중력', { align: 'center', size: 18 });
      p.t(312, 273, '원은 같은 시간 간격으로 기록한 위치', { align: 'center', size: 18 });
    }
  },
  {
    code: '1-03-04',
    title: '같은 충격량과 서로 다른 제동 시간',
    caption: '오른쪽을 +로 두었다. 두 힘–시간 그래프에서 색칠한 부분의 부호 있는 넓이는 각각 −2.4 N·s다. 같은 물체를 멈출 때 제동 시간을 두 배로 하면 평균 힘의 크기는 절반이 된다.',
    draw(p) {
      for (const [x, title, force, duration] of [[62, '(가) 짧게 제동', 12, 0.2], [365, '(나) 길게 제동', 6, 0.4]]) {
        const top = 85;
        const base = top + force * 10.5;
        const end = x + duration * 440;
        p.t(x + 104, 33, title, { align: 'center', size: 22, bold: true });
        p.r(x, top, end - x, base - top, { fill: '#dbe8f3' });
        p.a(x, 233, x, 62, { width: 2 });
        p.a(x, top, x + 228, top, { width: 2 });
        p.t(x - 21, 59, '힘(N)', { size: 17 });
        p.t(x + 222, 108, '시간(s)', { align: 'right', size: 16 });
        p.t(x - 9, 103, '0', { align: 'right', size: 16 });
        p.l(x - 5, base, x + 6, base, { width: 2 });
        p.poly([[x, base], [end, base], [end, top], [x + 208, top]], { stroke: '#22568b', width: 3 });
        p.t(x - 10, base + 5, `−${force}`, { align: 'right', size: 18 });
        p.t(end, top - 10, String(duration), { align: 'center', size: 17 });
        p.t(x + 103, 259, '충격량 −2.4 N·s', { align: 'center', size: 20, bold: true });
      }
    }
  },
  {
    code: '2-02-04',
    title: '태양 중심부의 수소 핵융합',
    caption: '태양 중심부에서 여러 단계를 거쳐 수소 원자핵 4개가 헬륨 원자핵 1개를 만든다. 이 과정에서 다른 입자가 나오며, 줄어든 질량에 해당하는 에너지가 방출된다.',
    draw(p) {
      p.t(126, 37, '(가) 태양 단면 모형', { align: 'center', size: 22, bold: true });
      p.c(119, 142, 78, { stroke: '#23394e', fill: '#ecf1f6', width: 2 });
      p.c(119, 142, 56, { stroke: '#52677d', fill: '#dbe5ee', width: 2 });
      p.c(119, 142, 26, { stroke: '#aa332d', fill: '#f1d9d5', width: 2.5 });
      p.l(119, 169, 119, 233, { stroke: '#aa332d', width: 2 });
      p.t(119, 258, '핵융합이 일어나는 중심부', { align: 'center', size: 17, color: '#aa332d' });
      p.l(143, 130, 245, 76, { stroke: '#8b9aaa', dash: [5, 6] });
      p.l(144, 153, 245, 219, { stroke: '#8b9aaa', dash: [5, 6] });
      p.r(245, 55, 366, 178, { stroke: '#8795a4', fill: '#f9fbfd', width: 1.5 });
      p.t(431, 38, '(나) 중심부의 핵융합', { align: 'center', size: 22, bold: true });
      for (const [x, y] of [[302, 110], [340, 110], [302, 145], [340, 145]]) {
        p.c(x, y, 11, { stroke: '#22568b', fill: '#dce8f3', width: 2 });
      }
      p.a(372, 128, 461, 128, { stroke: '#23394e', width: 2.5 });
      for (const [x, y, fill] of [[503, 119, '#dce8f3'], [522, 119, '#677b8e'], [503, 138, '#677b8e'], [522, 138, '#dce8f3']]) {
        p.c(x, y, 11, { stroke: '#23394e', fill, width: 1.5 });
      }
      p.t(322, 185, '수소 원자핵 4개', { align: 'center', size: 18 });
      p.t(516, 185, '헬륨 원자핵 1개', { align: 'center', size: 18 });
      p.t(515, 213, '+ 다른 입자와 에너지', { align: 'center', size: 16, color: '#aa332d' });
    }
  },
  {
    code: '2-02-05',
    title: '자석의 움직임과 유도 전류',
    caption: 'N극이 코일에 다가갈 때와 멀어질 때 자속 변화의 방향이 반대다. 유도 전류의 방향도 반대가 된다. 자석과 코일이 모두 멈춰 있고 다른 변화가 없다면 유도 전류가 흐르지 않는다.',
    states: [
      ['다가감', '(가) 자석이 다가갈 때', 153, 1, '코일 왼쪽 면이 N극처럼 작용'],
      ['멈춤', '(나) 자석이 멈췄을 때', 127, 0, '검류계 바늘이 0을 가리킴'],
      ['멀어짐', '(다) 자석이 멀어질 때', 101, -1, '코일 왼쪽 면이 S극처럼 작용']
    ].map(([label, heading, magnetX, direction, explanation]) => ({
      label,
      draw(p) {
        p.t(320, 33, heading, { align: 'center', size: 24, bold: true });
        if (direction) {
          const start = magnetX + 69 - direction * 32;
          p.a(start, 70, start + direction * 64, 70, { stroke: '#22568b', width: 2.5 });
        } else p.t(magnetX + 69, 76, '정지', { align: 'center', size: 19 });
        p.r(magnetX, 96, 69, 52, { stroke: '#23394e', fill: '#e1e9f2', width: 2 });
        p.r(magnetX + 69, 96, 69, 52, { stroke: '#23394e', fill: '#f2dedb', width: 2 });
        p.t(magnetX + 35, 130, 'S', { align: 'center', size: 25, bold: true });
        p.t(magnetX + 104, 130, 'N', { align: 'center', size: 25, bold: true });
        for (let turn = 0; turn < 5; turn++) {
          const points = Array.from({ length: 25 }, (_, i) => {
            const phase = i / 24 * 2 * Math.PI;
            return [344 + turn * 13 + 9 * Math.cos(phase), 121 + 33 * Math.sin(phase)];
          });
          p.poly(points, { stroke: '#23394e', width: 2, closed: true });
        }
        p.t(370, 75, '코일', { align: 'center', size: 19 });
        p.poly([[344, 154], [322, 190], [322, 215], [461, 215]], { stroke: '#42566a', width: 2 });
        p.poly([[396, 154], [554, 154], [554, 215], [539, 215]], { stroke: '#42566a', width: 2 });
        p.r(461, 168, 78, 66, { stroke: '#23394e', fill: '#fff', width: 2 });
        p.t(500, 190, '0', { align: 'center', size: 15 });
        p.t(474, 207, '−', { align: 'center', size: 16 });
        p.t(526, 207, '+', { align: 'center', size: 16 });
        p.l(500, 223, 500 - direction * 17, direction ? 197 : 194, { stroke: '#aa332d', width: 2.5 });
        p.t(314, 263, explanation, { align: 'center', size: 21, bold: true });
      }
    }))
  },
  {
    code: '2-02-06',
    title: '태양 전지의 에너지 효율',
    caption: '효율은 들어온 에너지 중 유용하게 얻은 에너지의 비율이다. 100 J를 받는 두 모형에서 전기로 바뀌는 에너지와 열·반사 등으로 나가는 에너지의 합은 모두 100 J다.',
    states: [[20, '(가) 효율 20%'], [30, '(나) 효율 30%']].map(([electric, label]) => ({
      label,
      draw(p) {
        const unused = 100 - electric;
        p.t(320, 34, label, { align: 'center', size: 25, bold: true });
        p.t(93, 121, '입사한 빛', { align: 'center', size: 22 });
        p.t(93, 151, '100 J', { align: 'center', size: 24, bold: true });
        p.a(163, 132, 216, 132, { width: 3 });
        p.r(221, 99, 160, 67, { stroke: '#23394e', fill: '#e2ebf3', width: 2 });
        p.t(301, 140, '태양 전지', { align: 'center', size: 24, bold: true });
        p.a(382, 121, 476, 87, { stroke: '#22568b', width: 3 });
        p.a(382, 145, 476, 176, { stroke: '#708294', width: 3 });
        p.t(482, 80, '전기 에너지', { size: 21, color: '#22568b' });
        p.t(482, 107, `${electric} J`, { size: 24, color: '#22568b', bold: true });
        p.t(482, 174, '열·반사 등', { size: 21 });
        p.t(482, 202, `${unused} J`, { size: 24, bold: true });
        p.r(75, 218, 490, 17, { stroke: '#4f6478', fill: '#dce3ea', width: 1.5 });
        p.r(75, 218, 4.9 * electric, 17, { fill: '#22568b' });
        p.t(320, 262, `효율 = ${electric} J ÷ 100 J = ${electric}%`, { align: 'center', size: 22, bold: true });
      }
    }))
  }
]),
...([
  {
    code: "1-02-05",
    title: "규산염 광물과 생명체 구성 물질의 단위",
    caption: "규산염 광물은 SiO₄ 사면체, 단백질은 아미노산, 핵산은 뉴클레오타이드가 기본 단위다. DNA를 이루는 뉴클레오타이드 하나에는 인산, 당, 염기가 하나씩 들어 있다.",
    draw(p) {
      const center = (x, y, text, size = 22, color = "#17324b") => p.t(x, y, text, {size, align: "center", color, bold: true});
      const graphite = {stroke: "#597080", width: 2};
      for (const x of [218, 422]) p.l(x, 34, x, 236, {stroke: "#aab9c5", width: 1.5});
      center(116, 49, "규산염 광물");
      center(320, 49, "단백질");
      center(525, 49, "핵산");

      const oxygen = [[116, 83], [72, 157], [157, 149], [121, 181]];
      for (let i = 0; i < 3; i++) p.l(...oxygen[i], ...oxygen[(i + 1) % 3], graphite);
      for (const at of oxygen) p.l(116, 132, ...at, graphite);
      for (const at of oxygen) {
        p.c(...at, 13, {stroke: "#356682", fill: "#e5f3fa", width: 2});
        center(...at, "O", 18);
      }
      p.c(116, 132, 17, {stroke: "#2f526a", fill: "#fff8db", width: 2});
      center(116, 133, "Si", 19);
      center(116, 217, "SiO₄ 사면체", 21);

      const amino = [[254, 130], [297, 154], [340, 126], [384, 152]];
      for (let i = 0; i < amino.length - 1; i++) p.l(...amino[i], ...amino[i + 1], {stroke: "#384f60", width: 3});
      amino.forEach((at, i) => {
        p.c(...at, 18, {stroke: "#42775d", fill: i % 2 ? "#e5f5eb" : "#cbe9d7", width: 2});
        center(...at, String(i + 1), 20, "#244d38");
      });
      center(320, 217, "아미노산 사슬", 21);

      p.l(474, 140, 571, 140, graphite);
      p.c(466, 140, 19, {stroke: "#755922", fill: "#fff1c9", width: 2});
      p.poly([[524, 114], [548, 132], [538, 162], [511, 161], [502, 132]], {stroke: "#355775", fill: "#e1eff8", width: 2, closed: true});
      p.r(564, 121, 45, 38, {stroke: "#714972", fill: "#f3e8f5", width: 2});
      center(466, 142, "인산", 16, "#564116");
      center(525, 142, "당", 19);
      center(586, 142, "염기", 17, "#573459");
      center(525, 217, "뉴클레오타이드", 21);
    }
  },
  {
    code: "1-03-05",
    title: "세포막을 지나는 산소와 효소가 낮추는 에너지",
    caption: "산소는 농도가 높은 쪽에서 낮은 쪽으로 순확산한다. 효소는 반응의 활성화 에너지를 낮춘다. 두 반응 경로의 처음과 끝 에너지는 같다.",
    draw(p) {
      const center = (x, y, text, size = 20, color = "#223b52") => p.t(x, y, text, {size, align: "center", color, bold: true});
      p.l(304, 35, 304, 247, {stroke: "#aab9c5", width: 1.5});
      center(155, 39, "세포막과 산소의 확산", 23);
      center(473, 39, "효소와 활성화 에너지", 23);
      p.r(28, 111, 246, 50, {fill: "#edf3f6", stroke: "#bacbd6", width: 1.5});
      for (let x = 39; x <= 269; x += 20) {
        p.c(x, 119, 6, {fill: "#deebf6", stroke: "#426581", width: 1.3});
        p.c(x, 153, 6, {fill: "#deebf6", stroke: "#426581", width: 1.3});
        for (const offset of [-2, 2]) {
          p.l(x + offset, 127, x + offset, 135, {stroke: "#637e91", width: 1.2});
          p.l(x + offset, 145, x + offset, 138, {stroke: "#637e91", width: 1.2});
        }
      }
      for (const at of [[47, 85], [80, 75], [111, 89], [215, 83], [252, 73], [60, 186], [232, 206]]) p.c(...at, 7, {stroke: "#7f421f", fill: "#f9dfc5", width: 1.8});
      p.a(151, 77, 151, 202, {stroke: "#964a26", width: 4});
      center(72, 223, "산소", 19, "#74432a");
      center(153, 235, "순확산 방향", 20, "#74432a");
      center(242, 183, "세포막", 17);

      p.a(350, 208, 350, 64, {stroke: "#4a5f6e", width: 2});
      p.a(350, 208, 604, 208, {stroke: "#4a5f6e", width: 2});
      p.t(370, 69, "에너지", {size: 18, color: "#223b52"});
      center(536, 232, "반응 진행", 19);
      p.poly([[360, 154], [392, 149], [418, 122], [441, 84], [463, 70], [487, 95], [516, 143], [552, 170], [595, 177]], {stroke: "#855138", width: 3, dash: [7, 5]});
      p.poly([[360, 154], [394, 152], [424, 140], [453, 117], [471, 113], [498, 134], [528, 160], [552, 173], [595, 177]], {stroke: "#28624e", width: 3});
      p.t(482, 84, "효소 없음", {size: 18, color: "#754329", bold: true});
      p.t(490, 119, "효소 있음", {size: 18, color: "#245844", bold: true});
    }
  },
  {
    code: "1-03-06",
    title: "DNA에서 아미노산 사슬까지",
    caption: "전사에서 DNA의 정보가 mRNA로 옮겨진다. 번역에서는 리보솜이 mRNA의 코돈을 읽어 아미노산을 연결한다. 아래 예는 아미노산 사슬의 앞부분이다.",
    draw(p) {
      const center = (x, y, text, size = 22, color = "#17324b") => p.t(x, y, text, {size, align: "center", color, bold: true});
      const navy = {stroke: "#325574", width: 2.5};
      p.r(31, 72, 137, 127, {stroke: "#728aa1", fill: "#f1f6fb", width: 1.5});
      p.r(252, 72, 136, 127, {stroke: "#728aa1", fill: "#f1f6fb", width: 1.5});
      p.r(469, 72, 140, 127, {stroke: "#668a75", fill: "#f3faf6", width: 1.5});
      center(100, 98, "DNA");
      center(320, 98, "mRNA");
      center(539, 98, "아미노산 사슬", 20);
      p.a(175, 135, 244, 135, navy);
      p.a(396, 135, 461, 135, navy);
      center(210, 111, "전사", 21);
      center(429, 111, "번역", 21);

      const upper = [[57, 130], [78, 126], [103, 152], [126, 156], [143, 135]];
      const lower = [[57, 158], [78, 156], [103, 130], [126, 125], [143, 146]];
      upper.forEach((at, i) => p.l(...at, ...lower[i], {stroke: "#8e78a2", width: 2}));
      p.poly(upper, {stroke: "#2e648e", width: 4});
      p.poly(lower, {stroke: "#703a78", width: 4});
      p.r(262, 126, 55, 33, {fill: "#dceffa", stroke: "#346d95", width: 1.6});
      p.r(323, 126, 55, 33, {fill: "#eee6f4", stroke: "#784b80", width: 1.6});
      center(289, 143, "AUG", 20, "#1d5078");
      center(350, 143, "GCU", 20, "#653970");
      center(320, 177, "코돈의 예", 18);
      p.l(504, 145, 565, 145, {stroke: "#40654d", width: 3});
      p.c(503, 145, 20, {fill: "#dceffa", stroke: "#346d95", width: 2});
      p.c(567, 145, 20, {fill: "#eee6f4", stroke: "#784b80", width: 2});
      center(503, 145, "Met", 16, "#1d5078");
      center(567, 145, "Ala", 16, "#653970");
      center(539, 177, "연결 순서의 예", 17);
      p.t(320, 231, "AUG → 메티오닌    GCU → 알라닌", {align: "center", size: 21, color: "#223b52"});
    }
  },
  {
    code: "2-01-02",
    title: "가상의 모래밭에서 달라지는 형질의 비율",
    caption: "같은 종에 밝은 껍데기와 짙은 껍데기라는 유전되는 변이가 있다. 밝은 모래에서 밝은 껍데기 개체가 평균적으로 더 많은 자손을 남기면, 여러 세대에 걸쳐 그 형질의 비율이 높아진다. 그림의 개체 수는 예시다.",
    draw(p) {
      const center = (x, y, text, size = 22, color = "#17324b") => p.t(x, y, text, {size, align: "center", color, bold: true});
      const shell = (x, y, light) => {
        const fill = light ? "#fff3cd" : "#765136";
        const line = light ? "#745d2d" : "#fff4d9";
        p.c(x, y, 18, {stroke: "#654825", fill, width: 2});
        p.poly([[x + 10, y - 3], [x + 6, y - 10], [x - 4, y - 10], [x - 10, y - 3], [x - 8, y + 6], [x, y + 9], [x + 6, y + 5], [x + 6, y], [x + 2, y - 3], [x - 2, y]], {stroke: line, width: 2});
      };
      const group = (x, heading, number) => {
        p.r(x, 68, 252, 133, {stroke: "#9b8152", fill: "#faf0d8", width: 1.5});
        center(x + 126, 46, heading);
        for (let i = 0; i < 8; i++) shell(x + 43 + (i % 4) * 55, 106 + Math.floor(i / 4) * 52, i < number);
        center(x + 126, 223, "밝은 " + number + " · 짙은 " + (8 - number), 20, "#5d492d");
      };
      group(26, "처음 세대", 4);
      group(362, "여러 세대 뒤", 6);
      p.a(291, 133, 348, 133, {stroke: "#35556c", width: 3});
      center(320, 172, "번식", 19);
    }
  },
  {
    code: "2-02-01",
    title: "연못에서 생물과 환경이 만나는 세 가지 예",
    caption: "연못 생태계에는 생물 요소와 비생물 요소가 있다. 생물의 광합성, 호흡, 분해에는 빛·물속 산소·수온 등 환경 조건이 영향을 준다. 화살표는 관계의 예를 나타낸다.",
    draw(p) {
      const text = (x, y, value, size = 20, color = "#25465b") => p.t(x, y, value, {size, align: "center", color, bold: true});
      const columns = [
        {x: 114, factor: "빛", relation: "광합성", role: "생산자", life: "수초"},
        {x: 320, factor: "물속 산소", relation: "호흡", role: "소비자", life: "붕어"},
        {x: 526, factor: "수온", relation: "분해 활동", role: "분해자", life: "균류·세균"}
      ];
      text(320, 29, "비생물 요소", 22, "#374f64");
      for (const {x, factor, relation, role, life} of columns) {
        p.r(x - 77, 51, 154, 48, {stroke: "#7894a9", fill: "#eaf2f8", width: 1.7});
        text(x, 75, factor, 23);
        p.a(x, 106, x, 163, {stroke: "#4b687d", width: 2.3});
        p.t(x + 10, 134, relation, {size: 18, color: "#354e61"});
        p.r(x - 77, 169, 154, 63, {stroke: "#719987", fill: "#eaf5ee", width: 1.7});
        text(x, 190, role, 21, "#2d5948");
        text(x, 214, life, 19, "#2d5948");
      }
      text(320, 258, "생물 요소", 22, "#2d5948");
    }
  },
  {
    code: "2-02-02",
    title: "먹이 하나가 줄어들면 먹이그물은 어떻게 달라질까?",
    caption: "화살표는 먹이에서 그것을 먹는 생물로 향한다. 물벼룩이 줄면 잠자리 유충이 모기 유충을 먹는 경로가 남는다. 여러 먹이 경로는 한 종류의 감소가 주는 영향을 줄일 수 있다.",
    states: [
      {
        label: "먹이 두 가지",
        draw(p) {
          const node = (x, y, text, palette) => {
            p.r(x - 75, y - 21, 150, 42, {stroke: palette.stroke, fill: palette.fill, width: 2});
            p.t(x, y, text, {align: "center", size: 21, color: "#19384b", bold: true});
          };
          const green = {stroke: "#648b70", fill: "#e8f5ea"};
          const blue = {stroke: "#658ba1", fill: "#e6f0f7"};
          const purple = {stroke: "#826a89", fill: "#f1eaf4"};
          const path = {stroke: "#426879", width: 3};
          p.a(278, 208, 209, 153, path);
          p.a(362, 208, 431, 153, path);
          p.a(209, 107, 278, 63, path);
          p.a(431, 107, 362, 63, path);
          node(320, 41, "잠자리 유충", purple);
          node(187, 128, "물벼룩", blue);
          node(453, 128, "모기 유충", blue);
          node(320, 230, "물속 조류", green);
        }
      },
      {
        label: "물벼룩 감소",
        draw(p) {
          const node = (x, y, text, palette) => {
            p.r(x - 75, y - 21, 150, 42, {stroke: palette.stroke, fill: palette.fill, width: 2});
            p.t(x, y, text, {align: "center", size: 21, color: "#19384b", bold: true});
          };
          const green = {stroke: "#648b70", fill: "#e8f5ea"};
          const blue = {stroke: "#658ba1", fill: "#e6f0f7"};
          const purple = {stroke: "#826a89", fill: "#f1eaf4"};
          const pale = {stroke: "#a0907b", fill: "#faf3e7"};
          const path = {stroke: "#426879", width: 3};
          const reduced = {stroke: "#806f5a", width: 2, dash: [6, 6]};
          p.a(278, 208, 209, 153, reduced);
          p.a(362, 208, 431, 153, path);
          p.a(209, 107, 278, 63, reduced);
          p.a(431, 107, 362, 63, path);
          node(320, 41, "잠자리 유충", purple);
          node(187, 128, "물벼룩 ↓", pale);
          node(453, 128, "모기 유충", blue);
          node(320, 230, "물속 조류", green);
          p.t(490, 83, "먹이 경로 유지", {align: "center", size: 19, color: "#35576b", bold: true});
        }
      }
    ]
  },
  {
    code: "2-03-01",
    title: "감염병 검사 두 가지가 찾는 표적",
    caption: "유전 물질 검사와 항원 검사는 서로 다른 표적을 찾는다. 그림은 각각의 가상 검사 결과다. 검출 또는 미검출이라는 결과는 검사가 찾는 물질과 검사 시점을 함께 고려해 해석한다.",
    draw(p) {
      const center = (x, y, text, size = 21, color = "#19374d") => p.t(x, y, text, {size, align: "center", color, bold: true});
      center(320, 36, "가상 검사 결과", 24);
      const cards = [
        {x: 170, title: "유전 물질 검사", target: "표적 · 유전 물질", result: "검출", sign: "+", fill: "#e7f3ed", stroke: "#68907a", ink: "#285642"},
        {x: 470, title: "항원 검사", target: "표적 · 특정 단백질", result: "미검출", sign: "−", fill: "#f3efe8", stroke: "#91826b", ink: "#5e4c38"}
      ];
      for (const {x, title, target, result, sign, fill, stroke, ink} of cards) {
        p.r(x - 130, 57, 260, 151, {stroke, fill, width: 1.7});
        center(x, 90, title, 24, ink);
        center(x, 125, target, 20, ink);
        p.c(x - 51, 166, 17, {stroke, fill: "#ffffff", width: 1.6});
        center(x - 51, 166, sign, 23, ink);
        center(x + 20, 166, result, 23, ink);
      }
      center(320, 237, "검사 이름마다 찾는 물질을 먼저 확인", 20);
    }
  }
]),
...([
  {
    code: '1-02-03',
    title: '전자 껍질로 주기율표 읽기',
    caption: 'Na와 K는 가장 바깥 전자가 하나라 같은 족이다. Na와 Mg는 전자가 채워진 껍질이 세 개라 같은 주기다.',
    draw(p) {
      const dark = '#24354a', red = '#a63035', blue = '#285986';
      const atoms = [{x:130, name:'Na', shells:[2, 8, 1]}, {x:320, name:'Mg', shells:[2, 8, 2]}, {x:510, name:'K', shells:[2, 8, 8, 1]}];
      for (const {x, name, shells} of atoms) {
        p.t(x, 37, name, {size:24, align:'center', bold:true});
        p.c(x, 122, 7, {stroke:dark, fill:'#dae5ee', width:1.25});
        for (const [level, count] of shells.entries()) {
          const radius = 15 + level * 13;
          p.c(x, 122, radius, {stroke:'#617085', width:1});
          for (let index=0; index<count; index++) {
            const theta = Math.PI * (2 * index / count - .5);
            const fill = level === shells.length - 1 ? red : blue;
            p.c(x + radius * Math.cos(theta), 122 + radius * Math.sin(theta), 3.15, {stroke:fill, fill});
          }
        }
        p.t(x, 197, `전자 배열  ${shells.join(' · ')}`, {size:17, align:'center'});
      }
      p.l(67, 216, 573, 216, {stroke:'#687787', width:1, dash:[4,4]});
      p.t(320, 242, '빨간 점: 가장 바깥 전자', {size:18, align:'center', color:red, bold:true});
    }
  },
  {
    code: '1-02-04',
    title: '이온 결합과 공유 결합 비교',
    caption: 'NaCl에서는 양이온과 음이온 사이의 인력이 배열을 묶는다. H₂에서는 두 수소 원자가 전자쌍 하나를 함께 쓴다.',
    draw(p) {
      const dark = '#24354a', blue = '#285986', red = '#a63035';
      p.r(45, 30, 258, 211, {stroke:'#8592a0', width:1});
      p.r(337, 30, 258, 211, {stroke:'#8592a0', width:1});
      p.t(174, 57, '(가) NaCl 고체', {size:21, align:'center', bold:true});
      p.t(466, 57, '(나) H₂ 분자', {size:21, align:'center', bold:true});
      for (let row=0; row<2; row++) for (let col=0; col<3; col++) {
        const cation = (row + col) % 2 === 0;
        const x = 113 + col * 60, y = 110 + row * 55;
        p.c(x, y, cation ? 18 : 24, {stroke:cation?blue:red, fill:cation?'#ebf4fb':'#fff0ee', width:1.4});
        p.t(x, y, cation?'Na⁺':'Cl⁻', {size:16, align:'center', color:cation?blue:red, bold:true});
      }
      p.t(174, 215, '서로 다른 전하가 이웃함', {size:17, align:'center'});
      p.c(440, 133, 48, {stroke:dark, width:1.3});
      p.c(492, 133, 48, {stroke:dark, width:1.3});
      p.t(434, 133, 'H', {size:22, align:'center', bold:true});
      p.t(498, 133, 'H', {size:22, align:'center', bold:true});
      p.c(466, 127, 3.5, {stroke:red, fill:red});
      p.c(466, 139, 3.5, {stroke:red, fill:red});
      p.t(466, 215, '겹친 곳의 전자쌍을 공유함', {size:17, align:'center'});
    }
  },
  {
    code: '2-01-03',
    title: '아연과 구리 이온의 전자 이동',
    caption: '아연이 전자를 내놓아 산화되고 구리 이온이 같은 수의 전자를 받아 환원된다. 두 변화는 동시에 일어난다.',
    draw(p) {
      const red = '#a63035', blue = '#285986', dark = '#24354a';
      p.r(32, 57, 230, 121, {stroke:red, fill:'#fff5f4', width:1.3});
      p.r(378, 57, 230, 121, {stroke:blue, fill:'#eff6fc', width:1.3});
      p.t(147, 88, '전자를 내놓음 · 산화', {size:19, align:'center', color:red, bold:true});
      p.t(147, 137, 'Zn → Zn²⁺ + 2e⁻', {size:22, align:'center', bold:true});
      p.t(493, 88, '전자를 받음 · 환원', {size:19, align:'center', color:blue, bold:true});
      p.t(493, 137, 'Cu²⁺ + 2e⁻ → Cu', {size:22, align:'center', bold:true});
      p.a(272, 118, 369, 118, {stroke:dark, width:1.7});
      p.t(320, 97, '2e⁻', {size:21, align:'center', bold:true});
      p.l(82, 205, 558, 205, {stroke:'#8592a0', width:1, dash:[4,4]});
      p.t(320, 238, '전체 반응   Zn + Cu²⁺ → Zn²⁺ + Cu', {size:21, align:'center', bold:true});
    }
  },
  {
    code: '2-01-04',
    title: '넣은 염기의 양과 남는 이온',
    caption: 'H⁺와 OH⁻가 하나씩 만나 물 하나가 생기는 모형이다. 산에 들어 있던 H⁺는 네 개로 고정했고 반응에 참여하지 않는 이온은 생략했다.',
    states: [2,4,6].map(base => ({
      label: {2:'OH⁻ 2개 넣기',4:'OH⁻ 4개 넣기',6:'OH⁻ 6개 넣기'}[base],
      draw(p) {
        const blue = '#285986', red = '#a63035', dark = '#24354a';
        const pair = Math.min(4,base), hLeft=4-pair, ohLeft=base-pair;
        const row = (x,y,count,label,ink,fill,step=36) => {
          for(let i=0;i<count;i++) {
            p.c(x+i*step,y,15,{stroke:ink,fill,width:1.35});
            p.t(x+i*step,y,label,{size:14,align:'center',color:ink,bold:true});
          }
        };
        p.r(35, 36, 262, 190, {stroke:'#8592a0', width:1.15});
        p.r(343, 36, 262, 190, {stroke:'#8592a0', width:1.15});
        p.t(166, 62, '(가) 반응하기 전', {size:20, align:'center', bold:true});
        p.t(474, 62, '(나) 산과 염기가 반응한 뒤', {size:19, align:'center', bold:true});
        p.t(54, 97, '산에 있던 이온', {size:16});
        row(70, 125, 4, 'H⁺', red, '#fff2ef');
        p.t(54, 162, '염기로 넣은 이온', {size:16});
        row(70, 191, base, 'OH⁻', blue, '#eef6fc');
        p.t(362, 97, `새로 생긴 물  ${pair}개`, {size:16});
        row(378, 125, pair, 'H₂O', dark, '#eef2f5', 42);
        p.t(362, 162, '남은 이온', {size:16});
        if(hLeft) row(378, 191, hLeft, 'H⁺', red, '#fff2ef');
        if(ohLeft) row(378, 191, ohLeft, 'OH⁻', blue, '#eef6fc');
        if(!hLeft && !ohLeft) p.t(362, 193, 'H⁺와 OH⁻ 모두 남지 않음', {size:16, bold:true});
        p.a(307, 132, 333, 132, {stroke:dark, width:1.55});
        p.t(320, 252, 'H⁺ + OH⁻ → H₂O', {size:20, align:'center', bold:true});
      }
    })),
  },
  {
    code: '2-01-05',
    title: '발열 반응과 흡열 반응의 에너지 수준',
    caption: '생성물의 에너지가 반응물보다 낮으면 에너지를 내보내고, 높으면 주위에서 에너지를 받아들인다.',
    draw(p) {
      const dark = '#24354a', red = '#a63035', blue = '#285986';
      for (const [index, exo] of [true,false].entries()) {
        const left = 45 + index * 300, x=left+46;
        const begin = exo ? 102 : 174, end = exo ? 174 : 102;
        const color = exo ? red : blue;
        p.t(left+135, 42, exo?'(가) 발열 반응':'(나) 흡열 반응', {size:21, align:'center', bold:true});
        p.a(left+14, 224, left+14, 68, {stroke:dark, width:1.3});
        p.a(left+14, 224, left+249, 224, {stroke:dark, width:1.3});
        p.t(left+22, 72, '에너지', {size:14});
        p.t(left+180, 248, '반응 진행', {size:15});
        p.l(x, begin, x+64, begin, {stroke:dark, width:2});
        p.l(x+99, end, x+174, end, {stroke:dark, width:2});
        p.l(x+64, begin, x+99, end, {stroke:'#738093', width:1.2, dash:[4,4]});
        p.a(x+186, begin, x+186, end, {stroke:color, width:2.1});
        p.t(x+28, begin+19, '반응물', {size:16, align:'center'});
        p.t(x+137, end+19, '생성물', {size:16, align:'center'});
        p.t(x+179, 140, exo?'방출':'흡수', {size:15, align:'right', color,bold:true});
      }
    }
  },
  {
    code: '1-02-01',
    title: '스펙트럼 선을 맞춰 기체 찾기',
    caption: '기체에서 나온 빛의 여러 밝은 선을 기준 선들과 비교하면 구성 원소를 알 수 있다. 수소와 헬륨은 초기 우주에서 가장 많이 생겨난 원소다. 대표적인 가시광선 일부를 근사 파장으로 나타냈다.',
    draw(p) {
      const dark = '#26344a', blue = '#285986', red = '#a63035';
      const position = wavelength => 139 + (wavelength-400)*1.40;
      const h=[410,434,486,656], he=[447,502,588,668,706];
      const exhibit = [
        {heading:'수소 H', at:58, lines:h, color:blue},
        {heading:'헬륨 He', at:113, lines:he, color:red},
        {heading:'기체 A', at:168, lines:[...h,...he], color:dark},
      ];
      for (const row of exhibit) {
        p.t(115, row.at+16, row.heading, {size:18, align:'right', bold:true});
        p.r(139, row.at, 448, 32, {stroke:'#94a2ae',fill:'#f4f7fa',width:1});
        for (const point of row.lines) p.l(position(point),row.at+4,position(point),row.at+28,{stroke:row.color,width:2.7});
      }
      for (const point of [434,588,656]) p.l(position(point), 42, position(point), 206, {stroke:'#9ba6af',width:1,dash:[3,4]});
      p.a(139,226,587,226,{stroke:dark,width:1.35});
      for (const nm of [400,500,600,700]) {
        p.l(position(nm),222,position(nm),231,{stroke:dark,width:1});
        p.t(position(nm),248,String(nm),{size:16,align:'center'});
      }
      p.t(586,213,'파장(nm)',{size:15,align:'right'});
    }
  },
  {
    code: '1-02-02',
    title: '별의 처음 질량에 따라 달라지는 진화',
    caption: '별은 핵융합으로 더 무거운 원소를 만든다. 태양 정도 질량의 별과 처음 질량이 매우 큰 별은 이후 단계와 마지막에 남기는 천체가 다르다.',
    draw(p) {
      const dark = '#24354a', red = '#a63035', blue = '#285986';
      const branches = [
        {at:68, color:blue, soft:'#edf5fb', label:'태양 정도 질량', phases:['적색 거성','백색 왜성']},
        {at:185, color:red, soft:'#fff3ef', label:'처음 질량이 매우 큼', phases:['적색 초거성','초신성 폭발 뒤 잔해']},
      ];
      for (const branch of branches) {
        const {at,color,soft,label,phases} = branch;
        p.t(31, at-20, label, {size:17,color,bold:true});
        p.r(31, at, 125, 45, {stroke:color,fill:soft,width:1.2});
        p.r(207, at, 132, 45, {stroke:color,fill:soft,width:1.2});
        p.r(389, at, 220, 45, {stroke:color,fill:soft,width:1.2});
        p.t(94, at+23, '주계열성', {size:18,align:'center',bold:true});
        p.t(273, at+23, phases[0], {size:18,align:'center',bold:true});
        p.t(499, at+23, phases[1], {size:18,align:'center',bold:true});
        p.a(159,at+23,201,at+23,{stroke:dark,width:1.4});
        p.a(342,at+23,384,at+23,{stroke:dark,width:1.4});
      }
      p.t(320, 135, '핵융합으로 원소가 만들어지고 일부는 우주 공간으로 퍼짐', {size:16,align:'center'});
      p.t(499, 253, '중성자별 또는 블랙홀', {size:17,align:'center',color:red});
    }
  },
  {
    code: '1-03-01',
    title: '탄소가 지구시스템을 오가는 경로',
    caption: '화살표는 탄소가 이동하는 대표 경로다. 예를 들어 광합성은 기권에서 생물권으로 탄소를 옮기고, 호흡은 그 반대 방향으로 옮긴다.',
    draw(p) {
      const dark='#25354a', blue='#285986', red='#a63035';
      const nodes = [
        {x:242,y:31,w:156,name:'기권',desc:'대기 중 CO₂'},
        {x:37,y:126,w:150,name:'생물권',desc:'생물의 유기물'},
        {x:453,y:126,w:150,name:'수권',desc:'바다에 녹은 탄소'},
        {x:242,y:218,w:156,name:'지권',desc:'암석과 화석 연료'},
      ];
      for (const {x,y,w,name,desc} of nodes) {
        p.r(x,y,w,49,{stroke:dark,fill:'#f4f7f9',width:1.2});
        p.t(x+w/2,y+16,name,{size:19,align:'center',bold:true});
        p.t(x+w/2,y+35,desc,{size:15,align:'center'});
      }
      p.a(243,64,171,120,{stroke:blue,width:1.55});
      p.t(165,69,'광합성',{size:17,color:blue,bold:true});
      p.a(183,125,269,83,{stroke:dark,width:1.35});
      p.t(222,124,'호흡',{size:16});
      p.a(399,64,470,120,{stroke:blue,width:1.55});
      p.t(455,68,'용해',{size:17,color:blue,bold:true});
      p.a(456,125,371,83,{stroke:dark,width:1.35});
      p.t(397,124,'방출',{size:16});
      p.a(148,178,242,226,{stroke:dark,width:1.35});
      p.t(178,214,'매몰',{size:16});
      p.a(492,178,398,226,{stroke:dark,width:1.35});
      p.t(447,214,'퇴적',{size:16});
      p.a(320,214,320,84,{stroke:red,width:1.65});
      p.t(332,157,'연소 · 화산 분출',{size:17,color:red,bold:true});
    }
  },
  {
    code: '1-03-02',
    title: '판 경계에서 판이 움직이는 방향',
    caption: '화살표의 방향을 경계선과 비교한다. 발산형에서는 판이 멀어지고, 섭입이 일어나는 수렴형에서는 한 판이 다른 판 아래로 들어간다. 보존형에서는 판이 경계에 나란한 방향으로 미끄러진다.',
    states: [
      {label:'발산형',draw(p){
        const dark='#26384b', plate='#dfeaf4', heat='#a63035';
        p.t(320,34,'해저 단면', {size:18,align:'center',bold:true});
        p.a(244,73,123,73,{stroke:dark,width:2});
        p.a(396,73,517,73,{stroke:dark,width:2});
        p.poly([[57,121],[223,121],[282,104],[308,116],[308,157],[57,170]],{stroke:dark,fill:plate,width:1.5,closed:true});
        p.poly([[583,121],[417,121],[358,104],[332,116],[332,157],[583,170]],{stroke:dark,fill:plate,width:1.5,closed:true});
        p.a(320,212,320,121,{stroke:heat,width:2.5});
        p.t(330,205,'뜨거운 맨틀 물질 상승',{size:18,color:heat,bold:true});
        p.t(320,247,'중앙에서 새로운 해양판이 만들어짐',{size:20,align:'center'});
      }},
      {label:'수렴형',draw(p){
        const dark='#26384b', plate='#dfeaf4', heat='#a63035';
        p.t(320,34,'해양판이 대륙판 밑으로 들어가는 단면',{size:18,align:'center',bold:true});
        p.a(108,72,242,72,{stroke:dark,width:2});
        p.a(527,72,397,72,{stroke:dark,width:2});
        p.poly([[51,126],[246,126],[302,142],[455,235],[441,252],[289,163],[239,150],[51,150]],{stroke:dark,fill:plate,width:1.5,closed:true});
        p.poly([[294,141],[371,121],[444,103],[594,103],[594,155],[431,177],[372,177]],{stroke:dark,fill:'#f4f0e8',width:1.5,closed:true});
        p.poly([[452,102],[474,68],[500,102]],{stroke:heat,fill:'#f6dcd8',width:1.35,closed:true});
        p.t(484,56,'화산',{size:16,color:heat,align:'center'});
        for(const [x,y] of [[298,151],[325,167],[350,183],[375,198],[405,216]]) p.c(x,y,3.4,{stroke:heat,fill:heat});
        p.t(88,179,'해양판',{size:17});
        p.t(511,137,'대륙판',{size:17});
        p.t(213,241,'빨간 점: 지진이 일어나는 곳',{size:17,align:'center',color:heat});
      }},
      {label:'보존형',draw(p){
        const dark='#26384b';
        p.t(320,34,'위에서 본 판의 움직임',{size:18,align:'center',bold:true});
        p.r(67,66,506,78,{stroke:dark,fill:'#edf3f8',width:1.4});
        p.r(67,144,506,78,{stroke:dark,fill:'#e1ebf4',width:1.4});
        p.l(67,144,573,144,{stroke:dark,width:2,dash:[6,5]});
        p.a(247,106,388,106,{stroke:dark,width:2.1});
        p.a(388,181,247,181,{stroke:dark,width:2.1});
        p.t(128,105,'판 A',{size:18});
        p.t(128,183,'판 B',{size:18});
        p.t(320,248,'경계와 나란히 서로 반대 방향으로 이동',{size:20,align:'center'});
      }},
    ],
  },
  {
    code: '2-01-01',
    title: '같은 화석으로 두 지역의 지층 대비',
    caption: '두 지역에서는 두께와 배열이 달라 보이는 지층도 같은 표준 화석이 나오면 비슷한 시기에 형성된 층으로 대비할 수 있다. 두 지층은 뒤집히지 않았다고 가정한다.',
    draw(p) {
      const dark='#27374b', red='#a63035';
      const column = (x, depths, title, middle) => {
        p.t(x+56, 39, title, {size:20,align:'center',bold:true});
        const fill=['#f1eee7','#e0edf5','#e8e8e8'];
        for(let depth=0;depth<3;depth++) {
          p.r(x,depths[depth],112,depths[depth+1]-depths[depth], {stroke:dark,fill:fill[depth],width:1.2});
          if(depth!==1) for(let y=depths[depth]+9;y<depths[depth+1]-3;y+=10) p.l(x+6,y,x+106,y,{stroke:'#a0a0a0',width:.75,dash:[2,5]});
        }
        const spiral=[];
        for(let i=0;i<49;i++) {
          const theta=i/48*4*Math.PI,r=1+i/48*14;
          spiral.push([x+56+r*Math.cos(theta),middle+r*Math.sin(theta)]);
        }
        p.poly(spiral,{stroke:red,width:2,closed:false});
      };
      column(132,[60,110,151,220],'(가) 지역 X',132);
      column(395,[60,140,190,220],'(나) 지역 Y',165);
      p.l(246,132,393,165,{stroke:red,width:1.5,dash:[6,4]});
      p.t(320,129,'같은 표준 화석',{size:18,align:'center',color:red,bold:true});
      p.a(91,87,91,199,{stroke:dark,width:1.3});
      p.t(83,216,'오래됨',{size:15,align:'center'});
      p.t(320,249,'암모나이트 화석이 나온 층을 연결한 예',{size:18,align:'center'});
    }
  }
])
]);

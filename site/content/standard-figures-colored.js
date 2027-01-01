// 통합과학2 컬러판. 통합과학1은 standard-figures.js의 원래 그림을 사용한다.
Q25.add("coloredStandardFigures", [
...([
  {
    code: "2-01-01",
    title: "같은 화석으로 두 지역의 지층 대비",
    caption: "지역 X와 Y에서 뒤집히지 않은 지층을 비교한다. 두 지역에서 같은 종류의 표준 화석이 발견된 층은 비슷한 시기에 쌓였다고 판단할 수 있다. 점선은 그 두 층을 잇는다.",
    draw(p) {
      const center = (x, y, text, size = 21, color = "#233a49") => p.t(x, y, text, {align: "center", size, color, bold: true});
      const fossil = (x, y) => {
        p.oval(x, y, 21, 15, {fill: ["#f4d38f", "#bf865e"], stroke: "#674936", width: 1.1});
        const spiral = [];
        for (let i = 0; i <= 58; i++) {
          const angle = i * .175;
          spiral.push([x + (.8 + i * .306) * Math.cos(angle), y + (.61 + i * .209) * Math.sin(angle)]);
        }
        p.poly(spiral, {stroke: "#6e4633", width: 1.5});
        for (let i = 0; i < 10; i++) {
          const a = i * Math.PI / 5;
          p.l(x + 16 * Math.cos(a), y + 11 * Math.sin(a), x + 20 * Math.cos(a), y + 14 * Math.sin(a), {stroke: "#855638", width: .85});
        }
      };
      const column = (x, depths, y) => {
        const strata = [
          {fill: ["#f3dcb0", "#cb9e6d"], grain: "#9b714c"},
          {fill: ["#e0edf0", "#abc4d4"], grain: "#748f9c"},
          {fill: ["#d7bba8", "#a98578"], grain: "#7a5950"}
        ];
        strata.forEach(({fill, grain}, i) => {
          const top = depths[i], bottom = depths[i + 1];
          p.r(x, top, 113, bottom - top, {stroke: "#53626a", fill, width: 1.25});
          for (let yy = top + 8; yy < bottom - 4; yy += i === 1 ? 9 : 12) {
            for (let n = 0; n < 6; n++) {
              const px = x + 7 + n * 17 + ((yy + n * 3) % 6);
              const length = 3 + ((yy + n) % 6);
              p.l(px, yy, px + length, yy + (i !== 1 && n % 2 ? 2 : 0), {stroke: grain, width: .75});
            }
          }
        });
        fossil(x + 56.5, y);
      };
      p.panel(20, 25, 235, 220, {fill: "#fcf6e9", stroke: "#a39783", label: "(가)"});
      p.panel(385, 25, 235, 220, {fill: "#eef5fa", stroke: "#8496a3", label: "(나)"});
      center(148, 47, "지역 X");
      center(492, 47, "지역 Y");
      column(95, [65, 114, 156, 222], 135);
      column(432, [65, 140, 191, 222], 165);
      p.l(208, 135, 432, 165, {stroke: "#943d37", width: 1.6, dash: [6, 5]});
      p.r(259, 114, 123, 27, {fill: "#fffaf4", stroke: false});
      center(320, 127, "같은 표준 화석", 18, "#84372f");
      p.a(64, 79, 64, 185, {stroke: "#596879", width: 1.3});
      center(64, 206, "오래됨", 15);
      center(320, 263, "암모나이트 화석이 발견된 층", 19);
    }
  },
  {
    code: "2-01-02",
    title: "가상의 모래밭에서 달라지는 형질의 비율",
    caption: "같은 종에 밝은 껍데기와 짙은 껍데기라는 유전되는 변이가 있다. 밝은 모래에서 밝은 껍데기 개체가 평균적으로 더 많은 자손을 남기면, 여러 세대에 걸쳐 그 형질의 비율이 높아진다. 그림의 개체 수는 예시다.",
    draw(p) {
      const shell = (x, y, light) => {
        p.oval(x + 1, y + 14, 24, 4, {fill: "#c4a475", stroke: false});
        p.bezier([[x - 22, y + 12], [x - 14, y + 6, x - 8, y + 8, x + 9, y + 8], [x + 13, y + 8, x + 15, y - 1, x + 21, y + 1], [x + 28, y + 3, x + 27, y + 12, x + 18, y + 14], [x + 1, y + 16, x - 13, y + 16, x - 22, y + 12]], {fill: ["#9caa78", "#65704e"], stroke: "#5d654d", width: .9, closed: true});
        p.l(x + 20, y + 3, x + 23, y - 6, {stroke: "#5d654d", width: .9});
        p.l(x + 23, y + 3, x + 28, y - 4, {stroke: "#5d654d", width: .9});
        p.c(x + 23, y - 6, 1.3, {fill: "#30392d", stroke: false});
        p.c(x + 28, y - 4, 1.3, {fill: "#30392d", stroke: false});
        p.oval(x - 3, y - 1, 15, 14, {fill: light ? ["#fff2c6", "#d5aa67"] : ["#ab7755", "#5f3b2d"], stroke: "#654b36", width: 1.2});
        p.oval(x - 8, y - 8, 6, 2.4, {fill: light ? "#fffaf0" : "#c28b68", stroke: false});
        p.bezier([[x + 9, y - 2], [x + 5, y - 12, x - 11, y - 11, x - 12, y - 2], [x - 13, y + 9, x + 5, y + 10, x + 6, y + 1], [x + 6, y - 5, x - 6, y - 6, x - 6, y], [x - 6, y + 4, x, y + 5, x + 1, y + 1]], {stroke: light ? "#986d42" : "#e8b68a", width: 1});
      };
      const group = (x, mark, heading, lights) => {
        p.panel(x, 25, 253, 221, {fill: "#fff8ea", stroke: "#ac9474", label: mark});
        p.t(x + 127, 48, heading, {align: "center", size: 22, color: "#413e32", bold: true});
        p.r(x + 13, 68, 227, 128, {fill: ["#fff1d6", "#dfc298"], stroke: "#ae9876", width: 1});
        for (let i = 0; i < 12; i++) {
          const px = x + 25 + ((i * 36) % 204), y = 76 + ((i * 17) % 112);
          p.oval(px, y, 2 + (i % 4), 1, {fill: i % 2 ? "#ceae76" : "#f8e7c8", stroke: false});
        }
        for (let i = 0; i < 8; i++) shell(x + 41 + 54 * (i % 4), 102 + 57 * Math.floor(i / 4), i < lights);
        p.t(x + 127, 223, "밝은 " + lights + " · 짙은 " + (8 - lights), {align: "center", size: 20, color: "#5f452f", bold: true});
      };
      group(20, "(가)", "처음 세대", 4);
      group(367, "(나)", "여러 세대 뒤", 6);
      p.a(288, 134, 350, 134, {stroke: "#3e5665", width: 2.6});
      p.t(320, 160, "번식", {align: "center", size: 20, color: "#3e5665", bold: true});
    }
  },
  {
    code: "2-02-01",
    title: "연못에서 생물과 환경이 만나는 세 가지 예",
    caption: "연못 생태계에서 빛은 수초의 광합성, 물에 녹은 산소는 붕어의 호흡, 수온은 분해자의 활동에 영향을 준다. O₂ 기호는 물에 녹은 산소를 나타낸다.",
    draw(p) {
      const center = (x, y, text, size = 21, color = "#233a49") => p.t(x, y, text, {align: "center", size, color, bold: true});
      const scenery = (x, label, title, main, detail) => {
        p.panel(x, 25, 193, 230, {fill: "#f5faf7", stroke: "#8fa9a3", label});
        center(x + 96.5, 49, title, 22);
        p.r(x + 13, 67, 167, 127, {fill: ["#f2fbff", "#b8d9de"], stroke: "#8baab2", width: .9});
        p.bezier([[x + 13, 83], [x + 38, 78, x + 50, 89, x + 70, 84], [x + 91, 78, x + 104, 90, x + 125, 84], [x + 147, 78, x + 166, 85, x + 180, 82]], {stroke: "#5c98ac", width: 1.1});
        p.bezier([[x + 13, 174], [x + 66, 159, x + 104, 187, x + 180, 163], [x + 180, 175, x + 180, 185, x + 180, 194], [x + 124, 194, x + 67, 194, x + 13, 194]], {fill: ["#d2be98", "#a68d67"], stroke: false, closed: true});
        center(x + 96.5, 211, main, 20, "#34554d");
        center(x + 96.5, 235, detail, 17, "#354f52");
      };
      scenery(24, "(가)", "빛", "생산자 · 수초", "빛 에너지로 광합성");
      scenery(224, "(나)", "물속 산소", "소비자 · 붕어", "물에 녹은 산소로 호흡");
      scenery(424, "(다)", "수온", "분해자 · 균류·세균", "수온에 따라 활동 변화");
      const light = {stroke: "#94703b", width: 1.3};
      p.c(76, 96, 12, {fill: ["#fff4b4", "#edb84c"], stroke: "#a77826", width: 1});
      for (const from of [67, 78, 89]) p.a(from, 109, from + 21, 142, light);
      for (const [x, rise] of [[125, 55], [144, 67], [162, 44]]) {
        p.bezier([[x, 180], [x - 11, 161, x + 12, 138, x + 1, 180 - rise]], {stroke: "#3f7155", width: 2});
        for (const y of [155, 167]) {
          p.poly([[x + 2, y], [x - 7, y - 9], [x - 14, y - 10], [x - 7, y - 3]], {fill: ["#83b880", "#509257"], stroke: "#4e7959", width: .7, closed: true});
          p.poly([[x + 2, y - 2], [x + 11, y - 12], [x + 18, y - 14], [x + 12, y - 4]], {fill: ["#a0c991", "#56865a"], stroke: "#4e7959", width: .7, closed: true});
        }
      }
      p.poly([[319, 133], [288, 113], [294, 135], [288, 155]], {fill: ["#e5cb7e", "#ad8143"], stroke: "#776442", width: 1, closed: true});
      p.bezier([[305, 134], [329, 108, 366, 111, 380, 132], [363, 152, 329, 158, 305, 134]], {fill: ["#ebd489", "#a6814c"], stroke: "#756342", width: 1.3, closed: true});
      p.bezier([[329, 118], [331, 106, 349, 105, 357, 118]], {fill: ["#d7b575", "#a17c4d"], stroke: "#7f6747", width: .9, closed: true});
      p.bezier([[361, 121], [354, 126, 355, 139, 362, 145]], {stroke: "#8b6e49", width: 1});
      for (const [x, y] of [[318, 131], [331, 125], [330, 141], [343, 131], [345, 142]]) p.oval(x, y, 3, 2, {stroke: "#a58355", width: .7});
      p.c(368, 129, 2.8, {fill: "#253233", stroke: false});
      for (const [x, y] of [[269, 147], [280, 105], [393, 116]]) center(x, y, "O₂", 13, "#2b6583");
      p.r(458, 99, 13, 55, {fill: "#edf5f7", stroke: "#536c77", width: 1.2});
      p.c(464.5, 155, 8, {fill: ["#efaa80", "#b9544b"], stroke: "#80534e", width: 1});
      p.l(465, 116, 465, 156, {stroke: "#a04a45", width: 4});
      for (let i = 0; i < 5; i++) p.l(473, 106 + i * 8, 479, 106 + i * 8, {stroke: "#5f7782", width: .8});
      p.bezier([[517, 171], [536, 157, 555, 152, 583, 161], [560, 175, 540, 181, 517, 171]], {fill: ["#c4ba79", "#948858"], stroke: "#80774d", width: 1, closed: true});
      for (let i = 0; i < 6; i++) {
        const x = 521 + i * 11, y = 156 - 4 * (i % 3);
        p.bezier([[x, 172], [x - 4, 164, x + 4, 159, x, y]], {stroke: "#f7f0d5", width: 1.2});
        p.oval(x + 1, y - 2, 3, 2, {fill: ["#efe1b9", "#a99365"], stroke: "#8a7750", width: .6});
      }
      for (const [x, y] of [[512, 139], [557, 138], [569, 144], [582, 137]]) p.oval(x, y, 4, 2, {fill: "#6b967a", stroke: "#4b765c", width: .6});
    }
  },
  {
    code: "2-02-02",
    title: "먹이 하나가 줄어들면 먹이그물은 어떻게 달라질까?",
    caption: "화살표는 먹이에서 그것을 먹는 생물로 향한다. 물벼룩이 줄면 잠자리 유충이 모기 유충을 먹는 경로가 남는다. 여러 먹이 경로는 한 종류의 감소가 주는 영향을 줄일 수 있다.",
    states: [
      {label: "먹이 두 가지", reduced: false},
      {label: "물벼룩 감소", reduced: true}
    ].map(({label, reduced}) => ({
      label,
      draw(p) {
        const center = (x, y, text, size = 20, color = "#253d4c") => p.t(x, y, text, {align: "center", size, color, bold: true});
        p.panel(22, 16, 596, 245, {fill: "#f1f8f8", stroke: "#839eaa", label: reduced ? "(나)" : "(가)"});
        const arrow = {stroke: "#356779", width: 2.2};
        const left = reduced ? {stroke: "#8c735c", width: 1.8, dash: [5, 4]} : arrow;
        p.a(285, 206, 213, 150, left);
        p.a(355, 206, 427, 150, arrow);
        p.a(205, 117, 272, 62, left);
        p.a(435, 117, 366, 62, arrow);
        if (reduced) center(506, 85, "먹이 경로 유지", 17);

        p.oval(319, 52, 52, 23, {fill: ["#edf7eb", "#d4e9d3"], stroke: "#7c9a82", width: 1});
        for (const [x, size] of [[295, 4], [302, 5], [310, 6], [320, 7], [331, 8], [342, 8]]) {
          p.oval(x, 51, size, 6, {fill: ["#a8ad73", "#777549"], stroke: "#555b42", width: .8});
        }
        for (const x of [327, 335, 343]) {
          p.poly([[x, 49], [x - 6, 43], [x - 13, 43]], {stroke: "#626a50", width: 1.1});
          p.poly([[x, 54], [x - 4, 59], [x - 12, 60]], {stroke: "#626a50", width: 1.1});
        }
        p.c(349, 51, 6, {fill: "#777f59", stroke: "#4d5640", width: 1});
        p.c(352, 47, 1.8, {fill: "#394537", stroke: false});
        center(320, 88, "잠자리 유충");

        p.oval(178, 136, 43, 24, {fill: reduced ? ["#f7f0df", "#e4dac0"] : ["#edf6fb", "#d6e9ef"], stroke: reduced ? "#a58d6b" : "#82a2b1", width: 1.1});
        p.bezier([[161, 134], [164, 117, 183, 121, 193, 128], [203, 145, 186, 156, 171, 151], [163, 147, 160, 139, 161, 134]], {fill: ["#dbe7ed", "#a0b4c3"], stroke: "#637b8e", width: 1.1, closed: true});
        p.bezier([[171, 143], [176, 139, 178, 128, 185, 128], [192, 131, 179, 145, 185, 148]], {stroke: "#75899f", width: 1});
        p.poly([[163, 134], [150, 126], [145, 128], [150, 126], [147, 122]], {stroke: "#5d7286", width: 1});
        p.c(166, 133, 2.4, {fill: "#283f50", stroke: false});
        center(178, 176, reduced ? "물벼룩 ↓" : "물벼룩");

        p.oval(462, 136, 43, 24, {fill: ["#f8f2e4", "#e7dbc0"], stroke: "#a29273", width: 1});
        p.bezier([[438, 140], [448, 146, 463, 151, 471, 142], [478, 137, 477, 128, 481, 125]], {stroke: "#645a42", width: 7});
        p.bezier([[438, 138], [448, 143, 463, 148, 471, 141], [476, 138, 476, 129, 481, 125]], {stroke: "#a99162", width: 4});
        for (const [x, y] of [[447, 144], [453, 146], [460, 147], [466, 145], [472, 140], [475, 134]]) p.l(x, y - 2, x + 1, y + 2, {stroke: "#695b41", width: .9});
        p.c(437, 139, 5, {fill: "#776440", stroke: "#584935", width: .8});
        p.l(480, 127, 484, 120, {stroke: "#584935", width: 1});
        center(462, 176, "모기 유충");

        p.oval(320, 220, 54, 18, {fill: ["#eef8e8", "#d9edc7"], stroke: "#8ca982", width: 1});
        for (let i = 0; i < 9; i++) {
          const x = 285 + 8.8 * i, y = 221 + 5 * Math.sin(i * .83);
          p.oval(x, y, 5.5, 3.4, {fill: ["#b1d27d", "#689654"], stroke: "#547d4d", width: .7});
        }
        center(320, 246, "물속 조류");
      }
    }))
  },
  {
    code: "2-03-01",
    title: "감염병 검사 두 가지가 찾는 표적",
    caption: "유전 물질 검사와 항원 검사는 서로 다른 표적을 찾는다. 그림은 각각의 가상 검사 결과다. 검출 또는 미검출이라는 결과는 검사가 찾는 물질과 검사 시점을 함께 고려해 해석한다.",
    draw(p) {
      const center = (x, y, text, size = 21, color = "#253d4c") => p.t(x, y, text, {align: "center", size, color, bold: true});
      const card = (x, label, title, target, result, ink, fill, stroke) => {
        p.panel(x, 27, 273, 220, {fill, stroke, label});
        center(x + 137, 56, title, 23, ink);
        center(x + 137, 84, target, 18, ink);
        p.oval(x + 137, 143, 66, 41, {fill: ["#ffffff", "#e8eff0"], stroke, width: 1.2});
        p.r(x + 42, 200, 190, 29, {fill: "#ffffff", stroke, width: 1});
        center(x + 137, 215, result, 19, ink);
      };
      card(32, "(가)", "유전 물질 검사", "표적 · 유전 물질", "가상 결과 · 검출", "#31546e", "#edf5f9", "#8aa5b5");
      card(335, "(나)", "항원 검사", "표적 · 특정 단백질", "가상 결과 · 미검출", "#685047", "#fcf5ee", "#b09783");
      const lanes = [[], []];
      for (let i = 0; i <= 40; i++) {
        const x = 123 + i * 2.2;
        const y = 143 + 16 * Math.sin(i * .22);
        lanes[0].push([x, y]);
        lanes[1].push([x, 286 - y]);
        if (i % 3 === 0) p.l(x, y, x, 286 - y, {stroke: "#88aebb", width: 1.15});
      }
      p.poly(lanes[0], {stroke: "#417fa9", width: 3});
      p.poly(lanes[1], {stroke: "#7a5991", width: 3});
      p.bezier([[427, 147], [423, 135, 435, 121, 444, 127], [453, 112, 469, 116, 473, 130], [484, 119, 498, 121, 503, 133], [516, 129, 522, 151, 512, 157], [513, 169, 492, 177, 485, 163], [472, 176, 456, 175, 451, 162], [440, 168, 428, 159, 427, 147]], {closed: true, fill: ["#ebbfab", "#af897e"], stroke: "#795d59", width: 1.2});
      p.bezier([[437, 146], [448, 156, 441, 133, 453, 134], [469, 134, 455, 157, 470, 158], [492, 156, 475, 137, 492, 135], [509, 138, 490, 149, 507, 150]], {stroke: "#805e76", width: 3.8});
      p.oval(456, 126, 7, 2, {fill: "#f6d6ca", stroke: false});
      p.oval(493, 127, 7, 2, {fill: "#f6d6ca", stroke: false});
    }
  }
]),
...([
  {
    code: '2-01-03',
    title: '아연 조각을 넣기 전과 반응한 뒤',
    caption: '아연은 전자 2개를 내놓고 Zn²⁺가 되며, Cu²⁺는 그 전자 2개를 받아 아연 표면에 구리로 석출된다. 입자와 금속 조각은 과정이 보이도록 단순화했다.',
    draw(p) {
      const outline='#496276', dark='#24354a', copper='#9f552c', blue='#22608e';
      p.panel(20,14,286,203,{fill:'#eef7fd',stroke:'#8caac1',label:'(가) 반응 전'});
      p.panel(334,14,286,203,{fill:'#f9f2e9',stroke:'#b8a68f',label:'(나) 반응한 뒤'});
      function vessel(x, after) {
        const water=after ? ['#f7fcfd','#e2eff2'] : ['#d4f1fc','#83c9eb'];
        p.oval(x+115,196,85,9,{stroke:false,fill:after?'#e6d9cc':'#d9e8f2'});
        p.poly([[x+48,69],[x+182,69],[x+171,178],[x+164,188],[x+67,188],[x+59,178]],{stroke:outline,fill:['#faffff','#dbeaf0'],closed:true,width:1.25});
        p.poly([[x+53,105],[x+177,105],[x+170,176],[x+163,184],[x+69,184],[x+62,176]],{stroke:false,fill:water,closed:true});
        p.oval(x+115,105,62,9,{stroke:'#70acc7',fill:water,width:.95});
        p.oval(x+115,69,67,12,{stroke:outline,fill:['#ffffff','#c8dfe6'],width:1.25});
        p.oval(x+115,69,61,8,{stroke:'#7997a6',fill:'#f4fcff',width:.9});
        p.l(x+63,84,x+71,174,{stroke:'#ffffff',width:2.3});
        p.poly([[x+92,58],[x+119,54],[x+141,163],[x+112,169]],{stroke:'#4d6373',fill:['#edf4f6','#899da9'],closed:true,width:1.25});
        p.poly([[x+119,54],[x+124,59],[x+146,162],[x+141,163]],{stroke:'#536c7b',fill:'#738d9d',closed:true,width:.85});
        p.l(x+97,66,x+115,160,{stroke:'#fbffff',width:1.35});
        if(after) {
          for(const [ox,y,r] of [[114,124,5],[120,133,6],[122,143,5],[128,149,6],[126,158,5],[134,159,5],[111,152,3.5],[118,162,3.8]]) {
            p.oval(x+ox,y,r,r*.8,{stroke:copper,fill:['#f7ba82','#bb6846'],width:.8});
          }
          p.l(x+138,148,x+195,120,{stroke:copper,width:1.1});
          p.t(x+221,112,'석출된 구리',{size:15,align:'center',bold:true,color:copper});
        } else {
          p.l(x+124,60,x+152,46,{stroke:outline,width:1});
          p.t(x+185,42,'아연 조각',{size:15,align:'center',bold:true});
        }
        const ion=after?'Zn²⁺':'Cu²⁺';
        for (const [dx,y] of [[83,145],[156,128],[158,164]]) {
          p.c(x+dx,y,11,{stroke:after?'#658592':blue,fill:after?['#f4fdfe','#c3e4ec']:['#e5f6ff','#a7d8f3'],width:1});
          p.t(x+dx,y,ion,{size:11.5,align:'center',bold:true,color:after?dark:blue});
        }
      }
      vessel(39,false);
      vessel(352,true);
      p.a(306,122,334,122,{stroke:dark,width:1.5});
      p.t(160,244,'Zn → Zn²⁺ + 2e⁻', {size:19,align:'center',bold:true,color:'#425e79'});
      p.t(480,244,'Cu²⁺ + 2e⁻ → Cu', {size:19,align:'center',bold:true,color:copper});
      p.t(160,266,'산화', {size:16,align:'center'});
      p.t(480,266,'환원', {size:16,align:'center'});
    },
  },
  {
    code: '2-01-04',
    title: '산과 염기가 반응할 때 생기는 물과 남는 이온',
    caption: '처음 수소 이온은 네 개로 고정했다. H⁺와 OH⁻가 하나씩 반응해 물 하나가 새로 생기며, 짝이 없는 이온은 남는다. 원래 있던 물과 반응에 참여하지 않는 이온은 생략했다.',
    states: [2,4,6].map(base => ({
      label: {2:'OH⁻ 2개 넣기',4:'OH⁻ 4개 넣기',6:'OH⁻ 6개 넣기'}[base],
      draw(p) {
        const dark='#24354a', red='#9b3553', blue='#245f88', pair=Math.min(4,base);
        const extra = base<4?'H⁺':base>4?'OH⁻':'';
        p.panel(20,14,286,219,{fill:'#f9f2f7',stroke:'#ae9aaf',label:'(가) 반응하기 전'});
        p.panel(334,14,286,219,{fill:'#edf7fb',stroke:'#98b7c1',label:'(나) 반응한 뒤'});
        for (const x of [39,353]) {
          p.bezier([[x,82],[x+5,128,x+8,181,x+16,204],[x+21,213,x+32,215,x+47,215],[x+113,215,x+133,215,x+205,215],[x+223,215,x+237,210,x+239,199],[x+246,171,x+250,121,x+252,82]],{stroke:'#82a3b7',width:1.2,fill:['#f4fcff','#d8eff7'],closed:true});
          p.oval(x+126,82,126,12,{stroke:'#82a3b7',fill:['#fcffff','#e6f5fa'],width:1.1});
          p.l(x+11,99,x+21,190,{stroke:'#ffffff',width:2.4});
        }
        const ion = (x,y,kind) => {
          const isH = kind==='H⁺',ink=isH?red:blue;
          p.c(x,y,14,{stroke:ink,fill:isH?['#ffeef8','#f1c8db']:['#effaff','#bddde9'],width:1.15});
          p.oval(x-3,y-4,3.4,2.2,{stroke:false,fill:isH?'#fff9fc':'#fbffff'});
          p.t(x,y+1,kind,{size:13,align:'center',bold:true,color:ink});
        };
        p.t(165,55,'수소 이온 4개', {size:16,align:'center',bold:true,color:red});
        for(let i=0;i<4;i++)ion(92+i*49,112,'H⁺');
        p.t(165,151,`넣은 수산화 이온 ${base}개`, {size:16,align:'center',bold:true,color:blue});
        for(let i=0;i<base;i++)ion(165+(i-(base-1)/2)*34,187,'OH⁻');
        p.t(479,55,`새로 생긴 물 ${pair}개`, {size:16,align:'center',bold:true});
        for(let i=0;i<pair;i++) {
          const x=479+(i-(pair-1)/2)*49,y=112;
          p.c(x-10,y-8,7.5,{stroke:'#6a87a0',fill:['#ffffff','#c2deec'],width:1.05});
          p.c(x+10,y-8,7.5,{stroke:'#6a87a0',fill:['#ffffff','#c2deec'],width:1.05});
          p.c(x,y+1,12,{stroke:'#a65053',fill:['#fff0ee','#ebafb0'],width:1.15});
          p.t(x,y+1,'O',{size:13,align:'center',bold:true,color:'#9b4446'});
        }
        p.t(479,153,extra?`남은 이온 ${extra} 2개`:'남은 H⁺와 OH⁻ 없음', {size:16,align:'center',bold:true,color:extra==='H⁺'?red:extra==='OH⁻'?blue:dark});
        if(extra) for(const x of [454,504])ion(x,187,extra);
        p.a(306,123,334,123,{stroke:dark,width:1.45});
        p.t(320,255,'H⁺ + OH⁻ → H₂O', {size:20,align:'center',bold:true});
      },
    })),
  },
  {
    code: '2-03-02',
    title: '센서가 보지 못한 조건에서 예측하기',
    caption: '온도 센서와 전력계가 모은 예시 자료다. 인공지능이 학습한 범위는 18~26 °C이므로, 이 범위 밖인 34 °C의 예측은 추가 측정으로 확인해야 한다.',
    draw(p) {
      const blue='#285d8c', green='#477d6b', dark='#26384c', red='#9d412d';
      p.panel(20,14,258,237,{fill:'#eff5fc',stroke:'#98aec7',label:'(가) 측정과 기록'});
      p.panel(300,14,320,237,{fill:'#f4f8f1',stroke:'#9eaf9b',label:'(나) 학습한 구간과 새 조건'});
      // 실내 온도 센서와 자료 저장 장치.
      p.poly([[35,180],[92,153],[248,153],[261,183],[104,201]],{stroke:'#92a9bc',fill:['#e7edf6','#c7d6e7'],closed:true,width:1});
      p.poly([[43,83],[95,65],[95,153],[43,178]],{stroke:'#93aabd',fill:['#f4faff','#dce7f2'],closed:true,width:1});
      p.r(55,89,24,40,{stroke:'#718caa',fill:['#e4f6fc','#a6cce2'],width:1});
      p.l(66,90,66,127,{stroke:'#7da2ba',width:.8});
      p.r(110,83,49,65,{stroke:'#5f7c8a',fill:['#ffffff','#cfe1ea'],width:1.25});
      p.r(116,92,37,22,{stroke:'#7b98aa',fill:['#eaf8f8','#bbdfdd'],width:.95});
      p.t(134,103,'22°',{size:15,align:'center',bold:true,color:'#285c68'});
      p.oval(135,134,7,3,{stroke:'#6e8c9c',fill:['#faffff','#ccdde7'],width:.9});
      p.a(167,117,193,117,{stroke:blue,width:1.4,dash:[4,3]});
      p.r(198,101,49,47,{stroke:false,fill:['#dfeafb','#b5c9e5']});
      p.oval(222.5,148,24.5,8,{stroke:'#547096',fill:['#dfeafb','#b5c9e5'],width:1.15});
      p.r(198,102,49,43,{stroke:false,fill:['#dfeafb','#b5c9e5']});
      p.l(198,102,198,148,{stroke:'#547096',width:1.15});
      p.l(247,102,247,148,{stroke:'#547096',width:1.15});
      p.oval(222.5,101,24.5,8,{stroke:'#547096',fill:['#f4f9ff','#c7daf2'],width:1.15});
      p.bezier([[198,125],[210,132,232,133,247,125]],{stroke:'#7893b6',width:1.05});
      p.t(135,218,'온도 센서',{size:16,align:'center',bold:true});
      p.t(222,218,'관측 기록',{size:16,align:'center',bold:true});
      const x=t=>349+(t-16)*11.2, y=v=>207-v*2.56;
      p.r(x(18),58,x(26)-x(18),149,{stroke:false,fill:['#e0f0e9','#c8e7d7']});
      p.a(348,207,586,207,{stroke:dark,width:1.4});
      p.a(348,207,348,65,{stroke:dark,width:1.4});
      p.t(365,59,'냉방 전력(상댓값)',{size:15,bold:true});
      p.t(591,242,'온도(°C)',{size:15,align:'right'});
      for(const t of [18,26,34]) {
        p.l(x(t),203,x(t),211,{stroke:dark,width:1});
        p.t(x(t),224,String(t),{size:15,align:'center'});
      }
      for(const [t,v] of [[18,11],[19,15],[20,13],[22,20],[23,26],[24,24],[25,33],[26,31]])p.c(x(t),y(v),4,{stroke:green,fill:'#8bbba6',width:1.2});
      p.l(x(18),y(10),x(26),y(32),{stroke:green,width:1.6});
      p.l(x(26),y(32),x(34),y(52),{stroke:red,width:1.5,dash:[5,4]});
      p.l(x(34),y(52),x(34),204,{stroke:red,width:1.1,dash:[4,4]});
      p.c(x(34),y(52),6,{stroke:red,fill:'#fff4e9',width:1.3});
      p.t(x(34)+13,y(52)-1,'?',{size:19,bold:true,color:red});
      p.t(x(22.5),196,'학습 범위',{size:14,align:'center',color:'#365f50',bold:true});
    },
  },
  {
    code: '2-03-03',
    title: '빛을 측정해 조명을 켜는 자동 조절',
    caption: '센서가 밝기를 재고 측정값을 제어기에 전달한다. 제어기는 기준보다 어두우면 조명을 켜며, 바뀐 밝기는 다음 측정값에 반영된다.',
    draw(p) {
      const dark='#2a3e56', blue='#28638f', amber='#99642e';
      p.panel(20,14,286,226,{fill:'#edf4fc',stroke:'#9baec4',label:'(가) 밝기 측정과 신호 전달'});
      p.panel(334,14,286,226,{fill:'#fbf4e6',stroke:'#b9a78b',label:'(나) 조명 켜기'});
      p.oval(89,174,37,8,{stroke:false,fill:'#dce8f1'});
      p.oval(221,174,44,8,{stroke:false,fill:'#dce8f1'});
      p.poly([[57,104],[69,91],[125,91],[115,104]],{stroke:'#6d8ca3',fill:['#ffffff','#d6e4ee'],width:1.1,closed:true});
      p.r(57,104,58,59,{stroke:'#6d8ca3',fill:['#f5faff','#bdd5e6'],width:1.2});
      p.poly([[115,104],[125,91],[125,150],[115,163]],{stroke:'#6d8ca3',fill:'#a9c3d8',width:1.05,closed:true});
      p.oval(84,130,13,12,{stroke:'#395b77',fill:['#84b9d4','#3b6380'],width:1.2});
      p.oval(80,125,4,3,{stroke:false,fill:'#c4e7f3'});
      p.a(133,131,169,131,{stroke:blue,width:1.55,dash:[4,3]});
      p.bezier([[137,113],[144,105,156,105,164,113]],{stroke:blue,width:1.3});
      p.bezier([[141,116],[146,113,155,113,160,116]],{stroke:blue,width:1.3});
      p.r(179,91,84,71,{stroke:'#597891',fill:['#f2f8fb','#b2cbdf'],width:1.2});
      p.r(187,100,68,28,{stroke:'#637e96',fill:['#eaf8f5','#b5d8cb'],width:.9});
      p.t(221,115,'기준 비교',{size:14,align:'center',bold:true,color:'#285746'});
      for(const x of [201,221,241])p.c(x,145,3.2,{stroke:'#577189',fill:'#e3edf2',width:.9});
      p.t(87,199,'빛 센서',{size:17,align:'center',bold:true});
      p.t(221,199,'제어기',{size:17,align:'center',bold:true});
      p.a(303,125,337,125,{stroke:dark,width:1.55});
      const roof=63,floor=182;
      p.l(380,roof,579,roof,{stroke:'#aaa293',width:1.2});
      p.l(479,roof,479,93,{stroke:'#6a6558',width:1.45});
      p.poly([[445,111],[513,111],[573,floor],[385,floor]],{stroke:false,fill:['#fff1b7','#f8edc9'],closed:true});
      p.poly([[441,106],[459,91],[499,91],[517,106],[517,113],[441,113]],{stroke:'#8a704d',fill:['#f8e6b9','#d7b775'],width:1.3,closed:true});
      p.oval(479,113,36,6,{stroke:'#986c36',fill:['#fff9dc','#f4cf6f'],width:1});
      p.oval(479,184,91,9,{stroke:'#ccb991',fill:['#f5e6c7','#ebd5a0'],width:.9});
      p.t(479,209,'조명 켜짐',{size:17,align:'center',color:amber,bold:true});
      p.a(475,247,94,247,{stroke:'#5b7e90',width:1.2,dash:[5,4]});
      p.t(287,266,'바뀐 밝기를 다시 측정함',{size:16,align:'center',color:blue,bold:true});
    },
  },
  {
    code: '2-03-04',
    title: '교실 인원 센서를 도입할 때 살펴볼 두 기준',
    caption: '측정이 맞은 횟수는 시험 자료로 비교할 수 있다. 인원 합계만 보관할지, 얼마나 오래 보관할지는 개인정보 보호와 사용 목적을 함께 고려해 결정한다. 그림의 시험 결과는 가상 자료다.',
    draw(p) {
      const dark='#26384b', blue='#285d8c', green='#456f62', gold='#8c5a32';
      p.panel(20,14,286,239,{fill:'#edf5fe',stroke:'#91acca',label:'(가) 시험 자료로 확인'});
      p.panel(334,14,286,239,{fill:'#fbf3e9',stroke:'#bfa78f',label:'(나) 보관 방식을 결정'});
      p.t(162,57,'같은 센서를 밝기만 바꿔 시험',{size:15,align:'center'});
      p.r(58,95,48,77,{stroke:'#6b819a',fill:['#fafcff','#d0dff0'],width:1.2});
      p.r(68,84,28,16,{stroke:'#647c96',fill:['#f7fbfd','#bccfe2'],width:1.05});
      p.c(82,122,11,{stroke:'#4d7290',fill:['#a5d0e8','#456f92'],width:1.2});
      p.c(79,118,3.4,{stroke:false,fill:'#daeff9'});
      p.t(82,190,'인원 센서',{size:15,align:'center',bold:true});
      const bar=(y,amount,label,paint)=>{
        p.t(146,y-15,label,{size:16});
        p.r(145,y,123,13,{stroke:'#9fb2c4',fill:'#f8fbfd',width:1});
        p.r(145,y,123*amount/20,13,{stroke:false,fill:paint,width:1});
        p.t(271,y+6,`${amount}/20`,{size:15,align:'right',bold:true,color:dark});
      };
      bar(109,20,'밝은 교실',['#acd5e8','#7eb8d3']);
      bar(161,18,'어두운 교실',['#c8e4db','#81af9f']);
      p.t(166,228,'측정이 일치한 횟수 · 가상 자료',{size:15,align:'center',color:blue});
      p.poly([[378,192],[406,174],[558,174],[579,193],[408,209]],{stroke:'#beaa91',fill:['#f7efdf','#ead8bb'],closed:true,width:.95});
      p.r(392,108,82,85,{stroke:'#958368',fill:['#fffdf7','#eadbc2'],width:1.2});
      p.r(399,99,82,84,{stroke:'#94846b',fill:['#fdfbf1','#e6d6bc'],width:1.2});
      p.r(406,90,82,84,{stroke:'#8f7e63',fill:['#fffef8','#ece1cb'],width:1.2});
      p.t(447,111,'구역 A',{size:16,align:'center',color:gold,bold:true});
      p.l(422,127,474,127,{stroke:'#c6b8a0',width:1});
      p.t(447,144,'인원 합계',{size:15,align:'center'});
      p.bezier([[540,88],[550,94,560,98,571,100],[570,132,559,148,540,157],[521,148,510,132,509,100],[520,98,530,94,540,88]],{closed:true,stroke:green,fill:['#ebf5ea','#a8c9bb'],width:1.3});
      p.r(529,119,22,20,{stroke:'#507463',fill:['#f6fcf6','#c2dbc9'],width:1.2});
      p.bezier([[532,119],[531,107,549,107,548,119]],{stroke:'#507463',width:1.7});
      p.c(540,128,2.1,{stroke:false,fill:'#507463'});
      p.t(478,228,'무엇을 얼마나 오래 보관할까?',{size:16,align:'center',color:gold,bold:true});
    },
  },
]),
...([
  {
    code: '2-01-05',
    title: '발열 반응과 흡열 반응의 에너지 수준',
    caption: '같은 에너지 눈금으로 비교했다. 생성물의 에너지가 낮으면 주위로 에너지를 방출하고, 높으면 주위에서 에너지를 흡수한다.',
    draw(p) {
      const ink = '#334555';
      for (const [i, exothermic] of [true, false].entries()) {
        const x = 15 + i * 308;
        const color = exothermic ? '#9c4138' : '#3b668b';
        const start = exothermic ? 117 : 174;
        const end = exothermic ? 174 : 117;
        p.panel(x, 15, 294, 248, { fill: exothermic ? ['#fffcf6','#f5e7df'] : ['#f9fcff','#e3edf5'], stroke: '#929ea7', label: exothermic ? '(가)' : '(나)' });
        p.t(x + 147, 37, exothermic ? '발열 반응' : '흡열 반응', { align: 'center', size: 24, bold: true, color });
        p.r(x + 51, 70, 203, 131, { fill: ['#ffffff','#f8fafb'], stroke: null });
        p.a(x + 49, 202, x + 49, 61, { stroke: ink, width: 1.5 });
        p.a(x + 49, 202, x + 266, 202, { stroke: ink, width: 1.5 });
        p.t(x + 50, 55, '에너지', { size: 15 });
        p.t(x + 261, 218, '반응 진행', { align: 'right', size: 16 });
        for (const y of [117, 174]) p.l(x + 50, y, x + 257, y, { stroke: '#a3adb5', dash: [4, 4], width: 1 });
        p.l(x + 65, start, x + 119, start, { stroke: color, width: 2.8 });
        p.bezier([[x + 119, start], [x + 132, start, x + 136, 87, x + 153, 87], [x + 169, 87, x + 172, end, x + 189, end]], { stroke: color, width: 2.8 });
        p.l(x + 189, end, x + 227, end, { stroke: color, width: 2.8 });
        p.t(x + 91, start + 16, '반응물', { align: 'center', size: 17 });
        p.t(x + 208, end + 16, '생성물', { align: 'center', size: 17 });
        p.a(x + 244, start, x + 244, end, { stroke: color, width: 2.3 });
        p.t(x + 147, 244, exothermic ? '에너지를 방출함' : '에너지를 흡수함', { align: 'center', size: 20, bold: true, color });
      }
    }
  },
  {
    code: '2-02-03',
    title: '태평양 수온약층, 온실 효과, 사막화',
    caption: '적도 태평양의 해수 흐름, 대기와 지표의 에너지 이동, 건조 지역의 토양 변화를 각각 비교한다.',
    states: [
      ...[
        ['평상시', '(가)', 202, 157, 2, 131, '동쪽에서는 찬물이 올라온다. 따뜻한 상층수는 서쪽에 더 두껍다.'],
        ['엘니뇨', '(나)', 181, 188, 1, 403, '무역풍과 동쪽의 용승이 약해지고, 동쪽 수온약층이 평년보다 깊어진다.'],
        ['라니냐', '(다)', 217, 135, 3, 109, '무역풍과 동쪽의 용승이 강해지고, 동쪽 수온약층이 평년보다 얕아진다.']
      ].map(([label, letter, west, east, wind, clouds, caption]) => ({
        label,
        caption,
        draw(p) {
          p.panel(15, 13, 610, 250, { fill: ['#fafcfd','#edf3f2'], stroke: '#92a2a7', label: letter });
          p.t(320, 34, `${label}의 적도 태평양`, { align: 'center', size: 23, bold: true });
          p.t(86, 54, '서태평양', { size: 17, bold: true });
          p.t(552, 54, '동태평양', { size: 17, align: 'right', bold: true });
          p.r(59, 63, 523, 49, { fill: ['#e5f2f4','#f3f8f9'], stroke: null });
          p.r(59, 111, 523, 114, { fill: ['#9fc4da','#4d86ac'], stroke: null });
          p.bezier([[59, 111], [233, 111, 407, 111, 582, 111], [582, 120, 582, east - 8, 582, east], [430, east, 224, west, 59, west], [59, 185, 59, 126, 59, 111]], { fill: ['#f4ddaa','#d48d6a'], stroke: null, closed: true });
          p.bezier([[59, west], [224, west, 430, east, 582, east]], { stroke: '#344d62', width: 1.7 });
          p.l(60, 111, 582, 111, { stroke: '#607a8a', width: 1.3 });
          p.l(482, 157, 578, 157, { stroke: '#f7f7f5', dash: [4, 4], width: 1.5 });
          p.poly([[49, 89], [62, 92], [78, 119], [63, 176], [60, 224], [49, 224]], { fill: ['#bfb67f','#82734f'], stroke: '#7d7b62', width: 1, closed: true });
          p.poly([[590, 80], [574, 88], [563, 110], [580, 184], [582, 224], [590, 224]], { fill: ['#cbbb86','#847451'], stroke: '#7d7b62', width: 1, closed: true });
          for (const [offset, y, rx, ry] of [[-20, 81, 17, 8], [0, 73, 19, 11], [18, 81, 16, 8]]) {
            p.oval(clouds + offset, y, rx, ry, { fill: ['#ffffff','#b9c7d1'], stroke: '#879aa9', width: 0.7 });
          }
          for (const offset of [-15, -5, 5, 15]) p.l(clouds + offset, 93, clouds + offset - 3, 103, { stroke: '#4c81a1', width: 1.4 });
          p.t(326, 73, '무역풍', { align: 'center', size: 16, color: '#314b5d', bold: true });
          for (let i = 0; i < wind; i++) p.a(492 - i * 91, 91, 438 - i * 91, 91, { stroke: '#4a6173', width: 1.5 + wind * 0.52 });
          for (let i = 0; i < wind; i++) p.a(544 - i * 24, 213, 544 - i * 24, Math.max(119, east - 16), { stroke: '#214b6b', width: 1.4 + wind * 0.52 });
          p.t(101, 135, '따뜻한 상층수', { size: 17, bold: true, color: '#6c3c2b' });
          p.t(317, 215, '찬 심층수', { align: 'center', size: 17, color: '#163b57', bold: true });
          p.t(532 - (wind - 1) * 24, 208, '용승', { align: 'right', size: 16, bold: true, color: '#173d5b' });
          p.t(320, 244, '실선은 수온약층 · 동쪽의 흰 점선은 평년 기준', { align: 'center', size: 17 });
        }
      })),
      {
        label: '온실 효과',
        caption: '지표가 내보낸 적외선 일부는 대기를 통과하고 일부는 온실 기체가 흡수한다. 대기가 적외선을 위아래로 방출해 에너지 일부가 지표로 향한다.',
        draw(p) {
          const warm = '#a2493b';
          p.panel(15, 13, 293, 250, { fill: ['#f8fcfc','#e5eef1'], stroke: '#91a2ad', label: '(가)' });
          p.panel(322, 13, 303, 250, { fill: ['#f9fcfc','#ece7ef'], stroke: '#91a2ad', label: '(나)' });
          p.t(162, 35, '태양 복사의 유입', { align: 'center', size: 21, bold: true });
          p.t(476, 35, '적외선의 흡수와 방출', { align: 'center', size: 21, bold: true });
          p.c(88, 91, 28, { fill: ['#fff7bf','#e3af58'], stroke: '#b68d50', width: 1.2 });
          for (let i = 0; i < 10; i++) {
            const theta = i * Math.PI / 5;
            p.l(88 + 34 * Math.cos(theta), 91 + 34 * Math.sin(theta), 88 + 40 * Math.cos(theta), 91 + 40 * Math.sin(theta), { stroke: '#ba935a', width: 1.2 });
          }
          p.a(110, 125, 185, 205, { stroke: '#aa6a2f', width: 4 });
          p.t(188, 141, '태양 복사', { size: 18, color: '#7c4d22' });
          for (const x of [31, 338]) {
            p.bezier([[x, 228], [x + 54, 214, x + 118, 205, x + 167, 213], [x + 203, 218, x + 234, 213, x + 257, 218], [x + 257, 229, x + 257, 240, x + 257, 247], [x + 169, 247, x + 88, 247, x, 247]], { fill: ['#c7d8ab','#91a784'], stroke: '#899d81', width: 1, closed: true });
            p.t(x + 128, 235, '지표', { align: 'center', size: 17, bold: true });
          }
          p.r(405, 102, 175, 37, { fill: ['#f9e4dc','#dabbc2'], stroke: '#ab969f', width: 1 });
          p.t(493, 121, '온실 기체', { align: 'center', size: 18, bold: true });
          p.a(423, 206, 438, 140, { stroke: warm, width: 3 });
          p.a(461, 101, 461, 64, { stroke: warm, width: 3 });
          p.a(542, 140, 556, 208, { stroke: warm, width: 3 });
          p.a(371, 209, 371, 70, { stroke: '#a97067', dash: [5, 4], width: 2.4 });
          p.t(389, 76, '일부 통과', { size: 15, color: warm });
          p.t(481, 70, '우주 쪽', { size: 16, color: warm });
          p.t(514, 180, '지표 쪽', { align: 'right', size: 16, color: warm });
          p.t(431, 190, '적외선', { size: 16, color: warm });
        }
      },
      {
        label: '사막화',
        caption: '건조 지역에서 가뭄이나 과도한 방목으로 식생이 줄면 빗물과 바람에 흙이 더 쉽게 유실된다. 표토가 줄면 식생이 회복되기 어려워진다.',
        draw(p) {
          for (const [i, early] of [true, false].entries()) {
            const x = 15 + i * 308;
            p.panel(x, 13, 294, 250, { fill: early ? ['#f3f8f0','#e2ebda'] : ['#fff7eb','#f0deca'], stroke: '#a29582', label: early ? '(가)' : '(나)' });
            p.t(x + 147, 39, early ? '식생이 남아 있는 사면' : '식생이 줄어든 사면', { align: 'center', size: 21, bold: true });
            p.poly([[x + 31, 113], [x + 77, 101], [x + 132, 110], [x + 188, 132], [x + 264, 141], [x + 264, 199], [x + 31, 199]], { fill: early ? ['#b7966e','#7c6041'] : ['#dfbd8b','#b4885c'], stroke: '#886b52', width: 1.3, closed: true });
            p.poly([[x + 31, 113], [x + 77, 101], [x + 132, 110], [x + 188, 132], [x + 264, 141], [x + 264, 151], [x + 188, 143], [x + 132, 121], [x + 77, 113], [x + 31, 125]], { fill: early ? ['#778d53','#53653c'] : ['#b98b59','#ab7750'], stroke: null, closed: true });
            for (const [dx, y] of early ? [[61, 105], [100, 105], [139, 113], [180, 128], [225, 136]] : [[62, 105], [207, 134]]) {
              p.l(x + dx, y + 11, x + dx, y - 23, { stroke: '#526847', width: 2 });
              p.oval(x + dx - 7, y - 12, 8, 4, { fill: ['#b8c88a','#6f8c52'], stroke: '#607344', width: 0.8 });
              p.oval(x + dx + 7, y - 18, 8, 4, { fill: ['#c0cd93','#759353'], stroke: '#607344', width: 0.8 });
            }
            if (!early) {
              for (const [dx, y] of [[97, 107], [151, 116], [246, 140]]) p.poly([[x + dx, y], [x + dx + 8, y + 14], [x + dx + 4, y + 20], [x + dx + 12, y + 26]], { stroke: '#875f40', width: 1.7 });
              p.a(x + 119, 91, x + 174, 111, { stroke: '#4e7895', width: 2.7 });
              p.a(x + 184, 111, x + 248, 128, { stroke: '#4e7895', width: 2.7 });
            }
            p.t(x + 147, 227, early ? '뿌리가 흙을 잡아 줌' : '물이 흙을 더 쉽게 쓸어 감', { align: 'center', size: 19, bold: true });
          }
        }
      }
    ]
  },
  {
    code: '2-02-04',
    title: '태양 중심부의 수소 핵융합',
    caption: '태양 중심부에서 여러 단계를 거쳐 수소 원자핵 4개로부터 헬륨 원자핵 1개가 만들어진다. 다른 입자도 나오며 줄어든 질량에 해당하는 에너지가 방출된다.',
    draw(p) {
      p.panel(15, 13, 213, 249, { fill: ['#fffaf0','#f3e4ce'], stroke: '#a79c89', label: '(가)' });
      p.panel(239, 13, 386, 249, { fill: ['#fbfcfe','#e8eef4'], stroke: '#93a0ae', label: '(나)' });
      p.t(121, 37, '태양의 단면', { align: 'center', size: 22, bold: true });
      p.t(432, 37, '중심부의 핵융합', { align: 'center', size: 22, bold: true });
      for (let i = 0; i < 20; i++) {
        const angle = i * Math.PI / 10;
        p.l(121 + 72 * Math.cos(angle), 132 + 72 * Math.sin(angle), 121 + 81 * Math.cos(angle), 132 + 81 * Math.sin(angle), { stroke: '#c69255', width: 1.4 });
      }
      p.c(121, 132, 66, { fill: ['#f9e5a3','#dc934e'], stroke: '#ad7548', width: 1.7 });
      p.c(121, 132, 48, { fill: ['#f8d8a4','#d97e55'], stroke: '#b67553', width: 1.2 });
      p.c(121, 132, 23, { fill: ['#ffeabc','#eaa66c'], stroke: '#a95141', width: 1.8 });
      p.l(121, 155, 121, 215, { stroke: '#a25c49', width: 1.5 });
      p.t(121, 233, '핵융합이 일어나는 곳', { align: 'center', size: 17, bold: true, color: '#814734' });
      for (const [x, y] of [[298, 105], [343, 105], [298, 150], [343, 150]]) {
        p.c(x, y, 15, { fill: ['#f9dabf','#b96b59'], stroke: '#926152', width: 1.2 });
        p.t(x, y - 1, 'p', { align: 'center', size: 19, bold: true });
      }
      p.a(381, 128, 459, 128, { stroke: '#4d6175', width: 2.6 });
      for (const [x, y, proton] of [[501, 110, true], [524, 111, false], [503, 134, false], [527, 137, true]]) {
        p.c(x, y, 16, { fill: proton ? ['#f9dabf','#b96b59'] : ['#d8e9f6','#7393ad'], stroke: proton ? '#926152' : '#647e91', width: 1.2 });
        p.t(x, y - 1, proton ? 'p' : 'n', { align: 'center', size: 18, bold: true });
      }
      p.t(322, 189, '수소 원자핵 4개', { align: 'center', size: 20 });
      p.t(514, 189, '헬륨 원자핵 1개', { align: 'center', size: 20 });
      p.t(509, 220, '+ 다른 입자와 에너지', { align: 'center', size: 18, color: '#814734', bold: true });
      p.t(426, 244, 'p 양성자  ·  n 중성자', { align: 'center', size: 16 });
    }
  },
  {
    code: '2-02-05',
    title: '자석의 움직임과 유도 전류',
    caption: '같은 자석을 같은 위치에서 움직이는 순간을 비교했다. 자석이 다가갈 때와 멀어질 때 코일을 지나는 자기 선속의 변화 방향이 반대라서 유도 전류 방향도 반대다.',
    states: [
      ['다가감', '(가)', 1, '코일의 자석 쪽이 N극처럼 작용'],
      ['멈춤', '(나)', 0, '자기 선속이 일정해서 유도 전류가 0'],
      ['멀어짐', '(다)', -1, '코일의 자석 쪽이 S극처럼 작용']
    ].map(([label, letter, direction, explanation]) => ({
      label,
      draw(p) {
        const ink = '#374e62';
        p.panel(15, 13, 610, 250, { fill: ['#fcfaf6','#edf1f3'], stroke: '#929fa7', label: letter });
        p.t(320, 36, `자석이 ${label === '다가감' ? '다가갈' : label === '멈춤' ? '멈췄을' : '멀어질'} 때`, { align: 'center', size: 24, bold: true });
        p.poly([[322, 170], [322, 207], [462, 207]], { stroke: ink, width: 2.4 });
        p.poly([[384, 172], [553, 172], [553, 207], [537, 207]], { stroke: ink, width: 2.4 });
        p.r(84, 105, 82, 56, { fill: ['#c4dbea','#6a95b5'], stroke: '#597a92', width: 1.5 });
        p.r(166, 105, 82, 56, { fill: ['#f4c1b0','#b36659'], stroke: '#a2685a', width: 1.5 });
        p.poly([[84, 105], [106, 94], [188, 94], [166, 105]], { fill: '#d8e7ef', stroke: '#7893a6', width: 1, closed: true });
        p.poly([[166, 105], [188, 94], [270, 94], [248, 105]], { fill: '#f8d9c8', stroke: '#ba897b', width: 1, closed: true });
        p.poly([[248, 105], [270, 94], [270, 146], [248, 161]], { fill: '#ab6155', stroke: '#925a51', width: 1, closed: true });
        p.t(124, 134, 'S', { align: 'center', size: 28, bold: true });
        p.t(206, 134, 'N', { align: 'center', size: 28, bold: true });
        if (direction) p.a(177 - direction * 35, 75, 177 + direction * 35, 75, { stroke: '#455c75', width: 2.5 });
        else p.t(177, 73, '정지', { align: 'center', size: 19 });
        for (let i = 5; i >= 0; i--) p.oval(319 + i * 13, 134, 11, 39, { stroke: '#9c674c', width: 3 });
        p.t(354, 80, '코일', { align: 'center', size: 21, bold: true });
        p.r(450, 90, 99, 111, { fill: ['#eef1f4','#b4c3d0'], stroke: '#637482', width: 1.7 });
        p.r(459, 99, 81, 65, { fill: ['#ffffff','#e7ecf0'], stroke: '#8695a3', width: 1.2 });
        p.bezier([[467, 129], [482, 110, 516, 110, 532, 129]], { stroke: '#677c90', width: 1.6 });
        p.t(499, 109, '0', { align: 'center', size: 15 });
        p.l(499, 153, 499 - direction * 23, direction ? 123 : 117, { stroke: '#a2493b', width: 2.7 });
        p.c(499, 153, 3, { fill: '#384d60', stroke: null });
        p.t(499, 181, '검류계', { align: 'center', size: 17, bold: true });
        p.l(462, 199, 462, 207, { stroke: ink, width: 2.4 });
        p.l(537, 199, 537, 207, { stroke: ink, width: 2.4 });
        p.t(320, 244, explanation, { align: 'center', size: 20, bold: true });
      }
    }))
  },
  {
    code: '2-02-06',
    title: '태양 전지의 에너지 효율',
    caption: '입사한 빛이 두 모형에 똑같이 100 J 들어온다. 얻는 전기 에너지를 들어온 빛 에너지로 나누어 효율을 비교한다. 전체 에너지는 보존된다.',
    states: [[20, '(가) 효율 20%'], [30, '(나) 효율 30%']].map(([electric, label]) => ({
      label,
      draw(p) {
        const unused = 100 - electric;
        const letter = electric === 20 ? '(가)' : '(나)';
        p.panel(15, 13, 610, 250, { fill: ['#f7fbf8','#e6ebdf'], stroke: '#91a193', label: letter });
        p.t(320, 36, `태양 전지 · 효율 ${electric}%`, { align: 'center', size: 23, bold: true });
        p.c(108, 103, 33, { fill: ['#fff5bb','#e8b963'], stroke: '#b99451', width: 1.5 });
        for (let i = 0; i < 12; i++) {
          const angle = i * Math.PI / 6;
          p.l(108 + 40 * Math.cos(angle), 103 + 40 * Math.sin(angle), 108 + 46 * Math.cos(angle), 103 + 46 * Math.sin(angle), { stroke: '#b99451', width: 1.5 });
        }
        p.t(108, 168, '입사한 빛 100 J', { align: 'center', size: 19, bold: true });
        p.a(153, 106, 205, 123, { stroke: '#ab7d3a', width: 3 });
        p.l(261, 146, 245, 182, { stroke: '#697579', width: 5 });
        p.l(332, 146, 321, 185, { stroke: '#697579', width: 5 });
        const corner = [[232, 82], [373, 104], [342, 172], [201, 150]];
        p.poly(corner, { fill: ['#91acc2','#4c6785'], stroke: '#3e576e', width: 2.4, closed: true });
        for (const t of [0.2, 0.4, 0.6, 0.8]) p.l(232 + 141 * t, 82 + 22 * t, 201 + 141 * t, 150 + 22 * t, { stroke: '#d5e2ea', width: 1.2 });
        for (const t of [0.25, 0.5, 0.75]) p.l(232 - 31 * t, 82 + 68 * t, 373 - 31 * t, 104 + 68 * t, { stroke: '#d5e2ea', width: 1.2 });
        p.a(377, 117, 456, 93, { stroke: '#3b6788', width: 2.6 });
        p.a(371, 146, 456, 162, { stroke: '#9b7353', width: 2.6 });
        p.t(464, 85, '전기 에너지', { size: 19, color: '#315675' });
        p.t(464, 111, `${electric} J`, { size: 23, color: '#315675', bold: true });
        p.t(464, 149, '열·반사 등', { size: 19, color: '#7f593c' });
        p.t(464, 175, `${unused} J`, { size: 23, color: '#7f593c', bold: true });
        p.r(73, 202, 494, 18, { fill: ['#e9d2b8','#c6a07c'], stroke: '#78847d', width: 1.2 });
        p.r(73, 202, 4.94 * electric, 18, { fill: ['#96b9d3','#4d789b'], stroke: null });
        p.t(320, 242, `효율 = ${electric} J ÷ 100 J = ${electric}%`, { align: 'center', size: 21, bold: true });
      }
    }))
  }
])
]);

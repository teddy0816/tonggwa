// 개념 사전 · 화학
// 항목 하나 = 개념 하나. id는 영문 소문자와 - 만 (주소에 쓰임), related에는 다른 개념의 id.
// aliases: 본문에서 이 낱말이 나오면 이 개념으로 자동 링크됩니다 (같은 뜻·하위 용어).
// blank 문장의 [대괄호] 부분이 빈칸 문제의 정답이 됩니다.
Q25.add("concepts", [
  {
    id: "valence-electron",
    term: "원자가 전자",
    aliases: ["주기율표","전자 배치","비활성 기체"],
    subject: "통합과학",
    field: "화",
    code: "1-02-03",
    def: "가장 바깥 전자 껍질에 있는 전자. 원소의 화학적 성질을 결정한다.",
    points: ["같은 족 원소는 원자가 전자 수가 같아 성질이 비슷하다","1족 알칼리 금속은 반응성이 크고, 18족은 안정하다"],
    blank: "같은 족 원소는 [원자가 전자] 수가 같아 화학적 성질이 비슷하다.",
    deep: "화Ⅰ 원자의 세계: 이온화 에너지, 원자 반지름의 주기성",
    related: ["ionic-bond","covalent-bond"]
  },
  {
    id: "ionic-bond",
    term: "이온 결합",
    aliases: ["양이온","음이온"],
    subject: "통합과학",
    field: "화",
    code: "1-02-04",
    def: "금속 원자가 잃은 전자를 비금속 원자가 얻어 생긴 양이온과 음이온이 정전기적 인력으로 결합한 것.",
    points: ["예: NaCl","고체에서는 전기가 통하지 않고, 녹이거나 수용액이 되면 통한다"],
    blank: "이온 결합 물질은 고체 상태에서는 전기가 통하지 않지만 [수용액] 상태에서는 통한다.",
    deep: "화Ⅰ 화학 결합: 이온 결합의 에너지와 이온 사이 거리",
    related: ["covalent-bond","oxidation","valence-electron"]
  },
  {
    id: "covalent-bond",
    term: "공유 결합",
    aliases: ["전자쌍"],
    subject: "통합과학",
    field: "화",
    code: "1-02-04",
    def: "비금속 원자끼리 전자쌍을 공유하는 결합.",
    points: ["H₂는 단일, O₂는 이중, N₂는 삼중 결합","물(H₂O)도 공유 결합 물질이다"],
    blank: "산소 분자(O₂)는 두 원자가 전자쌍 2개를 공유하는 [이중] 결합을 한다.",
    deep: "화Ⅰ 분자의 세계: 결합의 극성, 분자 구조",
    related: ["ionic-bond"]
  },
  {
    id: "oxidation",
    term: "산화",
    aliases: ["환원","제련","부식"],
    subject: "통합과학",
    field: "화",
    code: "2-01-03",
    def: "물질이 산소를 얻거나 전자를 잃는 반응. 환원과 항상 동시에 일어난다.",
    points: ["환원: 산소를 잃거나 전자를 얻음","예: 광합성과 세포 호흡, 철의 제련과 부식, 연소"],
    blank: "산화와 환원은 항상 [동시에] 일어난다.",
    deep: "화Ⅰ 역동적인 화학 반응: 산화수, 산화제와 환원제",
    related: ["ionic-bond","neutralization"]
  },
  {
    id: "neutralization",
    term: "중화 반응",
    aliases: ["중화","구경꾼 이온","H⁺"],
    subject: "통합과학",
    field: "화",
    code: "2-01-04",
    def: "산의 H⁺와 염기의 OH⁻가 만나 물이 되는 반응.",
    points: ["H⁺ + OH⁻ → H₂O, 열이 발생한다","반응하지 않는 구경꾼 이온은 그대로 남는다","넣은 부피에 따른 이온 수 그래프가 단골"],
    blank: "중화 반응에서 반응에 참여하지 않는 이온을 [구경꾼] 이온이라 한다.",
    deep: "화Ⅰ 역동적인 화학 반응: 중화 적정, 몰 농도 계산",
    related: ["oxidation","exothermic"]
  },
  {
    id: "exothermic",
    term: "발열 반응",
    aliases: ["흡열","광합성","세포 호흡","연소"],
    subject: "통합과학",
    field: "화",
    code: "2-01-05",
    def: "반응하면서 주위로 에너지를 내보내는 반응.",
    points: ["예: 연소, 중화, 세포 호흡","흡열 반응: 광합성, 열분해, 냉각 팩"],
    blank: "광합성은 빛에너지를 흡수하는 [흡열] 반응이다.",
    deep: "화Ⅱ 반응엔탈피, 헤스 법칙",
    related: ["neutralization","fusion"]
  }
]);

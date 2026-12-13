// 기출 해설. 시험 목록(exams)과 문항별 해설(past)로 나뉩니다. 문항 원문은 넣지 않습니다.
// track: "수능"(평가원 시험) 또는 "내신"(학교 시험 유형). 내신은 subject로 과목을 정합니다.
// status: "ready"(해설 공개) / "working"(작성 중) / "planned"(예정). count: 문항 수 (모르면 0, 해설을 쓸 때 채우기)
// 내신 기출은 학교 시험지를 옮기지 않고, 자주 나오는 유형을 문항 번호 대신 "유형 1, 2…"로 정리합니다.
Q25.add("exams", [
  { id: "2028-sample-2504", track: "수능", name: "2025.4. 수능 예시문항", count: 25, status: "working" },
  { id: "2028-sample-2409", track: "수능", name: "2024.9. 통합과학 예시문항", count: 0, status: "planned" },
  { id: "2028-mock-2706", track: "수능", name: "2027.6. 평가원 모의평가", count: 25, status: "planned" },
  { id: "naesin-tg1-mid", track: "내신", subject: "통합과학", name: "통합과학1 · 1학기 중간고사 자주 나오는 유형", count: 10, status: "working" },
  { id: "naesin-phy-mid", track: "내신", subject: "물리학", name: "물리학 · 힘과 에너지 단원 자주 나오는 유형", count: 10, status: "planned" },
  { id: "naesin-che-mid", track: "내신", subject: "화학", name: "화학 · 화학의 언어 단원 자주 나오는 유형", count: 10, status: "planned" },
  { id: "naesin-bio-mid", track: "내신", subject: "생명과학", name: "생명과학 · 생명 시스템의 구성 단원 자주 나오는 유형", count: 10, status: "planned" },
  { id: "naesin-ear-mid", track: "내신", subject: "지구과학", name: "지구과학 · 대기와 해양의 상호작용 단원 자주 나오는 유형", count: 10, status: "planned" }
]);

// 문항 해설: exam에는 위 exams의 id, sample: true는 "견본" 표시(실제 해설을 쓰면 지우기)
Q25.add("past", [
  {
    exam: "2028-sample-2504",
    no: 3,
    sample: true,
    type: "공통 원리형",
    codes: "1-02-05, 1-03-06",
    key: "단위체의 반복 결합",
    summary: "광물과 생체 분자의 그림을 나란히 제시하고, 두 물질이 공유하는 구조 원리를 묻는 구조.",
    trap: "단백질의 단위체를 뉴클레오타이드로 바꿔 놓은 보기",
    level: "하"
  },
  {
    exam: "2028-sample-2504",
    no: 9,
    sample: true,
    type: "자료 해석형",
    codes: "1-03-05",
    key: "효소와 온도",
    summary: "온도에 따른 반응 속도 그래프에서 최적 온도와 고온에서의 변화를 해석하는 구조.",
    trap: "고온에서 느려지는 이유를 기질 부족으로 설명한 보기",
    level: "중"
  },
  {
    exam: "2028-sample-2504",
    no: 17,
    sample: true,
    type: "연쇄 인과형",
    codes: "1-03-02, 2-01-01",
    key: "판 이동 → 대멸종",
    summary: "대륙 분포 변화부터 생물 변화까지 이어지는 고리 중 빈칸을 채우는 구조.",
    trap: "화살표 하나의 방향을 거꾸로 둔 보기",
    level: "중"
  },
  {
    exam: "2028-sample-2504",
    no: 22,
    sample: true,
    type: "자료 해석형 + 공통 원리형",
    codes: "2-01-04, 1-02-04",
    key: "중화와 이온",
    summary: "부피에 따른 이온 수 그래프와 전기 전도성을 함께 묻는 구조.",
    trap: "구경꾼 이온의 수가 줄어든다고 쓴 보기",
    level: "상"
  },
  {
    exam: "naesin-tg1-mid",
    no: 1,
    sample: true,
    type: "개념 확인 + 서술형",
    codes: "1-01-02",
    key: "기본량과 유도량",
    summary: "여러 물리량을 기본량과 유도량으로 분류하고, 유도량 하나를 기본 단위로 풀어 쓰게 하는 유형. 서술형으로 단위를 풀어 쓰는 과정을 묻기도 한다.",
    trap: "온도(K)나 물질량(mol)을 유도량으로 착각하게 만든 선지",
    level: "하"
  },
  {
    exam: "naesin-tg1-mid",
    no: 2,
    sample: true,
    type: "자료 해석형",
    codes: "1-02-04",
    key: "이온 결합과 공유 결합",
    summary: "고체·액체·수용액 상태의 전기 전도성 실험 결과표를 주고 물질의 결합 종류를 판단하게 하는 유형.",
    trap: "설탕물처럼 물에 녹아도 전기가 통하지 않는 공유 결합 물질",
    level: "중"
  }
]);

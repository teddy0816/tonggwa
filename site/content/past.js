// 기출 해설. 시험 목록(exams)과 문항별 해설(past)로 나뉩니다. 문항 원문은 넣지 않습니다.
// status: "ready"(해설 공개) / "working"(작성 중) / "planned"(예정). count: 문항 수 (모르면 0, 해설을 쓸 때 채우기)
Q25.add("exams", [
  { id: "2028-sample-2504", name: "2025.4. 수능 예시문항", count: 25, status: "working" },
  { id: "2028-sample-2409", name: "2024.9. 통합과학 예시문항", count: 0, status: "planned" },
  { id: "2028-mock-2706", name: "2027.6. 평가원 모의평가", count: 25, status: "planned" }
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
  }
]);

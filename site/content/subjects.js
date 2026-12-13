// 과목 목록. ready: true면 탭이 열리고, false면 "준비 중"으로 보입니다.
// units: 첫 화면 지도에서 개념을 묶는 칸. [코드 앞부분, 이름]. 개념의 code가 이 앞부분으로 시작하면 그 칸에 들어갑니다.
// units가 없으면 개념의 unit 값으로 묶고, 그것도 없으면 한 칸에 모두 보여 줍니다.
Q25.add("subjects", [
  { name: "통합과학", group: "공통 · 수능", ready: true,
    units: [["1-01", "통합과학1 · 과학의 기초"], ["1-02", "통합과학1 · 물질과 규칙성"], ["1-03", "통합과학1 · 시스템과 상호작용"],
            ["2-01", "통합과학2 · 변화와 다양성"], ["2-02", "통합과학2 · 환경과 에너지"], ["2-03", "통합과학2 · 과학과 미래 사회"]] },
  { name: "과학탐구실험", group: "공통", ready: true },
  { name: "물리학", group: "일반선택", ready: false },
  { name: "화학", group: "일반선택", ready: false },
  { name: "생명과학", group: "일반선택", ready: false },
  { name: "지구과학", group: "일반선택", ready: false },
  { name: "진로선택", group: "진로선택", ready: false },
  { name: "융합선택", group: "융합선택", ready: false }
]);

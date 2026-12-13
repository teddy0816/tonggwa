// 과목 목록. ready: true면 탭이 열리고, false면 "준비 중"으로 보입니다.
// 새 과목을 열려면 ready를 true로 바꾸고, 개념 파일에서 subject를 그 과목 이름으로 쓰면 됩니다.
Q25.add("subjects", [
  { name: "통합과학", group: "공통 · 수능", ready: true },
  { name: "과학탐구실험", group: "공통", ready: true },
  { name: "물리학", group: "일반선택", ready: false },
  { name: "화학", group: "일반선택", ready: false },
  { name: "생명과학", group: "일반선택", ready: false },
  { name: "지구과학", group: "일반선택", ready: false },
  { name: "진로선택 8과목", group: "진로선택", ready: false },
  { name: "융합선택 3과목", group: "융합선택", ready: false }
]);

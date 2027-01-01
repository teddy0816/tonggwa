// 학생이 볼 수 있는 본문 변경을 PR 병합 시각과 함께 기록합니다.
// 날짜별로 바뀐 성취기준과 직접 연결할 개념 ID만 적습니다.
Q25.add('unitUpdates', [
  {
    published: '2027-01-01T14:16:31+09:00', // PR #17
    units: [
      { code: '2-02-01', concepts: ['ecosystem-components', 'env-adaptation'] },
      { code: '2-03-02', concepts: ['ai'] },
      { code: '2-03-03', concepts: ['iot'] }
    ]
  },
  {
    published: '2027-01-01T14:13:44+09:00', // PR #16
    units: [
      { code: '1-01-02', concepts: ['derived-quantity', 'si-prefix'] },
      { code: '1-01-03', concepts: ['measurement-error', 'estimation'] },
      { code: '1-01-04', concepts: ['sensor', 'bit'] },
      { code: '1-02-01', concepts: ['early-elements'] },
      { code: '1-02-02', concepts: ['stellar-nucleosynthesis'] }
    ]
  }
]);

Q25.add('figureUpdates', [
  {
    published: '2027-01-02T00:48:49+09:00', // PR #20
    label: '핵심 그림 30개와 가상 실험 그림 4개 개편',
    code: '2-02-03'
  }
]);

# 기여하기

이 사이트는 여러 사람이 GitHub에서 같이 만듭니다. 코딩을 몰라도 **마크다운 글만 쓸 수 있으면** 참여할 수 있습니다.

## 가장 쉬운 방법: 웹에서 바로 고치기

1. 고치고 싶은 페이지 맨 아래의 **"이 페이지 수정 제안하기"**를 누릅니다.
2. GitHub 편집 화면에서 내용을 고칩니다.
3. 아래쪽 **"Propose changes"** → **"Create pull request"**를 누릅니다.
4. 다른 기여자가 검토한 뒤 합치면(merge) 몇 분 안에 사이트에 반영됩니다.

## 내 컴퓨터에서 작업하기

```bash
git clone https://github.com/teddy0816/tonggwa.git
cd tonggwa
npm install
npm run dev        # http://localhost:5173 에서 미리보기
```

작업 흐름:

```bash
git checkout -b unit1-matter-fix   # 작업용 브랜치 만들기
# ... docs/ 안의 .md 파일 수정 ...
git add . && git commit -m "물질과 규칙성: 규산염 구조 설명 보강"
git push origin unit1-matter-fix   # GitHub에서 Pull Request 열기
```

## 폴더 구조

```text
docs/
├── index.md              홈
├── guide.md              시작하기 (제도 변화)
├── unit1/                통합과학1
│   ├── 01-basics.md
│   ├── 02-matter.md
│   └── 03-systems.md
├── unit2/                통합과학2
│   ├── 01-change.md
│   ├── 02-environment.md
│   └── 03-future.md
├── exam/                 예시문항 분석
│   ├── index.md
│   ├── types.md
│   └── fusion-map.md
└── .vitepress/config.mjs 메뉴·사이드바 설정
```

새 페이지를 만들면 `config.mjs`의 `sidebar`에도 한 줄 추가해야 메뉴에 보입니다.

## 글쓰기 규칙

1. **모든 단원 페이지는 같은 틀을 씁니다:** `핵심 개념 → 융합 포인트 → 체크리스트`. 새 단원은 `templates/unit-template.md`를 복사해서 시작하세요.
2. **큰 흐름이 먼저입니다.** 세부 내용을 길게 늘어놓기보다, 그 개념이 어디서 왔고 어디로 이어지는지를 써 주세요.
3. **교과서나 문제집 문장을 그대로 옮기지 마세요.** 기출·예시문항은 출처와 번호만 밝히고 직접 요약합니다.
4. **숫자와 일정에는 근거를 다세요.** 시험 제도 관련 내용은 평가원·교육부 발표를 출처로 적습니다.
5. 확실하지 않은 내용은 `::: warning 확인 필요` 상자로 감싸 두면 다른 사람이 검토할 수 있습니다.

## 역할 나누기 예시

| 담당 | 범위 |
|---|---|
| A | 통합과학1 (물리·지구 영역 중심) |
| B | 통합과학1 (화학·생명 영역 중심) |
| C | 통합과학2 |
| D | 예시문항·모의평가 분석, 융합 지도 |

GitHub의 **Issues**에 할 일을 올리고 담당자를 지정하면 겹치지 않게 작업할 수 있습니다.

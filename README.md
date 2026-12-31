# 1Q25 · 2028 수능 통합과학

> 과탐은 이제 1과목 25문항. 개념부터 한 큐에.

2028학년도 수능 통합과학 학습 서비스입니다. 기능은 완성되어 있고, **콘텐츠만 채우면** 됩니다.

| 기능 | 설명 |
|---|---|
| 개념 사전 | 물·화·생·지·공통·실험 영역별 개념. 본문 속 용어가 자동으로 서로 링크되고, 역링크도 보여 줌 |
| 첫 화면 개념 지도 | 단원별 개념 칩, 자동완성 검색, 오늘의 개념, 최근 본 개념, 과목 탭 |
| 랜덤 빈칸 | 개념의 핵심 문장에서 무작위 출제, 오답만 다시 풀기 |
| 서술형 첨삭 | 채점 기준표 즉시 채점 + **AI 첨삭**(논리 확인, 고쳐 쓴 예시) |
| 기출 해설 | 시험별 문항 번호판과 구조 분석 (원문 없이) |
| 문제 생성기 | 숫자가 바뀌는 템플릿 문제 + 개념·유형을 고르는 **AI 문제** |
| 회원 | 이메일·카카오·구글 로그인, 학습 기록 모든 기기 동기화 (설정 전에는 이 기기 저장) |

## 폴더

```
site/                 ← 이 폴더가 그대로 사이트가 됩니다
  index.html          화면 틀
  config.js           Supabase 주소·키, 이름, 로그인 방식  ← 관리자만
  assets/app.js       기능 코드
  assets/style.css    디자인
  content/            ← 콘텐츠 작업은 여기서만
supabase/
  schema.sql          회원 기록·AI 사용량 테이블
  functions/ai/       AI 첨삭·문제 생성 서버 함수 (Claude API)
figures/              개념 삽화 원본과 스타일 기준 (figures/README.md)
scripts/
  check-content.mjs   콘텐츠 검사기 (GitHub에서 자동 실행)
```

## 문서

- **콘텐츠 만드는 사람:** [CONTENT_GUIDE.md](CONTENT_GUIDE.md) · AI로 만드는 법 [AI_GUIDE.md](AI_GUIDE.md) · 진도표 [PROGRESS.md](PROGRESS.md) · 메모 양식 [notes/](notes/)
- **AI 작성 규칙:** [AGENTS.md](AGENTS.md) (= `CLAUDE.md`, 두 파일은 항상 같아야 함)
- **처음 설정하는 사람 (Pages, Supabase, AI 키):** [SETUP.md](SETUP.md)

## 내 컴퓨터에서 미리 보기

**가장 쉬운 방법:** 사이트 https://teddy0816.github.io/tonggwa/ 에 들어갑니다. 인터넷 없이 보고 싶으면 https://teddy0816.github.io/tonggwa/1q25-preview.html 을 저장해 두고 더블클릭하면 됩니다(화면·디자인·콘텐츠가 한 파일에 합쳐져 있고, 배포할 때마다 자동으로 다시 만들어짐).

> `site/index.html`만 따로 열면 디자인과 콘텐츠 파일을 못 찾아서 화면이 깨져 보입니다. 정상입니다. 미리보기 파일을 쓰세요.

직접 개발할 때는 `site` 폴더에서 아무 정적 서버나 켜면 됩니다.

```bash
cd site && python3 -m http.server 8000   # → http://localhost:8000
```

(로그인·AI는 `config.js`를 채워야 동작하고, 비어 있으면 '이 기기 저장' 모드로 돌아갑니다.)

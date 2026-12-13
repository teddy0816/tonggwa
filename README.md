# 통합과학 A to Z

2028학년도 개정 수능 **통합과학** 공부 자료를 모아 함께 만드는 사이트입니다.
단원별 개념 요약과 예시문항 유형 분석을 담고 있습니다. [VitePress](https://vitepress.dev)로 만들었습니다.

## 처음 설정 (저장소 만드는 사람이 한 번만)

1. GitHub에서 새 저장소 `tonggwa`를 만들고 이 폴더를 올립니다.
   ```bash
   git init && git add . && git commit -m "첫 커밋"
   git branch -M main
   git remote add origin https://github.com/teddy0816/tonggwa.git
   git push -u origin main
   ```
2. **Settings → Pages → Build and deployment → Source**를 **GitHub Actions**로 바꿉니다.
3. **Settings → Collaborators**에서 같이 만들 사람들을 초대합니다.

이후 `main`에 push하면 `https://teddy0816.github.io/tonggwa/`에 자동으로 배포됩니다.

## 로컬에서 미리보기

```bash
npm install
npm run dev
```

## 기여 방법

[docs/contributing.md](docs/contributing.md)를 참고하세요.

## 1Q25 시제품

`docs/public/1q25/index.html` 한 파일로 된 서비스 시제품입니다 (개념 사전, 랜덤 빈칸, 서술형 첨삭, 기출 해설, 문제 생성기, 출제 범위).

- 바로 보기: 파일을 내려받아 브라우저로 열면 됩니다 (인터넷 연결 필요: 글꼴만 불러옴).
- 사이트 배포 후 주소: `https://teddy0816.github.io/tonggwa/1q25/`
- 이름 바꾸기: 파일 안 `const BRAND='1Q25';` 한 줄만 고치면 전체에 반영됩니다.
- 내용 추가: 스크립트 맨 위의 `STD`(성취기준), `D`(개념 사전·빈칸 문장), `ESSAY`(서술형), `PAST`(기출 해설), `GEN`(문제 생성기) 배열에 항목을 더하면 화면에 자동으로 나타납니다.

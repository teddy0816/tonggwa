# 통합과학 A to Z

2028학년도 개정 수능 **통합과학** 공부 자료를 모아 함께 만드는 사이트입니다.
단원별 개념 요약과 예시문항 유형 분석을 담고 있습니다. [VitePress](https://vitepress.dev)로 만들었습니다.

## 처음 설정 (저장소 만드는 사람이 한 번만)

1. GitHub에서 새 저장소 `tonggwa-site`를 만들고 이 폴더를 올립니다.
   ```bash
   git init && git add . && git commit -m "첫 커밋"
   git branch -M main
   git remote add origin https://github.com/<아이디>/tonggwa-site.git
   git push -u origin main
   ```
2. **Settings → Pages → Build and deployment → Source**를 **GitHub Actions**로 바꿉니다.
3. **Settings → Collaborators**에서 같이 만들 사람들을 초대합니다.
4. `docs/.vitepress/config.mjs`에서 `OWNER`를 내 GitHub 아이디로 바꿉니다.

이후 `main`에 push하면 `https://<아이디>.github.io/tonggwa-site/`에 자동으로 배포됩니다.

## 로컬에서 미리보기

```bash
npm install
npm run dev
```

## 기여 방법

[docs/contributing.md](docs/contributing.md)를 참고하세요.

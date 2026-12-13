# 처음 설정 (관리자 한 명이 한 번만)

순서대로 하면 30분 안에 끝납니다. 1번만 해도 사이트는 열리고, 2~3번을 하면 로그인과 AI가 켜집니다.

## 1. 사이트 공개 (GitHub Pages)

1. 저장소 **Settings → General** 맨 아래 **Change visibility → Public**
   (무료 계정은 공개 저장소만 Pages를 쓸 수 있습니다)
2. **Settings → Pages → Build and deployment → Source: GitHub Actions**
3. **Actions** 탭 → **Check and deploy** → **Run workflow**
4. 초록 체크가 뜨면 `https://<아이디>.github.io/<저장소>/` 에서 열립니다.

## 2. 회원제 (Supabase, 무료)

1. [supabase.com](https://supabase.com)에서 가입 → **New project** (지역: Northeast Asia (Seoul))
2. 왼쪽 **SQL Editor** → `supabase/schema.sql` 내용을 통째로 붙여 넣고 **Run**
3. **Project Settings → API**에서 두 값을 복사해 `site/config.js`에 붙여 넣기
   - Project URL → `supabaseUrl`
   - anon public 키 → `supabaseAnonKey`
   - ⚠️ `service_role` 키는 절대 넣지 마세요.
4. **Authentication → URL Configuration**
   - Site URL: `https://<아이디>.github.io/<저장소>/`
   - Redirect URLs에 같은 주소 추가
5. (선택) 소셜 로그인: **Authentication → Providers**에서 Kakao, Google을 켜고 각 개발자 콘솔에서 받은 키를 넣습니다. 켜지 않은 것은 `config.js`의 `loginProviders`에서 지우세요.
6. (권장) **Authentication → Emails**: 가입 확인 메일 문구를 한국어로 바꾸기

## 3. AI 첨삭·AI 문제 (Claude API)

1. [console.anthropic.com](https://console.anthropic.com)에서 API 키 발급, 결제 수단 등록, **월 사용 한도(Spend limit)** 설정
2. 컴퓨터에 Supabase CLI 설치 후 저장소 폴더에서:
   ```bash
   npx supabase login
   npx supabase link --project-ref <프로젝트 ID>
   npx supabase secrets set ANTHROPIC_API_KEY=sk-ant-...
   npx supabase secrets set AI_DAILY_LIMIT=20 ALLOWED_ORIGINS=https://<아이디>.github.io
   npx supabase functions deploy ai
   ```
   CLI 없이 하려면: Supabase **Edge Functions → Deploy a new function → Via Editor**, 이름 `ai`, `supabase/functions/ai/index.ts` 내용 붙여 넣기 → **Secrets**에 위 값 추가
3. `site/config.js`의 `ai: true` 확인

### 비용 감각

- 기본 모델은 가장 저렴한 Haiku 계열입니다. 첨삭·문제 1회는 보통 수십 원 이하로 예상되지만, 정확한 단가는 Anthropic 요금표로 확인하세요.
- 사용자당 하루 횟수(`AI_DAILY_LIMIT`)와 Anthropic 콘솔의 월 한도, 두 겹으로 막혀 있습니다.
- 더 좋은 품질이 필요하면 `ANTHROPIC_MODEL` 비밀값으로 모델을 바꿀 수 있습니다.

## 4. 점검

- 로그인 → 개념 하나 북마크 → 다른 기기에서 로그인해 북마크가 보이면 동기화 성공
- 서술형에서 **AI 첨삭** → 결과 아래 "오늘 남은 AI 사용" 숫자가 보이면 성공

## 개인정보

회원 가입을 받으면 **개인정보 처리방침**을 사이트에 게시해야 합니다. 이메일 외에는 수집하지 않도록 설계했지만, 만 14세 미만 가입을 받을지(법정대리인 동의 필요) 정책을 정하고 문구를 준비하세요.

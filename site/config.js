// 사이트 설정. 비워 두면 로그인·AI 없이 "이 기기 저장" 모드로 동작합니다.
// supabaseAnonKey는 공개용 키라서 여기에 적어도 안전합니다. (service_role 키는 절대 넣지 마세요)
// 설정 방법은 저장소의 SETUP.md를 보세요.
window.Q25_CONFIG = {
  brand: "1Q25",
  supabaseUrl: "",        // 예: "https://abcdefgh.supabase.co"
  supabaseAnonKey: "",    // Supabase › Project Settings › API › anon public
  loginProviders: ["kakao", "google"], // Supabase에서 켠 소셜 로그인만 남기세요. 이메일 로그인은 항상 있음
  ai: true                // Edge Function "ai"를 배포했다면 true
};

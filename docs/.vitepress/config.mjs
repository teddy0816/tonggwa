import { defineConfig } from 'vitepress'

// GitHub Pages에 올릴 때 저장소 이름이 경로가 됩니다.
// 예: https://teddy0816.github.io/tonggwa/ → base: '/tonggwa/'
// 워크플로가 BASE_PATH 환경변수로 자동 지정하므로 보통 손댈 필요 없습니다.
const base = process.env.BASE_PATH || '/'

export default defineConfig({
  lang: 'ko-KR',
  title: '통합과학 A to Z',
  description: '2028학년도 개정 수능 통합과학, 개념부터 융합형 문항까지',
  base,
  lastUpdated: true,
  cleanUrls: true,

  themeConfig: {
    nav: [
      { text: '시작하기', link: '/guide' },
      { text: '통합과학1', link: '/unit1/' },
      { text: '통합과학2', link: '/unit2/' },
      { text: '예시문항 분석', link: '/exam/' },
      { text: '기여하기', link: '/contributing' }
    ],

    sidebar: {
      '/unit1/': [
        {
          text: '통합과학1',
          items: [
            { text: '개요', link: '/unit1/' },
            { text: '1. 과학의 기초', link: '/unit1/01-basics' },
            { text: '2. 물질과 규칙성', link: '/unit1/02-matter' },
            { text: '3. 시스템과 상호작용', link: '/unit1/03-systems' }
          ]
        }
      ],
      '/unit2/': [
        {
          text: '통합과학2',
          items: [
            { text: '개요', link: '/unit2/' },
            { text: '1. 변화와 다양성', link: '/unit2/01-change' },
            { text: '2. 환경과 에너지', link: '/unit2/02-environment' },
            { text: '3. 과학과 미래 사회', link: '/unit2/03-future' }
          ]
        }
      ],
      '/exam/': [
        {
          text: '예시문항 분석',
          items: [
            { text: '출제 방향 한눈에', link: '/exam/' },
            { text: '유형별 분석', link: '/exam/types' },
            { text: '단원 융합 지도', link: '/exam/fusion-map' }
          ]
        }
      ]
    },

    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '검색', buttonAriaLabel: '검색' },
          modal: {
            noResultsText: '결과가 없습니다',
            resetButtonTitle: '지우기',
            footer: { selectText: '선택', navigateText: '이동', closeText: '닫기' }
          }
        }
      }
    },

    editLink: {
      // TODO: 저장소 주소로 바꾸세요
      pattern: 'https://github.com/teddy0816/tonggwa/edit/main/docs/:path',
      text: '이 페이지 수정 제안하기'
    },

    socialLinks: [
      // TODO: 저장소 주소로 바꾸세요
      { icon: 'github', link: 'https://github.com/teddy0816/tonggwa' }
    ],

    outline: { level: [2, 3], label: '이 페이지에서' },
    docFooter: { prev: '이전', next: '다음' },
    lastUpdatedText: '마지막 수정',
    darkModeSwitchLabel: '테마',
    sidebarMenuLabel: '메뉴',
    returnToTopLabel: '맨 위로',

    footer: {
      message: '학습 참고용 비공식 자료입니다. 출제 기준은 한국교육과정평가원 공식 발표를 따르세요.',
      copyright: '© 통합과학 A to Z 기여자들'
    }
  }
})

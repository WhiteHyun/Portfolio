// 이력서·홈 화면에서 함께 쓰는 경력 데이터. 여기만 고치면 두 곳이 같이 바뀝니다.

export interface Experience {
  /** content/experience/<slug>.md가 있으면 /experience/<slug>/ 상세 페이지로 연결됩니다. */
  slug?: string
  company: string
  companyNote?: string
  url?: string
  role: string
  start: string // YYYY.MM
  end?: string // 비우면 "현재"
  summary: string
  highlights?: Highlight[]
  stack?: string[]
}

// points 안의 **굵게** 표기는 수치 강조로 렌더링됩니다.
export interface Highlight {
  label: string
  brief: string
  title: string
  points: string[]
  /** content/experience/<회사 slug>/<topic>.md가 있으면 /experience/<회사 slug>/<topic>/ 상세 페이지로 연결됩니다. */
  topic?: string
}

export interface Education {
  name: string
  detail: string
  start: string
  end: string
  /** 기간만 보면 오해할 수 있을 때 붙이는 한 줄 설명 */
  note?: string
}

export interface Language {
  name: string
  level: string
  detail?: string
  /** 증빙 파일. 개인정보를 가린 사본만 둔다 */
  proofUrl?: string
}

export interface Award {
  title: string
  detail: string
  year: string
}

export const intro =
  '패스오더에서 주문과 결제 기능을 만듭니다. 기존 코드를 바꿀 때는 지켜야 할 동작부터 테스트로 남깁니다. 재현하기 어려운 오류를 직접 실험해 보려고 macOS 프록시 Lens를 만들었습니다.'

// 공고별 이력서 버전. 사실은 아래 experiences 하나를 쓰고, 소개 문구와 성과 순서·구성만 바꿉니다.
// highlights에는 성과의 topic 또는 title을 원하는 순서로 적습니다. 비우면 원래 순서 전체.
export interface ResumeVariant {
  slug: string
  label: string
  intro: string
  highlights?: string[]
}

export const resumeTopics = ['auth-session', 'card-ocr', 'cart-rules', 'test-reliability', 'release-pipeline']

export const resumeProjects = [
  {
    slug: 'lens',
    ko: 'SwiftNIO로 만든 macOS 프록시. 패스오더에서 서버 개발이 끝나기 전에 API 응답을 만들어 화면 확인',
    en: 'Built a SwiftNIO proxy for macOS that lets AI agents inspect and mock app traffic over MCP, with secrets redacted by default.',
  },
  {
    slug: 'jlpt-plus',
    ko: '일본어 단어 7,705개의 복습 간격과 시험일까지의 하루 학습량 계산',
    en: 'Scheduled spaced reviews for 7,705 Japanese words and set daily goals by exam date.',
  },
  {
    slug: 'flip-clock',
    ko: 'iPhone·iPad 탁상시계에 위젯과 집중 타이머용 Live Activity 추가',
    en: 'Added widgets and Live Activities for focus timers to an iPhone and iPad desk clock.',
  },
]

export const resumeVariants: ResumeVariant[] = [
  {
    slug: 'default',
    label: '기본',
    intro: '2024년 12월부터 패스오더 iOS 앱의 주문·결제 기능을 개발하고 있습니다. 개인 프로젝트로 만든 macOS 네트워크 디버깅 앱 Lens를 업무에도 쓰고 있습니다.',
    highlights: resumeTopics,
  },
  {
    slug: 'platform',
    label: '플랫폼·아키텍처',
    intro: '패스오더 iOS 앱을 개발하면서 인증 세션 처리와 테스트 환경을 고치고, App Store 심사 제출과 테스트 배포를 자동화했습니다.',
    highlights: ['auth-session', 'test-reliability', 'release-pipeline', 'cart-rules', 'AI 코드 리뷰와 개발 워크플로 개선'],
  },
  {
    slug: 'product',
    label: '제품·기능 개발',
    intro: '패스오더 iOS 앱에서 메뉴 추천, 장바구니, 카드 스캔 기능을 개발했습니다. 기능을 낼 때 필요한 사용자 행동 이벤트도 함께 설계합니다.',
    highlights: ['cart-rules', 'card-ocr', '실험 데이터 누락 원인 분석과 팀 가이드 작성', 'auth-session', 'test-reliability'],
  },
]

export const experiences: Experience[] = [
  {
    slug: 'passorder',
    company: '페이타랩',
    companyNote: '패스오더',
    role: 'iOS Developer',
    start: '2024.12',
    summary: 'F&B 주문 플랫폼 패스오더의 iOS 신규 기능 개발과 운영을 맡고 있습니다.',
    highlights: [
      {
        title: '실패해도 통과하던 TCA 테스트 환경 복구',
        topic: 'test-reliability',
        label: '테스트 신뢰성',
        brief: 'TCA 테스트가 실패해도 통과로 표시되던 Staging 설정을 고치고, 가려져 있던 오류가 드러난 **테스트 28개** 수정',
        points: [
          '기대값을 일부러 틀리게 바꿔도 테스트가 통과하는 현상을 재현하고, Staging 구성에서 Swift Testing을 감지하지 못하는 원인을 추적',
          'Tuist 테스트 타깃에 지원 모듈을 연결해 같은 테스트가 실패하는지 확인하고, 검증 강도를 유지하며 결제수단·신고 테스트 **28개**의 누락된 액션과 기대값 수정',
        ],
      },
      {
        title: '디저트 추천을 추가하며 장바구니 할인 규칙 보존',
        topic: 'cart-rules',
        label: '디저트 추천',
        brief: '기존 할인·옵션 규칙을 테스트로 먼저 고정하고, 메뉴 상세와 추천 영역 등 **세 가지 담기 경로**가 같은 로직을 쓰도록 통합',
        points: [
          '할인 수량 분할과 동일 옵션 병합을 특성화 테스트로 기록한 뒤 메뉴 상세·메뉴판 추천·장바구니 추천 **세 경로**에서 쓰는 공통 로직으로 추출',
          '추천 메뉴 노출과 탭 이벤트를 계측하고, 담기 직전에 프로모션이 바뀌면 가격을 다시 확인하도록 구현',
        ],
      },
      {
        title: '인증 세션 Gate 도입과 로그아웃 회귀 대응',
        topic: 'auth-session',
        label: '토큰 갱신',
        brief: '두 네트워크 계층이 따로 하던 토큰 갱신을 Swift actor 하나로 통합. 주간 인가 실패가 재배포 직전 **394건**에서 **9주 차 42건**으로 감소',
        points: [
          '기존 APIClient와 신규 Networker가 하나의 Swift actor를 거치도록 설계해 동시 요청이 같은 토큰 갱신 작업을 공유',
          '로그인이 풀리는 문제로 첫 배포를 되돌린 뒤 세션 판별 기준을 통일하고 회귀 테스트 추가. 주간 인가 실패는 재배포 직전 **394건**에서 **9주 차 42건**으로 감소',
        ],
      },
      {
        title: 'iOS 배포 파이프라인 자동화',
        topic: 'release-pipeline',
        label: '배포 자동화',
        brief: 'App Store 심사 제출과 테스트 배포를 GitHub Actions로 자동화. 2026년 3~12월 배포 **130건**(릴리즈 46건, 테스트 84건) 처리',
        points: [
          '개발자 Mac에서 돌리던 Fastlane을 GitHub Actions로 옮겨 main 머지 후 App Store 심사 제출과 테스트 환경 배포가 이어지도록 구성. 2026년 3~12월 배포 **130건** 처리',
          '환경별 Bundle ID를 분리해 한 기기에서 여러 버전을 비교할 수 있게 하고, 진행 상황을 Slack으로 공유',
          '빌드와 업로드를 다른 러너로 나눠, 업로드하는 동안 다음 빌드가 기다리지 않도록 개선',
        ],
      },
      {
        title: 'UIKit 결제 흐름에 SwiftUI 카드 OCR 점진 도입',
        topic: 'card-ocr',
        label: '카드 스캔',
        brief: 'Vision으로 카드 번호를 읽고 Luhn으로 검증하는 SwiftUI 모듈을 만들어 **UIKit 결제 화면 3곳**에 적용',
        points: [
          '원모듈에서 마이크로 피처 아키텍처로 떼어 내는 과정에서 카드 OCR을 독립 Feature 모듈(TCA)로 분리, 로깅은 Protocol로 주입해 양방향 의존을 피함',
          'Vision 인식과 Luhn 검증을 SwiftUI로 만들고 UIHostingController로 기존 UIKit 결제 흐름에 붙여, 기존 코드 수정을 최소화하며 **3개 진입점**에 같은 모듈 적용',
        ],
      },
      {
        title: '실험 데이터 누락 원인 분석과 팀 가이드 작성',
        label: '실험 데이터',
        brief: 'A/B 테스트 보고서에 실험군이 보이지 않던 원인을 Google Analytics 설정에서 찾고, 등록 절차를 팀 문서로 작성',
        points: ['재주문 A/B 테스트에서 실험군이 보이지 않는 원인을 GA 맞춤 측정기준 설정에서 찾아, 다음 실험 전에 팀이 확인할 등록 절차를 문서화'],
      },
      {
        title: 'AI 코드 리뷰와 개발 워크플로 개선',
        label: '개발 자동화',
        brief: '팀이 무시하거나 바로잡은 AI 리뷰 지적을 분석해 iOS 리뷰 프롬프트를 고치고, 팀 AI 워크플로의 iOS 설정과 Jira 연동을 담당',
        points: [
          '실제 PR 리뷰에서 팀이 무시하거나 바로잡은 지적을 분석해, AI가 변경된 코드에 근거한 문제만 지적하도록 리뷰 기준을 수정',
          '기획서·Figma에서 설계 문서를 만들고 구현 후 검증까지 이어지는 팀 워크플로의 iOS 설정을 구성하고 Jira 티켓을 연동',
        ],
      },
    ],
    stack: ['Swift Concurrency', 'UIKit', 'SwiftUI', 'TCA', 'RxSwift', 'Swift Testing', 'Tuist', 'Fastlane', 'GitHub Actions'],
  },
]

export const education: Education[] = [
  {
    name: '네이버 부스트캠프 웹·모바일 8기',
    detail: 'iOS 챌린지·멤버십 수료',
    start: '2023.07',
    end: '2023.12',
  },
  {
    name: '인천대학교',
    detail: '컴퓨터공학부 학사',
    start: '2016.03',
    end: '2025.02',
    note: '2017년 1학기 후 군 복무(2019.04 전역) · 2019년 2학기 복학 · 2022.12 수료 · 2025.02 졸업',
  },
]

export const awards: Award[] = [
  {
    title: '컴퓨터공학부 졸업작품발표회 금상',
    detail: '53팀 중 2위',
    year: '2021',
  },
  {
    title: 'INU 코드페스티벌 2021 은상',
    detail: '59명 중 4위',
    year: '2021',
  },
]

export const languages: Language[] = [
  { name: '일본어', level: '상급 회화 가능', detail: 'JLPT N3 상위 9% (2025.01)', proofUrl: '/files/jlpt-n3-certificate.pdf' },
  { name: '영어', level: '일상 회화 가능' },
]

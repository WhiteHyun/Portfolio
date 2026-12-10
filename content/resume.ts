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
  '복잡한 제품 문제의 근본 원인을 찾아 재발하지 않는 구조로 해결하는 iOS 개발자입니다. 새 기술은 팀이 함께 쓰는 개발 환경과 기준으로 넓히고, 반복되는 일은 자동화해 팀의 생산성을 높입니다.'

// 공고별 이력서 버전. 사실은 아래 experiences 하나를 쓰고, 소개 문구와 성과 순서·구성만 바꿉니다.
// highlights에는 성과의 topic 또는 title을 원하는 순서로 적습니다. 비우면 원래 순서 전체.
export interface ResumeVariant {
  slug: string
  label: string
  intro: string
  highlights?: string[]
}

export const resumeVariants: ResumeVariant[] = [
  { slug: 'default', label: '기본', intro },
  {
    slug: 'platform',
    label: '플랫폼·아키텍처',
    intro:
      '인증 세션, 배포 파이프라인, 모듈 구조처럼 여러 기능이 함께 기대는 기반을 정리해 온 iOS 개발자입니다. 반복되는 일은 자동화해서 팀이 같이 쓰는 도구로 만듭니다.',
    highlights: ['auth-session', 'release-pipeline', 'card-ocr', 'AI 기반 개발 워크플로 설계', '사용자 행동 로그 API 422 에러 해결'],
  },
  {
    slug: 'product',
    label: '제품·기능 개발',
    intro:
      'F&B 주문 앱 패스오더에서 결제·회원 흐름의 신규 기능을 만들고 운영하는 iOS 개발자입니다. 지표로 결과를 확인하고, 문제가 생기면 원인을 끝까지 찾아 고칩니다.',
    highlights: ['탈퇴 방어 플로우 iOS 선배포', 'card-ocr', 'auth-session', '사용자 행동 로그 API 422 에러 해결', 'release-pipeline'],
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
        title: '인증 세션 Gate 도입으로 iOS 인가 실패 감소',
        topic: 'auth-session',
        points: [
          '인가 실패 대부분이 토큰 없이 나간 요청과 게스트 토큰으로 유저 API를 호출한 요청. 세션 전환 중 늦게 도착한 응답이 유저 식별자를 다시 저장하는 경합도 확인',
          '요청별로 필요한 세션(CredentialIntent)을 선언하고, 레거시 APIClient와 신규 Networker가 actor 기반 Gate를 거치도록 통합. 토큰 복구는 single-flight',
          '첫 배포 후 로그인 풀림 회귀로 revert, 수정과 회귀 테스트 추가 후 재배포. 주간 인가 실패 **492건 → 42건** (재배포 9주 후)',
        ],
      },
      {
        title: 'iOS 배포 파이프라인 자동화와 표준화',
        topic: 'release-pipeline',
        points: [
          '아카이빙·App Store 업로드·dSYM·App Distribution을 로컬 Mac에서 수행해 빌드 동안 개발이 멈추던 문제',
          'Fastlane 배포를 self-hosted GitHub Actions로 옮기고, 심사 제출과 환경별 배포를 2단계 워크플로로 분리',
          '수작업 4개를 자동화해 main 머지 한 번으로 Production 심사와 Dev·Staging·Pre-Production 배포를 표준화, 배포마다 묶여 있던 **1시간**을 개발 시간으로 회수',
        ],
      },
      {
        title: 'UIKit 결제 흐름에 SwiftUI 카드 OCR 점진 도입',
        topic: 'card-ocr',
        points: [
          '원모듈에서 마이크로 피처 아키텍처로 떼어 내는 과정에서 카드 OCR을 독립 Feature 모듈(TCA)로 분리, 로깅은 Protocol로 주입해 양방향 의존을 피함',
          'Vision 인식과 Luhn 검증을 SwiftUI로 만들고 UIHostingController로 기존 UIKit 결제 흐름에 붙여, 기존 코드 수정을 최소화하며 **3개 진입점**에 같은 모듈 적용',
        ],
      },
      {
        title: '사용자 행동 로그 API 422 에러 해결',
        points: ['콜드 스타트 시점의 세션 식별자 문제를 원인으로 찾아 수정, 하루 **50만 건 이상** 발생하던 422 에러를 **0건**으로'],
      },
      {
        title: '탈퇴 방어 플로우 iOS 선배포',
        points: ['탈퇴 사유 선택과 방어 안내 화면을 iOS에 단독으로 설계·개발해 먼저 배포, 탈퇴 중단율 7.85% → 9.43% (**+1.58%p**)'],
      },
      {
        title: 'AI 기반 개발 워크플로 설계',
        points: [
          '기획서·Figma·API 스펙에서 요구사항과 Feature 설계 문서를 만들고, 구현 후 코드 리뷰·크래시 리스크·완성도를 병렬 검증해 PR과 Jira를 동기화',
          'iOS·Android 레포에 같은 인터페이스로 배포해 앱 파트 전체가 사용',
        ],
      },
    ],
    stack: ['Swift Concurrency', 'UIKit', 'SwiftUI', 'RxSwift', 'Tuist', 'Fastlane', 'GitHub Actions'],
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

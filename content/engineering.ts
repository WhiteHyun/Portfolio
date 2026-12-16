// Short accounts for the bilingual homepage. The Korean articles cover the implementation in depth.
export const engineeringStories = [
  {
    id: 'test-reliability',
    en: {
      question: 'Why did a deliberately broken test pass?',
      answer: 'A cart test logged a state mismatch but still passed. I changed the expected value to something I knew was wrong. It passed again. I traced the problem to a missing test dependency in our staging build. After linking it, I ran the same test unchanged and watched it fail.',
    },
    ko: {
      question: '일부러 틀린 테스트가 왜 통과했을까?',
      answer: '장바구니 테스트에서 상태가 다르다는 로그가 찍혔는데 결과는 성공이었습니다. 기대값을 일부러 바꿔도 통과했습니다. 실패를 전달하는 경로를 따라가 보니 Staging 빌드에 테스트 지원 모듈이 빠져 있었습니다. 모듈을 연결한 뒤 같은 테스트를 그대로 돌려 실패하는 걸 확인했습니다.',
    },
  },
  {
    id: 'cart-rules',
    en: {
      question: 'Three coffees, one discount. What goes in the cart?',
      answer: 'One discounted coffee and two at full price, on separate lines. Before adding two new ways to order, I wrote tests for that split and for merging identical options. Then I moved those rules into one place so all three screens calculate the same price.',
    },
    ko: {
      question: '세 잔 중 한 잔만 할인되면 장바구니는 몇 줄일까?',
      answer: '할인 한 잔과 정상가 두 잔, 두 줄입니다. 추천 메뉴를 바로 담는 기능을 추가하기 전에 이 규칙과 같은 옵션끼리 합치는 동작부터 테스트로 남겼습니다. 그런 다음 메뉴 상세와 두 추천 영역이 한 곳에서 가격을 계산하도록 바꿨습니다.',
    },
  },
  {
    id: 'lens',
    en: {
      question: 'How do I test a screen before its API exists?',
      answer: 'I built Lens, a macOS proxy that can reply to a request with a local file. At PassOrder I used it to supply sample store rankings to the iOS Simulator. I could check how the app displayed the rankings while the backend was still in development.',
    },
    ko: {
      question: '서버가 준비되기 전에 화면을 어떻게 검증할까?',
      answer: '직접 만든 macOS 프록시 Lens는 요청에 맞춰 로컬 파일을 응답으로 돌려줄 수 있습니다. 패스오더의 매장 랭킹 API를 개발하는 동안 예시 응답을 만들어 iOS 시뮬레이터에서 실제 앱이 순위를 어떻게 보여주는지 확인했습니다.',
    },
  },
  {
    id: 'auth-session',
    en: {
      question: 'What did I miss when I changed token refresh?',
      answer: 'A successful refresh could sign people out. One networking stack treated a missing user ID in the response as a guest session. I rolled back the release, made both stacks use the same session check, and added regression tests before shipping again.',
    },
    ko: {
      question: '토큰 갱신에 성공했는데 왜 로그인이 풀렸을까?',
      answer: '갱신 응답에는 사용자 식별자가 없었습니다. 두 네트워크 계층 중 하나가 이 응답을 게스트로 해석한 게 문제였습니다. 배포를 되돌린 뒤 두 계층이 같은 기준으로 세션을 판단하도록 고치고, 회귀 테스트를 추가한 뒤 다시 배포했습니다.',
    },
  },
  {
    id: 'launch-crash',
    en: {
      question: 'Why did the app crash on first launch?',
      answer: 'When crashes appeared on first launch, I compared the SDK versions in our builds. CI had picked up a newer Firebase release. I found a matching issue upstream, shared who was affected, and proposed pausing the rollout and resubmitting with an earlier SDK.',
    },
    ko: {
      question: '첫 실행 때 앱이 꺼진 원인은 어디에 있었을까?',
      answer: '신규 설치 후 앱을 처음 열 때 크래시가 발생해 빌드별 SDK 버전을 비교했습니다. CI에서 Firebase 버전이 올라간 사실과 같은 증상의 공개 이슈를 확인했습니다. 팀에 영향 범위를 알리고, 점진 배포를 멈춘 뒤 이전 SDK로 재심사하는 방안을 제안했습니다.',
    },
  },
  {
    id: 'experiment-guide',
    en: {
      question: 'What would I check before the next A/B test?',
      answer: 'Our reorder experiment sent group assignments to Google Analytics, but the reports showed “(not set)”. I found that the property also needed to be registered as a custom dimension. I wrote a setup guide so teammates could check this before collecting data.',
    },
    ko: {
      question: '다음 실험을 시작할 동료에게 무엇을 남길까?',
      answer: '재주문 실험에서 그룹 정보를 보냈는데도 Google Analytics 보고서에는 ‘(not set)’만 보였습니다. 사용자 속성을 맞춤 측정기준으로 등록해야 한다는 걸 확인하고, 다음 실험을 준비하는 동료가 데이터 수집 전에 따라 할 수 있도록 등록 절차를 문서로 남겼습니다.',
    },
  },
]

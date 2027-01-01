---
title: Lens
summary: AI 코딩 에이전트와 함께 쓰는 macOS HTTP/HTTPS 디버깅 프록시
period: 2026.04 –
role: 개인 프로젝트
stack: [Swift 6, SwiftUI, SwiftNIO, TCA, Tuist, CloudKit, MCP]
links:
  Website: https://lens.whitehyun.com
  Releases: https://lens.whitehyun.com/releases/
featured: true
order: 1
resumeStack: [SwiftNIO, TLS, XPC]
resume:
  - SwiftNIO 기반 HTTP/HTTPS 프록시를 구현하고 TLS interception으로 요청·응답을 실시간 캡처
  - 여러 Map Local 규칙을 조건에 따라 평가해 요청별 응답을 돌려주는 rule engine을 설계해, 지연·오류 코드·빈 응답 같은 장애 상황을 백엔드 없이 재현
  - 시스템 권한이 필요한 네트워크 동작을 XPC로 분리해 앱 프로세스와 privileged process의 책임 경계를 구성
  - 패스오더에서 토큰 갱신 중 요청 경합을 재현하고, 서버 구현 전 매장 랭킹 응답을 만들어 iOS 시뮬레이터에서 화면을 검증
---

Proxyman, Charles 같은 트래픽 디버깅 도구를 직접 만들었습니다. Sparkle 자동 업데이트로 무료 배포 중입니다.

## 주요 기능

- HTTPS MITM 캡처, Breakpoint, Map Local·Rewrite 룰
- LiveKit WebRTC 흐름의 비트레이트·지터·손실 관측
- CloudKit으로 룰과 저장 요청을 다른 사용자와 공유
- Team Space에서 Mock API와 저장한 요청을 팀원과 함께 편집 (1.10)
- 두 요청을 나란히 놓고 차이만 비교 (1.12)

## 기술적 질문

### 프록시 엔진은 어떻게 구성했나요?

SwiftNIO 위에서 HTTP, CONNECT 터널, MITM 처리를 각각 파이프라인 핸들러로 나눴고, 엔진은 앱과 분리된 별도 패키지로 뒀습니다. 여러 Map Local 규칙을 조건에 따라 평가해 요청별 응답을 돌려주는 rule engine으로, 지연·오류 코드·빈 응답 같은 장애 상황을 백엔드 없이 재현합니다.

### 시스템 프록시를 건드리는 앱이 죽으면 어떻게 되나요?

시스템 권한이 필요한 네트워크 동작은 XPC로 연결한 권한 헬퍼로 분리했습니다. 앱이 비정상 종료되면 헬퍼 데몬이 이를 감지해 시스템 프록시 설정을 자동으로 되돌려, 사용자의 인터넷 연결이 끊긴 채로 남지 않게 했습니다.

### 7만 줄 넘는 코드는 어떻게 관리하나요?

약 7.2만 줄의 단일 타깃을 Tuist 모듈로 나누고, 상태 관리는 TCA로 점진적으로 옮기고 있습니다.

## AI 활용

Lens는 AI 코딩 에이전트가 직접 네트워크 트래픽을 볼 수 있게 하는 데 초점을 뒀습니다.

- MCP 서버와 `lens` CLI를 제공해, Claude Code·Codex·Cursor가 캡처한 요청과 응답을 직접 조회하고 원인을 찾을 수 있습니다.
- 캡처된 응답 본문이 에이전트에게 지시문처럼 읽히는 프롬프트 인젝션을 막기 위해, MCP는 기본으로 꺼져 있고 읽기 전용이며 민감한 헤더는 가려서 전달합니다.
- 실무 QA에서는 에러 상황과 토큰 만료 직후 재요청 경합을 재현하는 데 쓰고 있습니다.

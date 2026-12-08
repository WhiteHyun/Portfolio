---
title: WeTri
summary: 달리기·수영·사이클을 실시간 랜덤 매칭으로 함께 경쟁하는 운동 앱
period: 2023.11 – 2023.12
role: 네이버 부스트캠프 8기 그룹 프로젝트 (iOS 3명, BE 2명)
stack: [Swift, UIKit, Combine, HealthKit, WebSocket, Tuist, GitHub Actions]
links:
  GitHub: https://github.com/boostcampwm2023/iOS08-WeTri
featured: true
order: 4
---

6주간 진행한 그룹 프로젝트입니다. PR 47개를 머지하며 프로젝트 기반부터 실시간 운동 세션, 0.1 배포까지 맡았습니다.

## 맡은 일

- **개발 환경**: Tuist 구성, Makefile로 모듈·Demo 앱 생성, GitHub Actions CI(빌드·테스트·SwiftFormat)
- **실시간 운동 세션**: HealthKit 데이터를 WebSocket으로 공유하는 세션 화면과 운동 요약·지도 화면
- **공통 모듈**: CombineCocoa 확장 구현(커버리지 100%), 네트워크 모듈 Trinet의 WebSocket Provider, Logger
- **앱 흐름**: Splash·토큰 재발급, AppCoordinator, 프로필·설정 화면

Feature별 Demo 앱 구조로 기능 개발 시 빌드 시간을 80% 줄였습니다(팀 측정).

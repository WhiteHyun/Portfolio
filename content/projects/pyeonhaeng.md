---
title: 편행
summary: 여러 편의점의 할인 행사를 한눈에 모아 보는 iOS 앱
period: 2023.05 –
role: 사이드 프로젝트 (iOS 3명)
stack: [Swift, SwiftUI, Swift Package, URLProtocol]
links:
  GitHub: https://github.com/PyeonHaeng/PyeonHaeng-iOS
featured: false
order: 5
---

## 기술 포인트

- **Swift Package 모듈화**: 디자인 시스템 확인용 앱 타깃을 코드 복사 없이 모듈 참조만으로 구성
- **단방향 View–ViewModel**: `State` 출력과 `trigger(_:)` 입력, 프로토콜로 추상화해 테스트 용이성 확보
- **Mock 네트워킹**: API 완성 전에도 `URLProtocol`과 Mock JSON으로 화면 개발

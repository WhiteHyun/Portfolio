---
period: 2025.12 배포
role: OCR Feature 모듈 설계·구현
stack: [SwiftUI, TCA, Vision, AVFoundation, UIKit]
result: 장바구니·재주문·패스머니 3곳에 같은 모듈 적용
---

## 배경

패스오더 iOS는 Feature 단위로 모듈이 나뉘어 있긴 했지만, 다른 Feature가 필요할 때 Protocol만 의존하는 구조는 아니었습니다. 모듈을 나눈 의미가 크지 않았고, 팀에서는 일단 원모듈로 합친 뒤 마이크로 피처 아키텍처로 조금씩 떼어 내기로 결정했습니다.

그 결정 이후 진행한 Feature 모듈이 카드 OCR이었습니다.

![모듈 구조 이전과 이후: 원모듈에서 OCR을 Feature 모듈로 떼어 한 방향으로만 의존하고, 로깅은 Protocol로 주입](/images/experience/passorder/card-ocr/before-after.svg)

## Feature로 분리한 이유

카드 OCR은 장바구니, 재주문, 패스머니에서 쓰는 흐름입니다. 하지만 각 화면이 OCR 내부 구조까지 알 필요는 없었습니다. 그리고 OCR 쪽에는 API를 요청하는 곳이 없어서, 원모듈의 Service에 의존하지 않고 떼어 내기 쉬웠습니다.

## 적용한 내용

결제 흐름은 UIKit 기반이라, 전체를 다시 만들지 않고 OCR 화면만 SwiftUI로 작성했습니다.

- SwiftUI 화면은 UIHostingController로 감싸 기존 Coordinator에서 띄우도록 해서, 기존 결제 코드 수정을 줄였습니다.
- 카드 인식은 Vision을 쓰고, 잘못 읽은 번호는 Luhn 검증으로 거릅니다. 사전 조사에서 카드를 가로·세로 어느 방향으로 들어도 인식되는 것을 확인했습니다.
- 카메라 프리뷰는 기존 AVFoundation 구현을 UIViewRepresentable로 감싸 재사용했습니다.
- TCA 기반 MicroFeature 모듈과 Demo 앱으로 따로 개발하고, 각 화면에서는 같은 모듈을 붙였습니다.

## 아쉬웠던 점

유저 행동 기록 같은 로깅을 붙이면서 결국 API 요청이 필요해졌습니다. 원모듈에만 있는 Service를 OCR 모듈에서 의존하면 양방향 의존이 되기 때문에, 로깅은 Protocol로 열어 두고 원모듈 쪽에서 구현을 넣어 주는 방식(DIP)으로 대응했습니다.

---
title: 크래시만 막았다면 동의한 사용자의 결제가 멈췄을 것이다
date: 2027-01-02
description: 약관 시트에서 continuation이 두 번 resume되던 크래시를 고치며, 중복 호출을 막는 것만으로는 부족했던 이유를 정리했습니다.
tags: [Swift, Concurrency, UIKit]
---

Crashlytics에 continuation을 잘못 사용했다는 크래시가 올라왔습니다.

```
SWIFT TASK CONTINUATION MISUSE: tried to resume its continuation
more than once
```

한 번만 불려야 할 `resume`이 두 번 불렸다는 뜻입니다. 그래서 어딘가에서 호출이 중복되고 있다는 걸 알았습니다.

크래시는 주문 화면의 전자금융거래 약관 시트에서 났습니다. 약관 내용을 읽고 돌아와서 동의하면 앱이 종료됐고, 읽지 않고 바로 동의하면 문제가 없었습니다.

## 콜백을 async로 바꾼 코드

약관 시트는 UIKit 화면이고 결과를 콜백으로 알려줍니다. 결제 흐름은 `async` 함수라서, 그 사이를 `withCheckedContinuation`으로 이어 두었습니다. 아래는 구조만 남기고 줄인 코드입니다.

```swift
func presentTermsSheet() async -> Bool {
    await withCheckedContinuation { continuation in
        let sheet = TermsSheetViewController()

        // 약관 보기: 상세 화면에서 돌아오면 시트를 다시 띄운다
        sheet.onShowDetail = {
            self.presentTermsDetail(onClose: {
                Task {
                    let agreed = await self.presentTermsSheet()
                    continuation.resume(returning: agreed)
                }
            })
        }

        // 시트가 닫히면 동의 여부를 돌려준다
        sheet.onDismiss = { agreed in
            continuation.resume(returning: agreed)
        }

        present(sheet)
    }
}
```

`onShowDetail`과 `onDismiss`를 따로 보면 이상한 곳이 없습니다. 문제는 **둘 다 불리는 경로가 있다**는 점이었습니다.

## 약관 보기를 누르면 생기는 일

시트는 `viewWillDisappear`에서 `onDismiss`를 불렀습니다. 그래서 약관을 보려고 시트가 닫힐 때도 결과가 전달됐습니다.

1. 약관 보기를 누르면 시트가 닫히고, `onDismiss(false)`가 불립니다. **첫 번째 resume**입니다.
2. 상세 화면에서 돌아오면 시트가 다시 뜹니다.
3. 여기서 동의하면 결과가 처음 continuation으로 전달됩니다. **두 번째 resume**입니다.

continuation은 정확히 한 번만 resume해야 합니다. `CheckedContinuation`은 두 번째 resume을 발견하면 앱을 종료합니다. Crashlytics에 남은 기록이 바로 이 두 번째 호출이었습니다.

## 중복 호출만 막으면 생기는 일

호출이 중복되는 문제이니, 두 번째 호출을 무시하면 크래시는 막을 수 있습니다.

```swift
var didResume = false
let resume: (Bool) -> Void = { agreed in
    guard !didResume else { return }
    didResume = true
    continuation.resume(returning: agreed)
}
```

그런데 고치면서 보니 이것만으로는 부족했습니다. 먼저 도착한 값은 1번의 `false`이고, 나중에 온 `true`는 버려지기 때문입니다. 글을 쓰면서 같은 호출 순서를 작은 코드로 재현해 보니 결과는 이렇게 달랐습니다.

| 수정 | 사용자가 동의했을 때 결과 |
| --- | --- |
| 수정 전 | 크래시 |
| 중복 호출만 막음 | `false`, 동의하지 않은 것으로 처리 |
| 닫힌 이유까지 구분 | `true`, 결제 계속 |

결제 흐름은 `false`를 받으면 조용히 멈춥니다. 사용자는 동의했는데 아무 일도 일어나지 않고, 크래시 기록도 남지 않습니다. 눈에 띄는 버그가 찾기 어려운 버그로 바뀌는 셈이라, 중복을 막는 데서 끝내지 않고 `false`가 왜 먼저 오는지를 고치기로 했습니다.

## 닫힌 것과 거절한 것은 다르다

근본 원인은 시트가 **닫힘을 곧 거절로 전달한 것**이었습니다. 약관을 보러 가려고 닫힌 시점에는 사용자가 아직 아무것도 결정하지 않았습니다. 그래서 이때는 결과를 보내지 않도록 했습니다.

```swift
private var isLeavingToShowDetail = false

override func viewWillDisappear(_ animated: Bool) {
    super.viewWillDisappear(animated)
    if !isLeavingToShowDetail {
        onDismiss?(isAgreed)
    }
}
```

약관 보기 버튼을 누를 때 `isLeavingToShowDetail`을 켭니다. 결과는 다시 띄운 시트에서 한 번만 정해집니다.

`didResume` 확인도 함께 남겼습니다. 시트의 수정은 **올바른 값을 전달**하고, `didResume`은 콜백이 예상보다 많이 불려도 **앱이 종료되지 않게** 합니다. 역할이 다릅니다.

## 아직 남은 것

- **반대 경우는 막지 못합니다.** 어떤 콜백도 불리지 않으면 continuation이 끝나지 않고 결제 흐름도 계속 기다립니다. 한 번도 안 부르는 경로가 없는지는 따로 확인해야 합니다.
- **이 경로를 지키는 테스트가 없습니다.** 시트를 가짜로 바꿔 "약관 보기 → 돌아와서 동의"가 `true`를 한 번만 돌려주는지 확인하는 테스트가 필요합니다.

콜백을 continuation으로 감쌀 때 확인할 것은 세 가지입니다.

1. 이 콜백은 어떤 경로에서 불리는가?
2. 두 번 불리거나, 한 번도 안 불리는 경로가 있는가?
3. 여러 번 불린다면 **먼저 온 값이 맞는 값인가?**

처음 두 질문은 크래시와 멈춤을 막습니다. 이번 버그에서 중요했던 건 세 번째였습니다.

---
title: 약관을 읽고 돌아와 동의하면 앱이 종료되던 문제
date: 2027-01-02
description: 약관 시트에서 continuation이 두 번 resume되던 크래시의 원인과, 중복 호출만 막지 않고 시트까지 고친 이유를 적었습니다.
tags: [Swift, Concurrency, UIKit]
---

Crashlytics에 continuation을 잘못 사용했다는 크래시가 올라왔습니다.

```
SWIFT TASK CONTINUATION MISUSE: tried to resume its continuation
more than once
```

한 번만 불려야 할 `resume`이 두 번 호출됐다는 로그였습니다.

크래시는 주문 화면의 전자금융거래 약관 시트에서 발생했습니다. 약관 내용을 읽고 돌아와서 동의하면 앱이 종료됐고, 읽지 않고 바로 동의하면 문제가 없었습니다.

## 콜백을 async로 감싼 구조

약관 시트는 UIKit 화면이고 결과를 콜백으로 넘겨줍니다. 결제 흐름은 `async` 함수라 그 사이를 `withCheckedContinuation`으로 이어 두었습니다. 구조만 남기고 줄이면 이렇습니다.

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

`onShowDetail`과 `onDismiss`를 따로 보면 별문제 없어 보이지만, 실제로는 둘 다 불리는 경로가 있었습니다.

## 약관 보기를 눌렀을 때의 흐름

시트의 `viewWillDisappear`에서 `onDismiss`를 호출하고 있었습니다. 약관 상세를 보려고 시트가 닫힐 때도 결과가 전달된 겁니다.

약관 보기를 누르면 시트가 닫히면서 `onDismiss(false)`가 먼저 불립니다. 여기서 첫 번째 resume이 일어납니다. 이후 상세 화면에서 돌아오면 시트가 다시 뜨고, 여기서 동의하면 처음 만들어 둔 continuation으로 결과가 또 넘어갑니다. `CheckedContinuation`은 두 번째 resume을 만나면 앱을 종료시키기 때문에 Crashlytics에 기록이 남았습니다.

## 중복 호출만 막았을 때의 문제

중복 호출이 원인이니 두 번째 호출을 무시하면 크래시는 막을 수 있습니다.

```swift
var didResume = false
let resume: (Bool) -> Void = { agreed in
    guard !didResume else { return }
    didResume = true
    continuation.resume(returning: agreed)
}
```

그런데 고치면서 보니 이것만으로는 부족했습니다. 먼저 도착한 값이 약관 보기를 누를 때 넘어온 `false`이고, 나중에 온 `true`는 버려지기 때문입니다. 글을 쓰면서 같은 호출 순서를 작은 코드로 재현해 봤습니다.

| 수정 | 사용자가 동의했을 때 결과 |
| --- | --- |
| 수정 전 | 크래시 |
| 중복 호출만 막음 | `false`, 동의하지 않은 것으로 처리 |
| 닫힌 이유까지 구분 | `true`, 결제 계속 |

결제 흐름은 `false`를 받으면 그대로 멈춥니다. 사용자는 동의했는데 아무 일도 일어나지 않고, 크래시 기록도 남지 않습니다. 그래서 `false`가 먼저 오는 원인도 같이 고쳤습니다.

## 시트가 닫히는 이유 구분하기

약관을 보러 가려고 시트가 닫히는 시점에는 사용자가 아직 아무것도 결정하지 않았습니다. 이때는 결과를 보내지 않도록 `isLeavingToShowDetail`을 추가했습니다.

```swift
private var isLeavingToShowDetail = false

override func viewWillDisappear(_ animated: Bool) {
    super.viewWillDisappear(animated)
    if !isLeavingToShowDetail {
        onDismiss?(isAgreed)
    }
}
```

약관 보기 버튼을 누를 때 이 값을 켜 두면, 결과는 다시 띄운 시트에서 한 번만 정해집니다.

`didResume` 확인도 함께 남겼습니다. 시트 쪽 수정은 올바른 값을 전달하기 위한 것이고, `didResume`은 콜백이 예상보다 많이 불려도 앱이 종료되지 않게 막는 용도입니다.

## 아직 남은 것

반대 경우는 막지 못했습니다. 어떤 콜백도 불리지 않으면 continuation이 끝나지 않고 결제 흐름도 계속 기다리게 됩니다. 한 번도 안 부르는 경로가 없는지는 따로 확인해야 합니다.

이 경로를 지키는 테스트도 아직 없습니다. 시트를 가짜로 바꿔, 약관을 보고 돌아와 동의했을 때 `true`가 한 번만 넘어오는지 확인하는 테스트가 필요합니다.

---
period: 2026.02 – 2026.12
role: 환경 분리, 파이프라인 설계·구현
stack: [GitHub Actions (self-hosted), Fastlane, TestFlight, Firebase App Distribution]
result: App Store 심사 제출과 테스트 배포 자동화. 2026년 3~12월 130건 처리
---

## 배경

패스오더 서버 환경은 Develop, Staging, Production 세 개이고, Production은 X-QA 헤더 값에 따라 Pre-Production으로 처리되기도 합니다.

다른 팀원들이 이 중 한 환경으로 iOS 빌드를 배포해 달라고 Slack에서 iOS를 태그해 요청하는 일이 잦았습니다.

![2025년 10월, Slack에서 iOS 파트를 태그해 스테이징 빌드를 요청한 메시지. 답글 43개](/images/experience/passorder/release-pipeline/1014-request.jpg)

스테이징 빌드를 올리고 1시간쯤 뒤에 프로덕션 X-QA True 빌드 요청이 이어지기도 했습니다.

![스테이징 빌드 업로드 1시간 뒤 프로덕션 X-QA True 빌드를 추가로 요청한 스레드](/images/experience/passorder/release-pipeline/1014-thread.jpg)

요청이 올 때마다 하던 작업을 멈추고, 로컬에서 최신 배포 버전 브랜치로 옮겨 배포했습니다. 아카이빙, App Store 업로드, dSYM 업로드, App Distribution까지 전부 개발자 Mac에서 Fastlane으로 돌렸기 때문에, 배포가 끝날 때까지 그 Mac으로는 개발을 할 수 없었습니다. 당시에는 git worktree도 몰라서 브랜치를 오가는 것 자체가 부담이었습니다.

2026년 1월 23일 2시 35분에 X-QA False 스테이징 빌드 요청을 받고 바로 빌드를 시작했는데, 빌드 중에 Mac 디스크가 가득 차서 업로드가 실패했습니다. DerivedData를 지우고 다시 올렸지만 받는 쪽에서 프로파일 문제로 설치가 되지 않았고, 3시 31분에 다른 팀원이 대신 빌드해 줬습니다. 빌드 하나에 1시간 가까이 두 사람이 묶였습니다.

![X-QA False 스테이징 빌드 요청. 답글 41개](/images/experience/passorder/release-pipeline/0123-request.jpg)

![요청을 받고 로컬에서 빌드를 시작한 스레드](/images/experience/passorder/release-pipeline/0123-thread-1.jpg)

![Mac 저장 공간 491.64GB/494.38GB 사용 중, 업로드 후 인증서 오류로 설치 실패](/images/experience/passorder/release-pipeline/0123-thread-2.jpg)

![No space left on device 오류와 DerivedData 정리 후 재업로드](/images/experience/passorder/release-pipeline/0123-thread-3.jpg)

![재업로드 후에도 설치가 되지 않아 다른 팀원이 대신 빌드](/images/experience/passorder/release-pipeline/0123-thread-4.jpg)

## 해결 과정

기존 Fastlane 작업을 self-hosted GitHub Actions 러너로 옮겨, 배포가 개발자 Mac에서 돌지 않게 했습니다.

환경별 요청에 하나씩 대응하지 않도록 심사 제출을 기준점으로 잡았습니다. main에 머지되면 버전 태그가 생성되고 App Store 심사 제출이 진행되며, 이어서 같은 시점의 코드로 Develop, Staging, Pre-Production 빌드를 각각 아카이브해 TestFlight와 Firebase App Distribution에 배포합니다. 진행 상황은 Slack 스레드로 단계별로 알립니다.

이 작업 전에 앱도 환경별로 Bundle ID를 분리해서, 세 환경의 앱을 한 기기에 따로 설치할 수 있게 해 두었습니다.

![환경 분리 후 App Distribution에서 환경별 앱을 따로 설치하도록 팀에 공유한 안내 (2026.03.06)](/images/experience/passorder/release-pipeline/0306-announce.jpg)

이후에는 빌드 번호를 datetime 기반으로 바꾸고, 인증서는 fastlane match로 관리하도록 정리했습니다.

## 결과

개발자가 로컬에서 브랜치를 바꾸거나 빌드가 끝날 때까지 기다릴 필요가 없어졌습니다. 심사 제출 시점의 빌드가 세 환경에 자동으로 올라가서, 환경별 배포 요청을 받아 따로 처리하던 일도 줄었습니다.

11월까지는 main에 머지하면 아래처럼 진행됐습니다. 2.161.0은 7시 8분에 시작해 심사 제출과 세 환경 배포까지 8시 35분에 끝났습니다.

![2.161.0 배포 스레드. Phase 1 App Store 심사 제출 후 Phase 2에서 Develop, Staging, PreProduction 순서로 TestFlight·Firebase·dSYM 배포](/images/experience/passorder/release-pipeline/cd-bot-thread.jpg)

3월 23일 첫 적용부터 12월 28일까지 릴리즈 46건, 필요할 때 따로 실행하는 테스트 배포 84건을 이 파이프라인으로 처리했습니다. 테스트 배포는 7월부터 집계했습니다.

## 빌드와 업로드 분리

배포가 늘면서 빌드 머신이 업로드까지 붙잡고 있는 시간이 문제가 됐습니다. 업로드하는 동안에는 Xcode 빌드가 필요 없는데도 다음 빌드가 기다려야 했습니다.

12월 23일에 빌드와 업로드를 다른 러너에서 실행하도록 나눴습니다. 쓰지 않던 Develop 배포와 TestFlight 업로드도 이때 제거해서, 지금은 심사 제출 후 Staging과 PreProduction 빌드를 Firebase로 배포합니다.

테스트 배포 한 건이 빌드 머신을 쓰는 시간은 중앙값 기준 20분 50초(5건)에서 11분 36초(3건)로 줄었습니다. 분리한 뒤의 표본이 아직 적고 TestFlight 업로드를 뺀 효과도 섞여 있어서, 배포가 더 쌓이면 다시 확인할 예정입니다.

_스크린샷의 팀원 이름과 프로필 사진, 배포 전 기능 이름은 가렸습니다._

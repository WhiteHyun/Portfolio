// Shared by the English portfolio, printable CV and /resume.pdf.
// After editing, run npm run resume to rebuild the PDF from the static export.
export const cvEn = {
  intro: 'I build payment and account features for PassOrder, a coffee ordering app in South Korea. I also built Lens, a macOS proxy for debugging network traffic.',
  company: 'Paytalab',
  product: 'PassOrder',
  date: 'Dec 2024 – Present',
  url: 'https://apps.apple.com/kr/app/id1350702018',
  achievements: [
    {
      topic: 'auth-session',
      title: 'How I reduced authorization failures on iOS',
      summary: 'Cut weekly authorization failures from **492 to 42**.',
      detail: 'Cut weekly authorization failures from **492 to 42** in nine weeks. Routed both networking stacks through a Swift actor that checks session requirements and combines concurrent token refreshes. Added regression tests after rolling back a release that logged users out.',
    },
    {
      topic: 'release-pipeline',
      title: 'Moving iOS releases off developers’ Macs',
      summary: 'Saved **about an hour per release** by automating distribution.',
      detail: 'Saved **about an hour per release** by moving Fastlane to GitHub Actions. Merging to main submits the app for review and distributes builds to three test environments.',
    },
    {
      topic: 'card-ocr',
      title: 'Adding SwiftUI card scanning to a UIKit app',
      summary: 'Added SwiftUI card scanning to **3 payment entry points**.',
      detail: 'Integrated a SwiftUI card scanner at **three entry points** in a UIKit payment flow. Packaged Vision OCR and Luhn validation in a reusable TCA module.',
    },
  ],
  otherWork: [
    'Fixed a session identifier bug at cold start, reducing daily HTTP 422 errors on the analytics API from **over 500,000 to zero**.',
    'Designed and shipped an account deletion flow on iOS. The share of users who stopped before deleting their account rose from **7.85% to 9.43%**.',
    'Built an AI-assisted workflow for the iOS and Android teams to turn specs into implementation plans, review changes for crash risks and keep Jira in sync with pull requests.',
  ],
  skills: [
    ['iOS and macOS', 'Swift, Swift Concurrency, UIKit, SwiftUI, TCA, RxSwift, SwiftNIO'],
    ['Build and release', 'Tuist, Fastlane, GitHub Actions, TestFlight, Firebase App Distribution'],
  ],
  projects: [
    {
      slug: 'lens',
      summary: 'A macOS proxy for debugging HTTP and HTTPS traffic.',
      detail: 'Built a macOS debugging proxy with SwiftNIO. Its rule engine simulates latency, errors and empty responses without a live backend. I used it in QA to reproduce a race during token refresh. A separate XPC helper handles privileged network operations.',
    },
    {
      slug: 'jlpt-plus',
      summary: 'Spaced repetition for Japanese vocabulary.',
      detail: 'Built a vocabulary app for Korean learners of Japanese. It schedules reviews for 7,705 words across five JLPT levels and sets daily goals based on the exam date.',
    },
    {
      slug: 'flip-clock',
      summary: 'A desk clock for older iPhones and iPads.',
      detail: 'Launched an iPhone and iPad desk clock in 2022. Added focus timers, Live Activities, Home Screen widgets and in-app purchases with StoreKit.',
    },
    {
      slug: 'wetri',
      summary: 'Live workout races with HealthKit and WebSockets.',
      detail: 'Built real-time workout sessions using HealthKit and WebSockets in a five-person team. Set up Tuist and CI. Our team measured an 80% reduction in feature build time using standalone demo apps.',
    },
    {
      slug: 'dtomacro',
      summary: 'An open-source Swift macro for JSON decoding.',
      detail: 'Published a Swift macro that generates CodingKeys and JSON decoding code.',
    },
  ],
  additionalProjects: {
    pyeonhaeng: 'An iOS app that collects convenience store promotions. Our three-person team used Swift packages for shared UI and URLProtocol to test screens with local JSON before the API was ready.',
    'next-turn': 'A board game timer for two to eight players. A tap starts the next turn, with a two-second undo window and sound and haptic alerts.',
    plub: 'A community app for organizing meetups. Our iOS team separated view model inputs and outputs to test app logic without UIKit.',
    'xcode-ps-template': 'A shell script that creates Xcode source files for coding problems from LeetCode, Programmers and Baekjoon.',
  } as Record<string, string>,
  education: [
    { title: 'Incheon National University', degree: 'B.S. in Computer Science and Engineering', date: 'Feb 2025' },
    { title: 'NAVER Boostcamp', degree: 'Web & Mobile, iOS track, 8th cohort', date: 'Jul – Dec 2023' },
  ],
  awards: [
    'Gold Prize, CSE Graduation Project Exhibition (2nd of 53 teams)',
    'Silver Prize, INU Code Festival (4th of 59 participants)',
  ],
}

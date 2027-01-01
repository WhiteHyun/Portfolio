// Shared by the English portfolio, printable CV and /resume.pdf.
// After editing, run npm run resume to rebuild the PDF from the static export.
export const cvEn = {
  intro: 'I work on checkout at PassOrder, a Korean coffee ordering app. When a bug is hard to reproduce, I use Lens, a macOS proxy I built to control what the app gets back from the server.',
  resumeIntro: 'I build checkout and payment features at PassOrder, a coffee ordering app. I also built Lens, a macOS proxy for reproducing network bugs.',
  relocation: 'Seoul, South Korea · Open to relocation · Visa sponsorship required',
  company: 'Paytalab',
  product: 'PassOrder',
  date: 'Dec 2024 – Present',
  url: 'https://apps.apple.com/kr/app/id1350702018',
  achievements: [
    {
      topic: 'test-reliability',
      label: 'Test reliability',
      brief: 'Fixed **28 tests** without weakening assertions after restoring TCA failure reporting in Swift Testing.',
      title: 'Why a deliberately broken test still passed',
      summary: 'Restored failure reporting for **TCA tests** in staging.',
      detail: 'Found why failing TCA assertions went unreported in Swift Testing. Verified the fix with a deliberately broken test and corrected **28 existing tests** without weakening their checks.',
    },
    {
      topic: 'cart-rules',
      label: 'Cart pricing',
      brief: 'Unified discount and option rules across **three cart entry points** and verified them with characterization tests.',
      title: 'Keeping discounts consistent across three ways to order',
      summary: 'Unified discount and option rules across **three cart entry points**.',
      detail: 'Captured discount and option rules in characterization tests before extracting shared cart logic for **three entry points**. Added dessert recommendations and tracked impressions and taps.',
    },
    {
      topic: 'auth-session',
      label: 'Token refresh',
      brief: 'Used a Swift actor to prevent duplicate refreshes across two networking stacks. Weekly authorization failures fell from **394 before relaunch to 42 in week nine**.',
      title: 'What I missed in a token refresh rollout',
      summary: 'Coordinated token refresh across **two networking stacks**.',
      detail: 'Used a Swift actor to share one token refresh across two networking stacks. Rolled back a release that signed users out, fixed session detection and added regression tests. Weekly authorization failures fell from **394 before relaunch to 42 in week nine**.',
    },
    {
      topic: 'release-pipeline',
      label: 'Releases',
      brief: 'Automated App Store submissions and test builds with GitHub Actions and Fastlane. The pipeline handled **130 deployments** from March to December 2026.',
      title: 'Moving iOS releases off developers’ Macs',
      detail: 'Moved Fastlane to GitHub Actions so a merge to main submits the app for review and distributes test builds. It handled **130 deployments** from March to December 2026: 46 releases and 84 on-demand test builds.',
    },
    {
      topic: 'card-ocr',
      label: 'Card scanning',
      brief: 'Integrated one SwiftUI scanner into **three UIKit payment flows**, using Vision OCR and Luhn validation.',
      title: 'Adding SwiftUI card scanning to a UIKit app',
      detail: 'Integrated a SwiftUI card scanner into three UIKit payment flows. Packaged Vision OCR and Luhn validation in a reusable TCA module.',
    },
  ],
  aiWorkflow: {
    label: 'AI code review',
    brief: 'Analyzed how the iOS team responded to AI review comments, then rewrote the review prompts to cut false positives and flag only issues backed by the diff.',
  },
  skills: [
    ['iOS and macOS', 'Swift, Swift Concurrency, UIKit, SwiftUI, TCA, RxSwift, SwiftNIO'],
    ['Build and release', 'Tuist, Fastlane, GitHub Actions, TestFlight, Firebase App Distribution'],
  ],
  projects: [
    {
      slug: 'lens',
      summary: 'A macOS proxy for debugging HTTP and HTTPS traffic.',
      detail: 'Built a SwiftNIO proxy with an XPC helper for privileged operations. Used it at PassOrder to simulate store rankings in the iOS Simulator and reproduce a race during token refresh.',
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

// English CV for Germany/EU applications (tabular Lebenslauf style: dates on the left, newest first,
// no photo, up to 2 pages). Facts mirror content/resume.ts — update both when something changes.

export interface CvRow {
  date: string
  title: string
  org?: string
  url?: string
  lines?: string[]
  /** One line under the title, for dates that need context */
  note?: string
  /** Supporting document, linked after the row */
  proof?: { label: string; url: string }
}

export const cvEn = {
  role: 'iOS Developer',
  profile:
    'iOS developer at PassOrder, a Korean coffee pre-order app (App Store ★4.9, 41k ratings). I work on payment and account flows, and on the shared foundations other features rely on: authentication sessions, the release pipeline and feature modules. I automate repetitive team work, and I build my own developer tools.',
  experience: [
    {
      date: '12/2024 – present',
      title: 'iOS Developer',
      org: 'Paytalab (PassOrder)',
      url: 'https://apps.apple.com/kr/app/id1350702018',
      lines: [
        'Cut weekly iOS authorization failures from **492 to 42** (9 weeks after release) by routing the legacy and new network layers through one actor-based gate: each request declares the session it needs, and token recovery runs once (single-flight). The first release caused a logout regression; I reverted it the next day, fixed it with regression tests and re-released.',
        'Moved releases from developers’ Macs to self-hosted GitHub Actions. One merge to main now submits the build for App Store review and ships Develop, Staging and Pre-Production builds to TestFlight and Firebase App Distribution — 4 manual steps removed and about **1 hour** per release returned to development.',
        'Extracted card OCR (SwiftUI, Vision, Luhn check) into a standalone TCA feature module while the team moved from a monolith to micro-features; embedded it in the UIKit payment flow via UIHostingController at **3 entry points**, injecting logging through a protocol to avoid a circular dependency.',
        'Fixed a cold-start session identifier bug that caused **500k+** HTTP 422 errors per day on the user-event logging API, bringing them to zero.',
        'Designed and shipped an iOS-first account-deletion retention flow; the deletion abort rate rose from 7.85% to 9.43% (**+1.58 pp**).',
        'Built an AI-assisted development workflow (requirements and design docs from specs, Figma and API specs; parallel review of code, crash risk and completeness; PR–Jira sync) now used by the whole iOS and Android team.',
      ],
    },
  ] as CvRow[],
  skills: ['Swift', 'Swift Concurrency', 'UIKit', 'SwiftUI', 'TCA', 'RxSwift', 'Tuist', 'SwiftNIO', 'Fastlane', 'GitHub Actions'],
  projects: [
    {
      date: '04/2026 – present',
      title: 'Lens',
      org: 'macOS HTTP/HTTPS debugging proxy for use with AI coding agents — lens.whitehyun.com',
      url: 'https://lens.whitehyun.com',
      lines: [
        'HTTP/HTTPS proxy on SwiftNIO with TLS interception to capture requests and responses live.',
        'Rule engine for Map Local rules to reproduce delays, error codes and empty responses without a backend; privileged networking split into an XPC helper.',
        'Used at work in QA to reproduce error cases and a token-refresh race.',
      ],
    },
    { date: '10/2026 – present', title: 'JLPT+', org: 'Vocabulary review app for Korean JLPT learners (App Store)', url: 'https://whitehyun.com/projects/jlpt-plus/' },
    { date: '10/2022 – present', title: 'Flip Clock', org: 'Flip clock app that turns old iPhones and iPads into desk clocks (App Store)', url: 'https://whitehyun.com/projects/flip-clock/' },
    { date: '11/2023 – 12/2023', title: 'WeTri', org: 'Workout app with real-time random matching — Naver Boostcamp team project (3 iOS, 2 BE)', url: 'https://whitehyun.com/projects/wetri/' },
    { date: '05/2023 – present', title: 'PyeonHaeng', org: 'iOS app collecting convenience-store promotions in one place (3 iOS)', url: 'https://whitehyun.com/projects/pyeonhaeng/' },
    { date: '08/2024', title: 'DTOMacro', org: 'Open-source Swift macro that reduces JSON parsing code for API models', url: 'https://github.com/WhiteHyun/DTOMacro' },
  ] as CvRow[],
  education: [
    { date: '03/2016 – 02/2025', title: 'B.S. in Computer Science and Engineering', org: 'Incheon National University, South Korea', note: 'Studied until mid-2017, then mandatory military service (discharged 04/2019). Returned 09/2019, completed coursework 12/2022, degree conferred 02/2025.' },
    { date: '07/2023 – 12/2023', title: 'Naver Boostcamp Web·Mobile, 8th cohort — iOS track', org: 'Completed challenge and membership phases' },
  ] as CvRow[],
  awards: [
    { date: '2021', title: 'Gold Prize, CSE Graduation Project Exhibition', org: '2nd of 53 teams, Incheon National University' },
    { date: '2021', title: 'Silver Prize, INU Code Festival 2021', org: '4th of 59 participants' },
  ] as CvRow[],
  languages: [
    { date: 'Korean', title: 'Native' },
    { date: 'Japanese', title: 'Advanced — fluent conversation', org: 'JLPT N3, top 9% (01/2025)', proof: { label: 'Certificate (PDF)', url: 'https://whitehyun.com/files/jlpt-n3-certificate.pdf' } },
    { date: 'English', title: 'Conversational — everyday conversation' },
  ] as CvRow[],
}

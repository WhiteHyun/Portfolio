import type { Metadata } from 'next'
import Link from 'next/link'
import { generateThemingScript } from '@seed-design/css/theming'
import { site } from '../lib/site'
import { ThemeToggle, themeInitScript } from '../components/ThemeToggle'
import '@seed-design/css/base.css'
import './globals.css'

// SEED 테마 스크립트: <html>에 data-seed-color-mode / data-seed-user-color-scheme을 달아
// 시스템 라이트·다크 설정에 맞는 토큰 값이 적용되게 합니다. 첫 페인트 전에 실행되도록 <head>에 인라인합니다.
const seedThemingScript = generateThemingScript({ mode: 'system' })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s — ${site.handle}` },
  description: site.description,
  alternates: {
    canonical: '/',
    types: { 'application/rss+xml': '/rss.xml' },
  },
  openGraph: {
    type: 'website',
    siteName: site.handle,
    title: site.title,
    description: site.description,
    url: site.url,
    locale: 'ko_KR',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/manifest.json',
}

const nav = [
  { href: '/projects/', label: 'Projects' },
  { href: '/blog/', label: 'Blog' },
  { href: '/resume/', label: 'Resume' },
]

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: seedThemingScript }} />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link
          rel="stylesheet"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body>
        <a className="skip-link" href="#main">
          본문으로 건너뛰기
        </a>
        <header className="site-header">
          <Link href="/" className="site-logo">
            {site.handle}
          </Link>
          <nav aria-label="주요 메뉴">
            <ul className="site-nav">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
        </header>
        <main id="main" className="site-main">
          {children}
        </main>
        <footer className="site-footer">
          <span>© {new Date().getFullYear()} {site.nameEn}</span>
          <span className="site-footer-links">
            <a href={`mailto:${site.email}`}>Email</a>
            <a href={site.links.github}>GitHub</a>
            <a href="/rss.xml">RSS</a>
          </span>
        </footer>
      </body>
    </html>
  )
}

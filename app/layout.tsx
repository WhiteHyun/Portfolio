import type { Metadata } from 'next'
import { SiteFrame } from '../components/SiteFrame'
import { generateThemingScript } from '@seed-design/css/theming'
import { site } from '../lib/site'
import { themeInitScript } from '../components/ThemeToggle'
import '@seed-design/css/base.css'
import './globals.css'

// SEED 테마 스크립트: <html>에 data-seed-color-mode / data-seed-user-color-scheme을 달아
// 저장한 설정이 없으면 다크 테마를 씁니다. 첫 페인트 전에 실행되도록 <head>에 인라인합니다.
const seedThemingScript = generateThemingScript({ mode: 'dark-only' })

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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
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
        <SiteFrame year={new Date().getFullYear()}>{children}</SiteFrame>
      </body>
    </html>
  )
}

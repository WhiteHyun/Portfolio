'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'
import { site } from '../lib/site'
import { ThemeToggle } from './ThemeToggle'

export function SiteFrame({ children }: { children: React.ReactNode }) {
  const path = usePathname()
  const home = path === '/' || path === '/ko/' || path === '/ko'
  const en = path === '/' || path.startsWith('/en/')
  const lang = en ? 'en' : 'ko'

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  return (
    <div lang={lang}>
      <a className="skip-link" href="#main">{en ? 'Skip to content' : '본문으로 건너뛰기'}</a>
      {!home && (
        <header className="site-header">
          <Link href={en ? '/' : '/ko/'} className="site-logo">{site.handle}</Link>
          <nav aria-label={en ? 'Main navigation' : '주요 메뉴'}>
            <ul className="site-nav">
              <li><Link href={en ? '/en/projects/' : '/projects/'}>Projects</Link></li>
              {!en && <li><Link href="/blog/">Blog</Link></li>}
              <li><Link href={en ? '/en/cv/' : '/resume/'}>Resume</Link></li>
            </ul>
          </nav>
          <ThemeToggle locale={lang} />
        </header>
      )}
      <main id="main" className={home ? undefined : 'site-main'}>{children}</main>
      {!home && (
        <footer className="site-footer">
          <span>© {new Date().getFullYear()} {site.nameEn}</span>
          <span className="site-footer-links">
            <a href={`mailto:${site.email}`}>Email</a>
            <a href={site.links.github}>GitHub</a>
            <a href={site.links.linkedin} rel="me">LinkedIn</a>
            <a href="/rss.xml">RSS</a>
          </span>
        </footer>
      )}
    </div>
  )
}

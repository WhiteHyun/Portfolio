import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { AppIcon, Screenshots } from '../../../components/sections'
import { cvEn } from '../../../content/cv-en'
import { getProjects } from '../../../lib/content'
import './projects.css'

const description = 'Independent apps, developer tools and team projects for iOS and macOS.'

export const metadata: Metadata = {
  title: 'Projects',
  description,
  alternates: { canonical: '/en/projects/', languages: { en: '/en/projects/', ko: '/projects/' } },
  openGraph: { title: 'Projects', description, locale: 'en_US', url: '/en/projects/' },
}

export default function EnglishProjects() {
  return (
    <article className={`project-index ${GeistSans.className}`}>
      <h1 className="page-title">Projects</h1>
      <p className="page-lead">{description}</p>
      {getProjects().map((project) => {
        const { slug, period, links, icon, screenshots, stack } = project
        const title = slug === 'pyeonhaeng' ? 'PyeonHaeng' : project.title
        const detail = cvEn.projects.find((item) => item.slug === slug)?.detail ?? cvEn.additionalProjects[slug]
        return (
          <section id={slug} key={slug}>
            <div className="project-title">
              <AppIcon src={icon} size={48} />
              <div>
                <h2>{title}</h2>
                <span>{period.endsWith('–') ? period + ' Present' : period}</span>
              </div>
            </div>
            <p>{detail ?? project.summary}</p>
            <p className="tech">{stack.join(' · ')}</p>
            <Screenshots items={screenshots} title={title} en />
            <div className="facts-links">
              {links.map(({ href, label }) => <a href={href} key={href}>{label} ↗</a>)}
              <a href={`/projects/${slug}/`} hrefLang="ko">Details (KO)</a>
            </div>
          </section>
        )
      })}
    </article>
  )
}

import Link from 'next/link'
import { caseAlternates } from '../lib/case-studies'
import type { getExperienceTopic } from '../lib/content'
import { Rich } from './sections'

type Props = {
  locale: 'en' | 'ko'
  slug: string
  topic: string
  title: string
  company: string
  product?: string
  role: string
  points?: string[]
  detail: NonNullable<Awaited<ReturnType<typeof getExperienceTopic>>>
}

export function CaseStudy({ locale, slug, topic, title, company, product, role, points, detail }: Props) {
  const en = locale === 'en'
  const other = en ? 'ko' : 'en'
  const alternate = caseAlternates(slug, topic, locale).languages?.[other]
  const { meta, html } = detail
  return (
    <article lang={locale} className="case-study">
      <nav className="case-nav" aria-label={en ? 'Case study navigation' : '사례 탐색'}>
        <Link href={en ? '/en/cv/' : `/experience/${slug}/`} className="back-link">
          ← {en ? 'Back to resume' : product ?? company}
        </Link>
        {alternate && (
          <Link href={alternate} lang={other} hrefLang={other} className="back-link">
            {en ? '한국어로 읽기' : 'Read in English'}
          </Link>
        )}
      </nav>
      <header className="article-header">
        <p className="topic-meta">
          {company}{product && ` · ${product}`} · {role}
        </p>
        <h1 className="page-title">{title}</h1>
        {meta.result && <p className="topic-result">{meta.result}</p>}
        <dl className="facts topic-facts">
          {meta.period && <div><dt>{en ? 'When' : '기간'}</dt><dd>{meta.period}</dd></div>}
          {meta.role && <div><dt>{en ? 'My role' : '역할'}</dt><dd>{meta.role}</dd></div>}
          {meta.stack.length > 0 && <div><dt>{en ? 'Stack' : '기술'}</dt><dd>{meta.stack.join(' · ')}</dd></div>}
        </dl>
        {points && (
          <ul className="topic-summary">
            {points.map((point) => <li key={point}><Rich text={point} /></li>)}
          </ul>
        )}
      </header>
      <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
    </article>
  )
}

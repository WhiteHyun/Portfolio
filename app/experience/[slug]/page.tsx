import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { experiences } from '../../../content/resume'
import { getExperienceDetail, getExperienceSlugs } from '../../../lib/content'
import { AppIcon, Rich, Screenshots, Tags } from '../../../components/sections'

type Params = { slug: string }

export const dynamicParams = false

export function generateStaticParams(): Params[] {
  return getExperienceSlugs().map((slug) => ({ slug }))
}

function findExperience(slug: string) {
  return experiences.find((e) => e.slug === slug)
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params
  const exp = findExperience(slug)
  if (!exp) return {}
  return {
    title: `${exp.companyNote ?? exp.company} — ${exp.role}`,
    description: exp.summary,
    alternates: { canonical: `/experience/${slug}/` },
  }
}

export default async function ExperiencePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const exp = findExperience(slug)
  const detail = await getExperienceDetail(slug)
  if (!exp || !detail) notFound()
  const { meta, html } = detail
  // 상세 페이지가 있는 성과는 대표 성과로 위에, 나머지는 "그 외"로 짧게 보여 줍니다.
  const featured = (exp.highlights ?? []).filter((h) => h.topic)
  const others = (exp.highlights ?? []).filter((h) => !h.topic)

  return (
    <article>
      <Link href="/resume/" className="back-link">
        ← Resume
      </Link>
      <header className="article-header">
        <div className="project-title">
          <AppIcon src={meta.icon} size={64} />
          <div>
            <h1 className="page-title">{exp.companyNote ?? exp.company}</h1>
            {meta.stats && <p className="row-stats">{meta.stats}</p>}
          </div>
        </div>
        <p className="page-lead">{exp.summary}</p>
        <dl className="facts">
          <div>
            <dt>회사</dt>
            <dd>{exp.company}</dd>
          </div>
          <div>
            <dt>역할</dt>
            <dd>{exp.role}</dd>
          </div>
          <div>
            <dt>기간</dt>
            <dd>
              {exp.start} – {exp.end ?? '현재'}
            </dd>
          </div>
          {meta.links.length > 0 && (
            <div>
              <dt>링크</dt>
              <dd className="facts-links">
                {meta.links.map((l) => (
                  <a key={l.href} href={l.href}>
                    {l.label} ↗
                  </a>
                ))}
              </dd>
            </div>
          )}
        </dl>
        <Tags items={exp.stack ?? []} />
      </header>

      <Screenshots items={meta.screenshots} title={exp.companyNote ?? exp.company} />

      {featured.length > 0 && (
        <section className="prose highlights-section" aria-labelledby="highlights">
          <h2 id="highlights">대표 성과</h2>
          {featured.map((h) => (
            <div key={h.title} className="highlight-card">
              <h3>{h.topic ? <Link href={`/experience/${slug}/${h.topic}/`}>{h.title}</Link> : h.title}</h3>
              <ul>
                {h.points.map((pt) => (
                  <li key={pt}>
                    <Rich text={pt} />
                  </li>
                ))}
              </ul>
              {h.topic && (
                <Link href={`/experience/${slug}/${h.topic}/`} className="highlight-more">
                  자세히 보기 →
                </Link>
              )}
            </div>
          ))}
        </section>
      )}

      {others.length > 0 && (
        <section className="prose highlights-section" aria-labelledby="other-highlights">
          <h2 id="other-highlights">그 외</h2>
          <ul>
            {others.map((h) => (
              <li key={h.title}>
                <strong className="other-title">{h.title}</strong> — <Rich text={h.points.join(' ')} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
    </article>
  )
}

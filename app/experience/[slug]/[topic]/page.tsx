import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { experiences } from '../../../../content/resume'
import { getExperienceTopic } from '../../../../lib/content'
import { Rich } from '../../../../components/sections'

type Params = { slug: string; topic: string }

export const dynamicParams = false

export function generateStaticParams(): Params[] {
  return experiences.flatMap((e) =>
    e.slug ? (e.highlights ?? []).filter((h) => h.topic).map((h) => ({ slug: e.slug!, topic: h.topic! })) : [],
  )
}

function find(slug: string, topic: string) {
  const exp = experiences.find((e) => e.slug === slug)
  const highlight = exp?.highlights?.find((h) => h.topic === topic)
  return exp && highlight ? { exp, highlight } : null
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug, topic } = await params
  const found = find(slug, topic)
  if (!found) return {}
  return {
    title: found.highlight.title,
    description: found.highlight.points[0]?.replaceAll('**', ''),
    alternates: { canonical: `/experience/${slug}/${topic}/` },
  }
}

export default async function TopicPage({ params }: { params: Promise<Params> }) {
  const { slug, topic } = await params
  const found = find(slug, topic)
  const detail = await getExperienceTopic(slug, topic)
  if (!found || !detail) notFound()
  const { exp, highlight } = found

  return (
    <article>
      <Link href={`/experience/${slug}/`} className="back-link">
        ← {exp.companyNote ?? exp.company}
      </Link>
      <header className="article-header">
        <p className="topic-meta">
          {exp.company}
          {exp.companyNote && ` · ${exp.companyNote}`} · {exp.role}
        </p>
        <h1 className="page-title">{highlight.title}</h1>
        {detail.meta.result && <p className="topic-result">{detail.meta.result}</p>}
        <dl className="facts topic-facts">
          {detail.meta.period && (
            <div>
              <dt>기간</dt>
              <dd>{detail.meta.period}</dd>
            </div>
          )}
          {detail.meta.role && (
            <div>
              <dt>역할</dt>
              <dd>{detail.meta.role}</dd>
            </div>
          )}
          {detail.meta.stack.length > 0 && (
            <div>
              <dt>기술</dt>
              <dd>{detail.meta.stack.join(' · ')}</dd>
            </div>
          )}
        </dl>
        <ul className="topic-summary">
          {highlight.points.map((pt) => (
            <li key={pt}>
              <Rich text={pt} />
            </li>
          ))}
        </ul>
      </header>
      <div className="prose" dangerouslySetInnerHTML={{ __html: detail.html }} />
    </article>
  )
}

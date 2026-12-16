import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { experiences } from '../../../../content/resume'
import { getExperienceTopic } from '../../../../lib/content'
import { CaseStudy } from '../../../../components/CaseStudy'
import { caseAlternates } from '../../../../lib/case-studies'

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
    alternates: caseAlternates(slug, topic, 'ko'),
  }
}

export default async function TopicPage({ params }: { params: Promise<Params> }) {
  const { slug, topic } = await params
  const found = find(slug, topic)
  const detail = await getExperienceTopic(slug, topic)
  if (!found || !detail) notFound()
  const { exp, highlight } = found

  return (
    <CaseStudy
      locale="ko"
      slug={slug}
      topic={topic}
      title={highlight.title}
      company={exp.company}
      product={exp.companyNote}
      role={exp.role}
      points={highlight.points}
      detail={detail}
    />
  )
}

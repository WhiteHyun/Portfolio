import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getProject, getProjects } from '../../../lib/content'
import { AppIcon, Screenshots, Tags } from '../../../components/sections'

type Params = { slug: string }

export const dynamicParams = false

export function generateStaticParams(): Params[] {
  return getProjects().map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params
  const project = await getProject(slug)
  if (!project) return {}
  return {
    title: project.meta.title,
    description: project.meta.summary,
    alternates: { canonical: `/projects/${slug}/` },
  }
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const project = await getProject(slug)
  if (!project) notFound()
  const { meta, html } = project

  return (
    <article>
      <Link href="/projects/" className="back-link">
        ← Projects
      </Link>
      <header className="article-header">
        <div className="project-title">
          <AppIcon src={meta.icon} size={64} />
          <div>
            <h1 className="page-title">{meta.title}</h1>
            {meta.stats && <p className="row-stats">{meta.stats}</p>}
          </div>
        </div>
        <p className="page-lead">{meta.summary}</p>
        <dl className="facts">
          {meta.period && (
            <div>
              <dt>기간</dt>
              <dd>{meta.period}</dd>
            </div>
          )}
          {meta.role && (
            <div>
              <dt>역할</dt>
              <dd>{meta.role}</dd>
            </div>
          )}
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
        <Tags items={meta.stack} />
      </header>
      <Screenshots items={meta.screenshots} title={meta.title} />
      <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
    </article>
  )
}

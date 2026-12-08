import Link from 'next/link'
import type { Experience } from '../content/resume'
import type { PostMeta, ProjectMeta } from '../lib/content'
import { formatDate } from '../lib/content'

export function Tags({ items }: { items: string[] }) {
  if (items.length === 0) return null
  return (
    <ul className="tags" aria-label="기술 스택">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  )
}

export function AppIcon({ src, size }: { src?: string; size: number }) {
  if (!src) return null
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="" width={size} height={size} className="app-icon" loading="lazy" />
}

export function Screenshots({ items, title }: { items: string[]; title: string }) {
  if (items.length === 0) return null
  return (
    <ul className="screens" aria-label={`${title} 스크린샷`}>
      {items.map((src, i) => (
        <li key={src}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={`${title} 화면 ${i + 1}`} width={300} height={650} loading="lazy" />
        </li>
      ))}
    </ul>
  )
}

export function Section({
  id,
  title,
  more,
  children,
}: {
  id: string
  title: string
  more?: { href: string; label: string }
  children: React.ReactNode
}) {
  return (
    <section className="section" aria-labelledby={`${id}-title`}>
      <div className="section-head">
        <h2 id={`${id}-title`} className="section-title">
          {title}
        </h2>
        {more && (
          <Link href={more.href} className="section-more">
            {more.label} →
          </Link>
        )}
      </div>
      {children}
    </section>
  )
}

// "**굵게**" 표기를 <strong>으로 바꿉니다. 이력서 수치 강조용이라 다른 문법은 지원하지 않습니다.
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/).map((part, i) =>
        part.startsWith('**') && part.endsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> : part,
      )}
    </>
  )
}

export function ExperienceList({ items }: { items: Experience[] }) {
  return (
    <ol className="rows">
      {items.map((e) => (
        <li key={`${e.company}-${e.start}`} className="row">
          <p className="row-meta">
            {e.start} – {e.end ?? '현재'}
          </p>
          <div className="row-body">
            <h3 className="row-title">
              {e.slug ? (
                <Link href={`/experience/${e.slug}/`} className="row-link">
                  {e.role} · {e.company}
                </Link>
              ) : (
                <>
                  {e.role} · {e.company}
                </>
              )}
              {e.companyNote && <span className="row-note"> ({e.companyNote})</span>}
            </h3>
            <p className="row-desc">{e.summary}</p>
            {e.highlights && e.highlights.length > 0 && (
              <ul className="row-highlights">
                {e.highlights.map((h) => (
                  <li key={h.title}>
                    {e.slug && h.topic ? <Link href={`/experience/${e.slug}/${h.topic}/`}>{h.title}</Link> : h.title}
                  </li>
                ))}
              </ul>
            )}
            <Tags items={e.stack ?? []} />
          </div>
        </li>
      ))}
    </ol>
  )
}

export function ProjectList({ items }: { items: ProjectMeta[] }) {
  return (
    <ol className="rows">
      {items.map((p) => (
        <li key={p.slug} className="row">
          <p className="row-meta">{p.period}</p>
          <div className="row-body">
            <h3 className="row-title row-title-with-icon">
              <AppIcon src={p.icon} size={28} />
              <Link href={`/projects/${p.slug}/`} className="row-link">
                {p.title}
              </Link>
              {p.stats && <span className="row-stats">{p.stats}</span>}
            </h3>
            <p className="row-desc">{p.summary}</p>
            <Tags items={p.stack} />
          </div>
        </li>
      ))}
    </ol>
  )
}

export function PostList({ items }: { items: PostMeta[] }) {
  if (items.length === 0) {
    return <p className="empty">아직 공개한 글이 없습니다. 첫 글을 준비하고 있어요.</p>
  }
  return (
    <ol className="post-list">
      {items.map((p) => (
        <li key={p.slug}>
          <Link href={`/blog/${p.slug}/`} className="post-item">
            <span className="post-item-title">{p.title}</span>
            <time className="post-item-date" dateTime={p.date}>
              {formatDate(p.date)}
            </time>
          </Link>
        </li>
      ))}
    </ol>
  )
}

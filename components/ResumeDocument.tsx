import Link from 'next/link'
import { awards, education, languages, experiences, type ResumeVariant } from '../content/resume'
import { getPosts, getProjects } from '../lib/content'
import { site } from '../lib/site'
import { Rich } from './sections'
import { PrintButton } from './PrintButton'

// 이력서는 ATS가 순서대로 읽을 수 있도록 1단 문서 구조로 둡니다.
// 화면과 인쇄(PDF로 저장)가 같은 마크업을 쓰고, 인쇄 스타일만 globals.css에서 조정합니다.
// variant는 공고에 맞춰 소개 문구와 성과 순서·구성만 바꿉니다. 사실 데이터는 content/resume.ts 하나입니다.
const websiteOf = (p: { links: { label: string; href: string }[] }) =>
  p.links.find((l) => l.label === 'Website')?.href

export function ResumeDocument({ variant }: { variant: ResumeVariant }) {
  const intro = variant.intro
  const pick = <T extends { title: string; topic?: string }>(items: T[]) => {
    if (!variant.highlights) return items
    return variant.highlights
      .map((key) => items.find((h) => h.topic === key || h.title === key))
      .filter((h): h is T => Boolean(h))
  }
  const posts = getPosts().filter((p) => p.resume)
  const projects = getProjects()
  const detailed = projects.filter((p) => p.resume && p.resume.length > 0)
  const others = projects.filter((p) => !p.resume || p.resume.length === 0)

  return (
    <article className="cv">
      <header className="cv-header">
        <div className="cv-identity">
          <h1 className="cv-name">
            {site.name} <span className="cv-name-en">{site.nameEn}</span>
          </h1>
          <p className="cv-role">{site.role}</p>
        </div>
        <PrintButton />
        <ul className="cv-contact">
          <li>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </li>
          <li>
            <a href={site.links.github}>github.com/{site.handle}</a>
          </li>
          <li>
            <a href={site.links.linkedin} rel="me">LinkedIn</a>
          </li>
          <li>
            <a href={site.url}>{site.url.replace('https://', '')}</a>
          </li>
        </ul>
        <p className="cv-intro">{intro}</p>
        <p className="cv-alt section-more">
          <Link href="/career/">경력기술서</Link>
          <Link href="/en/cv/">English CV</Link>
        </p>
      </header>

      <section className="cv-section" aria-labelledby="cv-experience">
        <h2 id="cv-experience" className="cv-heading">
          Experience
        </h2>
        {experiences.map((e) => (
          <div key={`${e.company}-${e.start}`} className="cv-entry">
            <div className="cv-entry-head">
              <h3 className="cv-entry-title">
                {e.slug ? <Link href={`/experience/${e.slug}/`}>{e.company}</Link> : e.company}
                {e.companyNote && <span className="cv-entry-note"> · {e.companyNote}</span>}
              </h3>
              <p className="cv-date">
                {e.start} – {e.end ?? '현재'}
              </p>
            </div>
            <p className="cv-entry-sub">
              {e.role} — {e.summary}
            </p>
            {e.stack && <p className="cv-stack">{e.stack.join(' · ')}</p>}
            {pick(e.highlights ?? []).map((h) => (
              <section key={h.title} className="cv-item">
                <h4 className="cv-item-title">
                  {e.slug && h.topic ? <Link href={`/experience/${e.slug}/${h.topic}/`}>{h.title}</Link> : h.title}
                </h4>
                <ul className="cv-points">
                  {h.points.map((pt) => (
                    <li key={pt}>
                      <Rich text={pt} />
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        ))}
      </section>

      <section className="cv-section" aria-labelledby="cv-projects">
        <h2 id="cv-projects" className="cv-heading">
          Projects
        </h2>
        {detailed.map((p) => (
          <div key={p.slug} className="cv-entry">
            <div className="cv-entry-head">
              <h3 className="cv-entry-title">
                <Link href={`/projects/${p.slug}/`}>{p.title}</Link>
                <span className="cv-entry-note"> · {p.role}</span>
              </h3>
              <p className="cv-date">{p.period}</p>
            </div>
            <p className="cv-entry-sub">
              {p.summary}
              {/* 인쇄본에서도 주소가 보이도록 대표 사이트 주소를 글자로 적습니다 */}
              {websiteOf(p) && (
                <>
                  {' — '}
                  <a href={websiteOf(p)}>{websiteOf(p)!.replace(/^https?:\/\//, '').replace(/\/$/, '')}</a>
                </>
              )}
            </p>
            <p className="cv-stack">{(p.resumeStack ?? p.stack).join(' · ')}</p>
            <ul className="cv-points">
              {p.resume!.map((pt) => (
                <li key={pt}>
                  <Rich text={pt} />
                </li>
              ))}
            </ul>
          </div>
        ))}
        {others.length > 0 && (
          <ul className="cv-compact">
            {others.map((p) => (
              <li key={p.slug}>
                <span className="cv-compact-main">
                  <Link href={`/projects/${p.slug}/`} className="cv-compact-title">
                    {p.title}
                  </Link>{' '}
                  — {p.summary}
                </span>
                <span className="cv-date">{p.period}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="cv-section" aria-labelledby="cv-education">
        <h2 id="cv-education" className="cv-heading">
          Education
        </h2>
        <ul className="cv-compact">
          {education.map((e) => (
            <li key={e.name}>
              <span className="cv-compact-main">
                <span className="cv-compact-title">{e.name}</span> — {e.detail}
                {e.note && <span className="cv-compact-note">{e.note}</span>}
              </span>
              <span className="cv-date">
                {e.start} – {e.end}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="cv-section" aria-labelledby="cv-awards">
        <h2 id="cv-awards" className="cv-heading">
          Awards
        </h2>
        <ul className="cv-compact">
          {awards.map((a) => (
            <li key={a.title}>
              <span className="cv-compact-main">
                <span className="cv-compact-title">{a.title}</span> — {a.detail}
              </span>
              <span className="cv-date">{a.year}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="cv-section" aria-labelledby="cv-languages">
        <h2 id="cv-languages" className="cv-heading">
          Languages
        </h2>
        <ul className="cv-compact">
          {languages.map((l) => (
            <li key={l.name}>
              <span className="cv-compact-main">
                <span className="cv-compact-title">{l.name}</span> — {l.level}
              </span>
              {l.detail && (
                <span className="cv-date">
                  {l.proofUrl ? (
                    <a href={l.proofUrl} target="_blank" rel="noopener" aria-label={`${l.detail} 성적증명서 보기(PDF, 새 탭)`}>
                      {l.detail} ↗
                    </a>
                  ) : (
                    l.detail
                  )}
                </span>
              )}
            </li>
          ))}
        </ul>
      </section>

      {posts.length > 0 && (
        <section className="cv-section" aria-labelledby="cv-writing">
          <h2 id="cv-writing" className="cv-heading">
            Writing
          </h2>
          <ul className="cv-compact">
            {posts.map((p) => (
              <li key={p.slug}>
                <span className="cv-compact-main">
                  <a href={`${site.url}/blog/${p.slug}/`} className="cv-compact-title">
                    {p.title}
                  </a>{' '}
                  — {p.description}
                </span>
                <span className="cv-date">{p.date.slice(0, 7).replace('-', '.')}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  )
}

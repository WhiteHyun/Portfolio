import type { Metadata } from 'next'
import Link from 'next/link'
import { experiences } from '../../content/resume'
import { getExperienceTopic } from '../../lib/content'
import { site } from '../../lib/site'
import { Rich } from '../../components/sections'
import { PrintButton } from '../../components/PrintButton'

export const metadata: Metadata = {
  title: '경력기술서',
  description: `${site.name} 경력기술서 — 대표 성과의 배경, 검토한 방법, 결과`,
  alternates: { canonical: '/career/' },
}

// 경력기술서: 이력서의 대표 성과(상세 페이지가 있는 것)를 한 문서로 이어 붙여 인쇄·PDF로 내기 위한 페이지입니다.
// 내용은 /experience/<회사>/<topic>/ 과 같은 마크다운을 그대로 씁니다.
export default async function CareerPage() {
  const companies = await Promise.all(
    experiences
      .filter((e) => e.slug)
      .map(async (e) => ({
        exp: e,
        topics: await Promise.all(
          (e.highlights ?? [])
            .filter((h) => h.topic)
            .map(async (h) => ({ h, detail: await getExperienceTopic(e.slug!, h.topic!) })),
        ),
      })),
  )

  return (
    <article className="cv career">
      <header className="cv-header">
        <div className="cv-identity">
          <h1 className="cv-name">
            경력기술서 <span className="cv-name-en">{site.name}</span>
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
            <a href={`${site.url}/resume/`}>{site.url.replace('https://', '')}/resume</a>
          </li>
        </ul>
      </header>

      {companies.map(({ exp, topics }) => (
        <section key={exp.company} className="career-company">
          <p className="topic-meta">
            {exp.company}
            {exp.companyNote && ` · ${exp.companyNote}`} · {exp.role} · {exp.start} – {exp.end ?? '현재'}
          </p>
          {topics.map(({ h, detail }) =>
            detail ? (
              <section key={h.topic} className="career-topic" aria-labelledby={`career-${h.topic}`}>
                <h2 id={`career-${h.topic}`} className="page-title career-title">
                  <Link href={`/experience/${exp.slug}/${h.topic}/`}>{h.title}</Link>
                </h2>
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
                  {h.points.map((pt) => (
                    <li key={pt}>
                      <Rich text={pt} />
                    </li>
                  ))}
                </ul>
                <div className="prose" dangerouslySetInnerHTML={{ __html: detail.html }} />
              </section>
            ) : null,
          )}
        </section>
      ))}
    </article>
  )
}

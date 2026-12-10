import type { Metadata } from 'next'
import { cvEn, type CvRow } from '../../../content/cv-en'
import { site } from '../../../lib/site'
import { Rich } from '../../../components/sections'
import { PrintButton } from '../../../components/PrintButton'

export const metadata: Metadata = {
  title: 'CV (English)',
  description: `${site.nameEn} — ${cvEn.role} CV`,
  alternates: { canonical: '/en/cv/' },
}

function Rows({ rows }: { rows: CvRow[] }) {
  return (
    <div className="cven-rows">
      {rows.map((r) => (
        <div key={`${r.date}-${r.title}`} className="cven-row">
          <p className="cven-date">{r.date}</p>
          <div>
            <p className="cven-title">
              {r.url ? <a href={r.url}>{r.title}</a> : r.title}
              {r.org && <span className="cven-org"> — {r.org}</span>}
              {r.proof && (
                <span className="cven-org">
                  {' · '}
                  <a href={r.proof.url} target="_blank" rel="noopener">
                    {r.proof.label} ↗
                  </a>
                </span>
              )}
            </p>
            {r.note && <p className="cven-note">{r.note}</p>}
            {r.lines && (
              <ul className="cv-points">
                {r.lines.map((l) => (
                  <li key={l}>
                    <Rich text={l} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section className="cv-section" aria-labelledby={id}>
      <h2 id={id} className="cv-heading">
        {title}
      </h2>
      {children}
    </section>
  )
}

// 독일·EU 지원용 영문 CV: 날짜를 왼쪽에 두는 표 형식, 최신순, 사진 없음, 최대 2페이지.
export default function CvEnPage() {
  return (
    <article className="cv cven" lang="en">
      <header className="cv-header">
        <div className="cv-identity">
          <h1 className="cv-name">{site.nameEn}</h1>
          <p className="cv-role">{cvEn.role}</p>
        </div>
        <PrintButton label="Save as PDF" />
        <ul className="cv-contact">
          <li>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </li>
          <li>
            <a href={site.links.github}>github.com/{site.handle}</a>
          </li>
          <li>
            <a href={site.url}>{site.url.replace('https://', '')}</a>
          </li>
        </ul>
        <p className="cv-intro">{cvEn.profile}</p>
      </header>

      <Section id="en-experience" title="Work Experience">
        <Rows rows={cvEn.experience} />
      </Section>
      <Section id="en-skills" title="Skills">
        <p className="cv-stack">{cvEn.skills.join(' · ')}</p>
      </Section>
      <Section id="en-projects" title="Selected Projects">
        <Rows rows={cvEn.projects} />
      </Section>
      <Section id="en-education" title="Education">
        <Rows rows={cvEn.education} />
      </Section>
      <Section id="en-awards" title="Awards">
        <Rows rows={cvEn.awards} />
      </Section>
      <Section id="en-languages" title="Languages">
        <Rows rows={cvEn.languages} />
      </Section>
    </article>
  )
}

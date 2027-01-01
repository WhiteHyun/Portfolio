import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { IconDownload } from '@tabler/icons-react'
import { cvEn } from '../../../content/cv-en'
import { languages, resumeProjects, resumeTopics } from '../../../content/resume'
import { getProjects } from '../../../lib/content'
import { englishCasePath } from '../../../lib/case-studies'
import { site } from '../../../lib/site'
import { Rich } from '../../../components/sections'
import './resume.css'

const title = `${site.nameEn} — ${site.role} Resume`

export const metadata: Metadata = {
  title: { absolute: title },
  description: cvEn.resumeIntro,
  alternates: { canonical: '/en/cv/', languages: { en: '/en/cv/', ko: '/resume/' } },
  openGraph: { title, description: cvEn.resumeIntro, locale: 'en_US', url: '/en/cv/' },
}

export default function CvEnPage() {
  const projects = getProjects()
  const achievements = resumeTopics.map((topic) => cvEn.achievements.find((item) => item.topic === topic)!)
  const certificate = languages.find((item) => item.name === '일본어')?.proofUrl
  return (
    <article className={`english-resume ${GeistSans.className}`} lang="en">
      <nav aria-label="Resume options">
        <a href="/resume/" lang="ko">한국어 이력서</a>
        <a href="/resume.pdf" download="SeungHyun-Hong-iOS-Developer.pdf"><IconDownload size={17} aria-hidden /> Download PDF</a>
      </nav>
      <header>
        <h1>{site.nameEn}</h1>
        <div className="contact-line">
          <span>{site.role}</span>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.url}>{new URL(site.url).hostname}</a>
          <a href={site.links.github}>github.com/{site.handle}</a>
          <a href={site.links.linkedin} rel="me">LinkedIn</a>
        </div>
        <p>{cvEn.relocation}</p>
        <p>{cvEn.resumeIntro}</p>
      </header>
      <section>
        <h2>Work Experience</h2>
        <div className="resume-line">
          <h3>{cvEn.company} (<a href={cvEn.url}>{cvEn.product}</a>) — {site.role}</h3>
          <span>{cvEn.date}</span>
        </div>
        <ul>
          {achievements.map((item) => (
            <li key={item.topic}>
              <strong><a href={englishCasePath(item.topic)} hrefLang="en">{item.label}</a></strong>
              {' — '}<Rich text={item.brief} />
            </li>
          ))}
          <li><strong>{cvEn.aiWorkflow.label}</strong> — {cvEn.aiWorkflow.brief}</li>
        </ul>
      </section>
      <section>
        <h2>Selected Projects</h2>
        <ul>
          {resumeProjects.map(({ slug, en }) => {
            const project = projects.find((item) => item.slug === slug)!
            const url = project.links.find((link) => link.label === 'Website')?.href ?? project.links[0]?.href
            return (
              <li key={slug}><strong><a href={url}>{project.title}</a></strong> — {en}</li>
            )
          })}
        </ul>
      </section>
      <section>
        <h2>Skills</h2>
        {cvEn.skills.map(([group, skills]) => <p key={group}><strong>{group}</strong> — {skills}</p>)}
      </section>
      <section>
        <h2>Education</h2>
        {cvEn.education.map((item) => (
          <div className="resume-line" key={item.title}>
            <p><strong>{item.title}</strong> — {item.degree}</p>
            <span>{item.date}</span>
          </div>
        ))}
      </section>
      <section>
        <h2>Awards</h2>
        {cvEn.awards.map((item) => <div className="resume-line" key={item}><p>{item}</p><span>2021</span></div>)}
      </section>
      <section>
        <h2>Languages</h2>
        <p>Korean (native) · English (conversational) · Japanese (advanced conversation, <a href={certificate && site.url + certificate}>JLPT N3, top 9%, 2025</a>)</p>
      </section>
    </article>
  )
}

import { GeistSans } from 'geist/font/sans'
import { IconArrowRight, IconArrowUpRight, IconBrandGithub, IconFileText, IconMail, IconMapPin } from '@tabler/icons-react'
import { cvEn } from '../content/cv-en'
import { experiences } from '../content/resume'
import { getPosts, getProjects } from '../lib/content'
import { site } from '../lib/site'
import { AppIcon, Rich } from './sections'
import { SeoulTime } from './SeoulTime'
import { ThemeToggle } from './ThemeToggle'
import './portfolio.css'

const koHighlights = [
  '주간 인가 실패를 **492건에서 42건**으로 줄였습니다.',
  '배포를 자동화해 **배포당 약 1시간**을 절약했습니다.',
  'UIKit 결제 흐름의 **세 진입점**에 SwiftUI 카드 스캐너를 적용했습니다.',
]

export function Portfolio({ locale }: { locale: 'en' | 'ko' }) {
  const en = locale === 'en'
  const projects = getProjects().filter((project) => project.featured)
  const posts = getPosts().slice(0, 5)
  const work = experiences[0]
  return (
    <div className={`portfolio ${GeistSans.className}`} lang={locale}>
      <div className="skyline">
        <img src="/images/seoul.webp" alt="" width="1122" height="1402" fetchPriority="high" />
        <div className="location">
          <IconMapPin size={17} aria-hidden />
          {en ? <span>Seoul<span className="country">, South Korea</span></span> : '대한민국 서울'}
          <SeoulTime />
        </div>
      </div>

      <div className="profile-panel">
        <header className="profile-bar">
          <a className="wordmark" href={en ? '/' : '/ko/'}>
            <img src="/icon.svg" alt="" width="26" height="26" />
            {site.handle}
          </a>
          <nav aria-label={en ? 'Language' : '언어'}>
            <a href="/" hrefLang="en" lang="en" aria-label="English" aria-current={en ? 'page' : undefined}>EN</a>
            <span>/</span>
            <a href="/ko/" hrefLang="ko" lang="ko" aria-label="한국어" aria-current={!en ? 'page' : undefined}>KO</a>
          </nav>
          <ThemeToggle locale={locale} />
        </header>

        <header className="profile-intro">
          <h1>{en ? site.nameEn : site.name}<span aria-hidden>.</span></h1>
          <p className="position">{en ? site.role : 'iOS 개발자'}</p>
          <p className="bio">{en ? cvEn.intro : '카페 선주문 앱 패스오더에서 결제와 회원 기능을 만듭니다. 네트워크 트래픽을 분석하는 macOS 디버깅 프록시 Lens도 만들었습니다.'}</p>
          <div className="profile-links">
            <a className="resume-link" href={en ? '/resume.pdf' : '/resume/'} target={en ? '_blank' : undefined} rel="noopener">
              <IconFileText size={19} aria-hidden />
              {en ? 'Resume' : '이력서'}
              <IconArrowUpRight size={17} aria-hidden />
            </a>
            <a href={site.links.github} aria-label="GitHub" title="GitHub"><IconBrandGithub size={24} aria-hidden /></a>
            <a href={`mailto:${site.email}`} aria-label={en ? 'Email' : '이메일'} title={site.email}><IconMail size={24} aria-hidden /></a>
          </div>
        </header>

        <section aria-labelledby="experience-title">
          <div className="profile-heading">
            <h2 id="experience-title">{en ? 'Experience' : '경력'}</h2>
            <a href={en ? '/en/cv/' : '/career/'}>{en ? 'Full CV' : '경력기술서'} <IconArrowRight size={16} aria-hidden /></a>
          </div>
          <div className="profile-job">
            <AppIcon src={`/images/experience/${work.slug}/icon.png`} size={46} />
            <div>
              <h3><a href={en ? cvEn.url : `/experience/${work.slug}/`}>{en ? cvEn.company : work.company}</a></h3>
              <p>{work.role} · {en ? cvEn.product : work.companyNote}</p>
            </div>
            <span>{en ? cvEn.date : `${work.start} – 현재`}</span>
          </div>
          <ul className="profile-impact">
            {(en ? cvEn.achievements.map((item) => item.summary) : koHighlights).map((item) => (
              <li key={item}><Rich text={item} /></li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="projects-title">
          <div className="profile-heading">
            <h2 id="projects-title">{en ? 'Selected Projects' : '주요 프로젝트'}</h2>
            <a href={en ? '/en/projects/' : '/projects/'}>{en ? 'All projects' : '전체 프로젝트'} <IconArrowRight size={16} aria-hidden /></a>
          </div>
          <ul className="profile-projects">
            {projects.map((project) => {
              const copy = cvEn.projects.find((item) => item.slug === project.slug)
              return (
                <li key={project.slug}>
                  <a href={en && copy ? `/en/projects/#${project.slug}` : `/projects/${project.slug}/`} aria-label={project.title}>
                    <AppIcon src={project.icon} size={46} />
                    <div>
                      <h3>{project.title}</h3>
                      <p>{en && copy ? copy.summary : project.summary}</p>
                    </div>
                    <IconArrowUpRight size={19} aria-hidden />
                  </a>
                </li>
              )
            })}
          </ul>
        </section>

        <section aria-labelledby="writing-title">
          <div className="profile-heading">
            <h2 id="writing-title">{en ? 'Writing' : '기술 글'}</h2>
            {posts.length > 0 && <a href="/blog/">{en ? 'Blog' : '블로그'} <IconArrowRight size={16} aria-hidden /></a>}
          </div>
          <ul className="profile-writing">
            {cvEn.achievements.map(({ topic, title }) => (
              <li key={topic}>
                <a href={`/experience/${work.slug}/${topic}/`} hrefLang="ko">
                  {en ? title : work.highlights?.find((item) => item.topic === topic)?.title}
                  {en && <small>KO</small>}
                  <IconArrowUpRight size={17} aria-hidden />
                </a>
              </li>
            ))}
            {posts.map((post) => (
              <li key={post.slug}>
                <a href={`/blog/${post.slug}/`} lang="ko">{post.title} <IconArrowUpRight size={17} aria-hidden /></a>
              </li>
            ))}
          </ul>
        </section>

        <footer className="profile-footer">
          <span>© {new Date().getFullYear()} {site.nameEn}</span>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href="/rss.xml">RSS</a>
        </footer>
      </div>
    </div>
  )
}

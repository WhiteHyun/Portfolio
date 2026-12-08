import { experiences, intro } from '../content/resume'
import { getPosts, getProjects } from '../lib/content'
import { site } from '../lib/site'
import { ExperienceList, PostList, ProjectList, Section } from '../components/sections'

export default function Home() {
  const projects = getProjects().filter((p) => p.featured)
  const posts = getPosts().slice(0, 5)

  return (
    <>
      <section className="hero">
        <h1 className="hero-name">{site.name}</h1>
        <p className="hero-role">
          {site.role} · {experiences[0]?.companyNote ?? experiences[0]?.company}
        </p>
        <p className="hero-intro">{intro}</p>
        <p className="hero-links">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.links.github}>GitHub</a>
          <a href="/resume/">이력서</a>
        </p>
      </section>

      <Section id="experience" title="Experience" more={{ href: '/resume/', label: '이력서 전체' }}>
        <ExperienceList items={experiences} />
      </Section>

      <Section id="projects" title="Projects" more={{ href: '/projects/', label: '모든 프로젝트' }}>
        <ProjectList items={projects} />
      </Section>

      <Section id="writing" title="Writing" more={posts.length > 0 ? { href: '/blog/', label: '모든 글' } : undefined}>
        <PostList items={posts} />
      </Section>
    </>
  )
}

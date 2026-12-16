import type { Metadata } from 'next'
import { getProjects } from '../../lib/content'
import { ProjectList } from '../../components/sections'

export const metadata: Metadata = {
  title: 'Projects',
  alternates: { canonical: '/projects/', languages: { en: '/en/projects/', ko: '/projects/' } },
}

export default function ProjectsPage() {
  return (
    <>
      <h1 className="page-title">Projects</h1>
      <p className="page-lead">회사 밖에서 만들고 출시한 앱과 도구들입니다.</p>
      <ProjectList items={getProjects()} />
    </>
  )
}

import type { MetadataRoute } from 'next'
import { getExperienceSlugs, getPosts, getProjects } from '../lib/content'
import { site } from '../lib/site'
import { experiences } from '../content/resume'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/ko/', '/en/projects/', '/projects/', '/blog/', '/resume/', '/career/', '/en/cv/'].map((p) => ({ url: `${site.url}${p || '/'}` }))
  const projects = getProjects().map((p) => ({ url: `${site.url}/projects/${p.slug}/` }))
  const posts = getPosts().map((p) => ({ url: `${site.url}/blog/${p.slug}/`, lastModified: p.date }))
  const experience = getExperienceSlugs().map((slug) => ({ url: `${site.url}/experience/${slug}/` }))
  const topics = experiences.flatMap((e) =>
    e.slug
      ? (e.highlights ?? []).filter((h) => h.topic).map((h) => ({ url: `${site.url}/experience/${e.slug}/${h.topic}/` }))
      : [],
  )
  return [...pages, ...experience, ...topics, ...projects, ...posts]
}

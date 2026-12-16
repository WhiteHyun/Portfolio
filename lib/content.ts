import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { renderMarkdown } from './markdown'

const CONTENT_DIR = path.join(process.cwd(), 'content')
const isProd = process.env.NODE_ENV === 'production'

function readDir(dir: string) {
  const full = path.join(CONTENT_DIR, dir)
  if (!fs.existsSync(full)) return []
  return fs
    .readdirSync(full)
    .filter((f) => f.endsWith('.md'))
    .map((file) => {
      const raw = fs.readFileSync(path.join(full, file), 'utf8')
      const { data, content } = matter(raw)
      return { slug: file.replace(/\.md$/, ''), data, content }
    })
}

// ── Posts ──────────────────────────────────────────────

export interface PostMeta {
  slug: string
  title: string
  date: string // YYYY-MM-DD
  description: string
  tags: string[]
  draft: boolean
  /** true면 이력서의 Writing 섹션에 직접 링크합니다. 가장 좋은 글 1~2개만 표시하세요. */
  resume: boolean
}

function toPostMeta(slug: string, data: Record<string, any>): PostMeta {
  return {
    slug,
    title: data.title ?? slug,
    date: data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date ?? ''),
    description: data.description ?? '',
    tags: data.tags ?? [],
    draft: Boolean(data.draft),
    resume: Boolean(data.resume),
  }
}

export function getPosts(): PostMeta[] {
  return readDir('posts')
    .map(({ slug, data }) => toPostMeta(slug, data))
    .filter((p) => !(isProd && p.draft))
    .sort((a, b) => (a.date < b.date ? 1 : -1))
}

export async function getPost(slug: string) {
  const entry = readDir('posts').find((p) => p.slug === slug)
  if (!entry) return null
  const meta = toPostMeta(entry.slug, entry.data)
  if (isProd && meta.draft) return null
  return { meta, html: await renderMarkdown(entry.content) }
}

// ── Projects ───────────────────────────────────────────

export interface ProjectMeta {
  slug: string
  title: string
  summary: string
  period: string
  role: string
  stack: string[]
  links: { label: string; href: string }[]
  featured: boolean
  order: number
  /** public/images/projects/<slug>/icon.png 가 있으면 자동으로 채워집니다. */
  icon?: string
  /** public/images/projects/<slug>/screen-*.{webp,png,jpg} 를 이름순으로 모읍니다. */
  screenshots: string[]
  /** 앱스토어 평점 같은 짧은 지표. 예: "★ 4.7 · 평가 12개" */
  stats?: string
  /** 이력서에 넣을 핵심 bullet. 있으면 이력서에서 상세 항목으로, 없으면 한 줄 요약으로 나옵니다. */
  resume?: string[]
  /** 이력서에 표시할 기술 키워드. 없으면 stack을 씁니다. */
  resumeStack?: string[]
}

function projectAssets(slug: string, kind: 'projects' | 'experience' = 'projects') {
  const dir = path.join(process.cwd(), 'public/images', kind, slug)
  if (!fs.existsSync(dir)) return { icon: undefined, screenshots: [] as string[] }
  const files = fs.readdirSync(dir).sort()
  const base = `/images/${kind}/${slug}`
  return {
    icon: files.includes('icon.png') ? `${base}/icon.png` : undefined,
    screenshots: files.filter((f) => /^screen-.*\.(webp|png|jpe?g)$/.test(f)).map((f) => `${base}/${f}`),
  }
}

function toProjectMeta(slug: string, data: Record<string, any>): ProjectMeta {
  return {
    ...projectAssets(slug),
    stats: data.stats,
    resume: data.resume,
    resumeStack: data.resumeStack,
    slug,
    title: data.title ?? slug,
    summary: data.summary ?? '',
    period: String(data.period ?? ''),
    role: data.role ?? '',
    stack: data.stack ?? [],
    links: Object.entries(data.links ?? {}).map(([label, href]) => ({ label, href: String(href) })),
    featured: Boolean(data.featured),
    order: Number(data.order ?? 99),
  }
}

export function getProjects(): ProjectMeta[] {
  return readDir('projects')
    .map(({ slug, data }) => toProjectMeta(slug, data))
    .sort((a, b) => a.order - b.order)
}

export async function getProject(slug: string) {
  const entry = readDir('projects').find((p) => p.slug === slug)
  if (!entry) return null
  return { meta: toProjectMeta(entry.slug, entry.data), html: await renderMarkdown(entry.content) }
}

// ── Experience (회사 경험 상세) ─────────────────────────
// 경력의 기본 정보와 성과는 content/resume.ts에 두고, 상세 페이지의 서술(서비스 소개,
// 기술적 질문, AI 활용)은 content/experience/<slug>.md에 둡니다.

export interface ExperienceDetailMeta {
  slug: string
  links: { label: string; href: string }[]
  stats?: string
  icon?: string
  screenshots: string[]
}

export function getExperienceSlugs(): string[] {
  return readDir('experience').map((e) => e.slug)
}

export async function getExperienceDetail(slug: string) {
  const entry = readDir('experience').find((e) => e.slug === slug)
  if (!entry) return null
  const meta: ExperienceDetailMeta = {
    ...projectAssets(slug, 'experience'),
    slug,
    stats: entry.data.stats,
    links: Object.entries(entry.data.links ?? {}).map(([label, href]) => ({ label, href: String(href) })),
  }
  return { meta, html: await renderMarkdown(entry.content) }
}

// 성과별 상세: content/experience/<회사 slug>/<topic>.md
export async function getExperienceTopic(slug: string, topic: string, locale: 'ko' | 'en' = 'ko') {
  const dir = path.join('experience', slug, locale === 'en' ? 'en' : '')
  const entry = readDir(dir).find((e) => e.slug === topic)
  if (!entry) return null
  // 맨 위 요약 블록: 결과 → 기간·역할·기술 순서로 보여 줍니다.
  const meta = {
    result: entry.data.result as string | undefined,
    period: entry.data.period as string | undefined,
    role: entry.data.role as string | undefined,
    stack: (entry.data.stack ?? []) as string[],
  }
  return { meta, html: await renderMarkdown(entry.content) }
}

export function formatDate(date: string) {
  return date.replaceAll('-', '.')
}

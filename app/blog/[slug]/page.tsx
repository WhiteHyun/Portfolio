import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { formatDate, getPost, getPosts } from '../../../lib/content'
import { Tags } from '../../../components/sections'

type Params = { slug: string }

export const dynamicParams = false

// output: 'export'는 빈 배열을 허용하지 않아서, 공개 글이 없을 때는 404로 렌더되는 자리 표시용 경로를 하나 둡니다.
const EMPTY_PLACEHOLDER = '_empty'

export function generateStaticParams(): Params[] {
  const posts = getPosts()
  if (posts.length === 0) return [{ slug: EMPTY_PLACEHOLDER }]
  return posts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) return {}
  return {
    title: post.meta.title,
    description: post.meta.description,
    alternates: { canonical: `/blog/${slug}/` },
    openGraph: { type: 'article', publishedTime: post.meta.date },
  }
}

export default async function PostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()
  const { meta, html } = post

  return (
    <article>
      <Link href="/blog/" className="back-link">
        ← Blog
      </Link>
      <header className="article-header">
        <h1 className="page-title">{meta.title}</h1>
        <p className="article-meta">
          <time dateTime={meta.date}>{formatDate(meta.date)}</time>
          {meta.draft && <span className="draft-badge">Draft</span>}
        </p>
        <Tags items={meta.tags} />
      </header>
      <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
    </article>
  )
}

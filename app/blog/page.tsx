import type { Metadata } from 'next'
import { getPosts } from '../../lib/content'
import { PostList } from '../../components/sections'

export const metadata: Metadata = {
  title: 'Blog',
  alternates: { canonical: '/blog/' },
}

export default function BlogPage() {
  return (
    <>
      <h1 className="page-title">Blog</h1>
      <p className="page-lead">iOS 개발을 하며 배우고 정리한 것들을 씁니다.</p>
      <PostList items={getPosts()} />
    </>
  )
}

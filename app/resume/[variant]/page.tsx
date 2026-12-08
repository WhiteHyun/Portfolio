import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { resumeVariants } from '../../../content/resume'
import { site } from '../../../lib/site'
import { ResumeDocument } from '../../../components/ResumeDocument'

type Params = { variant: string }

export const dynamicParams = false

// 기본 버전은 /resume/에 있으므로 나머지만 만듭니다.
export function generateStaticParams(): Params[] {
  return resumeVariants.slice(1).map((v) => ({ variant: v.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { variant } = await params
  const v = resumeVariants.find((x) => x.slug === variant)
  return {
    title: `Resume (${v?.label ?? variant})`,
    description: `${site.name} 이력서`,
    // 같은 사실을 다른 순서로 보여 주는 지원용 버전이라 검색에는 기본 이력서만 노출합니다.
    alternates: { canonical: '/resume/' },
    robots: { index: false },
  }
}

export default async function ResumeVariantPage({ params }: { params: Promise<Params> }) {
  const { variant } = await params
  const v = resumeVariants.find((x) => x.slug === variant)
  if (!v) notFound()
  return <ResumeDocument variant={v} />
}

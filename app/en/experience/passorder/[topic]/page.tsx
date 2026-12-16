import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CaseStudy } from '../../../../../components/CaseStudy'
import { cvEn } from '../../../../../content/cv-en'
import { caseAlternates } from '../../../../../lib/case-studies'
import { getExperienceTopic } from '../../../../../lib/content'
import { site } from '../../../../../lib/site'

type Props = { params: Promise<{ topic: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return cvEn.achievements.map(({ topic }) => ({ topic }))
}

function findStudy(topic: string) {
  return cvEn.achievements.find((entry) => entry.topic === topic) ?? notFound()
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { topic } = await params
  const { title, detail } = findStudy(topic)
  const description = detail.replaceAll('**', '')
  const alternates = caseAlternates('passorder', topic, 'en')
  return {
    title, description, alternates,
    openGraph: { title, description, type: 'article', locale: 'en_US', url: alternates.canonical },
  }
}

export default async function EnglishCaseStudy({ params }: Props) {
  const { topic } = await params
  const { title } = findStudy(topic)
  const detail = await getExperienceTopic('passorder', topic, 'en')
  if (!detail) throw new Error(`Missing English case study for ${topic}`)

  return (
    <CaseStudy
      locale="en"
      slug="passorder"
      topic={topic}
      title={title}
      company={cvEn.company}
      product={cvEn.product}
      role={site.role}
      detail={detail}
    />
  )
}

import type { Metadata } from 'next'
import { resumeVariants } from '../../content/resume'
import { site } from '../../lib/site'
import { ResumeDocument } from '../../components/ResumeDocument'

export const metadata: Metadata = {
  title: 'Resume',
  description: `${site.name} 이력서`,
  alternates: { canonical: '/resume/' },
}

export default function ResumePage() {
  return <ResumeDocument variant={resumeVariants[0]} />
}

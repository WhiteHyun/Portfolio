import type { Metadata } from 'next'
import { Portfolio } from '../../components/Portfolio'
import { site } from '../../lib/site'

export const metadata: Metadata = {
  title: { absolute: `${site.name} — iOS 개발자` },
  alternates: { canonical: '/ko/', languages: { en: '/', ko: '/ko/' } },
  openGraph: { title: site.title, description: site.description, url: '/ko/', locale: 'ko_KR', images: ['/images/seoul.webp'] },
}

export default function KoreanHome() {
  return <Portfolio locale="ko" />
}

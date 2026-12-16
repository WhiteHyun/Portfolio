import type { Metadata } from 'next'
import { Portfolio } from '../components/Portfolio'
import { site } from '../lib/site'

const title = `${site.nameEn} — ${site.role}`
const description = 'iOS development at PassOrder, macOS developer tools, and independent apps by SeungHyun Hong.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: '/',
    languages: { en: '/', ko: '/ko/' },
    types: { 'application/rss+xml': '/rss.xml' },
  },
  openGraph: { title, description, url: '/', locale: 'en_US', images: ['/images/seoul.webp'] },
}

export default function Home() {
  return <Portfolio locale="en" />
}

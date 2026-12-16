import { cvEn } from '../content/cv-en'

export function englishCasePath(topic: string) {
  return `/en/experience/passorder/${topic}/`
}

export function caseAlternates(slug: string, topic: string, locale: 'en' | 'ko') {
  const ko = `/experience/${slug}/${topic}/`
  if (slug !== 'passorder' || !cvEn.achievements.some((entry) => entry.topic === topic)) {
    return { canonical: ko }
  }
  const languages = { ko, en: englishCasePath(topic) }
  return { canonical: languages[locale], languages }
}

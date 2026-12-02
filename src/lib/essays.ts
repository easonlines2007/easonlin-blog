import { getCollection, type CollectionEntry } from 'astro:content'
import { sortEssays } from './essay-utils'
import { writingSections } from './essay-sections'
import type { Locale } from './i18n'
import { translatedEntries } from './translation-utils'

export async function getEssays(locale: Locale = 'zh') {
  const essays = sortEssays(await getCollection('essays'))
  return locale === 'en'
    ? translatedEntries(essays, await getCollection('translations'), 'essays')
    : essays.map((entry) => ({
        ...entry,
        translation: undefined as CollectionEntry<'translations'> | undefined
      }))
}

export async function getEssayPaths(locale: Locale = 'zh') {
  const essays = await getEssays(locale)
  return writingSections.flatMap((section) => {
    const entries = essays.filter((essay) => essay.data.section === section)
    return entries.map((essay, index) => ({
      params: { id: essay.id },
      props: { essay, newer: entries[index - 1], older: entries[index + 1] }
    }))
  })
}

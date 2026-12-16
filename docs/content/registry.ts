import { skills } from './skills'
import type { LocaleEntry, Localization, PortfolioContent } from './types'
import { localizedRoutes } from '../site/i18n'

function createContent(lang: string, texts: Localization): PortfolioContent {
  return {
    ...texts,
    lang,
    skills: skills.map(({ id, icon, category, highlight }) => ({
      id,
      name: texts.skills[id] ?? '',
      icon,
      category,
      highlight
    }))
  }
}

export const localeEntries: readonly LocaleEntry[] = localizedRoutes.map(
  ({ lang, localeCode, localization }) => ({
    vitepressKey: lang,
    routeBase: `/${lang}`,
    content: createContent(localeCode, localization)
  })
)

const entriesByRoute = new Map(localeEntries.map((entry) => [entry.vitepressKey, entry]))

const defaultEntry = localeEntries[0]

/** Resolve o conteúdo de um idioma com fallback para o idioma principal. */
export function getLocaleEntry(lang: string): LocaleEntry {
  return entriesByRoute.get(lang) ?? defaultEntry
}

/**
 * Monta um caminho interno respeitando o prefixo do idioma.
 * Ex.: localePath('/en', '/curriculum') → '/en/curriculum'
 */
export function localePath(routeBase: string, slug: string): string {
  if (slug === '/') return routeBase === '' ? '/' : `${routeBase}/`
  return `${routeBase}${slug}`
}

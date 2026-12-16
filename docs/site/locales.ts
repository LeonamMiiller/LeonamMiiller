import type { UserConfig } from 'vitepress'
import { localeEntries } from '../content/registry'
import { createThemeConfig } from './themeConfig'

type SiteLocales = NonNullable<UserConfig['locales']>

/**
 * Registra os idiomas no VitePress. Cada idioma usa seu prefixo de rota como chave.
 */
export function createLocales(): SiteLocales {
  const locales: SiteLocales = {}

  for (const entry of localeEntries) {
    locales[entry.vitepressKey] = {
      label: entry.content.ui.localeLabel,
      lang: entry.content.lang,
      link: `${entry.routeBase}/`,
      title: entry.content.profile.displayName,
      description: entry.content.description,
      themeConfig: createThemeConfig(entry)
    }
  }

  return locales
}

import type { Localization, LocalizationOverrides } from '../content/types'
import defaultTexts from '../locales/loc_default.json'
import enTexts from '../locales/loc_en-US.json'
import ptBRTexts from '../locales/loc_pt-BR.json'
import esTexts from '../locales/loc_es-ES.json'

export const defaultLocalization = defaultTexts satisfies LocalizationOverrides

const translations = [
  { lang: 'br', localeCode: 'pt-BR', overrides: ptBRTexts },
  { lang: 'en', localeCode: 'en-US', overrides: enTexts },
  { lang: 'es', localeCode: 'es-ES', overrides: esTexts }
] satisfies { lang: string; localeCode: 'pt-BR' | 'en-US' | 'es-ES'; overrides: LocalizationOverrides }[]

function isObject(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function mergeTexts(fallback: unknown, localized: unknown): unknown {
  if (localized === undefined) return fallback

  // Listas localizadas definem o tamanho. Os registros correspondem pela posição.
  if (Array.isArray(fallback) && Array.isArray(localized)) {
    return localized.map((item, index) => mergeTexts(fallback[index], item))
  }

  if (isObject(fallback) && isObject(localized)) {
    const keys = new Set([...Object.keys(fallback), ...Object.keys(localized)])
    return Object.fromEntries(
      [...keys].map((key) => [
        key,
        mergeTexts(
          Object.hasOwn(fallback, key) ? fallback[key] : undefined,
          Object.hasOwn(localized, key) ? localized[key] : undefined
        )
      ])
    )
  }

  return localized
}

export const localizedRoutes = translations.map(({ lang, localeCode, overrides }) => ({
  lang,
  localeCode,
  localization: mergeTexts(defaultLocalization, overrides) as Localization
}))

export type LocaleParams = (typeof localizedRoutes)[number]

export function localizedPaths() {
  return localizedRoutes.map((params) => ({ params }))
}

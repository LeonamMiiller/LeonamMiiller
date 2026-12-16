import type { Localization, LocalizationOverrides, LocaleEntry, PortfolioContent } from './types'
import { skills } from './skills'
import defaultTexts from '../lang/locales/loc_default.json'
import ptBRTexts from '../lang/locales/loc_pt-BR.json'
import enTexts from '../lang/locales/loc_en-US.json'
import esTexts from '../lang/locales/loc_es-ES.json'

/**
 * Registro central de idiomas (ponto de composição da camada de conteúdo).
 *
 * Estrutura dos fontes:
 *   docs/lang/br|en|es/   páginas Markdown de cada idioma
 *   docs/lang/locales/    textos localizados (loc_*.json)
 *   docs/content/         domínio compartilhado (types, skills, registry)
 *
 * As páginas vivem em `lang/`, mas as URLs públicas são limpas
 * (`/br`, `/en`, `/es`) graças ao `rewrites` configurado em `site/index.ts`.
 *
 * Fonte dos textos: `lang/locales/loc_default.json` e suas traduções em `loc_*.json`.
 * Fonte das skills: `content/skills.ts` (arquivo único), com o nome
 * traduzido resolvido pelo mapa `skills` do JSON do idioma.
 *
 * Para adicionar um novo idioma (Open/Closed):
 *   1. crie `lang/locales/loc_<idioma>-<REGIÃO>.json` com os textos;
 *   2. crie `lang/<código>/` com as páginas;
 *   3. registre-o em `localeEntries` abaixo (e no `rewrites` de `site/index.ts`).
 * Nenhum componente ou página precisa ser alterado.
 */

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

function createContent(lang: string, overrides: LocalizationOverrides): PortfolioContent {
  const texts = mergeTexts(defaultTexts as Localization, overrides) as Localization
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

export const localeEntries: readonly LocaleEntry[] = [
  { vitepressKey: 'root', routeBase: '/br', content: createContent('pt-BR', ptBRTexts) },
  { vitepressKey: 'en', routeBase: '/en', content: createContent('en-US', enTexts) },
  { vitepressKey: 'es', routeBase: '/es', content: createContent('es-ES', esTexts) }
]

const entriesByLang = new Map<string, LocaleEntry>(
  localeEntries.map((entry) => [entry.content.lang, entry])
)

const defaultEntry = localeEntries[0]

/** Resolve o conteúdo de um idioma com fallback para o idioma principal. */
export function getLocaleEntry(lang: string): LocaleEntry {
  return entriesByLang.get(lang) ?? defaultEntry
}

/**
 * Monta um caminho interno respeitando o prefixo do idioma.
 * Ex.: localePath('/en', '/curriculum') → '/en/curriculum'
 */
export function localePath(routeBase: string, slug: string): string {
  if (slug === '/') return routeBase === '' ? '/' : `${routeBase}/`
  return `${routeBase}${slug}`
}

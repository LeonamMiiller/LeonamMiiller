import type { UserConfig } from 'vitepress'
import { localeEntries } from '../content/registry'
import { createLocales } from './locales'
import { defaultLocalization, localizedRoutes } from './i18n'
import type { LocaleParams } from './i18n'

/**
 * Fábrica da configuração do VitePress (ponto de composição do site).
 *
 * A configuração depende das abstrações da camada de conteúdo
 * (LocaleEntry / PortfolioContent), não de detalhes concretos de um
 * idioma — Dependência de Inversão de Controle (DIP).
 */
export function createSiteConfig(): UserConfig {
  const defaultContent = localeEntries[0].content

  return {
    // Repositório `LeonamMiiller/LeonamMiiller` publicado como GitHub Pages
    // de projeto: https://leonammiller.github.io/LeonamMiiller/
    base: '/LeonamMiiller/',
    title: defaultContent.profile.displayName,
    description: defaultContent.description,
    lastUpdated: true,
    cleanUrls: true,
    srcExclude: ['site/pages/**/*.md'],
    markdown: {
      config(md) {
        // O plugin de âncoras gera o rótulo antes de o Vue avaliar o título.
        md.core.ruler.push('localized_heading_permalinks', ({ tokens }) => {
          for (const token of tokens) {
            for (const child of token.children ?? []) {
              if (child.attrGet('class') !== 'header-anchor') continue
              const label = child.attrGet('aria-label') ?? ''
              const expression = label.match(/\{\{\s*((?:\$params\.localization\.pages|redirect)\.[\w.]+)\s*\}\}/)?.[1]
              if (!expression) continue
              child.attrs = child.attrs?.filter(([name]) => name !== 'aria-label') ?? []
              child.attrSet(':aria-label', expression)
            }
          }
        })
      }
    },
    rewrites: (page) => {
      const prefix = 'site/routes/'
      if (page.startsWith(`${prefix}auto-`)) return page.slice(prefix.length + 'auto-'.length)
      const route = localizedRoutes.find(({ lang }) => page.startsWith(`${prefix}${lang}-`))
      if (!route) return page

      const filename = page.slice(prefix.length + route.lang.length + 1)
      return `${route.lang}/${filename}`
    },
    transformPageData(pageData, { siteConfig }) {
      if (pageData.params?.lang === 'auto') {
        const { title, description } = defaultLocalization.pages.redirect
        const { base } = siteConfig.site
        const page = pageData.params.page
        return {
          title, description,
          frontmatter: {
            layout: false,
            head: [
              ['script', { src: base + 'lang-redirect.js', 'data-page': page }],
              ['meta', { 'http-equiv': 'refresh', content: `1; url=${base}br/${page}` }]
            ]
          }
        }
      }
      if (pageData.relativePath === 'index.md') {
        const { title, description } = defaultLocalization.pages.redirect
        return { title, description }
      }

      const params = pageData.params as (LocaleParams & { page: string; companyId?: string }) | undefined
      if (!params) return

      const key = params.page === 'index' ? 'home' : params.page
      const pages = params.localization.pages
      if (params.companyId) {
        const companies = pages.experience.companies
        const company = companies[params.companyId as keyof typeof companies]
        if (company) return { title: company.heading, description: company.intro }
      }
      const texts = Object.hasOwn(pages, key) ? pages[key as keyof typeof pages] : undefined
      if (texts) return { title: texts.title, description: texts.description }
    },
    locales: createLocales(),
    head: [
      [
        'link',
        {
          rel: 'icon',
          type: 'image/png',
          href: defaultContent.profile.avatar
        }
      ],
      ['meta', { name: 'theme-color', content: '#2563eb' }]
    ]
  }
}

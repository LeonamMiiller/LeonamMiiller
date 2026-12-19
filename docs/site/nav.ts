import type { DefaultTheme } from 'vitepress'
import type { LocaleEntry } from '../content/types'
import { localePath } from '../content/registry'

/**
 * Monta a barra de navegação superior de um idioma.
 * O `base` do site é aplicado automaticamente pelo tema padrão (VPLink).
 */
export function createPageLinks(entry: LocaleEntry): DefaultTheme.NavItemWithLink[] {
  return entry.content.ui.nav.map((item) => ({
    text: item.text,
    link: localePath(entry.routeBase, item.link)
  }))
}

export function createNav(entry: LocaleEntry): DefaultTheme.NavItemWithLink[] {
  const links = createPageLinks(entry)
  const curriculum = links.findIndex((item) => item.link === localePath(entry.routeBase, '/curriculum'))
  links.splice(curriculum + 1, 0, {
    text: entry.content.pages.home.about,
    link: localePath(entry.routeBase, '/experience')
  })
  return links
}

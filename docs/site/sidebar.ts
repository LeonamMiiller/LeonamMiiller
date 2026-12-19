import type { DefaultTheme } from 'vitepress'
import type { LocaleEntry } from '../content/types'
import { createPageLinks } from './nav'
import { localePath } from '../content/registry'
import { companyPages } from './experiences'

/**
 * Monta a sidebar de um idioma: navegação principal + atalhos sociais.
 * Um único array aplica-se a todas as páginas do idioma.
 */
export function createSidebar(entry: LocaleEntry): DefaultTheme.SidebarItem[] {
  const { content } = entry

  return [
    {
      text: content.ui.sidebar.main,
      items: createPageLinks(entry).map((item) => {
        if (item.link !== localePath(entry.routeBase, '/curriculum')) return item

        return {
          ...item,
          collapsed: false,
          items: companyPages(content.experience).map(({ company, page }) => ({
            text: company,
            link: localePath(entry.routeBase, `/${page}`)
          }))
        }
      })
    },
    {
      text: content.ui.sidebar.connect,
      items: content.contact.socials.map((social) => ({
        text: social.label,
        link: social.url
      }))
    }
  ]
}

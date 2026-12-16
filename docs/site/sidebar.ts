import type { DefaultTheme } from 'vitepress'
import type { LocaleEntry } from '../content/types'
import { createNav } from './nav'

/**
 * Monta a sidebar de um idioma: navegação principal + atalhos sociais.
 * Um único array aplica-se a todas as páginas do idioma.
 */
export function createSidebar(entry: LocaleEntry): DefaultTheme.SidebarItem[] {
  const { content } = entry

  return [
    {
      text: content.ui.sidebar.main,
      items: createNav(entry)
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

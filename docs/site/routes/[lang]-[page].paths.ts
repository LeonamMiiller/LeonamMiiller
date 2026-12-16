import { readdirSync } from 'node:fs'
import { localizedPaths } from '../i18n'

export function getPageTemplates() {
  return readdirSync(new URL('../pages/', import.meta.url), { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith('.md'))
    .map((entry) => entry.name)
    .sort()
}

export default {
  paths() {
    const templates = getPageTemplates()
    return localizedPaths().flatMap(({ params }) =>
      templates.map((template) => {
        const page = template.slice(0, -'.md'.length)
        return {
          params: { ...params, page },
          content: `<!-- @include: @/site/pages/${template} -->`
        }
      })
    )
  }
}

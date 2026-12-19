import { readdirSync } from 'node:fs'
import { localizedPaths } from '../i18n'
import { companyPages } from '../experiences'

function getPageTemplates() {
  return readdirSync(new URL('../pages/', import.meta.url), { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith('.md'))
    .map((entry) => entry.name)
    .sort()
}

export default {
  paths() {
    const templates = getPageTemplates()
    return localizedPaths().flatMap(({ params }) => {
      const pages = templates.map((template) => ({
        params: { ...params, page: template.slice(0, -'.md'.length) },
        content: `<!-- @include: @/site/pages/${template} -->`
      }))
      const companies = companyPages(params.localization.experience).map(({ id, page }) => ({
        params: { ...params, page, companyId: id },
        content: `<CurriculumLink :lang="$params.lang" />

<!-- @include: @/site/pages/${page}.md -->`
      }))
      return [...pages, ...companies]
    })
  }
}

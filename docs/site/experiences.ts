import { readdirSync } from 'node:fs'
import type { Experience } from '../content/types'

const templates = new Set(readdirSync(new URL('./pages/experiences/', import.meta.url)))

function startMonth({ period }: Experience) {
  const [month, year] = period.split(' ')[0].split('/').map(Number)
  return year * 12 + month
}

export function companyPages(jobs: Experience[]) {
  return jobs
    .filter(({ id }) => templates.has(`${id}.md`))
    .sort((a, b) => startMonth(b) - startMonth(a))
    .map(({ id, company, sidebarLabel }) => ({
      id,
      company: sidebarLabel ?? company,
      page: `experiences/${id}`
    }))
}

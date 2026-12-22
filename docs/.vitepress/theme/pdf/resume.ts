import type { LocaleParams } from '../../../site/i18n'
import { glyph, profilePhoto, technologyIcon } from './images'
import regular from './Lato-Regular.ttf?inline'
import boldFont from './Lato-Bold.ttf?inline'

const light = {
  paper: '#ffffff', sidebar: '#303338', ink: '#303338', muted: '#47535c',
  accent: '#17626c', rule: '#bcc8cb'
}
const night = {
  paper: '#202328', sidebar: '#13161b', ink: '#f3f5f7', muted: '#ccd4dc',
  accent: '#8edfe2', rule: '#505c66'
}
const white = '#ffffff'
const mint = '#afe1e3'

export async function downloadResume({ localization, lang, localeCode }: LocaleParams, dark: boolean) {
  const { profile, contact, experience, pages, skills, education, references, ui } = localization
  const labels = pages.curriculum.pdf
  const base = labels.website + lang + '/'
  const theme = dark ? night : light
  const [{ jsPDF }, photo] = await Promise.all([import('jspdf'), profilePhoto()])
  const doc = new jsPDF({ unit: 'pt', format: 'a4', compress: true, putOnlyUsedFonts: true })
  const { width, height } = doc.internal.pageSize
  doc.setProperties({ title: pages.curriculum.title, author: profile.fullName })
  doc.setLanguage(localeCode)
  for (const [style, data] of Object.entries({ normal: regular, bold: boldFont })) {
    const file = 'Lato-' + style + '.ttf'
    doc.addFileToVFS(file, data.split(',')[1])
    doc.addFont(file, 'Lato', style)
  }
  const side = 194
  const right = width - 26

  function font(size: number, bold = false) {
    doc.setFont('Lato', bold ? 'bold' : 'normal').setFontSize(size)
  }

  function text(x: number, y: number, str: string, size: number, color: string,
    bold = false, max = right - x, url?: string) {
    font(size, bold)
    const fit = Math.min(size, size * max / (doc.getTextWidth(str) || 1))
    doc.setFontSize(fit).setTextColor(color).text(str, x, y)
    if (url) doc.link(x, y - fit, doc.getTextWidth(str), fit + 3, { url })
  }

  function wrap(str: string, width: number, size: number): string[] {
    font(size)
    return doc.splitTextToSize(str, width)
  }

  function paragraph(x: number, y: number, str: string, w: number, size: number, color: string) {
    for (const line of wrap(str, w, size)) {
      text(x, y, line, size, color, false, w)
      y += size * 1.35
    }
    return y
  }

  function rule(x: number, y: number, end: number, color = theme.rule) {
    doc.setDrawColor(color).setLineWidth(0.65).line(x, y, end, y)
  }

  function symbol(id: Parameters<typeof glyph>[0], x: number, y: number, color = theme.accent, size = 11) {
    doc.addImage(glyph(id, color), 'PNG', x, y - size + 2, size, size, id + color)
  }

  function section(title: string, y: number) {
    rule(21, y - 17, side - 21, '#727e86')
    text(21, y, title.toUpperCase(), 10.8, white, true, side - 42)
  }

  function heading(title: string, y: number, id: 'work' | 'results') {
    symbol(id, 218, y, theme.accent, 15)
    text(241, y, title.toUpperCase(), 12.5, theme.ink, true)
    rule(219, y + 10, right)
  }

  function firstSidebar() {
    doc.setFillColor(mint).circle(97, 90, 64, 'F')
    doc.addImage(photo, 'PNG', 35, 28, 124, 124)
    section(pages.home.about, 192)
    paragraph(21, 213, profile.tagline, 152, 10.2, white)
    section(labels.profiles, 337)
    const links = contact.socials.map(({ url }) => ({
      name: new URL(url).pathname.slice(1).replace(/\/$/, ''), url
    }))
    links.push({ name: labels.portfolio, url: base + 'experience' })
    links.forEach(({ name, url }, i) => {
      symbol('link', 21, 359 + 21 * i, mint)
      text(39, 359 + 21 * i, name, 10, white, false, 135, url)
    })
    section(labels.technologies, 449)
    labels.technologyIds.forEach((id, i) => {
      const icon = technologyIcon(id)
      const x = 43 + i % 3 * 54
      const y = 466 + Math.floor(i / 3) * 54
      if (icon) doc.addImage(icon, 'PNG', x - 15, y, 30, 30)
      const name = skills[id]
      font(9, true)
      text(x - Math.min(25, doc.getTextWidth(name) / 2), y + 43, name, 9, white, true, 50)
    })
    section(pages.curriculum.education, 667)
    let y = 689
    for (const course of education) {
      y = paragraph(21, y, course.title, 152, 10.3, white)
      text(21, y + 6, course.institution, 10, mint, true, 152)
      text(21, y + 21, course.location + ' • ' + course.status, 9, white, false, 152)
      y += 42
    }
  }

  function secondSidebar() {
    section(labels.competencies, 42)
    labels.strengths.forEach((item, i) => {
      doc.setFillColor(mint).circle(24, 61 + i * 18, 1.8, 'F')
      text(34, 64 + i * 18, item, 10, white, false, 140)
    })
    section(labels.tools, 195)
    Object.entries(labels.toolGroups).forEach(([id, tools], i) => {
      text(21, 215 + i * 53, ui.categories[id], 10.5, mint, true, 152)
      paragraph(21, 230 + i * 53, tools, 152, 10, white)
    })
    const certificates = pages.certifications
    section(certificates.heading, 397)
    const hours = certificates.items.reduce((sum, item) => sum + item.hours, 0)
    text(21, 418, certificates.issuer + ' • ' + hours + ' h', 10.5, white, true, 152, base + 'certifications')
    certificates.items.forEach((item, i) => {
      const y = 440 + i * 19
      const title = item.event ? item.name + ' · ' + item.shortName : item.shortName
      text(21, y, title, 9.6, mint, true, 127, base + 'certifications#' + item.id)
      text(153, y, item.hours + ' h', 9, white, false, 22)
    })

    section(ui.categories.spoken, 558)
    paragraph(21, 578, labels.languages.map(id => skills[id]).join(', '), 152, 10, white)
    section(pages.curriculum.references, 627)
    references.forEach(({ name, role, github, linkedin }, i) => {
      const y = 648 + 65 * i
      text(21, y, name, 10.6, white, true, 152)
      text(21, y + 16, role, 9.5, white, false, 152)
      if (linkedin) text(21, y + 36, 'LinkedIn', 9.5, mint, true, 65, linkedin)
      if (github) text(96, y + 36, 'GitHub', 9.5, mint, true, 65, github)
    })
  }

  function header() {
    const [first, ...last] = profile.displayName.toUpperCase().split(' ')
    text(219, 52, first, 27, theme.ink, true, 190)
    text(219, 82, last.join(' '), 27, theme.ink, true, 190)
    text(219, 103, profile.role, 11, theme.accent, true)
    symbol('phone', 420, 46)
    text(437, 46, contact.phone, 9.5, theme.muted, false, 132, 'tel:' + contact.phone.replace(/[^+0-9]/g, ''))
    symbol('email', 420, 67)
    text(437, 67, contact.email, 9.5, theme.muted, false, 132, 'mailto:' + contact.email)
    symbol('location', 420, 88)
    text(437, 88, contact.location, 9.5, theme.muted)
  }

  // Mede as linhas antes de distribuir as experiências, sem quebrar uma empresa entre folhas.
  function timeline(start: number, bottom: number, jobs: typeof experience) {
    heading(labels.experience, start - 38, 'work')
    const measure = (size: number) => jobs.map(job => {
      const bullets = job.highlights.map(item => wrap(item, right - 299, size))
      const lines = bullets.reduce((sum, item) => sum + item.length, 0)
      return { job, bullets, height: 34 + lines * size * 1.24 + bullets.length * 4 }
    })
    let size = 10.5
    let rows = measure(size)
    const available = bottom - start
    const used = () => rows.reduce((sum, row) => sum + row.height, 0)
    while (used() + (rows.length - 1) * 20 > available && size > 8) {
      size -= 0.25
      rows = measure(size)
    }
    const gap = (available - used()) / Math.max(1, rows.length - 1)
    let y = start
    rows.forEach(({ job, bullets, height }, i) => {
      if (i > 0) rule(219, y - gap / 2 - 9, right)
      if (i < rows.length - 1) {
        doc.setDrawColor(theme.rule).line(274, y - 4, 274, y + height + gap - 4)
      }
      doc.setFillColor(theme.accent).circle(274, y - 4, 3.5, 'F')
      const dates = job.period.split(' – ')
      dates.forEach((date, n) => text(219, y + n * 14, date, 9.5, theme.muted, !n, 48))
      text(219, y + 33, job.location.split(' - ').pop()!.split(',')[0], 9, theme.accent, true, 48)
      text(289, y, job.role, 11.3, theme.ink, true)
      text(289, y + 16, job.company, 10.4, theme.accent, true, 280, base + 'experiences/' + job.id)
      let top = y + 34
      for (const lines of bullets) {
        doc.setFillColor(theme.accent).circle(291, top - 3, 1.5, 'F')
        for (const line of lines) {
          text(299, top, line, size, theme.ink)
          top += size * 1.24
        }
        top += 4
      }
      y += height + gap
    })
  }

  function results() {
    heading(labels.results, 665, 'results')
    labels.outcomes.forEach((item, i) => {
      text(219, 702 + i * 36, labels.metrics[i], 13, theme.accent, true, 65)
      paragraph(288, 698 + i * 36, item, right - 288, 9.6, theme.ink)
    })
  }

  const split = Math.ceil(experience.length / 2)
  for (const page of [1, 2]) {
    if (page === 2) doc.addPage()
    doc.setFillColor(theme.paper).rect(0, 0, width, height, 'F')
    doc.setFillColor(theme.sidebar).rect(0, 0, side, height, 'F')
    if (page === 1) {
      firstSidebar()
      header()
      timeline(176, 792, experience.slice(0, split))
    } else {
      secondSidebar()
      timeline(91, 646, experience.slice(split))
      results()
    }
    rule(21, 786, 173, '#727e86')
    text(21, 810, profile.displayName.toUpperCase(), 9, white, true, 108)
    text(139, 810, '0' + page + ' / 02', 9, mint, true, 40)
    rule(219, 798, right)
    text(219, 818, labels.details, 9, theme.accent, true, 150, base + 'experience')
    text(387, 818, labels.website.replace(/^https?:\/\//, ''), 9, theme.muted, false, 182, base)
  }
  doc.save([profile.displayName.replaceAll(' ', '-'), labels.filename, localeCode].join('-') + '.pdf')
}

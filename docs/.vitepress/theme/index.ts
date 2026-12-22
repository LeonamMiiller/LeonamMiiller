import { h } from 'vue'
import PdfButton from './components/PdfButton.vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'

import Hero from './components/Hero.vue'
import ProfileSummary from './components/ProfileSummary.vue'
import SkillGrid from './components/SkillGrid.vue'
import CurriculumLink from './components/CurriculumLink.vue'
import ExperienceHeading from './components/ExperienceHeading.vue'
import ExperienceTimeline from './components/ExperienceTimeline.vue'
import EducationList from './components/EducationList.vue'
import CertificationList from './components/CertificationList.vue'
import PersonalData from './components/PersonalData.vue'
import ReferenceList from './components/ReferenceList.vue'
import ContactCards from './components/ContactCards.vue'
import LanguageGrid from './components/LanguageGrid.vue'

import './styles/tokens.css'
import './styles/components.css'

export default {
  extends: DefaultTheme,
  Layout: () => h(DefaultTheme.Layout, null, {
    'nav-bar-content-after': () => h(PdfButton)
  }),
  enhanceApp({ app }) {
    // Componentes disponíveis em todos os idiomas via páginas Markdown.
    app.component('Hero', Hero)
    app.component('ProfileSummary', ProfileSummary)
    app.component('SkillGrid', SkillGrid)
    app.component('CurriculumLink', CurriculumLink)
    app.component('ExperienceHeading', ExperienceHeading)
    app.component('ExperienceTimeline', ExperienceTimeline)
    app.component('EducationList', EducationList)
    app.component('CertificationList', CertificationList)
    app.component('PersonalData', PersonalData)
    app.component('ReferenceList', ReferenceList)
    app.component('ContactCards', ContactCards)
    app.component('LanguageGrid', LanguageGrid)
  }
} satisfies Theme

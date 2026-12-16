/**
 * Camada de DOMÍNIO do portfólio.
 *
 * Este módulo define os contratos (abstrações) compartilhados por todos os
 * idiomas. Nenhum dado concreto vive aqui: apenas tipos.
 *
 * Princípios SOLID aplicados:
 * - ISP: interfaces pequenas e específicas (Skill, Experience, Project...)
 *        em vez de um único objeto monolítico.
 * - LSP: qualquer idioma que implemente `PortfolioContent` é substituível
 *        por outro em qualquer página ou componente.
 */

/** Categorias de habilidades. O rótulo exibido fica em `ui.categories`. */
export type SkillCategoryId = string[]

export interface Skill {
  id: string
  name: string
  /** URL do ícone (ícones usados no README). */
  icon: string
  category: SkillCategoryId
  /** Prioridade nos destaques. Valores menores aparecem primeiro. */
  highlight: number
}

export interface Experience {
  role: string
  company: string
  location: string
  /** Período já formatado, ex.: "08/2024 – 02/2026". */
  period: string
  /** Destaques / responsabilidades do cargo. */
  highlights: string[]
}

export interface Education {
  title: string
  /** Situação já traduzida no conteúdo, ex.: "Em progresso". */
  status: string
  institution: string
  location: string
  description: string
}

export interface Project {
  name: string
  description: string
  /** URL do repositório no GitHub. */
  url: string
  /** Linguagem principal, ex.: "Delphi", "C#". */
  language?: string
  stars: number
  /** Tags temáticas, ex.: "Reverse Engineering". */
  topics: string[]
}

export interface Reference {
  name: string
  role: string
  github?: string
  linkedin?: string
}

export interface SocialLink {
  network: string[]
  label: string
  url: string
}

export interface ContactInfo {
  phone: string
  email: string
  location: string
  socials: SocialLink[]
}

export interface PersonalData {
  nationality: string
  birthDate: string
  maritalStatus: string
}

export interface Profile {
  fullName: string
  /** Nome curto exibido em títulos e navegação. */
  displayName: string
  role: string
  /** Frase de efeito abaixo do cargo. */
  tagline: string
  avatar: string
  /** Parágrafos da seção "Sobre". */
  summary: string[]
}

/** Item de navegação. `link` é um slug SEM prefixo de idioma, ex.: "/curriculum". */
export interface NavItem {
  text: string
  link: string
}

/** Textos de interface (UI) do idioma — rótulos usados pelos componentes. */
export interface UiTexts {
  /** Rótulo do idioma no seletor do VitePress, ex.: "Português". */
  localeLabel: string
  nav: NavItem[]
  sidebar: {
    main: string
    connect: string
  }
  hero: {
    ctaResume: string
    ctaProjects: string
    ctaContact: string
  }
  labels: {
    skills: string
    experience: string
    education: string
    projects: string
    references: string
    personalData: string
    objective: string
    period: string
    company: string
    location: string
    email: string
    phone: string
    nationality: string
    birthDate: string
    maritalStatus: string
    stars: string
    viewAll: string
    viewProject: string
    /** CTA do card de idioma na página raiz, ex.: "Acessar". */
    openLanguage: string
  }
  categories: Record<string, string>
  footer: {
    message: string
    copyright: string
  }
  theme: {
    outlineTitle: string
    lastUpdated: string
    docFooterPrev: string
    docFooterNext: string
    returnToTop: string
    sidebarMenuLabel: string
    darkModeLabel: string
  }
}

/** Contrato de um idioma do portfólio (LSP). */
export interface PortfolioContent {
  /** BCP-47, ex.: "pt-BR", "en", "es". */
  lang: string
  title: string
  description: string
  profile: Profile
  personal: PersonalData
  skills: Skill[]
  experience: Experience[]
  education: Education[]
  projects: Project[]
  references: Reference[]
  contact: ContactInfo
  ui: UiTexts
}

/**
 * Formato completo de `locales/loc_default.json`.
 *
 * A única diferença para `PortfolioContent` são as skills: no JSON elas
 * são um mapa `id → nome` (traduzido por idioma), enquanto no conteúdo
 * final elas são a lista resolvida vinda de `content/skills.ts`.
 */
export interface Localization {
  pages: typeof import('../locales/loc_default.json')['pages']
  title: string
  description: string
  profile: Profile
  personal: PersonalData
  /** skillId → nome do skill neste idioma, ex.: { "english": "Inglês" }. */
  skills: Record<string, string>
  experience: Experience[]
  education: Education[]
  projects: Project[]
  references: Reference[]
  contact: ContactInfo
  ui: UiTexts
}

/** Os demais arquivos de idioma podem omitir propriedades em qualquer nível. */
export type LocalizationOverrides = DeepPartial<Localization>

type DeepPartial<T> = T extends readonly (infer Item)[]
  ? DeepPartial<Item>[]
  : T extends object
    ? { [Key in keyof T]?: DeepPartial<T[Key]> }
    : T

/** Entrada de idioma usada pelo restante do site. */
export interface LocaleEntry {
  /** Prefixo de idioma usado como chave de locale no VitePress. */
  vitepressKey: string
  /** Prefixo de rota sem barra final, como "/br". */
  routeBase: string
  content: PortfolioContent
}

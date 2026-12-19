import type { SkillCategoryId } from './types'

/**
 * Implementação única de skills (compartilhada por todos os idiomas).
 *
 * Os nomes exibidos NÃO estão aqui: cada `id` é uma chave de tradução
 * resolvida em `locales/loc_*.json` (campo `skills`).
 * Ícone e categoria são dados neutros em idioma.
 */
export interface SkillDefinition {
  /** Chave de tradução usada em `loc_*.json → skills[id]`. */
  id: string
  /** URL do ícone (ícones usados no README). */
  icon: string
  category: SkillCategoryId
  /** Prioridade nos destaques. Valores menores aparecem primeiro. */
  highlight: number
}

export const skills: readonly SkillDefinition[] = [
  { id: 'git', icon: 'https://img.icons8.com/fluency/64/git.png', category: ['primary'], highlight: 0 },
  { id: 'rea', icon: 'https://img.icons8.com/external-flaticons-flat-flat-icons/64/external-reverse-engineering-data-analytics-flaticons-flat-flat-icons.png', category: ['primary'], highlight: 1 },
  { id: 'english', icon: 'https://img.icons8.com/fluency/64/talk-male.png', category: ['spoken'], highlight: 2 },
  { id: 'portuguese', icon: 'https://img.icons8.com/fluency/64/talk-male.png', category: ['spoken'], highlight: 2 },
  { id: 'spanish', icon: 'https://img.icons8.com/fluency/64/talk-male.png', category: ['spoken'], highlight: 2 },
  { id: 'claude-ai', icon: 'https://img.icons8.com/fluency/64/claude-ai.png', category: ['ai-agent'], highlight: 2 },
  { id: 'codex-ai', icon: 'https://img.icons8.com/fluency/64/chatgpt.png', category: ['ai-agent'], highlight: 2 },
  { id: 'gemini-ai', icon: 'https://img.icons8.com/fluency/64/gemini-ai.png ', category: ['ai-agent'], highlight: 2 },
  { id: 'delphi', icon: 'https://img.icons8.com/color/64/delphi-ide.png', category: ['language'], highlight: 1 },
  { id: 'dart', icon: 'https://img.icons8.com/color/64/flutter.png', category: ['language', 'primary'], highlight: 1 },
  { id: 'java', icon: 'https://img.icons8.com/fluency/64/java-coffee-cup-logo.png', category: ['language', 'primary'], highlight: 1 },
  { id: 'csharp', icon: 'https://img.icons8.com/fluency/64/c-sharp-logo.png', category: ['language'], highlight: 2 },
  { id: 'visual-foxpro', icon: 'https://img.icons8.com/fluency/64/fox.png', category: ['language'], highlight: 2 },
  { id: 'rest-api', icon: 'https://img.icons8.com/fluency/64/api-settings.png', category: ['web', 'primary'], highlight: 0 },
  { id: 'graphql', icon: 'https://img.icons8.com/fluency/64/graphql.png', category: ['web'], highlight: 2 },
  { id: 'nodejs', icon: 'https://img.icons8.com/color/64/nodejs.png', category: ['web'], highlight: 2 },
  { id: 'nextjs', icon: 'https://img.icons8.com/color/64/nextjs.png', category: ['web'], highlight: 2 },
  { id: 'postgresql', icon: 'https://img.icons8.com/color/64/postgreesql.png', category: ['database'], highlight: 2 },
  { id: 'mysql', icon: 'https://img.icons8.com/fluency/64/mysql-logo.png', category: ['database'], highlight: 1 },
  { id: 'mongodb', icon: 'https://img.icons8.com/color/64/mongodb.png', category: ['database'], highlight: 2 },
  { id: 'angularjs', icon: 'https://img.icons8.com/fluency/64/angularjs.png', category: ['web'], highlight: 20 },
  { id: 'vuejs', icon: 'https://img.icons8.com/fluency/64/vuejs.png', category: ['web'], highlight: 20 },
  { id: 'reactjs', icon: 'https://img.icons8.com/color/64/react-native.png', category: ['web'], highlight: 20 },
  { id: 'linux', icon: 'https://img.icons8.com/fluency/64/linux-client.png', category: ['tool', 'platform'], highlight: 2 },
  { id: 'windows', icon: 'https://img.icons8.com/fluency/64/windows-client.png', category: ['tool', 'platform'], highlight: 2 },
  { id: 'mobile', icon: 'https://img.icons8.com/fluency/64/hand-with-smartphone.png', category: ['platform'], highlight: 2 },
  { id: 'web', icon: 'https://img.icons8.com/fluency/64/web-design--v1.png', category: ['platform'], highlight: 2 },
  { id: 'jira', icon: 'https://img.icons8.com/color/64/jira.png', category: ['tool'], highlight: 20 },
  { id: 'azure', icon: 'https://img.icons8.com/fluency/64/azure-1.png', category: ['cloud'], highlight: 20 },
  { id: 'aws', icon: 'https://img.icons8.com/color/64/amazon-web-services.png', category: ['cloud'], highlight: 20 }

]

export default skills

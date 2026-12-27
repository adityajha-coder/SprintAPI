export type SectionId =
  | 'apis'
  | 'tools'
  | 'extensions'
  | 'chrome-extensions'
  | 'ai-skills'
  | 'ai-models'

export type ToolTypeFilter = 'all' | 'open-source' | 'not-open-source'
export type SkillSourceFilter = 'all' | 'official' | 'community'

export type GroupedCategory<T> = {
  cat: string
  items: T[]
}

export type ApiEntry = {
  name: string
  desc: string
  url: string
  category: string
  auth: string
  cors: boolean
  pricing: string
}

export type ToolEntry = {
  name: string
  desc: string
  url: string
  category: string
  openSource?: boolean
}

export type ExtensionEntry = {
  name: string
  desc: string
  id: string
  category: string
  icon?: string
  url?: string
}

export type AiSkillEntry = {
  name: string
  desc: string
  url: string
  category: string
  ecosystem?: string[]
  installCmd?: string
  openSource?: boolean
  official?: boolean
}

export type AiModelSizeBucket =
  | '≤4B'
  | '7B–14B'
  | '30B–72B'
  | '100B+'
  | 'Unspecified'

export type AiModelEntry = {
  name: string
  provider: string
  desc: string
  url: string
  modality: string
  params: string
  sizeBucket: AiModelSizeBucket
  context?: string
  license: string
  runWith?: string[]
  ollamaCmd?: string
}

export type SectionItemMap = {
  apis: ApiEntry
  tools: ToolEntry
  extensions: ExtensionEntry
  'chrome-extensions': ExtensionEntry
  'ai-skills': AiSkillEntry
  'ai-models': AiModelEntry
}

export type SectionCounts = Record<SectionId, number> & {
  toolsOpenSource: number
  toolsNotOpenSource: number
}


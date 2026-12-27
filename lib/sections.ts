import type { SectionId } from '@/lib/types'

export interface SectionMeta {
  id: SectionId
  label: string
  shortLabel: string
  href: `/${SectionId}`
  heading: string
  title: string
  description: string
  singular: string
}

export const SECTIONS: Record<SectionId, SectionMeta> = {
  apis: {
    id: 'apis',
    label: 'APIs',
    shortLabel: 'APIs',
    href: '/apis',
    heading: 'Free Public APIs',
    title: 'Free Public APIs | SprintAPI',
    description:
      'Browse and filter curated free public APIs by category, auth type, and pricing.',
    singular: 'API',
  },
  tools: {
    id: 'tools',
    label: 'Tools',
    shortLabel: 'Tools',
    href: '/tools',
    heading: 'Developer Tools',
    title: 'Developer Tools | SprintAPI',
    description:
      'Explore hand-picked developer utilities, filtered by open source status and category.',
    singular: 'tool',
  },
  extensions: {
    id: 'extensions',
    label: 'VS Code Extensions',
    shortLabel: 'VSC Extensions',
    href: '/extensions',
    heading: 'VS Code Extensions',
    title: 'VS Code Extensions | SprintAPI',
    description:
      'Discover essential Visual Studio Code extensions organized by workflow.',
    singular: 'VSC extension',
  },
  'chrome-extensions': {
    id: 'chrome-extensions',
    label: 'Chrome Extensions',
    shortLabel: 'Chrome',
    href: '/chrome-extensions',
    heading: 'Chrome Extensions',
    title: 'Chrome Extensions | SprintAPI',
    description:
      'Find useful Chrome extensions for debugging, productivity, and frontend development.',
    singular: 'Chrome extension',
  },
  'ai-skills': {
    id: 'ai-skills',
    label: 'AI Skills',
    shortLabel: 'AI Skills',
    href: '/ai-skills',
    heading: 'AI Skills',
    title: 'AI Skills | SprintAPI',
    description:
      'Curated agent skills, workflows, and prompt packs for coding assistants and MCP tools.',
    singular: 'AI skill',
  },
  'ai-models': {
    id: 'ai-models',
    label: 'Open-Source Models',
    shortLabel: 'AI Models',
    href: '/ai-models',
    heading: 'Open-Source AI Models',
    title: 'Open-Source AI Models | SprintAPI',
    description:
      'Compare open-weight and open-source AI models by modality, parameter size, license, and runtime.',
    singular: 'AI model',
  },
}

export const SECTION_LIST: SectionMeta[] = Object.values(SECTIONS)

export type NavLinkItem = {
  label: string
  href: string
  prefetchSection?: SectionId
}

export type NavEntry =
  | {
      type: 'link'
      label: string
      href: string
      prefetchSection?: SectionId
    }
  | {
      type: 'dropdown'
      label: string
      matchPrefixes: string[]
      items: NavLinkItem[]
    }

export const NAV_ENTRIES: NavEntry[] = [
  {
    type: 'link',
    label: 'APIs',
    href: '/apis',
    prefetchSection: 'apis',
  },
  {
    type: 'dropdown',
    label: 'Tools',
    matchPrefixes: ['/tools'],
    items: [
      {
        label: 'All Tools',
        href: '/tools',
        prefetchSection: 'tools',
      },
      {
        label: 'Open Source',
        href: '/tools?type=open-source',
        prefetchSection: 'tools',
      },
      {
        label: 'Not Open Source',
        href: '/tools?type=not-open-source',
        prefetchSection: 'tools',
      },
    ],
  },
  {
    type: 'dropdown',
    label: 'Extensions',
    matchPrefixes: ['/extensions', '/chrome-extensions'],
    items: [
      {
        label: 'VS Code Extensions',
        href: '/extensions',
        prefetchSection: 'extensions',
      },
      {
        label: 'Chrome Extensions',
        href: '/chrome-extensions',
        prefetchSection: 'chrome-extensions',
      },
    ],
  },
  {
    type: 'dropdown',
    label: 'AI',
    matchPrefixes: ['/ai-skills', '/ai-models'],
    items: [
      {
        label: 'AI Skills',
        href: '/ai-skills',
        prefetchSection: 'ai-skills',
      },
      {
        label: 'Open-Source Models',
        href: '/ai-models',
        prefetchSection: 'ai-models',
      },
    ],
  },
]


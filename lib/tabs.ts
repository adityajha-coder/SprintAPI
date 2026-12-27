export type Tab = 'apis' | 'tools' | 'extensions' | 'chrome-extensions'

interface TabMeta {
  id: Tab
  label: string
  href: `/${Tab}`
  heading: string
  title: string
}

export const TAB_LIST: TabMeta[] = [
  {
    id: 'apis',
    label: 'APIs',
    href: '/apis',
    heading: 'Free Public APIs',
    title: 'Free Public APIs | SprintAPI',
  },
  {
    id: 'tools',
    label: 'Tools',
    href: '/tools',
    heading: 'Developer Tools',
    title: 'Developer Tools | SprintAPI',
  },
  {
    id: 'extensions',
    label: 'VSC Extensions',
    href: '/extensions',
    heading: 'VS Code Extensions',
    title: 'VS Code Extensions | SprintAPI',
  },
  {
    id: 'chrome-extensions',
    label: 'Chrome Extensions',
    href: '/chrome-extensions',
    heading: 'Chrome Extensions',
    title: 'Chrome Extensions | SprintAPI',
  },
]

export const TAB_MAP: Record<Tab, TabMeta> = Object.fromEntries(
  TAB_LIST.map((t) => [t.id, t]),
) as Record<Tab, TabMeta>

export function isValidTab(value: string): value is Tab {
  return value in TAB_MAP
}


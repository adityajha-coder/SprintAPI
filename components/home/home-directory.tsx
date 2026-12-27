'use client'

import { useState } from 'react'
import { DirectoryShell } from '@/components/directory/directory-shell'
import { loadSectionData, prefetchSection } from '@/lib/data/loaders'
import { SECTIONS } from '@/lib/sections'
import type {
  ApiEntry,
  SectionCounts,
  SectionId,
  SectionItemMap,
} from '@/lib/types'
import { cn } from '@/lib/utils'

const ORDER: SectionId[] = [
  'apis',
  'tools',
  'extensions',
  'chrome-extensions',
  'ai-skills',
  'ai-models',
]

export function HomeDirectory({
  initialApis,
  counts,
}: {
  initialApis: ApiEntry[]
  counts: SectionCounts
}) {
  const [active, setActive] = useState<SectionId>('apis')
  const [cache, setCache] = useState<Partial<{ [K in SectionId]: SectionItemMap[K][] }>>({
    apis: initialApis,
  })
  const [loading, setLoading] = useState<SectionId | null>(null)

  const handleSelect = async (id: SectionId) => {
    setActive(id)
    if (cache[id]) return
    setLoading(id)
    const loaded = await loadSectionData(id)
    setCache((prev) => ({ ...prev, [id]: loaded }))
    setLoading(null)
  }

  const activeItems = cache[active] ?? []
  const isLoading = loading === active && !cache[active]

  const sectionTabs = (
    <div
      role="tablist"
      aria-label="Resource sections"
      className="flex max-w-full shrink-0 overflow-x-auto rounded-xl border border-border bg-secondary/40 p-1 scrollbar-none"
    >
      {ORDER.map((id) => {
        const meta = SECTIONS[id]
        const isActive = active === id
        return (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onMouseEnter={() => prefetchSection(id)}
            onClick={() => void handleSelect(id)}
            className={cn(
              'flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors lg:px-3',
              isActive
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            <span>{meta.shortLabel}</span>
            {counts[id] > 0 && (
              <span
                className={cn(
                  'hidden rounded-md px-1.5 py-0.5 text-[10px] font-semibold tabular-nums xl:inline',
                  isActive
                    ? 'bg-primary-foreground/20'
                    : 'bg-secondary text-muted-foreground',
                )}
              >
                {counts[id]}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )

  if (isLoading) {
    return (
      <section className="mx-auto max-w-6xl px-4 pb-24">
        <div className="py-2">
          <div className="glass flex flex-col gap-2.5 rounded-2xl border border-border p-2 shadow-sm lg:flex-row lg:items-center lg:gap-3 lg:p-2.5">
            {sectionTabs}
            <div className="h-10 flex-1 animate-pulse rounded-xl bg-secondary/40" />
          </div>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-44 animate-pulse rounded-2xl border border-border bg-card"
            />
          ))}
        </div>
      </section>
    )
  }

  return (
    <DirectoryShell
      section={active}
      items={activeItems}
      showHeading={false}
      syncUrl={false}
      sectionTabs={sectionTabs}
      inlineSectionTabs
    />
  )
}


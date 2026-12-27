'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { SECTIONS } from '@/lib/sections'
import { matchesQuery, uniqueSorted } from '@/lib/data/filters'
import type {
  AiModelEntry,
  AiSkillEntry,
  ApiEntry,
  ExtensionEntry,
  SectionId,
  SkillSourceFilter,
  ToolEntry,
  ToolTypeFilter,
} from '@/lib/types'
import { SearchInput } from '@/components/directory/search-input'
import { TypeSegment } from '@/components/directory/type-segment'
import {
  FilterPanel,
  type FacetGroupConfig,
} from '@/components/directory/filter-panel'
import {
  ActivePills,
  type ActivePillItem,
} from '@/components/directory/active-pills'
import { EmptyState } from '@/components/directory/empty-state'
import { ApiCard } from '@/components/cards/api-card'
import { ToolCard } from '@/components/cards/tool-card'
import { ExtensionCard } from '@/components/cards/extension-card'
import { ChromeExtensionCard } from '@/components/cards/chrome-extension-card'
import { AiSkillCard } from '@/components/cards/ai-skill-card'
import { AiModelCard } from '@/components/cards/ai-model-card'

const PAGE_SIZE = 60
const CATEGORY_LIMIT = 10

interface FacetDef<T> {
  key: string
  label: string
  getValues: (item: T) => string[]
  limit?: number
  pillPrefix?: string
}

function parseToolType(raw: string | null): ToolTypeFilter {
  if (raw === 'open-source' || raw === 'not-open-source') return raw
  return 'all'
}

function parseSkillSource(raw: string | null): SkillSourceFilter {
  if (raw === 'official' || raw === 'community') return raw
  return 'all'
}

export function DirectoryShell({
  section,
  items,
  initialToolType = 'all',
  showHeading = true,
  sectionTabs,
  inlineSectionTabs = false,
  syncUrl = true,
}: {
  section: SectionId
  items:
    | ApiEntry[]
    | ToolEntry[]
    | ExtensionEntry[]
    | AiSkillEntry[]
    | AiModelEntry[]
  initialToolType?: ToolTypeFilter
  showHeading?: boolean
  sectionTabs?: React.ReactNode
  inlineSectionTabs?: boolean
  syncUrl?: boolean
}) {
  const meta = SECTIONS[section]
  const [query, setQuery] = useState('')
  const [toolType, setToolType] = useState<ToolTypeFilter>(initialToolType)
  const [skillSource, setSkillSource] = useState<SkillSourceFilter>('all')
  const [selected, setSelected] = useState<Record<string, string[]>>({})
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  // Hydrate shareable URL query params (?type=, ?q=, ?cat=...) on mount & back/forward
  useEffect(() => {
    if (!syncUrl) {
      setQuery('')
      setToolType(initialToolType)
      setSkillSource('all')
      setSelected({})
      setVisibleCount(PAGE_SIZE)
      return
    }
    const syncFromUrl = () => {
      const sp = new URLSearchParams(window.location.search)
      setQuery(sp.get('q') ?? '')
      if (section === 'tools') {
        setToolType(parseToolType(sp.get('type')))
      }
      if (section === 'ai-skills') {
        setSkillSource(parseSkillSource(sp.get('source')))
      }
      const nextSel: Record<string, string[]> = {}
      for (const key of new Set(sp.keys())) {
        if (key === 'q' || key === 'type' || key === 'source') continue
        const vals = sp.getAll(key).filter(Boolean)
        if (vals.length > 0) nextSel[key] = vals
      }
      setSelected(nextSel)
      setVisibleCount(PAGE_SIZE)
    }

    syncFromUrl()
    window.addEventListener('popstate', syncFromUrl)
    window.addEventListener('sprintapi:urlchange', syncFromUrl)
    return () => {
      window.removeEventListener('popstate', syncFromUrl)
      window.removeEventListener('sprintapi:urlchange', syncFromUrl)
    }
  }, [section, syncUrl, initialToolType])

  // Sync URL query params cleanly without page reload
  const writeUrlParams = useCallback(
    (
      nextQuery: string,
      nextType: ToolTypeFilter,
      nextSelected: Record<string, string[]>,
      nextSkillSource: SkillSourceFilter = skillSource,
    ) => {
      if (!syncUrl) return
      const sp = new URLSearchParams()
      if (section === 'tools' && nextType !== 'all') {
        sp.set('type', nextType)
      }
      if (section === 'ai-skills' && nextSkillSource !== 'all') {
        sp.set('source', nextSkillSource)
      }
      if (nextQuery.trim()) {
        sp.set('q', nextQuery.trim())
      }
      for (const [k, vals] of Object.entries(nextSelected)) {
        for (const val of vals) {
          if (val) sp.append(k, val)
        }
      }
      const qs = sp.toString()
      const nextUrl = `${window.location.pathname}${qs ? `?${qs}` : ''}`
      window.history.replaceState(null, '', nextUrl)
      window.dispatchEvent(new Event('sprintapi:urlchange'))
    },
    [section, syncUrl, skillSource],
  )

  // Per-section facet configuration
  const facetDefs = useMemo((): FacetDef<Record<string, unknown>>[] => {
    switch (section) {
      case 'apis':
        return [
          {
            key: 'cat',
            label: 'Category',
            getValues: (i) => [String(i.category ?? '')],
            limit: CATEGORY_LIMIT,
          },
          {
            key: 'auth',
            label: 'Auth',
            getValues: (i) => [String(i.auth ?? '')],
            pillPrefix: 'Auth: ',
          },
          {
            key: 'pricing',
            label: 'Pricing',
            getValues: (i) => [String(i.pricing ?? '')],
          },
        ]
      case 'tools':
        return [
          {
            key: 'cat',
            label: 'Category',
            getValues: (i) => [String(i.category ?? '')],
            limit: CATEGORY_LIMIT,
          },
        ]
      case 'extensions':
      case 'chrome-extensions':
        return [
          {
            key: 'cat',
            label: 'Category',
            getValues: (i) => [String(i.category ?? '')],
            limit: CATEGORY_LIMIT,
          },
        ]
      case 'ai-skills':
        return [
          {
            key: 'cat',
            label: 'Category',
            getValues: (i) => [String(i.category ?? '')],
            limit: CATEGORY_LIMIT,
          },
          {
            key: 'ecosystem',
            label: 'Ecosystem',
            getValues: (i) =>
              Array.isArray(i.ecosystem) ? (i.ecosystem as string[]) : [],
          },
        ]
      case 'ai-models':
        return [
          {
            key: 'modality',
            label: 'Modality',
            getValues: (i) => [String(i.modality ?? '')],
          },
          {
            key: 'size',
            label: 'Size',
            getValues: (i) => [String(i.sizeBucket ?? '')],
          },
          {
            key: 'license',
            label: 'License',
            getValues: (i) => [String(i.license ?? '')],
          },
          {
            key: 'provider',
            label: 'Provider',
            getValues: (i) => [String(i.provider ?? '')],
            limit: CATEGORY_LIMIT,
          },
          {
            key: 'runtime',
            label: 'Runtime',
            getValues: (i) =>
              Array.isArray(i.runWith) ? (i.runWith as string[]) : [],
          },
        ]
    }
  }, [section])

  const toolCounts = useMemo(() => {
    if (section !== 'tools') return { all: 0, os: 0, nonOs: 0 }
    const list = items as ToolEntry[]
    let os = 0
    for (const t of list) if (t.openSource === true) os++
    return { all: list.length, os, nonOs: list.length - os }
  }, [section, items])

  const skillCounts = useMemo(() => {
    if (section !== 'ai-skills') return { all: 0, official: 0, community: 0 }
    const list = items as AiSkillEntry[]
    let official = 0
    for (const s of list) if (s.official === true) official++
    return { all: list.length, official, community: list.length - official }
  }, [section, items])

  // Scope items by Tools type or AI Skill source first
  const scopedItems = useMemo(() => {
    const raw = items as Record<string, unknown>[]
    if (section === 'tools' && toolType !== 'all') {
      return raw.filter((item) =>
        toolType === 'open-source'
          ? item.openSource === true
          : item.openSource !== true,
      )
    }
    if (section === 'ai-skills' && skillSource !== 'all') {
      return raw.filter((item) =>
        skillSource === 'official'
          ? item.official === true
          : item.official !== true,
      )
    }
    return raw
  }, [items, section, toolType, skillSource])

  // All unique option values per facet (within active section)
  const facetValues = useMemo(() => {
    const map: Record<string, string[]> = {}
    for (const def of facetDefs) {
      map[def.key] = uniqueSorted(
        (items as Record<string, unknown>[]).flatMap((i) => def.getValues(i)),
      )
    }
    return map
  }, [facetDefs, items])

  const itemMatchesQuery = useCallback(
    (item: Record<string, unknown>, q: string) =>
      matchesQuery(
        q,
        item.name as string | undefined,
        item.desc as string | undefined,
        item.category as string | undefined,
        item.id as string | undefined,
        item.provider as string | undefined,
        item.modality as string | undefined,
        item.license as string | undefined,
      ),
    [],
  )

  // Filtered items for the grid
  const filteredItems = useMemo(() => {
    return scopedItems.filter((item) => {
      if (!itemMatchesQuery(item, query)) return false
      for (const def of facetDefs) {
        const picked = selected[def.key]
        if (!picked || picked.length === 0) continue
        const vals = def.getValues(item)
        if (!vals.some((v) => picked.includes(v))) return false
      }
      return true
    })
  }, [scopedItems, query, selected, facetDefs, itemMatchesQuery])

  // Live faceted counts scoped against OTHER active filters + active tool type + search query
  const facetConfigs: FacetGroupConfig[] = useMemo(() => {
    return facetDefs.map((def) => {
      const counts: Record<string, number> = {}
      let showAllCount = 0

      for (const item of scopedItems) {
        if (!itemMatchesQuery(item, query)) continue
        let passOthers = true
        for (const other of facetDefs) {
          if (other.key === def.key) continue
          const picked = selected[other.key]
          if (!picked || picked.length === 0) continue
          if (!other.getValues(item).some((v) => picked.includes(v))) {
            passOthers = false
            break
          }
        }
        if (!passOthers) continue
        showAllCount++
        for (const v of def.getValues(item)) {
          if (v) counts[v] = (counts[v] ?? 0) + 1
        }
      }

      return {
        key: def.key,
        label: def.label,
        values: facetValues[def.key] ?? [],
        selected: selected[def.key] ?? [],
        counts,
        showAllCount,
        limit: def.limit,
      }
    })
  }, [facetDefs, facetValues, scopedItems, query, selected, itemMatchesQuery])

  const activeFilterCount = useMemo(
    () =>
      Object.values(selected).reduce((sum, arr) => sum + arr.length, 0),
    [selected],
  )

  // Event handlers (update state + URL synchronously)
  const handleQueryChange = (next: string) => {
    setQuery(next)
    setVisibleCount(PAGE_SIZE)
    writeUrlParams(next, toolType, selected)
  }

  const handleToolTypeChange = (next: ToolTypeFilter) => {
    setToolType(next)
    setSelected({})
    setVisibleCount(PAGE_SIZE)
    writeUrlParams(query, next, {})
  }

  const handleSkillSourceChange = (next: SkillSourceFilter) => {
    setSkillSource(next)
    setSelected({})
    setVisibleCount(PAGE_SIZE)
    writeUrlParams(query, toolType, {}, next)
  }

  const handleToggleFacet = (groupKey: string, val: string) => {
    const prev = selected[groupKey] ?? []
    const nextGroup = prev.includes(val)
      ? prev.filter((x) => x !== val)
      : [...prev, val]
    const nextSelected = { ...selected, [groupKey]: nextGroup }
    setSelected(nextSelected)
    setVisibleCount(PAGE_SIZE)
    writeUrlParams(query, toolType, nextSelected)
  }

  const handleClearGroup = (groupKey: string) => {
    const nextSelected = { ...selected, [groupKey]: [] }
    setSelected(nextSelected)
    setVisibleCount(PAGE_SIZE)
    writeUrlParams(query, toolType, nextSelected)
  }

  const handleClearAll = () => {
    setQuery('')
    setSelected({})
    setVisibleCount(PAGE_SIZE)
    writeUrlParams('', toolType, {})
  }

  const activePills: ActivePillItem[] = useMemo(() => {
    const pills: ActivePillItem[] = []
    if (query.trim()) {
      pills.push({
        id: 'q',
        label: `"${query.trim()}"`,
        onRemove: () => handleQueryChange(''),
      })
    }
    for (const def of facetDefs) {
      for (const val of selected[def.key] ?? []) {
        pills.push({
          id: `${def.key}:${val}`,
          label: `${def.pillPrefix ?? ''}${val}`,
          onRemove: () => handleToggleFacet(def.key, val),
        })
      }
    }
    return pills
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, selected, facetDefs])

  const displayed = filteredItems.slice(0, visibleCount)

  const hasTypeSegment = section === 'tools' || section === 'ai-skills'
  const showNonStickyRow =
    (!inlineSectionTabs && Boolean(sectionTabs)) || (!inlineSectionTabs && hasTypeSegment)

  const typeSegmentNode =
    section === 'tools' ? (
      <TypeSegment<ToolTypeFilter>
        ariaLabel="Tool source type"
        value={toolType}
        onChange={handleToolTypeChange}
        options={[
          { id: 'all', label: 'All', count: toolCounts.all },
          {
            id: 'open-source',
            label: 'Open Source',
            count: toolCounts.os,
          },
          {
            id: 'not-open-source',
            label: 'Not Open Source',
            count: toolCounts.nonOs,
          },
        ]}
      />
    ) : section === 'ai-skills' ? (
      <TypeSegment<SkillSourceFilter>
        ariaLabel="AI skill source"
        value={skillSource}
        onChange={handleSkillSourceChange}
        options={[
          { id: 'all', label: 'All', count: skillCounts.all },
          {
            id: 'official',
            label: 'Official',
            count: skillCounts.official,
          },
          {
            id: 'community',
            label: 'Community',
            count: skillCounts.community,
          },
        ]}
      />
    ) : null

  return (
    <section
      className={
        showHeading
          ? 'mx-auto max-w-6xl px-4 pt-28 pb-24 md:pt-32'
          : 'mx-auto max-w-6xl px-4 pb-24'
      }
    >
      {showHeading && (
        <div className="pb-5 md:pb-6">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {meta.heading}
          </h1>
        </div>
      )}

      {/* Non-sticky section tabs & type filters on dedicated section pages */}
      {showNonStickyRow && (
        <div className="mb-2 flex flex-wrap items-center gap-2.5">
          {!inlineSectionTabs && sectionTabs && (
            <div className="max-w-full shrink-0">{sectionTabs}</div>
          )}
          {!inlineSectionTabs && typeSegmentNode}
        </div>
      )}

      {/* Sentinel element so the top navbar hides cleanly once the sticky bar docks */}
      <div
        id="directory-sticky-sentinel"
        className="pointer-events-none h-0 w-full"
      />

      {/* Sticky control bar */}
      {inlineSectionTabs && sectionTabs ? (
        <div className="sticky top-0 z-40 -mx-4 bg-background/95 px-4 py-2 backdrop-blur-md">
          <div className="glass flex flex-col gap-2.5 rounded-2xl border border-border p-2 shadow-sm lg:flex-row lg:items-center lg:gap-3 lg:p-2.5">
            <div className="max-w-full shrink-0">{sectionTabs}</div>
            <div className="flex w-full min-w-0 flex-1 items-center gap-2">
              <SearchInput
                value={query}
                onChange={handleQueryChange}
                placeholder={`Search ${meta.label}...`}
                ariaLabel={`Search ${meta.label}`}
              />

              {items.length > 0 && (
                <FilterPanel
                  title={`Filter ${meta.label}`}
                  facets={facetConfigs}
                  activeCount={activeFilterCount}
                  resultCount={filteredItems.length}
                  onToggleValue={handleToggleFacet}
                  onClearGroup={handleClearGroup}
                  onClearAll={handleClearAll}
                />
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="sticky top-0 z-40 -mx-4 bg-background/95 px-4 py-2 backdrop-blur-md">
          <div className="glass flex w-full min-w-0 items-center gap-2 rounded-2xl border border-border p-1.5 shadow-sm">
            <SearchInput
              value={query}
              onChange={handleQueryChange}
              placeholder={`Search ${meta.label}...`}
              ariaLabel={`Search ${meta.label}`}
            />

            {items.length > 0 && (
              <FilterPanel
                title={`Filter ${meta.label}`}
                facets={facetConfigs}
                activeCount={activeFilterCount}
                resultCount={filteredItems.length}
                onToggleValue={handleToggleFacet}
                onClearGroup={handleClearGroup}
                onClearAll={handleClearAll}
              />
            )}
          </div>
        </div>
      )}

      {/* On home page, keep type/source toggles non-sticky beneath the inline pill bar */}
      {inlineSectionTabs && typeSegmentNode && (
        <div className="mt-3 flex flex-wrap items-center gap-2.5">
          {typeSegmentNode}
        </div>
      )}

      <ActivePills items={activePills} onClearAll={handleClearAll} />

      {/* Empty brand-new section */}
      {items.length === 0 ? (
        <EmptyState mode="empty-section" sectionLabel={meta.label} />
      ) : (
        <>
          <div className="mt-6 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Showing{' '}
              <span className="font-semibold text-foreground">
                {Math.min(visibleCount, filteredItems.length)}
              </span>{' '}
              of{' '}
              <span className="font-semibold text-foreground">
                {filteredItems.length}
              </span>{' '}
              {filteredItems.length === 1 ? meta.singular : meta.label}
            </p>
          </div>

          {filteredItems.length === 0 ? (
            <EmptyState
              mode="no-matches"
              sectionLabel={meta.label}
              onReset={handleClearAll}
            />
          ) : (
            <>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {section === 'apis' &&
                  (displayed as unknown as ApiEntry[]).map((item) => (
                    <ApiCard key={`${item.category}-${item.name}`} item={item} />
                  ))}
                {section === 'tools' &&
                  (displayed as unknown as ToolEntry[]).map((item) => (
                    <ToolCard
                      key={`${item.category}-${item.name}`}
                      item={item}
                    />
                  ))}
                {section === 'extensions' &&
                  (displayed as unknown as ExtensionEntry[]).map((item) => (
                    <ExtensionCard key={item.id} item={item} />
                  ))}
                {section === 'chrome-extensions' &&
                  (displayed as unknown as ExtensionEntry[]).map((item) => (
                    <ChromeExtensionCard
                      key={item.id || item.name}
                      item={item}
                    />
                  ))}
                {section === 'ai-skills' &&
                  (displayed as unknown as AiSkillEntry[]).map((item) => (
                    <AiSkillCard
                      key={`${item.category}-${item.name}`}
                      item={item}
                    />
                  ))}
                {section === 'ai-models' &&
                  (displayed as unknown as AiModelEntry[]).map((item) => (
                    <AiModelCard
                      key={`${item.provider}-${item.name}`}
                      item={item}
                    />
                  ))}
              </div>

              {filteredItems.length > visibleCount && (
                <div className="mt-12 flex flex-col items-center justify-center gap-3">
                  <p className="text-xs text-muted-foreground">
                    Showing {Math.min(visibleCount, filteredItems.length)} of{' '}
                    {filteredItems.length} resources
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setVisibleCount((prev) => prev + PAGE_SIZE)
                      }
                      className="inline-flex items-center gap-2 rounded-xl border border-border bg-secondary/80 px-5 py-2.5 text-sm font-semibold text-foreground shadow-sm transition-colors hover:border-primary/50 hover:bg-secondary"
                    >
                      Load More (+
                      {Math.min(PAGE_SIZE, filteredItems.length - visibleCount)})
                    </button>
                    <button
                      type="button"
                      onClick={() => setVisibleCount(filteredItems.length)}
                      className="inline-flex items-center rounded-xl border border-border/50 px-4 py-2.5 text-xs font-medium text-muted-foreground transition-colors hover:border-border hover:text-foreground"
                    >
                      Show All ({filteredItems.length})
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </>
      )}
    </section>
  )
}


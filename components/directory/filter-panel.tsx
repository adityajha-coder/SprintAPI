'use client'

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  Check,
  ChevronDown,
  Minus,
  Plus,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react'
import { cn } from '@/lib/utils'

export interface FacetGroupConfig {
  key: string
  label: string
  values: string[]
  selected: string[]
  counts: Record<string, number>
  showAllCount?: number
  limit?: number
}

function sortedValues(facet: FacetGroupConfig, query: string): string[] {
  const q = query.trim().toLowerCase()
  const list = q
    ? facet.values.filter((v) => v.toLowerCase().includes(q))
    : facet.values

  return [...list].sort((a, b) => {
    const ca = facet.counts[a] ?? 0
    const cb = facet.counts[b] ?? 0
    if (cb !== ca) return cb - ca
    return a.localeCompare(b)
  })
}

export function FilterPanel({
  title,
  facets,
  activeCount,
  resultCount,
  onToggleValue,
  onClearGroup,
  onClearAll,
}: {
  title: string
  facets: FacetGroupConfig[]
  activeCount: number
  resultCount?: number
  onToggleValue: (groupKey: string, value: string) => void
  onClearGroup: (groupKey: string) => void
  onClearAll: () => void
}) {
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [accOpen, setAccOpen] = useState<Record<string, boolean>>({})
  const [groupQueries, setGroupQueries] = useState<Record<string, string>>({})

  useEffect(() => {
    setMounted(true)
  }, [])

  // Default the first two facets open when facets change
  useEffect(() => {
    setAccOpen((prev) => {
      const next: Record<string, boolean> = {}
      facets.forEach((f, idx) => {
        next[f.key] = f.key in prev ? prev[f.key] : idx < 2
      })
      return next
    })
    setGroupQueries({})
  }, [facets])

  // Escape key & body scroll lock while drawer is open
  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  if (facets.length === 0) return null

  const toggleSection = (key: string) => {
    setAccOpen((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <div className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          'flex items-center gap-1.5 rounded-xl border px-3 py-2 text-sm font-medium transition-colors',
          open || activeCount > 0
            ? 'border-primary/40 bg-primary/10 text-primary'
            : 'border-border bg-secondary/50 text-muted-foreground hover:text-foreground',
        )}
        aria-pressed={open}
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <SlidersHorizontal className="size-4" />
        <span className="hidden sm:inline">Filters</span>
        {activeCount > 0 && (
          <span className="rounded-md bg-primary px-1.5 py-0.5 text-[10px] font-semibold leading-none text-primary-foreground tabular-nums">
            {activeCount}
          </span>
        )}
        <ChevronDown
          className={cn('size-3.5 transition-transform', open && 'rotate-180')}
        />
      </button>

      {mounted &&
        open &&
        createPortal(
          <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop */}
            <div
              className="fixed inset-0 bg-background/25 backdrop-blur-[2px] transition-opacity"
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />

            {/* Slide-over Accordion Drawer */}
            <div
              role="dialog"
              aria-modal="true"
              aria-label={title}
              className="glass relative z-10 flex h-full w-full max-w-sm flex-col border-l border-border shadow-2xl"
            >
              {/* Drawer header */}
              <div className="flex shrink-0 items-center justify-between border-b border-border px-4 py-3.5">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-semibold text-foreground">
                    {title}
                  </h3>
                  {activeCount > 0 && (
                    <span className="rounded-full bg-secondary px-2 py-0.5 text-[11px] font-semibold text-muted-foreground tabular-nums">
                      {activeCount}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1">
                  {activeCount > 0 && (
                    <button
                      type="button"
                      onClick={onClearAll}
                      className="rounded-lg px-2 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                    >
                      Reset
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                    aria-label="Close filters"
                  >
                    <X className="size-4" />
                  </button>
                </div>
              </div>

              {/* Accordion body */}
              <div className="flex-1 overflow-y-auto">
                {facets.map((facet) => {
                  const isSingle = facets.length === 1
                  const isOpen = isSingle || Boolean(accOpen[facet.key])
                  const usePills = facet.values.length <= 6
                  const showSearch = !usePills && facet.values.length > 8
                  const q = groupQueries[facet.key] ?? ''
                  const values = sortedValues(facet, q)

                  return (
                    <div
                      key={facet.key}
                      className="border-b border-border last:border-b-0"
                    >
                      {!isSingle ? (
                        <button
                          type="button"
                          onClick={() => toggleSection(facet.key)}
                          aria-expanded={isOpen}
                          className="flex w-full items-center justify-between px-4 py-3.5 text-left transition-colors hover:bg-secondary/40"
                        >
                          <span className="flex items-center gap-2 text-sm font-semibold text-foreground">
                            {facet.label}
                            {facet.selected.length > 0 && (
                              <span className="rounded-full bg-primary px-1.5 py-0.5 text-[10px] font-semibold leading-none text-primary-foreground tabular-nums">
                                {facet.selected.length}
                              </span>
                            )}
                          </span>
                          <span className="text-muted-foreground">
                            {isOpen ? (
                              <Minus className="size-4" />
                            ) : (
                              <Plus className="size-4" />
                            )}
                          </span>
                        </button>
                      ) : (
                        <div className="flex items-center justify-between px-4 pt-3.5 pb-2">
                          <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                            {facet.label}
                          </span>
                          {facet.selected.length > 0 && (
                            <button
                              type="button"
                              onClick={() => onClearGroup(facet.key)}
                              className="text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                            >
                              Clear
                            </button>
                          )}
                        </div>
                      )}

                      {isOpen && (
                        <div className="px-3 pb-4">
                          {showSearch && (
                            <div className="relative mb-2 px-1">
                              <Search className="pointer-events-none absolute left-3.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
                              <input
                                type="text"
                                value={q}
                                onChange={(e) =>
                                  setGroupQueries((prev) => ({
                                    ...prev,
                                    [facet.key]: e.target.value,
                                  }))
                                }
                                placeholder={`Search ${facet.label.toLowerCase()}...`}
                                aria-label={`Search ${facet.label}`}
                                className="w-full rounded-lg border border-border bg-secondary/50 py-1.5 pl-8 pr-7 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:outline-none"
                              />
                              {q && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setGroupQueries((prev) => ({
                                      ...prev,
                                      [facet.key]: '',
                                    }))
                                  }
                                  aria-label="Clear search"
                                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                >
                                  <X className="size-3.5" />
                                </button>
                              )}
                            </div>
                          )}

                          {usePills ? (
                            <div className="flex flex-wrap gap-1.5 px-1">
                              {values.map((val) => {
                                const count = facet.counts[val] ?? 0
                                const isSelected = facet.selected.includes(val)
                                const disabled = count === 0 && !isSelected

                                return (
                                  <button
                                    key={val}
                                    type="button"
                                    disabled={disabled}
                                    onClick={() =>
                                      onToggleValue(facet.key, val)
                                    }
                                    className={cn(
                                      'inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors',
                                      isSelected
                                        ? 'border-primary bg-primary text-primary-foreground'
                                        : 'border-border bg-background text-foreground/85 hover:border-primary/40 hover:text-foreground',
                                      disabled &&
                                        'cursor-not-allowed opacity-40 hover:border-border hover:text-foreground/85',
                                    )}
                                  >
                                    <span>{val}</span>
                                    <span
                                      className={cn(
                                        'tabular-nums text-[10px]',
                                        isSelected
                                          ? 'text-primary-foreground/75'
                                          : 'text-muted-foreground',
                                      )}
                                    >
                                      {count}
                                    </span>
                                  </button>
                                )
                              })}
                            </div>
                          ) : (
                            <div
                              className={cn(
                                'flex flex-col gap-0.5',
                                !isSingle && 'max-h-60 overflow-y-auto',
                              )}
                            >
                              {values.length === 0 ? (
                                <p className="px-3 py-4 text-center text-xs text-muted-foreground">
                                  No matches for &ldquo;{q.trim()}&rdquo;
                                </p>
                              ) : (
                                values.map((val) => {
                                  const count = facet.counts[val] ?? 0
                                  const isSelected =
                                    facet.selected.includes(val)
                                  const disabled = count === 0 && !isSelected

                                  return (
                                    <button
                                      key={val}
                                      type="button"
                                      disabled={disabled}
                                      onClick={() =>
                                        onToggleValue(facet.key, val)
                                      }
                                      className={cn(
                                        'flex w-full items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left text-sm transition-colors',
                                        isSelected
                                          ? 'bg-secondary/80 font-medium text-foreground'
                                          : 'text-foreground/85 hover:bg-secondary/50 hover:text-foreground',
                                        disabled &&
                                          'cursor-not-allowed opacity-40 hover:bg-transparent hover:text-foreground/85',
                                      )}
                                    >
                                      <span className="flex min-w-0 items-center gap-2.5">
                                        <span
                                          className={cn(
                                            'flex size-4 shrink-0 items-center justify-center rounded-[5px] border transition-colors',
                                            isSelected
                                              ? 'border-primary bg-primary text-primary-foreground'
                                              : 'border-border bg-background',
                                          )}
                                        >
                                          {isSelected && (
                                            <Check className="size-3 stroke-[3]" />
                                          )}
                                        </span>
                                        <span className="truncate">{val}</span>
                                      </span>
                                      <span className="shrink-0 rounded-md bg-secondary px-1.5 py-0.5 text-[11px] font-medium text-muted-foreground tabular-nums">
                                        {count}
                                      </span>
                                    </button>
                                  )
                                })
                              )}
                            </div>
                          )}

                          {!isSingle && facet.selected.length > 0 && (
                            <button
                              type="button"
                              onClick={() => onClearGroup(facet.key)}
                              className="mt-2 ml-2 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                            >
                              Clear {facet.label.toLowerCase()}
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>

              {/* Sticky footer */}
              <div className="flex shrink-0 items-center justify-between border-t border-border bg-background/30 px-4 py-3">
                <span className="text-xs text-muted-foreground tabular-nums">
                  {activeCount === 0
                    ? 'No active filters'
                    : `${activeCount} selected`}
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  {typeof resultCount === 'number'
                    ? `View ${resultCount.toLocaleString()} ${resultCount === 1 ? 'result' : 'results'}`
                    : 'Done'}
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  )
}

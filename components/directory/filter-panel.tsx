'use client'

import { useEffect, useRef, useState } from 'react'
import { ChevronDown, SlidersHorizontal, X } from 'lucide-react'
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

function Chip({
  active,
  onClick,
  children,
  count,
  disabled,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
  count?: number
  disabled?: boolean
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'group inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors',
        active
          ? 'border-primary bg-primary text-primary-foreground shadow-sm'
          : 'border-border bg-secondary/50 text-muted-foreground hover:border-primary/40 hover:text-foreground',
        disabled &&
          'cursor-not-allowed opacity-40 hover:border-border hover:text-muted-foreground',
      )}
    >
      {children}
      {typeof count === 'number' && (
        <span
          className={cn(
            'rounded-md px-1.5 text-[10px] font-semibold tabular-nums',
            active
              ? 'bg-primary-foreground/20'
              : 'bg-background/70 text-muted-foreground',
          )}
        >
          {count}
        </span>
      )}
    </button>
  )
}

export function FilterPanel({
  title,
  facets,
  activeCount,
  onToggleValue,
  onClearGroup,
  onClearAll,
}: {
  title: string
  facets: FacetGroupConfig[]
  activeCount: number
  onToggleValue: (groupKey: string, value: string) => void
  onClearGroup: (groupKey: string) => void
  onClearAll: () => void
}) {
  const [open, setOpen] = useState(false)
  const [expanded, setExpanded] = useState<Record<string, boolean>>({})
  const panelRef = useRef<HTMLDivElement>(null)
  const btnRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const handleClick = (e: MouseEvent) => {
      if (
        panelRef.current &&
        !panelRef.current.contains(e.target as Node) &&
        btnRef.current &&
        !btnRef.current.contains(e.target as Node)
      ) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [open])

  if (facets.length === 0) return null

  return (
    <div className="relative shrink-0">
      <button
        ref={btnRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          'flex items-center gap-1.5 rounded-xl border px-3 py-2 text-sm font-medium transition-colors',
          open
            ? 'border-primary/40 bg-primary/10 text-primary'
            : 'border-border bg-secondary/50 text-muted-foreground hover:text-foreground',
        )}
        aria-pressed={open}
        aria-haspopup="true"
        aria-expanded={open}
      >
        <SlidersHorizontal className="size-4" />
        <span className="hidden sm:inline">Filters</span>
        {activeCount > 0 && (
          <span className="rounded-md bg-primary px-1.5 text-[10px] font-semibold text-primary-foreground">
            {activeCount}
          </span>
        )}
        <ChevronDown
          className={cn('size-3.5 transition-transform', open && 'rotate-180')}
        />
      </button>

      {open && (
        <div
          ref={panelRef}
          className="absolute right-0 top-full z-50 mt-2 max-h-[75vh] w-[min(28rem,calc(100vw-2rem))] origin-top-right overflow-y-auto rounded-2xl border border-border bg-card p-4 shadow-2xl sm:w-lg"
          role="dialog"
          aria-label="Filter options"
        >
          <div className="sticky top-0 z-10 mb-3 flex items-center justify-between bg-card pb-1">
            <h3 className="text-sm font-semibold text-foreground">{title}</h3>
            <div className="flex items-center gap-2">
              {activeCount > 0 && (
                <button
                  type="button"
                  onClick={onClearAll}
                  className="text-xs font-medium text-primary transition-colors hover:underline"
                >
                  Clear all
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex size-6 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                aria-label="Close filters"
              >
                <X className="size-4" />
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {facets.map((facet, idx) => {
              const limit = facet.limit ?? 999
              const isExpanded = Boolean(expanded[facet.key])
              const shown = isExpanded
                ? facet.values
                : facet.values.slice(0, limit)

              return (
                <div
                  key={facet.key}
                  className={cn(idx > 0 && 'border-t border-border pt-3')}
                >
                  <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    {facet.label}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pr-1">
                    <Chip
                      active={facet.selected.length === 0}
                      onClick={() => onClearGroup(facet.key)}
                      count={facet.showAllCount}
                    >
                      All
                    </Chip>
                    {shown.map((val) => {
                      const count = facet.counts[val] ?? 0
                      const isActive = facet.selected.includes(val)
                      return (
                        <Chip
                          key={val}
                          active={isActive}
                          onClick={() => onToggleValue(facet.key, val)}
                          count={count}
                          disabled={count === 0 && !isActive}
                        >
                          {val}
                        </Chip>
                      )
                    })}
                    {facet.values.length > limit && (
                      <button
                        type="button"
                        onClick={() =>
                          setExpanded((prev) => ({
                            ...prev,
                            [facet.key]: !prev[facet.key],
                          }))
                        }
                        className="inline-flex shrink-0 items-center gap-1 rounded-full border border-dashed border-border px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {isExpanded
                          ? 'Show less'
                          : `+${facet.values.length - limit} more`}
                        <ChevronDown
                          className={cn(
                            'size-3 transition-transform',
                            isExpanded && 'rotate-180',
                          )}
                        />
                      </button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}


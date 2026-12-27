'use client'

import { cn } from '@/lib/utils'

export interface SegmentOption<T extends string> {
  id: T
  label: string
  count: number
}

export function TypeSegment<T extends string>({
  options,
  value,
  onChange,
  ariaLabel = 'Filter by type',
}: {
  options: SegmentOption<T>[]
  value: T
  onChange: (next: T) => void
  ariaLabel?: string
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="flex shrink-0 overflow-x-auto rounded-xl border border-border bg-secondary/40 p-1 scrollbar-none max-w-full"
    >
      {options.map((opt) => {
        const active = value === opt.id
        return (
          <button
            key={opt.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.id)}
            className={cn(
              'flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors md:px-3.5',
              active
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            <span>{opt.label}</span>
            <span
              className={cn(
                'hidden rounded-md px-1.5 py-0.5 text-[10px] font-semibold tabular-nums sm:inline',
                active
                  ? 'bg-primary-foreground/20'
                  : 'bg-secondary text-muted-foreground',
              )}
            >
              {opt.count}
            </span>
          </button>
        )
      })}
    </div>
  )
}


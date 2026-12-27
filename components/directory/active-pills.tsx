'use client'

import { X } from 'lucide-react'

export interface ActivePillItem {
  id: string
  label: string
  onRemove: () => void
}

export function ActivePills({
  items,
  onClearAll,
}: {
  items: ActivePillItem[]
  onClearAll: () => void
}) {
  if (items.length === 0) return null

  return (
    <div className="flex flex-wrap items-center gap-2 border-t border-border/50 px-3 py-2 md:px-4">
      <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
        Active
      </span>
      {items.map((pill) => (
        <span
          key={pill.id}
          className="inline-flex items-center gap-1 rounded-full border border-primary/40 bg-primary/10 py-1 pl-3 pr-1.5 text-xs font-medium text-primary"
        >
          {pill.label}
          <button
            type="button"
            onClick={pill.onRemove}
            aria-label={`Remove ${pill.label} filter`}
            className="flex size-4 items-center justify-center rounded-full transition-colors hover:bg-primary/20"
          >
            <X className="size-3" />
          </button>
        </span>
      ))}
      <button
        type="button"
        onClick={onClearAll}
        className="text-xs font-medium text-primary transition-colors hover:underline"
      >
        Clear all
      </button>
    </div>
  )
}


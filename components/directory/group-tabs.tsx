'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { SECTIONS } from '@/lib/sections'
import { prefetchSection } from '@/lib/data/loaders'
import type { SectionId } from '@/lib/types'
import { cn } from '@/lib/utils'

export interface GroupTabOption {
  id: SectionId
  count: number
}

export function GroupTabs({
  options,
  ariaLabel,
}: {
  options: GroupTabOption[]
  ariaLabel: string
}) {
  const pathname = usePathname()

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="flex max-w-full shrink-0 overflow-x-auto rounded-xl border border-border bg-secondary/40 p-1 scrollbar-none"
    >
      {options.map(({ id, count }) => {
        const meta = SECTIONS[id]
        const active = pathname === meta.href
        return (
          <Link
            key={id}
            href={meta.href}
            prefetch
            role="tab"
            aria-selected={active}
            onMouseEnter={() => prefetchSection(id)}
            className={cn(
              'flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors md:px-3.5',
              active
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            <span>{meta.label}</span>
            {count > 0 && (
              <span
                className={cn(
                  'hidden rounded-md px-1.5 py-0.5 text-[10px] font-semibold tabular-nums sm:inline',
                  active
                    ? 'bg-primary-foreground/20'
                    : 'bg-secondary text-muted-foreground',
                )}
              >
                {count}
              </span>
            )}
          </Link>
        )
      })}
    </div>
  )
}


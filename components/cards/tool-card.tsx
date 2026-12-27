'use client'

import { memo } from 'react'
import { ArrowUpRight } from 'lucide-react'
import type { ToolEntry } from '@/lib/types'
import { CARD_BASE, CardBadge, getHostname } from '@/components/cards/card-shell'
import { DomainFavicon } from '@/components/cards/resource-icon'

export const ToolCard = memo(function ToolCard({ item }: { item: ToolEntry }) {
  return (
    <a href={item.url} target="_blank" rel="noreferrer" className={CARD_BASE}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <DomainFavicon url={item.url} name={item.name} />
          <div>
            <h3 className="font-semibold leading-tight">{item.name}</h3>
            <span className="text-xs text-muted-foreground">{item.category}</span>
          </div>
        </div>
        <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
      </div>

      <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">
        {item.desc}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <CardBadge className="border-primary/30 bg-primary/10 text-primary">
          {getHostname(item.url)}
        </CardBadge>
        {item.openSource && <CardBadge>Open Source</CardBadge>}
      </div>
    </a>
  )
})


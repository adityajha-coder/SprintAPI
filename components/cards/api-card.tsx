'use client'

import { memo } from 'react'
import { ArrowUpRight, KeyRound } from 'lucide-react'
import type { ApiEntry } from '@/lib/types'
import { CARD_BASE, CardBadge } from '@/components/cards/card-shell'
import { DomainFavicon } from '@/components/cards/resource-icon'

const pricingStyles: Record<string, string> = {
  Free: 'border-chart-2/40 bg-chart-2/10 text-chart-2',
  Freemium: 'border-primary/40 bg-primary/10 text-primary',
  Paid: 'border-chart-5/40 bg-chart-5/10 text-chart-5',
}

export const ApiCard = memo(function ApiCard({ item }: { item: ApiEntry }) {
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

      <div className="mt-4 flex flex-wrap gap-2">
        <CardBadge className={pricingStyles[item.pricing] ?? ''}>
          {item.pricing}
        </CardBadge>
        <CardBadge>
          <KeyRound className="size-3" aria-hidden="true" />
          {item.auth === 'None' ? 'No key' : item.auth}
        </CardBadge>
      </div>
    </a>
  )
})


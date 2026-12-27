'use client'

import { memo } from 'react'
import { ArrowUpRight } from 'lucide-react'
import type { AiSkillEntry } from '@/lib/types'
import { CARD_BASE, CardBadge } from '@/components/cards/card-shell'
import { DomainFavicon } from '@/components/cards/resource-icon'
import { CopyButton } from '@/components/cards/copy-button'

export const AiSkillCard = memo(function AiSkillCard({
  item,
}: {
  item: AiSkillEntry
}) {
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
        {item.official && <CardBadge>Official</CardBadge>}
        {item.ecosystem?.slice(0, item.official ? 2 : 3).map((eco) => (
          <CardBadge key={eco} className="border-primary/30 bg-primary/10 text-primary">
            {eco}
          </CardBadge>
        ))}
        {item.openSource && !item.official && <CardBadge>Open Source</CardBadge>}
      </div>

      {item.installCmd && (
        <div className="mt-3 flex items-center justify-between gap-2 border-t border-border/60 pt-3">
          <code className="truncate rounded-lg border border-border bg-background/60 px-2 py-1 font-mono text-xs text-muted-foreground">
            {item.installCmd}
          </code>
          <CopyButton value={item.installCmd} />
        </div>
      )}
    </a>
  )
})


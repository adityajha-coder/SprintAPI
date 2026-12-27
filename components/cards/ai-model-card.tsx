'use client'

import { memo } from 'react'
import { ArrowUpRight } from 'lucide-react'
import type { AiModelEntry } from '@/lib/types'
import { CARD_BASE, CardBadge } from '@/components/cards/card-shell'
import { DomainFavicon } from '@/components/cards/resource-icon'
import { CopyButton } from '@/components/cards/copy-button'

export const AiModelCard = memo(function AiModelCard({
  item,
}: {
  item: AiModelEntry
}) {
  return (
    <a href={item.url} target="_blank" rel="noreferrer" className={CARD_BASE}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <DomainFavicon url={item.url} name={item.provider || item.name} />
          <div>
            <h3 className="font-semibold leading-tight">{item.name}</h3>
            <span className="text-xs text-muted-foreground">
              {item.provider} &middot; {item.modality}
            </span>
          </div>
        </div>
        <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
      </div>

      <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">
        {item.desc}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        <CardBadge className="border-primary/30 bg-primary/10 text-primary">
          {item.params}
        </CardBadge>
        {item.context && <CardBadge>{item.context} ctx</CardBadge>}
        <CardBadge>{item.license}</CardBadge>
      </div>

      {item.ollamaCmd && (
        <div className="mt-3 flex items-center justify-between gap-2 border-t border-border/60 pt-3">
          <code className="truncate rounded-lg border border-border bg-background/60 px-2 py-1 font-mono text-xs text-muted-foreground">
            {item.ollamaCmd}
          </code>
          <CopyButton value={item.ollamaCmd} label="Run" />
        </div>
      )}
    </a>
  )
})


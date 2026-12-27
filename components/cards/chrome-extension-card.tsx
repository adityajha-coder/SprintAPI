'use client'

import { memo } from 'react'
import { ArrowUpRight } from 'lucide-react'
import type { ExtensionEntry } from '@/lib/types'
import { CARD_BASE } from '@/components/cards/card-shell'
import { ResourceIcon } from '@/components/cards/resource-icon'

export const ChromeExtensionCard = memo(function ChromeExtensionCard({
  item,
}: {
  item: ExtensionEntry
}) {
  const storeUrl =
    item.url || (item.id ? `https://chromewebstore.google.com/detail/${item.id}` : '#')
  const isDirectUrl = Boolean(item.url && !item.id)
  const iconUrl =
    item.icon ||
    (item.id
      ? `https://chrome.google.com/webstore/detail/${item.id}/images/icon/128`
      : item.url
        ? `https://www.google.com/s2/favicons?domain=${item.url}&sz=64`
        : '')

  return (
    <a href={storeUrl} target="_blank" rel="noreferrer" className={CARD_BASE}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <ResourceIcon
            src={iconUrl}
            fallbackSrc="https://www.google.com/s2/favicons?domain=chromewebstore.google.com&sz=64"
            name={item.name}
            className="p-1"
          />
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

      <div className="mt-4 flex items-center justify-between">
        <span className="rounded-lg border border-primary/20 bg-primary/5 px-2 py-1 text-[10px] font-semibold text-primary">
          {isDirectUrl ? 'Official Site' : 'Chrome Web Store'}
        </span>
        <span className="text-xs font-medium text-muted-foreground transition-colors group-hover:text-primary">
          {isDirectUrl ? 'Visit Website' : 'Add to Chrome'}
        </span>
      </div>
    </a>
  )
})


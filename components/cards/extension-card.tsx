'use client'

import { memo } from 'react'
import { ArrowUpRight, Download } from 'lucide-react'
import type { ExtensionEntry } from '@/lib/types'
import { CARD_BASE } from '@/components/cards/card-shell'
import { ResourceIcon } from '@/components/cards/resource-icon'

function getVSCodeIconUrl(id: string) {
  const parts = id.split('.')
  if (parts.length < 2) return ''
  const publisher = parts[0]
  const extName = parts.slice(1).join('.')
  return `https://${publisher}.gallery.vsassets.io/_apis/public/gallery/publisher/${publisher}/extension/${extName}/latest/assetbyname/Microsoft.VisualStudio.Services.Icons.Default`
}

export const ExtensionCard = memo(function ExtensionCard({
  item,
}: {
  item: ExtensionEntry
}) {
  const marketplace = `https://marketplace.visualstudio.com/items?itemName=${item.id}`

  const handleInstall = (e: React.MouseEvent) => {
    e.preventDefault()
    window.location.href = `vscode:extension/${item.id}`
  }

  return (
    <a href={marketplace} target="_blank" rel="noreferrer" className={CARD_BASE}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <ResourceIcon
            src={getVSCodeIconUrl(item.id)}
            fallbackSrc="https://www.google.com/s2/favicons?domain=marketplace.visualstudio.com&sz=64"
            name={item.name}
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

      <div className="mt-4 flex items-center justify-between gap-2">
        <code className="truncate rounded-lg border border-border bg-background/60 px-2 py-1 font-mono text-xs text-muted-foreground">
          {item.id}
        </code>
        <button
          type="button"
          onClick={handleInstall}
          className="flex shrink-0 items-center gap-1 rounded-lg border border-border bg-secondary/60 px-2.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary"
          aria-label={`Install ${item.name} in VS Code`}
        >
          <Download className="size-3.5" /> Install
        </button>
      </div>
    </a>
  )
})


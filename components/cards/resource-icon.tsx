'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { getHostname } from '@/components/cards/card-shell'

export function ResourceIcon({
  src,
  fallbackSrc,
  name,
  className,
}: {
  src?: string
  fallbackSrc?: string
  name: string
  className?: string
}) {
  const [stage, setStage] = useState<'primary' | 'fallback' | 'initial'>(
    src ? 'primary' : fallbackSrc ? 'fallback' : 'initial',
  )

  if (stage === 'initial') {
    return (
      <span
        className={cn(
          'flex size-10 shrink-0 items-center justify-center rounded-xl border border-border bg-secondary text-sm font-semibold text-primary',
          className,
        )}
        aria-hidden="true"
      >
        {name.charAt(0).toUpperCase()}
      </span>
    )
  }

  const currentSrc = stage === 'primary' ? src! : fallbackSrc!

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={currentSrc}
      alt={`${name} icon`}
      width={40}
      height={40}
      loading="lazy"
      decoding="async"
      onError={() =>
        setStage((prev) =>
          prev === 'primary' && fallbackSrc ? 'fallback' : 'initial',
        )
      }
      className={cn(
        'size-10 shrink-0 rounded-xl border border-border bg-secondary p-1.5 object-contain',
        className,
      )}
    />
  )
}

export function DomainFavicon({ url, name }: { url: string; name: string }) {
  const domain = getHostname(url)
  return (
    <ResourceIcon
      src={`https://www.google.com/s2/favicons?domain=${domain}&sz=64`}
      name={name}
    />
  )
}


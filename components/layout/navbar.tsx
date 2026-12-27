'use client'

import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BrandLogo } from '@/components/layout/brand-logo'
import { NAV_ENTRIES, type NavLinkItem } from '@/lib/sections'
import { prefetchSection } from '@/lib/data/loaders'
import { cn } from '@/lib/utils'

export function Navbar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [isHeaderHidden, setIsHeaderHidden] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const closeTimerRef = useRef<number | null>(null)

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
  }

  const scheduleClose = () => {
    clearCloseTimer()
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenu(null)
    }, 120)
  }

  useEffect(() => clearCloseTimer, [])

  useEffect(() => {
    let ticking = false

    const update = () => {
      setScrolled(window.scrollY > 8)

      const sentinel = document.getElementById('directory-sticky-sentinel')
      if (sentinel) {
        const rect = sentinel.getBoundingClientRect()
        setIsHeaderHidden((prev) => (prev ? rect.top <= 80 : rect.top <= 64))
      } else {
        setIsHeaderHidden(false)
      }
      ticking = false
    }

    const onScrollOrResize = () => {
      if (!ticking) {
        window.requestAnimationFrame(update)
        ticking = true
      }
    }

    update()
    const rafId = window.requestAnimationFrame(update)

    window.addEventListener('scroll', onScrollOrResize, { passive: true })
    window.addEventListener('resize', onScrollOrResize, { passive: true })
    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScrollOrResize)
      window.removeEventListener('resize', onScrollOrResize)
    }
  }, [pathname])

  // Close menus on route change or when header hides
  useEffect(() => {
    setMobileOpen(false)
    setOpenMenu(null)
  }, [pathname, isHeaderHidden])

  // Close desktop dropdown on outside click or Escape
  useEffect(() => {
    if (!openMenu) return
    const onPointerDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null)
      }
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenu(null)
    }
    document.addEventListener('mousedown', onPointerDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [openMenu])

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === '/') {
      e.preventDefault()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  // Instant query-param switch when clicking a Tools sub-link while already on /tools
  const handleSubLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: NavLinkItem,
  ) => {
    setOpenMenu(null)
    setMobileOpen(false)
    const [targetPath] = item.href.split('?')
    if (targetPath === pathname) {
      e.preventDefault()
      window.history.pushState(null, '', item.href)
      window.dispatchEvent(new Event('sprintapi:urlchange'))
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 transition-all duration-300 ease-in-out',
        isHeaderHidden
          ? '-translate-y-full opacity-0 pointer-events-none'
          : 'translate-y-0 opacity-100',
      )}
    >
      <nav
        ref={navRef}
        className={cn(
          'relative flex w-full max-w-6xl items-center justify-between rounded-2xl border border-border px-4 py-3 transition-shadow duration-200 md:px-6',
          scrolled ? 'glass shadow-lg' : 'glass',
        )}
        aria-label="Main navigation"
      >
        <Link
          href="/"
          onClick={handleLogoClick}
          className="flex items-center gap-2"
        >
          <BrandLogo className="size-8" />
          <span className="text-base font-semibold tracking-tight">
            Sprint<span className="text-primary">API</span>
          </span>
        </Link>

        {/* Desktop grouped navigation */}
        <div className="hidden items-center gap-1 md:flex">
          {NAV_ENTRIES.map((entry) => {
            if (entry.type === 'link') {
              const active = pathname === entry.href
              return (
                <Link
                  key={entry.href}
                  href={entry.href}
                  prefetch
                  onMouseEnter={() =>
                    entry.prefetchSection && prefetchSection(entry.prefetchSection)
                  }
                  className={cn(
                    'rounded-lg px-3 py-2 text-sm transition-colors duration-150',
                    active
                      ? 'bg-secondary font-semibold text-foreground'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {entry.label}
                </Link>
              )
            }

            const isOpen = openMenu === entry.label
            const groupActive = entry.matchPrefixes.some((p) =>
              pathname.startsWith(p),
            )

            return (
              <div
                key={entry.label}
                className="relative"
                onMouseEnter={() => {
                  clearCloseTimer()
                  setOpenMenu(entry.label)
                  for (const item of entry.items) {
                    if (item.prefetchSection) {
                      prefetchSection(item.prefetchSection)
                    }
                  }
                }}
                onMouseLeave={scheduleClose}
              >
                <button
                  type="button"
                  onClick={() => {
                    clearCloseTimer()
                    setOpenMenu(isOpen ? null : entry.label)
                  }}
                  aria-expanded={isOpen}
                  aria-haspopup="menu"
                  className={cn(
                    'inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm transition-colors duration-150',
                    groupActive || isOpen
                      ? 'bg-secondary font-semibold text-foreground'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {entry.label}
                  <ChevronDown
                    className={cn(
                      'size-3.5 transition-transform duration-150',
                      isOpen && 'rotate-180',
                    )}
                  />
                </button>

                {isOpen && (
                  <div className="absolute left-0 top-full pt-2">
                    <div
                      role="menu"
                      className="w-52 rounded-2xl border border-border bg-card p-1.5 shadow-xl"
                    >
                      {entry.items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          prefetch
                          role="menuitem"
                          onClick={(e) => handleSubLinkClick(e, item)}
                          onMouseEnter={() =>
                            item.prefetchSection &&
                            prefetchSection(item.prefetchSection)
                          }
                          className="block rounded-xl px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/apis"
            prefetch
            className="hidden items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-transform active:scale-95 sm:flex"
          >
            Browse resources
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="flex size-9 items-center justify-center rounded-lg border border-border bg-secondary/60 text-foreground md:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        {/* Mobile grouped drawer */}
        {mobileOpen && (
          <div className="absolute inset-x-0 top-full mt-2 flex max-h-[80vh] flex-col gap-3 overflow-y-auto rounded-2xl border border-border bg-background p-3 shadow-xl md:hidden">
            {NAV_ENTRIES.map((entry) => {
              if (entry.type === 'link') {
                return (
                  <Link
                    key={entry.href}
                    href={entry.href}
                    prefetch
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      'rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                      pathname === entry.href
                        ? 'bg-secondary font-semibold text-foreground'
                        : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {entry.label}
                  </Link>
                )
              }

              return (
                <div
                  key={entry.label}
                  className="border-t border-border/60 pt-2.5"
                >
                  <p className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {entry.label}
                  </p>
                  <div className="flex flex-col gap-0.5">
                    {entry.items.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        prefetch
                        onClick={(e) => handleSubLinkClick(e, item)}
                        className="rounded-lg px-3 py-2 text-sm text-foreground/90 transition-colors hover:bg-secondary"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </nav>
    </header>
  )
}


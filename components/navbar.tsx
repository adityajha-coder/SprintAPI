'use client'

import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BrandLogo } from '@/components/brand-logo'
import { TAB_LIST, isValidTab, type Tab } from '@/lib/tabs'
import { cn } from '@/lib/utils'

export function Navbar() {
  const pathname = usePathname()
  const [activePath, setActivePath] = useState(pathname)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [isHeaderHidden, setIsHeaderHidden] = useState(false)

  useEffect(() => {
    setActivePath(pathname)
  }, [pathname])

  // Keep active tab pill synced instantly during client-side tab switches
  useEffect(() => {
    const onTabEvent = (e: Event) => {
      const next = (e as CustomEvent<Tab>).detail
      if (next && isValidTab(next)) {
        setActivePath(`/${next}`)
      }
    }
    const onPopState = () => {
      setActivePath(window.location.pathname)
    }
    window.addEventListener('sprintapi:tab', onTabEvent)
    window.addEventListener('popstate', onPopState)
    return () => {
      window.removeEventListener('sprintapi:tab', onTabEvent)
      window.removeEventListener('popstate', onPopState)
    }
  }, [])

  // Track scroll depth and secondary control bar reaching top
  useEffect(() => {
    let ticking = false

    const update = () => {
      setScrolled(window.scrollY > 8)

      const sentinel = document.getElementById('directory-sticky-sentinel')
      if (sentinel) {
        const rect = sentinel.getBoundingClientRect()
        // When sentinel reaches near top of viewport (threshold 64px to hide, 80px to show)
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

  // Close mobile menu on route change or when header hides
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (isHeaderHidden) {
      setOpen(false)
    }
  }, [isHeaderHidden])

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === '/') {
      e.preventDefault()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleTabClick = (e: React.MouseEvent<HTMLAnchorElement>, tabId: Tab) => {
    setOpen(false)
    const currentSeg = activePath.replace(/^\/+|\/+$/g, '')
    // Instant client-side switch when already on a directory route (no RSC round-trip)
    if (isValidTab(currentSeg)) {
      e.preventDefault()
      const nextPath = `/${tabId}`
      if (activePath !== nextPath) {
        window.history.pushState(null, '', nextPath)
        setActivePath(nextPath)
        window.dispatchEvent(new CustomEvent<Tab>('sprintapi:tab', { detail: tabId }))
      }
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
        className={cn(
          'flex w-full max-w-6xl items-center justify-between rounded-2xl border border-border px-4 py-3 transition-all duration-300 md:px-6',
          scrolled ? 'glass shadow-lg' : 'glass',
        )}
        aria-label="Main navigation"
      >
        <Link href="/" onClick={handleLogoClick} className="flex items-center gap-2">
          <BrandLogo className="size-8" />
          <span className="text-base font-semibold tracking-tight">
            Sprint<span className="text-primary">API</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {TAB_LIST.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              prefetch
              onClick={(e) => handleTabClick(e, link.id)}
              className={cn(
                'rounded-lg px-3 py-2 text-sm transition-colors duration-150',
                activePath === link.href
                  ? 'bg-secondary text-foreground font-semibold'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/apis"
            className="hidden items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground sm:flex active:scale-95"
          >
            Browse resources
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex size-9 items-center justify-center rounded-lg border border-border bg-secondary/60 text-foreground md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        {open && (
          <div className="absolute inset-x-0 top-full mt-2 flex flex-col gap-1 rounded-2xl border border-border p-2 bg-background shadow-xl md:hidden">
            {TAB_LIST.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                prefetch
                onClick={(e) => handleTabClick(e, link.id)}
                className={cn(
                  'rounded-lg px-3 py-2.5 text-sm transition-colors duration-150',
                  activePath === link.href
                    ? 'bg-secondary text-foreground font-semibold'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </header>
  )
}

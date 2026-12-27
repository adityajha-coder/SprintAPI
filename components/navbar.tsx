'use client'

import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const links = [
  { label: 'APIs', href: '#apis' },
  { label: 'Tools', href: '#tools' },
  { label: 'VSC Extensions', href: '#extensions' },
  { label: 'Chrome Extensions', href: '#chrome-extensions' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [activeLink, setActiveLink] = useState<string | null>(null)
  const [isHeaderHidden, setIsHeaderHidden] = useState(false)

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
    window.addEventListener('hashchange', onScrollOrResize)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScrollOrResize)
      window.removeEventListener('resize', onScrollOrResize)
      window.removeEventListener('hashchange', onScrollOrResize)
    }
  }, [])

  // Close mobile menu if header hides
  useEffect(() => {
    if (isHeaderHidden) {
      setOpen(false)
    }
  }, [isHeaderHidden])

  // Highlight active link based on intersection & hash
  useEffect(() => {
    let isDirectoryVisible = false

    const handleHashChange = () => {
      if (isDirectoryVisible) {
        setActiveLink(window.location.hash || '#apis')
      } else {
        setActiveLink(null)
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isDirectoryVisible = entry.isIntersecting
        if (entry.isIntersecting) {
          // If directory is visible, highlight current hash or default to #apis
          setActiveLink(window.location.hash || '#apis')
        } else {
          setActiveLink(null)
        }
      },
      {
        // Highlight when directory occupies at least 20% of viewport
        threshold: 0.2,
        rootMargin: '-80px 0px 0px 0px', // account for header height
      }
    )

    const directoryEl = document.getElementById('directory')
    if (directoryEl) {
      observer.observe(directoryEl)
    }

    window.addEventListener('hashchange', handleHashChange)

    return () => {
      observer.disconnect()
      window.removeEventListener('hashchange', handleHashChange)
    }
  }, [])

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
        <a href="#top" className="flex items-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="9 9 46 46"
            className="size-8 shrink-0"
            aria-label="SprintAPI logo"
          >
            <path d="M25 11H53L47 23H33L28 33H14Z" className="fill-foreground" />
            <path d="M39 53H11L17 41H31L36 31H50Z" fill="#0b66ff" />
          </svg>
          <span className="text-base font-semibold tracking-tight">
            Sprint<span className="text-primary">API</span>
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                'rounded-lg px-3 py-2 text-sm transition-all duration-200',
                activeLink === link.href
                  ? 'bg-secondary text-foreground font-semibold'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href="#directory"
            className="hidden items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground sm:flex active:scale-95"
          >
            Browse resources
          </a>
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
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  'rounded-lg px-3 py-2.5 text-sm transition-all duration-200',
                  activeLink === link.href
                    ? 'bg-secondary text-foreground font-semibold'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </nav>
    </header>
  )
}

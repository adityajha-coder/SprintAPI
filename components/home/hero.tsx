import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { getCounts } from '@/lib/data'

const marqueeApiItems = [
  { name: 'OpenLibrary', url: 'https://openlibrary.org/developers/api' },
  { name: 'OpenRouter API', url: 'https://openrouter.ai' },
  { name: 'Anthropic API', url: 'https://anthropic.com' },
  { name: 'Marvel API', url: 'https://developer.marvel.com' },
  { name: 'Telegram Bot API', url: 'https://core.telegram.org' },
  { name: 'GitHub API', url: 'https://docs.github.com/en/rest' },
  { name: 'NASA API', url: 'https://api.nasa.gov' },
  { name: 'OpenWeather API', url: 'https://openweathermap.org' },
  { name: 'Spotify Web API', url: 'https://developer.spotify.com' },
  { name: 'TMDb API', url: 'https://www.themoviedb.org' },
  { name: 'Hacker News API', url: 'https://github.com/HackerNews/API' },
  { name: 'JSONPlaceholder API', url: 'https://jsonplaceholder.typicode.com' },
  { name: 'Dad Jokes API', url: 'https://icanhazdadjoke.com' },
  { name: 'Poke API', url: 'https://pokeapi.co' },
  { name: 'Harry Potter API', url: 'https://hp-api.onrender.com' },
  { name: 'YouTube Data API', url: 'https://developers.google.com/youtube' },
]

const marqueeToolItems = [
  { name: 'Vercel', url: 'https://vercel.com' },
  { name: 'n8n', url: 'https://n8n.io/' },
  { name: 'LifeAt', url: 'https://lifeat.io/' },
  { name: 'Figma', url: 'https://figma.com' },
  { name: 'Kubernetes', url: 'https://kubernetes.io/' },
  { name: 'Cursor', url: 'https://cursor.sh' },
  { name: 'Stripe', url: 'https://stripe.com' },
  { name: 'GitGuardian', url: 'https://www.gitguardian.com/' },
  { name: 'Postman', url: 'https://postman.com' },
  { name: 'Regex101', url: 'https://regex101.com' },
  { name: 'URLScan', url: 'https://urlscan.io/' },
  { name: 'PostgreSQL', url: 'https://postgresql.org/' },
  { name: 'Claude', url: 'https://claude.ai' },
  { name: 'Prettier', url: 'https://prettier.io' },
  { name: 'Biome', url: 'https://biomejs.dev' },
  { name: 'Cloudflare', url: 'https://cloudflare.com' },
  { name: 'Firebase', url: 'https://firebase.google.com' },
  { name: 'DigitalOcean', url: 'https://digitalocean.com' },
  { name: 'Obsidian', url: 'https://obsidian.md/' },
  { name: 'Make', url: 'https://make.com' },
  { name: 'HTTPie', url: 'https://httpie.io' },
]

const getFavicon = (url: string) => {
  try {
    const domain = new URL(url).hostname
    return `https://www.google.com/s2/favicons?domain=${domain}&sz=64`
  } catch {
    return ''
  }
}

export function Hero() {
  const counts = getCounts()
  const total =
    counts.apis +
    counts.tools +
    counts.extensions +
    counts['chrome-extensions'] +
    counts['ai-skills'] +
    counts['ai-models']

  return (
    <section className="relative overflow-hidden pt-36 pb-20 md:pt-44 md:pb-28">
      <div className="pointer-events-none absolute inset-0 grid-bg mask-[radial-gradient(ellipse_at_top,black,transparent_65%)]" />
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-80 w-2xl -translate-x-1/2 rounded-full opacity-15 blur-[130px]"
        style={{ background: 'var(--primary)' }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-3xl px-4 text-center">
        <h1 className="text-4xl font-bold leading-[1.08] tracking-[-0.042em] sm:text-5xl md:text-6xl">
          The open directory of
          <br />
          free{' '}
          <span
            className="mx-[0.06em] inline-block -skew-x-12 font-mono font-normal text-(--brand-blue)"
            aria-hidden="true"
          >
            [
          </span>
          <span className="inline-block -skew-x-12 font-mono text-[0.86em] font-medium tracking-[-0.03em] text-foreground">
            resources
          </span>
          <span
            className="mx-[0.06em] inline-block -skew-x-12 font-mono font-normal text-(--brand-blue)"
            aria-hidden="true"
          >
            ]
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
          SprintAPI is a hand curated, community driven catalog of{' '}
          <strong className="font-medium text-foreground">{total}+</strong>{' '}
          production ready resources. Every entry is verified for availability,
          categorized by auth type, pricing, and use case — so you spend less
          time researching and more time building.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/apis"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:opacity-95 active:scale-[0.98] sm:w-auto"
          >
            Browse the directory
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
          <a
            href="https://github.com/adityajha-coder/SprintAPI"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-card px-7 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary active:scale-95 sm:w-auto"
          >
            <svg
              className="size-4"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
            Contribute on GitHub
          </a>
        </div>

        {/* Infinite sliding API & Tools marquees */}
        <div className="mx-auto mt-16 flex max-w-xl flex-col gap-3">
          <div className="flex items-center gap-3 overflow-hidden rounded-xl border border-border/80 bg-card/30 px-3 py-2.5 shadow-sm">
            <span className="shrink-0 select-none rounded-md bg-primary/10 px-2 py-0.5 text-xs font-semibold uppercase tracking-wider text-primary">
              Try APIs:
            </span>
            <div className="relative w-full overflow-hidden mask-[linear-gradient(to_right,transparent,white_8%,white_92%,transparent)]">
              <div className="flex w-max animate-marquee gap-8 whitespace-nowrap text-xs font-medium text-foreground/85">
                <div className="flex shrink-0 gap-8">
                  {marqueeApiItems.map((item, idx) => (
                    <span
                      key={idx}
                      className="flex cursor-default items-center gap-2"
                    >
                      <img
                        src={getFavicon(item.url)}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="size-4 rounded-sm bg-white/10"
                        aria-hidden="true"
                      />
                      {item.name}
                    </span>
                  ))}
                </div>
                <div className="flex shrink-0 gap-8" aria-hidden="true">
                  {marqueeApiItems.map((item, idx) => (
                    <span
                      key={`dup-${idx}`}
                      className="flex cursor-default items-center gap-2"
                    >
                      <img
                        src={getFavicon(item.url)}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="size-4 rounded-sm bg-white/10"
                        aria-hidden="true"
                      />
                      {item.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 overflow-hidden rounded-xl border border-border/80 bg-card/30 px-3 py-2.5 shadow-sm">
            <span className="shrink-0 select-none rounded-md bg-primary/10 px-2 py-0.5 text-xs font-semibold uppercase tracking-wider text-primary">
              Try Tools:
            </span>
            <div className="relative w-full overflow-hidden mask-[linear-gradient(to_right,transparent,white_8%,white_92%,transparent)]">
              <div className="flex w-max animate-marquee-reverse gap-8 whitespace-nowrap text-xs font-medium text-foreground/85">
                <div className="flex shrink-0 gap-8">
                  {marqueeToolItems.map((item, idx) => (
                    <span
                      key={idx}
                      className="flex cursor-default items-center gap-2"
                    >
                      <img
                        src={getFavicon(item.url)}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="size-4 rounded-sm bg-white/10"
                        aria-hidden="true"
                      />
                      {item.name}
                    </span>
                  ))}
                </div>
                <div className="flex shrink-0 gap-8" aria-hidden="true">
                  {marqueeToolItems.map((item, idx) => (
                    <span
                      key={`dup-${idx}`}
                      className="flex cursor-default items-center gap-2"
                    >
                      <img
                        src={getFavicon(item.url)}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="size-4 rounded-sm bg-white/10"
                        aria-hidden="true"
                      />
                      {item.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Separator + secondary description */}
        <div className="mx-auto mt-14 max-w-xl border-t border-border pt-8">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            What you get
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Search and filter across categories like AI/ML, Development, Finance,
            Productivity, and more. Each API includes auth type,
            and pricing info. Tools and VSC/Chrome extensions are organized by
            workflow — from testing and debugging to formatting and deployment.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            SprintAPI is fully open-source. If you know a resource that should be
            listed, open a PR on{' '}
            <a
              href="https://github.com/adityajha-coder/SprintAPI"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary underline underline-offset-2 hover:opacity-80"
            >
              GitHub
            </a>{' '}
            and help fellow developers discover it.
          </p>
        </div>
      </div>
    </section>
  )
}


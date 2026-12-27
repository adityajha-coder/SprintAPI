import type { Metadata } from 'next'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { ScrollToTop } from '@/components/layout/scroll-to-top'
import { DirectoryShell } from '@/components/directory/directory-shell'
import { GroupTabs } from '@/components/directory/group-tabs'
import { getChromeExtensions, getCounts } from '@/lib/data'
import { SECTIONS } from '@/lib/sections'

const meta = SECTIONS['chrome-extensions']

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: meta.href },
  openGraph: {
    title: meta.title,
    description: meta.description,
    url: `https://sprintapi.vercel.app${meta.href}`,
  },
}

export default function ChromeExtensionsPage() {
  const counts = getCounts()
  return (
    <main className="min-h-dvh">
      <Navbar />
      <DirectoryShell
        section="chrome-extensions"
        items={getChromeExtensions()}
        sectionTabs={
          <GroupTabs
            ariaLabel="Extension types"
            options={[
              { id: 'extensions', count: counts.extensions },
              { id: 'chrome-extensions', count: counts['chrome-extensions'] },
            ]}
          />
        }
      />
      <Footer />
      <ScrollToTop />
    </main>
  )
}


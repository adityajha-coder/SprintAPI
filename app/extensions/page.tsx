import type { Metadata } from 'next'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { ScrollToTop } from '@/components/layout/scroll-to-top'
import { DirectoryShell } from '@/components/directory/directory-shell'
import { GroupTabs } from '@/components/directory/group-tabs'
import { getCounts, getExtensions } from '@/lib/data'
import { SECTIONS } from '@/lib/sections'

const meta = SECTIONS.extensions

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

export default function ExtensionsPage() {
  const counts = getCounts()
  return (
    <main className="min-h-dvh">
      <Navbar />
      <DirectoryShell
        section="extensions"
        items={getExtensions()}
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


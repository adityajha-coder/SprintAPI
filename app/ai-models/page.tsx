import type { Metadata } from 'next'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { ScrollToTop } from '@/components/layout/scroll-to-top'
import { DirectoryShell } from '@/components/directory/directory-shell'
import { GroupTabs } from '@/components/directory/group-tabs'
import { getAiModels, getCounts } from '@/lib/data'
import { SECTIONS } from '@/lib/sections'

const meta = SECTIONS['ai-models']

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

export default function AiModelsPage() {
  const counts = getCounts()
  return (
    <main className="min-h-dvh">
      <Navbar />
      <DirectoryShell
        section="ai-models"
        items={getAiModels()}
        sectionTabs={
          <GroupTabs
            ariaLabel="AI resource types"
            options={[
              { id: 'ai-skills', count: counts['ai-skills'] },
              { id: 'ai-models', count: counts['ai-models'] },
            ]}
          />
        }
      />
      <Footer />
      <ScrollToTop />
    </main>
  )
}


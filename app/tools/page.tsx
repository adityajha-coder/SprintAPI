import type { Metadata } from 'next'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { ScrollToTop } from '@/components/layout/scroll-to-top'
import { DirectoryShell } from '@/components/directory/directory-shell'
import { getTools } from '@/lib/data'
import { SECTIONS } from '@/lib/sections'

const meta = SECTIONS.tools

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

export default function ToolsPage() {
  return (
    <main className="min-h-dvh">
      <Navbar />
      <DirectoryShell section="tools" items={getTools()} />
      <Footer />
      <ScrollToTop />
    </main>
  )
}


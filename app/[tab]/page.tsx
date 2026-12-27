import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Navbar } from '@/components/navbar'
import { Directory } from '@/components/directory'
import { Footer } from '@/components/footer'
import { ScrollToTop } from '@/components/scroll-to-top'
import { TAB_LIST, TAB_MAP, isValidTab } from '@/lib/tabs'

export function generateStaticParams() {
  return TAB_LIST.map((t) => ({ tab: t.id }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tab: string }>
}): Promise<Metadata> {
  const { tab } = await params
  if (!isValidTab(tab)) return {}

  const meta = TAB_MAP[tab]
  return {
    title: meta.title,
    alternates: {
      canonical: meta.href,
    },
    openGraph: {
      title: meta.title,
      url: `https://sprintapi.vercel.app${meta.href}`,
    },
  }
}

export default async function TabDirectoryPage({
  params,
}: {
  params: Promise<{ tab: string }>
}) {
  const { tab } = await params
  if (!isValidTab(tab)) {
    notFound()
  }

  return (
    <main className="min-h-dvh">
      <Navbar />
      <Directory initialTab={tab} syncUrl showHeading />
      <Footer />
      <ScrollToTop />
    </main>
  )
}


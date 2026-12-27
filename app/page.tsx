import { Navbar } from '@/components/layout/navbar'
import { Hero } from '@/components/home/hero'
import { HomeDirectory } from '@/components/home/home-directory'
import { Footer } from '@/components/layout/footer'
import { ScrollToTop } from '@/components/layout/scroll-to-top'
import { getApis, getCounts } from '@/lib/data'

export default function HomePage() {
  return (
    <main className="min-h-dvh">
      <Navbar />
      <Hero />
      <HomeDirectory initialApis={getApis()} counts={getCounts()} />
      <Footer />
      <ScrollToTop />
    </main>
  )
}

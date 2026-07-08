import { Nav } from '@/components/nav'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Stack } from '@/components/stack'
import { Work } from '@/components/work'
import { Game } from '@/components/game'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <About />
      <Stack />
      <Work />
      <Game />
      <Footer />
    </main>
  )
}

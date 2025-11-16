import Header from '@/components/header'
import Hero from '@/components/hero'
import Services from '@/components/services'
import Team from '@/components/team'
import Testimonials from '@/components/testimonials'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <main className="bg-white">
      <Header />
      <Hero />
      <Team />
      {/* <Services /> */}
      <Testimonials />
      <Footer />
    </main>
  )
}

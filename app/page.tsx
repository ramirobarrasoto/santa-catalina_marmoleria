import Navigation from "./components/Navigation"
import WhatsAppButton from "./components/WhatsAppButton"
import Footer from "./components/Footer"
import Hero from "./sections/Hero"
import Process from "./sections/Process"
import Catalog from "./sections/Catalog"
import Portfolio from "./sections/Portfolio"
import Testimonials from "./sections/Testimonials"
import FAQ from "./sections/FAQ"
import Contact from "./sections/Contact"

export default function Home() {
  return (
    <main className="min-h-screen bg-stone-950">
      <Navigation />
      <Hero />
      <Process />
      <Catalog />
      <Portfolio />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}

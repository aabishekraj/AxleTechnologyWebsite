import Navbar from "@/components/Navbar"
import Hero from "@/components/Hero"
import TechMarquee from "@/components/TechMarquee"
import Services from "@/components/Services"
import Stats from "@/components/Stats"
import Portfolio from "@/components/Portfolio"
import Process from "@/components/Process"
import PricingCTA from "@/components/PricingCTA"
import Contact from "@/components/Contact"
import Footer from "@/components/Footer"

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TechMarquee />
        <Services />
        <Stats />
        <Portfolio />
        <Process />
        <PricingCTA />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

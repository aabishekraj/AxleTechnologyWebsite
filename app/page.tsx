import Navbar from "@/components/Navbar"
import Hero from "@/components/Hero"
import TechMarquee from "@/components/TechMarquee"
import Services from "@/components/Services"
import Stats from "@/components/Stats"
import TalkToFounder from "@/components/TalkToFounder"
import Portfolio from "@/components/Portfolio"
import SupportGuarantee from "@/components/SupportGuarantee"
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
        {/* Talk to Founder moved to middle — UX best practice: convert after credibility is established */}
        <TalkToFounder />
        <Portfolio />
        {/* 6-month support guarantee — shown before pricing to overcome post-sale anxiety */}
        <SupportGuarantee />
        <Process />
        <PricingCTA />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

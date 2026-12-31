import { Navbar } from '@/components/Navbar'
import Hero from '@/components/Hero'
import TechStack from '@/components/TechStack'
import Expertise from '@/components/Expertise'
import Products from '@/components/Products'
import ChargeVeta from '@/components/ChargeVeta'
import Colegios from '@/components/Colegios'
import Process from '@/components/Process'
import CTABand from '@/components/CTABand'
import Footer from '@/components/Footer'
import SEO from '@/components/SEO'
import { websiteSchema } from '@/lib/site'

export default function Home() {
  return (
    <>
      <SEO
        title="AppMe Soft | EV Charging &amp; School Software Company, Delhi"
        description="Delhi software company behind ChargeVeta for EV charging and Colegios for school management. We also build and run cloud, data and AI systems."
        path="/"
        schema={[websiteSchema]}
      />

      <Navbar />

      <main id="main">
        <Hero />
        <TechStack />
        <Expertise />
        <div id="platforms" className="scroll-mt-20">
          <ChargeVeta />
          <Colegios />
        </div>
        <Products />
        <Process />
        <CTABand />
      </main>

      <Footer />
    </>
  )
}

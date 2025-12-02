import Navigation from "@/components/navigation"
import Hero from "@/components/hero"
import ServicesOverview from "@/components/services-overview"
import IndustriesSection from "@/components/industries-section"
import WhyATIS from "@/components/why-atis"
import Testimonials from "@/components/testimonials"
import CTA from "@/components/cta"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="w-full overflow-hidden">
      <Navigation />
      <Hero />
      <ServicesOverview />
      <IndustriesSection />
      <WhyATIS />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  )
}

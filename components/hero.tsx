import Link from "next/link"
import { ArrowRight } from "lucide-react"

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden bg-gradient-to-b from-primary/5 to-transparent">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="section-container relative z-10">
        <div className="max-w-3xl">
          <div className="inline-block mb-6 px-4 py-2 bg-accent/20 border border-accent/50 rounded-full">
            <span className="text-sm font-medium text-primary">Transform Your Enterprise</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6 text-balance">
            Transforming Enterprises with Intelligent Technology Solutions
          </h1>

          <p className="text-lg text-muted-foreground mb-8 max-w-2xl text-balance leading-relaxed">
            ATIS (Arya Tech IT Solutions) delivers end-to-end digital, cloud, network, and AI-powered services that help
            businesses scale, innovate, and secure their future.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/services"
              className="inline-flex items-center justify-center px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-accent transition font-medium gap-2"
            >
              Explore Solutions
              <ArrowRight size={20} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80 transition font-medium border border-border"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

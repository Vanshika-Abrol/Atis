import Link from "next/link"
import { ArrowRight } from "lucide-react"

export default function CTA() {
  return (
    <section className="py-20 md:py-32 bg-primary">
      <div className="section-container text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
          Ready to Transform Your Enterprise?
        </h2>
        <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
          Let's discuss how ATIS can help you achieve your digital transformation goals.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-3 bg-primary-foreground text-primary rounded-lg hover:bg-secondary/20 transition font-medium gap-2"
          >
            Schedule a Consultation
            <ArrowRight size={20} />
          </Link>
          <a
            href="tel:+1234567890"
            className="inline-flex items-center justify-center px-8 py-3 border-2 border-primary-foreground text-primary-foreground rounded-lg hover:bg-primary-foreground/10 transition font-medium"
          >
            +1 (234) 567-890
          </a>
        </div>
      </div>
    </section>
  )
}

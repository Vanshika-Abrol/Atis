import { CheckCircle2 } from "lucide-react"

const differentiators = [
  "Enterprise-grade expertise with 20+ years in digital transformation",
  "AI-powered solutions for automation and intelligent decision-making",
  "End-to-end service delivery from consulting to managed operations",
  "Security and compliance at the core of every solution",
  "Proven track record with Fortune 500 companies",
  "Local presence with global capabilities",
]

export default function WhyATIS() {
  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="section-container">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Choose ATIS</h2>
            <p className="text-lg text-muted-foreground mb-8">
              We partner with enterprises to navigate complex digital landscapes and unlock transformational value.
            </p>

            <div className="space-y-4">
              {differentiators.map((diff, idx) => (
                <div key={idx} className="flex gap-3">
                  <CheckCircle2 className="text-primary flex-shrink-0 mt-1" size={20} />
                  <span className="text-sm md:text-base">{diff}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg blur-lg"></div>
            <img
              src="/enterprise-team-collaboration-technology.jpg"
              alt="ATIS Enterprise Solutions"
              className="relative rounded-lg w-full"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

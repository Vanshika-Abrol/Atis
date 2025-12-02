import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

const caseStudiesDetail: Record<string, any> = {
  "1": {
    title: "Digital Banking Transformation",
    company: "Global Finance Corp",
    industry: "Banking",
    date: "2023",
    background:
      "Global Finance Corp is a leading banking institution with operations across 50+ countries and 10+ million customers. The organization was operating on legacy core banking systems built in the 1990s that were unable to scale or support modern digital services.",
    challenge:
      "The core banking infrastructure was a monolithic system difficult to update and extend. Customer expectations for digital banking were increasing, but the legacy system could not support new features. The bank faced competition from fintech startups offering superior digital experiences.",
    solution:
      "ATIS implemented a cloud-native core banking platform using microservices architecture. The solution included: Real-time payment processing, Mobile and web banking platforms, AI-powered fraud detection, Advanced analytics for customer insights, Phased migration approach to minimize operational disruption",
    results: {
      "Time to Market": "40% faster for new features",
      "Customer Satisfaction": "Increased by 35%",
      "Cost Reduction": "$50M annually through automation",
      "System Availability": "99.99% uptime",
      "New Customers": "20% increase post-launch",
    },
    impact:
      "The digital transformation enabled Global Finance Corp to compete effectively with fintech startups while maintaining regulatory compliance. The bank successfully launched new digital services and expanded its customer base by 20% within the first year.",
  },
  "2": {
    title: "5G Network Infrastructure",
    company: "TechCorp Telecom",
    industry: "Telecom",
    date: "2023",
    background:
      "TechCorp Telecom required nationwide 5G deployment to remain competitive and meet increasing data demands from customers. The challenge was executing this transformation without disrupting existing 4G operations.",
    challenge:
      "Complex nationwide deployment across diverse geographies, Managing coexistence with existing 4G networks, Ensuring network reliability during transition, Meeting aggressive timeline for competitive advantage",
    solution:
      "ATIS designed comprehensive 5G architecture and deployment strategy including: Cloud-RAN infrastructure, Network automation and orchestration, Real-time monitoring and optimization, Phased rollout approach, DevOps and CI/CD pipelines",
    results: {
      "Network Speed": "10x faster than 4G",
      "Deployment Speed": "60% faster than industry standard",
      "Operational Efficiency": "Increased by 45%",
      "Customer Experience": "Improved by 50%",
      "CAPEX Reduction": "25% through optimization",
    },
    impact:
      "TechCorp Telecom successfully deployed 5G across the nation ahead of competitors, capturing significant market share. The new network enabled new revenue streams from high-bandwidth applications and IoT services.",
  },
}

export default function CaseStudyDetail({ params }: { params: { id: string } }) {
  const study = caseStudiesDetail[params.id] || caseStudiesDetail["1"]

  return (
    <main>
      <Navigation />

      <section className="pt-32 pb-12 md:pt-40 md:pb-16 bg-gradient-to-b from-primary/5 to-transparent">
        <div className="section-container">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 text-primary hover:gap-3 transition mb-8"
          >
            <ArrowLeft size={20} />
            Back to Case Studies
          </Link>

          <p className="text-sm font-medium text-primary mb-2">
            {study.industry} — {study.date}
          </p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{study.title}</h1>
          <p className="text-lg text-muted-foreground">{study.company}</p>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-background border-b border-border">
        <div className="section-container">
          <img src="/placeholder.svg?key=cs1" alt={study.title} className="w-full h-96 object-cover rounded-lg" />
        </div>
      </section>

      <section className="py-20 md:py-32 bg-background">
        <div className="section-container">
          <div className="grid md:grid-cols-3 gap-12 mb-20">
            <div>
              <h3 className="text-sm font-semibold text-primary mb-4 uppercase tracking-wide">Background</h3>
              <p className="text-base leading-relaxed text-muted-foreground">{study.background}</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-primary mb-4 uppercase tracking-wide">Challenge</h3>
              <p className="text-base leading-relaxed text-muted-foreground">{study.challenge}</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-primary mb-4 uppercase tracking-wide">Solution</h3>
              <p className="text-base leading-relaxed text-muted-foreground">{study.solution}</p>
            </div>
          </div>

          <div className="bg-secondary/5 rounded-lg p-8 md:p-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-8">Results</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {Object.entries(study.results).map(([key, value]) => (
                <div key={key}>
                  <p className="text-2xl md:text-3xl font-bold text-primary mb-2">{value}</p>
                  <p className="text-sm text-muted-foreground">{key}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-secondary/5">
        <div className="section-container">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">Business Impact</h2>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">{study.impact}</p>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-primary">
        <div className="section-container text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">Ready for Your Success Story?</h2>
          <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Let's discuss how ATIS can help you achieve similar results
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-3 bg-primary-foreground text-primary rounded-lg hover:bg-secondary transition font-medium"
          >
            Contact Our Team
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}

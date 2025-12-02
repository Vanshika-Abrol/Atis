import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import Link from "next/link"
import { Cloud, Shield, Zap, Database, Code, Network, Brain, Wrench } from "lucide-react"

const services = [
  {
    icon: Zap,
    title: "Digital Transformation",
    description: "End-to-end modernization of business processes, systems, and customer experiences",
    features: [
      "Business Process Optimization",
      "Legacy Modernization",
      "Customer Experience Design",
      "Change Management",
    ],
  },
  {
    icon: Cloud,
    title: "Cloud Services",
    description: "Cloud-first infrastructure with scalability, resilience, and modern architecture",
    features: ["Cloud Migration", "Cloud Architecture", "Multi-Cloud Management", "Cost Optimization"],
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description: "Comprehensive security solutions protecting your enterprise from evolving threats",
    features: ["Security Assessment", "Threat Detection", "Compliance Management", "Incident Response"],
  },
  {
    icon: Database,
    title: "Data & Analytics",
    description: "Extract meaningful insights from complex data with advanced analytics platforms",
    features: ["Data Strategy", "Analytics Platforms", "Business Intelligence", "Data Governance"],
  },
  {
    icon: Code,
    title: "Application Development",
    description: "Custom software solutions built for performance, security, and scalability",
    features: ["Custom Development", "Enterprise Applications", "API Development", "Quality Assurance"],
  },
  {
    icon: Brain,
    title: "AI & Automation",
    description: "Intelligent automation solutions that drive efficiency and innovation",
    features: ["AI Strategy", "Machine Learning", "Process Automation", "Intelligent Insights"],
  },
  {
    icon: Network,
    title: "Network Infrastructure",
    description: "Enterprise-grade connectivity and network optimization",
    features: ["Network Design", "SD-WAN Solutions", "5G Implementation", "Network Security"],
  },
  {
    icon: Wrench,
    title: "Managed Services",
    description: "End-to-end IT operations and support services",
    features: ["Infrastructure Management", "24/7 Support", "Helpdesk Services", "System Monitoring"],
  },
]

export default function Services() {
  return (
    <main>
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-32 bg-gradient-to-b from-primary/5 to-transparent">
        <div className="section-container">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Comprehensive technology solutions designed to address every aspect of your digital journey
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 md:py-32 bg-background">
        <div className="section-container">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, idx) => {
              const Icon = service.icon
              return (
                <div key={idx} className="group">
                  <div className="p-6 bg-card rounded-lg border border-border hover:border-primary hover:shadow-lg transition h-full">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition">
                      <Icon className="text-primary" size={24} />
                    </div>
                    <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition">{service.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{service.description}</p>
                    <button className="text-primary text-sm font-medium hover:gap-2 inline-flex items-center transition">
                      Learn More →
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Service Details Sections */}
      <section className="py-20 md:py-32 bg-secondary/5">
        <div className="section-container">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Service Categories</h2>

          <div className="grid md:grid-cols-2 gap-12">
            {services.slice(0, 2).map((service, idx) => {
              const Icon = service.icon
              return (
                <div key={idx} className="p-8 bg-card rounded-lg border border-border">
                  <Icon className="text-primary mb-4" size={32} />
                  <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                  <p className="text-muted-foreground mb-6">{service.description}</p>
                  <h4 className="font-semibold mb-4">Key Features:</h4>
                  <ul className="space-y-3">
                    {service.features.map((feature, fidx) => (
                      <li key={fidx} className="flex gap-3">
                        <span className="text-primary font-bold">▸</span>
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32 bg-primary">
        <div className="section-container text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">Ready to Get Started?</h2>
          <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Let's discuss which services are right for your enterprise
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

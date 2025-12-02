import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import Link from "next/link"
import { CheckCircle2 } from "lucide-react"

const industryDetails: Record<string, any> = {
  banking: {
    name: "Banking & Financial Services",
    description: "Transform your financial institution with secure, compliant, and innovative technology solutions",
    challenges: [
      "Legacy system modernization and core banking transformation",
      "Meeting stringent compliance and regulatory requirements",
      "Securing customer data and preventing cyber threats",
      "Delivering seamless omnichannel banking experiences",
    ],
    solutions: [
      "Core banking platform modernization",
      "Cloud-based digital banking platforms",
      "Advanced cybersecurity and fraud detection",
      "Open banking and API-driven architectures",
      "Blockchain and cryptocurrency solutions",
      "Advanced analytics and AI-powered insights",
    ],
  },
  telecom: {
    name: "Telecom",
    description: "Empower your telecom business with 5G infrastructure and digital customer engagement solutions",
    challenges: [
      "Deploying 5G infrastructure at scale",
      "Managing network complexity and optimization",
      "Customer retention in competitive markets",
      "Managing massive data volumes and analytics",
    ],
    solutions: [
      "5G network deployment and optimization",
      "Network automation and management",
      "Customer experience platforms",
      "Real-time analytics and big data solutions",
      "IoT connectivity management",
      "Telecom billing and OSS/BSS solutions",
    ],
  },
  insurance: {
    name: "Insurance",
    description: "Accelerate claims processing and customer engagement with intelligent automation",
    challenges: [
      "Processing claims at scale efficiently",
      "Detecting fraud and managing risk",
      "Keeping up with changing customer expectations",
      "Complying with regulatory requirements",
    ],
    solutions: [
      "Claims automation and digitization",
      "Fraud detection with AI and machine learning",
      "Digital customer engagement platforms",
      "Underwriting automation",
      "Policy management systems",
      "Advanced analytics for risk management",
    ],
  },
  retail: {
    name: "Retail",
    description: "Create seamless omnichannel experiences with unified commerce platforms",
    challenges: [
      "Meeting evolving customer expectations",
      "Competing with e-commerce giants",
      "Managing inventory across channels",
      "Gaining actionable customer insights",
    ],
    solutions: [
      "Omnichannel commerce platforms",
      "Customer analytics and personalization",
      "Inventory management solutions",
      "Mobile app and commerce solutions",
      "Point of sale (POS) systems",
      "Supply chain optimization",
    ],
  },
  manufacturing: {
    name: "Manufacturing",
    description: "Enable smart factory operations with IoT and AI-powered automation",
    challenges: [
      "Improving production efficiency",
      "Minimizing downtime and maintenance costs",
      "Ensuring supply chain resilience",
      "Meeting quality and compliance standards",
    ],
    solutions: [
      "Industrial IoT and smart sensors",
      "Predictive maintenance solutions",
      "Manufacturing execution systems (MES)",
      "Quality management systems",
      "Supply chain visibility",
      "Advanced analytics for optimization",
    ],
  },
  "public-sector": {
    name: "Public Sector",
    description: "Deliver citizen-centric government services with cloud infrastructure and e-governance",
    challenges: [
      "Modernizing legacy government systems",
      "Ensuring data security and citizen privacy",
      "Delivering efficient public services",
      "Managing budgets and resources effectively",
    ],
    solutions: [
      "e-Government platform development",
      "Cloud infrastructure for government",
      "Citizen engagement platforms",
      "Data security and compliance",
      "Digital identity solutions",
      "Process automation and workflow management",
    ],
  },
  cpg: {
    name: "CPG",
    description: "Optimize supply chains and accelerate growth with demand planning and analytics",
    challenges: [
      "Forecasting demand accurately",
      "Managing complex supply chains",
      "Reducing time to market",
      "Understanding consumer behavior at scale",
    ],
    solutions: [
      "Demand planning and forecasting",
      "Supply chain optimization",
      "Enterprise resource planning (ERP)",
      "Advanced consumer analytics",
      "Product lifecycle management",
      "E-commerce and direct-to-consumer platforms",
    ],
  },
  enterprise: {
    name: "Enterprise Solutions",
    description: "Comprehensive technology solutions tailored to your organization's unique needs",
    challenges: [
      "Managing complex business requirements",
      "Integrating multiple systems and data sources",
      "Ensuring scalability and performance",
      "Controlling costs while maintaining quality",
    ],
    solutions: [
      "Custom enterprise application development",
      "System integration and data management",
      "Enterprise architecture consulting",
      "Cloud infrastructure design",
      "Security and compliance frameworks",
      "Managed services and support",
    ],
  },
}

export default function IndustryDetail({ params }: { params: { slug: string } }) {
  const industry = industryDetails[params.slug] || industryDetails.enterprise

  return (
    <main>
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-32 bg-gradient-to-b from-primary/5 to-transparent">
        <div className="section-container">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">{industry.name}</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">{industry.description}</p>
        </div>
      </section>

      {/* Challenges and Solutions */}
      <section className="py-20 md:py-32 bg-background">
        <div className="section-container">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Challenges */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-8">Industry Challenges</h2>
              <div className="space-y-4">
                {industry.challenges.map((challenge: string, idx: number) => (
                  <div key={idx} className="flex gap-4">
                    <div className="flex-shrink-0 mt-1">
                      <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-accent/20">
                        <span className="text-xs font-bold text-accent">!</span>
                      </div>
                    </div>
                    <p className="text-base">{challenge}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Solutions */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-8">ATIS Solutions</h2>
              <div className="space-y-3">
                {industry.solutions.map((solution: string, idx: number) => (
                  <div key={idx} className="flex gap-3">
                    <CheckCircle2 className="text-primary flex-shrink-0 mt-0.5" size={20} />
                    <p className="text-base">{solution}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Success Metrics */}
      <section className="py-20 md:py-32 bg-secondary/5">
        <div className="section-container">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Why ATIS for {industry.name}</h2>

          <div className="grid md:grid-cols-4 gap-6">
            <div className="p-6 bg-card rounded-lg border border-border text-center">
              <div className="text-3xl font-bold text-primary mb-2">50+</div>
              <p className="text-sm text-muted-foreground">Projects Delivered</p>
            </div>
            <div className="p-6 bg-card rounded-lg border border-border text-center">
              <div className="text-3xl font-bold text-primary mb-2">$2B+</div>
              <p className="text-sm text-muted-foreground">Client Value Created</p>
            </div>
            <div className="p-6 bg-card rounded-lg border border-border text-center">
              <div className="text-3xl font-bold text-primary mb-2">15+</div>
              <p className="text-sm text-muted-foreground">Years Industry Experience</p>
            </div>
            <div className="p-6 bg-card rounded-lg border border-border text-center">
              <div className="text-3xl font-bold text-primary mb-2">98%</div>
              <p className="text-sm text-muted-foreground">Client Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32 bg-primary">
        <div className="section-container text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
            Ready to Transform Your {industry.name} Business?
          </h2>
          <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Let's discuss how ATIS can help you overcome industry challenges and drive growth
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-3 bg-primary-foreground text-primary rounded-lg hover:bg-secondary transition font-medium"
          >
            Schedule a Consultation
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}

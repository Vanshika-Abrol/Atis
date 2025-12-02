import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const caseStudies = [
  {
    id: 1,
    title: "Digital Banking Transformation",
    company: "Global Finance Corp",
    industry: "Banking",
    challenge:
      "Legacy core banking system was unable to scale and meet modern customer expectations for digital banking.",
    solution:
      "Implemented cloud-native core banking platform with microservices architecture and AI-powered customer experience.",
    results: {
      "Time to Market": "40% faster",
      "Customer Satisfaction": "+35%",
      "Cost Reduction": "$50M annually",
      "System Availability": "99.99%",
    },
  },
  {
    id: 2,
    title: "5G Network Infrastructure",
    company: "TechCorp Telecom",
    industry: "Telecom",
    challenge: "Required nationwide 5G deployment without disrupting existing operations.",
    solution: "Designed and deployed 5G architecture with network automation, monitoring, and optimization platform.",
    results: {
      "Network Speed": "10x faster",
      "Deployment Speed": "60% faster",
      "Operational Efficiency": "+45%",
      "Customer Experience": "+50% satisfaction",
    },
  },
  {
    id: 3,
    title: "Claims Automation Platform",
    company: "InsureSecure Inc",
    industry: "Insurance",
    challenge: "Manual claims processing was slow, error-prone, and unable to handle volume growth.",
    solution: "Built intelligent claims automation platform using AI and process automation.",
    results: {
      "Processing Time": "80% reduction",
      "Error Rate": "90% reduction",
      "Cost per Claim": "-60%",
      "Fraud Detection": "+95% accuracy",
    },
  },
  {
    id: 4,
    title: "Omnichannel Retail Experience",
    company: "RetailHub Corporation",
    industry: "Retail",
    challenge:
      "Multiple retail channels operated independently, creating poor customer experience and inventory chaos.",
    solution: "Unified commerce platform integrating all channels with real-time inventory and customer analytics.",
    results: {
      "Customer Experience": "+40%",
      "Inventory Accuracy": "99.5%",
      "Sales Increase": "+25%",
      "Operational Cost": "-30%",
    },
  },
  {
    id: 5,
    title: "Smart Factory Implementation",
    company: "ManufactureTech Ltd",
    industry: "Manufacturing",
    challenge: "Factory operations were largely manual with frequent downtime and quality issues.",
    solution: "Deployed IoT sensors, predictive maintenance, and manufacturing execution system.",
    results: {
      "Equipment Downtime": "-70%",
      "Production Efficiency": "+35%",
      "Quality Defects": "-85%",
      "Maintenance Cost": "-40%",
    },
  },
  {
    id: 6,
    title: "e-Government Platform",
    company: "State Government Agency",
    industry: "Public Sector",
    challenge: "Citizens struggled with fragmented government services across multiple disconnected systems.",
    solution: "Built integrated e-government platform with cloud infrastructure for unified citizen services.",
    results: {
      "Service Time": "-75%",
      "Citizen Satisfaction": "+80%",
      "Administrative Cost": "-50%",
      "System Uptime": "99.95%",
    },
  },
]

export default function CaseStudies() {
  return (
    <main>
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-32 bg-gradient-to-b from-primary/5 to-transparent">
        <div className="section-container">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Case Studies</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            See how ATIS has helped enterprises transform and achieve remarkable results
          </p>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-20 md:py-32 bg-background">
        <div className="section-container">
          <div className="grid md:grid-cols-2 gap-8">
            {caseStudies.map((study) => (
              <Link key={study.id} href={`/case-studies/${study.id}`}>
                <div className="group h-full p-8 bg-card rounded-lg border border-border hover:border-primary hover:shadow-lg transition">
                  <div className="mb-4 flex items-start justify-between">
                    <div>
                      <p className="text-xs font-medium text-primary mb-2">{study.industry}</p>
                      <h3 className="text-xl font-bold group-hover:text-primary transition">{study.title}</h3>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground mb-6">{study.company}</p>

                  <p className="text-sm mb-6 text-muted-foreground leading-relaxed">{study.challenge}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {Object.entries(study.results)
                      .slice(0, 2)
                      .map(([key, value]) => (
                        <span
                          key={key}
                          className="px-3 py-1 bg-accent/10 text-primary text-xs font-medium rounded-full"
                        >
                          {value}
                        </span>
                      ))}
                  </div>

                  <div className="flex items-center text-primary font-medium text-sm group-hover:gap-2 transition">
                    Read Case Study
                    <ArrowRight size={16} className="ml-2" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

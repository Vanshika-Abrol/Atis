import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import Link from "next/link"
import { Building2, Landmark, Smartphone, Briefcase, Package, Factory, Globe, ShoppingCart } from "lucide-react"

const industries = [
  {
    icon: Landmark,
    name: "Banking & Financial Services",
    slug: "banking",
    description: "Digital banking, core modernization, and secure payment solutions",
  },
  {
    icon: Smartphone,
    name: "Telecom",
    slug: "telecom",
    description: "Network optimization, 5G infrastructure, and digital customer experiences",
  },
  {
    icon: Building2,
    name: "Insurance",
    slug: "insurance",
    description: "Automation, claims digitization, and customer engagement platforms",
  },
  {
    icon: ShoppingCart,
    name: "Retail",
    slug: "retail",
    description: "Omnichannel commerce, mobility solutions, and customer analytics",
  },
  {
    icon: Factory,
    name: "Manufacturing",
    slug: "manufacturing",
    description: "Smart factory solutions, IoT, and workflow automation",
  },
  {
    icon: Globe,
    name: "Public Sector",
    slug: "public-sector",
    description: "e-Government platforms, cloud infrastructure, and governance solutions",
  },
  {
    icon: Package,
    name: "CPG",
    slug: "cpg",
    description: "Supply chain optimization, demand planning, and forecasting platforms",
  },
  {
    icon: Briefcase,
    name: "Enterprise Solutions",
    slug: "enterprise",
    description: "Custom enterprise solutions tailored to your business needs",
  },
]

export default function Industries() {
  return (
    <main>
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-32 bg-gradient-to-b from-primary/5 to-transparent">
        <div className="section-container">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Industries We Serve</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Deep expertise across sectors with proven solutions for every industry's unique challenges
          </p>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-20 md:py-32 bg-background">
        <div className="section-container">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((industry, idx) => {
              const Icon = industry.icon
              return (
                <Link key={idx} href={`/industries/${industry.slug}`}>
                  <div className="p-8 bg-card rounded-lg border border-border hover:border-primary hover:shadow-lg transition group cursor-pointer h-full">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition">
                      <Icon className="text-primary" size={24} />
                    </div>
                    <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition">{industry.name}</h3>
                    <p className="text-sm text-muted-foreground">{industry.description}</p>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

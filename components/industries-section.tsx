import Link from "next/link"
import { Building2, Landmark, Smartphone, Briefcase, Package, Factory, Globe, ShoppingCart } from "lucide-react"

const industries = [
  { icon: Landmark, name: "Banking & Financial Services", slug: "banking" },
  { icon: Smartphone, name: "Telecom", slug: "telecom" },
  { icon: Building2, name: "Insurance", slug: "insurance" },
  { icon: ShoppingCart, name: "Retail", slug: "retail" },
  { icon: Factory, name: "Manufacturing", slug: "manufacturing" },
  { icon: Globe, name: "Public Sector", slug: "public-sector" },
  { icon: Package, name: "CPG", slug: "cpg" },
  { icon: Briefcase, name: "Enterprise Solutions", slug: "enterprise" },
]

export default function IndustriesSection() {
  return (
    <section className="py-20 md:py-32 bg-secondary/5">
      <div className="section-container">
        <div className="max-w-2xl mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Industries We Serve</h2>
          <p className="text-lg text-muted-foreground">Deep expertise across sectors to deliver targeted solutions</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {industries.map((industry, idx) => {
            const Icon = industry.icon
            return (
              <Link key={idx} href={`/industries/${industry.slug}`}>
                <div className="p-6 bg-card rounded-lg border border-border hover:border-primary hover:shadow-lg transition group cursor-pointer h-full">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mb-3 group-hover:bg-primary/20 transition">
                    <Icon className="text-primary" size={20} />
                  </div>
                  <h3 className="font-semibold text-sm group-hover:text-primary transition">{industry.name}</h3>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

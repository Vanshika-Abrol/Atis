import { Cloud, Shield, Zap, Database, Code, Network } from "lucide-react"

const services = [
  {
    icon: Cloud,
    title: "Cloud Services",
    description: "Cloud-first infrastructure with scalability, resilience, and modern architecture",
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description: "Comprehensive security solutions protecting your enterprise from threats",
  },
  {
    icon: Zap,
    title: "Digital Transformation",
    description: "End-to-end modernization of processes, systems, and customer experiences",
  },
  {
    icon: Database,
    title: "Data & Analytics",
    description: "Extract insights from complex data with advanced analytics platforms",
  },
  {
    icon: Code,
    title: "Application Development",
    description: "Custom software solutions built for performance, security, and scalability",
  },
  {
    icon: Network,
    title: "Network Infrastructure",
    description: "Enterprise-grade connectivity and network optimization solutions",
  },
]

export default function ServicesOverview() {
  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="section-container">
        <div className="max-w-2xl mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Service Lines</h2>
          <p className="text-lg text-muted-foreground">
            Comprehensive technology solutions designed to address every aspect of your digital journey
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => {
            const Icon = service.icon
            return (
              <div
                key={idx}
                className="p-6 bg-card rounded-lg border border-border hover:border-primary/50 transition group cursor-pointer"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition">
                  <Icon className="text-primary" size={24} />
                </div>
                <h3 className="font-semibold text-lg mb-2">{service.title}</h3>
                <p className="text-sm text-muted-foreground">{service.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

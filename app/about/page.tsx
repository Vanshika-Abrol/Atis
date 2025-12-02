import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Users, Target, Star } from "lucide-react"

const values = [
  {
    icon: Target,
    title: "Innovation First",
    description: "We stay ahead of technology curves to deliver cutting-edge solutions",
  },
  {
    icon: Users,
    title: "Partnership Mindset",
    description: "Your success is our success. We invest in long-term relationships",
  },
  {
    icon: Star,
    title: "Excellence",
    description: "We deliver premium quality across every project and service",
  },
]

const leadership = [
  {
    name: "Rajesh Sharma",
    title: "Chief Executive Officer",
    bio: "With 20+ years in enterprise IT, Rajesh leads ATIS' strategic vision for digital transformation",
  },
  {
    name: "Priya Desai",
    title: "Chief Technology Officer",
    bio: "Former director at Fortune 500, Priya brings deep expertise in cloud architecture and AI",
  },
  {
    name: "Vikram Patel",
    title: "Chief Commercial Officer",
    bio: "Drives business growth with proven track record in enterprise solutions",
  },
]

export default function About() {
  return (
    <main>
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-32 bg-gradient-to-b from-primary/5 to-transparent">
        <div className="section-container">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About ATIS</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Arya Tech IT Solutions is a leading provider of enterprise digital transformation services, helping
            organizations across the globe innovate, scale, and secure their digital future.
          </p>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-20 md:py-32 bg-background">
        <div className="section-container">
          <div className="grid md:grid-cols-3 gap-12 mb-20">
            <div>
              <h3 className="text-xl font-bold mb-4">Our Mission</h3>
              <p className="text-muted-foreground">
                To empower enterprises with innovative technology solutions that drive growth, efficiency, and
                competitive advantage in the digital economy.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Our Vision</h3>
              <p className="text-muted-foreground">
                To be the trusted partner for digital transformation, known for delivering exceptional value through
                technology excellence and deep industry expertise.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Our Values</h3>
              <p className="text-muted-foreground">
                Innovation, partnership, integrity, and excellence guide every decision we make and every solution we
                deliver.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, idx) => {
              const Icon = value.icon
              return (
                <div key={idx} className="p-8 bg-card rounded-lg border border-border">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="text-primary" size={24} />
                  </div>
                  <h4 className="font-semibold text-lg mb-2">{value.title}</h4>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 md:py-32 bg-secondary/5">
        <div className="section-container">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Leadership Team</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {leadership.map((leader, idx) => (
              <div key={idx} className="bg-card rounded-lg border border-border overflow-hidden">
                <div className="h-48 bg-gradient-to-br from-primary/20 to-accent/20"></div>
                <div className="p-6">
                  <h3 className="font-bold text-lg">{leader.name}</h3>
                  <p className="text-sm text-primary font-medium mb-3">{leader.title}</p>
                  <p className="text-sm text-muted-foreground">{leader.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Strengths */}
      <section className="py-20 md:py-32 bg-background">
        <div className="section-container">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Our Strengths</h2>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold mb-6">Industry Expertise</h3>
              <ul className="space-y-4">
                {[
                  "20+ years in enterprise IT",
                  "Proven track record with Fortune 500",
                  "Deep vertical expertise",
                  "Certified partnerships with major vendors",
                ].map((item, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="text-primary font-bold">▸</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-6">Global Capabilities</h3>
              <ul className="space-y-4">
                {[
                  "24/7 Support Centers",
                  "1000+ Technical Experts",
                  "Operations in 15+ Countries",
                  "Multi-lingual Support",
                ].map((item, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="text-primary font-bold">▸</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

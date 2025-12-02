import Link from "next/link"
import { Linkedin, Twitter, Facebook } from "lucide-react"

const footerLinks = {
  Company: [
    { label: "About", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Blog", href: "/blog" },
  ],
  Solutions: [
    { label: "Cloud Services", href: "/services" },
    { label: "AI & Automation", href: "/services" },
    { label: "Cybersecurity", href: "/services" },
  ],
  Industries: [
    { label: "Banking", href: "/industries/banking" },
    { label: "Telecom", href: "/industries/telecom" },
    { label: "Retail", href: "/industries/retail" },
  ],
  Support: [
    { label: "Contact", href: "/contact" },
    { label: "FAQ", href: "/faq" },
    { label: "Documentation", href: "/docs" },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-foreground/95 text-background py-20">
      <div className="section-container">
        <div className="grid md:grid-cols-5 gap-8 mb-12">
          <div>
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center mb-4">
              <span className="text-foreground font-bold">A</span>
            </div>
            <h3 className="font-bold text-lg mb-2">ATIS</h3>
            <p className="text-sm text-background/70">Arya Tech IT Solutions</p>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold mb-4 text-sm uppercase tracking-wide">{category}</h4>
              <ul className="space-y-3">
                {links.map((link, idx) => (
                  <li key={idx}>
                    <Link href={link.href} className="text-sm text-background/70 hover:text-background transition">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-background/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-background/60">© 2025 ATIS (Arya Tech IT Solutions). All rights reserved.</div>

            <div className="flex gap-4">
              <Link href="#" className="hover:text-accent transition">
                <Linkedin size={20} />
              </Link>
              <Link href="#" className="hover:text-accent transition">
                <Twitter size={20} />
              </Link>
              <Link href="#" className="hover:text-accent transition">
                <Facebook size={20} />
              </Link>
            </div>

            <div className="flex gap-6 text-sm">
              <Link href="/privacy" className="text-background/60 hover:text-background transition">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-background/60 hover:text-background transition">
                Terms
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

import Link from "next/link"
import Image from "next/image"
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
    // Changed bg-foreground/95 text-background to bg-black text-white
    <footer className="bg-black text-white py-20">
      <div className="section-container">
        <div className="grid md:grid-cols-5 gap-8 mb-12">
          
          {/* Logo + Description */}
          <div>
            <Link href="/" className="inline-block mb-4">
              <Image
                src="/logo-black.png"
                alt="ATIS Logo"
                width={140}
                height={45}
                className="h-10 w-auto"
                priority
              />
            </Link>

            {/* Changed text-background/70 to text-white/70 for contrast on black */}
            <p className="text-sm text-white/70">
              Arya Tech IT Solutions
            </p>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold mb-4 text-sm uppercase tracking-wide">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link, idx) => (
                  <li key={idx}>
                    <Link
                      href={link.href}
                      // Changed text-background/70 hover:text-background to text-white/70 hover:text-white
                      className="text-sm text-white/70 hover:text-white transition"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Changed border-background/20 to border-white/20 */}
        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Changed text-background/60 to text-white/60 */}
            <div className="text-sm text-white/60">
              © 2025 ATIS (Arya Tech IT Solutions). All rights reserved.
            </div>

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
              {/* Changed text-background/60 hover:text-background to text-white/60 hover:text-white */}
              <Link
                href="/privacy"
                className="text-white/60 hover:text-white transition"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-white/60 hover:text-white transition"
              >
                Terms
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className="fixed w-full top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="section-container flex justify-between items-center h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">A</span>
          </div>
          <span className="font-bold text-lg hidden sm:inline">ATIS</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/about" className="text-sm hover:text-primary transition">
            About
          </Link>
          <Link href="/services" className="text-sm hover:text-primary transition">
            Services
          </Link>
          <Link href="/industries" className="text-sm hover:text-primary transition">
            Industries
          </Link>
          <Link href="/case-studies" className="text-sm hover:text-primary transition">
            Case Studies
          </Link>
          <Link href="/contact" className="text-sm hover:text-primary transition">
            Contact
          </Link>
        </div>

        {/* CTA Button */}
        <div className="hidden md:flex gap-4">
          <button className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-accent transition text-sm font-medium">
            Get Started
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="section-container py-4 flex flex-col gap-4">
            <Link href="/about" className="text-sm hover:text-primary transition">
              About
            </Link>
            <Link href="/services" className="text-sm hover:text-primary transition">
              Services
            </Link>
            <Link href="/industries" className="text-sm hover:text-primary transition">
              Industries
            </Link>
            <Link href="/case-studies" className="text-sm hover:text-primary transition">
              Case Studies
            </Link>
            <Link href="/contact" className="text-sm hover:text-primary transition">
              Contact
            </Link>
            <button className="mt-4 w-full px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-accent transition text-sm font-medium">
              Get Started
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}

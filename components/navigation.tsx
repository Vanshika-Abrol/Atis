"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    // Changed bg-background/95 to bg-white/95
    <nav className="fixed w-full top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border">
      <div className="section-container flex justify-between items-center h-16">
        
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="/logo.png"
            alt="ATIS Logo"
            width={120}      // customize size here
            height={40}
            className="h-8 w-auto sm:h-10" // responsive sizing
            priority
          />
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
        <button className="md:hidden" onClick={() => 
        setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        // Changed bg-background to bg-white
        <div className="md:hidden border-t border-border bg-white">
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

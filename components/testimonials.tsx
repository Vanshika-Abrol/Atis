"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"

const testimonials = [
  {
    quote:
      "ATIS transformed our digital infrastructure in just 6 months. Their expertise in cloud migration was invaluable.",
    author: "Sarah Johnson",
    title: "CTO",
    company: "Global Finance Corp",
    rating: 5,
  },
  {
    quote: "The team understood our complex requirements and delivered a solution that exceeded expectations.",
    author: "Michael Chen",
    title: "Digital Innovation Director",
    company: "TechCorp International",
    rating: 5,
  },
  {
    quote: "Outstanding support and deep technical knowledge. ATIS is our trusted technology partner.",
    author: "Emma Williams",
    title: "VP Operations",
    company: "Retail Solutions Inc",
    rating: 5,
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)

  const next = () => setCurrent((current + 1) % testimonials.length)
  const prev = () => setCurrent((current - 1 + testimonials.length) % testimonials.length)

  const testimonial = testimonials[current]

  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-primary/5 to-transparent">
      <div className="section-container">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Client Testimonials</h2>

        <div className="max-w-2xl mx-auto">
          <div className="bg-card rounded-lg p-8 md:p-12 border border-border">
            <div className="flex gap-1 mb-6">
              {[...Array(testimonial.rating)].map((_, i) => (
                <Star key={i} size={18} className="fill-accent text-accent" />
              ))}
            </div>

            <blockquote className="text-xl md:text-2xl font-medium mb-8 text-balance">"{testimonial.quote}"</blockquote>

            <div className="border-t border-border pt-6 mb-8">
              <p className="font-semibold">{testimonial.author}</p>
              <p className="text-sm text-muted-foreground">
                {testimonial.title} at {testimonial.company}
              </p>
            </div>

            <div className="flex gap-3 justify-center">
              <button onClick={prev} className="p-2 hover:bg-secondary rounded-lg transition">
                <ChevronLeft size={20} />
              </button>
              <div className="flex gap-1">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrent(idx)}
                    className={`w-2 h-2 rounded-full transition ${idx === current ? "bg-primary" : "bg-border"}`}
                  />
                ))}
              </div>
              <button onClick={next} className="p-2 hover:bg-secondary rounded-lg transition">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

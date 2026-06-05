'use client'

import { Award, Sparkles, Clock, Target } from 'lucide-react'

const benefits = [
  { icon: Award, label: 'Premium Qualität' },
  { icon: Sparkles, label: 'Einfache Einnahme' },
  { icon: Clock, label: 'Alltagstauglich' },
  { icon: Target, label: 'Für Proteinshake-Trinker' },
]

export function ProductShowcase() {
  return (
    <section className="py-24 md:py-32 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="aspect-square max-w-lg mx-auto relative">
              <div className="absolute inset-0 bg-gradient-to-br from-muted to-transparent rounded-full" />
              <img
                src="/images/gutguard-product.png"
                alt="GutGuard Produkt"
                className="w-full h-full object-contain relative z-10 drop-shadow-2xl"
              />
            </div>
          </div>
          
          <div className="order-1 lg:order-2 space-y-8">
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-balance">
              Für ein angenehmes Bauchgefühl
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              GutGuard wurde speziell für Menschen entwickelt, die regelmäßig Proteinshakes trinken und eine angenehme Verdauung unterstützen möchten. Natürliches Oreganoöl in praktischer Kapselform.
            </p>
            
            <div className="grid grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-4 rounded-2xl bg-muted/50"
                >
                  <div className="w-10 h-10 rounded-xl bg-background flex items-center justify-center">
                    <benefit.icon className="w-5 h-5" />
                  </div>
                  <span className="font-medium">{benefit.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

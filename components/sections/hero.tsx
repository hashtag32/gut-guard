'use client'

import { Button } from '@/components/ui/button'
import { ChevronDown } from 'lucide-react'

export function HeroSection() {
  const scrollToProduct = () => {
    document.getElementById('produkt')?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToInfo = () => {
    document.getElementById('problem')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-12 relative">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <div className="relative w-64 h-64 md:w-80 md:h-80 mx-auto mb-8">
          <img
            src="/images/gutguard-product.png"
            alt="GutGuard Oreganoöl-Kapseln"
            className="w-full h-full object-contain drop-shadow-2xl animate-in fade-in zoom-in duration-700"
          />
        </div>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-balance leading-[1.1]">
          Protein rein.<br />
          <span className="text-muted-foreground">Wohlfühlen bleibt.</span>
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
          Die Oreganoöl-Kapsel für Menschen, die regelmäßig Proteinshakes trinken.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Button
            onClick={scrollToProduct}
            size="lg"
            className="h-14 px-8 text-base font-medium rounded-full min-w-[200px]"
          >
            Jetzt bestellen
          </Button>
          <Button
            onClick={scrollToInfo}
            variant="outline"
            size="lg"
            className="h-14 px-8 text-base font-medium rounded-full min-w-[200px]"
          >
            Mehr erfahren
          </Button>
        </div>
      </div>

      <button
        onClick={scrollToInfo}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 p-2 animate-bounce"
        aria-label="Nach unten scrollen"
      >
        <ChevronDown className="w-6 h-6 text-muted-foreground" />
      </button>
    </section>
  )
}

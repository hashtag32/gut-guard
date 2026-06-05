'use client'

import { useState } from 'react'
import { useCart } from '@/lib/cart'
import { Button } from '@/components/ui/button'
import { Minus, Plus, Check } from 'lucide-react'
import { PRODUCTS } from '@/lib/products'

export function PricingSection() {
  const [quantity, setQuantity] = useState(1)
  const { addToCart } = useCart()
  const product = PRODUCTS[0]

  const formatPrice = (cents: number) => {
    return new Intl.NumberFormat('de-DE', {
      style: 'currency',
      currency: 'EUR',
    }).format(cents / 100)
  }

  const handleAddToCart = () => {
    addToCart(product.id, quantity)
    setQuantity(1)
  }

  return (
    <section id="produkt" className="py-24 md:py-32 px-6 bg-foreground text-background">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-center mb-6">
          Hol dir GutGuard
        </h2>
        <p className="text-center text-background/70 max-w-xl mx-auto mb-16">
          Investiere in dein Wohlbefinden mit Premium-Oreganoöl-Kapseln.
        </p>
        
        <div className="bg-background text-foreground rounded-3xl p-8 md:p-12 max-w-lg mx-auto">
          <div className="text-center mb-8">
            <div className="w-40 h-40 mx-auto mb-6">
              <img
                src="/images/gutguard-product.png"
                alt={product.name}
                className="w-full h-full object-contain"
              />
            </div>
            <h3 className="text-2xl font-semibold mb-2">{product.name}</h3>
            <p className="text-muted-foreground">60 Kapseln</p>
          </div>
          
          <div className="space-y-4 mb-8">
            {[
              'Natürliches Oreganoöl',
              'Premium Qualität',
              'Einfache Einnahme',
              'Perfekt für Proteinshake-Trinker',
            ].map((feature, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-foreground flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-background" />
                </div>
                <span>{feature}</span>
              </div>
            ))}
          </div>
          
          <div className="text-center mb-8">
            <div className="text-4xl font-semibold">
              {formatPrice(product.priceInCents)}
            </div>
            <p className="text-sm text-muted-foreground mt-1">inkl. MwSt.</p>
          </div>
          
          <div className="flex items-center justify-center gap-4 mb-6">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="p-3 rounded-full bg-muted hover:bg-muted/80 transition-colors"
              aria-label="Menge verringern"
            >
              <Minus className="w-5 h-5" />
            </button>
            <span className="text-2xl font-medium w-12 text-center">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="p-3 rounded-full bg-muted hover:bg-muted/80 transition-colors"
              aria-label="Menge erhöhen"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>
          
          <Button
            onClick={handleAddToCart}
            className="w-full h-14 text-base font-medium rounded-full"
          >
            In den Warenkorb - {formatPrice(product.priceInCents * quantity)}
          </Button>
        </div>
      </div>
    </section>
  )
}

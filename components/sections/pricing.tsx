'use client'

import { useState } from 'react'
import { Check, Minus, Plus } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { useCart } from '@/lib/cart'
import { PRODUCTS } from '@/lib/products'

const features = [
  '60 Kapseln pro Packung',
  'Reduzierte Premium-Kommunikation',
  'Für tägliche Proteinshake-Routinen',
  'Sicherer Checkout mit Stripe',
]

export function PricingSection() {
  const [quantity, setQuantity] = useState(1)
  const { addToCart } = useCart()
  const product = PRODUCTS[0]

  const formatPrice = (cents: number) =>
    new Intl.NumberFormat('de-DE', {
      style: 'currency',
      currency: 'EUR',
    }).format(cents / 100)

  return (
    <section className="section-space bg-[#111111] text-[#f7f7f4]">
      <div className="site-shell">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="space-y-5">
            <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-white/60">
              Jetzt bestellen
            </span>
            <h2 className="section-heading max-w-2xl">
              Ein präziser Kaufmoment, passend zum restlichen Premium-Erlebnis.
            </h2>
            <p className="max-w-xl text-base leading-7 text-white/70 sm:text-lg">
              Klare Preislogik, reduzierter Kaufblock, mobile-first aufgebaut und
              ohne unnötige Störungen bis zum Checkout.
            </p>
          </div>

          <div className="rounded-[2.5rem] bg-[#f7f7f4] p-6 text-[#111111] shadow-[0_30px_90px_-40px_rgba(0,0,0,0.55)] sm:p-8">
            <div className="grid gap-6 md:grid-cols-[0.85fr_1.15fr] md:items-center">
              <div className="rounded-[2rem] bg-[#eef0e8] p-6">
                <img
                  src="/images/gutguard-product.png"
                  alt={product.name}
                  className="mx-auto h-auto w-full max-w-[12rem] object-contain"
                />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">
                  GutGuard Daily
                </p>
                <h3 className="mt-2 text-3xl">{product.name}</h3>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">
                  Premium Oreganoöl-Kapseln für eine ruhige, moderne
                  Proteinshake-Routine.
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-3">
              {features.map((feature) => (
                <div key={feature} className="flex items-center gap-3 rounded-2xl bg-secondary px-4 py-3">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-accent-foreground">
                    <Check className="size-3.5" />
                  </div>
                  <span className="text-sm text-secondary-foreground">{feature}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-end justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.22em] text-muted-foreground">
                  Preis
                </p>
                <p className="mt-2 text-4xl font-semibold">{formatPrice(product.priceInCents)}</p>
                <p className="mt-2 text-sm text-muted-foreground">inkl. MwSt.</p>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-border bg-white px-2 py-2">
                <button
                  onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                  className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-secondary"
                  aria-label="Menge verringern"
                >
                  <Minus className="size-4" />
                </button>
                <span className="w-8 text-center text-lg font-semibold">{quantity}</span>
                <button
                  onClick={() => setQuantity((current) => current + 1)}
                  className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-secondary"
                  aria-label="Menge erhöhen"
                >
                  <Plus className="size-4" />
                </button>
              </div>
            </div>

            <Button
              onClick={() => addToCart(product.id, quantity)}
              size="lg"
              className="mt-8 w-full"
            >
              In den Warenkorb • {formatPrice(product.priceInCents * quantity)}
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

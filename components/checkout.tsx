'use client'

import { useCallback, useState } from 'react'
import { ArrowLeft, ShieldCheck, X } from 'lucide-react'
import {
  EmbeddedCheckout,
  EmbeddedCheckoutProvider,
} from '@stripe/react-stripe-js'
import { loadStripe } from '@stripe/stripe-js'

import { startCheckoutSession } from '@/app/actions/stripe'

const publishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY

if (!publishableKey) {
  throw new Error('Missing NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY environment variable')
}

const stripePromise = loadStripe(publishableKey)

interface CheckoutProps {
  productId: string
  quantity: number
  onClose?: () => void
}

export default function Checkout({ productId, quantity, onClose }: CheckoutProps) {
  const [isLoading, setIsLoading] = useState(true)

  const fetchClientSecret = useCallback(async () => {
    const secret = await startCheckoutSession(productId, quantity)
    setIsLoading(false)
    return secret
  }, [productId, quantity])

  return (
    <div className="fixed inset-0 z-50 bg-[#111111]/35 backdrop-blur-md">
      <div className="fixed inset-3 flex flex-col overflow-hidden rounded-[2rem] bg-[#f7f7f4] shadow-[0_30px_90px_-30px_rgba(0,0,0,0.65)] sm:inset-6 lg:inset-10">
        <div className="flex items-center justify-between border-b border-border px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary">
              <ShieldCheck className="size-5 text-accent" />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Secure Checkout
              </p>
              <h2 className="text-lg sm:text-xl">GutGuard Bestellung</h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="hidden h-11 items-center gap-2 rounded-full border border-border bg-white px-4 text-sm font-medium transition-colors hover:bg-secondary sm:inline-flex"
            >
              <ArrowLeft className="size-4" />
              Zurück
            </button>
            <button
              onClick={onClose}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-white transition-colors hover:bg-secondary"
              aria-label="Checkout schließen"
            >
              <X className="size-5" />
            </button>
          </div>
        </div>

        <div className="grid min-h-0 flex-1 lg:grid-cols-[22rem_minmax(0,1fr)]">
          <aside className="hidden border-r border-border bg-[#efefe8] p-6 lg:block">
            <div className="space-y-5">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-accent">
                Review
              </p>
              <h3 className="text-3xl leading-tight">
                Ruhiger, sicherer Checkout passend zur Marke.
              </h3>
              <p className="text-sm leading-7 text-muted-foreground">
                Reduzierte Flächen, klare Typografie und eine sichere Stripe-
                Integration halten den letzten Schritt bewusst reibungsarm.
              </p>
              <div className="rounded-[1.75rem] bg-white p-5">
                <img
                  src="/images/gutguard-product.png"
                  alt="GutGuard Produkt"
                  className="mx-auto h-auto w-full max-w-[10rem] object-contain"
                />
              </div>
            </div>
          </aside>

          <div className="min-h-0 overflow-auto p-4 sm:p-6">
            {isLoading && (
              <div className="premium-card mb-4 flex items-center gap-4 rounded-[1.75rem] px-5 py-4">
                <div className="h-8 w-8 animate-spin rounded-full border-2 border-border border-t-accent" />
                <div>
                  <p className="font-medium">Checkout wird vorbereitet</p>
                  <p className="text-sm text-muted-foreground">
                    Sichere Zahlungsoberfläche wird geladen.
                  </p>
                </div>
              </div>
            )}

            <EmbeddedCheckoutProvider stripe={stripePromise} options={{ fetchClientSecret }}>
              <EmbeddedCheckout />
            </EmbeddedCheckoutProvider>
          </div>
        </div>
      </div>
    </div>
  )
}

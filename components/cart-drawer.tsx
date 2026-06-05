'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import { Minus, Plus, ShoppingBag, X } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { useCart } from '@/lib/cart'

const Checkout = dynamic(() => import('./checkout'), { ssr: false })

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    totalPrice,
    clearCart,
  } = useCart()
  const [showCheckout, setShowCheckout] = useState(false)

  const formatPrice = (cents: number) =>
    new Intl.NumberFormat('de-DE', {
      style: 'currency',
      currency: 'EUR',
    }).format(cents / 100)

  if (showCheckout && items.length > 0) {
    return (
      <Checkout
        productId={items[0].product.id}
        quantity={items[0].quantity}
        onClose={() => {
          setShowCheckout(false)
          closeCart()
          clearCart()
        }}
      />
    )
  }

  if (!isOpen) return null

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-[#111111]/28 backdrop-blur-sm"
        onClick={closeCart}
      />
      <aside className="fixed right-0 top-0 z-50 flex h-full w-full max-w-lg flex-col bg-[#f7f7f4] shadow-[0_0_70px_-20px_rgba(0,0,0,0.5)] animate-in slide-in-from-right duration-300">
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary">
              <ShoppingBag className="size-5" />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                Cart
              </p>
              <h2 className="text-xl">Deine Auswahl</h2>
            </div>
          </div>
          <button
            onClick={closeCart}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-white transition-colors hover:bg-secondary"
            aria-label="Warenkorb schließen"
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="flex-1 overflow-auto px-6 py-6">
          {items.length === 0 ? (
            <div className="premium-card flex h-full flex-col items-center justify-center gap-4 px-6 py-12 text-center">
              <ShoppingBag className="size-10 text-muted-foreground" />
              <div className="space-y-2">
                <p className="text-lg">Dein Warenkorb ist noch leer.</p>
                <p className="text-sm leading-6 text-muted-foreground">
                  Sobald du GutGuard hinzufügst, erscheint hier dein Checkout.
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <article
                  key={item.product.id}
                  className="premium-card flex gap-4 rounded-[2rem] p-4"
                >
                  <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-[1.5rem] bg-secondary p-3">
                    <img
                      src="/images/gutguard-product.png"
                      alt={item.product.name}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-lg">{item.product.name}</h3>
                        <p className="text-sm text-muted-foreground">60 Kapseln</p>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-muted-foreground transition-colors hover:text-foreground"
                        aria-label="Produkt entfernen"
                      >
                        <X className="size-4" />
                      </button>
                    </div>

                    <div className="mt-auto flex items-end justify-between gap-4">
                      <div className="mt-4 flex items-center gap-2 rounded-full border border-border bg-white px-2 py-2">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-secondary"
                          aria-label="Menge verringern"
                        >
                          <Minus className="size-4" />
                        </button>
                        <span className="w-7 text-center font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-secondary"
                          aria-label="Menge erhöhen"
                        >
                          <Plus className="size-4" />
                        </button>
                      </div>
                      <p className="text-lg font-semibold">
                        {formatPrice(item.product.priceInCents * item.quantity)}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-border px-6 py-6">
            <div className="premium-card rounded-[2rem] p-5">
              <div className="flex items-center justify-between">
                <span className="text-sm uppercase tracking-[0.22em] text-muted-foreground">
                  Gesamt
                </span>
                <span className="text-2xl font-semibold">{formatPrice(totalPrice)}</span>
              </div>
              <Button onClick={() => setShowCheckout(true)} size="lg" className="mt-5 w-full">
                Sicher zur Kasse
              </Button>
              <p className="mt-3 text-center text-xs uppercase tracking-[0.18em] text-muted-foreground">
                Secure checkout powered by Stripe
              </p>
            </div>
          </div>
        )}
      </aside>
    </>
  )
}

'use client'

import { useState } from 'react'
import { useCart } from '@/lib/cart'
import { X, Minus, Plus, ShoppingBag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import dynamic from 'next/dynamic'

const Checkout = dynamic(() => import('./checkout'), { ssr: false })

export function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeFromCart, totalPrice, clearCart } = useCart()
  const [showCheckout, setShowCheckout] = useState(false)

  const formatPrice = (cents: number) => {
    return new Intl.NumberFormat('de-DE', {
      style: 'currency',
      currency: 'EUR',
    }).format(cents / 100)
  }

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
        className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-40 transition-opacity"
        onClick={closeCart}
      />
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-background shadow-2xl z-50 flex flex-col animate-in slide-in-from-right duration-300">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5" />
            <h2 className="text-lg font-medium tracking-tight">Warenkorb</h2>
          </div>
          <button
            onClick={closeCart}
            className="p-2 hover:bg-muted rounded-full transition-colors"
            aria-label="Warenkorb schließen"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-auto p-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
              <ShoppingBag className="w-12 h-12 mb-4 opacity-50" />
              <p>Dein Warenkorb ist leer</p>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map((item) => (
                <div key={item.product.id} className="flex gap-4">
                  <div className="w-20 h-20 bg-muted rounded-xl flex items-center justify-center overflow-hidden">
                    <img
                      src="/images/gutguard-product.png"
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium">{item.product.name}</h3>
                    <p className="text-sm text-muted-foreground">60 Kapseln</p>
                    <div className="flex items-center gap-3 mt-2">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="p-1 hover:bg-muted rounded-full transition-colors"
                        aria-label="Menge verringern"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center font-medium">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="p-1 hover:bg-muted rounded-full transition-colors"
                        aria-label="Menge erhöhen"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="ml-auto text-muted-foreground hover:text-foreground transition-colors"
                        aria-label="Entfernen"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <div className="font-medium">
                    {formatPrice(item.product.priceInCents * item.quantity)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-border p-6 space-y-4">
            <div className="flex items-center justify-between text-lg font-medium">
              <span>Gesamt</span>
              <span>{formatPrice(totalPrice)}</span>
            </div>
            <Button
              onClick={() => setShowCheckout(true)}
              className="w-full h-14 text-base font-medium rounded-full"
            >
              Zur Kasse
            </Button>
            <p className="text-xs text-center text-muted-foreground">
              Sichere Zahlung mit Stripe
            </p>
          </div>
        )}
      </div>
    </>
  )
}

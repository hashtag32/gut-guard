'use client'

import { useCart } from '@/lib/cart'
import { ShoppingBag } from 'lucide-react'

export function Header() {
  const { openCart, totalItems } = useCart()

  return (
    <header className="fixed top-0 left-0 right-0 z-30 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="/" className="text-xl font-semibold tracking-tight">
          GutGuard
        </a>
        <button
          onClick={openCart}
          className="relative p-2 hover:bg-muted rounded-full transition-colors"
          aria-label="Warenkorb öffnen"
        >
          <ShoppingBag className="w-5 h-5" />
          {totalItems > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-foreground text-background text-xs font-medium rounded-full flex items-center justify-center">
              {totalItems}
            </span>
          )}
        </button>
      </div>
    </header>
  )
}

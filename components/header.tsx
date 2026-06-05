'use client'

import { useState } from 'react'
import { Menu, ShoppingBag, X } from 'lucide-react'

import { BrandLogo } from '@/components/brand-logo'
import { Button } from '@/components/ui/button'
import { useCart } from '@/lib/cart'

const navItems = [
  { label: 'Produkt', href: '#produkt' },
  { label: 'Wirkung', href: '#wirkung' },
  { label: 'Vorteile', href: '#vorteile' },
  { label: 'Bewertungen', href: '#bewertungen' },
  { label: 'FAQ', href: '#faq' },
]

export function Header() {
  const { openCart, totalItems } = useCart()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className="site-shell pt-4">
        <div className="premium-card flex items-center justify-between px-4 py-3 sm:px-5">
          <a href="/" className="flex items-center">
            <BrandLogo className="h-8 w-auto sm:h-9" />
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={openCart}
              className="relative"
              aria-label="Warenkorb öffnen"
            >
              <ShoppingBag className="size-5" />
              {totalItems > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[0.65rem] font-semibold text-accent-foreground">
                  {totalItems}
                </span>
              )}
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => setIsMenuOpen((value) => !value)}
              className="lg:hidden"
              aria-label="Navigation öffnen"
            >
              {isMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </Button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="premium-card mt-3 px-5 py-4 lg:hidden">
            <nav className="flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </a>
              ))}
              <Button
                onClick={() => {
                  setIsMenuOpen(false)
                  openCart()
                }}
                className="mt-2 w-full"
              >
                Jetzt bestellen
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

export interface Product {
  id: string
  name: string
  description: string
  priceInCents: number
  images?: string[]
}

export const PRODUCTS: Product[] = [
  {
    id: 'gutguard-60',
    name: 'GutGuard',
    description: 'Premium Oreganoöl-Kapseln - 60 Stück',
    priceInCents: 3990, // €39,90
  },
]

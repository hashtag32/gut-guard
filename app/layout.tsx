import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { CartProvider } from '@/lib/cart'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'GutGuard | Oreganoöl-Kapseln für Proteinshake-Trinker',
  description:
    'Premium Oreganoöl-Kapseln für Menschen, die regelmäßig Proteinshakes trinken. Unterstützt eine angenehme Verdauung. Natürlich. Einfach. Täglich.',
  keywords: ['GutGuard', 'Oreganoöl', 'Proteinshake', 'Verdauung', 'Nahrungsergänzung', 'Fitness'],
  authors: [{ name: 'GutGuard' }],
  openGraph: {
    title: 'GutGuard | Protein rein. Wohlfühlen bleibt.',
    description:
      'Die Oreganoöl-Kapsel für Menschen, die regelmäßig Proteinshakes trinken.',
    type: 'website',
    locale: 'de_DE',
  },
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="de" className={`${inter.variable} bg-background`}>
      <body className="font-sans antialiased">
        <CartProvider>
          {children}
        </CartProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

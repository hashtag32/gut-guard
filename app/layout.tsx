import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Manrope } from 'next/font/google'
import './globals.css'
import { CartProvider } from '@/lib/cart'

const manrope = Manrope({
  variable: '--font-manrope',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://florea.vercel.app'),
  title: {
    default: 'Floréa | Protein rein. Wohlfühlen bleibt.',
    template: '%s | Floréa',
  },
  description:
    'Die Oreganoöl-Kapsel für Menschen, die regelmäßig Proteinshakes trinken. Premium, minimalistisch und für moderne Fitness-Routinen gemacht.',
  keywords: ['Floréa', 'Oreganoöl', 'Nahrungsergänzung', 'Fitness', 'Gesundheit', 'Premium'],
  authors: [{ name: 'Floréa' }],
  manifest: '/manifest.json',
  icons: {
    icon: [
      { url: '/brand/favicon.svg', type: 'image/svg+xml' },
      { url: '/brand/favicon.ico', type: 'image/x-icon' },
    ],
    apple: '/brand/apple-touch-icon.png',
  },
  openGraph: {
    title: 'Protein rein. Wohlfühlen bleibt.',
    description:
      'Premium Oreganoöl-Kapseln für Menschen, die regelmäßig Proteinshakes trinken.',
    type: 'website',
    locale: 'de_DE',
    url: '/',
    siteName: 'Floréa',
    images: [
      {
        url: '/images/florea-collage.png',
        width: 1024,
        height: 1536,
        alt: 'Floréa Premium Brand Visual',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/images/florea-collage.png'],
  },
  category: 'health',
}

export const viewport: Viewport = {
  themeColor: '#f5efe6',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="de" className={`${manrope.variable} bg-background`}>
      <body className="font-sans antialiased">
        <CartProvider>
          {children}
        </CartProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

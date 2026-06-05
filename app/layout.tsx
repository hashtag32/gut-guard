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
  metadataBase: new URL('https://gut-guard-six.vercel.app'),
  title: {
    default: 'GutGuard | Protein rein. Wohlfühlen bleibt.',
    template: '%s | GutGuard',
  },
  description:
    'Die Oreganoöl-Kapsel für Menschen, die regelmäßig Proteinshakes trinken. Premium, minimalistisch und für moderne Fitness-Routinen gemacht.',
  keywords: ['GutGuard', 'Oreganoöl', 'Nahrungsergänzung', 'Fitness', 'Gesundheit', 'Premium'],
  authors: [{ name: 'GutGuard' }],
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
    siteName: 'GutGuard',
    images: [
      {
        url: '/brand/og-image.png',
        width: 1200,
        height: 630,
        alt: 'GutGuard Premium Brand Visual',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/brand/og-image.png'],
  },
  category: 'health',
}

export const viewport: Viewport = {
  themeColor: '#f7f7f4',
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

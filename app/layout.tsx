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
  metadataBase: new URL('https://gut-guard-six.vercel.app'),
  title: 'GutGuard | Premium Oreganoöl-Kapseln',
  description:
    'Premium Oreganoöl-Kapseln für moderne Gesundheit. Minimalistisch, vertrauenswürdig und made for everyday fitness.',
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
    title: 'GutGuard | Premium Oreganoöl-Kapseln',
    description:
      'Minimalistische, vertrauenswürdige Oreganoöl-Kapseln für moderne Gesundheit.',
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
}

export const viewport: Viewport = {
  themeColor: '#111111',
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

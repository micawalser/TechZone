import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import ThemeProvider from '@/components/ThemeProvider'
import ToastContainer from '@/components/Toast'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'TechZone - Electrónica de Vanguardia',
    template: '%s | TechZone',
  },
  description: 'Tu tienda de electrónica con los últimos avances tecnológicos. Productos de calidad premium con envío rápido y garantía total.',
  keywords: ['electrónica', 'tecnología', 'gadgets', 'dispositivos', 'tech', 'innovación'],
  authors: [{ name: 'TechZone' }],
  creator: 'TechZone',
  publisher: 'TechZone',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: '/',
    siteName: 'TechZone',
    title: 'TechZone - Electrónica de Vanguardia',
    description: 'Tu tienda de electrónica con los últimos avances tecnológicos',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'TechZone',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TechZone - Electrónica de Vanguardia',
    description: 'Tu tienda de electrónica con los últimos avances tecnológicos',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: process.env.GOOGLE_VERIFICATION,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className={inter.className}>
        <ThemeProvider>
          <Navbar />
          {children}
          <ToastContainer />
        </ThemeProvider>
      </body>
    </html>
  )
}


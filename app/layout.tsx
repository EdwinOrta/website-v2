import type { Metadata, Viewport } from 'next'
import { DM_Sans, Outfit, Dancing_Script } from 'next/font/google'
import { GoogleAnalytics } from '@next/third-parties/google'

import './globals.css'

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
})

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
})

const dancingScript = Dancing_Script({
  variable: "--font-dancing-script",
  subsets: ["latin"],
});

const SITE_URL = 'https://somoscandelaypicapica.com'
const SITE_NAME = 'Somos Candela y Pica Pica'
const SITE_DESCRIPTION =
  'Aprende a bailar salsa con la mejor comunidad. Clases para todos los niveles en nuestras 2 sucursales.'
const GA_ID = 'G-4WSSTKFS49'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${SITE_NAME} | Escuela de Baile`,
  description: SITE_DESCRIPTION,
  icons: {
    icon: [{ url: '/logo.webp', type: 'image/webp' }],
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    type: 'website',
    locale: 'es_MX',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} | Escuela de Baile`,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Somos Candela y Pica Pica — Escuela de baile de salsa',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} | Escuela de Baile`,
    description: SITE_DESCRIPTION,
    images: ['/og-image.jpg'],
  },
}

export const viewport: Viewport = {
  themeColor: '#006847',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${dmSans.variable} ${outfit.variable} ${dancingScript.variable}`}>
      <body className="font-sans antialiased">
        <GoogleAnalytics gaId={GA_ID} />
        {children}
      </body>
    </html>
  )
}

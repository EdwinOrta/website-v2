import type { Metadata, Viewport } from 'next'
import { Inter, DM_Serif_Display, Kaushan_Script } from 'next/font/google'
import { GoogleAnalytics } from '@next/third-parties/google'

import './globals.css'

// Serif de cartel para titulares, sans limpia para el texto y una
// brocha de rótulo pintado a mano para los acentos.
const body = Inter({
  subsets: ['latin'],
  variable: '--font-body',
})

const accent = DM_Serif_Display({
  subsets: ['latin'],
  variable: '--font-accent',
  weight: '400',
})

const brush = Kaushan_Script({
  subsets: ['latin'],
  variable: '--font-brush',
  weight: '400',
})

const SITE_URL = 'https://somoscandelaypicapica.mx'
const SITE_NAME = 'Somos Candela y Pica Pica'
const SITE_TITLE = `Clases de Salsa en CDMX | ${SITE_NAME}`
const SITE_DESCRIPTION =
  'Aprende a bailar salsa en CDMX desde cero y sin pareja. Clases en Mixcoac y Azcapotzalco, grupos pequeños y ambiente de comunidad. Consulta horarios y precios.'
const GA_ID = 'G-4WSSTKFS49'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: { canonical: '/' },
  robots: { index: true, follow: true, googleBot: { 'max-image-preview': 'large', 'max-snippet': -1 } },
  icons: {
    icon: [
      { url: '/favicon.ico?v=2', sizes: '48x48', type: 'image/x-icon' },
      { url: '/logo.webp?v=2', type: 'image/webp' },
    ],
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    type: 'website',
    locale: 'es_MX',
    siteName: SITE_NAME,
    url: '/',
    title: SITE_TITLE,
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
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ['/og-image.jpg'],
  },
}

export const viewport: Viewport = {
  themeColor: '#d51f30',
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
    <html
      lang="es-MX"
      className={`no-js ${body.variable} ${accent.variable} ${brush.variable}`}
    >
      <body className="font-sans antialiased">
        {/* Quitar "no-js" apenas exista JS: si no se ejecuta (JS bloqueado o
            deshabilitado), el CSS muestra todo el contenido sin animaciones. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.remove('no-js');",
          }}
        />
        <GoogleAnalytics gaId={GA_ID} />
        {children}
      </body>
    </html>
  )
}

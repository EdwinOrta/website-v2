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

const SITE_URL = 'https://somoscandelaypicapica.mx'
const SITE_NAME = 'Somos Candela y Pica Pica'
const SITE_TITLE = `Clases de Salsa en CDMX | ${SITE_NAME}`
const SITE_DESCRIPTION =
  'Aprende a bailar salsa en CDMX. Clases para todos los niveles, con o sin pareja, en Mixcoac y Azcapotzalco.'
const GA_ID = 'G-4WSSTKFS49'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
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
    images: ['/og-image.jpg'],
  },
}

export const viewport: Viewport = {
  themeColor: '#d62e1f',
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
      className={`no-js ${dmSans.variable} ${outfit.variable} ${dancingScript.variable}`}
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

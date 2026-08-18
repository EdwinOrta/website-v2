import type { Metadata, Viewport } from 'next'
import { DM_Sans, Outfit, Dancing_Script } from 'next/font/google'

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

export const metadata: Metadata = {
  title: 'Somos Candela y Pica Pica | Escuela de Baile',
  description: 'Aprende a bailar salsa con la mejor comunidad. Clases para todos los niveles en nuestras 2 sucursales.',
}

export const viewport: Viewport = {
  themeColor: '#2563eb',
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
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}

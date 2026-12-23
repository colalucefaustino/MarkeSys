import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Outfit } from 'next/font/google'
import { Toaster } from '@/components/ui/sonner'
import './globals.css'

const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' })

export const metadata: Metadata = {
  title: 'MarkeSys | Dirección estratégica para pymes',
  description:
    'Ordena los datos de tu empresa, te muestra los caminos posibles y arma un plan para avanzar por el que elijas.',
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#FFFBF5',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={outfit.variable}>
      <body className="antialiased" suppressHydrationWarning>
        {children}
        <Toaster position="top-center" />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

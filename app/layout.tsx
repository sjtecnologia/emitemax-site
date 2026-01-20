import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import WhatsAppButton from '@/components/WhatsAppButton'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://emitemax.com.br'),
  title: {
    default: 'EmiteMax - Emissão de NFe com Inteligência Artificial',
    template: '%s | EmiteMax'
  },
  description: 'Sistema completo para emissão de Notas Fiscais Eletrônicas (NFe, NFSe, NFCe) com sugestão automática de NCM usando Inteligência Artificial. Economize tempo, evite erros e simplifique sua gestão fiscal. Teste grátis por 7 dias!',
  keywords: ['NFe', 'Nota Fiscal Eletrônica', 'emissão NFe', 'NCM', 'inteligência artificial', 'IA', 'gestão fiscal', 'EmiteMax', 'nota fiscal'],
  authors: [{ name: 'EmiteMax' }],
  creator: 'EmiteMax',
  publisher: 'EmiteMax',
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
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://emitemax.com.br',
    siteName: 'EmiteMax',
    title: 'EmiteMax - Emissão de NFe com Inteligência Artificial',
    description: 'Sistema completo para emissão de Notas Fiscais com IA que sugere NCM automaticamente. Teste grátis!',
    images: [{
      url: '/emitemax-logo.png',
      width: 1200,
      height: 630,
      alt: 'EmiteMax - Sistema de Emissão de NFe'
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EmiteMax - Emissão de NFe com IA',
    description: 'Sistema completo para emissão de Notas Fiscais com sugestão automática de NCM usando IA',
    images: ['/emitemax-logo.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/manifest.json',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={inter.className}>
        {children}
        <WhatsAppButton />
      </body>
    </html>
  )
}

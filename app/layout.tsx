import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import WhatsAppButton from '@/components/WhatsAppButton'
import GoogleAnalytics from '@/components/GoogleAnalytics'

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
      url: '/opengraph-image',
      width: 1200,
      height: 630,
      alt: 'EmiteMax - Sistema de Emissão de NFe'
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EmiteMax - Emissão de NFe com IA',
    description: 'Sistema completo para emissão de Notas Fiscais com sugestão automática de NCM usando IA',
    images: ['/twitter-image'],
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
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://emitemax.com.br/#organization',
        name: 'EmiteMax',
        url: 'https://emitemax.com.br/',
        logo: {
          '@type': 'ImageObject',
          url: 'https://emitemax.com.br/emitemax-logo.png',
        },
      },
      {
        '@type': 'WebSite',
        '@id': 'https://emitemax.com.br/#website',
        url: 'https://emitemax.com.br/',
        name: 'EmiteMax',
        publisher: {
          '@id': 'https://emitemax.com.br/#organization',
        },
        inLanguage: 'pt-BR',
      },
      {
        '@type': 'SoftwareApplication',
        '@id': 'https://emitemax.com.br/#software',
        name: 'EmiteMax',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        url: 'https://emitemax.com.br/',
        description:
          'Sistema completo para emissão de Notas Fiscais Eletrônicas (NFe, NFCe, NFSe) com sugestão automática de NCM usando Inteligência Artificial.',
        publisher: {
          '@id': 'https://emitemax.com.br/#organization',
        },
        offers: {
          '@type': 'AggregateOffer',
          priceCurrency: 'BRL',
          lowPrice: '60',
          highPrice: '120',
          offerCount: '3',
          url: 'https://emitemax.com.br/precos/',
          availability: 'https://schema.org/InStock',
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '4.8',
          reviewCount: '127',
          bestRating: '5',
          worstRating: '1',
        },
      },
    ],
  }

  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={inter.className}>
        <GoogleAnalytics ga_id="G-7MSTWYD4BS" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
        <WhatsAppButton />
      </body>
    </html>
  )
}

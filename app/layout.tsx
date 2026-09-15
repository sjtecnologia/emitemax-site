import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import WhatsAppButton from '@/components/WhatsAppButton'
import GoogleAnalytics from '@/components/GoogleAnalytics'
import Metricool from '@/components/Metricool'

const inter = Inter({ subsets: ['latin'], display: 'swap', preload: true })

export const metadata: Metadata = {
  metadataBase: new URL('https://emitemax.com.br'),
  title: {
    default: 'EmiteMax - Emissão de NFe com Inteligência Artificial',
    template: '%s | EmiteMax'
  },
  description: 'Sistema completo para emissão de Notas Fiscais Eletrônicas (NFe e NFCe) com sugestão automática de NCM usando Inteligência Artificial. Economize tempo, evite erros e simplifique sua gestão fiscal. Teste grátis por 7 dias!',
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
        description:
          'Sistema online para emissão de NF-e e NFC-e, controle de estoque e fluxo de caixa, voltado a pequenas empresas, MEI e comércio varejista.',
        logo: {
          '@type': 'ImageObject',
          url: 'https://emitemax.com.br/emitemax-logo.png',
          width: 200,
          height: 60,
        },
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer support',
          availableLanguage: 'Portuguese',
          url: 'https://emitemax.com.br/contato/',
        },
        areaServed: {
          '@type': 'Country',
          name: 'Brazil',
        },
        knowsLanguage: 'pt-BR',
      },
      {
        '@type': 'WebSite',
        '@id': 'https://emitemax.com.br/#website',
        url: 'https://emitemax.com.br/',
        name: 'EmiteMax',
        description:
          'Sistema completo para emissão de Notas Fiscais Eletrônicas com Inteligência Artificial',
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
        applicationSubCategory: 'Fiscal Management Software',
        operatingSystem: 'Web',
        url: 'https://emitemax.com.br/',
        description:
          'Sistema online para emissão de NF-e e NFC-e com estoque, fluxo de caixa e sugestões de NCM e CFOP para revisão do usuário.',
        publisher: {
          '@id': 'https://emitemax.com.br/#organization',
        },
        featureList: [
          'Emissão de NFe (Nota Fiscal Eletrônica, modelo 55)',
          'Emissão de NFCe (Nota Fiscal de Consumidor Eletrônica, modelo 65)',
          'Sugestão automática de NCM por Inteligência Artificial',
          'Cálculo automático de IBS e CBS (LC 214/2025)',
          'Suporte a certificados digitais A1 e A3',
          'Envio automático de XML e DANFE por e-mail',
          'Relatórios e dashboard em tempo real',
          'API de integração com ERP',
          'Multi-empresas e multi-usuários',
          'Armazenamento seguro com backup automático',
        ],
        screenshot: 'https://emitemax.com.br/opengraph-image',
        inLanguage: 'pt-BR',
        offers: {
          '@type': 'AggregateOffer',
          priceCurrency: 'BRL',
          lowPrice: '60',
          highPrice: '300',
          offerCount: '5',
          url: 'https://emitemax.com.br/precos/',
          availability: 'https://schema.org/InStock',
        },
      },
    ],
  }

  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#7c3aed" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={inter.className}>
        <GoogleAnalytics ga_id="G-7MSTWYD4BS" />
        <Metricool />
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

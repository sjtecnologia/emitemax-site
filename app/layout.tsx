import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import WhatsAppButton from '@/components/WhatsAppButton'
import GoogleAnalytics from '@/components/GoogleAnalytics'

const inter = Inter({ subsets: ['latin'], display: 'swap', preload: true })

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
        description:
          'Sistema completo para emissão de Notas Fiscais Eletrônicas com Inteligência Artificial. Especializado em NFe e NFCe, com sugestão automática de NCM e conformidade total com a legislação fiscal brasileira.',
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
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: 'https://emitemax.com.br/?q={search_term_string}',
          },
          'query-input': 'required name=search_term_string',
        },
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
          'Sistema completo para emissão de Notas Fiscais Eletrônicas (NFe e NFCe) com sugestão automática de NCM usando Inteligência Artificial. Conformidade total com a legislação fiscal brasileira, incluindo IBS e CBS (LC 214/2025).',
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
      {
        '@type': 'FAQPage',
        '@id': 'https://emitemax.com.br/#faq',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'O que é o EmiteMax?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'EmiteMax é um sistema completo para emissão de Notas Fiscais Eletrônicas (NFe e NFCe) com Inteligência Artificial que sugere automaticamente o código NCM correto para seus produtos, economizando tempo e evitando erros fiscais.',
            },
          },
          {
            '@type': 'Question',
            name: 'Quais tipos de notas fiscais o EmiteMax emite?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'O EmiteMax emite NFe (Nota Fiscal Eletrônica, modelo 55) e NFCe (Nota Fiscal de Consumidor Eletrônica, modelo 65), com suporte completo para certificados digitais A1 e A3.',
            },
          },
          {
            '@type': 'Question',
            name: 'O EmiteMax está em conformidade com a reforma tributária?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Sim. O EmiteMax está totalmente atualizado com a Lei Complementar 214/2025, incluindo o cálculo automático dos novos tributos IBS (Imposto sobre Bens e Serviços) e CBS (Contribuição sobre Bens e Serviços) para empresas do CRT 3.',
            },
          },
          {
            '@type': 'Question',
            name: 'Qual é o preço do EmiteMax?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Os planos do EmiteMax começam em R$ 60/mês (Pacote Básico com 50 NFe/mês) e vão até R$ 300/mês (Pacote Ilimitado com NFe ilimitadas e 10+ usuários). Todos os planos incluem 7 dias grátis, sem fidelidade.',
            },
          },
          {
            '@type': 'Question',
            name: 'O EmiteMax tem integração com ERP?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Sim. O EmiteMax disponibiliza uma API completa para integração com qualquer ERP ou sistema de gestão empresarial.',
            },
          },
          {
            '@type': 'Question',
            name: 'Como funciona a sugestão de NCM por IA?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'A Inteligência Artificial do EmiteMax foi treinada com a tabela NCM completa e sugere automaticamente o código correto ao cadastrar produtos, reduzindo erros de classificação fiscal e economizando tempo.',
            },
          },
        ],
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

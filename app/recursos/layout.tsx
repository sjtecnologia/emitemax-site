import type { Metadata } from 'next'
import BreadcrumbJsonLd from '@/components/BreadcrumbJsonLd'

export const metadata: Metadata = {
  title: 'Recursos | Funcionalidades Completas para Emissão de NFe',
  description:
    'Conheça todos os recursos do EmiteMax: emissão de NFe em segundos, sugestão automática de NCM por IA, certificado A1/A3, IBS/CBS, multi-empresas, API para ERP, relatórios e suporte especializado.',
  keywords: [
    'recursos emissão NFe',
    'funcionalidades NFe',
    'sugestão NCM automática',
    'certificado digital NFe',
    'API NFe integração ERP',
    'relatórios NFe',
    'multi-empresas NFe',
    'IBS CBS nota fiscal',
    'emissão rápida NFe',
    'NFe na nuvem',
  ],
  alternates: {
    canonical: 'https://emitemax.com.br/recursos/',
    languages: {
      'pt-BR': 'https://emitemax.com.br/recursos/',
      'x-default': 'https://emitemax.com.br/recursos/',
    },
  },
  openGraph: {
    url: 'https://emitemax.com.br/recursos/',
    title: 'Recursos | EmiteMax — Funcionalidades Completas para NFe',
    description:
      'NFe em segundos, IA para NCM, IBS/CBS automático, certificado A1/A3, API para ERP. Conheça tudo que o EmiteMax oferece.',
    images: [{
      url: '/opengraph-image',
      width: 1200,
      height: 630,
      alt: 'EmiteMax Recursos'
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Recursos | EmiteMax',
    description: 'Emissão rápida de NFe, segurança total, IA para NCM, relatórios completos e muito mais',
    images: ['/twitter-image'],
  },
}

export default function RecursosLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Recursos', url: 'https://emitemax.com.br/recursos/' }]} />
      {children}
    </>
  )
}

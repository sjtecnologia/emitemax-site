import type { Metadata } from 'next'
import BreadcrumbJsonLd from '@/components/BreadcrumbJsonLd'

export const metadata: Metadata = {
  title: 'Contato | Fale com o Time EmiteMax',
  description:
    'Entre em contato com o time EmiteMax. Tire dúvidas sobre emissão de NFe/NFCe, integração via API, planos e suporte técnico especializado.',
  keywords: [
    'contato EmiteMax',
    'suporte NFe',
    'falar com EmiteMax',
    'dúvidas emissão NFe',
    'ajuda nota fiscal',
    'suporte técnico NFe',
    'atendimento EmiteMax',
  ],
  alternates: {
    canonical: 'https://emitemax.com.br/contato/',
    languages: {
      'pt-BR': 'https://emitemax.com.br/contato/',
      'x-default': 'https://emitemax.com.br/contato/',
    },
  },
  openGraph: {
    url: 'https://emitemax.com.br/contato/',
    title: 'Contato | EmiteMax — Fale com Nossa Equipe',
    description:
      'Entre em contato com o time EmiteMax. Suporte especializado em emissão de NFe, integração e planos.',
    images: [{
      url: '/opengraph-image',
      width: 1200,
      height: 630,
      alt: 'EmiteMax Contato'
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contato | EmiteMax',
    description: 'Entre em contato com nossa equipe. Suporte rápido e eficiente',
    images: ['/twitter-image'],
  },
}

export default function ContatoLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Contato', url: 'https://emitemax.com.br/contato/' }]} />
      {children}
    </>
  )
}

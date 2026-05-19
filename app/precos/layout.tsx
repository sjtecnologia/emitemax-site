import type { Metadata } from 'next'
import BreadcrumbJsonLd from '@/components/BreadcrumbJsonLd'

export const metadata: Metadata = {
  title: 'Planos e Preços | A partir de R$ 60/mês',
  description:
    'Planos do EmiteMax a partir de R$ 60/mês. Emita NFe e NFCe com IA sem taxas ocultas. 5 planos para todos os tamanhos de empresa — do Básico (50 NFe) ao Ilimitado. Cancele quando quiser.',
  keywords: [
    'preço NFe',
    'planos emissão NFe',
    'assinatura sistema NFe',
    'custo emitir nota fiscal',
    'plano básico NFe',
    'NFe barato',
    'sistema NFe preço',
    'quanto custa emitir NFe',
    'teste grátis NFe',
    'EmiteMax preço',
  ],
  alternates: {
    canonical: 'https://emitemax.com.br/precos/',
    languages: {
      'pt-BR': 'https://emitemax.com.br/precos/',
      'x-default': 'https://emitemax.com.br/precos/',
    },
  },
  openGraph: {
    url: 'https://emitemax.com.br/precos/',
    title: 'Planos e Preços | EmiteMax — A partir de R$ 60/mês',
    description:
      'Emita NFe com IA a partir de R$ 60/mês. 5 planos sem taxas ocultas, 7 dias grátis, cancele quando quiser.',
    images: [{
      url: '/opengraph-image',
      width: 1200,
      height: 630,
      alt: 'EmiteMax Planos e Preços'
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Planos e Preços | EmiteMax',
    description: 'A partir de R$ 60/mês. Teste grátis por 7 dias, cancele quando quiser',
    images: ['/twitter-image'],
  },
}

export default function PrecosLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Planos e Preços', url: 'https://emitemax.com.br/precos/' }]} />
      {children}
    </>
  )
}

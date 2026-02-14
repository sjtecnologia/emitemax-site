import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Planos e Preços',
  description:
    'Veja os planos do EmiteMax e escolha a melhor opção para emitir NFe/NFCe com IA. Teste grátis por 7 dias.',
  keywords: ['preço NFe', 'planos NFe', 'assinatura NFe', 'custo NFe', 'teste grátis NFe', 'pacotes NFe'],
  alternates: {
    canonical: '/precos/',
  },
  openGraph: {
    url: '/precos/',
    title: 'Planos e Preços | EmiteMax',
    description:
      'Veja os planos do EmiteMax e escolha a melhor opção para emitir NFe/NFCe com IA. Teste grátis por 7 dias.',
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
  return children
}

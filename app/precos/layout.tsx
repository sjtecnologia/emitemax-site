import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Planos e Preços',
  description:
    'Veja os planos do EmiteMax e escolha a melhor opção para emitir NFe/NFCe com IA. Teste grátis por 7 dias.',
  alternates: {
    canonical: '/precos/',
  },
  openGraph: {
    url: '/precos/',
    title: 'Planos e Preços | EmiteMax',
    description:
      'Veja os planos do EmiteMax e escolha a melhor opção para emitir NFe/NFCe com IA. Teste grátis por 7 dias.',
  },
}

export default function PrecosLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}

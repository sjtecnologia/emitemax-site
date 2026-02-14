import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Recursos',
  description:
    'Conheça os recursos do EmiteMax para emitir NFe/NFCe com rapidez, segurança e automação — incluindo sugestão de NCM por IA.',
  keywords: ['recursos NFe', 'funcionalidades NFe', 'emissão rápida', 'segurança NFe', 'IA para NCM', 'relatórios NFe', 'multi-empresas'],
  alternates: {
    canonical: '/recursos/',
  },
  openGraph: {
    url: '/recursos/',
    title: 'Recursos | EmiteMax',
    description:
      'Conheça os recursos do EmiteMax para emitir NFe/NFCe com rapidez, segurança e automação — incluindo sugestão de NCM por IA.',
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
  return children
}

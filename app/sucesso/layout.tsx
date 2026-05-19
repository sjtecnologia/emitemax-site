import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Sucesso',
  description: 'Página de confirmação (assinatura/compra).',
  alternates: {
    canonical: 'https://emitemax.com.br/sucesso/',
  },
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
      'max-image-preview': 'none',
      'max-snippet': 0,
      'max-video-preview': 0,
    },
  },
}

export default function SucessoLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}

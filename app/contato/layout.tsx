import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contato',
  description:
    'Fale com o time EmiteMax. Tire dúvidas sobre emissão de NFe/NFCe, integração e planos.',
  keywords: ['contato EmiteMax', 'suporte NFe', 'falar com EmiteMax', 'dúvidas NFe', 'ajuda NFe'],
  alternates: {
    canonical: '/contato/',
  },
  openGraph: {
    url: '/contato/',
    title: 'Contato | EmiteMax',
    description:
      'Fale com o time EmiteMax. Tire dúvidas sobre emissão de NFe/NFCe, integração e planos.',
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
  return children
}

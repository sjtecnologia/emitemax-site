import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contato',
  description:
    'Fale com o time EmiteMax. Tire dúvidas sobre emissão de NFe/NFCe, integração e planos.',
  alternates: {
    canonical: '/contato/',
  },
  openGraph: {
    url: '/contato/',
    title: 'Contato | EmiteMax',
    description:
      'Fale com o time EmiteMax. Tire dúvidas sobre emissão de NFe/NFCe, integração e planos.',
  },
}

export default function ContatoLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}

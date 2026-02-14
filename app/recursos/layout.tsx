import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Recursos',
  description:
    'Conheça os recursos do EmiteMax para emitir NFe/NFCe com rapidez, segurança e automação — incluindo sugestão de NCM por IA.',
  alternates: {
    canonical: '/recursos/',
  },
  openGraph: {
    url: '/recursos/',
    title: 'Recursos | EmiteMax',
    description:
      'Conheça os recursos do EmiteMax para emitir NFe/NFCe com rapidez, segurança e automação — incluindo sugestão de NCM por IA.',
  },
}

export default function RecursosLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}

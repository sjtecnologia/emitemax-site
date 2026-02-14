import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Cadastro',
  description:
    'Crie sua conta no EmiteMax e teste grátis por 7 dias. Emita NFe/NFCe com automações e sugestão de NCM por IA.',
  alternates: {
    canonical: '/cadastro/',
  },
  openGraph: {
    url: '/cadastro/',
    title: 'Cadastro | EmiteMax',
    description:
      'Crie sua conta no EmiteMax e teste grátis por 7 dias. Emita NFe/NFCe com automações e sugestão de NCM por IA.',
  },
}

export default function CadastroLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}

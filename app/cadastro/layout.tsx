import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Criar Conta | Teste Grátis por 7 Dias',
  description:
    'Crie sua conta no EmiteMax e teste grátis por 7 dias. Emita NFe e NFCe com IA que sugere NCM automaticamente. Sem cartão de crédito.',
  alternates: {
    canonical: 'https://emitemax.com.br/cadastro/',
  },
  openGraph: {
    url: 'https://emitemax.com.br/cadastro/',
    title: 'Criar Conta | EmiteMax — Teste Grátis por 7 Dias',
    description:
      'Crie sua conta no EmiteMax e teste grátis por 7 dias. Emita NFe e NFCe com IA que sugere NCM automaticamente.',
  },
}

export default function CadastroLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}

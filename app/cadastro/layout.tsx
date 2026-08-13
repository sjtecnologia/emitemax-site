import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Criar Conta | Teste Grátis por 7 Dias',
  description:
    'Crie sua conta no EmiteMax e use 7 dias grátis. Emita NF-e e NFC-e, controle estoque e caixa e conte com IA para a rotina fiscal. A cobrança começa só depois do período de teste.',
  alternates: {
    canonical: 'https://emitemax.com.br/cadastro/',
  },
  openGraph: {
    url: 'https://emitemax.com.br/cadastro/',
    title: 'Criar Conta | EmiteMax — Teste Grátis por 7 Dias',
    description:
      'Escolha seu plano e use o EmiteMax por 7 dias grátis. A cobrança começa apenas após o período de teste.',
  },
}

export default function CadastroLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}

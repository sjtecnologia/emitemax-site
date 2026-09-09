import type { Metadata } from 'next'
import SeoLandingPage, { SeoLandingConfig } from '@/components/SeoLandingPage'

const url = 'https://emitemax.com.br/sistema-para-comercio-varejista/'
export const metadata: Metadata = {
  title: 'Sistema para pequeno comércio: notas, estoque e caixa',
  description: 'Sistema para comércio varejista com emissão de NF-e e NFC-e, estoque, fluxo de caixa, clientes e recursos de IA. Conheça o EmiteMax.',
  alternates: { canonical: url },
  openGraph: { type: 'website', locale: 'pt_BR', url, title: 'Sistema para pequeno comércio | EmiteMax', description: 'Emissão fiscal, estoque e fluxo de caixa para o comércio varejista.' },
}

const config: SeoLandingConfig = {
  eyebrow: 'Gestão para pequenos negócios',
  title: 'Sistema para pequeno comércio com emissão fiscal, estoque e caixa',
  intro: 'Centralize NF-e, NFC-e, produtos, clientes, movimentações de estoque e fluxo de caixa em uma plataforma voltada à rotina do varejo.',
  url, breadcrumb: 'Sistema para comércio varejista',
  benefitsTitle: 'Menos informações espalhadas na operação',
  benefits: [
    { title: 'Emissão fiscal', text: 'Emita NF-e e NFC-e e mantenha XML, DANFE e histórico acessíveis no sistema.' },
    { title: 'Controle de estoque', text: 'Registre entradas e saídas e consulte o saldo e o histórico de movimentações dos produtos.' },
    { title: 'Fluxo de caixa', text: 'Acompanhe receitas, despesas e saldo registrado para ter uma visão básica do caixa.' },
  ],
  stepsTitle: 'Uma rotina integrada em três partes',
  steps: [
    { title: 'Cadastre', text: 'Organize dados da empresa, clientes e produtos usados nas operações.' },
    { title: 'Movimente', text: 'Emita documentos e registre as movimentações de estoque e caixa.' },
    { title: 'Acompanhe', text: 'Consulte históricos e relatórios para revisar o que aconteceu no período.' },
  ],
  detailTitle: 'Limites atuais apresentados com transparência',
  detailParagraphs: [
    'O EmiteMax oferece emissão fiscal, estoque e fluxo de caixa. Atualmente não possui PDV, controle de vendas separado nem módulo financeiro completo de contas a pagar e receber.',
    'Essa proposta atende melhor empresas que querem reunir a emissão e controles operacionais básicos. Negócios que dependem de frente de caixa completa ou gestão financeira avançada devem considerar esses limites antes de contratar.',
  ],
  faq: [
    { question: 'O EmiteMax tem controle de estoque?', answer: 'Sim. O sistema registra entradas, saídas, saldo e histórico de movimentações.' },
    { question: 'O EmiteMax possui PDV?', answer: 'Não. O EmiteMax emite NFC-e, mas não possui módulo de PDV atualmente.' },
    { question: 'Há contas a pagar e receber?', answer: 'Não como módulo financeiro completo. O sistema oferece fluxo de caixa com registros de receitas, despesas e saldo.' },
    { question: 'Posso administrar mais de uma empresa?', answer: 'Sim. Os recursos multiempresa e multiusuário variam conforme o plano contratado.' },
  ],
}

export default function Page() { return <SeoLandingPage config={config} /> }

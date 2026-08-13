import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Hero from '@/components/home/Hero'
import OverviewGrid from '@/components/home/OverviewGrid'
import FiscalSection from '@/components/home/FiscalSection'
import AiFiscalShowcase from '@/components/home/AiFiscalShowcase'
import FiscalAssistant from '@/components/home/FiscalAssistant'
import StockSection from '@/components/home/StockSection'
import CashFlowSection from '@/components/home/CashFlowSection'
import ClientsReportsSection from '@/components/home/ClientsReportsSection'
import MarketplaceShowcase from '@/components/home/MarketplaceShowcase'
import PlatformSection from '@/components/home/PlatformSection'
import HowItWorks from '@/components/home/HowItWorks'
import Audience from '@/components/home/Audience'
import Faq from '@/components/home/Faq'
import FinalCta from '@/components/home/FinalCta'

import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Sistema de emissão de NF-e, estoque e fluxo de caixa | EmiteMax',
  description:
    'Muito mais que um emissor de notas: emita NF-e e NFC-e, controle estoque e fluxo de caixa e use inteligência artificial para NCM, CFOP e anúncios. Teste 7 dias.',
  keywords: [
    'emissor NF-e',
    'emissor NFC-e',
    'sistema de emissão fiscal',
    'sistema para pequenas empresas',
    'controle de estoque',
    'fluxo de caixa',
    'NCM',
    'CFOP',
    'inteligência artificial fiscal',
    'IBS CBS',
    'EmiteMax',
  ],
  alternates: {
    canonical: 'https://emitemax.com.br/',
    languages: {
      'pt-BR': 'https://emitemax.com.br/',
      'x-default': 'https://emitemax.com.br/',
    },
  },
  openGraph: {
    url: 'https://emitemax.com.br/',
    title: 'EmiteMax — Muito mais que um emissor de notas',
    description:
      'Emita NF-e e NFC-e, controle estoque e fluxo de caixa e use IA para simplificar tarefas fiscais e comerciais.',
    images: [{
      url: '/opengraph-image',
      width: 1200,
      height: 630,
      alt: 'EmiteMax - Sistema de emissão fiscal e gestão com inteligência artificial',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EmiteMax — Muito mais que um emissor de notas',
    description:
      'Emissão fiscal, estoque, fluxo de caixa e inteligência artificial no mesmo sistema.',
    images: ['/twitter-image'],
  },
}

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />

      <main id="conteudo" role="main">
      <Hero />
      <OverviewGrid />
      <FiscalSection />
      <AiFiscalShowcase />
      <FiscalAssistant />
      <StockSection />
      <CashFlowSection />
      <ClientsReportsSection />
      <MarketplaceShowcase />
      <PlatformSection />
      <HowItWorks />
      <Audience />
      <Faq />
      <FinalCta />
      </main>

      <Footer />
    </div>
  )
}

import type { Metadata } from 'next'
import SeoLandingPage, { SeoLandingConfig } from '@/components/SeoLandingPage'

const url = 'https://emitemax.com.br/emissor-nfce/'
export const metadata: Metadata = {
  title: 'Emissor de NFC-e online para comércio varejista',
  description: 'Emita NFC-e modelo 65 no varejo e acompanhe produtos, estoque e caixa no EmiteMax. Sistema online para pequenos comércios.',
  alternates: { canonical: url },
  openGraph: { type: 'website', locale: 'pt_BR', url, title: 'Emissor de NFC-e para varejo | EmiteMax', description: 'NFC-e, estoque e fluxo de caixa para a rotina do pequeno comércio.' },
}

const config: SeoLandingConfig = {
  eyebrow: 'Nota Fiscal de Consumidor Eletrônica modelo 65',
  title: 'Emissor de NFC-e online para comércio varejista',
  intro: 'Emita a nota do consumidor e mantenha produtos, movimentações de estoque e fluxo de caixa organizados no mesmo sistema.',
  url, breadcrumb: 'Emissor de NFC-e',
  benefitsTitle: 'Recursos para a rotina do pequeno varejo',
  benefits: [
    { title: 'Emissão de NFC-e', text: 'Registre a venda ao consumidor e transmita a NFC-e modelo 65 para a autorização estadual.' },
    { title: 'Cadastro de produtos', text: 'Reutilize produtos e informações fiscais para diminuir digitação repetida nas próximas operações.' },
    { title: 'Estoque e caixa', text: 'Consulte movimentações de produtos e registros de entradas e saídas financeiras no sistema.' },
  ],
  stepsTitle: 'Da configuração ao acompanhamento',
  steps: [
    { title: 'Configure o estabelecimento', text: 'Cadastre dados fiscais, certificado e parâmetros exigidos para NFC-e no seu estado.' },
    { title: 'Registre os itens', text: 'Selecione os produtos vendidos e confira quantidades, valores e tributação.' },
    { title: 'Emita e consulte', text: 'Transmita a NFC-e e mantenha o documento disponível no histórico da empresa.' },
  ],
  detailTitle: 'NFC-e não é NF-e nem NFS-e',
  detailParagraphs: [
    'A NFC-e modelo 65 documenta vendas presenciais ou entregas ao consumidor final nas situações autorizadas pela legislação estadual. A NF-e modelo 55 atende outras operações com mercadorias. Já a NFS-e registra serviços.',
    'Regras, credenciamento e contingência variam conforme o estado. Antes de iniciar, confirme com seu contador quais documentos e configurações se aplicam ao estabelecimento.',
  ],
  faq: [
    { question: 'O EmiteMax emite NFC-e modelo 65?', answer: 'Sim. A emissão de NFC-e modelo 65 está disponível.' },
    { question: 'O sistema possui PDV?', answer: 'Não. O EmiteMax emite NFC-e, mas atualmente não oferece um módulo de PDV.' },
    { question: 'Funciona em qualquer estado?', answer: 'A disponibilidade depende das regras, do credenciamento e dos requisitos técnicos da Secretaria da Fazenda de cada estado.' },
    { question: 'NFC-e serve para prestação de serviços?', answer: 'Não. Serviços são documentados por NFS-e conforme as regras aplicáveis. A NFS-e está em homologação no EmiteMax.' },
  ],
}

export default function Page() { return <SeoLandingPage config={config} /> }

import type { Metadata } from 'next'
import SeoLandingPage, { SeoLandingConfig } from '@/components/SeoLandingPage'

const url = 'https://emitemax.com.br/emissor-nfe/'
export const metadata: Metadata = {
  title: 'Emissor de NF-e online para pequenas empresas',
  description: 'Emita NF-e modelo 55 online, gerencie produtos e estoque e receba sugestões de NCM e CFOP para revisar. Teste o EmiteMax por 7 dias.',
  alternates: { canonical: url },
  openGraph: { type: 'website', locale: 'pt_BR', url, title: 'Emissor de NF-e online | EmiteMax', description: 'Emissão de NF-e, estoque, caixa e apoio fiscal com IA para pequenas empresas.' },
}

const config: SeoLandingConfig = {
  eyebrow: 'Nota Fiscal Eletrônica modelo 55',
  title: 'Emissor de NF-e online para pequenas empresas',
  intro: 'Prepare, transmita e acompanhe suas NF-e em um sistema online que também organiza produtos, clientes, estoque e fluxo de caixa.',
  url, breadcrumb: 'Emissor de NF-e',
  benefitsTitle: 'Emissão fiscal ligada à operação da empresa',
  benefits: [
    { title: 'NF-e em um fluxo organizado', text: 'Cadastre a operação, revise os dados e transmita a nota para a SEFAZ sem depender de programas instalados.' },
    { title: 'NCM e CFOP com apoio de IA', text: 'Receba sugestões para reduzir trabalho manual. A classificação e a tributação continuam sujeitas à revisão do usuário ou contador.' },
    { title: 'Produtos e estoque conectados', text: 'Acompanhe entradas, saídas e histórico de movimentações junto aos cadastros utilizados na emissão.' },
  ],
  stepsTitle: 'Como emitir NF-e no EmiteMax',
  steps: [
    { title: 'Configure a empresa', text: 'Informe os dados fiscais e vincule um certificado digital válido.' },
    { title: 'Cadastre a operação', text: 'Selecione cliente e produtos, confira CFOP, NCM, impostos e valores.' },
    { title: 'Revise e transmita', text: 'Envie a NF-e e acompanhe autorização, XML e DANFE no histórico.' },
  ],
  detailTitle: 'Para quem vende produtos e precisa emitir NF-e',
  detailParagraphs: [
    'A NF-e modelo 55 é usada em operações com mercadorias, inclusive vendas entre empresas e várias operações interestaduais. A configuração correta depende do regime tributário, da finalidade da operação e dos produtos.',
    'O EmiteMax apoia o preenchimento e mantém as informações operacionais reunidas. As sugestões de inteligência artificial não substituem a validação tributária do usuário ou do profissional contábil.',
  ],
  faq: [
    { question: 'O EmiteMax emite NF-e modelo 55?', answer: 'Sim. A emissão de NF-e modelo 55 está disponível no EmiteMax.' },
    { question: 'Preciso de certificado digital?', answer: 'Sim. A emissão exige certificado digital válido e configuração fiscal compatível com a empresa.' },
    { question: 'A sugestão de NCM é automática?', answer: 'O sistema sugere um NCM provável com base na descrição do produto. O usuário deve revisar a classificação antes de emitir.' },
    { question: 'Posso controlar o estoque junto com a NF-e?', answer: 'Sim. O EmiteMax possui cadastro de produtos, movimentações e histórico de estoque.' },
  ],
}

export default function Page() { return <SeoLandingPage config={config} /> }

import type { Metadata } from 'next'
import SeoLandingPage, { SeoLandingConfig } from '@/components/SeoLandingPage'

const url = 'https://emitemax.com.br/emissor-nota-fiscal-mei/'
export const metadata: Metadata = {
  title: 'Emissor de nota fiscal para MEI: NF-e e NFC-e',
  description: 'Sistema online para MEI que vende produtos e precisa emitir NF-e ou NFC-e, controlar estoque e organizar o caixa. Teste por 7 dias.',
  alternates: { canonical: url },
  openGraph: { type: 'website', locale: 'pt_BR', url, title: 'Emissor de nota fiscal para MEI | EmiteMax', description: 'NF-e, NFC-e, estoque e fluxo de caixa para MEI que vende produtos.' },
}

const config: SeoLandingConfig = {
  eyebrow: 'Emissão fiscal para microempreendedor',
  title: 'Emissor de nota fiscal para MEI que vende produtos',
  intro: 'Use o EmiteMax para emitir NF-e e NFC-e e organizar produtos, estoque, clientes e caixa. Para prestação de serviços, a NFS-e ainda está em homologação.',
  url, breadcrumb: 'Emissor de nota fiscal para MEI',
  benefitsTitle: 'O que o MEI encontra no EmiteMax',
  benefits: [
    { title: 'NF-e e NFC-e', text: 'Emissão de documentos para operações com produtos, conforme a atividade e as regras aplicáveis ao negócio.' },
    { title: 'Rotina mais organizada', text: 'Cadastros de clientes e produtos ficam disponíveis para uso nas próximas operações.' },
    { title: 'Visão de estoque e caixa', text: 'Acompanhe movimentações e registros financeiros básicos sem planilhas separadas.' },
  ],
  stepsTitle: 'Antes da primeira emissão',
  steps: [
    { title: 'Confirme o documento', text: 'Valide com seu contador se a operação exige NF-e, NFC-e ou NFS-e.' },
    { title: 'Faça a configuração fiscal', text: 'Informe os dados da empresa e os parâmetros exigidos para o documento escolhido.' },
    { title: 'Revise cada operação', text: 'Confira destinatário, produtos, valores e tributação antes da transmissão.' },
  ],
  detailTitle: 'Nem todo MEI precisa do mesmo tipo de nota',
  detailParagraphs: [
    'Quem vende mercadorias pode precisar de NF-e ou NFC-e conforme a operação e a legislação estadual. Quem presta serviços utiliza NFS-e e segue o padrão aplicável à atividade.',
    'O EmiteMax oferece NF-e e NFC-e. A NFS-e está em processo de homologação e ainda não foi liberada. Essa distinção evita contratar o sistema para uma necessidade que ele ainda não atende.',
  ],
  faq: [
    { question: 'MEI pode usar o EmiteMax?', answer: 'Sim, principalmente o MEI que vende produtos e precisa emitir NF-e ou NFC-e. É necessário verificar as regras aplicáveis à atividade.' },
    { question: 'O EmiteMax já emite NFS-e para MEI?', answer: 'Não. A NFS-e permanece em processo de homologação.' },
    { question: 'MEI precisa emitir nota para toda venda?', answer: 'A obrigação varia conforme o cliente, a operação e as normas vigentes. Confirme a situação com seu contador ou nos canais oficiais.' },
    { question: 'O sistema substitui o contador?', answer: 'Não. O sistema apoia a operação; enquadramento e decisões tributárias devem ser validados por profissional habilitado.' },
  ],
}

export default function Page() { return <SeoLandingPage config={config} /> }

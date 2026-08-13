/**
 * Matriz de funcionalidades do EmiteMax conforme informado pela equipe do produto.
 *
 * REGRA: nada entra no site sem estar aqui com status 'disponivel'.
 * Itens em homologacao precisam exibir o selo correspondente.
 */

export type FeatureStatus = 'disponivel' | 'homologacao'

export type Feature = {
  id: string
  title: string
  description: string
  status: FeatureStatus
}

export const statusLabel: Record<FeatureStatus, string> = {
  disponivel: 'Disponível',
  homologacao: 'Em homologação',
}

export const fiscalFeatures: Feature[] = [
  {
    id: 'nfe',
    title: 'NF-e (modelo 55)',
    description: 'Emita notas fiscais eletrônicas para suas vendas e operações entre empresas.',
    status: 'disponivel',
  },
  {
    id: 'nfce',
    title: 'NFC-e (modelo 65)',
    description: 'Emita a nota de consumidor direto no balcão, sem depender de terceiros.',
    status: 'disponivel',
  },
  {
    id: 'nfse',
    title: 'NFS-e',
    description: 'Nota fiscal de serviço em fase de homologação, ainda não liberada para uso.',
    status: 'homologacao',
  },
  {
    id: 'ncm',
    title: 'Sugestão de NCM com IA',
    description: 'A inteligência artificial indica o código provável do produto para você revisar.',
    status: 'disponivel',
  },
  {
    id: 'cfop',
    title: 'Sugestão de CFOP',
    description: 'Receba a sugestão do código de operação conforme o tipo de movimentação.',
    status: 'disponivel',
  },
  {
    id: 'ibs-cbs',
    title: 'Cálculo de IBS e CBS',
    description: 'Os novos tributos da LC 214/2025 calculados na emissão para CRT 3.',
    status: 'disponivel',
  },
  {
    id: 'assistente',
    title: 'Assistente fiscal com IA',
    description: 'Tire dúvidas sobre termos e campos fiscais durante o preenchimento.',
    status: 'disponivel',
  },
]

export const managementFeatures: Feature[] = [
  {
    id: 'estoque',
    title: 'Estoque',
    description: 'Produtos, entradas, saídas, saldo e histórico de movimentações em um só lugar.',
    status: 'disponivel',
  },
  {
    id: 'caixa',
    title: 'Fluxo de caixa',
    description: 'Acompanhe entradas, saídas e saldo para saber como está o caixa da empresa.',
    status: 'disponivel',
  },
  {
    id: 'clientes',
    title: 'Clientes',
    description: 'Cadastro organizado e vinculado às operações que você registra no sistema.',
    status: 'disponivel',
  },
  {
    id: 'relatorios',
    title: 'Relatórios',
    description: 'Consulte o que foi emitido, movimentado e registrado no período.',
    status: 'disponivel',
  },
]

export const platformFeatures: Feature[] = [
  {
    id: 'multiempresa',
    title: 'Multiempresa',
    description: 'Administre mais de um CNPJ sem trocar de sistema ou refazer login.',
    status: 'disponivel',
  },
  {
    id: 'multiusuario',
    title: 'Multiusuário',
    description: 'Sua equipe trabalha no mesmo sistema, cada pessoa com seu próprio acesso.',
    status: 'disponivel',
  },
  {
    id: 'api',
    title: 'API de integração',
    description: 'Conecte o EmiteMax ao ERP, e-commerce ou sistema que sua empresa já usa.',
    status: 'disponivel',
  },
]

export const commercialAiFeatures: Feature[] = [
  {
    id: 'mercado-livre',
    title: 'Anúncios para Mercado Livre',
    description: 'Informe o produto e receba o texto do anúncio pronto para publicar.',
    status: 'disponivel',
  },
  {
    id: 'shopee',
    title: 'Anúncios para Shopee',
    description: 'Gere o texto adaptado ao formato da sua loja no marketplace.',
    status: 'disponivel',
  },
  {
    id: 'redes-sociais',
    title: 'Posts para Instagram e Facebook',
    description: 'Monte o texto da publicação para divulgar seus produtos nas redes.',
    status: 'disponivel',
  },
  {
    id: 'whatsapp',
    title: 'Mensagens para WhatsApp',
    description: 'Crie mensagens para enviar aos clientes sem escrever tudo do zero.',
    status: 'disponivel',
  },
]

/** Cards da visao geral logo abaixo do hero. */
export const overviewItems = [
  { icon: 'FileText', title: 'Emissão fiscal', description: 'NF-e e NFC-e com apoio de IA.' },
  { icon: 'Package', title: 'Estoque', description: 'Entradas, saídas e saldo sob controle.' },
  { icon: 'Wallet', title: 'Fluxo de caixa', description: 'Acompanhe o dinheiro que entra e sai.' },
  { icon: 'Sparkles', title: 'Inteligência artificial', description: 'Apoio fiscal e comercial.' },
  { icon: 'Users', title: 'Clientes', description: 'Cadastro ligado às suas operações.' },
  { icon: 'BarChart3', title: 'Relatórios', description: 'Consulte o que foi registrado.' },
  { icon: 'Plug', title: 'API', description: 'Integre com os sistemas que você já usa.' },
  { icon: 'Building2', title: 'Multiempresa', description: 'Mais de um CNPJ no mesmo lugar.' },
  { icon: 'UserPlus', title: 'Multiusuário', description: 'Acesso para toda a equipe.' },
] as const

export const trial = {
  days: 7,
  ctaLabel: 'Começar grátis',
  microcopy: '7 dias grátis • Cancele quando quiser',
} as const

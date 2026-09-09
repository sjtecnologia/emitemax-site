/**
 * Fonte unica de verdade para navegacao, contato e copy compartilhada.
 * Alterar aqui reflete em Header, Footer e paginas — evita divergencia de texto.
 */

export const site = {
  name: 'EmiteMax',
  url: 'https://emitemax.com.br',
  appUrl: 'https://app.emitemax.com.br',
  loginUrl: 'https://api.emitemax.com.br/auth/login',
} as const

export const contact = {
  email: 'contato@emitemax.com.br',
  supportEmail: 'suporte@emitemax.com.br',
  whatsappNumber: '5517997526150',
  whatsappDisplay: '(17) 99752-6150',
  whatsappUrl:
    'https://wa.me/5517997526150?text=Ol%C3%A1!%20Gostaria%20de%20saber%20mais%20sobre%20o%20EmiteMax.',
  /** Horario oficial de atendimento — nao usar "24/7" em nenhuma pagina. */
  supportHours: 'Segunda a sexta, das 8h às 17h',
  supportHoursShort: 'Seg a sex, 8h às 17h',
} as const

export const cta = {
  primary: { label: 'Começar agora', href: '/precos' },
  secondary: { label: 'Conhecer o EmiteMax', href: '/recursos' },
  login: { label: 'Entrar', href: site.loginUrl },
} as const

/**
 * Variantes de headline preparadas para teste A/B futuro.
 * Trocar `activeHeadline` altera o hero sem mexer no componente.
 */
export const headlines = {
  a: {
    title: 'Seu negócio em piloto inteligente',
    subtitle:
      'Emita suas notas fiscais com apoio de inteligência artificial e mantenha a rotina fiscal da sua empresa organizada em um só lugar.',
  },
  b: {
    title: 'Seu sistema sabe o que aconteceu. O EmiteMax ajuda você a entender o que fazer.',
    subtitle:
      'Emissão fiscal sem complicação, com inteligência artificial que sugere o NCM e reduz o retrabalho da sua equipe.',
  },
} as const

export type HeadlineVariant = keyof typeof headlines

export const activeHeadline: HeadlineVariant = 'a'

export const mainNav = [
  { label: 'Produto', href: '/#produto' },
  { label: 'Recursos', href: '/recursos' },
  { label: 'Planos', href: '/precos' },
  { label: 'Para quem é', href: '/#para-quem' },
  { label: 'FAQ', href: '/#faq' },
] as const

export const footerNav = {
  produto: {
    title: 'Produto',
    links: [
      { label: 'Emissão fiscal', href: '/#fiscal' },
      { label: 'Gestão', href: '/#gestao' },
      { label: 'Inteligência artificial', href: '/#ia' },
      { label: 'Recursos', href: '/recursos' },
      { label: 'Planos', href: '/precos' },
      { label: 'Emissor de NF-e', href: '/emissor-nfe' },
      { label: 'Emissor de NFC-e', href: '/emissor-nfce' },
    ],
  },
  empresa: {
    title: 'Empresa',
    links: [
      { label: 'Sobre', href: '/sobre' },
      { label: 'Contato', href: '/contato' },
    ],
  },
  solucoes: {
    title: 'Soluções',
    links: [
      { label: 'Emissor para MEI', href: '/emissor-nota-fiscal-mei' },
      { label: 'Sistema para varejo', href: '/sistema-para-comercio-varejista' },
    ],
  },
  suporte: {
    title: 'Suporte',
    links: [
      { label: 'Abrir chamado', href: '/tickets' },
      { label: 'Perguntas frequentes', href: '/#faq' },
      { label: 'Falar no WhatsApp', href: contact.whatsappUrl, external: true },
    ],
  },
  legal: {
    title: 'Legal',
    links: [
      { label: 'Termos de Uso', href: '/termos' },
      { label: 'Política de Privacidade', href: '/privacidade' },
    ],
  },
} as const

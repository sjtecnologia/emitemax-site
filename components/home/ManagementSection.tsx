import { Package, Wallet, Users, BarChart3, Building2, Plug } from 'lucide-react'
import { Section } from '@/components/ui/Section'

const areas = [
  {
    icon: Package,
    title: 'Estoque e produtos',
    text: 'Cadastro de produtos, entradas, saídas, saldo e histórico de movimentações.',
  },
  {
    icon: Wallet,
    title: 'Fluxo de caixa',
    text: 'Entradas, saídas e saldo do período, para acompanhar o dinheiro da empresa.',
  },
  {
    icon: Users,
    title: 'Clientes',
    text: 'Cadastro organizado e reaproveitado nas operações que você registra.',
  },
  {
    icon: BarChart3,
    title: 'Relatórios',
    text: 'Consulte o que foi emitido, movimentado e registrado em cada período.',
  },
  {
    icon: Building2,
    title: 'Multiempresa e multiusuário',
    text: 'Mais de um CNPJ e acesso para a equipe, conforme o plano contratado.',
  },
  {
    icon: Plug,
    title: 'API de integração',
    text: 'Conecte o EmiteMax ao ERP, e-commerce ou sistema que sua empresa já usa.',
  },
]

export default function ManagementSection() {
  return (
    <Section id="gestao" aria-labelledby="gestao-titulo" className="bg-white">
      <div className="max-w-2xl">
        <p className="mb-4 text-sm font-medium text-brand-600">Gestão</p>
        <h2
          id="gestao-titulo"
          className="text-3xl font-semibold tracking-tight text-ink-900 md:text-[2.5rem] md:leading-[1.15] text-balance"
        >
          Sua empresa além da emissão fiscal
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-ink-600">
          O que você registra na emissão conversa com o resto da operação, sem planilhas
          paralelas e sem digitar a mesma informação duas vezes.
        </p>
      </div>

      <ul className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {areas.map((area) => (
          <li key={area.title}>
            <area.icon className="h-6 w-6 text-brand-600" aria-hidden="true" />
            <h3 className="mt-4 text-lg font-semibold text-ink-900">{area.title}</h3>
            <p className="mt-2 leading-relaxed text-ink-600">{area.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

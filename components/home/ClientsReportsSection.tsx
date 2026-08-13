import { Users, BarChart3 } from 'lucide-react'
import { Section, SectionHeading } from '@/components/ui/Section'

export default function ClientsReportsSection() {
  return (
    <Section id="clientes-relatorios" aria-labelledby="clientes-titulo" className="bg-white">
      <SectionHeading
        id="clientes-titulo"
        eyebrow="Clientes e relatórios"
        title="Seus clientes organizados e seus dados no lugar certo"
        description="O que você registra no dia a dia vira consulta rápida quando precisa conferir alguma coisa."
      />

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <article className="reveal rounded-panel border border-ink-200 bg-ink-50/60 p-8">
          <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-white text-brand-600 shadow-card">
            <Users className="h-5 w-5" aria-hidden="true" />
          </span>
          <h3 className="text-xl font-semibold text-ink-900">Tenha seus clientes organizados</h3>
          <p className="mt-2 leading-relaxed text-ink-600">
            Cadastre seus clientes uma vez e use essas informações nas operações que registrar
            no sistema, sem redigitar dados a cada emissão.
          </p>
          <ul className="mt-5 space-y-2 text-sm text-ink-700">
            <li>Cadastro completo de clientes</li>
            <li>Dados reaproveitados nas operações</li>
            <li>Consulta rápida quando precisar</li>
          </ul>
        </article>

        <article className="reveal rounded-panel border border-ink-200 bg-ink-50/60 p-8">
          <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-white text-brand-600 shadow-card">
            <BarChart3 className="h-5 w-5" aria-hidden="true" />
          </span>
          <h3 className="text-xl font-semibold text-ink-900">Transforme seus dados em informação</h3>
          <p className="mt-2 leading-relaxed text-ink-600">
            Consulte o que foi emitido, movimentado e registrado no período para conferir a
            operação sem refazer contas.
          </p>
          <ul className="mt-5 space-y-2 text-sm text-ink-700">
            <li>Relatórios de emissão</li>
            <li>Relatórios de estoque</li>
            <li>Relatórios de fluxo de caixa</li>
          </ul>
        </article>
      </div>
    </Section>
  )
}

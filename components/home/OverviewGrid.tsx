import {
  FileText,
  Package,
  Wallet,
  Sparkles,
  Users,
  BarChart3,
  Plug,
  Building2,
  UserPlus,
} from 'lucide-react'
import { Section, SectionHeading } from '@/components/ui/Section'
import { overviewItems } from '@/lib/home-content'

const icons = {
  FileText,
  Package,
  Wallet,
  Sparkles,
  Users,
  BarChart3,
  Plug,
  Building2,
  UserPlus,
} as const

export default function OverviewGrid() {
  return (
    <Section id="visao-geral" aria-labelledby="visao-geral-titulo" className="bg-ink-50">
      <SectionHeading
        id="visao-geral-titulo"
        eyebrow="Visão geral"
        title="Tudo o que você precisa para cuidar melhor da operação da sua empresa"
        description="A emissão fiscal é só o começo. O EmiteMax reúne no mesmo lugar o que você usa todo dia."
      />

      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {overviewItems.map((item) => {
          const Icon = icons[item.icon]
          return (
            <li
              key={item.title}
              className="reveal flex items-start gap-4 rounded-card border border-ink-200 bg-white p-5 shadow-card transition-shadow duration-200 hover:shadow-card-hover"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-semibold text-ink-900">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-600">{item.description}</p>
              </div>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}

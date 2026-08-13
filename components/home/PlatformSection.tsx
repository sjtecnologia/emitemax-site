import { Building2, UserPlus, Plug } from 'lucide-react'
import { Section, SectionHeading } from '@/components/ui/Section'
import { platformFeatures } from '@/lib/home-content'

const icons = {
  multiempresa: Building2,
  multiusuario: UserPlus,
  api: Plug,
} as const

export default function PlatformSection() {
  return (
    <Section id="plataforma" aria-labelledby="plataforma-titulo" className="bg-white">
      <SectionHeading
        id="plataforma-titulo"
        eyebrow="Plataforma"
        title="Uma estrutura que acompanha o crescimento da sua empresa"
        description="Mais de um CNPJ, mais gente na equipe e integração com os sistemas que você já usa."
      />

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {platformFeatures.map((feature) => {
          const Icon = icons[feature.id as keyof typeof icons]
          return (
            <article
              key={feature.id}
              className="reveal rounded-panel border border-ink-200 bg-ink-50/60 p-8"
            >
              <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-white text-brand-600 shadow-card">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="text-xl font-semibold text-ink-900">{feature.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-600">{feature.description}</p>
            </article>
          )
        })}
      </div>

      <p className="mt-8 text-center text-sm text-ink-500">
        Os limites de empresas e usuários seguem o plano contratado.
      </p>
    </Section>
  )
}

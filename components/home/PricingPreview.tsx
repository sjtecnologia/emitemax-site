'use client'

import { ArrowRight, Check } from 'lucide-react'
import { Section, SectionHeading } from '@/components/ui/Section'
import Button from '@/components/ui/Button'
import { trackCtaClick } from '@/lib/analytics'
import { cn } from '@/lib/utils'

// Resumo dos planos publicados em /precos. Valores e limites devem espelhar aquela pagina.
const plans = [
  { name: 'Básico', price: 60, limit: '50 NF-e/mês', seats: '1 usuário · 1 empresa' },
  { name: 'Intermediário', price: 70, limit: '100 NF-e/mês', seats: '2 usuários · 2 empresas' },
  { name: 'Profissional', price: 80, limit: '250 NF-e/mês', seats: '3 usuários · 3 empresas', highlight: true },
  { name: 'Empresarial', price: 140, limit: '500 NF-e/mês', seats: '5 usuários · 5 empresas' },
  { name: 'Ilimitado', price: 300, limit: 'NF-e ilimitadas', seats: '10+ usuários · empresas ilimitadas' },
]

const included = ['NF-e e NFC-e', 'Sugestão de NCM com IA', 'Cálculo de IBS/CBS', 'Suporte online']

export default function PricingPreview() {
  return (
    <Section id="planos" aria-labelledby="planos-titulo" className="border-t border-ink-200 bg-white">
      <SectionHeading
        id="planos-titulo"
        title="Planos a partir de R$ 60 por mês"
        description="Escolha pelo volume de notas da sua empresa. Todos os planos incluem os mesmos recursos."
      />

      <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {plans.map((plan) => (
          <li
            key={plan.name}
            className={cn(
              'rounded-lg border p-6',
              plan.highlight ? 'border-brand-600 bg-brand-50/40' : 'border-ink-200 bg-white'
            )}
          >
            <h3 className="font-semibold text-ink-900">{plan.name}</h3>
            <p className="mt-4 flex items-baseline gap-1">
              <span className="text-sm text-ink-500">R$</span>
              <span className="text-3xl font-semibold tabular-nums text-ink-900">{plan.price}</span>
              <span className="text-sm text-ink-500">/mês</span>
            </p>
            <p className="mt-4 text-sm font-medium text-ink-800">{plan.limit}</p>
            <p className="mt-1 text-sm leading-relaxed text-ink-500">{plan.seats}</p>
          </li>
        ))}
      </ul>

      <div className="mt-10 flex flex-col items-center gap-6 border-t border-ink-200 pt-10">
        <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3">
          {included.map((item) => (
            <li key={item} className="flex items-center gap-2 text-sm text-ink-700">
              <Check className="h-4 w-4 text-brand-600" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>

        <Button
          href="/precos"
          size="lg"
          onClick={() => trackCtaClick('Ver planos e assinar', 'pricing_preview')}
        >
          Ver planos e assinar
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>

        <p className="text-sm text-ink-500">
          Notas acima do limite do plano custam R$ 2,00 por nota adicional.
        </p>
      </div>
    </Section>
  )
}

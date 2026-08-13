'use client'

import { useState } from 'react'
import { Section } from '@/components/ui/Section'
import Screenshot from '@/components/ui/Screenshot'
import { cn } from '@/lib/utils'

const views = [
  {
    id: 'emissao-nfe',
    label: 'Emissão',
    alt: 'Tela de emissão de NF-e do EmiteMax, com dados do destinatário, produtos e totais da nota',
  },
  {
    id: 'estoque',
    label: 'Estoque',
    alt: 'Tela de controle de estoque do EmiteMax, com produtos, saldo e movimentações',
  },
  {
    id: 'fluxo-de-caixa',
    label: 'Fluxo de caixa',
    alt: 'Tela de fluxo de caixa do EmiteMax, com entradas, saídas e saldo do período',
  },
  {
    id: 'assistente-fiscal',
    label: 'Assistente fiscal',
    alt: 'Assistente fiscal do EmiteMax respondendo dúvidas sobre a rotina de emissão',
  },
] as const

export default function ProductTour() {
  const [active, setActive] = useState<(typeof views)[number]['id']>('emissao-nfe')
  const current = views.find((view) => view.id === active) ?? views[0]

  return (
    <Section id="produto" aria-labelledby="produto-titulo" className="bg-white">
      <div className="max-w-2xl">
        <h2
          id="produto-titulo"
          className="text-3xl font-semibold tracking-tight text-ink-900 md:text-[2.5rem] md:leading-[1.15] text-balance"
        >
          Conheça o EmiteMax por dentro
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-ink-600">
          Uma visão completa da sua operação em um único lugar.
        </p>
      </div>

      <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Telas do sistema">
        {views.map((view) => (
          <button
            key={view.id}
            role="tab"
            type="button"
            aria-selected={active === view.id}
            aria-controls={`painel-${view.id}`}
            id={`aba-${view.id}`}
            onClick={() => setActive(view.id)}
            className={cn(
              'min-h-[44px] rounded-md px-4 py-2.5 text-sm font-medium transition-colors',
              active === view.id
                ? 'bg-ink-900 text-white'
                : 'border border-ink-300 bg-white text-ink-700 hover:border-ink-400 hover:bg-ink-50'
            )}
          >
            {view.label}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`painel-${current.id}`}
        aria-labelledby={`aba-${current.id}`}
        className="mt-6"
      >
        <Screenshot
          key={current.id}
          name={current.id}
          alt={current.alt}
          sizes="(max-width: 1152px) 100vw, 1152px"
        />
      </div>
    </Section>
  )
}

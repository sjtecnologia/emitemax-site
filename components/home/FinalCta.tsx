'use client'

import { ArrowRight } from 'lucide-react'
import { Section } from '@/components/ui/Section'
import Button from '@/components/ui/Button'
import { trackCtaClick } from '@/lib/analytics'
import { trial } from '@/lib/home-content'

export default function FinalCta() {
  return (
    <Section aria-labelledby="cta-final-titulo" className="bg-ink-900">
      <div className="mx-auto max-w-2xl text-center">
        <h2
          id="cta-final-titulo"
          className="text-3xl font-semibold tracking-tight text-white md:text-[2.5rem] md:leading-[1.15] text-balance"
        >
          Simplifique a rotina da sua empresa
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-ink-300">
          Tenha emissão fiscal, gestão e inteligência em um único sistema.
        </p>

        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Button
            href="/precos"
            size="lg"
            className="bg-white text-ink-900 hover:bg-ink-100"
            onClick={() => trackCtaClick('Começar agora', 'final_cta')}
          >
            Começar agora
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button
            href="/contato"
            size="lg"
            variant="secondary"
            className="border-ink-600 bg-transparent text-white hover:border-ink-500 hover:bg-ink-800"
            onClick={() => trackCtaClick('Falar com a equipe', 'final_cta')}
          >
            Falar com a equipe
          </Button>
        </div>

        <p className="mt-6 text-sm text-ink-400">{trial.microcopy}</p>
      </div>
    </Section>
  )
}

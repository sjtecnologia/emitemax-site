'use client'

import { ArrowRight } from 'lucide-react'
import { Section } from '@/components/ui/Section'
import Button from '@/components/ui/Button'
import { trackCtaClick } from '@/lib/analytics'
import { trial } from '@/lib/home-content'

export default function FinalCta() {
  return (
    <Section aria-labelledby="cta-final-titulo" className="bg-brand-700">
      <div className="mx-auto max-w-3xl text-center">
        <h2
          id="cta-final-titulo"
          className="text-3xl font-bold tracking-tight text-white md:text-4xl text-balance"
        >
          Pronto para organizar a operação da sua empresa?
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-brand-100">
          Emita suas notas, controle o estoque e acompanhe o caixa no mesmo sistema.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button
            href="/precos"
            size="lg"
            className="bg-white text-brand-700 hover:bg-brand-50"
            onClick={() => trackCtaClick(trial.ctaLabel, 'final_cta')}
          >
            {trial.ctaLabel}
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Button>
          <Button
            href="/recursos"
            size="lg"
            variant="secondary"
            className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:border-white/50"
            onClick={() => trackCtaClick('Conhecer recursos', 'final_cta')}
          >
            Conhecer recursos
          </Button>
        </div>

        <p className="mt-6 text-sm text-brand-200">{trial.microcopy}</p>
      </div>
    </Section>
  )
}

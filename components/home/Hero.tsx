'use client'

import { ArrowRight } from 'lucide-react'
import Button from '@/components/ui/Button'
import Screenshot from '@/components/ui/Screenshot'
import { trackCtaClick } from '@/lib/analytics'
import { trial } from '@/lib/home-content'

export default function Hero() {
  return (
    <section aria-labelledby="hero-titulo" className="border-b border-ink-200 bg-white">
      <div className="container mx-auto max-w-6xl px-6 pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="mx-auto max-w-3xl text-center">
          <h1
            id="hero-titulo"
            className="text-4xl font-semibold leading-[1.1] tracking-tight text-ink-900 sm:text-5xl md:text-[3.5rem] text-balance"
          >
            Emissor de NF-e e NFC-e para pequenas empresas
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-600 md:text-xl">
            Emita notas fiscais, controle estoque e fluxo de caixa e use inteligência artificial
            para apoiar sua rotina fiscal em um único sistema online.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              href="/precos"
              size="lg"
              onClick={() => trackCtaClick('Começar agora', 'hero')}
            >
              Começar agora
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              href="#produto"
              size="lg"
              variant="secondary"
              onClick={() => trackCtaClick('Conhecer o EmiteMax', 'hero')}
            >
              Conhecer o EmiteMax
            </Button>
          </div>

          <p className="mt-5 text-sm text-ink-500">{trial.microcopy}</p>
        </div>

        <div className="mt-14 md:mt-16">
          <Screenshot
            name="dashboard"
            alt="Painel do EmiteMax com totais de notas emitidas, produtos, destinatários e as últimas notas do período"
            priority
            sizes="(max-width: 1152px) 100vw, 1152px"
          />
        </div>
      </div>
    </section>
  )
}

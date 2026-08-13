'use client'

import { ArrowRight, Check, Sparkles } from 'lucide-react'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import Screenshot from '@/components/ui/Screenshot'
import { trackCtaClick } from '@/lib/analytics'
import { trial } from '@/lib/home-content'

const highlights = ['NF-e e NFC-e', 'Estoque e caixa', 'IA fiscal e comercial']

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-titulo"
      className="border-b border-ink-200 bg-gradient-to-b from-brand-50/60 to-white"
    >
      <div className="container mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Badge tone="brand" className="mb-5">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Com inteligência artificial
            </Badge>

            <h1
              id="hero-titulo"
              className="text-4xl font-bold leading-tight tracking-tight text-ink-900 sm:text-5xl lg:text-6xl text-balance"
            >
              Muito mais que um emissor de notas
            </h1>

            <p className="mt-5 text-lg leading-relaxed text-ink-600 sm:text-xl">
              Emita NF-e e NFC-e, controle seu estoque, acompanhe seu caixa e use inteligência
              artificial para simplificar tarefas fiscais e comerciais.
            </p>

            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm font-medium text-ink-700">
                  <Check className="h-4 w-4 text-brand-600" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                href="/precos"
                size="lg"
                onClick={() => trackCtaClick(trial.ctaLabel, 'hero')}
              >
                {trial.ctaLabel}
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Button>
              <Button
                href="/recursos"
                size="lg"
                variant="secondary"
                onClick={() => trackCtaClick('Conhecer recursos', 'hero')}
              >
                Conhecer recursos
              </Button>
            </div>

            <p className="mt-4 text-sm text-ink-500">{trial.microcopy}</p>
          </div>

          {/* Tela real do sistema, capturada em ambiente de homologacao. */}
          <div className="relative">
            <Screenshot
              name="dashboard"
              alt="Painel do EmiteMax com totais de notas, produtos, destinatários e as últimas notas emitidas"
              priority
              sizes="(max-width: 1024px) 100vw, 55vw"
            />
            <div className="mt-4 flex items-center justify-center gap-2 text-sm text-ink-500">
              <Sparkles className="h-4 w-4 text-accent-600" aria-hidden="true" />
              Tela real do sistema, com dados de demonstração
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

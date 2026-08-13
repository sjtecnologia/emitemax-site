'use client'

import { ArrowRight, Check } from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Button from '@/components/ui/Button'
import { trackCtaClick, trackEvent } from '@/lib/analytics'
import { cta, contact } from '@/lib/site-content'
import { trial } from '@/lib/home-content'

const steps = [
  'Escolha o plano com o volume de notas da sua empresa',
  'Preencha os dados do cadastro e aceite o contrato',
  'Use o EmiteMax por 7 dias antes da primeira cobrança',
]

export default function Cadastro() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main id="conteudo" role="main">
        <section className="container mx-auto max-w-3xl px-6 py-20 md:py-28">
          <h1 className="text-3xl font-semibold tracking-tight text-ink-900 md:text-[2.5rem] md:leading-[1.15] text-balance">
            Crie sua conta no EmiteMax
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-ink-600">
            O cadastro é feito junto com a escolha do plano. Você começa a usar o sistema na
            hora e a cobrança acontece somente após {trial.days} dias.
          </p>

          <ol className="mt-10 space-y-4">
            {steps.map((step, index) => (
              <li key={step} className="flex gap-4">
                <span
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-600 text-sm font-semibold text-white"
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                <span className="pt-0.5 leading-relaxed text-ink-700">{step}</span>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button
              href="/precos"
              size="lg"
              onClick={() => trackCtaClick('Escolher meu plano', 'cadastro')}
            >
              Escolher meu plano
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              href={cta.login.href}
              external
              size="lg"
              variant="secondary"
              onClick={() => trackEvent('login_click', { location: 'cadastro' })}
            >
              Já tenho conta
            </Button>
          </div>

          <ul className="mt-12 space-y-3 border-t border-ink-200 pt-8">
            {[
              `${trial.days} dias para testar antes da primeira cobrança`,
              'Cancele quando quiser, sem multa',
              'Todos os planos incluem os mesmos recursos',
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-ink-700">
                <Check className="h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>

          <p className="mt-8 text-sm leading-relaxed text-ink-500">
            Ficou com dúvida sobre qual plano escolher? Fale com a gente pelo WhatsApp{' '}
            <a
              href={contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-brand-700 underline underline-offset-2"
            >
              {contact.whatsappDisplay}
            </a>{' '}
            ou pelo e-mail{' '}
            <a
              href={`mailto:${contact.email}`}
              className="font-medium text-brand-700 underline underline-offset-2"
            >
              {contact.email}
            </a>
            . Atendimento {contact.supportHours.toLowerCase()}.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  )
}

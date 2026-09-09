import Image from 'next/image'
import Link from 'next/link'
import { Check, ArrowRight } from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import BreadcrumbJsonLd from '@/components/BreadcrumbJsonLd'

export type SeoLandingConfig = {
  eyebrow: string
  title: string
  intro: string
  url: string
  breadcrumb: string
  benefitsTitle: string
  benefits: Array<{ title: string; text: string }>
  stepsTitle: string
  steps: Array<{ title: string; text: string }>
  detailTitle: string
  detailParagraphs: string[]
  faq: Array<{ question: string; answer: string }>
}

export default function SeoLandingPage({ config }: { config: SeoLandingConfig }) {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: config.faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }

  return (
    <div className="min-h-screen bg-white">
      <BreadcrumbJsonLd items={[{ name: config.breadcrumb, url: config.url }]} />
      <Header />
      <main id="conteudo">
        <section className="border-b border-ink-200 bg-white">
          <div className="container mx-auto grid max-w-6xl gap-12 px-6 py-16 md:py-24 lg:grid-cols-[1fr_.9fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-700">{config.eyebrow}</p>
              <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-ink-900 sm:text-5xl">{config.title}</h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-600">{config.intro}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/precos" className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-6 py-3 font-semibold text-white hover:bg-brand-700">
                  Testar por 7 dias <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link href="/recursos" className="inline-flex items-center justify-center rounded-lg border border-ink-300 px-6 py-3 font-semibold text-ink-800 hover:bg-ink-50">Ver todos os recursos</Link>
              </div>
            </div>
            <Image src="/screenshots/emissao-nfe.webp" alt="Tela de emissão de nota fiscal no EmiteMax" width={1152} height={648} priority className="h-auto w-full border border-ink-200" sizes="(max-width: 1024px) 100vw, 520px" />
          </div>
        </section>

        <section className="bg-ink-50 py-16 md:py-24" aria-labelledby="beneficios">
          <div className="container mx-auto max-w-6xl px-6">
            <h2 id="beneficios" className="max-w-3xl text-3xl font-semibold tracking-tight text-ink-900 md:text-4xl">{config.benefitsTitle}</h2>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {config.benefits.map((item) => <article key={item.title} className="border-t border-ink-300 pt-5"><Check className="h-5 w-5 text-brand-600" aria-hidden="true" /><h3 className="mt-4 text-xl font-semibold text-ink-900">{item.title}</h3><p className="mt-3 leading-relaxed text-ink-600">{item.text}</p></article>)}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24" aria-labelledby="como-funciona">
          <div className="container mx-auto max-w-6xl px-6">
            <h2 id="como-funciona" className="text-3xl font-semibold tracking-tight text-ink-900 md:text-4xl">{config.stepsTitle}</h2>
            <ol className="mt-10 grid gap-6 md:grid-cols-3">
              {config.steps.map((item, index) => <li key={item.title} className="border border-ink-200 p-6"><span className="text-sm font-semibold text-brand-700">0{index + 1}</span><h3 className="mt-3 text-xl font-semibold text-ink-900">{item.title}</h3><p className="mt-3 leading-relaxed text-ink-600">{item.text}</p></li>)}
            </ol>
          </div>
        </section>

        <section className="border-y border-ink-200 bg-white py-16 md:py-24">
          <div className="container mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[.8fr_1.2fr]">
            <h2 className="text-3xl font-semibold tracking-tight text-ink-900 md:text-4xl">{config.detailTitle}</h2>
            <div className="space-y-5 text-lg leading-relaxed text-ink-600">{config.detailParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
          </div>
        </section>

        <section className="bg-ink-50 py-16 md:py-24" aria-labelledby="perguntas">
          <div className="container mx-auto max-w-4xl px-6">
            <h2 id="perguntas" className="text-3xl font-semibold tracking-tight text-ink-900 md:text-4xl">Perguntas frequentes</h2>
            <div className="mt-9 divide-y divide-ink-200 border-y border-ink-200">
              {config.faq.map((item) => <details key={item.question} className="group py-5"><summary className="cursor-pointer list-none pr-8 font-semibold text-ink-900">{item.question}</summary><p className="mt-3 leading-relaxed text-ink-600">{item.answer}</p></details>)}
            </div>
          </div>
        </section>

        <section className="bg-ink-900 py-14 text-white">
          <div className="container mx-auto max-w-4xl px-6 text-center"><h2 className="text-3xl font-semibold">Teste o EmiteMax na rotina da sua empresa</h2><p className="mx-auto mt-4 max-w-2xl text-ink-300">Use por 7 dias e avalie a emissão fiscal, o estoque, o fluxo de caixa e os recursos de inteligência artificial.</p><Link href="/precos" className="mt-7 inline-flex rounded-lg bg-white px-6 py-3 font-semibold text-ink-900 hover:bg-ink-100">Conhecer planos</Link></div>
        </section>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </div>
  )
}

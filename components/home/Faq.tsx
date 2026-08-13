import { ChevronDown } from 'lucide-react'
import { Section, SectionHeading } from '@/components/ui/Section'
import { faqItems } from '@/lib/faq-content'

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': 'https://emitemax.com.br/#faq',
  mainEntity: faqItems.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
}

export default function Faq() {
  return (
    <Section id="faq" aria-labelledby="faq-titulo" className="bg-ink-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <SectionHeading
        id="faq-titulo"
        eyebrow="Dúvidas frequentes"
        title="Perguntas que recebemos com frequência"
      />

      <div className="mx-auto mt-12 max-w-3xl divide-y divide-ink-200 overflow-hidden rounded-panel border border-ink-200 bg-white">
        {faqItems.map((item) => (
          <details key={item.question} className="group">
            <summary className="flex cursor-pointer items-center justify-between gap-4 px-6 py-5 font-medium text-ink-900 marker:content-none hover:bg-ink-50">
              {item.question}
              <ChevronDown
                className="h-5 w-5 shrink-0 text-ink-400 transition-transform duration-200 group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <p className="px-6 pb-5 leading-relaxed text-ink-600">{item.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  )
}

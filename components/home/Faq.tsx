import { Plus } from 'lucide-react'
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
    <Section id="faq" aria-labelledby="faq-titulo" className="border-t border-ink-200 bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <SectionHeading id="faq-titulo" title="Perguntas frequentes" />

      <div className="mx-auto mt-14 max-w-3xl">
        {faqItems.map((item) => (
          <details key={item.question} className="group border-b border-ink-200">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-left font-medium text-ink-900 marker:content-none hover:text-brand-700">
              {item.question}
              <Plus
                className="mt-0.5 h-5 w-5 shrink-0 text-ink-400 transition-transform duration-200 group-open:rotate-45"
                aria-hidden="true"
              />
            </summary>
            <p className="pb-6 pr-11 leading-relaxed text-ink-600">{item.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  )
}

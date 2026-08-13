import { Section, SectionHeading } from '@/components/ui/Section'

/**
 * Depoimentos reais de clientes, com autorizacao de uso.
 * A secao so aparece quando houver conteudo — nunca preencher com nomes ficticios.
 */
export type Testimonial = {
  quote: string
  name: string
  role: string
  company: string
}

export const testimonials: Testimonial[] = []

export default function Testimonials() {
  if (testimonials.length === 0) return null

  return (
    <Section aria-labelledby="depoimentos-titulo" className="border-t border-ink-200 bg-white">
      <SectionHeading id="depoimentos-titulo" title="O que dizem nossos clientes" />

      <ul className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((item) => (
          <li key={item.name} className="border-t border-ink-200 pt-6">
            <blockquote className="leading-relaxed text-ink-700">“{item.quote}”</blockquote>
            <p className="mt-5 font-semibold text-ink-900">{item.name}</p>
            <p className="text-sm text-ink-500">
              {item.role} · {item.company}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

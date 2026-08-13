import { Section, SectionHeading } from '@/components/ui/Section'
import { contact } from '@/lib/site-content'

const items = [
  {
    title: 'Simples de usar',
    text: 'Interface pensada para reduzir a complexidade da rotina fiscal, sem treinamento longo.',
  },
  {
    title: 'Tudo em um só lugar',
    text: 'Fiscal, produtos, estoque, clientes e caixa na mesma plataforma, sem sistemas paralelos.',
  },
  {
    title: 'Inteligência artificial',
    text: 'Recursos de IA para apoiar a classificação fiscal e a criação de anúncios.',
  },
  {
    title: 'Suporte brasileiro',
    text: `Atendimento por e-mail, WhatsApp e chamado, ${contact.supportHours.toLowerCase()}.`,
  },
]

export default function Differentials() {
  return (
    <Section aria-labelledby="diferenciais-titulo" className="border-t border-ink-200 bg-ink-50">
      <SectionHeading id="diferenciais-titulo" title="Por que escolher o EmiteMax" />

      <dl className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2">
        {items.map((item, index) => (
          <div key={item.title} className="flex gap-5">
            <span
              className="text-lg font-semibold tabular-nums text-ink-300"
              aria-hidden="true"
            >
              {String(index + 1).padStart(2, '0')}
            </span>
            <div>
              <dt className="text-lg font-semibold text-ink-900">{item.title}</dt>
              <dd className="mt-2 leading-relaxed text-ink-600">{item.text}</dd>
            </div>
          </div>
        ))}
      </dl>
    </Section>
  )
}

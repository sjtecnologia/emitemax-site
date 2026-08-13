import { Section, SectionHeading } from '@/components/ui/Section'

const steps = [
  {
    number: '1',
    title: 'Crie sua conta',
    text: 'Cadastre sua empresa e escolha o plano que atende ao seu volume de notas.',
  },
  {
    number: '2',
    title: 'Configure o essencial',
    text: 'Suba seu certificado digital, cadastre produtos e clientes para começar a emitir.',
  },
  {
    number: '3',
    title: 'Use no dia a dia',
    text: 'Emita, controle o estoque, acompanhe o caixa e use a IA quando precisar de apoio.',
  },
]

export default function HowItWorks() {
  return (
    <Section id="como-funciona" aria-labelledby="como-funciona-titulo" className="bg-ink-50">
      <SectionHeading
        id="como-funciona-titulo"
        eyebrow="Como funciona"
        title="Comece em três passos"
        description="Sem instalação e sem projeto de implantação. Você acessa pelo navegador e começa a usar."
      />

      <ol className="mt-12 grid gap-6 md:grid-cols-3">
        {steps.map((step) => (
          <li
            key={step.number}
            className="reveal rounded-panel border border-ink-200 bg-white p-8 shadow-card"
          >
            <span
              className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-600 text-lg font-bold text-white"
              aria-hidden="true"
            >
              {step.number}
            </span>
            <h3 className="mt-5 text-xl font-semibold text-ink-900">{step.title}</h3>
            <p className="mt-2 leading-relaxed text-ink-600">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}

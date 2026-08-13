import { HelpCircle } from 'lucide-react'
import { Section, SectionHeading } from '@/components/ui/Section'
import Screenshot from '@/components/ui/Screenshot'

// Perguntas sugeridas pela propria interface do assistente.
const questions = [
  'Posso emitir NFC-e para outro estado?',
  'Qual CFOP para venda a consumidor final?',
  'Como cancelar uma nota emitida?',
  'Quando usar CST 060?',
  'Como emitir nota de devolução?',
  'O que significa esse código?',
]

export default function FiscalAssistant() {
  return (
    <Section id="assistente-fiscal" aria-labelledby="assistente-titulo" className="bg-white">
      <SectionHeading
        id="assistente-titulo"
        eyebrow="Assistente fiscal"
        title="Tire dúvidas fiscais com assistência de IA"
        description="Perguntas comuns do dia a dia respondidas em linguagem simples, sem sair do sistema."
      />

      <ul className="mx-auto mt-12 grid max-w-4xl gap-3 sm:grid-cols-2">
        {questions.map((question) => (
          <li
            key={question}
            className="reveal flex items-center gap-3 rounded-card border border-ink-200 bg-ink-50/60 p-4"
          >
            <HelpCircle className="h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
            <p className="text-ink-800">{question}</p>
          </li>
        ))}
      </ul>

      <Screenshot
        name="assistente-fiscal"
        alt="Assistente fiscal do EmiteMax, com avisos de que as respostas são orientativas e sugestões de perguntas"
        className="reveal mt-12"
        sizes="(max-width: 1280px) 100vw, 1152px"
      />

      <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed text-ink-500">
        As respostas são orientativas e baseadas em regras gerais. A legislação pode variar por
        estado ou município — valide as decisões fiscais com seu contador.
      </p>
    </Section>
  )
}

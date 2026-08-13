import { Sparkles, AlertTriangle } from 'lucide-react'
import { Section } from '@/components/ui/Section'
import Badge from '@/components/ui/Badge'

const conversation = [
  {
    role: 'user' as const,
    text: 'Qual NCM devo usar para fone de ouvido bluetooth?',
  },
  {
    role: 'ai' as const,
    text: 'A sugestão para esse tipo de produto é 8518.30.00, referente a fones de ouvido. Confira a descrição completa do seu item antes de emitir.',
  },
  {
    role: 'user' as const,
    text: 'E o CFOP para venda dentro do estado?',
  },
  {
    role: 'ai' as const,
    text: 'Para venda de mercadoria adquirida de terceiros dentro do estado, a sugestão é 5102. Valide com a natureza real da sua operação.',
  },
]

export default function AiFiscalShowcase() {
  return (
    <Section id="ia-fiscal" aria-labelledby="ia-fiscal-titulo" className="bg-ink-50">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="mb-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-accent-600">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Inteligência artificial fiscal
          </p>
          <h2
            id="ia-fiscal-titulo"
            className="text-3xl font-bold tracking-tight text-ink-900 md:text-4xl text-balance"
          >
            Inteligência artificial aplicada à rotina fiscal
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-600">
            Em vez de procurar código em tabela, você recebe uma sugestão na hora do
            preenchimento e decide se ela faz sentido para a sua operação.
          </p>

          <div className="mt-6 flex gap-3 rounded-card border border-amber-200 bg-amber-50 p-4">
            <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-amber-900">
              <strong className="font-semibold">Revise a sugestão antes de emitir.</strong> A IA
              é uma ferramenta de apoio e não substitui a orientação de um profissional contábil.
            </p>
          </div>
        </div>

        <div className="reveal rounded-panel border border-ink-200 bg-white p-6 shadow-panel">
          <div className="mb-5 flex items-center justify-between gap-4 border-b border-ink-200 pb-4">
            <span className="flex items-center gap-2 font-semibold text-ink-900">
              <Sparkles className="h-4 w-4 text-accent-600" aria-hidden="true" />
              EmiteMax IA
            </span>
            <Badge tone="demo">Demonstração</Badge>
          </div>

          <ul className="space-y-4">
            {conversation.map((message, index) => (
              <li
                key={index}
                className={message.role === 'user' ? 'flex justify-end' : 'flex justify-start'}
              >
                <div
                  className={
                    message.role === 'user'
                      ? 'max-w-[85%] rounded-card rounded-br-sm bg-brand-600 px-4 py-3 text-sm text-white'
                      : 'max-w-[85%] rounded-card rounded-bl-sm border border-accent-200 bg-accent-50 px-4 py-3 text-sm text-ink-800'
                  }
                >
                  <span className="sr-only">
                    {message.role === 'user' ? 'Pergunta do usuário: ' : 'Resposta do assistente: '}
                  </span>
                  {message.text}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}

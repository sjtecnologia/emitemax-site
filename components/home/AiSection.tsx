import { Section } from '@/components/ui/Section'
import Screenshot from '@/components/ui/Screenshot'

const resources = [
  {
    title: 'Sugestão de NCM',
    text: 'A IA analisa a descrição do produto e indica o código provável para você conferir.',
  },
  {
    title: 'Sugestão de CFOP',
    text: 'Receba a sugestão do código conforme o tipo de operação que está registrando.',
  },
  {
    title: 'Assistente fiscal',
    text: 'Tire dúvidas sobre termos e campos fiscais sem sair do sistema.',
  },
]

export default function AiSection() {
  return (
    <Section id="ia" aria-labelledby="ia-titulo" className="border-t border-ink-200 bg-ink-50">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <Screenshot
          name="assistente-fiscal"
          alt="Assistente fiscal do EmiteMax, com aviso de que as respostas são orientativas e sugestões de perguntas"
          className="order-2 lg:order-1"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />

        <div className="order-1 lg:order-2">
          <p className="mb-4 text-sm font-medium text-brand-600">Inteligência artificial</p>
          <h2
            id="ia-titulo"
            className="text-3xl font-semibold tracking-tight text-ink-900 md:text-[2.5rem] md:leading-[1.15] text-balance"
          >
            Inteligência artificial que ajuda no seu dia a dia
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-600">
            Em vez de procurar código em tabela ou parar para pesquisar uma regra, você recebe
            a informação na hora do preenchimento.
          </p>

          <dl className="mt-8 space-y-6">
            {resources.map((resource) => (
              <div key={resource.title} className="border-l-2 border-brand-600 pl-5">
                <dt className="font-semibold text-ink-900">{resource.title}</dt>
                <dd className="mt-1 leading-relaxed text-ink-600">{resource.text}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-8 text-sm leading-relaxed text-ink-500">
            As sugestões são um apoio ao preenchimento e não substituem a orientação de um
            profissional contábil. Revise antes de emitir.
          </p>
        </div>
      </div>
    </Section>
  )
}

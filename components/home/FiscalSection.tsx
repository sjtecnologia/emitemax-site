import { Check } from 'lucide-react'
import { Section } from '@/components/ui/Section'
import Badge from '@/components/ui/Badge'

const capabilities = [
  'Emissão de NF-e (modelo 55) e NFC-e (modelo 65)',
  'Acompanhamento da situação de cada nota',
  'Consulta e armazenamento dos documentos emitidos',
  'Envio de XML e DANFE por e-mail',
  'Suporte a certificado digital A1 e A3',
  'Cálculo de IBS e CBS conforme a LC 214/2025',
]

export default function FiscalSection() {
  return (
    <Section id="fiscal" aria-labelledby="fiscal-titulo" className="border-t border-ink-200 bg-ink-50">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
        <div>
          <p className="mb-4 text-sm font-medium text-brand-600">Emissão fiscal</p>
          <h2
            id="fiscal-titulo"
            className="text-3xl font-semibold tracking-tight text-ink-900 md:text-[2.5rem] md:leading-[1.15] text-balance"
          >
            Emita suas notas sem complicação
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-600">
            Todo o ciclo do documento fiscal no mesmo lugar: da emissão ao arquivo, com os
            campos preenchidos e conferidos antes de enviar à SEFAZ.
          </p>

          <ul className="mt-8 space-y-3.5">
            {capabilities.map((item) => (
              <li key={item} className="flex gap-3 text-ink-700">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex items-center gap-3 border-t border-ink-200 pt-6">
            <Badge tone="pending">Em homologação</Badge>
            <p className="text-sm text-ink-600">
              NFS-e em fase de homologação, ainda não liberada para uso.
            </p>
          </div>
        </div>

        <dl className="grid gap-px overflow-hidden rounded-lg border border-ink-200 bg-ink-200 sm:grid-cols-2">
          {[
            ['NF-e', 'Modelo 55, para operações entre empresas'],
            ['NFC-e', 'Modelo 65, para venda ao consumidor'],
            ['Certificado', 'Compatível com A1 e A3'],
            ['SEFAZ', 'Envio e retorno de autorização'],
          ].map(([term, description]) => (
            <div key={term} className="bg-white p-6">
              <dt className="text-lg font-semibold text-ink-900">{term}</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-ink-600">{description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}

import { Section } from '@/components/ui/Section'

const terms = [
  { term: 'NF-e e NFC-e', text: 'Modelos 55 e 65, com envio e retorno da SEFAZ.' },
  { term: 'NCM e CFOP', text: 'Classificação fiscal e código de operação no preenchimento.' },
  { term: 'Certificado digital', text: 'Compatível com os modelos A1 e A3.' },
  { term: 'IBS e CBS', text: 'Cálculo conforme a Lei Complementar 214/2025, para CRT 3.' },
]

export default function BrazilSection() {
  return (
    <Section aria-labelledby="brasil-titulo" className="border-t border-ink-200 bg-white">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
        <div>
          <h2
            id="brasil-titulo"
            className="text-3xl font-semibold tracking-tight text-ink-900 md:text-[2.5rem] md:leading-[1.15] text-balance"
          >
            Feito para a realidade fiscal brasileira
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-600">
            O EmiteMax é desenvolvido no Brasil para atender a rotina fiscal das empresas
            brasileiras, acompanhando as regras e os documentos exigidos aqui.
          </p>
        </div>

        <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {terms.map((item) => (
            <div key={item.term}>
              <dt className="font-semibold text-ink-900">{item.term}</dt>
              <dd className="mt-1.5 leading-relaxed text-ink-600">{item.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}

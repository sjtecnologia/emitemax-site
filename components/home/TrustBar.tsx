import { Section } from '@/components/ui/Section'

const capabilities = [
  'NF-e',
  'NFC-e',
  'Estoque',
  'Fluxo de caixa',
  'Clientes',
  'Relatórios',
  'Multiempresa',
  'Multiusuário',
  'API',
]

export default function TrustBar() {
  return (
    <Section aria-labelledby="confianca-titulo" className="border-b border-ink-200 bg-ink-50 py-14 md:py-16">
      <h2
        id="confianca-titulo"
        className="text-center text-base font-medium text-ink-500"
      >
        Uma plataforma feita para a rotina da sua empresa
      </h2>

      <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 md:gap-x-12">
        {capabilities.map((item) => (
          <li key={item} className="text-lg font-medium text-ink-700">
            {item}
          </li>
        ))}
      </ul>
    </Section>
  )
}

import { Section, SectionHeading } from '@/components/ui/Section'

const audiences = [
  { title: 'Pequenas empresas', text: 'Reúnem emissão fiscal, estoque, caixa e clientes em uma única plataforma.' },
  { title: 'MEI', text: 'Precisam organizar a operação e emitir os documentos fiscais adequados à atividade.' },
  { title: 'Comércio varejista', text: 'Emite NFC-e no balcão e acompanha as movimentações de produtos e caixa.' },
  { title: 'Lojas em marketplaces', text: 'Vendem em Mercado Livre ou Shopee e usam IA para preparar anúncios.' },
  { title: 'Distribuição e atacado', text: 'Emitem NF-e com frequência e movimentam maior volume de produtos.' },
  { title: 'Empresas com mais de um CNPJ', text: 'Administram empresas e usuários sem trocar de sistema.' },
]

export default function Audience() {
  return (
    <Section id="para-quem" aria-labelledby="para-quem-titulo" className="border-t border-ink-200 bg-ink-50">
      <SectionHeading
        id="para-quem-titulo"
        title="Para quem é o EmiteMax"
        description="Uma solução fiscal e de gestão voltada a pequenos negócios que precisam reduzir retrabalho."
      />

      <dl className="mt-14 grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
        {audiences.map((item) => (
          <div key={item.title} className="border-t border-ink-200 pt-5">
            <dt className="font-semibold text-ink-900">{item.title}</dt>
            <dd className="mt-2 leading-relaxed text-ink-600">{item.text}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

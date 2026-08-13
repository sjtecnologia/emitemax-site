import { Section, SectionHeading } from '@/components/ui/Section'

const audiences = [
  { title: 'Comércio e varejo', text: 'Emite NFC-e no balcão e precisa acompanhar o que sai do estoque.' },
  { title: 'Lojas em marketplaces', text: 'Vende em Mercado Livre ou Shopee e precisa preparar anúncios.' },
  { title: 'Distribuição e atacado', text: 'Emite NF-e com frequência e movimenta volume de produtos.' },
  { title: 'Pequenas indústrias', text: 'Depende de classificação fiscal correta e controle de entradas e saídas.' },
  { title: 'Contadores', text: 'Acompanha as emissões dos clientes com acesso multiempresa.' },
  { title: 'Grupos com mais de um CNPJ', text: 'Administra várias empresas sem trocar de sistema.' },
]

export default function Audience() {
  return (
    <Section id="para-quem" aria-labelledby="para-quem-titulo" className="border-t border-ink-200 bg-ink-50">
      <SectionHeading
        id="para-quem-titulo"
        title="Para quem é o EmiteMax"
        description="Empresas que emitem documentos fiscais e querem manter a operação organizada no mesmo lugar."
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

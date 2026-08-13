import { Store, ShoppingCart, Truck, Wrench, Calculator, Building2 } from 'lucide-react'
import { Section, SectionHeading } from '@/components/ui/Section'

const audiences = [
  { icon: Store, title: 'Comércio e varejo', text: 'Emite NFC-e no balcão e precisa controlar o que sai do estoque.' },
  { icon: ShoppingCart, title: 'Lojas em marketplaces', text: 'Vende em Mercado Livre ou Shopee e precisa preparar anúncios.' },
  { icon: Truck, title: 'Distribuição e atacado', text: 'Emite NF-e com frequência e movimenta volume de produtos.' },
  { icon: Wrench, title: 'Pequenas indústrias', text: 'Precisa de classificação fiscal correta e controle de entradas e saídas.' },
  { icon: Calculator, title: 'Contadores', text: 'Acompanha as emissões dos clientes com acesso multiempresa.' },
  { icon: Building2, title: 'Grupos com mais de um CNPJ', text: 'Administra várias empresas sem trocar de sistema.' },
]

export default function Audience() {
  return (
    <Section id="para-quem" aria-labelledby="para-quem-titulo" className="bg-white">
      <SectionHeading
        id="para-quem-titulo"
        eyebrow="Para quem é"
        title="Feito para quem precisa cuidar do negócio, não de planilhas"
        description="Empresas que emitem documentos fiscais e querem manter a operação organizada no mesmo lugar."
      />

      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {audiences.map((item) => (
          <li
            key={item.title}
            className="reveal flex gap-4 rounded-card border border-ink-200 bg-ink-50/60 p-5"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-brand-600 shadow-card">
              <item.icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-semibold text-ink-900">{item.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-600">{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}

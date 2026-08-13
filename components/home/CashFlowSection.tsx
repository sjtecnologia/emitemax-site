import { TrendingUp, TrendingDown, Wallet, LineChart } from 'lucide-react'
import { Section, SectionHeading } from '@/components/ui/Section'
import Screenshot from '@/components/ui/Screenshot'

const items = [
  { icon: TrendingUp, label: 'Entradas', text: 'Registre o dinheiro que entra na empresa.' },
  { icon: TrendingDown, label: 'Saídas', text: 'Acompanhe as despesas do período.' },
  { icon: Wallet, label: 'Saldo', text: 'Veja quanto sobrou depois das movimentações.' },
  { icon: LineChart, label: 'Acompanhamento', text: 'Consulte o fluxo e gere relatórios.' },
]

export default function CashFlowSection() {
  return (
    <Section id="fluxo-de-caixa" aria-labelledby="caixa-titulo" className="bg-ink-50">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading
            id="caixa-titulo"
            align="left"
            eyebrow="Fluxo de caixa"
            title="Saiba como está o seu caixa"
            description="Acompanhe entradas e saídas para enxergar o movimento do dinheiro da empresa sem depender de anotações soltas."
          />
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          {items.map((item) => (
            <li
              key={item.label}
              className="reveal rounded-card border border-ink-200 bg-white p-5 shadow-card"
            >
              <span className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                <item.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="font-semibold text-ink-900">{item.label}</h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-600">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>

      <Screenshot
        name="fluxo-de-caixa"
        alt="Tela de fluxo de caixa do EmiteMax, com entradas, saídas e saldo do período"
        className="reveal mt-12"
        sizes="(max-width: 1280px) 100vw, 1152px"
      />
    </Section>
  )
}

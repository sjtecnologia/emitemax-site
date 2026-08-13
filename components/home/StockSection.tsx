import { Package, ArrowDownToLine, ArrowUpFromLine, Layers, History, FileBarChart } from 'lucide-react'
import { Section, SectionHeading } from '@/components/ui/Section'
import Screenshot from '@/components/ui/Screenshot'

const items = [
  { icon: Package, label: 'Produtos', text: 'Cadastro central dos itens que sua empresa movimenta.' },
  { icon: ArrowDownToLine, label: 'Entradas', text: 'Registre o que chega e mantenha o saldo correto.' },
  { icon: ArrowUpFromLine, label: 'Saídas', text: 'Acompanhe o que sai a cada operação registrada.' },
  { icon: Layers, label: 'Saldo', text: 'Consulte a quantidade atual de cada produto.' },
  { icon: History, label: 'Movimentações', text: 'Histórico do que entrou e saiu, com data.' },
  { icon: FileBarChart, label: 'Relatórios', text: 'Consulte o estoque por período.' },
]

export default function StockSection() {
  return (
    <Section id="estoque" aria-labelledby="estoque-titulo" className="bg-white">
      <SectionHeading
        id="estoque-titulo"
        eyebrow="Estoque"
        title="Controle seu estoque sem complicação"
        description="Saiba o que entrou, o que saiu e quanto ainda tem, sem depender de planilhas paralelas."
      />

      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li
            key={item.label}
            className="reveal flex gap-4 rounded-card border border-ink-200 bg-ink-50/60 p-5"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-brand-600 shadow-card">
              <item.icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-semibold text-ink-900">{item.label}</h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-600">{item.text}</p>
            </div>
          </li>
        ))}
      </ul>

      <Screenshot
        name="estoque"
        alt="Tela de controle de estoque do EmiteMax, com produtos, saldo e movimentações"
        className="reveal mt-12"
        sizes="(max-width: 1280px) 100vw, 1152px"
      />
    </Section>
  )
}

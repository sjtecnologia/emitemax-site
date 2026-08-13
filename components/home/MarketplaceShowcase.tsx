import { ShoppingBag, Store, Instagram, Facebook, MessageCircle } from 'lucide-react'
import { Section } from '@/components/ui/Section'
import Screenshot from '@/components/ui/Screenshot'

const channels = [
  { icon: ShoppingBag, title: 'Mercado Livre' },
  { icon: Store, title: 'Shopee' },
  { icon: Instagram, title: 'Instagram' },
  { icon: Facebook, title: 'Facebook' },
  { icon: MessageCircle, title: 'WhatsApp' },
]

export default function MarketplaceShowcase() {
  return (
    <Section id="ia-comercial" aria-labelledby="marketplace-titulo" className="bg-ink-900">
      <div className="mx-auto max-w-3xl text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent-400">
          Inteligência artificial comercial
        </p>
        <h2
          id="marketplace-titulo"
          className="text-3xl font-bold tracking-tight text-white md:text-4xl text-balance"
        >
          Venda mais rápido com anúncios gerados por IA
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-ink-300">
          Descreva o produto, escolha o canal e receba o texto pronto para publicar. O EmiteMax
          não cuida só da parte fiscal: ele também ajuda na hora de vender.
        </p>
      </div>

      <ul className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-3">
        {channels.map((channel) => (
          <li
            key={channel.title}
            className="flex items-center gap-2 rounded-full border border-ink-700 bg-ink-800 px-4 py-2 text-sm font-medium text-ink-200"
          >
            <channel.icon className="h-4 w-4 text-accent-400" aria-hidden="true" />
            {channel.title}
          </li>
        ))}
      </ul>

      <Screenshot
        name="gerador-anuncios"
        alt="Gerador de anúncios do EmiteMax, com seleção de canal de venda e campos de descrição, preço e diferenciais do produto"
        className="reveal mt-12 border-ink-700"
        sizes="(max-width: 1280px) 100vw, 1152px"
      />

      <p className="mt-6 text-center text-sm text-ink-400">
        Revise o texto gerado antes de publicar ou enviar ao cliente.
      </p>
    </Section>
  )
}

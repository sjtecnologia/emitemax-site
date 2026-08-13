import { Section } from '@/components/ui/Section'
import Screenshot from '@/components/ui/Screenshot'

const channels = ['Mercado Livre', 'Shopee', 'Instagram', 'Facebook', 'WhatsApp']

export default function CommercialAi() {
  return (
    <Section id="ia-comercial" aria-labelledby="comercial-titulo" className="bg-ink-900">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <p className="mb-4 text-sm font-medium text-brand-300">IA comercial</p>
          <h2
            id="comercial-titulo"
            className="text-3xl font-semibold tracking-tight text-white md:text-[2.5rem] md:leading-[1.15] text-balance"
          >
            Seu sistema fiscal também pode ajudar você a vender
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-300">
            Informe a descrição do produto, o preço e os diferenciais, escolha o canal e
            receba o texto do anúncio pronto para revisar e publicar.
          </p>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            {channels.map((channel) => (
              <li key={channel} className="text-ink-200">
                {channel}
              </li>
            ))}
          </ul>

          <p className="mt-8 text-sm text-ink-400">
            Revise o texto gerado antes de publicar ou enviar ao cliente.
          </p>
        </div>

        <Screenshot
          name="gerador-anuncios"
          alt="Gerador de anúncios do EmiteMax, com seleção do canal de venda e campos de descrição, preço e diferenciais do produto"
          className="border-ink-700"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </div>
    </Section>
  )
}

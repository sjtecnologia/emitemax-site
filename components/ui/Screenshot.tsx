import Image from 'next/image'
import { cn } from '@/lib/utils'

const sources = {
  dashboard: { src: '/screenshots/dashboard.webp', width: 1600, height: 710 },
  'emissao-nfe': { src: '/screenshots/emissao-nfe.webp', width: 1600, height: 713 },
  estoque: { src: '/screenshots/estoque.webp', width: 1600, height: 711 },
  'fluxo-de-caixa': { src: '/screenshots/fluxo-de-caixa.webp', width: 1600, height: 709 },
  'assistente-fiscal': { src: '/screenshots/assistente-fiscal.webp', width: 1600, height: 707 },
  'gerador-anuncios': { src: '/screenshots/gerador-anuncios.webp', width: 1600, height: 713 },
} as const

type Props = {
  name: keyof typeof sources
  alt: string
  priority?: boolean
  className?: string
  sizes?: string
}

/** Telas reais do sistema, capturadas em ambiente de homologacao com dados ficticios. */
export default function Screenshot({ name, alt, priority, className, sizes }: Props) {
  const image = sources[name]

  return (
    <figure
      className={cn(
        'overflow-hidden rounded-panel border border-ink-200 bg-white shadow-panel',
        className
      )}
    >
      <Image
        src={image.src}
        alt={alt}
        width={image.width}
        height={image.height}
        priority={priority}
        loading={priority ? undefined : 'lazy'}
        sizes={sizes ?? '(max-width: 1024px) 100vw, 50vw'}
        className="h-auto w-full"
      />
    </figure>
  )
}

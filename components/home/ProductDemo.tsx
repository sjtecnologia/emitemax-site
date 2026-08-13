import { Section, SectionHeading } from '@/components/ui/Section'

/**
 * Video institucional de demonstracao.
 * Preencher com a URL do embed quando o video existir — a secao fica oculta ate la.
 */
const videoUrl: string | null = null

export default function ProductDemo() {
  if (!videoUrl) return null

  return (
    <Section aria-labelledby="demo-titulo" className="border-t border-ink-200 bg-ink-50">
      <SectionHeading
        id="demo-titulo"
        title="Veja o EmiteMax funcionando"
        description="Uma demonstração rápida do sistema, da emissão à gestão do dia a dia."
      />

      <div className="mx-auto mt-14 aspect-video max-w-4xl overflow-hidden rounded-lg border border-ink-200 bg-ink-900">
        <iframe
          src={videoUrl}
          title="Demonstração do EmiteMax"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
          className="h-full w-full"
        />
      </div>
    </Section>
  )
}

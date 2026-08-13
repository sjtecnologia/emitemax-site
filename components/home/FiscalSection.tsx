import { FileText, Receipt, FileCheck, Sparkles, Route, Calculator, MessagesSquare } from 'lucide-react'
import { Section, SectionHeading } from '@/components/ui/Section'
import FeatureCard from '@/components/ui/FeatureCard'
import Screenshot from '@/components/ui/Screenshot'
import { fiscalFeatures } from '@/lib/home-content'

const icons = {
  nfe: FileText,
  nfce: Receipt,
  nfse: FileCheck,
  ncm: Sparkles,
  cfop: Route,
  'ibs-cbs': Calculator,
  assistente: MessagesSquare,
} as const

export default function FiscalSection() {
  return (
    <Section id="emissao-fiscal" aria-labelledby="fiscal-titulo" className="bg-white">
      <SectionHeading
        id="fiscal-titulo"
        eyebrow="Emissão fiscal"
        title="Emissão fiscal sem complicação"
        description="Emita seus documentos fiscais com rapidez, segurança e recursos inteligentes para reduzir tarefas manuais."
      />

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {fiscalFeatures.map((feature) => (
          <FeatureCard
            key={feature.id}
            icon={icons[feature.id as keyof typeof icons]}
            title={feature.title}
            description={feature.description}
            pending={feature.status === 'homologacao'}
            tone={['ncm', 'cfop', 'assistente'].includes(feature.id) ? 'ai' : 'default'}
            className="reveal"
          />
        ))}
      </div>

      <Screenshot
        name="emissao-nfe"
        alt="Tela de emissão de NF-e do EmiteMax, com dados do destinatário, produtos e totais da nota"
        className="reveal mt-12"
        sizes="(max-width: 1280px) 100vw, 1152px"
      />

      <p className="mt-8 text-center text-sm text-ink-500">
        As sugestões da inteligência artificial são um apoio ao preenchimento. A conferência
        final continua sendo sua ou do seu contador.
      </p>
    </Section>
  )
}

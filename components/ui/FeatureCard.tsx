import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import Badge from './Badge'

type Props = {
  icon?: LucideIcon
  title: string
  description: string
  /** Exibe o selo de homologacao quando a funcionalidade ainda nao foi liberada. */
  pending?: boolean
  tone?: 'default' | 'ai'
  className?: string
}

export default function FeatureCard({
  icon: Icon,
  title,
  description,
  pending,
  tone = 'default',
  className,
}: Props) {
  return (
    <div
      className={cn(
        'h-full rounded-card border bg-white p-5 shadow-card transition-shadow duration-200 hover:shadow-card-hover',
        tone === 'ai' ? 'border-accent-200' : 'border-ink-200',
        className
      )}
    >
      {Icon && (
        <span
          className={cn(
            'mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg',
            tone === 'ai' ? 'bg-accent-50 text-accent-600' : 'bg-brand-50 text-brand-600'
          )}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <h3 className="text-base font-semibold text-ink-900">{title}</h3>
        {pending && <Badge tone="pending">Em homologação</Badge>}
      </div>

      <p className="mt-2 text-sm leading-relaxed text-ink-600">{description}</p>
    </div>
  )
}

import { cn } from '@/lib/utils'

type Tone = 'neutral' | 'brand' | 'ai' | 'pending' | 'demo'

const tones: Record<Tone, string> = {
  neutral: 'bg-ink-100 text-ink-700 border-ink-200',
  brand: 'bg-brand-50 text-brand-700 border-brand-200',
  ai: 'bg-accent-50 text-accent-700 border-accent-200',
  pending: 'bg-amber-50 text-amber-700 border-amber-200',
  demo: 'bg-ink-900 text-white border-ink-900',
}

type Props = {
  children: React.ReactNode
  tone?: Tone
  className?: string
}

export default function Badge({ children, tone = 'neutral', className }: Props) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold',
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  )
}

import { cn } from '@/lib/utils'

type SectionProps = {
  children: React.ReactNode
  id?: string
  className?: string
  containerClassName?: string
  'aria-labelledby'?: string
}

export function Section({
  children,
  id,
  className,
  containerClassName,
  ...rest
}: SectionProps) {
  return (
    <section id={id} className={cn('py-16 md:py-24', className)} {...rest}>
      <div className={cn('container mx-auto px-4 max-w-6xl', containerClassName)}>
        {children}
      </div>
    </section>
  )
}

type HeadingProps = {
  eyebrow?: string
  title: string
  description?: string
  id?: string
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  align = 'center',
  className,
}: HeadingProps) {
  return (
    <div
      className={cn(
        'max-w-3xl',
        align === 'center' ? 'mx-auto text-center' : 'text-left',
        className
      )}
    >
      {eyebrow && (
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-600 mb-3">
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className="text-3xl md:text-4xl font-bold text-ink-900 tracking-tight text-balance"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-lg text-ink-600 leading-relaxed">{description}</p>
      )}
    </div>
  )
}

type CardProps = {
  children: React.ReactNode
  className?: string
  as?: 'div' | 'article' | 'li'
}

export function Card({ children, className, as: Tag = 'div' }: CardProps) {
  return (
    <Tag
      className={cn(
        'rounded-xl border border-ink-200 bg-white p-6 transition-shadow duration-200 hover:shadow-md',
        className
      )}
    >
      {children}
    </Tag>
  )
}

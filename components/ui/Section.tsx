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
    <section id={id} className={cn('py-20 md:py-28', className)} {...rest}>
      <div className={cn('container mx-auto px-6 max-w-6xl', containerClassName)}>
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
  tone?: 'light' | 'dark'
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  align = 'center',
  tone = 'light',
  className,
}: HeadingProps) {
  return (
    <div
      className={cn(
        'max-w-2xl',
        align === 'center' ? 'mx-auto text-center' : 'text-left',
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            'mb-4 text-sm font-medium',
            tone === 'dark' ? 'text-brand-300' : 'text-brand-600'
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className={cn(
          'text-3xl font-semibold tracking-tight md:text-[2.5rem] md:leading-[1.15] text-balance',
          tone === 'dark' ? 'text-white' : 'text-ink-900'
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'mt-5 text-lg leading-relaxed',
            tone === 'dark' ? 'text-ink-300' : 'text-ink-600'
          )}
        >
          {description}
        </p>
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

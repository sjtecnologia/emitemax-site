import Link from 'next/link'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'md' | 'lg'

const variants: Record<Variant, string> = {
  primary: 'bg-brand-600 text-white hover:bg-brand-700',
  secondary: 'bg-white text-ink-800 border border-ink-300 hover:border-ink-400 hover:bg-ink-50',
  ghost: 'text-ink-700 hover:text-brand-700 hover:bg-ink-50',
}

const sizes: Record<Size, string> = {
  md: 'px-5 py-2.5 text-sm min-h-[44px]',
  lg: 'px-6 py-3 text-base min-h-[48px]',
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors duration-150 disabled:opacity-60 disabled:pointer-events-none'

type Props = {
  children: React.ReactNode
  href?: string
  external?: boolean
  variant?: Variant
  size?: Size
  className?: string
  onClick?: () => void
  type?: 'button' | 'submit'
  'aria-label'?: string
}

export default function Button({
  children,
  href,
  external,
  variant = 'primary',
  size = 'md',
  className,
  onClick,
  type = 'button',
  ...rest
}: Props) {
  const classes = cn(base, variants[variant], sizes[size], className)

  if (href && external) {
    return (
      <a href={href} className={classes} onClick={onClick} {...rest}>
        {children}
      </a>
    )
  }

  if (href) {
    return (
      <Link href={href} className={classes} onClick={onClick} {...rest}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} className={classes} onClick={onClick} {...rest}>
      {children}
    </button>
  )
}

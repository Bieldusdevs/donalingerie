import Link from 'next/link'
import { cn } from '@/lib/utils'

type Variant = 'gold' | 'outline' | 'dark' | 'ghost' | 'whatsapp'

const variants: Record<Variant, string> = {
  gold: 'btn-shine bg-gold-gradient bg-[length:200%_auto] text-noir font-semibold shadow-gold-soft hover:shadow-gold-glow hover:bg-right',
  outline: 'border border-noir/25 bg-transparent text-noir hover:border-gold hover:text-gold-dark',
  dark: 'bg-noir text-white hover:bg-noir-soft border border-noir',
  ghost: 'text-noir/70 hover:text-gold-dark',
  whatsapp: 'bg-[#25D366] text-white font-semibold shadow-[0_8px_30px_-6px_rgba(37,211,102,0.5)] hover:brightness-105',
}

interface BaseProps {
  variant?: Variant
  size?: 'sm' | 'md' | 'lg'
  className?: string
  children: React.ReactNode
}

const sizes = {
  sm: 'px-5 py-2.5 text-xs',
  md: 'px-7 py-3.5 text-sm',
  lg: 'px-9 py-4 text-sm sm:text-base',
}

export function ButtonLink({
  href,
  variant = 'gold',
  size = 'md',
  className,
  children,
  external,
}: BaseProps & { href: string; external?: boolean }) {
  return (
    <Link
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full font-poppins uppercase tracking-[0.18em] transition-all duration-300 active:scale-[0.98]',
        variants[variant],
        sizes[size],
        className,
      )}
    >
      {children}
    </Link>
  )
}

export function Button({
  variant = 'gold',
  size = 'md',
  className,
  children,
  ...props
}: BaseProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full font-poppins uppercase tracking-[0.18em] transition-all duration-300 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50',
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}

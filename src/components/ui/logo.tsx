import Link from 'next/link'
import { cn } from '@/lib/utils'

export function Logo({ dark = false, className }: { dark?: boolean; className?: string }) {
  return (
    <Link href="/" className={cn('group inline-flex flex-col items-start leading-none', className)}>
      <span
        className={cn(
          'font-serif text-2xl tracking-wide transition-colors duration-300 sm:text-[1.7rem]',
          dark ? 'text-white' : 'text-noir',
        )}
      >
        Dona
        <span className="gold-text italic"> Lingerie</span>
      </span>
      <span
        className={cn(
          'mt-1 font-poppins text-[8.5px] uppercase tracking-[0.42em]',
          dark ? 'text-white/50' : 'text-noir/45',
        )}
      >
        Boutique Premium
      </span>
    </Link>
  )
}

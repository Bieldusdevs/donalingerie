import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Stars({ rating, className, size = 14 }: { rating: number; className?: string; size?: number }) {
  return (
    <div className={cn('flex items-center gap-0.5', className)} aria-label={`${rating} de 5 estrelas`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          className={i <= Math.round(rating) ? 'fill-gold text-gold' : 'fill-noir/10 text-noir/10'}
        />
      ))}
    </div>
  )
}

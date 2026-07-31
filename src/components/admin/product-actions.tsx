'use client'

import { useTransition } from 'react'
import { Star } from 'lucide-react'
import { deleteProduct, toggleProductFeatured } from '@/actions'
import { ConfirmDeleteButton } from './ui'
import { cn } from '@/lib/utils'

export function DeleteProductButton({ id }: { id: string }) {
  return <ConfirmDeleteButton small onConfirm={() => deleteProduct(id)} />
}

export function FeaturedToggle({ id, featured }: { id: string; featured: boolean }) {
  const [pending, startTransition] = useTransition()
  return (
    <button
      onClick={() => startTransition(async () => { await toggleProductFeatured(id, !featured) })}
      disabled={pending}
      aria-label={featured ? 'Remover destaque' : 'Marcar como destaque'}
      className={cn('rounded-full p-2 transition hover:scale-110 disabled:opacity-50', featured ? 'text-gold' : 'text-noir/25 hover:text-gold/60')}
    >
      <Star size={18} className={featured ? 'fill-gold' : ''} />
    </button>
  )
}

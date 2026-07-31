'use client'

import Link from 'next/link'
import { Heart } from 'lucide-react'
import { useCart } from '@/components/store'
import { ProductCard } from '@/components/shop/product-card'
import type { Product } from '@/lib/types'

export function FavoritesClient({ products }: { products: Product[] }) {
  const { favorites, hydrated } = useCart()

  if (!hydrated) return null

  const list = products.filter((p) => favorites.includes(p.id))

  if (list.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-noir/15 bg-champagne-light px-8 py-24 text-center">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-white">
          <Heart size={26} className="text-gold-dark" />
        </div>
        <p className="font-serif text-2xl">Nenhum favorito ainda</p>
        <p className="mx-auto mt-2 max-w-sm text-sm text-noir/50">
          Toque no coração das peças que você amar e elas ficarão guardadas aqui.
        </p>
        <Link
          href="/loja"
          className="btn-shine mt-8 inline-block rounded-full bg-gold-gradient bg-[length:200%_auto] px-9 py-4 font-poppins text-xs font-semibold uppercase tracking-[0.2em] text-noir"
        >
          Descobrir Peças
        </Link>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
      {list.map((p, i) => (
        <ProductCard key={p.id} product={p} index={i} />
      ))}
    </div>
  )
}

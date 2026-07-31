'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Heart, ShoppingBag } from 'lucide-react'
import { cn, formatPrice, placeholderGradient } from '@/lib/utils'
import { Stars } from '@/components/ui/stars'
import { useCart } from '@/components/store'
import type { Product } from '@/lib/types'

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { addItem, favorites, toggleFavorite } = useCart()
  const isFav = favorites.includes(product.id)
  const cover = product.images[0]
  const discount = product.compare_at_price
    ? Math.round((1 - product.price / product.compare_at_price) * 100)
    : 0
  const isNew = Date.now() - new Date(product.created_at).getTime() < 30 * 86400000

  const quickAdd = () => {
    if (product.sizes.length > 1) return // leva até a página para escolher tamanho
    addItem({
      product_id: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: cover ?? null,
      size: product.sizes[0] ?? 'Único',
      color: product.colors[0]?.name ?? '',
    })
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: (index % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-luxe-sm transition-shadow duration-500 group-hover:shadow-luxe">
        <Link href={`/produto/${product.slug}`} aria-label={product.name}>
          {cover ? (
            <Image
              src={cover}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.07]"
            />
          ) : (
            <div
              className={cn(
                'flex h-full flex-col items-center justify-center bg-gradient-to-br transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]',
                placeholderGradient(product.name),
              )}
            >
              <span className="font-serif text-3xl italic text-noir/25">Dona</span>
              <span className="mt-2 font-poppins text-[9px] uppercase tracking-[0.35em] text-noir/30">
                {product.category_name}
              </span>
            </div>
          )}
        </Link>

        {/* Badges */}
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {discount > 0 && (
            <span className="rounded-full bg-noir px-3 py-1 font-poppins text-[10px] font-semibold uppercase tracking-wider text-gold">
              -{discount}%
            </span>
          )}
          {isNew && (
            <span className="rounded-full bg-white/90 px-3 py-1 font-poppins text-[10px] font-semibold uppercase tracking-wider text-noir backdrop-blur">
              Novo
            </span>
          )}
        </div>

        {/* Favorito */}
        <button
          onClick={() => toggleFavorite(product.id)}
          aria-label={isFav ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
          className="absolute right-3 top-3 rounded-full bg-white/85 p-2.5 backdrop-blur transition hover:scale-110"
        >
          <Heart size={16} className={cn('transition', isFav ? 'fill-[#C1354F] text-[#C1354F]' : 'text-noir/50')} />
        </button>

        {/* Quick add */}
        <div className="absolute inset-x-3 bottom-3 translate-y-3 opacity-0 transition-all duration-400 group-hover:translate-y-0 group-hover:opacity-100">
          {product.sizes.length > 1 ? (
            <Link
              href={`/produto/${product.slug}`}
              className="btn-shine flex items-center justify-center gap-2 rounded-full bg-white/95 py-3 font-poppins text-[11px] font-semibold uppercase tracking-[0.18em] text-noir backdrop-blur transition hover:bg-white"
            >
              <ShoppingBag size={14} className="text-gold-dark" />
              Escolher Tamanho
            </Link>
          ) : (
            <button
              onClick={quickAdd}
              className="btn-shine flex w-full items-center justify-center gap-2 rounded-full bg-white/95 py-3 font-poppins text-[11px] font-semibold uppercase tracking-[0.18em] text-noir backdrop-blur transition hover:bg-white"
            >
              <ShoppingBag size={14} className="text-gold-dark" />
              Adicionar à Sacola
            </button>
          )}
        </div>
      </div>

      <div className="px-1 pt-4">
        <p className="font-poppins text-[10px] uppercase tracking-[0.24em] text-gold-dark">{product.category_name}</p>
        <Link href={`/produto/${product.slug}`} className="mt-1 block">
          <h3 className="font-serif text-lg leading-snug transition-colors group-hover:text-gold-dark">
            {product.name}
          </h3>
        </Link>
        <div className="mt-1.5 flex items-center gap-2">
          <Stars rating={product.rating} size={12} />
          <span className="text-[11px] text-noir/40">({product.reviews_count})</span>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-base font-semibold">{formatPrice(product.price)}</span>
          {product.compare_at_price && (
            <span className="text-xs text-noir/40 line-through">{formatPrice(product.compare_at_price)}</span>
          )}
        </div>
        <p className="mt-0.5 text-[11px] text-noir/45">
          3x de {formatPrice(product.price / 3)} sem juros
        </p>
      </div>
    </motion.article>
  )
}

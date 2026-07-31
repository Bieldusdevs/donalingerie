'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  CalendarCheck, Check, ChevronDown, Copy, Heart, Minus, Plus, Ruler, Share2, ShoppingBag, Sparkles, Truck,
} from 'lucide-react'
import { incrementProductViews } from '@/actions'
import { useCart } from '@/components/store'
import { Stars } from '@/components/ui/stars'
import { SizeGuideTable } from './size-guide'
import { ProductReviews } from './product-reviews'
import { cn, formatPrice } from '@/lib/utils'
import type { Product, Settings, Testimonial } from '@/lib/types'

interface Props {
  product: Product
  reviews: Testimonial[]
  settings: Settings
}

export function ProductInfo({ product, reviews, settings }: Props) {
  const { addItem, favorites, toggleFavorite } = useCart()
  const [size, setSize] = useState<string | null>(product.sizes.length === 1 ? product.sizes[0] : null)
  const [color, setColor] = useState<string>(product.colors[0]?.name ?? '')
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const [sizeError, setSizeError] = useState(false)
  const [openSection, setOpenSection] = useState<string | null>('descricao')
  const [shared, setShared] = useState(false)

  const isFav = favorites.includes(product.id)
  const discount = product.compare_at_price
    ? Math.round((1 - product.price / product.compare_at_price) * 100)
    : 0

  // Registra visualização no Supabase
  useEffect(() => {
    void incrementProductViews(product.id)
  }, [product.id])

  const tryAdd = () => {
    if (!size) {
      setSizeError(true)
      return
    }
    addItem(
      {
        product_id: product.id,
        slug: product.slug,
        name: product.name,
        price: product.price,
        image: product.images[0] ?? null,
        size,
        color,
      },
      qty,
    )
    setAdded(true)
    setTimeout(() => setAdded(false), 2200)
  }

  const share = async () => {
    const url = window.location.href
    const data = { title: product.name, text: `Olha essa peça da Dona Lingerie: ${product.name}`, url }
    try {
      if (navigator.share) {
        await navigator.share(data)
      } else {
        await navigator.clipboard.writeText(url)
        setShared(true)
        setTimeout(() => setShared(false), 2000)
      }
    } catch {}
  }

  const sections = [
    { id: 'descricao', label: 'Descrição & Detalhes' },
    { id: 'medidas', label: 'Tabela de Medidas' },
    { id: 'avaliacoes', label: `Avaliações (${reviews.length})` },
  ]

  return (
    <div>
      <p className="overline-luxe">{product.category_name}</p>
      <h1 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">{product.name}</h1>

      <div className="mt-4 flex items-center gap-3">
        <Stars rating={product.rating} size={15} />
        <span className="text-sm text-noir/50">
          {product.rating.toFixed(1)} • {product.reviews_count + reviews.length} avaliações
        </span>
      </div>

      <div className="mt-6 flex items-baseline gap-3">
        <span className="font-serif text-4xl">{formatPrice(product.price)}</span>
        {product.compare_at_price && (
          <>
            <span className="text-lg text-noir/40 line-through">{formatPrice(product.compare_at_price)}</span>
            <span className="rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold text-gold-dark">-{discount}%</span>
          </>
        )}
      </div>
      <p className="mt-1.5 text-sm text-noir/50">
        em até <strong>3x de {formatPrice(product.price / 3)}</strong> sem juros
      </p>

      {/* Cores */}
      {product.colors.length > 0 && (
        <div className="mt-7">
          <p className="label-luxe">
            Cor: <span className="normal-case text-noir">{color}</span>
          </p>
          <div className="flex gap-2.5">
            {product.colors.map((c) => (
              <button
                key={c.hex + c.name}
                onClick={() => setColor(c.name)}
                aria-label={c.name}
                title={c.name}
                className={cn(
                  'h-9 w-9 rounded-full border-2 shadow-inner transition-all',
                  color === c.name ? 'scale-110 border-gold ring-2 ring-gold/30' : 'border-white ring-1 ring-noir/15 hover:scale-105',
                )}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Tamanhos */}
      {product.sizes.length > 0 && (
        <div className="mt-7">
          <div className="mb-2 flex items-center justify-between">
            <p className="label-luxe !mb-0">Tamanho {sizeError && !size && <span className="ml-2 text-red-500 normal-case tracking-normal">— selecione um tamanho</span>}</p>
            <button
              onClick={() => setOpenSection('medidas')}
              className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-gold-dark hover:text-gold"
            >
              <Ruler size={13} />
              Guia de medidas
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <button
                key={s}
                onClick={() => { setSize(s); setSizeError(false) }}
                className={cn(
                  'min-w-[52px] rounded-xl border px-4 py-3 text-sm font-medium transition-all',
                  size === s
                    ? 'border-noir bg-noir text-gold'
                    : sizeError
                      ? 'border-red-300 text-noir/60 hover:border-noir'
                      : 'border-noir/15 text-noir/65 hover:border-noir/50',
                )}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Quantidade + Comprar */}
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <div className="flex items-center rounded-full border border-noir/15">
          <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Diminuir quantidade" className="p-3 px-4 text-noir/50 hover:text-noir">
            <Minus size={15} />
          </button>
          <span className="w-8 text-center text-sm font-semibold">{qty}</span>
          <button onClick={() => setQty((q) => Math.min(product.stock || 99, q + 1))} aria-label="Aumentar quantidade" className="p-3 px-4 text-noir/50 hover:text-noir">
            <Plus size={15} />
          </button>
        </div>

        <button
          onClick={tryAdd}
          className={cn(
            'btn-shine flex flex-1 items-center justify-center gap-2.5 rounded-full py-4 font-poppins text-xs font-semibold uppercase tracking-[0.18em] transition-all sm:flex-none sm:px-12',
            added ? 'bg-emerald-600 text-white' : 'bg-gold-gradient bg-[length:200%_auto] text-noir shadow-gold-soft hover:bg-right',
          )}
        >
          {added ? (
            <>
              <Check size={16} /> Adicionado!
            </>
          ) : (
            <>
              <ShoppingBag size={16} /> Adicionar à Sacola
            </>
          )}
        </button>

        <button
          onClick={() => toggleFavorite(product.id)}
          aria-label="Favoritar"
          className={cn(
            'rounded-full border p-4 transition',
            isFav ? 'border-[#C1354F]/30 bg-[#C1354F]/8' : 'border-noir/15 hover:border-noir/40',
          )}
        >
          <Heart size={18} className={isFav ? 'fill-[#C1354F] text-[#C1354F]' : 'text-noir/60'} />
        </button>
        <button
          onClick={share}
          aria-label="Compartilhar"
          className="rounded-full border border-noir/15 p-4 transition hover:border-noir/40"
        >
          {shared ? <Check size={18} className="text-emerald-600" /> : <Share2 size={18} className="text-noir/60" />}
        </button>
      </div>

      {product.stock > 0 && product.stock <= 5 && (
        <p className="mt-3 text-xs font-medium text-[#C1354F]">
          Últimas {product.stock} unidades — garanta a sua!
        </p>
      )}

      {/* Benefícios */}
      <div className="mt-8 grid grid-cols-3 gap-3">
        {[
          { icon: Truck, label: 'Entrega combinada' },
          { icon: CalendarCheck, label: 'Prove em casa' },
          { icon: Sparkles, label: 'Embalagem premium' },
        ].map((b) => (
          <div key={b.label} className="rounded-2xl bg-champagne-light p-4 text-center">
            <b.icon size={18} className="mx-auto text-gold-dark" />
            <p className="mt-2 text-[10.5px] font-medium uppercase tracking-[0.12em] text-noir/60">{b.label}</p>
          </div>
        ))}
      </div>

      <a
        href="/agendamento"
        className="mt-5 block rounded-2xl border border-gold/30 bg-gold/5 p-4 text-center transition hover:bg-gold/10"
      >
        <span className="font-serif text-lg">Prefere experimentar em casa?</span>
        <span className="mt-1 block font-poppins text-[11px] uppercase tracking-[0.2em] text-gold-dark">
          Agende uma visita exclusiva →
        </span>
      </a>

      {/* Acordeões */}
      <div className="mt-9 divide-y divide-noir/8 border-y border-noir/8">
        {sections.map((s) => (
          <div key={s.id}>
            <button
              onClick={() => setOpenSection(openSection === s.id ? null : s.id)}
              className="flex w-full items-center justify-between py-5 text-left font-poppins text-xs font-semibold uppercase tracking-[0.18em] text-noir/75 hover:text-noir"
            >
              {s.label}
              <ChevronDown size={16} className={cn('transition-transform duration-300', openSection === s.id && 'rotate-180')} />
            </button>
            <AnimatePresence initial={false}>
              {openSection === s.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pb-7">
                    {s.id === 'descricao' && (
                      <p className="whitespace-pre-line text-sm leading-relaxed text-noir/70">{product.description}</p>
                    )}
                    {s.id === 'medidas' && <SizeGuideTable />}
                    {s.id === 'avaliacoes' && (
                      <ProductReviews productId={product.id} productName={product.name} reviews={reviews} />
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  )
}

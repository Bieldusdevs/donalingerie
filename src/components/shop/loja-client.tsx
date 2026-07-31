'use client'

import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, SlidersHorizontal, X } from 'lucide-react'
import { cn, formatPrice } from '@/lib/utils'
import { ProductCard } from './product-card'
import type { Category, Product } from '@/lib/types'

type Sort = 'relevancia' | 'menor-preco' | 'maior-preco' | 'recentes'

const SORTS: { value: Sort; label: string }[] = [
  { value: 'relevancia', label: 'Relevância' },
  { value: 'menor-preco', label: 'Menor preço' },
  { value: 'maior-preco', label: 'Maior preço' },
  { value: 'recentes', label: 'Mais recentes' },
]

interface Props {
  products: Product[]
  categories: Category[]
  initialCategory?: string
  initialSearch?: string
}

export function LojaClient({ products, categories, initialCategory, initialSearch }: Props) {
  const [category, setCategory] = useState(initialCategory ?? 'todas')
  const [size, setSize] = useState<string>('todos')
  const [sort, setSort] = useState<Sort>('relevancia')
  const [filtersOpen, setFiltersOpen] = useState(false)

  const allSizes = useMemo(
    () => Array.from(new Set(products.flatMap((p) => p.sizes))).slice(0, 12),
    [products],
  )

  const filtered = useMemo(() => {
    let list = [...products]
    if (category !== 'todas') list = list.filter((p) => p.category === category)
    if (initialSearch) {
      const s = initialSearch.toLowerCase()
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(s) ||
          p.description.toLowerCase().includes(s) ||
          p.category_name.toLowerCase().includes(s),
      )
    }
    if (size !== 'todos') list = list.filter((p) => p.sizes.includes(size))
    switch (sort) {
      case 'menor-preco':
        list.sort((a, b) => a.price - b.price)
        break
      case 'maior-preco':
        list.sort((a, b) => b.price - a.price)
        break
      case 'recentes':
        list.sort((a, b) => +new Date(b.created_at) - +new Date(a.created_at))
        break
      default:
        list.sort((a, b) => Number(b.featured) - Number(a.featured))
    }
    return list
  }, [products, category, size, sort, initialSearch])

  return (
    <div>
      {/* Barra de filtros */}
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <button
          onClick={() => setFiltersOpen(true)}
          className="flex items-center gap-2 rounded-full border border-noir/15 px-5 py-2.5 font-poppins text-xs uppercase tracking-[0.16em] text-noir/70 transition hover:border-gold hover:text-gold-dark lg:hidden"
        >
          <SlidersHorizontal size={15} />
          Filtros
        </button>

        <div className="hidden flex-wrap items-center gap-2 lg:flex">
          <FilterChip active={category === 'todas'} onClick={() => setCategory('todas')}>
            Todas
          </FilterChip>
          {categories.map((c) => (
            <FilterChip key={c.slug} active={category === c.slug} onClick={() => setCategory(c.slug)}>
              {c.name}
            </FilterChip>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-3">
          <p className="hidden text-xs text-noir/45 sm:block">
            {filtered.length} {filtered.length === 1 ? 'peça' : 'peças'}
          </p>
          <div className="relative">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="appearance-none rounded-full border border-noir/15 bg-white py-2.5 pl-5 pr-10 text-xs font-medium text-noir/70 outline-none transition hover:border-gold focus:border-gold"
              aria-label="Ordenar"
            >
              {SORTS.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
            <ChevronDown size={14} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-noir/40" />
          </div>
        </div>
      </div>

      <div className="grid gap-10 lg:grid-cols-[220px_1fr]">
        {/* Sidebar desktop */}
        <aside className="hidden space-y-8 lg:block">
          <div>
            <h3 className="overline-luxe mb-4">Tamanho</h3>
            <div className="flex flex-wrap gap-2">
              <SizeChip active={size === 'todos'} onClick={() => setSize('todos')}>
                Todos
              </SizeChip>
              {allSizes.map((s) => (
                <SizeChip key={s} active={size === s} onClick={() => setSize(s)}>
                  {s}
                </SizeChip>
              ))}
            </div>
          </div>
          <div className="rounded-2xl bg-champagne p-5">
            <p className="font-serif text-lg leading-snug">Em dúvida sobre tamanhos?</p>
            <p className="mt-2 text-xs leading-relaxed text-noir/55">
              Agende uma visita e descubra sua medida perfeita com nossa consultora.
            </p>
            <a
              href="/agendamento"
              className="mt-4 inline-block font-poppins text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-dark hover:text-gold"
            >
              Agendar visita →
            </a>
          </div>
        </aside>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-noir/15 bg-champagne-light px-8 py-24 text-center">
            <p className="font-serif text-2xl">Nenhuma peça encontrada</p>
            <p className="mt-2 text-sm text-noir/50">Ajuste os filtros ou explore outras categorias.</p>
            <button
              onClick={() => {
                setCategory('todas')
                setSize('todos')
              }}
              className="mt-6 font-poppins text-xs uppercase tracking-[0.18em] text-gold-dark hover:text-gold"
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3">
            {filtered.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        )}
      </div>

      {/* Drawer de filtros mobile */}
      <AnimatePresence>
        {filtersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setFiltersOpen(false)}
              className="fixed inset-0 z-[80] bg-noir/40 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 280 }}
              className="fixed left-0 top-0 z-[90] h-full w-[85%] max-w-xs overflow-y-auto bg-white p-6 lg:hidden"
              data-lenis-prevent
            >
              <div className="mb-6 flex items-center justify-between">
                <h3 className="font-serif text-xl">Filtros</h3>
                <button onClick={() => setFiltersOpen(false)} aria-label="Fechar" className="rounded-full p-2 text-noir/50 hover:bg-champagne">
                  <X size={18} />
                </button>
              </div>
              <h4 className="overline-luxe mb-3">Categoria</h4>
              <div className="flex flex-wrap gap-2">
                <FilterChip active={category === 'todas'} onClick={() => setCategory('todas')}>
                  Todas
                </FilterChip>
                {categories.map((c) => (
                  <FilterChip key={c.slug} active={category === c.slug} onClick={() => setCategory(c.slug)}>
                    {c.name}
                  </FilterChip>
                ))}
              </div>
              <h4 className="overline-luxe mb-3 mt-8">Tamanho</h4>
              <div className="flex flex-wrap gap-2">
                <SizeChip active={size === 'todos'} onClick={() => setSize('todos')}>
                  Todos
                </SizeChip>
                {allSizes.map((s) => (
                  <SizeChip key={s} active={size === s} onClick={() => setSize(s)}>
                    {s}
                  </SizeChip>
                ))}
              </div>
              <button
                onClick={() => setFiltersOpen(false)}
                className="btn-shine mt-10 w-full rounded-full bg-gold-gradient bg-[length:200%_auto] py-3.5 font-poppins text-xs font-semibold uppercase tracking-[0.2em] text-noir"
              >
                Ver {filtered.length} peças
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

function FilterChip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'rounded-full border px-4 py-2 text-xs font-medium transition-all duration-300',
        active
          ? 'border-noir bg-noir text-gold'
          : 'border-noir/15 bg-white text-noir/65 hover:border-gold/60 hover:text-noir',
      )}
    >
      {children}
    </button>
  )
}

function SizeChip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'min-w-[42px] rounded-lg border px-2.5 py-2 text-xs font-medium transition-all',
        active
          ? 'border-gold bg-gold/10 text-gold-dark'
          : 'border-noir/12 text-noir/55 hover:border-gold/50 hover:text-noir',
      )}
    >
      {children}
    </button>
  )
}

export function PriceRange({ min, max }: { min: number; max: number }) {
  return (
    <span className="text-xs text-noir/45">
      {formatPrice(min)} — {formatPrice(max)}
    </span>
  )
}

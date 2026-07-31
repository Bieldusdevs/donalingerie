import type { Product } from '@/lib/types'
import { ProductCard } from './product-card'

export function ProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-noir/15 bg-champagne-light px-8 py-20 text-center">
        <p className="font-serif text-2xl">Nenhuma peça encontrada</p>
        <p className="mt-2 text-sm text-noir/50">Ajuste os filtros ou explore outras categorias.</p>
      </div>
    )
  }
  return (
    <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
      {products.map((p, i) => (
        <ProductCard key={p.id} product={p} index={i} />
      ))}
    </div>
  )
}

import type { Metadata } from 'next'
import { getCategories, getProducts } from '@/lib/data'
import { LojaClient } from '@/components/shop/loja-client'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Loja — Lingerie Premium',
  description:
    'Explore conjuntos, renda, sensuais, plus size, modeladores e pijamas. Lingerie premium com curadoria exclusiva.',
}

interface Props {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export default async function LojaPage({ searchParams }: Props) {
  const params = await searchParams
  const categoria = typeof params.categoria === 'string' ? params.categoria : undefined
  const q = typeof params.q === 'string' ? params.q : undefined

  const [products, categories] = await Promise.all([getProducts(), getCategories()])

  return (
    <div className="bg-champagne-light">
      {/* Header editorial */}
      <div className="border-b border-noir/6 bg-white">
        <div className="container-luxe py-14 text-center md:py-20">
          <p className="overline-luxe mb-4">Loja Virtual</p>
          <h1 className="headline-serif">
            {q ? (
              <>Resultados para <span className="gold-text italic">“{q}”</span></>
            ) : (
              <>Peças que celebram <span className="gold-text italic">você</span></>
            )}
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-noir/55">
            Curadoria premium em renda, cetim e microfibra. Compre online ou agende uma visita para
            experimentar em casa.
          </p>
        </div>
      </div>

      <div className="container-luxe py-12 md:py-16">
        <LojaClient
          products={products}
          categories={categories}
          initialCategory={categoria}
          initialSearch={q}
        />
      </div>
    </div>
  )
}

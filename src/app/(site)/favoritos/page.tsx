import type { Metadata } from 'next'
import { getProducts } from '@/lib/data'
import { FavoritesClient } from '@/components/favorites-client'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Meus Favoritos',
  description: 'As peças que você guardou com carinho.',
  robots: { index: false },
}

export default async function FavoritosPage() {
  const products = await getProducts()
  return (
    <div className="bg-white">
      <div className="border-b border-noir/6 bg-champagne-light">
        <div className="container-luxe py-14 text-center">
          <p className="overline-luxe mb-3">Sua seleção</p>
          <h1 className="headline-serif">Meus <span className="gold-text italic">Favoritos</span></h1>
        </div>
      </div>
      <div className="container-luxe py-12 md:py-16">
        <FavoritesClient products={products} />
      </div>
    </div>
  )
}

import { ArrowRight } from 'lucide-react'
import { SectionHeading } from '@/components/ui/section-heading'
import { ButtonLink } from '@/components/ui/button'
import { ProductGrid } from '@/components/shop/product-grid'
import type { Product } from '@/lib/types'

export function FeaturedProducts({ products }: { products: Product[] }) {
  return (
    <section className="section-padding bg-white">
      <div className="container-luxe">
        <SectionHeading
          overline="Curadoria"
          title="Peças em |Destaque|"
          description="A seleção mais desejada da estação — escolhida a dedo por nossas consultoras."
        />
        <ProductGrid products={products} />
        <div className="mt-14 text-center">
          <ButtonLink href="/loja" variant="dark" size="lg">
            Ver Toda a Loja
            <ArrowRight size={16} />
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}

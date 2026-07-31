import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getProductBySlug, getProductReviews, getProducts, getRelatedProducts, getSettings } from '@/lib/data'
import { ProductGallery } from '@/components/shop/product-gallery'
import { ProductInfo } from '@/components/shop/product-info'
import { SectionHeading } from '@/components/ui/section-heading'
import { ProductGrid } from '@/components/shop/product-grid'
import { formatPrice, SITE_URL } from '@/lib/utils'
import { ChevronRight } from 'lucide-react'

export const revalidate = 60

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const products = await getProducts({ limit: 30 })
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const product = await getProductBySlug(slug)
  if (!product) return { title: 'Produto não encontrado' }
  const firstLine = product.description.split('\n')[0] || `${product.name} — lingerie premium.`
  return {
    title: product.name,
    description: firstLine.slice(0, 160),
    openGraph: {
      title: product.name,
      description: firstLine.slice(0, 160),
      images: product.images[0] ? [{ url: product.images[0] }] : [{ url: '/images/og.jpg' }],
    },
  }
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params
  const product = await getProductBySlug(slug)
  if (!product) notFound()

  const [reviews, related, settings] = await Promise.all([
    getProductReviews(product.id),
    getRelatedProducts(product, 4),
    getSettings(),
  ])

  const discount = product.compare_at_price
    ? Math.round((1 - product.price / product.compare_at_price) * 100)
    : 0

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description.slice(0, 300),
    image: product.images.length > 0 ? product.images : [`${SITE_URL}/images/og.jpg`],
    category: product.category_name,
    brand: { '@type': 'Brand', name: 'Dona Lingerie' },
    offers: {
      '@type': 'Offer',
      url: `${SITE_URL}/produto/${product.slug}`,
      priceCurrency: 'BRL',
      price: product.price.toFixed(2),
      availability: product.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: product.rating.toFixed(1),
      reviewCount: Math.max(1, product.reviews_count + reviews.length),
    },
  }

  return (
    <div className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Breadcrumb */}
      <nav className="border-b border-noir/6 bg-champagne-light" aria-label="Breadcrumb">
        <div className="container-luxe flex items-center gap-2 py-4 text-xs text-noir/50">
          <Link href="/" className="hover:text-gold-dark">Início</Link>
          <ChevronRight size={12} />
          <Link href="/loja" className="hover:text-gold-dark">Loja</Link>
          <ChevronRight size={12} />
          <Link href={`/loja?categoria=${product.category}`} className="hover:text-gold-dark">
            {product.category_name}
          </Link>
          <ChevronRight size={12} />
          <span className="max-w-[40vw] truncate font-medium text-noir/80">{product.name}</span>
        </div>
      </nav>

      <div className="container-luxe grid gap-12 py-12 md:py-16 lg:grid-cols-2 lg:gap-16">
        <ProductGallery
          images={product.images}
          name={product.name}
          categoryName={product.category_name}
          discount={discount}
        />
        <ProductInfo product={product} reviews={reviews} settings={settings} />
      </div>

      {related.length > 0 && (
        <section className="section-padding border-t border-noir/6 bg-champagne-light">
          <div className="container-luxe">
            <SectionHeading overline="Complete o Look" title="Você também vai |amar|" />
            <ProductGrid products={related} />
          </div>
        </section>
      )}
    </div>
  )
}

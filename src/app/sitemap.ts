import type { MetadataRoute } from 'next'
import { getProducts, getCategories } from '@/lib/data'
import { SITE_URL } from '@/lib/utils'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, categories] = await Promise.all([getProducts(), getCategories()])

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/loja`, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE_URL}/agendamento`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/consultoria`, changeFrequency: 'monthly', priority: 0.7 },
  ]

  const categoryRoutes: MetadataRoute.Sitemap = categories.map((c) => ({
    url: `${SITE_URL}/loja?categoria=${c.slug}`,
    changeFrequency: 'weekly',
    priority: 0.7,
  }))

  const productRoutes: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${SITE_URL}/produto/${p.slug}`,
    lastModified: p.created_at,
    changeFrequency: 'weekly',
    priority: 0.8,
  }))

  return [...staticRoutes, ...categoryRoutes, ...productRoutes]
}

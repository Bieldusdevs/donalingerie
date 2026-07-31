import { createClient, isSupabaseServerConfigured } from './supabase/server'
import { createAdminClient } from './supabase/admin'
import { DEFAULT_SETTINGS } from './constants'
import { PLACEHOLDER_PRODUCTS, PLACEHOLDER_TESTIMONIALS } from './placeholders'
import type {
  Appointment,
  Category,
  Coupon,
  Order,
  Product,
  Settings,
  Testimonial,
} from './types'

// ── Normalização ─────────────────────────────────────────────

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function normalizeProduct(row: any): Product {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    description: row.description ?? '',
    price: Number(row.price ?? 0),
    compare_at_price: row.compare_at_price != null ? Number(row.compare_at_price) : null,
    stock: Number(row.stock ?? 0),
    sizes: Array.isArray(row.sizes) ? row.sizes : [],
    colors: Array.isArray(row.colors) ? row.colors : [],
    images: Array.isArray(row.images) ? row.images : [],
    category: row.categories?.slug ?? row.category_slug ?? '',
    category_id: row.category_id ?? null,
    category_name: row.categories?.name ?? row.category_name ?? '',
    featured: Boolean(row.featured),
    active: Boolean(row.active ?? true),
    views: Number(row.views ?? 0),
    created_at: row.created_at ?? new Date().toISOString(),
    rating: Number(row.rating ?? 4.9),
    reviews_count: Number(row.reviews_count ?? 0),
  }
}

// ── Configurações ────────────────────────────────────────────

export async function getSettings(): Promise<Settings> {
  if (!isSupabaseServerConfigured) return { ...DEFAULT_SETTINGS }
  try {
    const supabase = await createClient()
    const { data, error } = await supabase.from('settings').select('key, value')
    if (error) throw error
    const map: Settings = { ...DEFAULT_SETTINGS }
    for (const row of data ?? []) {
      if (row.value !== null && row.value !== '') map[row.key] = row.value
    }
    return map
  } catch {
    return { ...DEFAULT_SETTINGS }
  }
}

// ── Produtos ─────────────────────────────────────────────────

export interface ProductQuery {
  category?: string
  featured?: boolean
  limit?: number
  ids?: string[]
  search?: string
}

export async function getProducts(query: ProductQuery = {}): Promise<Product[]> {
  if (!isSupabaseServerConfigured) {
    return filterPlaceholders(PLACEHOLDER_PRODUCTS, query)
  }
  try {
    const supabase = await createClient()
    let q = supabase
      .from('products')
      .select('*, categories(name, slug)')
      .eq('active', true)
      .order('featured', { ascending: false })
      .order('created_at', { ascending: false })

    if (query.featured) q = q.eq('featured', true)
    if (query.limit) q = q.limit(query.limit)
    if (query.ids && query.ids.length > 0) q = q.in('id', query.ids)
    if (query.search) q = q.ilike('name', `%${query.search}%`)

    const { data, error } = await q
    if (error) throw error
    let products = (data ?? []).map(normalizeProduct)
    if (query.category) {
      products = products.filter((p) => p.category === query.category)
    }
    return products
  } catch {
    return filterPlaceholders(PLACEHOLDER_PRODUCTS, query)
  }
}

function filterPlaceholders(products: Product[], query: ProductQuery): Product[] {
  let list = [...products]
  if (query.category) list = list.filter((p) => p.category === query.category)
  if (query.featured) list = list.filter((p) => p.featured)
  if (query.search) {
    const s = query.search.toLowerCase()
    list = list.filter((p) => p.name.toLowerCase().includes(s))
  }
  if (query.ids) list = list.filter((p) => query.ids!.includes(p.id))
  if (query.limit) list = list.slice(0, query.limit)
  return list
}

export async function getFeaturedProducts(limit = 8): Promise<Product[]> {
  return getProducts({ featured: true, limit })
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (!isSupabaseServerConfigured) {
    return PLACEHOLDER_PRODUCTS.find((p) => p.slug === slug) ?? null
  }
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('products')
      .select('*, categories(name, slug)')
      .eq('slug', slug)
      .eq('active', true)
      .maybeSingle()
    if (error || !data) throw error ?? new Error('not found')
    return normalizeProduct(data)
  } catch {
    return PLACEHOLDER_PRODUCTS.find((p) => p.slug === slug) ?? null
  }
}

export async function getRelatedProducts(product: Product, limit = 4): Promise<Product[]> {
  const related = await getProducts({ category: product.category, limit: limit + 1 })
  return related.filter((p) => p.id !== product.id).slice(0, limit)
}

export async function getCategories(): Promise<Category[]> {
  if (!isSupabaseServerConfigured) {
    const { CATEGORY_LIST } = await import('./constants')
    return CATEGORY_LIST.map((c, i) => ({ id: `cat-${i}`, image: null, ...c }))
  }
  try {
    const supabase = await createClient()
    const { data, error } = await supabase.from('categories').select('*').order('name')
    if (error) throw error
    return (data ?? []) as Category[]
  } catch {
    const { CATEGORY_LIST } = await import('./constants')
    return CATEGORY_LIST.map((c, i) => ({ id: `cat-${i}`, image: null, ...c }))
  }
}

// ── Depoimentos / Avaliações ─────────────────────────────────

export async function getTestimonials(limit = 8): Promise<Testimonial[]> {
  if (!isSupabaseServerConfigured) return PLACEHOLDER_TESTIMONIALS.slice(0, limit)
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('testimonials')
      .select('*')
      .eq('approved', true)
      .is('product_id', null)
      .order('created_at', { ascending: false })
      .limit(limit)
    if (error) throw error
    const rows = (data ?? []) as Testimonial[]
    return rows.length > 0 ? rows : PLACEHOLDER_TESTIMONIALS.slice(0, limit)
  } catch {
    return PLACEHOLDER_TESTIMONIALS.slice(0, limit)
  }
}

export async function getProductReviews(productId: string): Promise<Testimonial[]> {
  if (!isSupabaseServerConfigured) return []
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('testimonials')
      .select('*')
      .eq('approved', true)
      .eq('product_id', productId)
      .order('created_at', { ascending: false })
      .limit(12)
    if (error) throw error
    return (data ?? []) as Testimonial[]
  } catch {
    return []
  }
}

// ── Dados do painel administrativo ───────────────────────────

async function adminDb() {
  const { hasServiceRole } = await import('./supabase/admin')
  if (hasServiceRole) return createAdminClient()
  return createClient()
}

export async function getAdminStats() {
  const supabase = await adminDb()
  const [products, appointments, orders, testimonials] = await Promise.all([
    supabase.from('products').select('id', { count: 'exact', head: true }),
    supabase.from('appointments').select('id, status', { count: 'exact' }),
    supabase.from('orders').select('total, status'),
    supabase.from('testimonials').select('id', { count: 'exact', head: true }),
  ])

  const appointmentRows = (appointments.data ?? []) as { id: string; status: string }[]
  const orderRows = (orders.data ?? []) as { total: number; status: string }[]

  return {
    totalProducts: products.count ?? 0,
    totalAppointments: appointmentRows.length,
    pendingAppointments: appointmentRows.filter((a) => a.status === 'pendente').length,
    totalOrders: orderRows.length,
    revenue: orderRows.filter((o) => o.status === 'pago').reduce((s, o) => s + Number(o.total), 0),
    totalTestimonials: testimonials.count ?? 0,
  }
}

export async function getAdminAppointments(status?: string): Promise<Appointment[]> {
  const supabase = await adminDb()
  let q = supabase.from('appointments').select('*').order('date', { ascending: true }).order('time', { ascending: true })
  if (status && status !== 'todos') q = q.eq('status', status)
  const { data, error } = await q
  if (error) return []
  return (data ?? []) as Appointment[]
}

export async function getAdminOrders(limit = 20): Promise<Order[]> {
  const supabase = await adminDb()
  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(limit)
  if (error) return []
  return (data ?? []) as Order[]
}

export async function getTopProducts(limit = 5): Promise<Product[]> {
  const supabase = await adminDb()
  const { data, error } = await supabase
    .from('products')
    .select('*, categories(name, slug)')
    .order('views', { ascending: false })
    .limit(limit)
  if (error) return []
  return (data ?? []).map(normalizeProduct)
}

export async function getAdminProducts(search?: string): Promise<Product[]> {
  const supabase = await adminDb()
  let q = supabase
    .from('products')
    .select('*, categories(name, slug)')
    .order('created_at', { ascending: false })
  if (search) q = q.ilike('name', `%${search}%`)
  const { data, error } = await q
  if (error) return []
  return (data ?? []).map(normalizeProduct)
}

export async function getAdminProduct(id: string): Promise<Product | null> {
  const supabase = await adminDb()
  const { data, error } = await supabase
    .from('products')
    .select('*, categories(name, slug)')
    .eq('id', id)
    .maybeSingle()
  if (error || !data) return null
  return normalizeProduct(data)
}

export async function getAdminTestimonials(): Promise<Testimonial[]> {
  const supabase = await adminDb()
  const { data, error } = await supabase
    .from('testimonials')
    .select('*, products(name)')
    .order('created_at', { ascending: false })
  if (error) return []
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (data ?? []).map((t: any) => ({ ...t, product_name: t.products?.name ?? null })) as Testimonial[]
}

export async function getAdminCoupons(): Promise<Coupon[]> {
  const supabase = await adminDb()
  const { data, error } = await supabase
    .from('coupons')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) return []
  return (data ?? []) as Coupon[]
}

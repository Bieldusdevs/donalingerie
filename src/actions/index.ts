'use server'

import { revalidatePath } from 'next/cache'
import { createClient, isSupabaseServerConfigured } from '@/lib/supabase/server'
import { createAdminClient, hasServiceRole } from '@/lib/supabase/admin'
import { slugify } from '@/lib/utils'
import type { ActionResult, OrderItem } from '@/lib/types'

// ── Helpers ──────────────────────────────────────────────────

async function getDb() {
  if (hasServiceRole) return createAdminClient()
  return createClient()
}

/** Verifica se a requisição vem de um administrador autenticado */
async function requireAdmin(): Promise<{ ok: boolean; error?: string }> {
  if (!isSupabaseServerConfigured) return { ok: false, error: 'Supabase não configurado.' }
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user?.email) return { ok: false, error: 'Não autenticado.' }

    const db = await getDb()
    const { data } = await db
      .from('admins')
      .select('id')
      .eq('email', user.email)
      .maybeSingle()
    if (!data) return { ok: false, error: 'Acesso não autorizado.' }
    return { ok: true }
  } catch {
    return { ok: false, error: 'Falha na verificação de acesso.' }
  }
}

function revalidateSite() {
  revalidatePath('/', 'layout')
  revalidatePath('/')
  revalidatePath('/loja')
}

// ═══════════════════════════════════════════════════════════
// AÇÕES PÚBLICAS
// ═══════════════════════════════════════════════════════════

export interface AppointmentInput {
  name: string
  whatsapp: string
  address: string
  city: string
  date: string
  time: string
  size: string
  preferences: string[]
  notes: string
}

export async function createAppointment(input: AppointmentInput): Promise<ActionResult> {
  if (!input.name?.trim() || !input.whatsapp?.trim() || !input.address?.trim() || !input.city?.trim() || !input.date || !input.time) {
    return { ok: false, error: 'Preencha todos os campos obrigatórios.' }
  }
  if (!isSupabaseServerConfigured) {
    return { ok: true, demo: true }
  }
  try {
    const db = await getDb()
    const { error } = await db.from('appointments').insert({
      name: input.name.trim(),
      whatsapp: input.whatsapp.trim(),
      address: input.address.trim(),
      city: input.city.trim(),
      date: input.date,
      time: input.time,
      size: input.size || null,
      preferences: input.preferences ?? [],
      notes: input.notes?.trim() || null,
      status: 'pendente',
    })
    if (error) throw error
    revalidatePath('/admin/agendamentos')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: 'Não foi possível salvar o agendamento. Tente novamente.' }
  }
}

export interface ReviewInput {
  product_id: string
  name: string
  city: string
  rating: number
  text: string
}

export async function submitReview(input: ReviewInput): Promise<ActionResult> {
  if (!input.name?.trim() || !input.text?.trim() || input.rating < 1) {
    return { ok: false, error: 'Preencha nome, avaliação e comentário.' }
  }
  if (!isSupabaseServerConfigured) return { ok: true, demo: true }
  try {
    const db = await getDb()
    const { error } = await db.from('testimonials').insert({
      product_id: input.product_id,
      name: input.name.trim(),
      city: input.city?.trim() || null,
      rating: Math.min(5, Math.max(1, input.rating)),
      text: input.text.trim(),
      approved: false,
    })
    if (error) throw error
    return { ok: true }
  } catch {
    return { ok: false, error: 'Não foi possível enviar sua avaliação.' }
  }
}

export async function joinVip(email: string, whatsapp: string, tag = 'vip'): Promise<ActionResult> {
  if (!email?.includes('@') && !whatsapp?.trim()) {
    return { ok: false, error: 'Informe um e-mail ou WhatsApp válido.' }
  }
  if (!isSupabaseServerConfigured) return { ok: true, demo: true }
  try {
    const db = await getDb()
    const { error } = await db.from('leads').insert({
      email: email?.trim() || null,
      whatsapp: whatsapp?.trim() || null,
      tag,
    })
    if (error) throw error
    return { ok: true }
  } catch {
    return { ok: false, error: 'Não foi possível concluir a inscrição.' }
  }
}

export interface CouponValidation {
  valid: boolean
  type?: 'percent' | 'fixed'
  value?: number
  message: string
}

export async function validateCoupon(code: string): Promise<CouponValidation> {
  const normalized = code.trim().toUpperCase()
  if (!normalized) return { valid: false, message: 'Informe um código.' }

  if (!isSupabaseServerConfigured) {
    // Modo demonstração
    if (normalized === 'DONA10') return { valid: true, type: 'percent', value: 10, message: 'Cupom aplicado: 10% de desconto' }
    return { valid: false, message: 'Cupom inválido ou expirado.' }
  }
  try {
    const db = await getDb()
    const { data, error } = await db.rpc('validate_coupon', { p_code: normalized })
    if (error) throw error
    const row = Array.isArray(data) ? data[0] : data
    if (!row) return { valid: false, message: 'Cupom inválido ou expirado.' }
    return {
      valid: true,
      type: row.type,
      value: Number(row.value),
      message:
        row.type === 'percent'
          ? `Cupom aplicado: ${row.value}% de desconto`
          : `Cupom aplicado: R$ ${Number(row.value).toFixed(2)} de desconto`,
    }
  } catch {
    return { valid: false, message: 'Não foi possível validar o cupom.' }
  }
}

export async function incrementProductViews(productId: string): Promise<void> {
  if (!isSupabaseServerConfigured) return
  try {
    const db = await getDb()
    await db.rpc('increment_views', { p_product_id: productId })
  } catch {
    // silencioso
  }
}

export interface OrderInput {
  customer: {
    name: string
    whatsapp: string
    email?: string
    address?: string
    city?: string
    notes?: string
  }
  items: OrderItem[]
  subtotal: number
  discount: number
  total: number
  coupon?: string | null
  payment_method: 'mercadopago' | 'whatsapp'
}

export async function createOrder(input: OrderInput): Promise<ActionResult<{ id: string }>> {
  if (!input.customer?.name || !input.customer?.whatsapp || input.items.length === 0) {
    return { ok: false, error: 'Dados do pedido incompletos.' }
  }
  if (!isSupabaseServerConfigured) {
    return { ok: true, demo: true, data: { id: `demo-${Date.now()}` } }
  }
  try {
    const db = await getDb()
    const { data, error } = await db
      .from('orders')
      .insert({
        customer: input.customer,
        items: input.items,
        subtotal: input.subtotal,
        discount: input.discount,
        total: input.total,
        coupon: input.coupon ?? null,
        payment_method: input.payment_method,
        status: input.payment_method === 'mercadopago' ? 'aguardando_pagamento' : 'pendente',
      })
      .select('id')
      .single()
    if (error) throw error
    revalidatePath('/admin')
    return { ok: true, data: { id: data.id } }
  } catch {
    return { ok: false, error: 'Não foi possível registrar o pedido.' }
  }
}

// ═══════════════════════════════════════════════════════════
// AÇÕES ADMINISTRATIVAS
// ═══════════════════════════════════════════════════════════

export interface ProductInput {
  id?: string
  name: string
  slug?: string
  description: string
  category_id: string | null
  price: number
  compare_at_price: number | null
  stock: number
  sizes: string[]
  colors: { name: string; hex: string }[]
  images: string[]
  featured: boolean
  active: boolean
}

export async function saveProduct(input: ProductInput): Promise<ActionResult<{ id: string }>> {
  const guard = await requireAdmin()
  if (!guard.ok) return { ok: false, error: guard.error }
  if (!input.name?.trim()) return { ok: false, error: 'Informe o nome do produto.' }

  const db = await getDb()
  const payload = {
    name: input.name.trim(),
    slug: slugify(input.slug?.trim() || input.name),
    description: input.description ?? '',
    category_id: input.category_id || null,
    price: input.price ?? 0,
    compare_at_price: input.compare_at_price ?? null,
    stock: input.stock ?? 0,
    sizes: input.sizes ?? [],
    colors: input.colors ?? [],
    images: input.images ?? [],
    featured: input.featured ?? false,
    active: input.active ?? true,
    updated_at: new Date().toISOString(),
  }

  try {
    if (input.id) {
      const { error } = await db.from('products').update(payload).eq('id', input.id)
      if (error) throw error
      revalidateSite()
      revalidatePath('/admin/produtos')
      return { ok: true, data: { id: input.id } }
    }
    const { data, error } = await db.from('products').insert(payload).select('id').single()
    if (error) {
      if (error.message?.includes('duplicate')) {
        return { ok: false, error: 'Já existe um produto com esse nome/slug.' }
      }
      throw error
    }
    revalidateSite()
    revalidatePath('/admin/produtos')
    return { ok: true, data: { id: data.id } }
  } catch {
    return { ok: false, error: 'Erro ao salvar o produto.' }
  }
}

export async function deleteProduct(id: string): Promise<ActionResult> {
  const guard = await requireAdmin()
  if (!guard.ok) return { ok: false, error: guard.error }
  try {
    const db = await getDb()
    const { error } = await db.from('products').delete().eq('id', id)
    if (error) throw error
    revalidateSite()
    revalidatePath('/admin/produtos')
    return { ok: true }
  } catch {
    return { ok: false, error: 'Erro ao excluir o produto.' }
  }
}

export async function toggleProductFeatured(id: string, featured: boolean): Promise<ActionResult> {
  const guard = await requireAdmin()
  if (!guard.ok) return { ok: false, error: guard.error }
  try {
    const db = await getDb()
    await db.from('products').update({ featured }).eq('id', id)
    revalidateSite()
    revalidatePath('/admin/produtos')
    return { ok: true }
  } catch {
    return { ok: false, error: 'Erro ao atualizar destaque.' }
  }
}

export async function updateAppointmentStatus(id: string, status: string): Promise<ActionResult> {
  const guard = await requireAdmin()
  if (!guard.ok) return { ok: false, error: guard.error }
  try {
    const db = await getDb()
    const { error } = await db.from('appointments').update({ status }).eq('id', id)
    if (error) throw error
    revalidatePath('/admin/agendamentos')
    revalidatePath('/admin')
    return { ok: true }
  } catch {
    return { ok: false, error: 'Erro ao atualizar status.' }
  }
}

export async function deleteAppointment(id: string): Promise<ActionResult> {
  const guard = await requireAdmin()
  if (!guard.ok) return { ok: false, error: guard.error }
  try {
    const db = await getDb()
    await db.from('appointments').delete().eq('id', id)
    revalidatePath('/admin/agendamentos')
    return { ok: true }
  } catch {
    return { ok: false, error: 'Erro ao excluir agendamento.' }
  }
}

export interface TestimonialInput {
  id?: string
  name: string
  city: string
  text: string
  rating: number
  product_id: string | null
  approved: boolean
}

export async function saveTestimonial(input: TestimonialInput): Promise<ActionResult> {
  const guard = await requireAdmin()
  if (!guard.ok) return { ok: false, error: guard.error }
  if (!input.name?.trim() || !input.text?.trim()) {
    return { ok: false, error: 'Preencha nome e depoimento.' }
  }
  try {
    const db = await getDb()
    const payload = {
      name: input.name.trim(),
      city: input.city?.trim() || null,
      text: input.text.trim(),
      rating: Math.min(5, Math.max(1, input.rating || 5)),
      product_id: input.product_id || null,
      approved: input.approved ?? true,
    }
    if (input.id) {
      const { error } = await db.from('testimonials').update(payload).eq('id', input.id)
      if (error) throw error
    } else {
      const { error } = await db.from('testimonials').insert(payload)
      if (error) throw error
    }
    revalidateSite()
    revalidatePath('/admin/depoimentos')
    return { ok: true }
  } catch {
    return { ok: false, error: 'Erro ao salvar depoimento.' }
  }
}

export async function deleteTestimonial(id: string): Promise<ActionResult> {
  const guard = await requireAdmin()
  if (!guard.ok) return { ok: false, error: guard.error }
  try {
    const db = await getDb()
    await db.from('testimonials').delete().eq('id', id)
    revalidateSite()
    revalidatePath('/admin/depoimentos')
    return { ok: true }
  } catch {
    return { ok: false, error: 'Erro ao excluir depoimento.' }
  }
}

export async function toggleTestimonialApproved(id: string, approved: boolean): Promise<ActionResult> {
  const guard = await requireAdmin()
  if (!guard.ok) return { ok: false, error: guard.error }
  try {
    const db = await getDb()
    await db.from('testimonials').update({ approved }).eq('id', id)
    revalidateSite()
    revalidatePath('/admin/depoimentos')
    return { ok: true }
  } catch {
    return { ok: false, error: 'Erro ao atualizar depoimento.' }
  }
}

export interface CouponInput {
  id?: string
  code: string
  type: 'percent' | 'fixed'
  value: number
  valid_until: string | null
  active: boolean
}

export async function saveCoupon(input: CouponInput): Promise<ActionResult> {
  const guard = await requireAdmin()
  if (!guard.ok) return { ok: false, error: guard.error }
  if (!input.code?.trim() || !input.value) {
    return { ok: false, error: 'Informe código e valor do cupom.' }
  }
  try {
    const db = await getDb()
    const payload = {
      code: input.code.trim().toUpperCase(),
      type: input.type,
      value: input.value,
      valid_until: input.valid_until || null,
      active: input.active ?? true,
    }
    if (input.id) {
      const { error } = await db.from('coupons').update(payload).eq('id', input.id)
      if (error) throw error
    } else {
      const { error } = await db.from('coupons').insert(payload)
      if (error) {
        if (error.message?.includes('duplicate')) {
          return { ok: false, error: 'Já existe um cupom com esse código.' }
        }
        throw error
      }
    }
    revalidatePath('/admin/cupons')
    return { ok: true }
  } catch {
    return { ok: false, error: 'Erro ao salvar cupom.' }
  }
}

export async function deleteCoupon(id: string): Promise<ActionResult> {
  const guard = await requireAdmin()
  if (!guard.ok) return { ok: false, error: guard.error }
  try {
    const db = await getDb()
    await db.from('coupons').delete().eq('id', id)
    revalidatePath('/admin/cupons')
    return { ok: true }
  } catch {
    return { ok: false, error: 'Erro ao excluir cupom.' }
  }
}

export async function saveSettings(entries: Record<string, string>): Promise<ActionResult> {
  const guard = await requireAdmin()
  if (!guard.ok) return { ok: false, error: guard.error }
  try {
    const db = await getDb()
    const rows = Object.entries(entries).map(([key, value]) => ({ key, value }))
    const { error } = await db.from('settings').upsert(rows, { onConflict: 'key' })
    if (error) throw error
    revalidatePath('/', 'layout')
    revalidateSite()
    return { ok: true }
  } catch {
    return { ok: false, error: 'Erro ao salvar configurações.' }
  }
}

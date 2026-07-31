'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Check, CreditCard, Loader2, MessageCircle, ShoppingBag, Tag, Trash2 } from 'lucide-react'
import { createOrder, validateCoupon, type CouponValidation } from '@/actions'
import { cartKey, useCart } from '@/components/store'
import { cn, formatPrice, placeholderGradient, waLink } from '@/lib/utils'
import type { Settings } from '@/lib/types'

export function CheckoutClient({ settings }: { settings: Settings }) {
  const { items, subtotal, clear, hydrated, removeItem } = useCart()
  const [customer, setCustomer] = useState({ name: '', whatsapp: '', email: '', address: '', city: '', notes: '' })
  const [couponCode, setCouponCode] = useState('')
  const [coupon, setCoupon] = useState<CouponValidation | null>(null)
  const [couponLoading, setCouponLoading] = useState(false)
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const discount = coupon?.valid
    ? coupon.type === 'percent'
      ? (subtotal * (coupon.value ?? 0)) / 100
      : Math.min(subtotal, coupon.value ?? 0)
    : 0
  const total = subtotal - discount

  const set = (k: keyof typeof customer) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setCustomer((c) => ({ ...c, [k]: e.target.value }))

  const applyCoupon = async () => {
    setCouponLoading(true)
    const res = await validateCoupon(couponCode)
    setCoupon(res)
    setCouponLoading(false)
  }

  const orderPayload = () => ({
    customer,
    items: items.map((i) => ({
      product_id: i.product_id, name: i.name, price: i.price, qty: i.qty, size: i.size, color: i.color, image: i.image,
    })),
    subtotal,
    discount,
    total,
    coupon: coupon?.valid ? couponCode.trim().toUpperCase() : null,
  })

  const payMercadoPago = async () => {
    if (!validateForm()) return
    setStatus('loading')
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload()),
      })
      const data = await res.json()
      if (!res.ok || !data.init_point) throw new Error(data.error || 'Falha ao iniciar pagamento')
      await createOrder({ ...orderPayload(), payment_method: 'mercadopago' })
      window.location.href = data.init_point
    } catch (e) {
      setStatus('error')
      setErrorMsg(e instanceof Error ? e.message : 'Erro ao conectar com o Mercado Pago.')
    }
  }

  const orderViaWhatsApp = async () => {
    if (!validateForm()) return
    setStatus('loading')
    const res = await createOrder({ ...orderPayload(), payment_method: 'whatsapp' })
    const lines = items.map(
      (i) => `• ${i.qty}x ${i.name} (${i.size}${i.color ? ` / ${i.color}` : ''}) — ${formatPrice(i.price * i.qty)}`,
    )
    const msg =
      `Olá! Quero finalizar meu pedido no site:\n\n${lines.join('\n')}\n\n` +
      `Cliente: ${customer.name}\nCidade: ${customer.city || '—'}\n` +
      (coupon?.valid ? `Cupom: ${couponCode.toUpperCase()}\n` : '') +
      `Total: ${formatPrice(total)}`
    setStatus('done')
    clear()
    window.open(waLink(settings.whatsapp, msg), '_blank')
  }

  const validateForm = () => {
    if (!customer.name.trim() || !customer.whatsapp.trim()) {
      setStatus('error')
      setErrorMsg('Informe pelo menos seu nome e WhatsApp para continuar.')
      return false
    }
    setStatus('idle')
    return true
  }

  if (!hydrated) {
    return <div className="flex justify-center py-24"><Loader2 className="animate-spin text-gold-dark" size={28} /></div>
  }

  if (status === 'done' || items.length === 0) {
    return (
      <div className="mx-auto max-w-md rounded-3xl border border-noir/8 bg-white p-12 text-center shadow-luxe">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-champagne">
          <ShoppingBag size={26} className="text-gold-dark" />
        </div>
        <h2 className="font-serif text-2xl">
          {status === 'done' ? 'Pedido enviado!' : 'Sua sacola está vazia'}
        </h2>
        <p className="mt-3 text-sm text-noir/55">
          {status === 'done'
            ? 'Abrimos o WhatsApp para você concluir com nossa equipe. Qualquer dúvida, estamos por lá!'
            : 'Adicione peças à sacola antes de finalizar a compra.'}
        </p>
        <Link
          href="/loja"
          className="btn-shine mt-8 inline-block rounded-full bg-gold-gradient bg-[length:200%_auto] px-9 py-4 font-poppins text-xs font-semibold uppercase tracking-[0.2em] text-noir"
        >
          Explorar a Loja
        </Link>
      </div>
    )
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_420px]">
      {/* Dados */}
      <div className="rounded-3xl border border-noir/8 bg-white p-7 shadow-luxe-sm sm:p-9">
        <h2 className="font-serif text-2xl">Seus dados</h2>
        <p className="mt-1 text-xs text-noir/45">Usados apenas para entrega e contato sobre o pedido.</p>
        <div className="mt-7 grid gap-5 sm:grid-cols-2">
          <div>
            <label className="label-luxe">Nome completo *</label>
            <input className="input-luxe" value={customer.name} onChange={set('name')} placeholder="Seu nome" />
          </div>
          <div>
            <label className="label-luxe">WhatsApp *</label>
            <input className="input-luxe" type="tel" value={customer.whatsapp} onChange={set('whatsapp')} placeholder="(11) 99999-9999" />
          </div>
          <div className="sm:col-span-2">
            <label className="label-luxe">E-mail</label>
            <input className="input-luxe" type="email" value={customer.email} onChange={set('email')} placeholder="para@email.com" />
          </div>
          <div className="sm:col-span-2">
            <label className="label-luxe">Endereço de entrega</label>
            <input className="input-luxe" value={customer.address} onChange={set('address')} placeholder="Rua, número, bairro, complemento" />
          </div>
          <div>
            <label className="label-luxe">Cidade</label>
            <input className="input-luxe" value={customer.city} onChange={set('city')} placeholder="Sua cidade" />
          </div>
          <div>
            <label className="label-luxe">Observações</label>
            <input className="input-luxe" value={customer.notes} onChange={set('notes')} placeholder="Ponto de referência, horário..." />
          </div>
        </div>
      </div>

      {/* Resumo */}
      <div className="h-fit rounded-3xl border border-noir/8 bg-white p-7 shadow-luxe-sm sm:p-9 lg:sticky lg:top-24">
        <h2 className="font-serif text-2xl">Resumo do pedido</h2>
        <ul className="mt-6 max-h-64 space-y-4 overflow-y-auto pr-1">
          {items.map((i) => (
            <li key={cartKey(i)} className="flex gap-3.5">
              <div className={cn('relative h-16 w-13 w-[52px] shrink-0 overflow-hidden rounded-lg bg-gradient-to-br', placeholderGradient(i.name))}>
                {i.image && <Image src={i.image} alt={i.name} fill className="object-cover" sizes="52px" />}
              </div>
              <div className="flex flex-1 items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-medium leading-tight">{i.name}</p>
                  <p className="mt-0.5 text-xs text-noir/45">
                    {i.qty}x • Tam {i.size}{i.color ? ` • ${i.color}` : ''}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">{formatPrice(i.price * i.qty)}</p>
                  <button onClick={() => removeItem(cartKey(i))} aria-label="Remover item" className="mt-1 text-noir/30 hover:text-red-500">
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        {/* Cupom */}
        <div className="mt-6 border-t border-dashed border-noir/12 pt-5">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Tag size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-noir/35" />
              <input
                className="input-luxe !pl-10 uppercase"
                placeholder="Cupom de desconto"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
              />
            </div>
            <button
              onClick={applyCoupon}
              disabled={couponLoading || !couponCode.trim()}
              className="rounded-xl bg-noir px-5 text-xs font-semibold uppercase tracking-[0.14em] text-gold transition hover:bg-noir-soft disabled:opacity-50"
            >
              {couponLoading ? '...' : 'Aplicar'}
            </button>
          </div>
          {coupon && (
            <p className={cn('mt-2.5 flex items-center gap-1.5 text-xs', coupon.valid ? 'text-emerald-600' : 'text-red-500')}>
              {coupon.valid && <Check size={13} />}
              {coupon.message}
            </p>
          )}
        </div>

        <div className="mt-6 space-y-2.5 border-t border-noir/8 pt-5 text-sm">
          <div className="flex justify-between text-noir/60">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between text-emerald-600">
              <span>Desconto</span>
              <span>-{formatPrice(discount)}</span>
            </div>
          )}
          <div className="flex justify-between text-noir/60">
            <span>Entrega</span>
            <span className="text-xs">A combinar</span>
          </div>
          <div className="flex items-baseline justify-between border-t border-noir/8 pt-3">
            <span className="font-poppins text-xs uppercase tracking-[0.18em] text-noir/55">Total</span>
            <span className="font-serif text-3xl">{formatPrice(total)}</span>
          </div>
        </div>

        <button
          onClick={payMercadoPago}
          disabled={status === 'loading'}
          className="btn-shine mt-6 flex w-full items-center justify-center gap-2.5 rounded-full bg-gold-gradient bg-[length:200%_auto] py-4 font-poppins text-xs font-semibold uppercase tracking-[0.18em] text-noir shadow-gold-soft hover:bg-right disabled:opacity-60"
        >
          <CreditCard size={16} />
          {status === 'loading' ? 'Processando...' : 'Pagar com Mercado Pago'}
        </button>
        <button
          onClick={orderViaWhatsApp}
          disabled={status === 'loading'}
          className="mt-3 flex w-full items-center justify-center gap-2.5 rounded-full bg-[#25D366] py-4 font-poppins text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:brightness-105 disabled:opacity-60"
        >
          <MessageCircle size={16} />
          Finalizar pelo WhatsApp
        </button>

        {status === 'error' && <p className="mt-4 text-center text-sm text-red-500">{errorMsg}</p>}
        <p className="mt-4 text-center text-[11px] text-noir/40">
          Pagamento seguro via Mercado Pago • Pix, cartão e boleto
        </p>
      </div>
    </div>
  )
}

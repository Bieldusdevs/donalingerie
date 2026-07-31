'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { Star } from 'lucide-react'
import { saveTestimonial } from '@/actions'
import { AdminToggle, SaveButton } from './ui'
import { cn } from '@/lib/utils'
import type { Product, Testimonial } from '@/lib/types'

export function TestimonialForm({ testimonial, products }: {
  testimonial?: Testimonial
  products: Product[]
}) {
  const router = useRouter()
  const [pending, startTransition] = useTransition()
  const [error, setError] = useState('')
  const [form, setForm] = useState({
    name: testimonial?.name ?? '',
    city: testimonial?.city ?? '',
    text: testimonial?.text ?? '',
    rating: testimonial?.rating ?? 5,
    product_id: testimonial?.product_id ?? '',
    approved: testimonial?.approved ?? true,
  })

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    startTransition(async () => {
      const res = await saveTestimonial({
        id: testimonial?.id,
        name: form.name,
        city: form.city,
        text: form.text,
        rating: form.rating,
        product_id: form.product_id || null,
        approved: form.approved,
      })
      if (res.ok) {
        router.push('/admin/depoimentos')
        router.refresh()
      } else {
        setError(res.error ?? 'Erro ao salvar.')
      }
    })
  }

  return (
    <form onSubmit={submit} className="rounded-2xl border border-noir/8 bg-white p-6 sm:p-8">
      <h2 className="mb-6 font-serif text-xl">{testimonial ? 'Editar depoimento' : 'Novo depoimento'}</h2>
      <div className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="label-luxe">Nome da cliente *</label>
            <input className="input-luxe" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="Mariana S." required />
          </div>
          <div>
            <label className="label-luxe">Cidade</label>
            <input className="input-luxe" value={form.city} onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))} placeholder="São Paulo" />
          </div>
        </div>

        <div>
          <label className="label-luxe">Depoimento *</label>
          <textarea
            className="input-luxe resize-none"
            rows={4}
            value={form.text}
            onChange={(e) => setForm((f) => ({ ...f, text: e.target.value }))}
            placeholder="O que a cliente disse sobre a experiência..."
            required
          />
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <div>
            <label className="label-luxe">Avaliação</label>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} type="button" onClick={() => setForm((f) => ({ ...f, rating: n }))} aria-label={`${n} estrelas`}>
                  <Star size={24} className={cn('transition', n <= form.rating ? 'fill-gold text-gold' : 'text-noir/20')} />
                </button>
              ))}
            </div>
          </div>
          <div className="min-w-[200px] flex-1">
            <label className="label-luxe">Vincular a um produto (opcional)</label>
            <select
              className="input-luxe appearance-none"
              value={form.product_id}
              onChange={(e) => setForm((f) => ({ ...f, product_id: e.target.value }))}
            >
              <option value="">Depoimento geral (aparece na Home)</option>
              {products.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>
        </div>

        <label className="flex items-center justify-between rounded-xl bg-champagne-light px-4 py-3.5">
          <span className="text-sm font-medium">Aprovado (visível no site)</span>
          <AdminToggle checked={form.approved} onChange={(v) => setForm((f) => ({ ...f, approved: v }))} />
        </label>

        <div className="flex items-center gap-4">
          <SaveButton pending={pending} label={testimonial ? 'Salvar alterações' : 'Adicionar depoimento'} />
          {testimonial && (
            <a href="/admin/depoimentos" className="text-xs font-medium text-noir/50 hover:text-noir">
              Cancelar edição
            </a>
          )}
          {error && <p className="text-sm text-rose-600">{error}</p>}
        </div>
      </div>
    </form>
  )
}

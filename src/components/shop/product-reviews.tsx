'use client'

import { useState } from 'react'
import { Check, Star } from 'lucide-react'
import { submitReview } from '@/actions'
import { Stars } from '@/components/ui/stars'
import { formatDate, cn } from '@/lib/utils'
import type { Testimonial } from '@/lib/types'

export function ProductReviews({ productId, productName, reviews }: {
  productId: string
  productName: string
  reviews: Testimonial[]
}) {
  const [formOpen, setFormOpen] = useState(false)
  const [rating, setRating] = useState(5)
  const [name, setName] = useState('')
  const [city, setCity] = useState('')
  const [text, setText] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const avg = reviews.length > 0 ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    const res = await submitReview({ product_id: productId, name, city, rating, text })
    if (res.ok) {
      setStatus('done')
    } else {
      setStatus('error')
      setMessage(res.error ?? 'Erro ao enviar.')
    }
  }

  return (
    <div>
      {/* Resumo */}
      <div className="mb-8 flex flex-wrap items-center gap-6 rounded-2xl bg-champagne-light p-6">
        <div className="text-center">
          <p className="font-serif text-4xl">{reviews.length > 0 ? avg.toFixed(1) : '—'}</p>
          <Stars rating={avg || 5} className="mt-1 justify-center" size={13} />
          <p className="mt-1 text-xs text-noir/45">
            {reviews.length} {reviews.length === 1 ? 'avaliação' : 'avaliações'}
          </p>
        </div>
        <div className="h-12 w-px bg-noir/10" />
        <div className="flex-1 text-sm text-noir/55">
          {reviews.length > 0
            ? 'Clientes reais compartilharam suas experiências com esta peça.'
            : `Seja a primeira a avaliar ${productName}.`}
        </div>
        <button
          onClick={() => setFormOpen((v) => !v)}
          className="rounded-full border border-noir/20 px-6 py-3 font-poppins text-[11px] font-semibold uppercase tracking-[0.18em] transition hover:border-gold hover:text-gold-dark"
        >
          Avaliar produto
        </button>
      </div>

      {/* Formulário */}
      {formOpen && status !== 'done' && (
        <form onSubmit={submit} className="mb-8 space-y-4 rounded-2xl border border-noir/10 bg-white p-6">
          <div className="flex items-center gap-2">
            <span className="label-luxe !mb-0">Sua nota:</span>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} type="button" onClick={() => setRating(n)} aria-label={`${n} estrelas`}>
                  <Star size={22} className={cn('transition', n <= rating ? 'fill-gold text-gold' : 'text-noir/20')} />
                </button>
              ))}
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Seu nome *" className="input-luxe" required />
            <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="Sua cidade" className="input-luxe" />
          </div>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Conte como foi sua experiência com a peça *"
            rows={3}
            className="input-luxe resize-none"
            required
          />
          <div className="flex items-center gap-4">
            <button
              type="submit"
              disabled={status === 'loading'}
              className="btn-shine rounded-full bg-gold-gradient bg-[length:200%_auto] px-8 py-3 font-poppins text-[11px] font-semibold uppercase tracking-[0.18em] text-noir disabled:opacity-60"
            >
              {status === 'loading' ? 'Enviando...' : 'Enviar avaliação'}
            </button>
            {status === 'error' && <p className="text-sm text-red-500">{message}</p>}
          </div>
        </form>
      )}

      {status === 'done' && (
        <div className="mb-8 flex items-center gap-3 rounded-2xl border border-gold/30 bg-gold/8 bg-gold/10 p-5">
          <Check size={18} className="text-gold-dark" />
          <p className="text-sm text-noir/70">
            Obrigada! Sua avaliação foi enviada e será publicada após moderação.
          </p>
        </div>
      )}

      {/* Lista */}
      <ul className="space-y-5">
        {reviews.map((r) => (
          <li key={r.id} className="rounded-2xl border border-noir/8 bg-white p-6">
            <div className="flex items-center justify-between">
              <Stars rating={r.rating} size={13} />
              <span className="text-xs text-noir/40">{formatDate(r.created_at)}</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-noir/75">{r.text}</p>
            <p className="mt-3 font-poppins text-[11px] uppercase tracking-[0.18em] text-noir/50">
              {r.name}
              {r.city ? ` • ${r.city}` : ''}
            </p>
          </li>
        ))}
      </ul>
    </div>
  )
}

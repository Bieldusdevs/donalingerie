'use client'

import { useState, useTransition } from 'react'
import { Percent, Tag } from 'lucide-react'
import { saveCoupon } from '@/actions'
import { AdminToggle, SaveButton } from './ui'
import type { Coupon } from '@/lib/types'

export function CouponForm() {
  const [pending, startTransition] = useTransition()
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)
  const [form, setForm] = useState({ code: '', type: 'percent' as 'percent' | 'fixed', value: '', valid_until: '', active: true })

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setDone(false)
    startTransition(async () => {
      const res = await saveCoupon({
        code: form.code,
        type: form.type,
        value: Number(String(form.value).replace(',', '.')) || 0,
        valid_until: form.valid_until || null,
        active: form.active,
      })
      if (res.ok) {
        setForm({ code: '', type: 'percent', value: '', valid_until: '', active: true })
        setDone(true)
      } else {
        setError(res.error ?? 'Erro ao salvar cupom.')
      }
    })
  }

  return (
    <form onSubmit={submit} className="rounded-2xl border border-noir/8 bg-white p-6 sm:p-8">
      <h2 className="mb-6 flex items-center gap-2 font-serif text-xl">
        <Tag size={18} className="text-gold-dark" />
        Novo cupom
      </h2>
      <div className="space-y-5">
        <div>
          <label className="label-luxe">Código *</label>
          <input
            className="input-luxe uppercase"
            value={form.code}
            onChange={(e) => setForm((f) => ({ ...f, code: e.target.value.toUpperCase().replace(/\s/g, '') }))}
            placeholder="BEMVINDA10"
            required
          />
        </div>

        <div>
          <label className="label-luxe">Tipo de desconto</label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setForm((f) => ({ ...f, type: 'percent' }))}
              className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-xs font-semibold transition ${
                form.type === 'percent' ? 'border-noir bg-noir text-gold' : 'border-noir/15 text-noir/60'
              }`}
            >
              <Percent size={13} /> Percentual %
            </button>
            <button
              type="button"
              onClick={() => setForm((f) => ({ ...f, type: 'fixed' }))}
              className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-xs font-semibold transition ${
                form.type === 'fixed' ? 'border-noir bg-noir text-gold' : 'border-noir/15 text-noir/60'
              }`}
            >
              R$ Fixo
            </button>
          </div>
        </div>

        <div>
          <label className="label-luxe">Valor *</label>
          <input
            className="input-luxe"
            inputMode="decimal"
            value={form.value}
            onChange={(e) => setForm((f) => ({ ...f, value: e.target.value }))}
            placeholder={form.type === 'percent' ? '10 (para 10%)' : '25,00'}
            required
          />
        </div>

        <div>
          <label className="label-luxe">Validade (opcional)</label>
          <input
            type="date"
            className="input-luxe"
            value={form.valid_until}
            onChange={(e) => setForm((f) => ({ ...f, valid_until: e.target.value }))}
          />
        </div>

        <label className="flex items-center justify-between rounded-xl bg-champagne-light px-4 py-3.5">
          <span className="text-sm font-medium">Cupom ativo</span>
          <AdminToggle checked={form.active} onChange={(v) => setForm((f) => ({ ...f, active: v }))} />
        </label>

        <div className="flex items-center gap-4">
          <SaveButton pending={pending} label="Criar cupom" />
          {done && <p className="text-sm text-emerald-600">Cupom criado!</p>}
          {error && <p className="text-sm text-rose-600">{error}</p>}
        </div>
      </div>
    </form>
  )
}

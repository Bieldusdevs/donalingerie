'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CalendarCheck, Check, ChevronRight, MessageCircle } from 'lucide-react'
import { createAppointment } from '@/actions'
import { APPOINTMENT_TIME_SLOTS, CATEGORY_LIST, PRODUCT_SIZES } from '@/lib/constants'
import { cn, formatDate, waLink } from '@/lib/utils'
import type { Settings } from '@/lib/types'

const inputCls = 'input-luxe'
const ease = [0.22, 1, 0.36, 1] as const

export function AppointmentForm({ settings }: { settings: Settings }) {
  const [form, setForm] = useState({
    name: '', whatsapp: '', address: '', city: '', date: '', time: '', size: '', notes: '',
  })
  const [preferences, setPreferences] = useState<string[]>([])
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  const togglePref = (slug: string) =>
    setPreferences((p) => (p.includes(slug) ? p.filter((s) => s !== slug) : [...p, slug]))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    const res = await createAppointment({ ...form, preferences })
    if (res.ok) {
      setStatus('done')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      setStatus('error')
      setErrorMsg(res.error ?? 'Erro ao enviar.')
    }
  }

  const waMessage = () => {
    const prefNames = preferences
      .map((slug) => CATEGORY_LIST.find((c) => c.slug === slug)?.name ?? slug)
      .join(', ')
    return (
      `${settings.appointment_message}\n\n` +
      `*Nome:* ${form.name}\n*Data:* ${formatDate(form.date)} às ${form.time}\n*Cidade:* ${form.city}` +
      (form.size ? `\n*Tamanho:* ${form.size}` : '') +
      (prefNames ? `\n*Preferências:* ${prefNames}` : '')
    )
  }

  const today = new Date().toISOString().split('T')[0]

  if (status === 'done') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease }}
        className="mx-auto max-w-lg rounded-3xl border border-gold/25 bg-white p-10 text-center shadow-luxe"
      >
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gold-gradient shadow-gold-soft">
          <Check size={28} className="text-noir" />
        </div>
        <h2 className="font-serif text-3xl">Solicitação enviada!</h2>
        <p className="mt-4 text-sm leading-relaxed text-noir/60">
          Recebemos seu pedido de visita para <strong>{formatDate(form.date)} às {form.time}</strong>.
          Nossa equipe confirmará o agendamento pelo WhatsApp em breve.
        </p>
        <a
          href={waLink(settings.whatsapp, waMessage())}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 flex items-center justify-center gap-2.5 rounded-full bg-[#25D366] py-4 font-poppins text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:brightness-105"
        >
          <MessageCircle size={16} />
          Confirmar no WhatsApp
        </a>
        <p className="mt-4 text-xs text-noir/40">
          Toque acima para agilizar a confirmação do seu horário.
        </p>
      </motion.div>
    )
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease }}
      onSubmit={submit}
      className="mx-auto max-w-2xl rounded-3xl border border-noir/8 bg-white p-7 shadow-luxe sm:p-10"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="label-luxe" htmlFor="name">Nome completo *</label>
          <input id="name" className={inputCls} value={form.name} onChange={set('name')} placeholder="Como podemos te chamar?" required />
        </div>

        <div>
          <label className="label-luxe" htmlFor="whatsapp">WhatsApp *</label>
          <input id="whatsapp" type="tel" className={inputCls} value={form.whatsapp} onChange={set('whatsapp')} placeholder="(11) 99999-9999" required />
        </div>

        <div>
          <label className="label-luxe" htmlFor="city">Cidade *</label>
          <input id="city" className={inputCls} value={form.city} onChange={set('city')} placeholder="Sua cidade" required />
        </div>

        <div className="sm:col-span-2">
          <label className="label-luxe" htmlFor="address">Endereço para a visita *</label>
          <input id="address" className={inputCls} value={form.address} onChange={set('address')} placeholder="Rua, número, bairro e complemento" required />
        </div>

        <div>
          <label className="label-luxe" htmlFor="date">Data desejada *</label>
          <input id="date" type="date" min={today} className={inputCls} value={form.date} onChange={set('date')} required />
        </div>

        <div>
          <label className="label-luxe" htmlFor="time">Horário *</label>
          <select id="time" className={cn(inputCls, 'appearance-none')} value={form.time} onChange={set('time')} required>
            <option value="">Selecione</option>
            {APPOINTMENT_TIME_SLOTS.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className="label-luxe" htmlFor="size">Seu tamanho habitual</label>
          <select id="size" className={cn(inputCls, 'appearance-none')} value={form.size} onChange={set('size')}>
            <option value="">Prefiro descobrir com a consultora</option>
            {PRODUCT_SIZES.filter((s) => isNaN(Number(s))).map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <span className="label-luxe">Preferências de peças</span>
          <div className="mt-1 flex flex-wrap gap-2">
            {CATEGORY_LIST.map((c) => (
              <button
                key={c.slug}
                type="button"
                onClick={() => togglePref(c.slug)}
                className={cn(
                  'rounded-full border px-4 py-2 text-xs font-medium transition-all',
                  preferences.includes(c.slug)
                    ? 'border-gold bg-gold/12 bg-gold/10 text-gold-dark'
                    : 'border-noir/15 text-noir/55 hover:border-gold/50 hover:text-noir',
                )}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>

        <div className="sm:col-span-2">
          <label className="label-luxe" htmlFor="notes">Observações</label>
          <textarea
            id="notes"
            rows={3}
            className={cn(inputCls, 'resize-none')}
            value={form.notes}
            onChange={set('notes')}
            placeholder="Ocasião especial, preferência de cores, melhor forma de contato..."
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={status === 'loading'}
        className="btn-shine mt-8 flex w-full items-center justify-center gap-2.5 rounded-full bg-gold-gradient bg-[length:200%_auto] py-4.5 py-4 font-poppins text-xs font-semibold uppercase tracking-[0.2em] text-noir shadow-gold-soft transition hover:bg-right disabled:opacity-60"
      >
        <CalendarCheck size={16} />
        {status === 'loading' ? 'Enviando...' : 'Solicitar Visita Exclusiva'}
        <ChevronRight size={15} />
      </button>

      <AnimatePresence>
        {status === 'error' && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 text-center text-sm text-red-500">
            {errorMsg}
          </motion.p>
        )}
      </AnimatePresence>

      <p className="mt-4 text-center text-xs leading-relaxed text-noir/40">
        Ao solicitar, você concorda em ser contatada via WhatsApp para confirmação do agendamento.
        Seus dados ficam seguros conosco.
      </p>
    </motion.form>
  )
}

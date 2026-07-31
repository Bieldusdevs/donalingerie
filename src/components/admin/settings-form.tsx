'use client'

import { useState, useTransition } from 'react'
import { Palmtree, MessageCircle } from 'lucide-react'
import { saveSettings } from '@/actions'
import { AdminToggle, SaveButton } from './ui'
import type { Settings } from '@/lib/types'

export function SettingsForm({ settings }: { settings: Settings }) {
  const [pending, startTransition] = useTransition()
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null)
  const [form, setForm] = useState({
    whatsapp: settings.whatsapp ?? '',
    whatsapp_message: settings.whatsapp_message ?? '',
    email: settings.email ?? '',
    address: settings.address ?? '',
    hours: settings.hours ?? '',
    instagram: settings.instagram ?? '',
    facebook: settings.facebook ?? '',
    tiktok: settings.tiktok ?? '',
    announcement_text: settings.announcement_text ?? '',
    appointment_message: settings.appointment_message ?? '',
    free_shipping_from: settings.free_shipping_from ?? '',
    vacation_message: settings.vacation_message ?? '',
  })
  const [vacation, setVacation] = useState(settings.vacation_mode === 'true')

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  const save = (entries: Record<string, string>) =>
    startTransition(async () => {
      setFeedback(null)
      const res = await saveSettings(entries)
      setFeedback(res.ok ? { ok: true, text: 'Salvo! As alterações já estão no ar.' } : { ok: false, text: res.error ?? 'Erro ao salvar.' })
    })

  const toggleVacation = (v: boolean) => {
    setVacation(v)
    save({ vacation_mode: String(v) })
  }

  return (
    <div className="space-y-6">
      {/* Modo Férias */}
      <div
        className={`rounded-2xl border p-6 transition-colors sm:p-8 ${
          vacation ? 'border-gold/50 bg-gradient-to-br from-gold/15 to-gold/5' : 'border-noir/8 bg-white'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className={`rounded-2xl p-3 ${vacation ? 'bg-gold-gradient text-noir' : 'bg-champagne text-gold-dark'}`}>
              <Palmtree size={22} />
            </div>
            <div>
              <h2 className="font-serif text-2xl">Modo Férias</h2>
              <p className="mt-1 max-w-lg text-sm text-noir/55">
                Quando ativo, o formulário de agendamento é pausado e um aviso é exibido em todo o site:
              </p>
              <p className="mt-2 rounded-xl bg-white/70 px-4 py-2.5 font-display text-sm italic text-noir/70">
                “{form.vacation_message}”
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className={`font-poppins text-xs font-bold uppercase tracking-[0.18em] ${vacation ? 'text-gold-dark' : 'text-noir/40'}`}>
              {vacation ? 'Ativado' : 'Desativado'}
            </span>
            <AdminToggle checked={vacation} onChange={toggleVacation} disabled={pending} />
          </div>
        </div>
        <div className="mt-5">
          <label className="label-luxe">Mensagem exibida durante as férias</label>
          <textarea
            rows={2}
            className="input-luxe resize-none bg-white"
            value={form.vacation_message}
            onChange={set('vacation_message')}
          />
          <button
            onClick={() => save({ vacation_message: form.vacation_message })}
            disabled={pending}
            className="mt-3 rounded-full border border-noir/15 bg-white px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-noir/70 transition hover:border-gold hover:text-gold-dark disabled:opacity-50"
          >
            Salvar mensagem
          </button>
        </div>
      </div>

      {/* Contato & Redes */}
      <form
        onSubmit={(e) => {
          e.preventDefault()
          save({ ...form })
        }}
        className="rounded-2xl border border-noir/8 bg-white p-6 sm:p-8"
      >
        <h2 className="mb-1.5 font-serif text-2xl">Informações do site</h2>
        <p className="mb-7 text-sm text-noir/50">
          Estas informações aparecem em todo o site — rodapé, botão do WhatsApp e formulários.
        </p>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="label-luxe">WhatsApp comercial (DDI+DDD+número)</label>
            <input className="input-luxe" value={form.whatsapp} onChange={set('whatsapp')} placeholder="5511999999999" />
          </div>
          <div>
            <label className="label-luxe">E-mail</label>
            <input className="input-luxe" type="email" value={form.email} onChange={set('email')} />
          </div>
          <div className="sm:col-span-2">
            <label className="label-luxe">Mensagem padrão do WhatsApp</label>
            <input className="input-luxe" value={form.whatsapp_message} onChange={set('whatsapp_message')} />
          </div>
          <div className="sm:col-span-2">
            <label className="label-luxe">Mensagem pós-agendamento (enviada pela cliente)</label>
            <input className="input-luxe" value={form.appointment_message} onChange={set('appointment_message')} />
          </div>
          <div>
            <label className="label-luxe">Endereço / Região de atendimento</label>
            <input className="input-luxe" value={form.address} onChange={set('address')} />
          </div>
          <div>
            <label className="label-luxe">Horário de atendimento</label>
            <input className="input-luxe" value={form.hours} onChange={set('hours')} />
          </div>
          <div>
            <label className="label-luxe">Instagram (URL completa)</label>
            <input className="input-luxe" value={form.instagram} onChange={set('instagram')} placeholder="https://instagram.com/donalingerie" />
          </div>
          <div>
            <label className="label-luxe">Facebook (URL completa)</label>
            <input className="input-luxe" value={form.facebook} onChange={set('facebook')} placeholder="https://facebook.com/donalingerie" />
          </div>
          <div>
            <label className="label-luxe">TikTok (URL completa)</label>
            <input className="input-luxe" value={form.tiktok} onChange={set('tiktok')} placeholder="https://tiktok.com/@donalingerie" />
          </div>
          <div>
            <label className="label-luxe">Frete grátis a partir de (R$)</label>
            <input className="input-luxe" inputMode="decimal" value={form.free_shipping_from} onChange={set('free_shipping_from')} placeholder="299" />
          </div>
          <div className="sm:col-span-2">
            <label className="label-luxe">Texto do anúncio rotativo (topo do site)</label>
            <input className="input-luxe" value={form.announcement_text} onChange={set('announcement_text')} />
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <SaveButton pending={pending} />
          {feedback && (
            <p className={`flex items-center gap-2 text-sm ${feedback.ok ? 'text-emerald-600' : 'text-rose-600'}`}>
              {feedback.ok && <MessageCircle size={14} />}
              {feedback.text}
            </p>
          )}
        </div>
      </form>
    </div>
  )
}

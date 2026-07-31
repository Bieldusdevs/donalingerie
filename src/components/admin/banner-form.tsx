'use client'

import { useState, useTransition } from 'react'
import Image from 'next/image'
import { ImagePlus, Loader2, X } from 'lucide-react'
import { saveSettings } from '@/actions'
import { AdminToggle, SaveButton } from './ui'
import { cn } from '@/lib/utils'
import type { Settings } from '@/lib/types'

function ImagePicker({ label, value, onChange, hint }: {
  label: string
  value: string
  onChange: (url: string) => void
  hint?: string
}) {
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')

  const upload = async (files: FileList | null) => {
    if (!files?.length) return
    setUploading(true)
    setError('')
    try {
      const fd = new FormData()
      fd.append('files', files[0])
      const res = await fetch('/api/admin/upload', { method: 'POST', body: fd })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Falha no upload')
      onChange(data.urls[0])
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erro no upload.')
    } finally {
      setUploading(false)
    }
  }

  return (
    <div>
      <label className="label-luxe">{label}</label>
      {value ? (
        <div className="relative overflow-hidden rounded-2xl border border-noir/10">
          <div className="relative aspect-[16/7]">
            <Image src={value} alt={label} fill className="object-cover" sizes="600px" />
          </div>
          <button
            type="button"
            onClick={() => onChange('')}
            className="absolute right-3 top-3 rounded-full bg-noir/70 p-2 text-white backdrop-blur transition hover:bg-rose-600"
            aria-label="Remover imagem"
          >
            <X size={14} />
          </button>
        </div>
      ) : (
        <label
          className={cn(
            'flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-noir/15 bg-champagne-light py-8 transition hover:border-gold/60',
            uploading && 'pointer-events-none opacity-60',
          )}
        >
          {uploading ? <Loader2 size={20} className="animate-spin text-gold-dark" /> : <ImagePlus size={20} className="text-gold-dark" />}
          <span className="mt-2 text-xs font-medium text-noir/55">
            {uploading ? 'Enviando para o Cloudinary...' : 'Enviar imagem'}
          </span>
          {hint && <span className="mt-1 text-[10px] text-noir/35">{hint}</span>}
          <input type="file" accept="image/*" className="hidden" onChange={(e) => upload(e.target.files)} />
        </label>
      )}
      {error && <p className="mt-2 text-xs text-rose-600">{error}</p>}
    </div>
  )
}

export function BannerForm({ settings }: { settings: Settings }) {
  const [pending, startTransition] = useTransition()
  const [feedback, setFeedback] = useState('')
  const [error, setError] = useState('')

  const [form, setForm] = useState({
    hero_badge: settings.hero_badge ?? '',
    hero_title: settings.hero_title ?? 'Dona Lingerie',
    hero_subtitle: settings.hero_subtitle ?? '',
    hero_image: settings.hero_image ?? '',
    hero_cta_primary_label: settings.hero_cta_primary_label ?? 'Comprar Online',
    hero_cta_primary_url: settings.hero_cta_primary_url ?? '/loja',
    hero_cta_secondary_label: settings.hero_cta_secondary_label ?? 'Agendar Visita Exclusiva',
    hero_cta_secondary_url: settings.hero_cta_secondary_url ?? '/agendamento',
    promo_enabled: settings.promo_enabled === 'true',
    promo_image: settings.promo_image ?? '',
    promo_title: settings.promo_title ?? '',
    promo_text: settings.promo_text ?? '',
    promo_cta_label: settings.promo_cta_label ?? '',
    promo_cta_url: settings.promo_cta_url ?? '/loja',
  })

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setFeedback('')
    setError('')
    startTransition(async () => {
      const res = await saveSettings({ ...form, promo_enabled: String(form.promo_enabled) })
      if (res.ok) setFeedback('Home atualizada! As alterações já estão no ar.')
      else setError(res.error ?? 'Erro ao salvar.')
    })
  }

  return (
    <form onSubmit={submit} className="space-y-6">
      {/* Hero */}
      <div className="rounded-2xl border border-noir/8 bg-white p-6 sm:p-8">
        <h2 className="mb-1.5 font-serif text-2xl">Banner principal (Hero)</h2>
        <p className="mb-7 text-sm text-noir/50">Primeira impressão do site — título, subtítulo, imagem e botões.</p>

        <div className="space-y-5">
          <ImagePicker
            label="Imagem de fundo do Hero"
            value={form.hero_image}
            onChange={(url) => setForm((f) => ({ ...f, hero_image: url }))}
            hint="Recomendado: 1920×1080 • deixe vazio para usar a imagem padrão de seda"
          />
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="label-luxe">Chamada pequena (badge)</label>
              <input className="input-luxe" value={form.hero_badge} onChange={set('hero_badge')} />
            </div>
            <div>
              <label className="label-luxe">Título principal</label>
              <input className="input-luxe" value={form.hero_title} onChange={set('hero_title')} />
            </div>
          </div>
          <div>
            <label className="label-luxe">Subtítulo</label>
            <textarea rows={2} className="input-luxe resize-none" value={form.hero_subtitle} onChange={set('hero_subtitle')} />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-2xl bg-champagne-light p-5">
              <p className="overline-luxe mb-4">Botão 1 (destaque)</p>
              <input className="input-luxe mb-3" value={form.hero_cta_primary_label} onChange={set('hero_cta_primary_label')} placeholder="Texto" />
              <input className="input-luxe" value={form.hero_cta_primary_url} onChange={set('hero_cta_primary_url')} placeholder="Link — ex.: /loja" />
            </div>
            <div className="rounded-2xl bg-champagne-light p-5">
              <p className="overline-luxe mb-4">Botão 2 (contorno)</p>
              <input className="input-luxe mb-3" value={form.hero_cta_secondary_label} onChange={set('hero_cta_secondary_label')} placeholder="Texto" />
              <input className="input-luxe" value={form.hero_cta_secondary_url} onChange={set('hero_cta_secondary_url')} placeholder="Link — ex.: /agendamento" />
            </div>
          </div>
        </div>
      </div>

      {/* Promo */}
      <div className="rounded-2xl border border-noir/8 bg-white p-6 sm:p-8">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-2xl">Banner promocional</h2>
            <p className="mt-1 text-sm text-noir/50">Faixa destacada exibida na Home entre as seções.</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-poppins text-xs font-semibold uppercase tracking-[0.16em] text-noir/50">
              {form.promo_enabled ? 'Visível' : 'Oculto'}
            </span>
            <AdminToggle checked={form.promo_enabled} onChange={(v) => setForm((f) => ({ ...f, promo_enabled: v }))} />
          </div>
        </div>

        <div className="space-y-5">
          <ImagePicker
            label="Imagem de fundo do banner"
            value={form.promo_image}
            onChange={(url) => setForm((f) => ({ ...f, promo_image: url }))}
            hint="Recomendado: 1920×640 • se vazio, usa fundo escuro elegante"
          />
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="label-luxe">Título do banner</label>
              <input className="input-luxe" value={form.promo_title} onChange={set('promo_title')} />
            </div>
            <div>
              <label className="label-luxe">Texto do botão</label>
              <input className="input-luxe" value={form.promo_cta_label} onChange={set('promo_cta_label')} />
            </div>
          </div>
          <div>
            <label className="label-luxe">Texto promocional</label>
            <textarea rows={2} className="input-luxe resize-none" value={form.promo_text} onChange={set('promo_text')} />
          </div>
          <div>
            <label className="label-luxe">Link do botão</label>
            <input className="input-luxe" value={form.promo_cta_url} onChange={set('promo_cta_url')} />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <SaveButton pending={pending} label="Publicar alterações" />
        {feedback && <p className="text-sm text-emerald-600">{feedback}</p>}
        {error && <p className="text-sm text-rose-600">{error}</p>}
      </div>
    </form>
  )
}

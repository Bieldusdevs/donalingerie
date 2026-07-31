'use client'

import { useState, useTransition } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { GripVertical, ImagePlus, Loader2, X } from 'lucide-react'
import { saveProduct } from '@/actions'
import { PRODUCT_COLORS, PRODUCT_SIZES } from '@/lib/constants'
import { AdminToggle, SaveButton } from './ui'
import { cn, slugify } from '@/lib/utils'
import type { Category, Product } from '@/lib/types'

interface Props {
  categories: Category[]
  product?: Product
}

export function ProductForm({ categories, product }: Props) {
  const router = useRouter()
  const [pending, startTransition] = useTransition()
  const [error, setError] = useState('')
  const [uploading, setUploading] = useState(false)

  const [form, setForm] = useState({
    name: product?.name ?? '',
    slug: product?.slug ?? '',
    description: product?.description ?? '',
    category_id: product?.category_id ?? '',
    price: product?.price?.toString() ?? '',
    compare_at_price: product?.compare_at_price?.toString() ?? '',
    stock: product?.stock?.toString() ?? '0',
    featured: product?.featured ?? false,
    active: product?.active ?? true,
  })
  const [sizes, setSizes] = useState<string[]>(product?.sizes ?? [])
  const [colors, setColors] = useState<{ name: string; hex: string }[]>(product?.colors ?? [])
  const [images, setImages] = useState<string[]>(product?.images ?? [])
  const [newColor, setNewColor] = useState({ name: '', hex: '#C9B458' })
  const [customSize, setCustomSize] = useState('')

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  const uploadImages = async (files: FileList | null) => {
    if (!files?.length) return
    setUploading(true)
    setError('')
    try {
      const fd = new FormData()
      Array.from(files).forEach((f) => fd.append('files', f))
      const res = await fetch('/api/admin/upload', { method: 'POST', body: fd })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Falha no upload')
      setImages((prev) => [...prev, ...data.urls])
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erro ao enviar imagens.')
    } finally {
      setUploading(false)
    }
  }

  const moveImage = (index: number, dir: -1 | 1) => {
    setImages((prev) => {
      const next = [...prev]
      const target = index + dir
      if (target < 0 || target >= next.length) return prev
      ;[next[index], next[target]] = [next[target], next[index]]
      return next
    })
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    startTransition(async () => {
      const res = await saveProduct({
        id: product?.id,
        name: form.name,
        slug: form.slug || slugify(form.name),
        description: form.description,
        category_id: form.category_id || null,
        price: Number(String(form.price).replace(',', '.')) || 0,
        compare_at_price: form.compare_at_price ? Number(String(form.compare_at_price).replace(',', '.')) : null,
        stock: parseInt(form.stock, 10) || 0,
        sizes,
        colors,
        images,
        featured: form.featured,
        active: form.active,
      })
      if (res.ok) {
        router.push('/admin/produtos')
        router.refresh()
      } else {
        setError(res.error ?? 'Erro ao salvar.')
      }
    })
  }

  return (
    <form onSubmit={submit} className="grid gap-6 xl:grid-cols-[1fr_360px]">
      {/* Coluna principal */}
      <div className="space-y-6">
        <div className="rounded-2xl border border-noir/8 bg-white p-6 sm:p-8">
          <h2 className="mb-6 font-serif text-xl">Informações básicas</h2>
          <div className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="label-luxe">Nome do produto *</label>
                <input
                  className="input-luxe"
                  value={form.name}
                  onChange={(e) => {
                    set('name')(e)
                    if (!product) setForm((f) => ({ ...f, slug: slugify(e.target.value) }))
                  }}
                  placeholder="Conjunto Renda Aurora"
                  required
                />
              </div>
              <div>
                <label className="label-luxe">Slug (URL)</label>
                <input className="input-luxe" value={form.slug} onChange={set('slug')} placeholder="conjunto-renda-aurora" />
              </div>
            </div>
            <div>
              <label className="label-luxe">Descrição</label>
              <textarea
                className="input-luxe resize-none"
                rows={5}
                value={form.description}
                onChange={set('description')}
                placeholder="Descreva tecidos, modelagem, detalhes e diferenciais da peça..."
              />
            </div>
            <div>
              <label className="label-luxe">Categoria</label>
              <select className="input-luxe appearance-none" value={form.category_id} onChange={set('category_id')}>
                <option value="">Sem categoria</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-noir/8 bg-white p-6 sm:p-8">
          <h2 className="mb-6 font-serif text-xl">Preço & estoque</h2>
          <div className="grid gap-5 sm:grid-cols-3">
            <div>
              <label className="label-luxe">Preço (R$) *</label>
              <input className="input-luxe" inputMode="decimal" value={form.price} onChange={set('price')} placeholder="189,90" required />
            </div>
            <div>
              <label className="label-luxe">Preço original</label>
              <input className="input-luxe" inputMode="decimal" value={form.compare_at_price} onChange={set('compare_at_price')} placeholder="239,90 (opcional)" />
            </div>
            <div>
              <label className="label-luxe">Estoque</label>
              <input className="input-luxe" type="number" min={0} value={form.stock} onChange={set('stock')} />
            </div>
          </div>
        </div>

        {/* Tamanhos */}
        <div className="rounded-2xl border border-noir/8 bg-white p-6 sm:p-8">
          <h2 className="mb-4 font-serif text-xl">Tamanhos disponíveis</h2>
          <div className="flex flex-wrap gap-2">
            {PRODUCT_SIZES.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSizes((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]))}
                className={cn(
                  'min-w-[46px] rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all',
                  sizes.includes(s)
                    ? 'border-noir bg-noir text-gold'
                    : 'border-noir/15 text-noir/55 hover:border-noir/40',
                )}
              >
                {s}
              </button>
            ))}
          </div>
          <div className="mt-4 flex max-w-xs gap-2">
            <input
              className="input-luxe"
              value={customSize}
              onChange={(e) => setCustomSize(e.target.value)}
              placeholder="Outro tamanho"
            />
            <button
              type="button"
              onClick={() => {
                const v = customSize.trim()
                if (v && !sizes.includes(v)) setSizes((prev) => [...prev, v])
                setCustomSize('')
              }}
              className="shrink-0 rounded-xl bg-noir px-4 text-xs font-semibold uppercase text-gold"
            >
              Add
            </button>
          </div>
          {sizes.length > 0 && (
            <p className="mt-3 text-xs text-noir/45">Selecionados: {sizes.join(', ')}</p>
          )}
        </div>

        {/* Cores */}
        <div className="rounded-2xl border border-noir/8 bg-white p-6 sm:p-8">
          <h2 className="mb-4 font-serif text-xl">Cores disponíveis</h2>
          <div className="flex flex-wrap gap-2">
            {PRODUCT_COLORS.map((c) => (
              <button
                key={c.name}
                type="button"
                onClick={() =>
                  setColors((prev) =>
                    prev.some((x) => x.name === c.name) ? prev.filter((x) => x.name !== c.name) : [...prev, c],
                  )
                }
                className={cn(
                  'flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-all',
                  colors.some((x) => x.name === c.name)
                    ? 'border-noir bg-noir text-white'
                    : 'border-noir/15 text-noir/60 hover:border-noir/40',
                )}
              >
                <span className="h-3.5 w-3.5 rounded-full border border-white/60" style={{ backgroundColor: c.hex }} />
                {c.name}
              </button>
            ))}
          </div>
          <div className="mt-4 flex max-w-sm items-center gap-2">
            <input
              className="input-luxe"
              value={newColor.name}
              onChange={(e) => setNewColor((c) => ({ ...c, name: e.target.value }))}
              placeholder="Cor personalizada"
            />
            <input
              type="color"
              value={newColor.hex}
              onChange={(e) => setNewColor((c) => ({ ...c, hex: e.target.value }))}
              className="h-11 w-14 cursor-pointer rounded-lg border border-noir/10"
              aria-label="Escolher cor"
            />
            <button
              type="button"
              onClick={() => {
                if (newColor.name.trim() && !colors.some((c) => c.name === newColor.name.trim())) {
                  setColors((prev) => [...prev, { name: newColor.name.trim(), hex: newColor.hex }])
                }
                setNewColor({ name: '', hex: '#C9B458' })
              }}
              className="shrink-0 rounded-xl bg-noir px-4 py-3 text-xs font-semibold uppercase text-gold"
            >
              Add
            </button>
          </div>
        </div>
      </div>

      {/* Coluna lateral */}
      <div className="space-y-6">
        <div className="rounded-2xl border border-noir/8 bg-white p-6">
          <h2 className="mb-4 font-serif text-xl">Publicação</h2>
          <div className="space-y-4">
            <label className="flex items-center justify-between rounded-xl bg-champagne-light px-4 py-3.5">
              <span className="text-sm font-medium">Produto ativo</span>
              <AdminToggle checked={form.active} onChange={(v) => setForm((f) => ({ ...f, active: v }))} />
            </label>
            <label className="flex items-center justify-between rounded-xl bg-champagne-light px-4 py-3.5">
              <span className="text-sm font-medium">Destaque na Home</span>
              <AdminToggle checked={form.featured} onChange={(v) => setForm((f) => ({ ...f, featured: v }))} />
            </label>
          </div>
          <div className="mt-6">
            <SaveButton pending={pending} label={product ? 'Salvar alterações' : 'Cadastrar produto'} />
            {error && <p className="mt-3 text-sm text-rose-600">{error}</p>}
          </div>
        </div>

        {/* Imagens Cloudinary */}
        <div className="rounded-2xl border border-noir/8 bg-white p-6">
          <h2 className="mb-1.5 font-serif text-xl">Fotos</h2>
          <p className="mb-4 text-xs text-noir/45">Enviadas diretamente para o Cloudinary.</p>

          <label
            className={cn(
              'flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-noir/15 bg-champagne-light px-4 py-8 text-center transition hover:border-gold/60',
              uploading && 'pointer-events-none opacity-60',
            )}
          >
            {uploading ? (
              <Loader2 size={22} className="animate-spin text-gold-dark" />
            ) : (
              <ImagePlus size={22} className="text-gold-dark" />
            )}
            <span className="mt-2 text-xs font-medium text-noir/60">
              {uploading ? 'Enviando para o Cloudinary...' : 'Clique para enviar imagens'}
            </span>
            <span className="mt-1 text-[10px] text-noir/35">JPG, PNG ou WebP • múltiplas de uma vez</span>
            <input
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => uploadImages(e.target.files)}
            />
          </label>

          {images.length > 0 && (
            <ul className="mt-4 space-y-2.5">
              {images.map((url, i) => (
                <li key={url} className="flex items-center gap-3 rounded-xl border border-noir/8 p-2">
                  <GripVertical size={14} className="shrink-0 text-noir/25" />
                  <div className="relative h-14 w-11 shrink-0 overflow-hidden rounded-lg">
                    <Image src={url} alt={`Foto ${i + 1}`} fill className="object-cover" sizes="44px" />
                  </div>
                  <div className="flex-1 truncate text-xs text-noir/45">
                    Foto {i + 1} {i === 0 && <span className="ml-1 rounded-full bg-gold/15 px-2 py-0.5 text-[10px] font-semibold text-gold-dark">Capa</span>}
                  </div>
                  <div className="flex gap-1">
                    <button type="button" onClick={() => moveImage(i, -1)} className="rounded-lg px-2 py-1 text-xs text-noir/45 hover:bg-champagne" aria-label="Mover para cima">↑</button>
                    <button type="button" onClick={() => moveImage(i, 1)} className="rounded-lg px-2 py-1 text-xs text-noir/45 hover:bg-champagne" aria-label="Mover para baixo">↓</button>
                    <button type="button" onClick={() => setImages((prev) => prev.filter((_, x) => x !== i))} className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-50" aria-label="Remover foto">
                      <X size={14} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </form>
  )
}

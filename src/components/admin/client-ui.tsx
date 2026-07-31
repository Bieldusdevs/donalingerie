'use client'

import { useState, useTransition } from 'react'
import { Loader2, Trash2 } from 'lucide-react'
import { cn } from '@/lib/utils'

export function ConfirmDeleteButton({ onConfirm, label = 'Excluir', small = false }: {
  onConfirm: () => Promise<{ ok: boolean; error?: string }>
  label?: string
  small?: boolean
}) {
  const [confirming, setConfirming] = useState(false)
  const [pending, startTransition] = useTransition()
  const [error, setError] = useState('')

  if (confirming) {
    return (
      <span className="inline-flex items-center gap-2">
        <button
          onClick={() =>
            startTransition(async () => {
              const res = await onConfirm()
              if (!res.ok) setError(res.error ?? 'Erro')
              setConfirming(false)
            })
          }
          className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700"
        >
          {pending ? <Loader2 size={13} className="animate-spin" /> : 'Confirmar'}
        </button>
        <button onClick={() => setConfirming(false)} className="text-xs text-noir/50 hover:text-noir">
          Cancelar
        </button>
        {error && <span className="text-xs text-rose-600">{error}</span>}
      </span>
    )
  }

  return (
    <button
      onClick={() => setConfirming(true)}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-lg border border-rose-200 text-rose-600 transition hover:bg-rose-50',
        small ? 'px-2.5 py-1.5 text-xs' : 'px-3.5 py-2 text-xs font-semibold',
      )}
    >
      <Trash2 size={13} />
      {label}
    </button>
  )
}

export function AdminToggle({ checked, onChange, disabled }: {
  checked: boolean
  onChange: (value: boolean) => void
  disabled?: boolean
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={cn(
        'relative h-6 w-11 rounded-full transition-colors duration-300 disabled:opacity-50',
        checked ? 'bg-gold' : 'bg-noir/20',
      )}
    >
      <span
        className={cn(
          'absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all duration-300',
          checked ? 'left-[22px]' : 'left-0.5',
        )}
      />
    </button>
  )
}

export function SaveButton({ pending, label = 'Salvar alterações' }: { pending: boolean; label?: string }) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="btn-shine flex items-center gap-2 rounded-full bg-gold-gradient bg-[length:200%_auto] px-8 py-3.5 font-poppins text-xs font-semibold uppercase tracking-[0.18em] text-noir shadow-gold-soft hover:bg-right disabled:opacity-60"
    >
      {pending && <Loader2 size={14} className="animate-spin" />}
      {pending ? 'Salvando...' : label}
    </button>
  )
}

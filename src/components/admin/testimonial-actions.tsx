'use client'

import { useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { Pencil } from 'lucide-react'
import { deleteTestimonial, toggleTestimonialApproved } from '@/actions'
import { AdminToggle, ConfirmDeleteButton } from './ui'

export function TestimonialApprovedToggle({ id, approved }: { id: string; approved: boolean }) {
  const [pending, startTransition] = useTransition()
  return (
    <AdminToggle
      checked={approved}
      disabled={pending}
      onChange={(v) => startTransition(async () => { await toggleTestimonialApproved(id, v) })}
    />
  )
}

export function TestimonialRowActions({ id }: { id: string }) {
  const router = useRouter()
  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => router.push(`/admin/depoimentos?editar=${id}`)}
        className="inline-flex items-center gap-1.5 rounded-lg border border-noir/15 px-2.5 py-1.5 text-xs font-semibold text-noir/70 transition hover:border-gold hover:text-gold-dark"
      >
        <Pencil size={12} />
        Editar
      </button>
      <ConfirmDeleteButton small onConfirm={() => deleteTestimonial(id)} />
    </div>
  )
}

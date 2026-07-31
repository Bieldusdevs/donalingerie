'use client'

import { useTransition } from 'react'
import { Loader2 } from 'lucide-react'
import { deleteAppointment, updateAppointmentStatus } from '@/actions'
import { APPOINTMENT_STATUS_LABEL } from '@/lib/constants'
import { ConfirmDeleteButton } from './ui'
import { cn } from '@/lib/utils'

const STATUS_OPTIONS = ['pendente', 'confirmado', 'concluido', 'cancelado']

export function AppointmentStatusSelect({ id, status }: { id: string; status: string }) {
  const [pending, startTransition] = useTransition()
  return (
    <div className="relative inline-flex items-center">
      {pending && <Loader2 size={13} className="absolute -left-5 animate-spin text-gold-dark" />}
      <select
        defaultValue={status}
        onChange={(e) =>
          startTransition(async () => {
            await updateAppointmentStatus(id, e.target.value)
          })
        }
        className={cn(
          'appearance-none rounded-full border bg-white py-1.5 pl-3 pr-7 text-xs font-medium outline-none transition focus:border-gold',
          status === 'pendente' && 'border-amber-300 text-amber-700',
          status === 'confirmado' && 'border-sky-300 text-sky-700',
          status === 'concluido' && 'border-emerald-300 text-emerald-700',
          status === 'cancelado' && 'border-rose-300 text-rose-700',
        )}
        aria-label="Alterar status do agendamento"
      >
        {STATUS_OPTIONS.map((s) => (
          <option key={s} value={s}>
            {APPOINTMENT_STATUS_LABEL[s]}
          </option>
        ))}
      </select>
    </div>
  )
}

export function DeleteAppointmentButton({ id }: { id: string }) {
  return <ConfirmDeleteButton small onConfirm={() => deleteAppointment(id)} />
}

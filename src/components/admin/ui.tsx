// Componentes do admin seguros para Server Components (sem 'use client').
// Os componentes interativos ficam em client-ui.tsx e são re-exportados aqui.
import { cn } from '@/lib/utils'

export function PageHeader({ title, description, action }: {
  title: string
  description?: string
  action?: React.ReactNode
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-serif text-3xl text-noir">{title}</h1>
        {description && <p className="mt-1.5 text-sm text-noir/50">{description}</p>}
      </div>
      {action}
    </div>
  )
}

export function StatCard({ icon: Icon, label, value, hint, accent = false }: {
  icon: React.ElementType
  label: string
  value: string | number
  hint?: string
  accent?: boolean
}) {
  return (
    <div
      className={cn(
        'rounded-2xl border p-6 transition-shadow hover:shadow-luxe-sm',
        accent ? 'border-gold/30 bg-gradient-to-br from-gold/12 to-gold/5' : 'border-noir/8 bg-white',
      )}
    >
      <div className="flex items-center justify-between">
        <p className="font-poppins text-[10.5px] font-medium uppercase tracking-[0.2em] text-noir/50">{label}</p>
        <div className={cn('rounded-xl p-2.5', accent ? 'bg-gold-gradient text-noir' : 'bg-champagne text-gold-dark')}>
          <Icon size={17} />
        </div>
      </div>
      <p className="mt-3 font-serif text-4xl">{value}</p>
      {hint && <p className="mt-1 text-xs text-noir/45">{hint}</p>}
    </div>
  )
}

export { ConfirmDeleteButton, AdminToggle, SaveButton } from './client-ui'

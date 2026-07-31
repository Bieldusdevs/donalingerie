import Link from 'next/link'
import { MessageCircle } from 'lucide-react'
import { getAdminAppointments } from '@/lib/data'
import { PageHeader } from '@/components/admin/ui'
import { AppointmentStatusSelect, DeleteAppointmentButton } from '@/components/admin/appointment-actions'
import { APPOINTMENT_STATUS_LABEL, APPOINTMENT_STATUS_STYLE } from '@/lib/constants'
import { cn, formatDate, waLink } from '@/lib/utils'

const FILTERS = ['todos', 'pendente', 'confirmado', 'concluido', 'cancelado']

interface Props {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export default async function AdminAgendamentosPage({ searchParams }: Props) {
  const params = await searchParams
  const status = typeof params.status === 'string' ? params.status : 'todos'
  const appointments = await getAdminAppointments(status)

  return (
    <div>
      <PageHeader
        title="Agendamentos"
        description={`${appointments.length} ${appointments.length === 1 ? 'visita encontrada' : 'visitas encontradas'}`}
      />

      {/* Filtros */}
      <div className="mb-6 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <Link
            key={f}
            href={f === 'todos' ? '/admin/agendamentos' : `/admin/agendamentos?status=${f}`}
            className={cn(
              'rounded-full border px-4 py-2 text-xs font-medium transition-all',
              status === f || (f === 'todos' && status === 'todos')
                ? 'border-noir bg-noir text-gold'
                : 'border-noir/15 bg-white text-noir/55 hover:border-noir/40',
            )}
          >
            {f === 'todos' ? 'Todos' : APPOINTMENT_STATUS_LABEL[f]}
          </Link>
        ))}
      </div>

      <div className="overflow-x-auto rounded-2xl border border-noir/8 bg-white">
        <table className="w-full min-w-[900px] text-sm">
          <thead>
            <tr className="border-b border-noir/8 bg-champagne-light text-left">
              <th className="px-5 py-4 font-poppins text-[10px] uppercase tracking-[0.16em] text-noir/50">Cliente</th>
              <th className="px-4 py-4 font-poppins text-[10px] uppercase tracking-[0.16em] text-noir/50">WhatsApp</th>
              <th className="px-4 py-4 font-poppins text-[10px] uppercase tracking-[0.16em] text-noir/50">Endereço</th>
              <th className="px-4 py-4 font-poppins text-[10px] uppercase tracking-[0.16em] text-noir/50">Data</th>
              <th className="px-4 py-4 font-poppins text-[10px] uppercase tracking-[0.16em] text-noir/50">Horário</th>
              <th className="px-4 py-4 font-poppins text-[10px] uppercase tracking-[0.16em] text-noir/50">Detalhes</th>
              <th className="px-4 py-4 font-poppins text-[10px] uppercase tracking-[0.16em] text-noir/50">Status</th>
              <th className="px-4 py-4 text-right font-poppins text-[10px] uppercase tracking-[0.16em] text-noir/50">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-noir/6">
            {appointments.map((a) => (
              <tr key={a.id} className="align-top transition hover:bg-champagne-light/60">
                <td className="px-5 py-4 font-medium">{a.name}</td>
                <td className="px-4 py-4">
                  <a
                    href={waLink(a.whatsapp, `Olá ${a.name.split(' ')[0]}! Aqui é da Dona Lingerie, sobre sua visita agendada.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1daa53] hover:underline"
                  >
                    <MessageCircle size={13} />
                    {a.whatsapp}
                  </a>
                </td>
                <td className="max-w-[200px] px-4 py-4 text-xs leading-relaxed text-noir/60">
                  {a.address}
                  <span className="mt-0.5 block text-noir/40">{a.city}</span>
                </td>
                <td className="whitespace-nowrap px-4 py-4 font-medium">{formatDate(a.date)}</td>
                <td className="px-4 py-4 text-noir/60">{a.time}</td>
                <td className="max-w-[180px] px-4 py-4 text-xs leading-relaxed text-noir/50">
                  {a.size && <span className="block">Tam: {a.size}</span>}
                  {a.preferences?.length > 0 && <span className="block">Pref: {a.preferences.join(', ')}</span>}
                  {a.notes && <span className="mt-1 block italic text-noir/40">“{a.notes}”</span>}
                </td>
                <td className="px-4 py-4">
                  <AppointmentStatusSelect id={a.id} status={a.status} />
                  <span className={cn('mt-1.5 block w-fit rounded-full border px-2.5 py-0.5 text-[10px] lg:hidden', APPOINTMENT_STATUS_STYLE[a.status])}>
                    {APPOINTMENT_STATUS_LABEL[a.status]}
                  </span>
                </td>
                <td className="px-4 py-4 text-right">
                  <DeleteAppointmentButton id={a.id} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {appointments.length === 0 && (
          <div className="py-16 text-center">
            <p className="font-serif text-xl text-noir/60">Nenhum agendamento neste filtro</p>
            <p className="mt-1 text-sm text-noir/40">Novas solicitações do site aparecem aqui automaticamente.</p>
          </div>
        )}
      </div>
    </div>
  )
}

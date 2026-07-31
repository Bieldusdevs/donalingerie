import Link from 'next/link'
import { CalendarDays, Eye, MessageSquareQuote, Package, ShoppingBag, TrendingUp } from 'lucide-react'
import { getAdminStats, getAdminOrders, getTopProducts, getAdminAppointments } from '@/lib/data'
import { PageHeader, StatCard } from '@/components/admin/ui'
import { APPOINTMENT_STATUS_LABEL, APPOINTMENT_STATUS_STYLE, ORDER_STATUS_LABEL } from '@/lib/constants'
import { formatDate, formatDateTime, formatPrice, cn } from '@/lib/utils'

export default async function AdminDashboardPage() {
  const [stats, orders, topProducts, appointments] = await Promise.all([
    getAdminStats(),
    getAdminOrders(6),
    getTopProducts(5),
    getAdminAppointments('pendente'),
  ])

  const maxViews = Math.max(1, ...topProducts.map((p) => p.views))

  return (
    <div>
      <PageHeader title="Dashboard" description="Visão geral da sua boutique em tempo real." />

      {/* Cards principais */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Package} label="Total de produtos" value={stats.totalProducts} accent />
        <StatCard
          icon={CalendarDays}
          label="Agendamentos"
          value={stats.totalAppointments}
          hint={`${stats.pendingAppointments} aguardando confirmação`}
        />
        <StatCard icon={ShoppingBag} label="Pedidos" value={stats.totalOrders} />
        <StatCard icon={TrendingUp} label="Faturamento (pago)" value={formatPrice(stats.revenue)} />
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-2">
        {/* Produtos mais vistos */}
        <div className="rounded-2xl border border-noir/8 bg-white p-6">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-serif text-xl">
              <Eye size={18} className="text-gold-dark" />
              Produtos mais vistos
            </h2>
            <Link href="/admin/produtos" className="text-xs font-medium text-gold-dark hover:underline">
              Ver todos →
            </Link>
          </div>
          {topProducts.length === 0 ? (
            <p className="py-8 text-center text-sm text-noir/40">Nenhum produto cadastrado ainda.</p>
          ) : (
            <ul className="space-y-4">
              {topProducts.map((p) => (
                <li key={p.id}>
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <span className="font-medium">{p.name}</span>
                    <span className="text-xs text-noir/45">{p.views} views</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-noir/8">
                    <div
                      className="h-full rounded-full bg-gold-gradient transition-all"
                      style={{ width: `${Math.max(6, (p.views / maxViews) * 100)}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Últimos pedidos */}
        <div className="rounded-2xl border border-noir/8 bg-white p-6">
          <h2 className="mb-5 flex items-center gap-2 font-serif text-xl">
            <ShoppingBag size={18} className="text-gold-dark" />
            Últimos pedidos
          </h2>
          {orders.length === 0 ? (
            <p className="py-8 text-center text-sm text-noir/40">Nenhum pedido registrado ainda.</p>
          ) : (
            <ul className="divide-y divide-noir/6">
              {orders.map((o) => (
                <li key={o.id} className="flex items-center justify-between gap-3 py-3">
                  <div>
                    <p className="text-sm font-medium">{o.customer?.name ?? 'Cliente'}</p>
                    <p className="text-xs text-noir/45">{formatDateTime(o.created_at)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold">{formatPrice(Number(o.total))}</p>
                    <p className="text-[11px] text-noir/45">{ORDER_STATUS_LABEL[o.status] ?? o.status}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Agendamentos pendentes */}
      <div className="mt-6 rounded-2xl border border-noir/8 bg-white p-6">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="flex items-center gap-2 font-serif text-xl">
            <CalendarDays size={18} className="text-gold-dark" />
            Agendamentos pendentes
          </h2>
          <Link href="/admin/agendamentos" className="text-xs font-medium text-gold-dark hover:underline">
            Gerenciar →
          </Link>
        </div>
        {appointments.length === 0 ? (
          <p className="py-8 text-center text-sm text-noir/40">Nenhum agendamento pendente. Tudo em dia!</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr className="border-b border-noir/8 text-left">
                  <th className="pb-3 font-poppins text-[10px] uppercase tracking-[0.16em] text-noir/45">Cliente</th>
                  <th className="pb-3 font-poppins text-[10px] uppercase tracking-[0.16em] text-noir/45">Data</th>
                  <th className="pb-3 font-poppins text-[10px] uppercase tracking-[0.16em] text-noir/45">Horário</th>
                  <th className="pb-3 font-poppins text-[10px] uppercase tracking-[0.16em] text-noir/45">Cidade</th>
                  <th className="pb-3 font-poppins text-[10px] uppercase tracking-[0.16em] text-noir/45">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-noir/6">
                {appointments.slice(0, 6).map((a) => (
                  <tr key={a.id}>
                    <td className="py-3 font-medium">{a.name}</td>
                    <td className="py-3 text-noir/60">{formatDate(a.date)}</td>
                    <td className="py-3 text-noir/60">{a.time}</td>
                    <td className="py-3 text-noir/60">{a.city}</td>
                    <td className="py-3">
                      <span className={cn('rounded-full border px-3 py-1 text-[11px] font-medium', APPOINTMENT_STATUS_STYLE[a.status])}>
                        {APPOINTMENT_STATUS_LABEL[a.status]}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Estatísticas extras */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <StatCard icon={MessageSquareQuote} label="Depoimentos publicados" value={stats.totalTestimonials} />
        <StatCard
          icon={CalendarDays}
          label="Visitas confirmadas"
          value={Math.max(0, stats.totalAppointments - stats.pendingAppointments)}
          hint="Confirmadas, concluídas ou canceladas"
        />
      </div>
    </div>
  )
}

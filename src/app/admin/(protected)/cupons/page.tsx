import { getAdminCoupons } from '@/lib/data'
import { PageHeader } from '@/components/admin/ui'
import { CouponForm } from '@/components/admin/coupon-form'
import { CouponActiveToggle, DeleteCouponButton } from '@/components/admin/coupon-actions'
import { formatDate, formatPrice, cn } from '@/lib/utils'
import { Percent } from 'lucide-react'

export default async function AdminCuponsPage() {
  const coupons = await getAdminCoupons()

  return (
    <div>
      <PageHeader title="Cupons de Desconto" description="Crie códigos promocionais para suas clientes." />

      <div className="grid gap-6 xl:grid-cols-[380px_1fr]">
        <CouponForm />

        <div className="overflow-x-auto rounded-2xl border border-noir/8 bg-white">
          <table className="w-full min-w-[560px] text-sm">
            <thead>
              <tr className="border-b border-noir/8 bg-champagne-light text-left">
                <th className="px-5 py-4 font-poppins text-[10px] uppercase tracking-[0.16em] text-noir/50">Código</th>
                <th className="px-4 py-4 font-poppins text-[10px] uppercase tracking-[0.16em] text-noir/50">Desconto</th>
                <th className="px-4 py-4 font-poppins text-[10px] uppercase tracking-[0.16em] text-noir/50">Validade</th>
                <th className="px-4 py-4 font-poppins text-[10px] uppercase tracking-[0.16em] text-noir/50">Ativo</th>
                <th className="px-4 py-4 text-right font-poppins text-[10px] uppercase tracking-[0.16em] text-noir/50">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-noir/6">
              {coupons.map((c) => {
                const expired = c.valid_until ? new Date(c.valid_until) < new Date() : false
                return (
                  <tr key={c.id} className={cn('transition hover:bg-champagne-light/60', expired && 'opacity-55')}>
                    <td className="px-5 py-4">
                      <span className="rounded-lg bg-noir px-3 py-1.5 font-mono text-xs font-bold tracking-wider text-gold">
                        {c.code}
                      </span>
                      {expired && <p className="mt-1 text-[10px] font-semibold uppercase text-rose-500">Expirado</p>}
                    </td>
                    <td className="px-4 py-4 font-semibold">
                      {c.type === 'percent' ? (
                        <span className="inline-flex items-center gap-1">{Number(c.value)}<Percent size={13} /></span>
                      ) : (
                        formatPrice(Number(c.value))
                      )}
                    </td>
                    <td className="px-4 py-4 text-noir/60">
                      {c.valid_until ? formatDate(c.valid_until) : 'Sem validade'}
                    </td>
                    <td className="px-4 py-4">
                      <CouponActiveToggle coupon={c} />
                    </td>
                    <td className="px-4 py-4 text-right">
                      <DeleteCouponButton id={c.id} />
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          {coupons.length === 0 && (
            <div className="py-16 text-center">
              <p className="font-serif text-xl text-noir/60">Nenhum cupom criado</p>
              <p className="mt-1 text-sm text-noir/40">Crie o primeiro cupom usando o formulário ao lado.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

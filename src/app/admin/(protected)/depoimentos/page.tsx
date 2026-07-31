import { getAdminTestimonials, getAdminProducts } from '@/lib/data'
import { PageHeader } from '@/components/admin/ui'
import { TestimonialForm } from '@/components/admin/testimonial-form'
import { TestimonialApprovedToggle, TestimonialRowActions } from '@/components/admin/testimonial-actions'
import { Stars } from '@/components/ui/stars'
import { formatDate } from '@/lib/utils'

interface Props {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export default async function AdminDepoimentosPage({ searchParams }: Props) {
  const params = await searchParams
  const editId = typeof params.editar === 'string' ? params.editar : undefined

  const [testimonials, products] = await Promise.all([getAdminTestimonials(), getAdminProducts()])
  const editing = editId ? testimonials.find((t) => t.id === editId) : undefined

  return (
    <div>
      <PageHeader
        title="Depoimentos"
        description="Gerencie as avaliações exibidas na Home e nas páginas de produto."
      />

      <div className="grid gap-6 xl:grid-cols-[1fr_1.2fr]">
        <TestimonialForm
          key={editing?.id ?? 'novo'}
          testimonial={editing}
          products={products}
        />

        <ul className="space-y-4">
          {testimonials.map((t) => (
            <li key={t.id} className="rounded-2xl border border-noir/8 bg-white p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <Stars rating={t.rating} size={13} />
                  <p className="mt-2 text-sm leading-relaxed text-noir/75">“{t.text}”</p>
                  <p className="mt-2.5 font-poppins text-[10.5px] uppercase tracking-[0.16em] text-noir/45">
                    {t.name}
                    {t.city ? ` • ${t.city}` : ''} • {formatDate(t.created_at)}
                  </p>
                  {t.product_name && (
                    <span className="mt-2 inline-block rounded-full bg-gold/10 px-2.5 py-0.5 text-[10px] font-semibold text-gold-dark">
                      Produto: {t.product_name}
                    </span>
                  )}
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-noir/6 pt-3.5">
                <div className="flex items-center gap-2.5">
                  <TestimonialApprovedToggle id={t.id} approved={t.approved} />
                  <span className="text-[11px] text-noir/45">{t.approved ? 'Publicado' : 'Oculto'}</span>
                </div>
                <TestimonialRowActions id={t.id} />
              </div>
            </li>
          ))}
          {testimonials.length === 0 && (
            <li className="rounded-2xl border border-dashed border-noir/15 bg-white/60 py-14 text-center text-sm text-noir/45">
              Nenhum depoimento cadastrado ainda.
            </li>
          )}
        </ul>
      </div>
    </div>
  )
}

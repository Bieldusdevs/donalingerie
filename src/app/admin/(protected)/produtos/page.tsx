import Link from 'next/link'
import Image from 'next/image'
import { Plus, Search, Star } from 'lucide-react'
import { getAdminProducts } from '@/lib/data'
import { PageHeader, ConfirmDeleteButton } from '@/components/admin/ui'
import { DeleteProductButton, FeaturedToggle } from '@/components/admin/product-actions'
import { cn, formatPrice, placeholderGradient } from '@/lib/utils'

interface Props {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export default async function AdminProdutosPage({ searchParams }: Props) {
  const params = await searchParams
  const q = typeof params.q === 'string' ? params.q : undefined
  const products = await getAdminProducts(q)

  return (
    <div>
      <PageHeader
        title="Produtos"
        description={`${products.length} ${products.length === 1 ? 'produto cadastrado' : 'produtos cadastrados'}`}
        action={
          <Link
            href="/admin/produtos/novo"
            className="btn-shine flex items-center gap-2 rounded-full bg-gold-gradient bg-[length:200%_auto] px-6 py-3 font-poppins text-xs font-semibold uppercase tracking-[0.16em] text-noir shadow-gold-soft"
          >
            <Plus size={15} />
            Novo Produto
          </Link>
        }
      />

      {/* Busca */}
      <form className="mb-6 flex max-w-md items-center gap-2 rounded-full border border-noir/10 bg-white px-4 py-2.5">
        <Search size={16} className="text-noir/35" />
        <input
          name="q"
          defaultValue={q}
          placeholder="Buscar produto..."
          className="w-full bg-transparent text-sm outline-none placeholder:text-noir/35"
        />
      </form>

      <div className="overflow-x-auto rounded-2xl border border-noir/8 bg-white">
        <table className="w-full min-w-[820px] text-sm">
          <thead>
            <tr className="border-b border-noir/8 bg-champagne-light text-left">
              <th className="px-5 py-4 font-poppins text-[10px] uppercase tracking-[0.16em] text-noir/50">Produto</th>
              <th className="px-4 py-4 font-poppins text-[10px] uppercase tracking-[0.16em] text-noir/50">Categoria</th>
              <th className="px-4 py-4 font-poppins text-[10px] uppercase tracking-[0.16em] text-noir/50">Preço</th>
              <th className="px-4 py-4 font-poppins text-[10px] uppercase tracking-[0.16em] text-noir/50">Estoque</th>
              <th className="px-4 py-4 font-poppins text-[10px] uppercase tracking-[0.16em] text-noir/50">Status</th>
              <th className="px-4 py-4 text-center font-poppins text-[10px] uppercase tracking-[0.16em] text-noir/50">Destaque</th>
              <th className="px-4 py-4 text-right font-poppins text-[10px] uppercase tracking-[0.16em] text-noir/50">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-noir/6">
            {products.map((p) => (
              <tr key={p.id} className="transition hover:bg-champagne-light/60">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3.5">
                    <div className={cn('relative h-12 w-10 shrink-0 overflow-hidden rounded-lg bg-gradient-to-br', placeholderGradient(p.name))}>
                      {p.images[0] && <Image src={p.images[0]} alt={p.name} fill className="object-cover" sizes="40px" />}
                    </div>
                    <div>
                      <p className="font-medium leading-tight">{p.name}</p>
                      <p className="mt-0.5 text-xs text-noir/40">{p.sizes.join(', ') || '—'}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3.5 text-noir/60">{p.category_name || '—'}</td>
                <td className="px-4 py-3.5">
                  <p className="font-semibold">{formatPrice(p.price)}</p>
                  {p.compare_at_price && (
                    <p className="text-xs text-noir/40 line-through">{formatPrice(p.compare_at_price)}</p>
                  )}
                </td>
                <td className="px-4 py-3.5">
                  <span className={cn('font-medium', p.stock <= 3 ? 'text-rose-600' : 'text-noir/70')}>
                    {p.stock}
                  </span>
                </td>
                <td className="px-4 py-3.5">
                  <span
                    className={cn(
                      'rounded-full px-3 py-1 text-[11px] font-medium',
                      p.active ? 'bg-emerald-50 text-emerald-700' : 'bg-noir/8 text-noir/50',
                    )}
                  >
                    {p.active ? 'Ativo' : 'Oculto'}
                  </span>
                </td>
                <td className="px-4 py-3.5 text-center">
                  <FeaturedToggle id={p.id} featured={p.featured} />
                </td>
                <td className="px-4 py-3.5">
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      href={`/admin/produtos/${p.id}`}
                      className="rounded-lg border border-noir/15 px-3.5 py-1.5 text-xs font-semibold text-noir/70 transition hover:border-gold hover:text-gold-dark"
                    >
                      Editar
                    </Link>
                    <DeleteProductButton id={p.id} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {products.length === 0 && (
          <div className="py-16 text-center">
            <p className="font-serif text-xl text-noir/60">Nenhum produto encontrado</p>
            <p className="mt-1 text-sm text-noir/40">Cadastre o primeiro produto da sua boutique.</p>
          </div>
        )}
      </div>
    </div>
  )
}

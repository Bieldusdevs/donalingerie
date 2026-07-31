import { notFound } from 'next/navigation'
import { getAdminProduct, getCategories } from '@/lib/data'
import { ProductForm } from '@/components/admin/product-form'
import { PageHeader } from '@/components/admin/ui'

interface Props {
  params: Promise<{ id: string }>
}

export default async function EditarProdutoPage({ params }: Props) {
  const { id } = await params
  const [product, categories] = await Promise.all([getAdminProduct(id), getCategories()])
  if (!product) notFound()

  return (
    <div>
      <PageHeader title="Editar Produto" description={product.name} />
      <ProductForm categories={categories} product={product} />
    </div>
  )
}

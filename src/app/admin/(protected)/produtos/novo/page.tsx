import { getCategories } from '@/lib/data'
import { ProductForm } from '@/components/admin/product-form'
import { PageHeader } from '@/components/admin/ui'

export default async function NovoProdutoPage() {
  const categories = await getCategories()
  return (
    <div>
      <PageHeader title="Novo Produto" description="Cadastre uma nova peça para a loja." />
      <ProductForm categories={categories} />
    </div>
  )
}

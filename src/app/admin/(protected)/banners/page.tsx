import { getSettings } from '@/lib/data'
import { PageHeader } from '@/components/admin/ui'
import { BannerForm } from '@/components/admin/banner-form'

export default async function AdminBannersPage() {
  const settings = await getSettings()
  return (
    <div>
      <PageHeader
        title="Banners & Home"
        description="Altere imagens, textos e botões da página inicial sem tocar no código."
      />
      <BannerForm settings={settings} />
    </div>
  )
}

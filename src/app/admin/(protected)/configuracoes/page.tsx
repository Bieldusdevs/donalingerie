import { getSettings } from '@/lib/data'
import { PageHeader } from '@/components/admin/ui'
import { SettingsForm } from '@/components/admin/settings-form'

export default async function AdminConfiguracoesPage() {
  const settings = await getSettings()
  return (
    <div>
      <PageHeader
        title="Configurações do Site"
        description="Todas as alterações refletem instantaneamente no site público."
      />
      <SettingsForm settings={settings} />
    </div>
  )
}

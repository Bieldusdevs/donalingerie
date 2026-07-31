import { getAdminUser } from '@/lib/admin-auth'
import { AdminSidebar } from '@/components/admin/sidebar'
import { AlertTriangle } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function ProtectedAdminLayout({ children }: { children: React.ReactNode }) {
  const { configured, email } = await getAdminUser()

  if (!configured) {
    return (
      <div className="flex min-h-screen items-center justify-center px-5 py-12">
        <div className="w-full max-w-2xl rounded-3xl border border-gold/30 bg-white p-10 shadow-luxe">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/15">
              <AlertTriangle className="text-gold-dark" size={22} />
            </div>
            <h1 className="font-serif text-2xl">Configuração necessária</h1>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-noir/60">
            O painel administrativo precisa do Supabase configurado. Siga os passos:
          </p>
          <ol className="mt-5 list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-noir/70">
            <li>Crie um projeto gratuito em <strong>supabase.com</strong>.</li>
            <li>
              Execute o SQL de{' '}
              <code className="rounded bg-champagne px-2 py-0.5 text-xs">supabase/schema.sql</code> no SQL Editor.
            </li>
            <li>
              Preencha <code className="rounded bg-champagne px-2 py-0.5 text-xs">NEXT_PUBLIC_SUPABASE_URL</code>,{' '}
              <code className="rounded bg-champagne px-2 py-0.5 text-xs">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> e{' '}
              <code className="rounded bg-champagne px-2 py-0.5 text-xs">SUPABASE_SERVICE_ROLE_KEY</code> no{' '}
              <code className="rounded bg-champagne px-2 py-0.5 text-xs">.env.local</code>.
            </li>
            <li>
              Crie um usuário em <strong>Authentication → Users</strong> e cadastre o e-mail na tabela{' '}
              <strong>admins</strong>.
            </li>
            <li>Reinicie o servidor e acesse <strong>/admin/login</strong>.</li>
          </ol>
          <p className="mt-6 rounded-2xl bg-champagne p-4 text-xs leading-relaxed text-noir/55">
            Enquanto isso, o site público funciona normalmente com conteúdo de demonstração.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div>
      <AdminSidebar email={email} />
      <div className="lg:pl-64">
        <main className="mx-auto max-w-6xl px-4 py-8 pt-20 sm:px-8 lg:px-10 lg:py-10 lg:pt-10">{children}</main>
      </div>
    </div>
  )
}

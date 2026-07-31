'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useState } from 'react'
import {
  CalendarDays, ExternalLink, Image as ImageIcon, LayoutDashboard, LogOut, Menu,
  MessageSquareQuote, Package, Settings, Tag, X,
} from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { cn } from '@/lib/utils'

const NAV = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/produtos', label: 'Produtos', icon: Package },
  { href: '/admin/banners', label: 'Banners & Home', icon: ImageIcon },
  { href: '/admin/agendamentos', label: 'Agendamentos', icon: CalendarDays },
  { href: '/admin/depoimentos', label: 'Depoimentos', icon: MessageSquareQuote },
  { href: '/admin/cupons', label: 'Cupons', icon: Tag },
  { href: '/admin/configuracoes', label: 'Configurações', icon: Settings },
]

export function AdminSidebar({ email }: { email: string | null }) {
  const pathname = usePathname()
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)

  const logout = async () => {
    setLoggingOut(true)
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/admin/login')
    router.refresh()
  }

  const nav = (
    <nav className="flex flex-1 flex-col gap-1 overflow-y-auto p-4">
      {NAV.map((item) => {
        const active = item.href === '/admin' ? pathname === '/admin' : pathname.startsWith(item.href)
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setOpen(false)}
            className={cn(
              'flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all',
              active
                ? 'bg-gold-gradient text-noir shadow-gold-soft'
                : 'text-white/60 hover:bg-white/5 hover:text-white',
            )}
          >
            <item.icon size={17} strokeWidth={active ? 2.2 : 1.8} />
            {item.label}
          </Link>
        )
      })}
    </nav>
  )

  const footer = (
    <div className="border-t border-white/10 p-4">
      <Link
        href="/"
        target="_blank"
        className="mb-2 flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm text-white/50 transition hover:bg-white/5 hover:text-white"
      >
        <ExternalLink size={16} />
        Ver site
      </Link>
      <button
        onClick={logout}
        disabled={loggingOut}
        className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm text-white/50 transition hover:bg-white/5 hover:text-rose-300"
      >
        <LogOut size={16} />
        {loggingOut ? 'Saindo...' : 'Sair'}
      </button>
      {email && <p className="mt-3 truncate px-4 text-[11px] text-white/30">{email}</p>}
    </div>
  )

  return (
    <>
      {/* Botão mobile */}
      <button
        onClick={() => setOpen(true)}
        aria-label="Abrir menu administrativo"
        className="fixed left-4 top-4 z-40 rounded-xl bg-noir p-3 text-gold shadow-luxe lg:hidden"
      >
        <Menu size={19} />
      </button>

      {/* Sidebar desktop */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col bg-noir lg:flex">
        <div className="border-b border-white/10 p-6">
          <p className="font-serif text-xl text-white">
            Dona <span className="gold-text italic">Lingerie</span>
          </p>
          <p className="mt-1 font-poppins text-[9px] uppercase tracking-[0.35em] text-white/40">
            Painel Administrativo
          </p>
        </div>
        {nav}
        {footer}
      </aside>

      {/* Sidebar mobile */}
      {open && (
        <div className="fixed inset-0 z-[100] lg:hidden">
          <div className="absolute inset-0 bg-noir/50 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 flex w-72 flex-col bg-noir">
            <div className="flex items-center justify-between border-b border-white/10 p-5">
              <p className="font-serif text-lg text-white">
                Dona <span className="gold-text italic">Lingerie</span>
              </p>
              <button onClick={() => setOpen(false)} aria-label="Fechar menu" className="rounded-lg p-2 text-white/60 hover:bg-white/5">
                <X size={18} />
              </button>
            </div>
            {nav}
            {footer}
          </aside>
        </div>
      )}
    </>
  )
}

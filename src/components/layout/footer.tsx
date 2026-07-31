import Link from 'next/link'
import { Clock, Facebook, Instagram, Mail, MapPin, Music2, ShieldCheck, Truck } from 'lucide-react'
import { NAV_LINKS, CATEGORY_LIST } from '@/lib/constants'
import { Logo } from '@/components/ui/logo'
import type { Settings } from '@/lib/types'

export function Footer({ settings }: { settings: Settings }) {
  const socials = [
    { href: settings.instagram, icon: Instagram, label: 'Instagram' },
    { href: settings.facebook, icon: Facebook, label: 'Facebook' },
    { href: settings.tiktok, icon: Music2, label: 'TikTok' },
  ].filter((s) => s.href)

  return (
    <footer id="contato" className="relative overflow-hidden bg-noir text-white">
      <div className="dark-section-glow absolute inset-0" aria-hidden />
      <div className="container-luxe relative py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Marca */}
          <div>
            <Logo dark />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/55">
              Lingerie premium com atendimento domiciliar exclusivo. Elegância, conforto e privacidade
              entregues na sua porta.
            </p>
            {socials.length > 0 && (
              <div className="mt-6 flex gap-3">
                {socials.map(({ href, icon: Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-gold hover:text-gold"
                  >
                    <Icon size={17} />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Navegação */}
          <div>
            <h3 className="overline-luxe mb-5 !text-gold">Navegação</h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-white/60 transition hover:text-gold">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categorias */}
          <div>
            <h3 className="overline-luxe mb-5 !text-gold">Categorias</h3>
            <ul className="space-y-3">
              {CATEGORY_LIST.map((c) => (
                <li key={c.slug}>
                  <Link href={`/loja?categoria=${c.slug}`} className="text-sm text-white/60 transition hover:text-gold">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="overline-luxe mb-5 !text-gold">Contato</h3>
            <ul className="space-y-3.5 text-sm text-white/60">
              <li className="flex items-start gap-3">
                <Mail size={16} className="mt-0.5 shrink-0 text-gold" />
                <a href={`mailto:${settings.email}`} className="hover:text-gold">{settings.email}</a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-gold" />
                <span>{settings.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={16} className="mt-0.5 shrink-0 text-gold" />
                <span>{settings.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Selos */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 border-t border-white/10 pt-8 text-white/45">
          <span className="flex items-center gap-2 text-xs uppercase tracking-[0.16em]">
            <ShieldCheck size={16} className="text-gold" /> Compra 100% Segura
          </span>
          <span className="flex items-center gap-2 text-xs uppercase tracking-[0.16em]">
            <Truck size={16} className="text-gold" /> Entrega & Visita Domiciliar
          </span>
          <span className="text-xs uppercase tracking-[0.16em] text-white/45">
            Mercado Pago • Pix • Cartões
          </span>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 text-xs text-white/35 sm:flex-row">
          <p>© {new Date().getFullYear()} Dona Lingerie. Todos os direitos reservados.</p>
          <p className="font-poppins uppercase tracking-[0.24em]">Feito com elegância no Brasil</p>
        </div>
      </div>
    </footer>
  )
}

'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react'
import { NAV_LINKS } from '@/lib/constants'
import { cn } from '@/lib/utils'
import { Logo } from '@/components/ui/logo'
import { useCart } from '@/components/store'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const pathname = usePathname()
  const { count, openCart, favorites } = useCart()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
    setSearchOpen(false)
  }, [pathname])

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-50 w-full transition-all duration-500',
          scrolled ? 'glass shadow-luxe-sm' : 'bg-white/90 backdrop-blur-sm',
        )}
      >
        <nav className="container-luxe flex h-[72px] items-center justify-between gap-4">
          <Logo />

          {/* Links desktop */}
          <ul className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "group relative font-poppins text-[12.5px] font-medium uppercase tracking-[0.16em] transition-colors",
                    pathname === link.href ? 'text-gold-dark' : 'text-noir/70 hover:text-noir',
                  )}
                >
                  {link.label}
                  <span
                    className={cn(
                      'absolute -bottom-1.5 left-0 h-px bg-gold transition-all duration-300',
                      pathname === link.href ? 'w-full' : 'w-0 group-hover:w-full',
                    )}
                  />
                </Link>
              </li>
            ))}
          </ul>

          {/* Ações */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Buscar"
              className="rounded-full p-2.5 text-noir/70 transition hover:bg-champagne hover:text-noir"
            >
              <Search size={19} />
            </button>
            <Link
              href="/favoritos"
              aria-label="Favoritos"
              className="relative hidden rounded-full p-2.5 text-noir/70 transition hover:bg-champagne hover:text-noir sm:block"
            >
              <Heart size={19} />
              {favorites.length > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-gold text-[10px] font-bold text-noir h-[18px] w-[18px]">
                  {favorites.length}
                </span>
              )}
            </Link>
            <button
              onClick={openCart}
              aria-label="Carrinho"
              className="relative rounded-full p-2.5 text-noir/70 transition hover:bg-champagne hover:text-noir"
            >
              <ShoppingBag size={19} />
              {count > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-gold text-[10px] font-bold text-noir">
                  {count}
                </span>
              )}
            </button>
            <button
              onClick={() => setOpen(true)}
              aria-label="Abrir menu"
              className="rounded-full p-2.5 text-noir/70 transition hover:bg-champagne lg:hidden"
            >
              <Menu size={20} />
            </button>
          </div>
        </nav>

        {/* Busca expansível */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden border-t border-noir/5"
            >
              <form action="/loja" className="container-luxe flex items-center gap-3 py-4">
                <Search size={18} className="text-noir/40" />
                <input
                  name="q"
                  autoFocus
                  placeholder="Buscar por conjunto, renda, body..."
                  className="w-full bg-transparent text-sm outline-none placeholder:text-noir/35"
                />
                <button type="submit" className="font-poppins text-xs uppercase tracking-[0.18em] text-gold-dark hover:text-gold">
                  Buscar
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Menu mobile */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[60] bg-noir/40 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              className="fixed right-0 top-0 z-[70] flex h-full w-[85%] max-w-sm flex-col bg-champagne-light lg:hidden"
              data-lenis-prevent
            >
              <div className="flex items-center justify-between border-b border-noir/8 p-6">
                <Logo />
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Fechar menu"
                  className="rounded-full p-2 text-noir/60 hover:bg-noir/5"
                >
                  <X size={22} />
                </button>
              </div>
              <nav className="flex flex-col gap-1 p-6">
                {NAV_LINKS.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * i, duration: 0.4 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-center justify-between border-b border-noir/5 py-4 font-serif text-2xl text-noir transition-colors hover:text-gold-dark"
                    >
                      {link.label}
                      <span className="h-px w-6 bg-gold transition-all group-hover:w-10" />
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className="mt-auto p-6">
                <Link
                  href="/agendamento"
                  onClick={() => setOpen(false)}
                  className="btn-shine block rounded-full bg-gold-gradient bg-[length:200%_auto] py-4 text-center font-poppins text-xs font-semibold uppercase tracking-[0.2em] text-noir shadow-gold-soft"
                >
                  Agendar Visita Exclusiva
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

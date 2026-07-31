'use client'

import Link from 'next/link'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { cartKey, useCart } from '@/components/store'
import { formatPrice, placeholderGradient, waLink } from '@/lib/utils'
import type { Settings } from '@/lib/types'

export function CartDrawer({ settings }: { settings: Settings }) {
  const { items, isOpen, closeCart, setQty, removeItem, subtotal } = useCart()

  const whatsappOrderMessage = () => {
    const lines = items.map(
      (i) => `• ${i.qty}x ${i.name} (${i.size}${i.color ? ` / ${i.color}` : ''}) — ${formatPrice(i.price * i.qty)}`,
    )
    return `Olá! Gostaria de finalizar meu pedido:\n\n${lines.join('\n')}\n\nSubtotal: ${formatPrice(subtotal)}`
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-[80] bg-noir/45 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 280 }}
            className="fixed right-0 top-0 z-[90] flex h-full w-full max-w-md flex-col bg-white shadow-luxe"
            data-lenis-prevent
            aria-label="Carrinho de compras"
          >
            <div className="flex items-center justify-between border-b border-noir/8 px-6 py-5">
              <h2 className="flex items-center gap-2.5 font-serif text-xl">
                <ShoppingBag size={20} className="text-gold-dark" />
                Sua Sacola
              </h2>
              <button onClick={closeCart} aria-label="Fechar carrinho" className="rounded-full p-2 text-noir/50 hover:bg-champagne">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-4 rounded-full bg-champagne p-6">
                    <ShoppingBag size={32} className="text-gold-dark" />
                  </div>
                  <p className="font-serif text-xl">Sua sacola está vazia</p>
                  <p className="mt-2 max-w-[240px] text-sm text-noir/50">
                    Descubra peças que unem elegância, conforto e desejo.
                  </p>
                  <Link
                    href="/loja"
                    onClick={closeCart}
                    className="btn-shine mt-6 rounded-full bg-gold-gradient bg-[length:200%_auto] px-8 py-3 font-poppins text-xs font-semibold uppercase tracking-[0.2em] text-noir"
                  >
                    Explorar a Loja
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-noir/6">
                  {items.map((item) => {
                    const key = cartKey(item)
                    return (
                      <li key={key} className="flex gap-4 py-4">
                        <div className={`relative h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br ${placeholderGradient(item.name)}`}>
                          {item.image ? (
                            <Image src={item.image} alt={item.name} fill className="object-cover" sizes="80px" />
                          ) : (
                            <div className="flex h-full items-center justify-center">
                              <span className="font-serif text-lg italic text-noir/35">Dona</span>
                            </div>
                          )}
                        </div>
                        <div className="flex flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <Link href={`/produto/${item.slug}`} onClick={closeCart} className="text-sm font-medium leading-snug hover:text-gold-dark">
                              {item.name}
                            </Link>
                            <button onClick={() => removeItem(key)} aria-label="Remover" className="text-noir/35 hover:text-red-500">
                              <Trash2 size={15} />
                            </button>
                          </div>
                          <p className="mt-0.5 text-xs text-noir/45">
                            Tam {item.size}
                            {item.color ? ` • ${item.color}` : ''}
                          </p>
                          <div className="mt-auto flex items-center justify-between pt-2">
                            <div className="flex items-center rounded-full border border-noir/10">
                              <button onClick={() => setQty(key, item.qty - 1)} aria-label="Diminuir" className="p-1.5 px-2 text-noir/50 hover:text-noir">
                                <Minus size={13} />
                              </button>
                              <span className="w-7 text-center text-xs font-medium">{item.qty}</span>
                              <button onClick={() => setQty(key, item.qty + 1)} aria-label="Aumentar" className="p-1.5 px-2 text-noir/50 hover:text-noir">
                                <Plus size={13} />
                              </button>
                            </div>
                            <span className="text-sm font-semibold">{formatPrice(item.price * item.qty)}</span>
                          </div>
                        </div>
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-noir/8 bg-champagne-light px-6 py-5">
                <div className="mb-1 flex items-center justify-between">
                  <span className="font-poppins text-xs uppercase tracking-[0.18em] text-noir/55">Subtotal</span>
                  <span className="font-serif text-2xl">{formatPrice(subtotal)}</span>
                </div>
                <p className="mb-4 text-xs text-noir/45">Frete e entrega combinados após a compra.</p>
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="btn-shine mb-2.5 block rounded-full bg-gold-gradient bg-[length:200%_auto] py-4 text-center font-poppins text-xs font-semibold uppercase tracking-[0.2em] text-noir shadow-gold-soft"
                >
                  Finalizar Compra
                </Link>
                <a
                  href={waLink(settings.whatsapp, whatsappOrderMessage())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-full bg-[#25D366] py-4 text-center font-poppins text-xs font-semibold uppercase tracking-[0.2em] text-white"
                >
                  Pedir pelo WhatsApp
                </a>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}

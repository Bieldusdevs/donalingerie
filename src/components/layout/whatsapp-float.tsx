'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { MessageCircle, X } from 'lucide-react'
import { waLink } from '@/lib/utils'
import type { Settings } from '@/lib/types'

export function WhatsAppFloat({ settings }: { settings: Settings }) {
  const [open, setOpen] = useState(false)
  const href = waLink(settings.whatsapp, settings.whatsapp_message)

  return (
    <div className="fixed bottom-6 right-6 z-[75] flex flex-col items-end gap-3">
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 12, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="glass w-72 rounded-2xl p-5 shadow-luxe"
        >
          <button
            onClick={() => setOpen(false)}
            aria-label="Fechar"
            className="absolute right-3 top-3 text-noir/40 hover:text-noir"
          >
            <X size={15} />
          </button>
          <p className="font-serif text-lg">Atendimento Dona</p>
          <p className="mt-1.5 text-[13px] leading-relaxed text-noir/60">
            Olá! Como podemos ajudar? Fale conosco sobre peças, tamanhos ou agende sua visita exclusiva.
          </p>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-3 font-poppins text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition hover:brightness-105"
          >
            <MessageCircle size={15} />
            Iniciar Conversa
          </a>
        </motion.div>
      )}

      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.2, type: 'spring', stiffness: 260, damping: 18 }}
        onClick={() => setOpen((v) => !v)}
        aria-label="Falar no WhatsApp"
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_35px_-8px_rgba(37,211,102,0.65)] transition hover:scale-105"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/35" />
        <MessageCircle size={26} className="relative" />
      </motion.button>
    </div>
  )
}

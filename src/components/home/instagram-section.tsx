'use client'

import { motion } from 'framer-motion'
import { Instagram } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Settings } from '@/lib/types'

const TILE_SEEDS = ['renda-aurora', 'cetim-lua', 'body-noir', 'tule-dourado', 'nuvem-basic', 'belle-plus']

function handle(url: string) {
  try {
    const parts = url.replace(/\/$/, '').split('/')
    return `@${parts[parts.length - 1] || 'donalingerie'}`
  } catch {
    return '@donalingerie'
  }
}

export function InstagramSection({ settings }: { settings: Settings }) {
  const profile = settings.instagram || 'https://instagram.com/donalingerie'
  const GRADS = [
    'from-[#3A2E3E] via-[#7E6A88] to-[#D9C7DC]',
    'from-[#6E1E2B] via-[#A05548] to-[#E0B8A5]',
    'from-[#A8862A] via-[#D4AF37] to-[#F3E2A0]',
    'from-[#2A2A2A] via-[#4A3B2E] to-[#C9B08E]',
    'from-[#22304A] via-[#4A5E7E] to-[#B8C4D9]',
    'from-[#8C5A4A] via-[#C08B72] to-[#EAD0BC]',
  ]

  return (
    <section className="section-padding bg-white">
      <div className="container-luxe">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center"
        >
          <p className="overline-luxe mb-4">Siga-nos</p>
          <a
            href={profile}
            target="_blank"
            rel="noopener noreferrer"
            className="headline-serif inline-flex items-center gap-3 transition-colors hover:text-gold-dark"
          >
            <Instagram className="text-gold-dark" size={30} />
            {handle(profile)}
          </a>
          <div className="gold-divider mt-6" />
          <p className="mx-auto mt-6 max-w-xl text-base text-noir/55">
            Bastidores, lançamentos e inspirações diárias de como se sentir deslumbrante.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {TILE_SEEDS.map((seed, i) => (
            <motion.a
              key={seed}
              href={profile}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.06 }}
              className="group relative aspect-square overflow-hidden rounded-xl"
            >
              <div
                className={cn(
                  'absolute inset-0 bg-gradient-to-br transition-transform duration-[1.2s] group-hover:scale-110',
                  GRADS[i % GRADS.length],
                )}
              />
              <div className="flex h-full items-center justify-center">
                <span className="font-serif text-xl italic text-white/50">Dona</span>
              </div>
              <div className="absolute inset-0 flex items-center justify-center bg-noir/45 opacity-0 backdrop-blur-[2px] transition-all duration-400 group-hover:opacity-100">
                <Instagram className="text-white" size={26} />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}

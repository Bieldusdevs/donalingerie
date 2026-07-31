'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SectionHeading } from '@/components/ui/section-heading'
import type { Category } from '@/lib/types'

const LAYOUT = [
  'lg:col-span-2 lg:row-span-2 aspect-[4/5] lg:aspect-auto',
  'aspect-[4/3] lg:aspect-auto',
  'aspect-[4/3] lg:aspect-auto',
  'lg:col-span-2 aspect-[16/8] lg:aspect-auto',
  'aspect-[4/3] lg:aspect-auto',
  'aspect-[4/3] lg:aspect-auto',
  'lg:col-span-2 aspect-[16/8] lg:aspect-auto',
]

const GRADIENTS = [
  'from-[#2A2A2A] to-[#4A3B2E]',
  'from-[#6E1E2B] to-[#A05548]',
  'from-[#A8862A] to-[#D4AF37]',
  'from-[#22304A] to-[#4A5E7E]',
  'from-[#8C5A4A] to-[#D9BFAE]',
  'from-[#4A5540] to-[#8A9678]',
  'from-[#3A2E3E] to-[#7E6A88]',
]

export function CategoriesShowcase({ categories }: { categories: Category[] }) {
  return (
    <section className="section-padding bg-champagne-light fabric-lines">
      <div className="container-luxe">
        <SectionHeading
          overline="Coleções"
          title="Explore por |Categoria|"
          description="Do básico essencial ao inesquecível — cada peça é escolhida para celebrar sua feminilidade."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-3">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className={cn(LAYOUT[i % LAYOUT.length])}
            >
              <Link
                href={`/loja?categoria=${cat.slug}`}
                className="group relative flex h-full min-h-[180px] w-full overflow-hidden rounded-2xl shadow-luxe-sm"
              >
                <div
                  className={cn(
                    'absolute inset-0 bg-gradient-to-br transition-transform duration-[1.4s] ease-out group-hover:scale-110',
                    GRADIENTS[i % GRADIENTS.length],
                  )}
                />
                <div className="absolute inset-0 bg-noir/20 transition-colors duration-500 group-hover:bg-noir/35" />
                <div
                  className="pointer-events-none absolute inset-0 opacity-25 mix-blend-overlay"
                  style={{
                    backgroundImage:
                      'radial-gradient(circle at 30% 20%, rgba(255,255,255,0.45), transparent 55%)',
                  }}
                />
                <div className="relative flex h-full w-full flex-col justify-end p-6">
                  <div className="flex items-end justify-between">
                    <div>
                      <h3 className="font-serif text-2xl text-white drop-shadow-sm">{cat.name}</h3>
                      <p className="mt-1 max-w-[220px] text-xs text-white/70 opacity-0 transition-all duration-500 group-hover:opacity-100">
                        {cat.description}
                      </p>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/30 text-white transition-all duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-noir">
                      <ArrowUpRight size={17} />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

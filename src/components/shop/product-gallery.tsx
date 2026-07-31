'use client'

import { useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { cn, placeholderGradient } from '@/lib/utils'

interface Props {
  images: string[]
  name: string
  categoryName: string
  discount?: number
}

export function ProductGallery({ images, name, categoryName, discount }: Props) {
  const [active, setActive] = useState(0)
  const [zoom, setZoom] = useState(false)
  const [origin, setOrigin] = useState('50% 50%')
  const [lightbox, setLightbox] = useState(false)

  const hasImages = images.length > 0
  const current = hasImages ? images[active] : null

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setOrigin(`${x}% ${y}%`)
  }

  const nav = (dir: number) => {
    if (!hasImages) return
    setActive((a) => (a + dir + images.length) % images.length)
  }

  return (
    <div>
      {/* Imagem principal com zoom */}
      <div
        className={cn(
          'group relative aspect-[4/5] overflow-hidden rounded-3xl shadow-luxe-sm',
          hasImages ? 'cursor-zoom-in' : '',
        )}
        onMouseMove={onMove}
        onMouseEnter={() => setZoom(true)}
        onMouseLeave={() => setZoom(false)}
        onClick={() => hasImages && setLightbox(true)}
      >
        {current ? (
          <Image
            src={current}
            alt={name}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-300 ease-out"
            style={zoom ? { transform: 'scale(1.8)', transformOrigin: origin } : undefined}
          />
        ) : (
          <div className={cn('flex h-full flex-col items-center justify-center bg-gradient-to-br', placeholderGradient(name))}>
            <span className="font-serif text-6xl italic text-noir/20">Dona</span>
            <span className="mt-3 font-poppins text-[10px] uppercase tracking-[0.4em] text-noir/30">{categoryName}</span>
            <p className="mt-6 max-w-[220px] text-center text-xs text-noir/40">
              Fotos reais disponíveis na visita domiciliar ou pelo WhatsApp
            </p>
          </div>
        )}

        {discount && discount > 0 ? (
          <span className="absolute left-4 top-4 rounded-full bg-noir px-4 py-1.5 font-poppins text-xs font-semibold text-gold">
            -{discount}%
          </span>
        ) : null}

        {hasImages && (
          <div className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full bg-white/85 px-4 py-2 text-xs text-noir/60 opacity-0 backdrop-blur transition group-hover:opacity-100">
            <Expand size={13} />
            Ampliar
          </div>
        )}
      </div>

      {/* Miniaturas */}
      {images.length > 1 && (
        <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
          {images.map((img, i) => (
            <button
              key={img + i}
              onClick={() => setActive(i)}
              aria-label={`Ver foto ${i + 1}`}
              className={cn(
                'relative h-20 w-16 shrink-0 overflow-hidden rounded-xl border-2 transition',
                i === active ? 'border-gold shadow-gold-soft' : 'border-transparent opacity-60 hover:opacity-100',
              )}
            >
              <Image src={img} alt={`${name} — foto ${i + 1}`} fill sizes="64px" className="object-cover" />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && current && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-noir/92 p-4 backdrop-blur-md"
            onClick={() => setLightbox(false)}
          >
            <button
              onClick={() => setLightbox(false)}
              aria-label="Fechar"
              className="absolute right-5 top-5 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20"
            >
              <X size={20} />
            </button>
            {images.length > 1 && (
              <>
                <button
                  onClick={(e) => { e.stopPropagation(); nav(-1) }}
                  aria-label="Anterior"
                  className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20"
                >
                  <ChevronLeft size={22} />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); nav(1) }}
                  aria-label="Próxima"
                  className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20"
                >
                  <ChevronRight size={22} />
                </button>
              </>
            )}
            <motion.div
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              className="relative h-[82vh] w-full max-w-3xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={images[active]} alt={name} fill className="object-contain" sizes="100vw" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

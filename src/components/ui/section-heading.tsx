'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface Props {
  overline?: string
  title: string
  description?: string
  align?: 'center' | 'left'
  dark?: boolean
}

export function SectionHeading({ overline, title, description, align = 'center', dark = false }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={cn('mb-12 md:mb-16', align === 'center' ? 'text-center' : 'text-left')}
    >
      {overline && <p className="overline-luxe mb-4">{overline}</p>}
      <h2 className={cn('headline-serif', dark && 'text-white')}>
        {title.includes('|') ? (
          <>
            {title.split('|')[0]}
            <span className="gold-text">{title.split('|')[1]}</span>
            {title.split('|')[2]}
          </>
        ) : (
          title
        )}
      </h2>
      <div className={cn('gold-divider mt-6', align === 'left' && 'mx-0')} />
      {description && (
        <p
          className={cn(
            'mt-6 max-w-2xl text-base leading-relaxed',
            dark ? 'text-white/60' : 'text-noir/60',
            align === 'center' && 'mx-auto',
          )}
        >
          {description}
        </p>
      )}
    </motion.div>
  )
}

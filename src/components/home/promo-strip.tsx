import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { ButtonLink } from '@/components/ui/button'
import type { Settings } from '@/lib/types'

export function PromoStrip({ settings }: { settings: Settings }) {
  if (settings.promo_enabled !== 'true') return null

  return (
    <section className="relative overflow-hidden">
      <div className="relative min-h-[440px]">
        {settings.promo_image ? (
          <Image src={settings.promo_image} alt={settings.promo_title} fill className="object-cover" sizes="100vw" />
        ) : (
          <div className="absolute inset-0 dark-section-glow" />
        )}
        <div className="absolute inset-0 bg-noir/45" />
        <div className="container-luxe relative flex min-h-[440px] items-center py-20">
          <div className="max-w-xl">
            <p className="overline-luxe mb-4 !text-gold">Edição Especial</p>
            <h2 className="headline-serif !text-white">{settings.promo_title}</h2>
            <p className="mt-5 text-base leading-relaxed text-white/75">{settings.promo_text}</p>
            <ButtonLink href={settings.promo_cta_url || '/loja'} size="lg" className="mt-8">
              {settings.promo_cta_label}
              <ArrowRight size={16} />
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}

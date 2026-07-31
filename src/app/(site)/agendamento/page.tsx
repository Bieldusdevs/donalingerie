import type { Metadata } from 'next'
import { CalendarCheck, ShieldCheck, Sparkles } from 'lucide-react'
import { getSettings } from '@/lib/data'
import { AppointmentForm } from '@/components/appointment-form'
import { ButtonLink } from '@/components/ui/button'
import { MessageCircle } from 'lucide-react'
import { waLink } from '@/lib/utils'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Agendar Visita Exclusiva',
  description:
    'Agende uma visita domiciliar da Dona Lingerie: uma consultora leva uma maleta com peças selecionadas para você experimentar em casa, com total privacidade.',
}

const PERKS = [
  { icon: Sparkles, text: 'Curadoria de peças no seu tamanho e estilo' },
  { icon: ShieldCheck, text: 'Privacidade total — sem compromisso de compra' },
  { icon: CalendarCheck, text: 'Confirmação rápida pelo WhatsApp' },
]

export default async function AgendamentoPage() {
  const settings = await getSettings()
  const vacation = settings.vacation_mode === 'true'

  return (
    <div className="bg-champagne-light">
      {/* Header */}
      <div className="relative overflow-hidden border-b border-noir/6 bg-noir">
        <div className="dark-section-glow absolute inset-0" />
        <div className="container-luxe relative py-16 text-center md:py-24">
          <p className="overline-luxe mb-4 !text-gold">Atendimento Domiciliar</p>
          <h1 className="headline-serif !text-white">
            Agende sua <span className="gold-text-animate italic">Visita Exclusiva</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-white/55 sm:text-base">
            Uma boutique inteira na sua casa. Preencha o formulário e nossa consultora entrará em
            contato para confirmar todos os detalhes.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {PERKS.map((p) => (
              <span key={p.text} className="flex items-center gap-2 text-xs text-white/60">
                <p.icon size={14} className="text-gold" />
                {p.text}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="container-luxe py-14 md:py-20">
        {vacation ? (
          <div className="mx-auto max-w-lg rounded-3xl border border-gold/30 bg-white p-10 text-center shadow-luxe">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gold/15">
              <CalendarCheck size={26} className="text-gold-dark" />
            </div>
            <h2 className="font-serif text-2xl">Visitas temporariamente pausadas</h2>
            <p className="mt-4 text-sm leading-relaxed text-noir/60">{settings.vacation_message}</p>
            <ButtonLink
              href={waLink(settings.whatsapp, settings.whatsapp_message)}
              external
              variant="whatsapp"
              className="mt-8"
            >
              <MessageCircle size={16} />
              Falar no WhatsApp
            </ButtonLink>
          </div>
        ) : (
          <AppointmentForm settings={settings} />
        )}
      </div>
    </div>
  )
}

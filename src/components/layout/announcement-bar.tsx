import { AlertTriangle } from 'lucide-react'
import type { Settings } from '@/lib/types'

export function AnnouncementBar({ settings }: { settings: Settings }) {
  const vacation = settings.vacation_mode === 'true'

  return (
    <>
      <div className="relative overflow-hidden bg-noir py-2.5">
        <div className="flex w-max animate-marquee whitespace-nowrap">
          {[0, 1].map((n) => (
            <span
              key={n}
              aria-hidden={n === 1}
              className="px-8 font-poppins text-[10.5px] uppercase tracking-[0.28em] text-gold"
            >
              {`${settings.announcement_text}  ✦  ${settings.announcement_text}  ✦  ${settings.announcement_text}  ✦  ${settings.announcement_text}  ✦  `}
            </span>
          ))}
        </div>
      </div>
      {vacation && (
        <div className="flex items-center justify-center gap-2.5 bg-gold px-4 py-2.5 text-center">
          <AlertTriangle size={15} className="shrink-0 text-noir" />
          <p className="text-xs font-medium text-noir sm:text-[13px]">{settings.vacation_message}</p>
        </div>
      )}
    </>
  )
}

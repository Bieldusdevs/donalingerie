const ITEMS = [
  'Atendimento Domiciliar Exclusivo',
  'Peças Selecionadas Para Você',
  'Privacidade & Conforto',
  'Renda, Cetim & Seda Premium',
  'Compre Apenas o Que Amar',
]

export function Marquee() {
  return (
    <div className="relative overflow-hidden border-y border-gold/20 bg-champagne py-4">
      <div className="flex w-max animate-marquee whitespace-nowrap">
        {[0, 1].map((n) => (
          <div key={n} aria-hidden={n === 1} className="flex items-center">
            {ITEMS.map((item) => (
              <span key={`${n}-${item}`} className="flex items-center">
                <span className="px-8 font-serif text-lg italic text-noir/70">{item}</span>
                <span className="text-gold">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

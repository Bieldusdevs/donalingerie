const ROWS: { size: string; bust: string; waist: string; hip: string }[] = [
  { size: 'PP (38)', bust: '80–84 cm', waist: '60–64 cm', hip: '86–90 cm' },
  { size: 'P (40/42)', bust: '85–92 cm', waist: '65–72 cm', hip: '91–98 cm' },
  { size: 'M (44)', bust: '93–98 cm', waist: '73–78 cm', hip: '99–104 cm' },
  { size: 'G (46/48)', bust: '99–106 cm', waist: '79–88 cm', hip: '105–112 cm' },
  { size: 'GG (50)', bust: '107–112 cm', waist: '89–96 cm', hip: '113–120 cm' },
  { size: 'XG (52/54)', bust: '113–122 cm', waist: '97–108 cm', hip: '121–130 cm' },
]

export function SizeGuideTable() {
  return (
    <div className="overflow-x-auto rounded-xl border border-noir/10">
      <table className="w-full min-w-[480px] text-sm">
        <thead>
          <tr className="bg-noir text-left text-gold">
            <th className="px-4 py-3 font-poppins text-[11px] uppercase tracking-[0.14em]">Tamanho</th>
            <th className="px-4 py-3 font-poppins text-[11px] uppercase tracking-[0.14em]">Busto</th>
            <th className="px-4 py-3 font-poppins text-[11px] uppercase tracking-[0.14em]">Cintura</th>
            <th className="px-4 py-3 font-poppins text-[11px] uppercase tracking-[0.14em]">Quadril</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map((r, i) => (
            <tr key={r.size} className={i % 2 === 0 ? 'bg-white' : 'bg-champagne-light'}>
              <td className="px-4 py-3 font-medium">{r.size}</td>
              <td className="px-4 py-3 text-noir/70">{r.bust}</td>
              <td className="px-4 py-3 text-noir/70">{r.waist}</td>
              <td className="px-4 py-3 text-noir/70">{r.hip}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

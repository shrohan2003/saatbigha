import { monthAt, MONTHS } from '../lib/season'

/** Twelve boxes, one for each Bangla month. */
export function SeasonBar({ months, now }: { months?: number[]; now: number | null }) {
  const fresh = months ?? MONTHS.map((_, i) => i)
  const names = months ? months.map((m) => monthAt(m).name).join(', ') : 'all year'
  return (
    <div className="season">
      <p className="sr-only">Available: {names}</p>
      <ol aria-hidden="true">
        {MONTHS.map((m, i) => (
          <li key={m.name} className={`${fresh.includes(i) ? 'is-fresh' : ''} ${i === now ? 'is-now' : ''}`}><span>{m.name.slice(0, 3)}</span></li>
        ))}
      </ol>
    </div>
  )
}

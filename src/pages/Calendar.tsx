import { useState } from 'react'
import { Link } from 'react-router'
import { Photo } from '../components/Photo'
import { plots, products } from '../data/products'
import { monthAt, MONTHS, useToday } from '../lib/season'

const seasonal = products.filter((p) => p.months)
const always = products.filter((p) => !p.months && p.stock >= p.step)

export function Calendar() {
  const today = useToday()
  const [picked, setPicked] = useState<number | null>(null)
  const month = picked ?? today?.month ?? null
  const fresh = month === null ? [] : seasonal.filter((p) => p.months!.includes(month))

  return (
    <div className="calendar">
      <header className="calendar__head">
        <h1>{month === null ? 'The year' : <>{monthAt(month).name} <span lang="bn">{monthAt(month).bn}</span></>}</h1>
        <p role="status">{month === null ? '\u00a0' : `${monthAt(month).season}. ${fresh.length} things are only here for part of the year, and ${month === today?.month ? 'this is' : 'that is'} their time.`}</p>
      </header>
      <ul className="calendar__fresh" aria-label="Fresh this month">
        {fresh.map((p) => (
          <li key={p.slug}><Link to={`/products/${p.slug}`}><Photo name={p.photos[0]} alt="" sizes="120px" /><span>{p.name}</span></Link></li>
        ))}
      </ul>
      <div className="calendar__scroll" tabIndex={0} role="region" aria-label="Season table">
        <table>
          <thead>
            <tr>
              <th scope="col"><span className="sr-only">Product</span></th>
              {MONTHS.map((m, i) => (
                <th key={m.name} scope="col">
                  <button type="button" aria-pressed={month === i} className={i === today?.month ? 'is-now' : ''} onClick={() => setPicked(i)}>
                    <span lang="bn">{m.bn}</span>{m.name}<small>from {m.starts[1]}/{m.starts[0]}</small>
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {plots.flatMap((plot) => seasonal.filter((p) => p.plot === plot.id)).map((p) => (
              <tr key={p.slug}>
                <th scope="row"><Link to={`/products/${p.slug}`}>{p.name}</Link></th>
                {MONTHS.map((m, i) => {
                  const on = p.months!.includes(i)
                  return <td key={m.name} className={`${i === month ? 'is-picked' : ''} ${on ? `is-on tone-${p.plot}` : ''}`}>{on && <span className="sr-only">Fresh</span>}</td>
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <section className="calendar__always">
        <h2>Here all year</h2>
        <p>{always.map((p, i) => <span key={p.slug}><Link to={`/products/${p.slug}`}>{p.name}</Link>{i < always.length - 1 && ', '}</span>)}.</p>
      </section>
    </div>
  )
}

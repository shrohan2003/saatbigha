import { Link } from 'react-router'
import { plots, products } from '../data/products'
import { canBuy } from '../lib/basket'
import { useToday } from '../lib/season'

/** The farm from above. Every plot is drawn with the same area, because every plot is one bigha. */
export function PlotMap() {
  const month = useToday()?.month ?? null
  return (
    <ol className="map" aria-label="The seven plots">
      {plots.map((plot) => {
        const ready = products.filter((p) => p.plot === plot.id && canBuy(p, month)).length
        return (
          <li key={plot.id} className={`plot plot--${plot.id}`}>
            <Link to={`/shop?plot=${plot.id}`}>
              <span className="plot__bn" lang="bn">{plot.bn}</span>
              <span className="plot__name">{plot.name}</span>
              <span className="plot__count">{month === null ? '\u00a0' : `${ready} ready now`}</span>
            </Link>
          </li>
        )
      })}
      <li className="map__night" aria-hidden="true">{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <i key={i} />)}</li>
    </ol>
  )
}

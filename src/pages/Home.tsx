import { Link } from 'react-router'
import { Look, Photo } from '../components/Photo'
import { PlotMap } from '../components/PlotMap'
import { findProduct, products } from '../data/products'
import { formatAmount } from '../lib/amount'
import { lineCost } from '../lib/bag'
import { canBuy, fillBasket } from '../lib/basket'
import { taka } from '../lib/money'
import { lastMonth, monthAt, useToday } from '../lib/season'

export function Home() {
  const today = useToday()
  const month = today?.month ?? null
  // The things that are around for the shortest time come first.
  const fresh = month === null ? [] : products.filter((p) => p.months && canBuy(p, month)).sort((a, b) => a.months!.length - b.months!.length).slice(0, 5)
  const basket = month === null ? [] : fillBasket({ people: 4, skip: [], without: [] }, month)

  return (
    <div className="home">
      <section className="home__top">
        <h1>All of this grew on seven bighas</h1>
        <p>Rice, dal, vegetables, fruit, fish, eggs and honey from one farm. Pick a plot, choose the weight, and it comes the next morning.</p>
      </section>
      <PlotMap />

      <section className="now" aria-busy={!today}>
        <div className="now__head">
          <h2>{today ? <>It is {today.day} {monthAt(today.month).name}</> : 'This month'}</h2>
          <p>{today ? `${monthAt(today.month).season} on the farm. These will not be here for long.` : '\u00a0'}</p>
          <Link className="link" to="/calendar">See the whole year</Link>
        </div>
        <ul className="now__list">
          {(fresh.length ? fresh : Array.from({ length: 5 }, () => null)).map((p, i) =>
            p ? (
              <li key={p.slug}>
                <Link to={`/products/${p.slug}`}>
                  <Photo name={p.photos[0]} alt="" sizes="(max-width: 700px) 44vw, 18vw" />
                  <strong>{p.name}</strong>
                  <span>Until {monthAt(lastMonth(p.months!, month!)).name}</span>
                </Link>
              </li>
            ) : (
              <li key={i} className="now__wait"><i /><strong>&nbsp;</strong><span>&nbsp;</span></li>
            ),
          )}
        </ul>
      </section>

      <section className="strip">
        <Look name="harvest" alt="Two farmers carrying bundles of cut paddy on their heads across a golden field" sizes="100vw" />
        <div>
          <h2>We only sell what we grow</h2>
          <p>So there are no apples, and no tomatoes in Asharh. When something is not in the ground, the shop says which month it comes back.</p>
          <Link className="button button--sun" to="/about">Walk around the farm</Link>
        </div>
      </section>

      <section className="teaser">
        <div>
          <h2>A week of food for four</h2>
          <p>Tell us how many people eat at home and what you do not eat. We fill the basket with what is ready this week, and you change what you like.</p>
          <Link className="button" to="/basket">Fill your basket</Link>
        </div>
        <ul aria-label="Example basket for four people" aria-busy={!today}>
          {basket.map((line) => {
            const product = findProduct(line.slug)!
            return (
              <li key={line.slug}>
                <span>{product.name}</span>
                <span>{formatAmount(product.unit, line.amount)}</span>
                <b>{taka(lineCost(line))}</b>
              </li>
            )
          })}
          {basket.length > 0 && <li className="teaser__sum"><span>For the week</span><b>{taka(basket.reduce((sum, l) => sum + lineCost(l), 0))}</b></li>}
        </ul>
      </section>
    </div>
  )
}

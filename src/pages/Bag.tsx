import { Link } from 'react-router'
import { AmountStepper } from '../components/AmountStepper'
import { OftenPick } from '../components/OftenPick'
import { Totals } from '../components/Totals'
import { findProduct } from '../data/products'
import { bag, cannotTravel, DELIVERY, lineCost, often, prepOf, setAmount, totals } from '../lib/bag'
import { inSeason } from '../lib/basket'
import { taka } from '../lib/money'
import { seasonNote, useToday } from '../lib/season'
import { asset } from '../lib/asset'

export function Bag() {
  const lines = bag.use()
  const chosenOften = often.use()
  const month = useToday()?.month ?? null
  const sum = totals(lines, 'dhaka', chosenOften)
  const chilled = cannotTravel(lines)

  if (month === null) return <div className="page"><h1>Your bag</h1><div className="loading" role="status" aria-label="Loading your bag"><i /><i /><i /></div></div>
  if (!lines.length) {
    return (
      <div className="page">
        <h1>Your bag is empty</h1>
        <div className="nothing">
          <p>Pick things one by one, or let us fill a basket for the whole week.</p>
          <Link className="button" to="/shop?fresh=1">What is ready now</Link>
          <Link className="link" to="/basket">Weekly basket</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="page bag">
      <h1>Your bag</h1>
      <ul className="bag__lines">
        {lines.map((line) => {
          const product = findProduct(line.slug)!
          const prep = prepOf(product, line.prep)
          const change = (amount: number) => bag.set(setAmount(lines, line, amount))
          return (
            <li key={line.slug + line.prep}>
              <img src={asset(`/photos/${product.photos[0]}-420.avif`)} alt="" width={96} height={96} />
              <div className="bag__name">
                <h2><Link to={`/products/${line.slug}${prep ? `?as=${prep.id}` : ''}`}>{product.name}</Link></h2>
                {prep && <p>{prep.label}</p>}
                {!inSeason(product, month) && <p className="is-error">{seasonNote(product, month)}. Please remove it.</p>}
              </div>
              <AmountStepper product={product} amount={line.amount} onChange={change} canRemove />
              <b>{taka(lineCost(line))}</b>
              <button type="button" className="link" aria-label={`Remove ${product.name}`} onClick={() => change(0)}>Remove</button>
            </li>
          )
        })}
      </ul>
      <aside className="bag__sum" aria-label="Summary">
        <OftenPick />
        <Totals sum={sum} where="in Dhaka" />
        {sum.untilFree > 0 && <p>{taka(sum.untilFree)} more and delivery in {DELIVERY.dhaka.label} is free.</p>}
        {chilled.length > 0 && <p>{chilled.map((p) => p.name).join(', ')} {chilled.length === 1 ? 'needs' : 'need'} a cold box and can only go to Dhaka.</p>}
        <Link className="button" to="/checkout">Go to checkout</Link>
      </aside>
    </div>
  )
}
